/* ============================================================
   SQL Quest — Local accounts (no backend, no database)
   Accounts + session live in localStorage only.
   ============================================================ */
(function () {
  "use strict";

  const ACCOUNTS_KEY = "sqlquest_accounts_v1";
  const GUEST_FLAG = "sqlquest_guest_v1";
  const GUEST_PROGRESS = "sqlquest_v1";
  const PROGRESS_PREFIX = "sqlquest_progress_";
  const THEME_PREF = "sqlquest_theme_v1";

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }

  let DB = readJSON(ACCOUNTS_KEY, { session: null, users: {} });
  if (!DB || typeof DB !== "object") DB = { session: null, users: {} };
  if (!DB.users || typeof DB.users !== "object") DB.users = {};

  function persist() { writeJSON(ACCOUNTS_KEY, DB); }

  function normEmail(email) { return String(email || "").trim().toLowerCase(); }
  function uid() {
    return "u_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }
  function randomSalt() {
    try {
      const arr = new Uint8Array(16);
      crypto.getRandomValues(arr);
      return Array.from(arr).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    } catch (e) {
      return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    }
  }
  function fnv1a(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  }
  function fallbackHash(str) {
    let h1 = fnv1a(str), h2 = fnv1a(str + "#salt");
    for (let i = 0; i < 6000; i++) {
      h1 = fnv1a(h1 + str + i);
      h2 = fnv1a(h2 + h1 + i);
    }
    return "fnv:" + h1 + h2;
  }
  async function hashPassword(password, salt) {
    const data = salt + "::" + password;
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      try {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data));
        return "sha256:" + Array.from(new Uint8Array(buf))
          .map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      } catch (e) { /* fall through */ }
    }
    return fallbackHash(data);
  }

  function findByEmail(email) {
    const e = normEmail(email);
    const ids = Object.keys(DB.users);
    for (let i = 0; i < ids.length; i++) {
      const u = DB.users[ids[i]];
      if (normEmail(u.email) === e) return u;
    }
    return null;
  }

  function publicUser(u) {
    if (!u) return null;
    return {
      id: u.id, name: u.name, email: u.email, color: u.color,
      createdAt: u.createdAt, lastLoginAt: u.lastLoginAt
    };
  }

  function current() {
    if (!DB.session) return null;
    const u = DB.users[DB.session];
    return u ? publicUser(u) : null;
  }

  function isGuest() {
    try { return localStorage.getItem(GUEST_FLAG) === "1" && !DB.session; }
    catch (e) { return false; }
  }

  function enterGuest() {
    DB.session = null;
    persist();
    try { localStorage.setItem(GUEST_FLAG, "1"); } catch (e) { /* ignore */ }
  }

  async function signUp(data) {
    const name = String(data.name || "").trim().replace(/\s+/g, " ");
    const email = normEmail(data.email);
    const password = String(data.password || "");
    if (name.length < 2) return { ok: false, error: "اكتب اسمك (حرفين على الأقل)." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: "البريد الإلكتروني مش صحيح." };
    if (password.length < 6) return { ok: false, error: "كلمة المرور لازم 6 حروف/أرقام على الأقل." };
    if (findByEmail(email)) return { ok: false, error: "فيه حساب بالفعل بالبريد ده — جرّب تسجيل الدخول." };

    const salt = randomSalt();
    const passHash = await hashPassword(password, salt);
    const id = uid();
    const now = Date.now();
    DB.users[id] = {
      id: id, name: name, email: email, salt: salt, passHash: passHash,
      color: pickColor(data.color), createdAt: now, lastLoginAt: now,
      algo: passHash.slice(0, passHash.indexOf(":"))
    };
    DB.session = id;
    persist();
    try { localStorage.removeItem(GUEST_FLAG); } catch (e) { /* ignore */ }
    return { ok: true, user: publicUser(DB.users[id]) };
  }

  async function signIn(email, password) {
    const u = findByEmail(email);
    if (!u) return { ok: false, error: "مفيش حساب بالبريد ده. جرّب تعمل حساب جديد." };
    const hash = await hashPassword(String(password || ""), u.salt);
    if (hash !== u.passHash) return { ok: false, error: "كلمة المرور غلط — جرّب تاني." };
    u.lastLoginAt = Date.now();
    DB.session = u.id;
    persist();
    try { localStorage.removeItem(GUEST_FLAG); } catch (e) { /* ignore */ }
    return { ok: true, user: publicUser(u) };
  }

  function signOut() {
    DB.session = null;
    persist();
    try { localStorage.removeItem(GUEST_FLAG); } catch (e) { /* ignore */ }
  }

  function updateProfile(patch) {
    const u = current() && DB.users[DB.session];
    if (!u) return { ok: false, error: "لازم تكون مسجّل دخول." };
    if (patch.name !== undefined) {
      const name = String(patch.name).trim().replace(/\s+/g, " ");
      if (name.length < 2) return { ok: false, error: "الاسم قصير جدًا." };
      u.name = name;
    }
    if (patch.color !== undefined) u.color = pickColor(patch.color);
    persist();
    return { ok: true, user: publicUser(u) };
  }

  async function changePassword(oldPass, newPass) {
    const u = DB.users[DB.session];
    if (!u) return { ok: false, error: "لازم تكون مسجّل دخول." };
    const oldHash = await hashPassword(String(oldPass || ""), u.salt);
    if (oldHash !== u.passHash) return { ok: false, error: "كلمة المرور الحالية غلط." };
    if (String(newPass || "").length < 6) return { ok: false, error: "كلمة المرور الجديدة لازم 6 أحرف على الأقل." };
    const salt = randomSalt();
    u.salt = salt;
    u.passHash = await hashPassword(String(newPass), salt);
    u.algo = u.passHash.slice(0, u.passHash.indexOf(":"));
    persist();
    return { ok: true };
  }

  async function deleteAccount(password) {
    const u = DB.users[DB.session];
    if (!u) return { ok: false, error: "لازم تكون مسجّل دخول." };
    const hash = await hashPassword(String(password || ""), u.salt);
    if (hash !== u.passHash) return { ok: false, error: "كلمة المرور غلط." };
    const id = u.id;
    delete DB.users[id];
    DB.session = null;
    persist();
    try {
      localStorage.removeItem(PROGRESS_PREFIX + id);
      localStorage.removeItem(GUEST_FLAG);
    } catch (e) { /* ignore */ }
    return { ok: true };
  }

  function progressKey(userId) {
    if (userId) return PROGRESS_PREFIX + userId;
    return DB.session ? PROGRESS_PREFIX + DB.session : GUEST_PROGRESS;
  }

  function objectCount(value) {
    return value && typeof value === "object" ? Object.keys(value).length : 0;
  }

  function hasAnyProgress(st) {
    if (!st || typeof st !== "object") return false;
    return (
      (st.xp || 0) > 0 ||
      (st.examBest || 0) > 0 ||
      (st.examBestCorrect || 0) > 0 ||
      (st.pgRuns || 0) > 0 ||
      !!st.lastLesson ||
      objectCount(st.completed) > 0 ||
      objectCount(st.quizBest) > 0 ||
      objectCount(st.gameBest) > 0 ||
      objectCount(st.unitProgress) > 0
    );
  }

  function hasGuestProgress() {
    try {
      const raw = localStorage.getItem(GUEST_PROGRESS);
      if (!raw) return false;
      return hasAnyProgress(JSON.parse(raw));
    } catch (e) { return false; }
  }

  function migrateGuestProgress(userId) {
    if (!userId) return false;
    try {
      const raw = localStorage.getItem(GUEST_PROGRESS);
      if (!raw) return false;
      const st = JSON.parse(raw);
      if (!hasAnyProgress(st)) return false;
      const target = PROGRESS_PREFIX + userId;
      if (!localStorage.getItem(target)) {
        localStorage.setItem(target, raw);
        localStorage.removeItem(GUEST_PROGRESS);
        return true;
      }
    } catch (e) { /* ignore */ }
    return false;
  }

  const COLORS = ["#8b5cf6", "#22d3ee", "#34d399", "#fbbf24", "#fb7185", "#60a5fa", "#f472b6", "#fb923c"];
  function pickColor(c) {
    if (COLORS.indexOf(c) !== -1) return c;
    return COLORS[Math.floor(Math.random() * COLORS.length)];
  }

  function themePref() {
    try { return localStorage.getItem(THEME_PREF) || ""; } catch (e) { return ""; }
  }
  function setThemePref(t) {
    try { localStorage.setItem(THEME_PREF, t); } catch (e) { /* ignore */ }
  }

  window.Auth = {
    current: current,
    isGuest: isGuest,
    enterGuest: enterGuest,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    updateProfile: updateProfile,
    changePassword: changePassword,
    deleteAccount: deleteAccount,
    progressKey: progressKey,
    hasGuestProgress: hasGuestProgress,
    migrateGuestProgress: migrateGuestProgress,
    colors: COLORS,
    themePref: themePref,
    setThemePref: setThemePref
  };
})();
