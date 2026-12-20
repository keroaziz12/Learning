/* ============================================================
   SQL Quest — App controller
   ============================================================ */
(function () {
  "use strict";

  const COURSES = { sql: window.CONTENT };
  if (window.PHP_CONTENT) COURSES.php = window.PHP_CONTENT;
  if (window.SAD_CONTENT) COURSES.sad = window.SAD_CONTENT;
  if (window.WINDOWS_CONTENT) COURSES.win = window.WINDOWS_CONTENT;
  if (window.HCI_CONTENT) COURSES.hci = window.HCI_CONTENT;
  if (window.HTML_CONTENT) COURSES.html = window.HTML_CONTENT;
  if (window.CSS_CONTENT) COURSES.css = window.CSS_CONTENT;

  /* Presentation defaults for every subject. A content file can override any
     of these through its `meta` object (SAD does exactly that). */
  const META_DEFAULTS = {
    sql: {
      id: "sql", name: "SQL", title: "SQL Quest — قواعد البيانات",
      subtitle: "رحلة قواعد البيانات", icon: "🗄️", color: "#8b5cf6",
      selectLabel: "🗄️ SQL — قواعد البيانات",
      kicker: "قواعد البيانات", lab: "sql", labLabel: "مختبر SQL",
      preview: "assets/images/sql-quest-preview.jpg",
      description: "رحلة عربية تفاعلية لتعلم RDBMS، ERD، SQL Server، CRUD، SELECT، JOIN، Subqueries، Functions، Stored Procedures، ومشروع متجر.",
      gamesLabel: "5 ألعاب",
      gamesBlurb: "خمس ألعاب قصيرة بتغطي أهم المهارات: بناء الاستعلامات، العلاقات، أنواع البيانات، JOINs، وصيد الأخطاء. كل لعبة بتسجل أعلى نتيجة ليك.",
      examBlurb: "الامتحان بيغطي كل حاجة: التصميم، الأنواع، CRUD، الفلترة، التجميع، JOINs، Subqueries، وSet Operators.",
      hero: {
        title: 'اتعلم <span class="grad-text">SQL</span> وقواعد البيانات<br>بطريقة ممتعة وبالعربي',
        sub: "شرح مبسط لكل مفاهيم قواعد البيانات من الـ PPT، مع أمثلة عملية، أسئلة تفاعلية، 5 ألعاب، ومختبر SQL تشغّل فيه كودك وتشوف النتيجة فورًا.",
        play: '<a class="btn ghost" href="#/playground">🧪 جرّب SQL دلوقتي</a>',
        art: '<div class="hero-art" aria-hidden="true">' +
          '<div class="float-chip one">✅ تعلّم بالتنفيذ</div>' +
          '<div class="float-chip two">⚡ +XP مع كل إجابة</div>' +
          '<div class="hero-card table-card">' +
            '<div class="hc-head"><span class="hc-dot"></span><span class="hc-dot"></span><span class="hc-dot"></span><span>products</span></div>' +
            '<table class="mini-table"><thead><tr><th>id</th><th>name</th><th>price</th></tr></thead><tbody>' +
              "<tr><td>1</td><td>Laptop Pro</td><td>1200</td></tr>" +
              "<tr><td>2</td><td>Mouse</td><td>25.5</td></tr>" +
              "<tr><td>3</td><td>Keyboard</td><td>95</td></tr>" +
            "</tbody></table>" +
          "</div>" +
          '<div class="hero-card query-card">' +
            '<div class="hc-head"><span class="hc-dot"></span><span class="hc-dot"></span><span class="hc-dot"></span><span>query.sql</span></div>' +
            '<div class="mini-code"><span class="k">SELECT</span> name, price<br><span class="k">FROM</span> products<br><span class="k">WHERE</span> price &gt; <span class="s">100</span><br><span class="k">ORDER BY</span> price <span class="k">DESC</span>;</div>' +
          "</div>" +
        "</div>"
      }
    },
    php: {
      id: "php", name: "PHP", title: "PHP Quest — تطوير الويب",
      subtitle: "تطوير الويب من الصفر", icon: "🐘", color: "#8b5cf6",
      selectLabel: "🐘 PHP — تطوير الويب",
      kicker: "تطوير الويب", lab: "php", labLabel: "مختبر PHP",
      preview: "assets/images/php-quest-preview.svg",
      description: "من أول سكربت PHP لحد تطبيق ويب آمن: متغيرات، arrays، Regex، فورمات، جلسات، PDO، وحماية من SQL Injection وXSS.",
      gamesLabel: "3 ألعاب",
      gamesBlurb: "3 ألعاب قصيرة بتغطي أساسيات PHP: المفاهيم، توقّع المخرجات، وصيد أخطاء الكود. كل لعبة بتسجل أعلى نتيجة ليك.",
      examBlurb: "الامتحان بيغطي كل حاجة: المتغيرات والأنواع، الشروط والحلقات، الدوال، المصفوفات والنصوص، Regex، الفورمات والجلسات، PDO، والأمان.",
      hero: {
        title: 'اتعلم <span class="grad-text">PHP</span> وطوّر ويب<br>بطريقة ممتعة وبالعربي',
        sub: "من أول سكربت لحد تطبيق ويب آمن: متغيرات، شروط، دوال، مصفوفات، Regex، فورمات، جلسات، PDO، وحماية من SQL Injection وXSS — مع أمثلة عملية و3 ألعاب.",
        play: '<a class="btn ghost" href="#/playground">🧪 افتح مختبر PHP</a>',
        art: '<div class="hero-art" aria-hidden="true">' +
          '<div class="float-chip one">✅ تعلّم بالتنفيذ</div>' +
          '<div class="float-chip two">⚡ +XP مع كل إجابة</div>' +
          '<div class="hero-card table-card">' +
            '<div class="hc-head"><span class="hc-dot"></span><span class="hc-dot"></span><span class="hc-dot"></span><span>profile.php</span></div>' +
            '<div class="mini-code"><span class="k">&lt;?php</span><br><span class="k">$name</span> = <span class="s">"طالب"</span>;<br><span class="k">echo</span> <span class="s">"أهلًا $name"</span>;<br><span class="k">?&gt;</span></div>' +
          "</div>" +
          '<div class="hero-card query-card">' +
            '<div class="hc-head"><span class="hc-dot"></span><span class="hc-dot"></span><span class="hc-dot"></span><span>browser</span></div>' +
            '<div class="mini-code"><span class="s">أهلًا طالب</span><br><span class="c">&lt;!-- المتصفح بيشوف الناتج بس --&gt;</span></div>' +
          "</div>" +
        "</div>"
      }
    }
  };


  let SUBJECT = "sql";
  let C = COURSES.sql;
  let FLAT = [];
  let TOTAL_LESSONS = 0;
  let TOTAL_QUESTIONS = 0;

  const view = document.getElementById("view");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const toastEl = document.getElementById("toast");

  const KEY = "sqlquest_v1";
  const LEVEL_XP = 150;
  let activeTimer = null;
  let CODE_STORE = [];
  let PGDB = null;

  /* ----------------------------- state ----------------------------- */
  const DEFAULTS = {
    theme: "dark", xp: 0, completed: {}, quizBest: {},
    gameBest: {}, examBest: 0, examBestCorrect: 0, examBestBy: {}, lastLesson: null,
    days: {}, pgRuns: 0, phpRuns: 0, activeSubject: "sql",
    createdAt: null, unitProgress: {}
  };
  const UNIT_PASS_PCT = (window.UNIT_ASSESSMENTS && window.UNIT_ASSESSMENTS.passPct) || 85;
  /* Skip-stage exam: a comprehensive exam on a whole stage that lets you skip it. */
  const UNIT_SKIP_QUESTIONS = 30;   // عدد أسئلة الامتحان الشامل لتخطي المرحلة
  const UNIT_SKIP_PASS_PCT = 90;    // نسبة النجاح المطلوبة لتخطي المرحلة
  function currentUser() { return (window.Auth && window.Auth.current()) || null; }
  function progressKey() { return window.Auth ? window.Auth.progressKey() : KEY; }

  function normalizeState(raw) {
    const st = Object.assign({}, DEFAULTS);
    if (raw && typeof raw === "object") Object.assign(st, raw);
    if (!st.completed || typeof st.completed !== "object") st.completed = {};
    if (!st.quizBest || typeof st.quizBest !== "object") st.quizBest = {};
    if (!st.gameBest || typeof st.gameBest !== "object") st.gameBest = {};
    if (!st.unitProgress || typeof st.unitProgress !== "object") st.unitProgress = {};
    if (!st.examBestBy || typeof st.examBestBy !== "object") st.examBestBy = {};
    // Migrate the old single global exam best into the SQL slot.
    if (!st.examBestBy.sql && (st.examBest || 0) > 0) {
      st.examBestBy.sql = { best: st.examBest || 0, correct: st.examBestCorrect || 0 };
    }
    if (!st.days || typeof st.days !== "object") st.days = {};
    if (typeof st.xp !== "number" || isNaN(st.xp)) st.xp = 0;
    st.pgRuns = st.pgRuns || 0;
    st.phpRuns = st.phpRuns || 0;
    if (!st.activeSubject || !COURSES[st.activeSubject]) st.activeSubject = "sql";
    st.createdAt = st.createdAt || Date.now();
    return st;
  }
  function loadProgress() {
    try { return normalizeState(JSON.parse(localStorage.getItem(progressKey()) || "{}")); }
    catch (e) { return normalizeState({}); }
  }
  let S = loadProgress();
  SUBJECT = S.activeSubject || "sql";
  C = COURSES[SUBJECT] || COURSES.sql;

  function subjectMeta(key) {
    const k = key || SUBJECT;
    const course = COURSES[k] || COURSES.sql;
    return Object.assign({}, META_DEFAULTS[k] || META_DEFAULTS.sql, course.meta || {});
  }
  function subjectName(key) { return subjectMeta(key).name || "SQL"; }
  function subjectTitle(key) { return subjectMeta(key).title || "SQL Quest"; }
  function examStat(key) {
    const k = key || SUBJECT;
    const rec = (S.examBestBy && S.examBestBy[k]) || {};
    if (rec.best || rec.correct) return { best: rec.best || 0, correct: rec.correct || 0 };
    if (k === "sql") return { best: S.examBest || 0, correct: S.examBestCorrect || 0 };
    return { best: 0, correct: 0 };
  }
  function subjectOf(id) {
    if (!id) return SUBJECT;
    for (const key in COURSES) {
      const course = COURSES[key];
      if (!course || !Array.isArray(course.units)) continue;
      for (let i = 0; i < course.units.length; i++) {
        const u = course.units[i];
        if (u.id === id) return key;
        if ((u.lessons || []).some(function (l) { return l.id === id; })) return key;
      }
    }
    return SUBJECT;
  }
  function refreshCourseStats() {
    FLAT = [];
    (C.units || []).forEach(function (u) {
      (u.lessons || []).forEach(function (l, i) {
        FLAT.push({ unit: u, lesson: l, pos: i });
      });
    });
    TOTAL_LESSONS = FLAT.length;
    TOTAL_QUESTIONS = FLAT.reduce(function (n, f) { return n + ((f.lesson.quiz || []).length); }, 0);
  }
  function setSubject(key, opts) {
    opts = opts || {};
    if (!COURSES[key]) key = "sql";
    SUBJECT = key;
    C = COURSES[key];
    refreshCourseStats();
    S.activeSubject = key;
    if (!opts.skipSave) save();
    if (!opts.skipChrome) {
      buildNav();
      updateChrome();
    }
  }
  refreshCourseStats();

  function save() {
    try { localStorage.setItem(progressKey(), JSON.stringify(S)); } catch (e) { /* ignore */ }
  }
  function reloadProgress() {
    S = loadProgress();
    PGDB = null;
    setSubject(S.activeSubject || "sql", { skipSave: true });
    save();
  }

  /* ----------------------------- data helpers ----------------------------- */
  function findUnit(id) { return C.units.find(function (u) { return u.id === id; }); }
  function findLesson(id) {
    for (let i = 0; i < C.units.length; i++) {
      const u = C.units[i];
      const l = u.lessons.find(function (x) { return x.id === id; });
      if (l) return { unit: u, lesson: l };
    }
    return null;
  }
  function flatOf(id) { return FLAT.findIndex(function (f) { return f.lesson.id === id; }); }
  function unitStats(u) {
    let done = 0;
    u.lessons.forEach(function (l) { if (S.completed[l.id]) done++; });
    return { done: done, total: u.lessons.length, pct: Math.round((done / u.lessons.length) * 100) };
  }
  function doneCount() { return FLAT.filter(function (f) { return S.completed[f.lesson.id]; }).length; }

  /* ----------------------------- utils ----------------------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  let toastTimer = null;
  function toast(msg, kind) {
    toastEl.textContent = msg;
    toastEl.className = "toast show" + (kind ? " " + kind : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.className = "toast"; }, 2600);
  }
  function clearTimers() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }

  /* ----------------------------- syntax highlight ----------------------------- */
  const SQL_KW = new Set(("SELECT DISTINCT TOP FROM WHERE AND OR NOT IN BETWEEN LIKE IS NULL ORDER BY ASC DESC GROUP HAVING INNER LEFT RIGHT FULL OUTER JOIN ON AS INSERT INTO VALUES UPDATE SET DELETE TRUNCATE CREATE TABLE ALTER DROP ADD COLUMN PRIMARY KEY FOREIGN REFERENCES UNIQUE CHECK DEFAULT IDENTITY INT BIGINT SMALLINT TINYINT DECIMAL NUMERIC FLOAT REAL BIT CHAR VARCHAR NVARCHAR NCHAR DATE TIME DATETIME DATETIME2 SMALLDATETIME TIMESTAMP MAX OFFSET FETCH NEXT ROWS ONLY EXISTS UNION ALL INTERSECT EXCEPT WITH PROCEDURE FUNCTION RETURNS BEGIN END EXEC EXECUTE OUTPUT DECLARE GO CASE WHEN THEN ELSE CROSS USING OF N").split(" "));
  function highlightSQL(src) {
    let out = "", last = 0;
    const re = /(--[^\n]*)|('(?:[^']|'')*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_@][A-Za-z0-9_@]*\b)/g;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="com">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="str">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="num">' + esc(m[3]) + "</span>";
      else {
        const w = m[4];
        const after = src.slice(re.lastIndex, re.lastIndex + 1);
        if (SQL_KW.has(w.toUpperCase())) out += '<span class="kw">' + esc(w) + "</span>";
        else if (after === "(") out += '<span class="fn">' + esc(w) + "</span>";
        else out += esc(w);
      }
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  const PHP_KW = new Set(("<?php ?> <?= echo print if else elseif endif switch case default break continue for foreach while do endwhile function return class new public private protected static const define include include_once require require_once namespace use try catch finally throw match true false null and or xor not instanceof as global isset empty unset die exit array list fn yield").split(" "));
  function highlightPHP(src) {
    let out = "", last = 0;
    const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|#[^\n]*)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(\$[A-Za-z_][A-Za-z0-9_]*)|(\b\d+(?:\.\d+)?\b)|(<\?php|<\?=|\?>)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="com">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="str">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="var">' + esc(m[3]) + "</span>";
      else if (m[4]) out += '<span class="num">' + esc(m[4]) + "</span>";
      else if (m[5]) out += '<span class="kw">' + esc(m[5]) + "</span>";
      else {
        const w = m[6];
        const after = src.slice(re.lastIndex, re.lastIndex + 1);
        if (PHP_KW.has(w)) out += '<span class="kw">' + esc(w) + "</span>";
        else if (after === "(") out += '<span class="fn">' + esc(w) + "</span>";
        else out += esc(w);
      }
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function highlightHTML(src) {
    let out = "", last = 0;
    const re = /(<!--[\s\S]*?-->)|(<!DOCTYPE[^>]*>)|(<\/?[A-Za-z][\w:-]*)|([A-Za-z_:][\w:.-]*(?=\s*=))|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(&[A-Za-z#0-9]+;)|(\b\d+(?:\.\d+)?\b)/g;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="com">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="kw">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="kw">' + esc(m[3]) + "</span>";
      else if (m[4]) out += '<span class="fn">' + esc(m[4]) + "</span>";
      else if (m[5]) out += '<span class="str">' + esc(m[5]) + "</span>";
      else if (m[6]) out += '<span class="var">' + esc(m[6]) + "</span>";
      else out += '<span class="num">' + esc(m[7]) + "</span>";
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  const CSS_PROPS = new Set(("color background background-color background-image background-repeat background-position background-attachment background-size font font-family font-size font-weight font-style font-variant line-height letter-spacing word-spacing text-align text-decoration text-indent text-transform text-shadow white-space vertical-align display position top right bottom left z-index float clear width height min-width max-width min-height max-height margin margin-top margin-right margin-bottom margin-left padding padding-top padding-right padding-bottom padding-left border border-width border-style border-color border-top border-right border-bottom border-left border-radius box-sizing overflow overflow-x overflow-y list-style list-style-type list-style-position list-style-image cursor opacity visibility content box-shadow outline inset gap grid-template-columns grid-template-rows grid-column grid-row flex flex-direction flex-wrap align-items justify-content align-content place-items transform transition animation clip clip-path columns column-count").split(" "));
  function highlightCSS(src) {
    let out = "", last = 0;
    const re = /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@[A-Za-z-]+|!important)|(#[0-9a-fA-F]{3,8}\b)|(-?\b\d+(?:\.\d+)?(?:px|em|rem|ex|pt|pc|cm|mm|in|%|vh|vw|s|ms|deg|fr)?)|([A-Za-z-][A-Za-z0-9-]*)/g;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="com">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="str">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="kw">' + esc(m[3]) + "</span>";
      else if (m[4]) out += '<span class="num">' + esc(m[4]) + "</span>";
      else if (m[5]) out += '<span class="num">' + esc(m[5]) + "</span>";
      else {
        const w = m[6];
        const after = src.slice(re.lastIndex);
        if (CSS_PROPS.has(w.toLowerCase()) && /^\s*:/.test(after)) out += '<span class="fn">' + esc(w) + "</span>";
        else if (after.charAt(0) === "(") out += '<span class="fn">' + esc(w) + "</span>";
        else out += esc(w);
      }
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  const PS_KW = new Set(("if else elseif foreach for while do function param return break continue try catch finally throw true false null in begin process end filter switch default exit Get-Command Get-Help Get-Member Get-Process Get-Service Start-Service Stop-Service Restart-Service Set-Service Get-ChildItem Set-Location Get-Location Get-Content Set-Content Copy-Item Move-Item Remove-Item Rename-Item New-Item Get-ItemProperty Set-ItemProperty New-ItemProperty Remove-ItemProperty Select-Object Where-Object Sort-Object ForEach-Object Measure-Object Group-Object Format-List Format-Table Select-String Out-File Out-Null Invoke-WebRequest Invoke-RestMethod Test-NetConnection Test-Connection Resolve-DnsName Get-NetTCPConnection Get-NetFirewallRule New-NetFirewallRule Remove-NetFirewallRule Get-CimInstance Get-ComputerInfo Get-Volume Get-Disk Get-PSDrive Get-LocalUser New-LocalUser Add-LocalGroupMember Get-LocalGroup Get-LocalGroupMember Get-ScheduledTask Start-ScheduledTask Stop-ScheduledTask Enable-ScheduledTask Disable-ScheduledTask Register-ScheduledTask New-ScheduledTaskAction New-ScheduledTaskTrigger Enable-PSRemoting Enter-PSSession Invoke-Command Exit-PSSession Get-FileHash Get-AuthenticodeSignature Get-MpComputerStatus Get-MpThreatDetection Start-MpScan Update-MpSignature Add-MpPreference Remove-MpPreference Get-MpPreference Get-BitLockerVolume Confirm-SecureBootUEFI Get-Acl Get-Clipboard Set-Clipboard Get-History Invoke-History Clear-History Get-ExecutionPolicy Set-ExecutionPolicy Clear-Host Get-Alias Compress-Archive Expand-Archive Compare-Object ConvertTo-Json Get-WindowsOptionalFeature Get-SmbShare New-SmbShare Remove-SmbShare Get-SmbConnection Measure-Command Get-Date Write-Host Write-Output Write-Error Start-Process Join-Path Split-Path Resolve-Path Test-Path Get-NetIPConfiguration Get-NetIPAddress Get-NetAdapter Get-NetRoute Get-NetConnectionProfile Enable-NetAdapter Disable-NetAdapter Get-NetFirewallRule Get-ScheduledTask Stop-Process Start-Process Restart-Computer Stop-Computer").split(" "));
  const CMD_KW = new Set(("if else for in do goto call exit echo set setlocal endlocal defined not exist errorlevel on off pause rem title color choice shift enabledelayedexpansion dir cd chdir cls mkdir md rmdir rd del erase copy xcopy robocopy move ren rename type find findstr where fc comp sort more tree attrib ping ipconfig netstat tasklist taskkill start systeminfo ver hostname whoami wmic sfc dism chkdsk diskpart format vol label defrag cleanmgr netsh net sc schtasks reg regedit shutdown powercfg gpupdate gpresult curl tar expand mklink subst pushd popd assoc ftype setx doskey clip color driverquery openfiles typeperf slmgr certutil cipher runas icacls takeown winget dotnet git node npm docker ssh scp sqlcmd cmd powershell manage-bde").split(" "));

  function highlightShell(src, lang) {
    const isPs = lang === "powershell";
    const KW = isPs ? PS_KW : CMD_KW;
    const lines = String(src).split("\n");
    return lines.map(function (line) {
      if (!isPs && /^\s*(::|rem(\s|$))/i.test(line)) return '<span class="com">' + esc(line) + "</span>";
      if (isPs && /^\s*#/.test(line)) return '<span class="com">' + esc(line) + "</span>";
      let out = "", last = 0, m;
      const re = isPs
        ? /("(?:\\.|[^"\\])*"|'(?:[^']|'')*')|(\$[A-Za-z_][A-Za-z0-9_:]*|\$\{[^}]+\})|(\b\d+(?:\.\d+)?\b)|((?:^|\s)-[A-Za-z][A-Za-z0-9-]*)|([A-Za-z_][A-Za-z0-9_-]*)/g
        : /("(?:\\.|[^"\\])*")|(%[A-Za-z_][A-Za-z0-9_]*%)|(\b\d+(?:\.\d+)?\b)|((?:^|\s)\/[A-Za-z?][A-Za-z0-9?.-]*)|([A-Za-z_][A-Za-z0-9_.-]*)/g;
      while ((m = re.exec(line))) {
        out += esc(line.slice(last, m.index));
        if (m[1]) out += '<span class="str">' + esc(m[1]) + "</span>";
        else if (m[2]) out += '<span class="var">' + esc(m[2]) + "</span>";
        else if (m[3]) out += '<span class="num">' + esc(m[3]) + "</span>";
        else if (m[4]) out += '<span class="num">' + esc(m[4]) + "</span>";
        else {
          const w = m[5];
          const low = w.toLowerCase();
          if (KW.has(w) || KW.has(low) || KW.has(w.replace(/\.[a-z0-9]+$/i, ""))) out += '<span class="kw">' + esc(w) + "</span>";
          else out += esc(w);
        }
        last = re.lastIndex;
      }
      return out + esc(line.slice(last));
    }).join("\n");
  }

  /* ----------------------------- chrome ----------------------------- */
  function levelInfo() {
    const lvl = Math.floor(S.xp / LEVEL_XP) + 1;
    const cur = S.xp % LEVEL_XP;
    return { lvl: lvl, cur: cur, pct: (cur / LEVEL_XP) * 100 };
  }
  function updateChrome() {
    const lv = levelInfo();
    const badge = document.getElementById("level-badge");
    const xpEl = document.getElementById("level-xp");
    const bar = document.getElementById("xp-bar");
    const pill = document.getElementById("xp-pill-value");
    const side = document.getElementById("side-progress");
    if (badge) badge.textContent = "Lv " + lv.lvl;
    if (xpEl) xpEl.textContent = fmt(S.xp) + " XP";
    if (bar) bar.style.width = lv.pct + "%";
    if (pill) pill.textContent = fmt(S.xp);
    if (side) side.textContent = doneCount() + " من " + TOTAL_LESSONS + " درس";
  }
  function awardXP(n) {
    if (!n || n <= 0) return 0;
    S.xp += n;
    markActive();
    save();
    updateChrome();
    updateUserChrome();
    return n;
  }
  function applyTheme(t) {
    t = t === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.textContent = t === "dark" ? "🌙" : "☀️";
    });
    const meta = document.getElementById("theme-color");
    if (meta) meta.setAttribute("content", t === "dark" ? "#060a15" : "#f4f6fc");
    if (window.Auth) Auth.setThemePref(t);
    if (S) { S.theme = t; save(); }
  }

  /* ----------------------------- profile helpers ----------------------------- */
  function dayKey(d) {
    const x = d ? new Date(d) : new Date();
    return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  }
  function markActive() {
    if (!S.days || typeof S.days !== "object") S.days = {};
    S.days[dayKey()] = true;
    const keys = Object.keys(S.days).sort();
    if (keys.length > 220) keys.slice(0, keys.length - 220).forEach(function (k) { delete S.days[k]; });
  }
  function streakInfo() {
    const days = S.days || {};
    function has(offset) {
      const d = new Date();
      d.setDate(d.getDate() - offset);
      return !!days[dayKey(d)];
    }
    let streak = 0;
    let start = has(0) ? 0 : (has(1) ? 1 : -1);
    if (start === -1) return 0;
    let i = start;
    while (has(i)) { streak++; i++; }
    return streak;
  }
  function initials(name) {
    const parts = String(name || "زائر").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "ز";
    if (parts.length === 1) return parts[0].slice(0, 1);
    return parts[0].slice(0, 1) + parts[parts.length - 1].slice(0, 1);
  }
  function updateUserChrome() {
    const u = currentUser();
    const av = document.getElementById("user-avatar");
    const nm = document.getElementById("user-name");
    const btn = document.getElementById("user-btn");
    if (av) {
      av.textContent = u ? initials(u.name) : "ز";
      av.style.background = u ? "linear-gradient(135deg,color-mix(in srgb," + u.color + " 72%, #000), #4f46e5)" : "";
    }
    if (nm) nm.textContent = u ? u.name : "زائر";
    if (btn) {
      btn.title = u ? u.name + " · " + u.email : "ملفي الشخصي — زائر";
      btn.classList.toggle("guest", !u);
    }
  }
  function rankFor(xp) {
    if (xp >= 1500) return { name: "خبير " + subjectName(), ico: "👑" };
    if (xp >= 800) return { name: "محترف", ico: "🔥" };
    if (xp >= 400) return { name: "متمكن", ico: "🚀" };
    if (xp >= 150) return { name: "مستكشف", ico: "🧭" };
    return { name: "مبتدئ", ico: "🌱" };
  }
  function fmtDate(ts) {
    if (!ts) return "—";
    try { return new Date(ts).toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { return new Date(ts).toLocaleDateString(); }
  }

  /* ----------------------------- nav ----------------------------- */
  function buildNav() {
    const nav = document.getElementById("unit-nav");
    if (!nav) return;
    nav.innerHTML = C.units.map(function (u, i) {
      return '<a class="nav-link" data-route="unit" data-unit="' + u.id + '" href="#/unit/' + u.id + '">' +
        '<span class="unit-dot">' + (i + 1) + "</span> " + esc(u.title) + "</a>";
    }).join("");

    const sel = document.getElementById("subject-select");
    if (sel) {
      const keys = Object.keys(COURSES);
      const sig = keys.join("|");
      if (sel.getAttribute("data-sig") !== sig) {
        sel.innerHTML = keys.map(function (k) {
          const m = subjectMeta(k);
          return '<option value="' + k + '">' + esc(m.selectLabel || ((m.icon || "") + " " + m.name)) + "</option>";
        }).join("");
        sel.setAttribute("data-sig", sig);
      }
      sel.value = SUBJECT;
    }
    const meta = subjectMeta();
    const pg = document.getElementById("nav-playground");
    if (pg) {
      pg.style.display = meta.lab ? "" : "none";
      pg.innerHTML = '<span class="nav-ico">🧪</span> ' + esc(meta.labLabel || ("مختبر " + subjectName()));
    }
    const games = document.getElementById("nav-games");
    if (games) games.innerHTML = '<span class="nav-ico">🎮</span> ألعاب ' + subjectName();
    const mark = document.getElementById("brand-mark");
    const name = document.getElementById("brand-name");
    const sub = document.getElementById("brand-sub");
    if (mark) mark.textContent = meta.icon || "SQ";
    if (name) name.textContent = meta.name + " Quest";
    if (sub) sub.textContent = meta.subtitle || "رحلة تعلّم";
    const fav = document.querySelector('link[rel="icon"]');
    if (fav) fav.setAttribute("href", "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>" + (meta.icon || "🎓") + "</text></svg>");
  }
  function setActiveNav(routeName, id) {
    document.querySelectorAll(".nav-link").forEach(function (a) {
      a.classList.remove("active");
      if (a.hasAttribute("data-unit")) {
        const u = findUnit(a.getAttribute("data-unit"));
        if (u) {
          const st = unitStats(u);
          a.classList.toggle("done", st.done === st.total);
          a.classList.toggle("locked", !unitUnlocked(u));
          a.classList.toggle("passed", unitPassed(u));
        }
      }
    });
    let target = null;
    if (routeName === "choose") target = document.querySelector('.nav-link[data-route="choose"]');
    else if (routeName === "unit" && id) target = document.querySelector('.nav-link[data-unit="' + id + '"]');
    else if ((routeName === "unit-project" || routeName === "unit-exam" || routeName === "unit-skip") && id) target = document.querySelector('.nav-link[data-unit="' + id + '"]');
    else if (routeName === "lesson" && id) {
      const f = findLesson(id);
      if (f) target = document.querySelector('.nav-link[data-unit="' + f.unit.id + '"]');
    } else if (routeName === "home") target = document.querySelector('.nav-link[data-route="home"]');
    else if (routeName === "playground") target = document.querySelector('.nav-link[data-route="playground"]');
    else if (routeName === "games" || routeName === "game") target = document.querySelector('.nav-link[data-route="games"]');
    else if (routeName === "exam") target = document.querySelector('.nav-link[data-route="exam"]');
    else if (routeName === "glossary") target = document.querySelector('.nav-link[data-route="glossary"]');
    else if (routeName === "contact") target = document.querySelector('.nav-link[data-route="contact"]');
    else if (routeName === "profile") target = document.querySelector('.nav-link[data-route="profile"]');
    if (target) target.classList.add("active");
  }
  function closeMenu() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("show");
    document.body.classList.remove("no-scroll");
  }

  /* ----------------------------- router ----------------------------- */
  function route() {
    clearTimers();
    closeMenu();
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    const parts = raw.split("?")[0].split("/").filter(Boolean);
    const name = parts[0] || "home";
    const id = parts[1] || null;
    let title = "الرئيسية";
    let changed = false;

    document.body.classList.toggle("subject-picker", name === "choose");

    // Any route that carries a unit/lesson id also carries its subject.
    if (id && (name === "unit" || name === "lesson" || name === "unit-project" || name === "unit-exam" || name === "unit-skip")) {
      const key = subjectOf(id);
      if (key !== SUBJECT) { setSubject(key, { skipChrome: true }); changed = true; }
    }
    if (name === "game") {
      const gdef = (window.Games && window.Games.list.find(function (g) { return g.id === id; }));
      if (gdef && gdef.subject && gdef.subject !== SUBJECT) { setSubject(gdef.subject, { skipChrome: true }); changed = true; }
    }
    if (name === "subject" && COURSES[id]) {
      setSubject(id, { skipChrome: true });
      changed = true;
      location.hash = "#/";
      return;
    }

    if (name === "home") { renderHome(); }
    else if (name === "choose") { title = "اختيار المادة"; renderSubjects(); }
    else if (name === "unit" && findUnit(id)) {
      const u = findUnit(id); title = u.title;
      if (!unitUnlocked(u)) renderLockedUnit(u); else renderUnit(u);
    }
    else if (name === "lesson" && findLesson(id)) {
      const f = findLesson(id); title = f.lesson.title;
      if (!unitUnlocked(f.unit)) { title = "مرحلة مقفولة"; renderLockedUnit(f.unit); }
      else renderLesson(f.unit, f.lesson);
    }
    else if (name === "unit-project" && findUnit(id)) {
      const u = findUnit(id); title = "مشروع المرحلة";
      if (!unitUnlocked(u)) renderLockedUnit(u); else renderUnitProject(u);
    }
    else if (name === "unit-exam" && findUnit(id)) {
      const u = findUnit(id); title = "امتحان المرحلة";
      if (!unitUnlocked(u)) renderLockedUnit(u); else renderUnitExam(u);
    }
    else if (name === "unit-skip" && findUnit(id)) {
      const u = findUnit(id); title = "تخطي المرحلة — امتحان شامل";
      if (!unitUnlocked(u)) renderLockedUnit(u); else renderUnitSkip(u);
    }
    else if (name === "playground") {
      const meta = subjectMeta();
      title = meta.lab ? (meta.labLabel || ("مختبر " + subjectName())) : "المختبر";
      renderPlayground();
    }
    else if (name === "games") { title = "ألعاب " + subjectName(); renderGames(); }
    else if (name === "game") {
      const gdef = (window.Games && window.Games.list.find(function (g) { return g.id === id; }));
      title = gdef ? gdef.title : "لعبة";
      renderGame(id);
    }
    else if (name === "exam") { title = "الامتحان الشامل — " + subjectName(); if (!allUnitsPassed()) renderExamLocked(); else renderExam(); }
    else if (name === "glossary") { title = "قاموس مصطلحات " + subjectName(); renderGlossary(); }
    else if (name === "contact") { title = "صفحة التواصل"; renderContact(); }
    else if (name === "profile") { title = "ملفي الشخصي"; renderProfile(); }
    else { renderHome(); }

    if (changed) { buildNav(); updateChrome(); }
    const tt = document.getElementById("topbar-title");
    if (tt) tt.textContent = title;
    document.title = title === "الرئيسية" ? "Learning Quest — رحلة تعلّم" : title + " — " + subjectTitle();
    setActiveNav(name, id);
    window.scrollTo(0, 0);
    view.focus({ preventScroll: true });
    view.classList.remove("fade-in");
    void view.offsetWidth;
    view.classList.add("fade-in");
  }

  /* ----------------------------- blocks ----------------------------- */
  const CALLOUT_ICO = { tip: "💡", warn: "⚠️", info: "ℹ️", note: "📌" };

  const ERD = [
    { name: "customers", cols: [["PK", "id", "INT"], ["", "name", "NVARCHAR(100)"], ["", "city", "NVARCHAR(50)"], ["", "is_deleted", "BIT"]] },
    { name: "orders", cols: [["PK", "id", "INT"], ["FK", "customer_id", "INT", "customers.id"], ["", "order_date", "DATE"], ["", "status", "NVARCHAR(20)"], ["", "total", "DECIMAL(10,2)"]] },
    { name: "order_details", cols: [["PK", "id", "INT"], ["FK", "order_id", "INT", "orders.id"], ["FK", "product_id", "INT", "products.id"], ["", "quantity", "INT"], ["", "unit_price", "DECIMAL(10,2)"]] },
    { name: "products", cols: [["PK", "id", "INT"], ["FK", "category_id", "INT", "categories.id"], ["", "name", "NVARCHAR(100)"], ["", "price", "DECIMAL(10,2)"], ["", "stock", "SMALLINT"]] },
    { name: "categories", cols: [["PK", "id", "INT"], ["", "name", "NVARCHAR(50)"]] },
    { name: "employees", cols: [["PK", "id", "INT"], ["FK", "manager_id", "INT", "employees.id"], ["", "name", "NVARCHAR(100)"], ["", "salary", "DECIMAL(10,2)"]] }
  ];

  function renderERD() {
    return '<div class="block"><div class="erd">' + ERD.map(function (t) {
      return '<div class="erd-table"><div class="et-head"><span>' + t.name + '</span><span>' + t.cols.length + " cols</span></div><ul>" +
        t.cols.map(function (c) {
          return "<li>" +
            (c[0] ? '<span class="key ' + (c[0] === "PK" ? "pk" : "fk") + '">' + c[0] + "</span>" : "") +
            "<span>" + c[1] + "</span>" +
            (c[3] ? '<span class="fk-ref">→ ' + c[3] + "</span>" : "") +
            '<span class="type">' + c[2] + "</span>" +
          "</li>";
        }).join("") + "</ul></div>";
    }).join("") + '</div><div class="erd-note">PK = مفتاح أساسي، FK = مفتاح خارجي. العلاقة بين الأوردر والمنتج M:N وبتتحل بجدول order_details.</div></div>';
  }

  function codeBlock(b) {
    const idx = CODE_STORE.length;
    CODE_STORE.push(b.code);
    const lang = (b.lang === "php" || b.lang === "cmd" || b.lang === "powershell" || b.lang === "html" || b.lang === "css") ? b.lang : "sql";
    const label = lang === "php" ? "PHP" : lang === "cmd" ? "CMD" : lang === "powershell" ? "PowerShell" : lang === "html" ? "HTML" : lang === "css" ? "CSS" : "SQL";
    const canTry = lang === "sql";
    const highlighted = lang === "php" ? highlightPHP(b.code)
      : lang === "cmd" ? highlightShell(b.code, "cmd")
      : lang === "powershell" ? highlightShell(b.code, "powershell")
      : lang === "html" ? highlightHTML(b.code)
      : lang === "css" ? highlightCSS(b.code)
      : highlightSQL(b.code);
    return '<div class="code-caption">' + esc(b.title || label) + "</div>" +
      '<div class="code-block"><div class="code-head">' +
        '<span class="dots"><i></i><i></i><i></i></span>' +
        '<span class="code-lang">' + label + '</span>' +
        '<div class="code-actions">' +
          '<button class="code-btn" data-copy="' + idx + '">نسخ</button>' +
          (canTry ? '<button class="code-btn" data-try="' + idx + '">جرّب ▶</button>' : "") +
        "</div>" +
      "</div><pre>" + highlighted + "</pre></div>";
  }

  function blockHTML(b) {
    switch (b.type) {
      case "prose":
        return '<div class="block prose">' + b.html + "</div>";
      case "code":
        return codeBlock(b);
      case "table":
        return '<div class="table-wrap"><table class="data-table"><thead><tr>' +
          b.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") +
          "</tr></thead><tbody>" + b.rows.map(function (r) {
            return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>";
          }).join("") + "</tbody></table></div>" +
          (b.caption ? '<div class="table-caption">' + esc(b.caption) + "</div>" : "");
      case "callout":
        return '<div class="callout ' + (b.kind || "info") + '"><span class="c-ico">' + (CALLOUT_ICO[b.kind] || "ℹ️") + "</span>" +
          "<div><b>" + esc(b.title || "") + "</b>" + (b.html || esc(b.text || "")) + "</div></div>";
      case "facts":
        return '<div class="facts">' + (b.items || []).map(function (it) {
          return '<div class="fact"><b>' + esc(it.b) + "</b><span>" + esc(it.s) + "</span></div>";
        }).join("") + "</div>";
      case "steps":
        return '<div class="steps">' + (b.items || []).map(function (it, i) {
          return '<div class="step"><span class="step-num">' + (i + 1) + '</span><div class="step-body"><h4>' + esc(it.title) + "</h4><p>" + esc(it.text) + "</p></div></div>";
        }).join("") + "</div>";
      case "erd":
        return renderERD();
      case "image":
        return '<figure class="block lesson-image">' +
          '<img src="' + esc(b.src || "") + '" alt="' + esc(b.alt || b.caption || "رسم توضيحي") + '" loading="lazy" />' +
          (b.caption ? "<figcaption>" + esc(b.caption) + "</figcaption>" : "") +
        "</figure>";
      case "list":
        return '<div class="block prose"><ul>' + (b.items || []).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>";
      default:
        return "";
    }
  }

  function bindCodeActions() {
    view.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const code = CODE_STORE[Number(btn.getAttribute("data-copy"))];
        copyText(code);
        toast("تم نسخ الكود ✅", "good");
      });
    });
    view.querySelectorAll("[data-try]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.__pendingSQL = CODE_STORE[Number(btn.getAttribute("data-try"))];
        location.hash = "#/playground";
      });
    });
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    } else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ----------------------------- ring svg ----------------------------- */
  function ringSVG(pct, gradId, size) {
    const r = Math.round(size * 0.41);
    const c = 2 * Math.PI * r;
    const off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + " " + size + '">' +
      "<defs><linearGradient id=\"" + gradId + "\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">" +
        '<stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/>' +
      "</linearGradient></defs>" +
      '<circle class="' + (gradId === "resultGrad" ? "rr-bg" : "ring-bg") + '" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '"/>' +
      '<circle class="' + (gradId === "resultGrad" ? "rr-fill" : "ring-fill") + '" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r +
        '" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '"/>' +
    "</svg>";
  }

  /* ----------------------------- staged progress + subject picker ----------------------------- */
  function progressForUnit(unitId) {
    return (S.unitProgress && S.unitProgress[unitId]) || {};
  }
  function unitIndex(unit) {
    if (!unit) return -1;
    return C.units.findIndex(function (u) { return u.id === unit.id; });
  }
  function unitProjectPassed(unit) { return !!progressForUnit(unit && unit.id).projectPassed; }
  function unitExamPassed(unit) { return !!progressForUnit(unit && unit.id).examPassed; }
  function unitSkipped(unit) { return !!progressForUnit(unit && unit.id).skipped; }
  function unitPassed(unit) { return unitProjectPassed(unit) && unitExamPassed(unit); }
  function unitUnlocked(unit) {
    if (!unit) return false;
    const i = unitIndex(unit);
    if (i <= 0) return true;
    return unitPassed(C.units[i - 1]);
  }
  function allUnitsPassed() { return C.units.every(unitPassed); }
  function passedUnitsCount() { return C.units.filter(unitPassed).length; }
  function unitAssessment(unitId) {
    return (window.UNIT_ASSESSMENTS && window.UNIT_ASSESSMENTS.forUnit(unitId)) || null;
  }
  function saveUnitProgress(unit, patch) {
    if (!S.unitProgress || typeof S.unitProgress !== "object") S.unitProgress = {};
    S.unitProgress[unit.id] = Object.assign({}, progressForUnit(unit.id), patch);
    save();
    updateChrome();
  }
  function renderLockedUnit(unit) {
    const i = Math.max(0, unitIndex(unit));
    const prev = C.units[i - 1] || null;
    const prevDone = prev ? unitPassed(prev) : true;
    view.innerHTML =
      '<div class="locked-stage fade-in">' +
        '<div class="locked-ico">🔒</div>' +
        '<span class="eyebrow">مرحلة مقفولة</span>' +
        "<h1>لازم تكمّل المرحلة اللي قبلها</h1>" +
        '<p class="lead">' + (prev ? "اعدي مشروع <b>" + esc(prev.title) + "</b> والامتحان بنسبة <b>" + UNIT_PASS_PCT + "%</b> أو أكتر عشان تفتح المرحلة دي." : "سجّل دخول وابدأ من أول مرحلة.") + "</p>" +
        '<div class="locked-reqs">' +
          '<span class="chip' + ((progressForUnit(prev && prev.id).projectPassed) ? " done" : "") + '">مشروع صح</span>' +
          '<span class="chip' + ((progressForUnit(prev && prev.id).examPassed) ? " done" : "") + '">امتحان ' + UNIT_PASS_PCT + "%</span>" +
        "</div>" +
        '<div class="result-actions" style="margin-top:18px">' +
          (prev && prevDone ? "" : '<a class="btn primary" href="' + (prev ? "#/unit/" + prev.id : "#/choose") + '">روح المرحلة اللي قبلها ←</a>') +
          (prev && !prevDone && unitUnlocked(prev)
            ? '<a class="btn primary" href="#/unit-skip/' + prev.id + '">أو تخطّي المرحلة اللي قبلها بامتحان شامل</a><p class="muted" style="flex-basis:100%;font-size:.78rem;margin:0">' + UNIT_SKIP_QUESTIONS + ' سؤال · نسبة النجاح ' + UNIT_SKIP_PASS_PCT + '%</p>'
            : "") +
          '<a class="btn ghost" href="#/choose">اختيار المادة</a>' +
        "</div>" +
      "</div>";
  }
  function renderSubjects() {
    CODE_STORE = [];
    const keys = Object.keys(COURSES);
    function statsOf(course) {
      let lessons = 0, questions = 0;
      (course.units || []).forEach(function (u) {
        lessons += (u.lessons || []).length;
        (u.lessons || []).forEach(function (l) { questions += (l.quiz || []).length; });
      });
      const first = course.units && course.units[0] && course.units[0].lessons[0]
        ? course.units[0].lessons[0].id : "";
      return { units: (course.units || []).length, lessons: lessons, questions: questions, first: first };
    }
    const totalLessons = keys.reduce(function (n, k) { return n + statsOf(COURSES[k]).lessons; }, 0);
    const totalQuestions = keys.reduce(function (n, k) { return n + statsOf(COURSES[k]).questions; }, 0);

    function card(key, extraClass) {
      const course = COURSES[key];
      const st = statsOf(course);
      const meta = subjectMeta(key);
      const img = meta.preview || "assets/images/sql-quest-preview.jpg";
      const tag = key === SUBJECT ? "المادة الحالية" : (meta.isNew ? "جديد" : "متاح");
      const gamesLine = (meta.gamesLabel || "ألعاب") + (meta.lab ? " + " + (meta.labLabel || "مختبر") : "");
      return '<a class="subject-card ' + extraClass + (key === SUBJECT ? " active-subject" : "") + '" href="#/lesson/' + st.first + '" style="--sc:' + meta.color + '">' +
        '<span class="subject-preview">' +
          '<img src="' + img + '" alt="معاينة ' + esc(meta.title) + '" loading="lazy" />' +
        "</span>" +
        '<span class="subject-card-body">' +
          '<span class="subject-tag">' + tag + '</span>' +
          '<span class="subject-kicker">' + esc(meta.kicker || "") + '</span>' +
          "<h2>" + esc(meta.title) + "</h2>" +
          "<p>" + esc(meta.description || "") + "</p>" +
          '<ul class="subject-points">' +
            "<li>" + st.lessons + " درس + " + st.questions + " سؤال</li>" +
            "<li>" + esc(gamesLine) + "</li>" +
            "<li>مشروع وامتحان بعد كل مرحلة</li>" +
          "</ul>" +
          '<span class="subject-cta">' + (key === SUBJECT ? "كمّل التعلم" : "ادخل وابدأ") + ' <span aria-hidden="true">←</span></span>' +
        "</span>" +
      "</a>";
    }

    view.innerHTML =
      '<div class="subject-page fade-in">' +
        '<section class="subject-hero">' +
          '<span class="eyebrow">🎓 اختر المادة</span>' +
          '<h1>إيه اللي هتذاكره النهارده؟</h1>' +
          '<p>اختار المسار وابدأ رحلة التعلم. بعد كل مرحلة فيها <b>مشروع</b> و<b>امتحان</b>، ولازم تعدي بنسبة <b>' + UNIT_PASS_PCT + '%</b> على الأقل عشان تفتح اللي بعدها.</p>' +
          '<div class="subject-meta">' +
            '<span class="chip">📚 ' + keys.length + " مادة</span>" +
            '<span class="chip">📘 ' + totalLessons + " درس</span>" +
            '<span class="chip">🧠 ' + totalQuestions + " سؤال</span>" +
          "</div>" +
        "</section>" +
        '<div class="subject-grid">' + keys.map(function (k, i) { return card(k, i === 0 ? "featured" : ""); }).join("") + "</div>" +
        '<p class="subject-note">المواد المتاحة دلوقتي: ' + keys.map(function (k) { return esc(subjectMeta(k).kicker || subjectName(k)); }).join("، ") + '. تقدر تبدّل بينهم من القائمة الجانبية في أي وقت.</p>' +
      "</div>";
  }

  /* ----------------------------- home ----------------------------- */
  function renderHome() {
    CODE_STORE = [];
    const done = doneCount();
    const pct = Math.round((done / TOTAL_LESSONS) * 100);
    const lv = levelInfo();
    const savedLast = S.lastLesson ? findLesson(S.lastLesson) : null;
    const last = savedLast && unitUnlocked(savedLast.unit) ? savedLast : null;
    const games = (window.Games && window.Games.list) || [];
    const myGames = games.filter(function (g) { return (g.subject || "sql") === SUBJECT; });
    const user = currentUser();
    const firstName = user ? String(user.name).split(/\s+/)[0] : "";
    const meta = subjectMeta();
    const hero = meta.hero || {};
    const heroTitle = hero.title || ('اتعلم <span class="grad-text">' + esc(meta.name) + '</span><br>بطريقة ممتعة وبالعربي');
    const heroSub = hero.sub || meta.description || "";
    const heroPlay = hero.play || (meta.lab
      ? '<a class="btn ghost" href="#/playground">🧪 افتح ' + esc(meta.labLabel || ("مختبر " + subjectName())) + '</a>'
      : '<a class="btn ghost" href="#/games">🎮 افتح الألعاب</a>');
    const heroArt = hero.art || "";

    const guestBanner = !user
      ? '<div class="home-auth"><span class="ha-ico">👤</span><div><b>افتح ملفك الشخصي واحفظ تقدمك</b>' +
        "<p>تقدمك الحالي محفوظ كزائر على المتصفح ده. اعمل حساب ببلاش وهننقل تقدمك معاك.</p></div>" +
        '<button class="btn primary" id="home-signup">أنشئ حساب ←</button></div>'
      : "";

    let cont = "";
    if (last) {
      cont = '<div style="margin-top:18px"><div class="continue-card"><span class="cc-ico">' + last.unit.icon + "</span>" +
        "<div><h3>كمّل من حيث ما وقفت: " + esc(last.lesson.title) + "</h3>" +
        "<p>" + esc(last.unit.title) + " · " + last.lesson.minutes + " دقائق</p></div>" +
        '<a class="btn primary" href="#/lesson/' + last.lesson.id + '">كمّل ←</a></div></div>';
    } else {
      cont = '<div style="margin-top:18px"><div class="continue-card"><span class="cc-ico">🚀</span>' +
        "<div><h3>لسه ما بدأتش؟</h3><p>ابدأ بأول درس في الوحدة الأولى وكل حاجة هتبنى فوق بعضها.</p></div>" +
        '<a class="btn primary" href="#/lesson/' + FLAT[0].lesson.id + '">ابدأ الدرس الأول ←</a></div></div>';
    }

    view.innerHTML =
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<span class="eyebrow">' + (user ? "✨ أهلًا " + esc(firstName) + " — كمّل رحلتك" : "✨ من الصفر… خطوة بخطوة") + '</span>' +
          '<h1>' + heroTitle + '</h1>' +
          '<p class="hero-sub">' + heroSub + '</p>' +
          '<div class="hero-actions">' +
            '<a class="btn primary" href="#/lesson/' + FLAT[0].lesson.id + '">ابدأ الرحلة 🚀</a>' +
            heroPlay +
          "</div>" +
          '<div class="hero-stats">' +
            '<div class="hero-stat"><b>' + TOTAL_LESSONS + "</b><span>درس تفاعلي</span></div>" +
            '<div class="hero-stat"><b>' + C.units.length + '</b><span>وحدات متدرجة</span></div>' +
            '<div class="hero-stat"><b>' + TOTAL_QUESTIONS + '</b><span>سؤال ومراجعة</span></div>' +
            '<div class="hero-stat"><b>' + myGames.length + '</b><span>ألعاب تعليمية</span></div>' +
          "</div>" +
        "</div>" +
        heroArt +
      "</section>" +

      '<div class="stat-grid">' +
        '<div class="stat-card"><span class="stat-ico">📈</span><div><b>' + pct + '%</b><span>تقدمك في الرحلة</span></div></div>' +
        '<div class="stat-card"><span class="stat-ico">⚡</span><div><b>' + fmt(S.xp) + '</b><span>نقاط الخبرة XP</span></div></div>' +
        '<div class="stat-card"><span class="stat-ico">🎯</span><div><b>Lv ' + lv.lvl + '</b><span>' + lv.cur + " / " + LEVEL_XP + ' للمستوى التالي</span></div></div>' +
        '<div class="stat-card"><span class="stat-ico">✅</span><div><b>' + done + " / " + TOTAL_LESSONS + '</b><span>دروس مكتملة</span></div></div>' +
      "</div>" + cont + guestBanner +

      '<div class="section-head"><div><h2>وحدات الرحلة</h2><p>' + C.units.length + ' وحدات مرتبة من الأساسيات للمشروع النهائي.</p></div>' +
        '<a class="link" href="#/glossary">قاموس المصطلحات ←</a></div>' +
      '<div class="unit-grid">' + C.units.map(function (u, i) {
        const st = unitStats(u);
        const mins = u.lessons.reduce(function (a, l) { return a + (l.minutes || 0); }, 0);
        const unlocked = unitUnlocked(u);
        const passedStage = unitPassed(u);
        return '<a class="unit-card' + (unlocked ? "" : " locked") + (passedStage ? " passed" : "") + '" href="#/unit/' + u.id + '" style="--uc:' + u.color + '">' +
          '<div class="unit-card-top"><span class="unit-ico">' + u.icon + '</span><span class="unit-num">' + (unlocked ? "وحدة " + (i + 1) : "🔒 وحدة " + (i + 1)) + "</span></div>" +
          "<h3>" + esc(u.title) + "</h3><p>" + esc(u.subtitle) + "</p>" +
          '<div class="unit-meta"><span>📚 ' + u.lessons.length + " دروس</span><span>⏱ " + mins + " دقيقة</span></div>" +
          '<div class="progress-line"><i style="width:' + st.pct + '%"></i></div>' +
          '<div class="unit-foot"><span>' + st.done + " من " + st.total + " مكتمل</span><span class=\"arrow\">←</span></div>" +
        "</a>";
      }).join("") + "</div>" +

      '<div class="section-head"><div><h2>اتعلّم باللعب</h2><p>كل لعبة بتثبت مفهوم مختلف — وبتسجل أعلى نتيجة ليك.</p></div>' +
        '<a class="link" href="#/games">كل الألعاب ←</a></div>' +
      '<div class="game-grid">' + myGames.slice(0, 3).map(gameCard).join("") + "</div>";

    const homeSignup = document.getElementById("home-signup");
    if (homeSignup) homeSignup.addEventListener("click", function () {
      showAuth("signup", { dismissible: true });
    });
  }

  function gameCard(g) {
    const best = S.gameBest[g.id] || 0;
    return '<a class="game-card" href="#/game/' + g.id + '">' +
      '<span class="gc-ico">' + g.ico + "</span>" +
      "<h3>" + esc(g.title) + "</h3><p>" + esc(g.desc) + "</p>" +
      '<span class="gc-best">🏆 أفضل نتيجة: ' + best + "</span>" +
    "</a>";
  }

  /* ----------------------------- unit ----------------------------- */
  function renderUnit(u) {
    const st = unitStats(u);
    const i = C.units.indexOf(u);
    const mins = u.lessons.reduce(function (a, l) { return a + (l.minutes || 0); }, 0);
    view.innerHTML =
      '<div class="crumb"><a href="#/">الرئيسية</a><span class="sep">/</span><span>' + esc(u.title) + "</span></div>" +
      '<section class="page-head" style="--uc:' + u.color + '">' +
        '<div class="page-head-inner">' +
          "<div>" +
            '<span class="eyebrow">' + u.icon + " الوحدة " + (i + 1) + "</span>" +
            "<h1>" + esc(u.title) + "</h1><p>" + esc(u.subtitle) + "</p>" +
            '<div class="lesson-meta"><span class="chip">📚 ' + u.lessons.length + ' دروس</span>' +
              '<span class="chip">⏱ ' + mins + ' دقيقة</span>' +
              '<span class="chip' + (st.done === st.total ? " done" : "") + '">✅ ' + st.done + " / " + st.total + " مكتمل</span></div>" +
          "</div>" +
          '<div class="ring-wrap"><div class="ring">' + ringSVG(st.pct, "ringGrad", 88) +
            '<div class="ring-label">' + st.pct + "%</div></div><small>" + st.done + " من " + st.total + "</small></div>" +
        "</div>" +
      "</section>" +
      '<div class="lesson-list">' + u.lessons.map(function (l, idx) {
        const c = S.completed[l.id];
        const best = S.quizBest[l.id];
        return '<a class="lesson-row' + (c ? " done" : "") + '" href="#/lesson/' + l.id + '">' +
          '<span class="lesson-index">' + (c ? "✓" : idx + 1) + "</span>" +
          '<div class="lr-main"><h3>' + l.icon + " " + esc(l.title) + "</h3><p>" + esc(l.tagline) + "</p></div>" +
          '<div class="lr-side"><span class="tag-mini">⏱ ' + l.minutes + " د</span>" +
            (best !== undefined ? '<span class="score-mini">' + best + " / " + (l.quiz || []).length + "</span>" : "") +
            '<span class="row-arrow">←</span></div>' +
        "</a>";
      }).join("") + "</div>" +

      '<div class="stage-checkpoints" id="stage-checkpoints">' +
        '<div class="section-head"><div><h2>اختبار ومشروع المرحلة</h2><p>لازم تخلص الاتنين بنسبة ' + UNIT_PASS_PCT + '% على الامتحان + مشروع صح عشان تفتح المرحلة اللي بعدها. أو انت ممكن <b>تخطي المرحلة</b> لو عايز بامتحان شامل عليها <b>' + UNIT_SKIP_QUESTIONS + ' سؤال</b> نسبة نجاحه <b>' + UNIT_SKIP_PASS_PCT + '%</b>.</p></div></div>' +
        '<div class="checkpoint-grid">' +
          '<a class="checkpoint-card project' + (unitProjectPassed(u) ? " passed" : "") + '" href="#/unit-project/' + u.id + '">' +
            '<span class="cp-ico">🛠️</span><div><b>مشروع المرحلة</b><small>' + (unitProjectPassed(u) ? "اتقدم — ممكن تراجعه" : "سلّم حل واختبره") + '</small></div><span class="cp-status">' + (unitProjectPassed(u) ? "✓" : "←") + '</span>' +
          "</a>" +
          '<a class="checkpoint-card exam' + (unitExamPassed(u) ? " passed" : "") + '" href="#/unit-exam/' + u.id + '">' +
            '<span class="cp-ico">🏆</span><div><b>امتحان المرحلة</b><small>' + (unitExamPassed(u) ? "معدي بنسبة " + (progressForUnit(u.id).examBest || 0) + "%" : "مطلوب " + UNIT_PASS_PCT + "%") + '</small></div><span class="cp-status">' + (unitExamPassed(u) ? "✓" : "←") + '</span>' +
          "</a>" +
          '<a class="checkpoint-card skip' + (unitSkipped(u) ? " passed" : "") + (unitPassed(u) ? " stage-done" : "") + '" href="#/unit-skip/' + u.id + '">' +
            '<span class="cp-ico">🚀</span><div><b>تخطي المرحلة</b><small>' + (unitSkipped(u) ? "اتخطّت بامتحان شامل بنسبة " + (progressForUnit(u.id).skipExamBest || progressForUnit(u.id).examBest || 0) + "%" : (unitPassed(u) ? "المرحلة خلصت — ممكن مراجعة بامتحان شامل" : "امتحان شامل على المرحلة كلها")) + '</small></div><span class="cp-status">' + (unitPassed(u) ? "✓" : "←") + '</span>' +
          "</a>" +
        "</div>" +
      "</div>";
  }

  /* ----------------------------- lesson ----------------------------- */
  function renderLesson(unit, lesson) {
    CODE_STORE = [];
    const fi = flatOf(lesson.id);
    const prev = fi > 0 ? FLAT[fi - 1] : null;
    const next = fi < FLAT.length - 1 ? FLAT[fi + 1] : null;
    const done = !!S.completed[lesson.id];
    const pos = unit.lessons.indexOf(lesson) + 1;
    const isLastInUnit = pos === unit.lessons.length;

    let pager = "";
    pager += prev
      ? '<a href="#/lesson/' + prev.lesson.id + '"><small>← السابق</small><b>' + esc(prev.lesson.title) + "</b></a>"
      : '<a class="disabled"><small>السابق</small><b>بداية الرحلة</b></a>';
    if (isLastInUnit) {
      pager += '<a class="next" href="#/unit-project/' + unit.id + '"><small>التالي →</small><b>مشروع المرحلة 🛠️</b></a>';
    } else if (next) {
      pager += '<a class="next" href="#/lesson/' + next.lesson.id + '"><small>التالي →</small><b>' + esc(next.lesson.title) + "</b></a>";
    } else {
      pager += '<a class="next" href="#/exam"><small>التالي →</small><b>الامتحان الشامل 🏆</b></a>';
    }

    view.innerHTML =
      '<div class="lesson-wrap">' +
        '<div class="crumb"><a href="#/">الرئيسية</a><span class="sep">/</span>' +
          '<a href="#/unit/' + unit.id + '">' + esc(unit.title) + '</a><span class="sep">/</span><span>' + esc(lesson.title) + "</span></div>" +
        '<div class="lesson-head">' +
          '<span class="eyebrow">' + unit.icon + " " + esc(unit.title) + "</span>" +
          "<h1>" + lesson.icon + " " + esc(lesson.title) + "</h1>" +
          '<p class="lead">' + esc(lesson.tagline) + "</p>" +
          '<div class="lesson-meta"><span class="chip">📍 الدرس ' + pos + " من " + unit.lessons.length + "</span>" +
            '<span class="chip">⏱ ' + lesson.minutes + ' دقائق</span>' +
            '<span class="chip">🧠 ' + (lesson.quiz || []).length + ' أسئلة</span>' +
            (done ? '<span class="chip done">✓ مكتمل</span>' : "") + "</div>" +
        "</div>" +
        '<div class="lesson-body">' + lesson.blocks.map(blockHTML).join("") + "</div>" +
        '<div id="quiz-slot" style="margin-top:18px"></div>' +
        '<div class="pager">' + pager + "</div>" +
      "</div>";

    bindCodeActions();
    mountQuiz(lesson, document.getElementById("quiz-slot"));
  }

  /* ----------------------------- quiz ----------------------------- */
  function mountQuiz(lesson, slot) {
    const qs = lesson.quiz || [];
    if (!qs.length) {
      slot.innerHTML = '<div class="quiz-box"><div class="quiz-box-head"><div class="qtitle"><span class="q-ico">✅</span> خلصت الدرس؟</div></div>' +
        '<p class="muted" style="font-size:.84rem">علّم الدرس كمكتمل عشان تتابع تقدمك.</p>' +
        '<button class="btn primary" id="mark-done">علّم الدرس كمكتمل</button></div>';
      const b = document.getElementById("mark-done");
      if (b) b.addEventListener("click", function () {
        if (!S.completed[lesson.id]) { S.completed[lesson.id] = { score: 0, total: 0, at: Date.now() }; S.lastLesson = lesson.id; awardXP(10); save(); toast("تم تسجيل الدرس ✅", "good"); }
        route();
      });
      return;
    }

    let i = 0, score = 0, answered = false;
    const letters = ["أ", "ب", "ج", "د"];
    // shuffle options per question so the correct answer is not always first
    const prepared = qs.map(function (q) {
      const order = shuffle(q.options.map(function (_, idx) { return idx; }));
      return {
        q: q.q,
        options: order.map(function (idx) { return q.options[idx]; }),
        answer: order.indexOf(q.answer),
        explain: q.explain
      };
    });

    function draw() {
      answered = false;
      const q = prepared[i];
      const prog = Math.round((i / qs.length) * 100);
      slot.innerHTML = '<div class="quiz-box">' +
        '<div class="quiz-box-head"><div class="qtitle"><span class="q-ico">🧠</span> اختبر فهمك</div>' +
          '<span class="quiz-count">' + (i + 1) + " / " + qs.length + "</span></div>" +
        '<div class="quiz-track"><i style="width:' + prog + '%"></i></div>' +
        '<div class="quiz-q">' + esc(q.q) + "</div>" +
        '<div class="options">' + q.options.map(function (o, idx) {
          return '<button class="option" data-opt="' + idx + '"><span class="opt-letter">' + (letters[idx] || idx + 1) + "</span><span>" + esc(o) + "</span></button>";
        }).join("") + "</div>" +
        '<div id="q-explain"></div>' +
        '<div class="quiz-foot"><span class="hint">اختار إجابة واحدة — في شرح بعد كل سؤال</span>' +
          '<button class="btn primary" id="q-next" hidden>السؤال التالي ←</button></div>' +
      "</div>";

      const buttons = slot.querySelectorAll(".option");
      buttons.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          const ok = idx === q.answer;
          if (ok) score++;
          buttons.forEach(function (b, j) {
            b.disabled = true;
            if (j === q.answer) b.classList.add("correct");
            else if (j === idx) b.classList.add("wrong");
            else b.classList.add("dim");
          });
          slot.querySelector("#q-explain").innerHTML = '<div class="quiz-explain' + (ok ? "" : " bad") + '">' +
            "<b>" + (ok ? "إجابة صحيحة ✔" : "الإجابة الصح: " + esc(q.options[q.answer])) + "</b> " + esc(q.explain || "") + "</div>";
          const nx = slot.querySelector("#q-next");
          nx.hidden = false;
          nx.textContent = i === qs.length - 1 ? "شوف النتيجة 🎉" : "السؤال التالي ←";
          nx.onclick = function () {
            i++;
            if (i >= qs.length) result();
            else draw();
          };
        });
      });
    }

    function result() {
      const total = qs.length;
      const pct = Math.round((score / total) * 100);
      const prevBest = S.quizBest[lesson.id] || 0;
      const gained = Math.max(0, score - prevBest);
      let xp = gained * 5;
      let first = false;
      if (!S.completed[lesson.id]) { xp += 10; first = true; }
      S.quizBest[lesson.id] = Math.max(prevBest, score);
      if (!S.completed[lesson.id] || score >= (S.completed[lesson.id].score || 0)) {
        S.completed[lesson.id] = { score: Math.max(score, (S.completed[lesson.id] || {}).score || 0), total: total, at: Date.now() };
      }
      S.lastLesson = lesson.id;
      save();
      if (xp > 0) awardXP(xp);
      updateChrome();

      const lessonInfo = findLesson(lesson.id);
      const currentUnit = lessonInfo ? lessonInfo.unit : null;
      const unitPos = currentUnit ? currentUnit.lessons.indexOf(lesson) : -1;
      const next = currentUnit && unitPos >= 0 && unitPos < currentUnit.lessons.length - 1 ? currentUnit.lessons[unitPos + 1] : null;
      const isLastInUnit = !!currentUnit && unitPos === currentUnit.lessons.length - 1;
      const msg = pct === 100 ? "علامة كاملة! 🏆" : pct >= 70 ? "شغل ممتاز 👏" : pct >= 40 ? "كويس، راجع الشرح وجرّب تاني" : "محتاج مراجعة — بس ده طبيعي، جرّب تاني";

      slot.innerHTML = '<div class="quiz-box"><div class="quiz-result">' +
        '<div class="result-ring">' + ringSVG(pct, "resultGrad", 122) +
          '<div class="rr-label"><b>' + pct + '%</b><span>' + score + " من " + total + "</span></div></div>" +
        (xp > 0 ? '<div class="xp-gain">⚡ +' + xp + " XP" + (first ? " (أول إكمال +10)" : "") + "</div>" : "") +
        "<h3>" + msg + "</h3>" +
        "<p>أجبت صح على " + score + " من " + total + " أسئلة. " + (score < total ? "الأخطاء فرصة تتعلم منها — شوف الشرح فوق." : "أداء ممتاز، كمّل!") + "</p>" +
        '<div class="result-actions">' +
          '<button class="btn ghost" id="q-retry">أعد المحاولة</button>' +
          (isLastInUnit
            ? '<a class="btn primary" href="#/unit-project/' + currentUnit.id + '">مشروع المرحلة 🛠️</a>'
            : (next ? '<a class="btn primary" href="#/lesson/' + next.id + '">الدرس التالي ←</a>'
                    : '<a class="btn primary" href="#/exam">الامتحان الشامل 🏆</a>')) +
        "</div>" +
      "</div></div>";

      const rt = slot.querySelector("#q-retry");
      if (rt) rt.addEventListener("click", function () { i = 0; score = 0; draw(); });
    }

    draw();
  }

  /* ----------------------------- unit projects ----------------------------- */
  function regexMatch(source, pattern, flags) {
    try { return new RegExp(pattern, flags || "i").test(source); }
    catch (e) { return source.toLowerCase().indexOf(String(pattern || "").toLowerCase()) !== -1; }
  }
  function checkPatterns(source, check) {
    const patterns = check.patterns || [];
    let ok = patterns.some(function (p) { return regexMatch(source, p); });
    if (ok && check.reject && check.reject.some(function (p) { return regexMatch(source, p); })) ok = false;
    return ok;
  }
  function sqlOutput(sql) {
    if (!window.SQLDemo) throw new Error("محرك SQL غير متاح.");
    const db = window.SQLDemo.createDB();
    const res = db.run(sql);
    if (res.type !== "select") throw new Error("المطلوب query بتعرض نتيجة SELECT.");
    return { columns: res.columns || [], rows: res.rows || [] };
  }
  function sameSQLResult(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function evaluateUnitProject(unit, submission) {
    const project = unitAssessment(unit.id);
    const raw = String(submission || "").trim();
    if (!project) return { passed: false, checks: [{ label: "لا يوجد مشروع", ok: false }], error: "" };
    if (!raw) return { passed: false, checks: [{ label: "اكتب حل المشروع", ok: false }], error: "الحل فاضي." };

    if (project.mode === "sql") {
      const checks = [
        { label: "الـ SQL بيشتغل من غير خطأ", ok: false },
        { label: "نفس الأعمدة المطلوبة", ok: false },
        { label: "نفس البيانات والترتيب", ok: false }
      ];
      let error = "";
      try {
        const actual = sqlOutput(raw);
        const expected = sqlOutput(project.expectedQuery);
        checks[0].ok = true;
        checks[1].ok = JSON.stringify(actual.columns) === JSON.stringify(expected.columns);
        checks[2].ok = checks[1].ok && sameSQLResult(actual.rows, expected.rows);
        checks[0].label = checks[1].ok && checks[2].ok ? checks[0].label : checks[0].label;
      } catch (e) {
        error = e.message || String(e);
      }
      const passed = checks.every(function (c) { return c.ok; });
      return { passed: passed, checks: checks, error: error, score: checks.filter(function (c) { return c.ok; }).length, total: checks.length };
    }

    const checks = (project.checks || []).map(function (check) {
      return { label: check.label, ok: checkPatterns(raw, check) };
    });
    const passed = checks.length > 0 && checks.every(function (c) { return c.ok; });
    return { passed: passed, checks: checks, error: "", score: checks.filter(function (c) { return c.ok; }).length, total: checks.length };
  }
  function renderUnitProject(unit) {
    CODE_STORE = [];
    const project = unitAssessment(unit.id);
    const prog = progressForUnit(unit.id);
    const assessmentTitle = project ? project.title : "مشروع المرحلة";
    const brief = project ? project.brief : "سلّم المشروع.";
    const requirements = project ? (project.requirements || []) : [];
    const savedChecks = Array.isArray(prog.projectChecks) ? prog.projectChecks : [];
    const checks = savedChecks.length ? savedChecks : requirements.map(function (r) { return { label: r, ok: false, pending: true }; });
    const submitted = !!prog.projectSubmitted;
    const passed = !!prog.projectPassed;
    /* Once projectPassed is set (e.g. by the skip-stage exam), an older failed
       attempt's checks must not contradict it. */
    const resultPassed = passed ? true : (submitted ? checks.length > 0 && checks.every(function (c) { return c.ok; }) : passed);
    const projectSkipped = passed && !!prog.projectSkipped;
    const checksToShow = projectSkipped
      ? [{ label: "تم تخطي المشروع بامتحان شامل على المرحلة كلها", ok: true }]
      : checks;
    const error = prog.projectError || "";

    view.innerHTML =
      '<div class="assessment-page fade-in">' +
        '<div class="crumb"><a href="#/unit/' + unit.id + '">' + esc(unit.title) + '</a><span class="sep">/</span><span>مشروع</span></div>' +
        '<section class="assessment-hero project">' +
          '<span class="eyebrow">🛠️ مشروع المرحلة</span>' +
          "<h1>" + esc(assessmentTitle) + "</h1>" +
          '<p class="lead">' + esc(brief) + "</p>" +
          '<div class="lesson-meta"><span class="chip">المطلوب: حل صحيح</span><span class="chip' + (passed ? " done" : "") + '">' + (passed ? "✓ معدي" : "لسه مش معدي") + "</span></div>" +
        "</section>" +

        '<div class="assessment-layout">' +
          '<aside class="assessment-side">' +
            "<h2>متطلبات المشروع</h2>" +
            '<ul class="check-list">' + requirements.map(function (r) { return "<li><span>○</span>" + esc(r) + "</li>"; }).join("") + "</ul>" +
          "</aside>" +

          '<section class="assessment-main">' +
            '<label class="assessment-label" for="unit-project-input">حل المشروع</label>' +
            '<textarea id="unit-project-input" spellcheck="false" dir="auto" placeholder="اكتب SQL / ERD / شرح التصميم هنا…">' + esc(prog.projectSubmission || "") + "</textarea>" +
            (project && project.mode === "sql" ? '<div class="project-tip">التحقق التلقائي هيشغّل الـ query على قاعدة المتجر التجريبية ويقارن النتيجة.</div>' : '<div class="project-tip">التحقق التلقائي هيفحص العناصر المطلوبة، والتصحيح التفصيلي بيبقى واضح لك.</div>') +
            '<div class="assessment-actions">' +
              '<button type="button" class="btn primary" id="unit-project-submit">فحص المشروع وسلّمه</button>' +
              '<a class="btn ghost" href="#/unit/' + unit.id + '">رجوع للمرحلة</a>' +
            "</div>" +

            (submitted || passed
              ? '<div class="assessment-result ' + (resultPassed ? "good" : "bad") + '" id="unit-project-result">' +
                  '<h3>' + (resultPassed ? "المشروع اتقبل ✅" : "المشروع محتاج تعديل ❌") + "</h3>" +
                  '<p>' + (passed ? "خلاص تقدر تخش امتحان المرحلة." : "راجع النقاط الناقصة وحاول تاني.") + "</p>" +
                  (error ? '<div class="pg-error" style="margin-top:10px"><b>خطأ:</b> ' + esc(error) + "</div>" : "") +
                  '<ul class="check-list results">' + checksToShow.map(function (c) {
                    return '<li class="' + (c.ok ? "ok" : c.pending ? "pending" : "bad") + '"><span>' + (c.ok ? "✓" : c.pending ? "○" : "✘") + "</span>" + esc(c.label) + "</li>";
                  }).join("") + "</ul>" +
                  (passed ? '<div class="result-actions" style="margin-top:14px"><a class="btn primary" href="#/unit-exam/' + unit.id + '">ابدأ امتحان المرحلة ←</a></div>' : "") +
                "</div>"
              : "") +
          "</section>" +
        "</div>" +
      "</div>";

    const ta = document.getElementById("unit-project-input");
    const submitBtn = document.getElementById("unit-project-submit");
    if (submitBtn) submitBtn.addEventListener("click", function () {
      const value = ta ? ta.value : "";
      const wasPassed = !!progressForUnit(unit.id).projectPassed;
      const evaluation = evaluateUnitProject(unit, value);
      saveUnitProgress(unit, {
        projectSubmitted: true,
        projectSubmission: value,
        projectPassed: wasPassed || evaluation.passed,
        projectChecks: evaluation.checks,
        projectScore: evaluation.score || 0,
        projectError: evaluation.error || "",
        projectAt: Date.now()
      });
      if (!wasPassed && evaluation.passed) { awardXP(25); toast("المشروع اتقبل +25 XP 🛠️", "good"); }
      else if (!evaluation.passed) toast("المشروع محتاج تعديل", "bad");
      route();
    });
  }

  /* ----------------------------- unit exams ----------------------------- */
  function renderUnitExamLocked(unit, kind) {
    view.innerHTML =
      '<div class="locked-stage fade-in"><div class="locked-ico">🔒</div><h1>' + (kind === "exam" ? "الامتحان مقفول" : "الجزء ده مقفول") + "</h1>" +
      '<a class="btn primary" href="#/unit/' + unit.id + '">رجوع للمرحلة</a></div>';
  }
  function renderUnitExam(unit) {
    const prog = progressForUnit(unit.id);
    let questions = [], idx = 0, answers = [], submitted = false, lastResult = null;

    function intro() {
      view.innerHTML =
        '<div class="assessment-page exam-shell fade-in">' +
          '<div class="crumb"><a href="#/unit/' + unit.id + '">' + esc(unit.title) + '</a><span class="sep">/</span><span>امتحان</span></div>' +
          '<section class="assessment-hero exam">' +
            '<span class="eyebrow">🏆 امتحان المرحلة</span>' +
            "<h1>" + esc(unit.title) + "</h1>" +
            '<p class="lead">اختبار شامل على المرحلة. لازم نسبة <b>' + UNIT_PASS_PCT + '%</b> أو أكتر عشان تعدي. ممكن تعيد المحاولة.</p>' +
            '<div class="lesson-meta"><span class="chip">' + UNIT_PASS_PCT + "% نسبة النجاح</span><span class=\"chip" + (unitExamPassed(unit) ? " done" : "") + '\">' + (unitExamPassed(unit) ? "معدي" : "لسه") + "</span></div>" +
          "</section>" +
          '<div class="exam-card"><div class="game-intro">' +
            '<span class="gi-ico">🎓</span><h2>جاهز لامتحان المرحلة؟</h2>' +
            '<div class="rules">' +
              '<div class="rule"><span>✔</span><span>أسئلة من دروس المرحلة.</span></div>' +
              '<div class="rule"><span>✔</span><span>' + UNIT_PASS_PCT + '% أو أكتر للعبور.</span></div>' +
              '<div class="rule"><span>✔</span><span>المشروع لازم يبقى مقبول.</span></div>' +
            "</div>" +
            '<button class="btn primary" id="unit-exam-start">ابدأ الامتحان ←</button>' +
          "</div></div>" +
        "</div>";
      document.getElementById("unit-exam-start").addEventListener("click", start);
    }

    function start() {
      const pool = [];
      function addQ(q, src) {
        const order = shuffle(q.options.map(function (_, idx) { return idx; }));
        pool.push({
          q: q.q,
          options: order.map(function (i) { return q.options[i]; }),
          answer: order.indexOf(q.answer),
          explain: q.explain || "",
          src: src
        });
      }
      unit.lessons.forEach(function (l) {
        (l.quiz || []).forEach(function (q) { addQ(q, l.title); });
      });
      if (pool.length < 10 && C.examExtra) (C.examExtra || []).forEach(function (q) { addQ(q, "مراجعة"); });
      questions = shuffle(pool).slice(0, Math.min(10, pool.length));
      answers = new Array(questions.length).fill(null);
      idx = 0;
      submitted = false;
      lastResult = null;
      draw();
    }

    function draw() {
      const q = questions[idx];
      view.innerHTML =
        '<div class="assessment-page exam-shell">' +
          '<div class="exam-head"><div><h1>🏆 امتحان المرحلة</h1><p>' + esc(unit.title) + "</p></div>" +
            '<div class="exam-timer">سؤال ' + (idx + 1) + " من " + questions.length + "</div></div>" +
          '<div class="exam-card">' +
            '<div class="exam-progress-row"><span>التقدم</span><span>' + Math.round((idx / questions.length) * 100) + '%</span></div>' +
            '<div class="quiz-track"><i style="width:' + Math.round((idx / questions.length) * 100) + '%"></i></div>' +
            '<div class="quiz-q">' + esc(q.q) + "</div>" +
            '<div class="options" id="unit-exam-options">' + q.options.map(function (o, i) {
              return '<button class="option' + (answers[idx] === i ? " selected" : "") + '" data-opt="' + i + '">' +
                '<span class="opt-letter">' + ["أ", "ب", "ج", "د"][i] + "</span><span>" + esc(o) + "</span></button>";
            }).join("") + "</div>" +
            '<div class="quiz-foot"><span class="hint">' + esc(q.src || unit.title) + "</span>" +
              '<button class="btn primary" id="unit-exam-next"' + (answers[idx] === null ? " disabled" : "") + ">" +
                (idx === questions.length - 1 ? "إنهاء الامتحان" : "السؤال التالي ←") + "</button></div>" +
          "</div>" +
        "</div>";
      document.querySelectorAll("#unit-exam-options .option").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const i = Number(btn.getAttribute("data-opt"));
          answers[idx] = i;
          document.querySelectorAll("#unit-exam-options .option").forEach(function (b) { b.classList.toggle("selected", b === btn); });
          const nx = document.getElementById("unit-exam-next");
          if (nx) nx.disabled = false;
        });
      });
      document.getElementById("unit-exam-next").addEventListener("click", function () {
        if (answers[idx] === null) return;
        if (idx === questions.length - 1) finish();
        else { idx++; draw(); }
      });
    }

    function finish() {
      let correct = 0;
      questions.forEach(function (q, i) { if (answers[i] === q.answer) correct++; });
      const total = questions.length || 1;
      const pct = Math.round((correct / total) * 100);
      const passed = pct >= UNIT_PASS_PCT;
      const wasPassed = !!progressForUnit(unit.id).examPassed;
      const prevBest = progressForUnit(unit.id).examBest || 0;
      const xp = Math.max(0, correct - (progressForUnit(unit.id).examBestCorrect || 0)) * 3;
      submitted = true;
      lastResult = { correct: correct, total: total, pct: pct, passed: passed };
      saveUnitProgress(unit, {
        examBest: Math.max(prevBest, pct),
        examBestCorrect: Math.max(progressForUnit(unit.id).examBestCorrect || 0, correct),
        examPassed: wasPassed || passed,
        examAt: Date.now()
      });
      if (!wasPassed && passed) { awardXP(50); toast("الامتحان معدي +50 XP 🏆", "good"); }
      else if (!passed) toast("لازم " + UNIT_PASS_PCT + "% عشان تعدي", "bad");
      renderUnitExamResult(unit, lastResult, questions, answers);
    }

    intro();
    void submitted;
    void lastResult;
  }
  function renderUnitExamResult(unit, result, questions, answers) {
    const passed = result.passed;
    const unitPos = C.units.indexOf(unit);
    const nextUnit = C.units[unitPos + 1];
    const projectPassed = unitProjectPassed(unit);
    const stageExamPassed = unitExamPassed(unit);
    const bothPassed = projectPassed && stageExamPassed;
    view.innerHTML =
      '<div class="assessment-page exam-shell"><div class="exam-card"><div class="exam-result">' +
        '<div class="er-score">' + result.pct + '%</div>' +
        "<h2>" + (passed ? "الامتحان معدي ✅" : "لسه مش معدي ❌") + "</h2>" +
        "<p>أجبت صح على " + result.correct + " من " + result.total + ". المطلوب " + UNIT_PASS_PCT + '%. ' + (projectPassed ? "المشروع مقبول." : "المشروع لسه محتاج يتقبل.") + "</p>" +
        '<div class="result-actions" style="margin-top:16px">' +
          '<button class="btn ghost" id="unit-exam-again">امتحان جديد</button>' +
          '<a class="btn ghost" href="#/unit/' + unit.id + '">المرحلة</a>' +
          (bothPassed && nextUnit
            ? '<a class="btn primary" href="#/unit/' + nextUnit.id + '">المرحلة التالية ←</a>'
            : '<a class="btn primary" href="#/unit-project/' + unit.id + '">المشروع</a>') +
          (bothPassed && !nextUnit ? '<a class="btn primary" href="#/exam">الامتحان الشامل 🏆</a>' : "") +
        "</div>" +
        '<div class="review-list">' + questions.map(function (q, i) {
          const ok = answers[i] === q.answer;
          const user = answers[i] === null ? "لم تجب" : q.options[answers[i]];
          return '<div class="review-item' + (ok ? "" : " bad") + '">' +
            '<div class="ri-q">' + (i + 1) + ". " + esc(q.q) + "</div>" +
            '<div class="ri-a">✔ الصح: ' + esc(q.options[q.answer]) + "</div>" +
            (ok ? "" : '<div class="ri-w">✘ إجابتك: ' + esc(user) + "</div>") +
            (q.explain ? '<div class="ri-e">' + esc(q.explain) + "</div>" : "") +
          "</div>";
        }).join("") + "</div>" +
      "</div></div></div>";
    document.getElementById("unit-exam-again").addEventListener("click", function () { renderUnitExam(unit); });
  }

  /* ----------------------------- skip-stage exam ----------------------------- */
  /* امتحان شامل على المرحلة كلها لتخطي المرحلة:
     - 30 سؤال
     - نسبة النجاح 90%
     لو اجتيازته، بيعتبر المشروع + امتحان المرحلة + دروس المرحلة مكتملة (skipped)
     وبيفتح المرحلة اللي بعدها. */
  function unitSkipPool(unit) {
    const pool = [];
    function addQ(q, src) {
      if (!q || !q.q || !Array.isArray(q.options) || q.options.length < 2) return;
      const order = shuffle(q.options.map(function (_, idx) { return idx; }));
      pool.push({
        q: q.q,
        options: order.map(function (i) { return q.options[i]; }),
        answer: order.indexOf(q.answer),
        explain: q.explain || "",
        src: src || unit.title
      });
    }
    (unit.lessons || []).forEach(function (l) {
      (l.quiz || []).forEach(function (q) { addQ(q, l.title); });
    });
    /* بنوك أسئلة إضافية اختيارية للمرحلة (بتستخدمها وحدة SAD مثلًا) عشان
       امتحان التخطي يوصل لـ 30 سؤال من غير ما يكرر أسئلة الدروس. */
    (unit.skipExtra || []).forEach(function (q) { addQ(q, "أسئلة إضافية — " + unit.title); });
    return pool;
  }
  function pickSkipQuestions(unit, wanted) {
    const pool = shuffle(unitSkipPool(unit));
    if (!pool.length) return [];
    const picked = pool.slice(0, wanted);
    /* لو أسئلة المرحلة أقل من المطلوب، نكمّل من الأسئلة المتاحة (امتحان شامل على اللي موجود). */
    let i = 0;
    while (picked.length < wanted) { picked.push(pool[i % pool.length]); i++; }
    return shuffle(picked).slice(0, wanted);
  }
  function markUnitSkipped(unit, pct, correct, total) {
    const prog = progressForUnit(unit.id);
    const patch = {
      projectPassed: true,
      projectSkipped: prog.projectSkipped || !prog.projectPassed,
      examPassed: true,
      examBest: Math.max(prog.examBest || 0, pct),
      examBestCorrect: Math.max(prog.examBestCorrect || 0, correct),
      examAt: Date.now(),
      skipped: true,
      skippedViaExam: true,
      skippedAt: Date.now(),
      skippedBest: Math.max(prog.skippedBest || prog.skipExamBest || 0, pct),
      skipExamBest: Math.max(prog.skipExamBest || prog.skippedBest || 0, pct),
      skipExamTotal: total,
      skipExamCorrect: Math.max(prog.skipExamCorrect || 0, correct)
    };
    saveUnitProgress(unit, patch);
    /* التخطي بيعتبر دروس المرحلة اتغطت، من غير ما نخترع نتائج كويز لكل درس. */
    if (!S.completed || typeof S.completed !== "object") S.completed = {};
    (unit.lessons || []).forEach(function (l) {
      if (S.completed[l.id]) return;
      S.completed[l.id] = { score: 0, total: 0, at: Date.now(), skipped: true, via: "unit-skip-exam" };
    });
    S.lastLesson = (unit.lessons && unit.lessons.length) ? unit.lessons[unit.lessons.length - 1].id : S.lastLesson;
    save();
    updateChrome();
  }
  function renderUnitSkip(unit) {
    let questions = [], idx = 0, answers = [], submitted = false, lastResult = null;
    const totalWanted = UNIT_SKIP_QUESTIONS;
    const passPct = UNIT_SKIP_PASS_PCT;

    function intro() {
      const available = unitSkipPool(unit).length;
      view.innerHTML =
        '<div class="assessment-page exam-shell fade-in">' +
          '<div class="crumb"><a href="#/unit/' + unit.id + '">' + esc(unit.title) + '</a><span class="sep">/</span><span>تخطي المرحلة</span></div>' +
          '<section class="assessment-hero exam">' +
            '<span class="eyebrow">🚀 تخطي المرحلة — امتحان شامل</span>' +
            "<h1>" + esc(unit.title) + "</h1>" +
            '<p class="lead">عايز تخطي المرحلة دي؟ ادخل على امتحان شامل عليها كلها. لو جبت <b>' + passPct + '%</b> أو أكتر، المرحلة بتتفتح وبتبقى مكتملة من غير ما تعمل الدروس والمشروع. ممكن تعيد المحاولة.</p>' +
            '<div class="lesson-meta">' +
              '<span class="chip">' + totalWanted + " سؤال</span>" +
              '<span class="chip">' + passPct + '% نسبة النجاح</span>' +
              '<span class="chip">' + available + ' سؤال متاح في المرحلة</span>' +
              '<span class="chip' + (unitPassed(unit) ? " done" : "") + '">' + (unitPassed(unit) ? "المرحلة معدية" : "لسه") + "</span>" +
            "</div>" +
          "</section>" +
          '<div class="exam-card"><div class="game-intro">' +
            '<span class="gi-ico">📋</span><h2>شروط تخطي المرحلة</h2>' +
            '<div class="rules">' +
              '<div class="rule"><span>✔</span><span>' + totalWanted + ' سؤال شامل من دروس المرحلة كلها.</span></div>' +
              '<div class="rule"><span>✔</span><span>لازم ' + passPct + '% أو أكتر للنجاح.</span></div>' +
              '<div class="rule"><span>✔</span><span>لو نجحت، المشروع + امتحان المرحلة + الدروس بتتحسب مكتملة (تخطي).</span></div>' +
              '<div class="rule"><span>✔</span><span>لو ما نجحتش، تقدر تذاكر الدروس العادية أو تجرب تاني.</span></div>' +
              '<div class="rule"><span>✔</span><span>الأسئلة بتتخلط عشوائيًا في كل محاولة.</span></div>' +
            "</div>" +
            '<button class="btn primary" id="unit-skip-start">ابدأ الامتحان الشامل ←</button>' +
            '<a class="btn ghost" href="#/unit/' + unit.id + '" style="margin-inline-start:8px">رجوع للمرحلة</a>' +
          "</div></div>" +
        "</div>";
      document.getElementById("unit-skip-start").addEventListener("click", start);
    }

    function start() {
      questions = pickSkipQuestions(unit, totalWanted);
      answers = new Array(questions.length).fill(null);
      idx = 0;
      submitted = false;
      lastResult = null;
      if (!questions.length) {
        view.innerHTML = '<div class="locked-stage fade-in"><div class="locked-ico">🫙</div><h1>مفيش أسئلة متاحة</h1><p>المرحلة دي لسه ما فيهاش أسئلة للامتحان الشامل.</p><a class="btn primary" href="#/unit/' + unit.id + '">رجوع للمرحلة</a></div>';
        return;
      }
      draw();
    }

    function draw() {
      const q = questions[idx];
      view.innerHTML =
        '<div class="assessment-page exam-shell">' +
          '<div class="exam-head"><div><h1>🚀 امتحان شامل — تخطي المرحلة</h1><p>' + esc(unit.title) + "</p></div>" +
            '<div class="exam-timer">سؤال ' + (idx + 1) + " من " + questions.length + "</div></div>" +
          '<div class="exam-card">' +
            '<div class="exam-progress-row"><span>التقدم</span><span>' + Math.round((idx / questions.length) * 100) + '%</span></div>' +
            '<div class="quiz-track"><i style="width:' + Math.round((idx / questions.length) * 100) + '%"></i></div>' +
            '<div class="quiz-q">' + esc(q.q) + "</div>" +
            '<div class="options" id="unit-skip-options">' + q.options.map(function (o, i) {
              return '<button class="option' + (answers[idx] === i ? " selected" : "") + '" data-opt="' + i + '">' +
                '<span class="opt-letter">' + ["أ", "ب", "ج", "د"][i] + "</span><span>" + esc(o) + "</span></button>";
            }).join("") + "</div>" +
            '<div class="quiz-foot"><span class="hint">' + esc(q.src || unit.title) + "</span>" +
              '<button class="btn primary" id="unit-skip-next"' + (answers[idx] === null ? " disabled" : "") + ">" +
                (idx === questions.length - 1 ? "إنهاء الامتحان" : "السؤال التالي ←") + "</button></div>" +
          "</div>" +
        "</div>";
      document.querySelectorAll("#unit-skip-options .option").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const i = Number(btn.getAttribute("data-opt"));
          answers[idx] = i;
          document.querySelectorAll("#unit-skip-options .option").forEach(function (b) { b.classList.toggle("selected", b === btn); });
          const nx = document.getElementById("unit-skip-next");
          if (nx) nx.disabled = false;
        });
      });
      document.getElementById("unit-skip-next").addEventListener("click", function () {
        if (answers[idx] === null) return;
        if (idx === questions.length - 1) finish();
        else { idx++; draw(); }
      });
    }

    function finish() {
      let correct = 0;
      questions.forEach(function (q, i) { if (answers[i] === q.answer) correct++; });
      const total = questions.length || 1;
      const pct = Math.round((correct / total) * 100);
      const passed = pct >= passPct;
      const wasPassed = unitPassed(unit);
      submitted = true;
      lastResult = { correct: correct, total: total, pct: pct, passed: passed };
      if (passed) {
        markUnitSkipped(unit, pct, correct, total);
        if (!wasPassed) { awardXP(50); toast("تم تخطي المرحلة +50 XP 🚀", "good"); }
        else toast("الامتحان الشامل معدي بنسبة " + pct + "% ✅", "good");
      } else {
        /* نحفظ أعلى نتيجة في الامتحان الشامل من غير ما نغيّر حالة المرحلة. */
        const prog = progressForUnit(unit.id);
        saveUnitProgress(unit, {
          skipExamBest: Math.max(prog.skipExamBest || 0, pct),
          skippedBest: Math.max(prog.skippedBest || 0, pct),
          skipExamAttempts: (prog.skipExamAttempts || 0) + 1
        });
        toast("لازم " + passPct + "% عشان تخطي المرحلة — جرّب تاني", "bad");
      }
      renderUnitSkipResult(unit, lastResult, questions, answers);
      void submitted;
    }

    intro();
  }
  function renderUnitSkipResult(unit, result, questions, answers) {
    const passed = result.passed;
    const unitPos = C.units.indexOf(unit);
    const nextUnit = C.units[unitPos + 1];
    const stageDone = unitPassed(unit);
    view.innerHTML =
      '<div class="assessment-page exam-shell"><div class="exam-card"><div class="exam-result">' +
        '<div class="er-score">' + result.pct + '%</div>' +
        "<h2>" + (passed ? "تم تخطي المرحلة ✅" : "لسه مش معدي ❌") + "</h2>" +
        "<p>أجبت صح على " + result.correct + " من " + result.total + ". المطلوب " + UNIT_SKIP_PASS_PCT + '%. ' +
          (passed ? "المرحلة كلها اتحسبت مكتملة (تخطي) وفتحت اللي بعدها." : "راجع الشرح تحت، أو ذاكر الدروس والمشروع العاديين، وحاول تاني.") + "</p>" +
        '<div class="result-actions" style="margin-top:16px">' +
          '<button class="btn ghost" id="unit-skip-again">امتحان شامل جديد</button>' +
          '<a class="btn ghost" href="#/unit/' + unit.id + '">المرحلة</a>' +
          (passed && nextUnit ? '<a class="btn primary" href="#/unit/' + nextUnit.id + '">المرحلة التالية ←</a>' : "") +
          (passed && !nextUnit && stageDone ? '<a class="btn primary" href="#/exam">الامتحان الشامل 🏆</a>' : "") +
          (!passed ? '<a class="btn primary" href="#/unit/' + unit.id + '">الدروس والمشروع</a>' : "") +
        "</div>" +
        '<div class="review-list">' + questions.map(function (q, i) {
          const ok = answers[i] === q.answer;
          const user = answers[i] === null ? "لم تجب" : q.options[answers[i]];
          return '<div class="review-item' + (ok ? "" : " bad") + '">' +
            '<div class="ri-q">' + (i + 1) + ". " + esc(q.q) + "</div>" +
            '<div class="ri-a">✔ الصح: ' + esc(q.options[q.answer]) + "</div>" +
            (ok ? "" : '<div class="ri-w">✘ إجابتك: ' + esc(user) + "</div>") +
            (q.explain ? '<div class="ri-e">' + esc(q.explain) + "</div>" : "") +
          "</div>";
        }).join("") + "</div>" +
      "</div></div></div>";
    document.getElementById("unit-skip-again").addEventListener("click", function () { renderUnitSkip(unit); });
  }

  /* ----------------------------- global exam lock ----------------------------- */
  function renderExamLocked() {
    const remaining = C.units.filter(function (u) { return !unitPassed(u); });
    view.innerHTML =
      '<div class="assessment-page fade-in"><div class="locked-stage">' +
        '<div class="locked-ico">🔒</div><span class="eyebrow">امتحان شامل مقفول</span>' +
        "<h1>لازم تكمّل كل المراحل</h1>" +
        '<p class="lead">لازم كل مرحلة يبقى فيها <b>مشروع صح</b> + <b>امتحان ' + UNIT_PASS_PCT + '%</b>.</p>' +
        '<ul class="check-list">' + C.units.map(function (u) {
          const ok = unitPassed(u);
          return '<li class="' + (ok ? "ok" : "bad") + '"><span>' + (ok ? "✓" : "○") + "</span>" +
            '<a href="#/unit/' + u.id + '">' + esc(u.title) + "</a>" +
            ' <small>' + (unitProjectPassed(u) ? "مشروع ✓" : "مشروع") + " · " + (unitExamPassed(u) ? "امتحان ✓" : (progressForUnit(u.id).examBest || 0) + "%") + "</small></li>";
        }).join("") + "</ul>" +
        (remaining.length ? '<a class="btn primary" href="#/unit/' + remaining[0].id + '" style="margin-top:16px">كمّل أول مرحلة ناقصة ←</a>' : "") +
      "</div></div>";
  }

  /* ----------------------------- playground ----------------------------- */
  const PG_EXAMPLES = [
    { t: "كل المنتجات", sql: "SELECT * FROM products;" },
    { t: "فلترة وترتيب", sql: "SELECT name, price\nFROM products\nWHERE price > 100\nORDER BY price DESC;" },
    { t: "أغلى 3 منتجات", sql: "SELECT TOP 3 name, price\nFROM products\nORDER BY price DESC;" },
    { t: "تجميع حسب القسم", sql: "SELECT category_id, COUNT(*) AS products, AVG(price) AS avg_price\nFROM products\nGROUP BY category_id\nORDER BY avg_price DESC;" },
    { t: "JOIN الأقسام والمنتجات", sql: "SELECT c.name AS category, p.name, p.price\nFROM categories AS c\nINNER JOIN products AS p ON p.category_id = c.id\nORDER BY p.price DESC;" },
    { t: "LEFT JOIN العملاء والأوردرات", sql: "SELECT c.name, o.id AS order_id, o.total\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nORDER BY c.name;" },
    { t: "عملاء بدون أوردرات", sql: "SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE o.id IS NULL;" },
    { t: "تقرير مبيعات", sql: "SELECT c.name AS customer,\n       COUNT(DISTINCT o.id) AS orders_count,\n       SUM(od.quantity * od.unit_price) AS total_spent\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nLEFT JOIN order_details AS od ON od.order_id = o.id\nGROUP BY c.id, c.name\nORDER BY total_spent DESC;" },
    { t: "تحديث سعر ثم قراءة", sql: "UPDATE products\nSET price = price * 1.10\nWHERE category_id = 1;\n\nSELECT name, price FROM products WHERE category_id = 1 ORDER BY price DESC;" },
    { t: "حذف ناعم", sql: "UPDATE customers\nSET is_deleted = 1\nWHERE id = 4;\n\nSELECT id, name, is_deleted FROM customers;" },
    { t: "UNION بين جدولين", sql: "SELECT name FROM customers\nUNION\nSELECT name FROM employees;" },
    { t: "دوال نصية", sql: "SELECT id, UPPER(name) AS upper_name, LEN(name) AS name_len\nFROM customers;" }
  ];

  /* ----------------------------- PHP lab ----------------------------- */
  const PHP_LAB = [
    {
      t: "الطباعة والمتغيرات",
      code: '<?php\n$name = "طالب";\n$age = 21;\n\necho "أهلًا $name";\necho "\\nالعمر: $age";',
      out: "أهلًا طالب\nالعمر: 21",
      note: "double quotes بتعمل interpolation للمتغير، وsingle quotes بتطبع النص حرفيًا."
    },
    {
      t: "الأنواع والتحويل",
      code: '<?php\n$value = "100";\necho gettype($value); // string\n\nsettype($value, "integer");\necho gettype($value); // integer\n\n$price = "49.99";\necho (int) $price; // 49',
      out: "stringinteger\n49",
      note: "settype بتغيّر المتغير نفسه، أما (int) فبترجع نسخة جديدة."
    },
    {
      t: "الشروط و match",
      code: '<?php\n$score = 82;\n\nif ($score >= 90) {\n  echo "ممتاز";\n} elseif ($score >= 75) {\n  echo "جيد جدًا";\n} else {\n  echo "محتاج مراجعة";\n}',
      out: "جيد جدًا",
      note: "elseif بتتقيّم بالترتيب، وأول شرط يتحقق هو اللي بيتنفّذ."
    },
    {
      t: "الحلقات والمصفوفات",
      code: '<?php\n$fruits = ["تفاح", "موز", "عنب"];\n\nforeach ($fruits as $i => $fruit) {\n  echo ($i + 1) . ". $fruit\\n";\n}',
      out: "1. تفاح\n2. موز\n3. عنب",
      note: "foreach بتديك القيمة والمفتاح، والفهرسة بتبدأ من 0."
    },
    {
      t: "دالة بترجع قيمة",
      code: '<?php\nfunction priceWithTax(float $price, float $rate = 0.14): float {\n  return round($price * (1 + $rate), 2);\n}\n\necho priceWithTax(100);\necho "\\n";\necho priceWithTax(250, 0.10);',
      out: "114\n275",
      note: "القيمة الافتراضية للبارامتر بتستخدم لو المستدعي مبعتش قيمة."
    },
    {
      t: "Regex وتحقق",
      code: '<?php\n$phone = "01012345678";\n\nif (preg_match("/^01[0125][0-9]{8}$/", $phone)) {\n  echo "رقم صحيح";\n} else {\n  echo "رقم غير صحيح";\n}',
      out: "رقم صحيح",
      note: "^ بداية النص و$ نهايته، و{8} معناها 8 أرقام بالظبط."
    },
    {
      t: "فورم POST",
      code: '<?php\n$name = trim($_POST["name"] ?? "");\n\nif ($_SERVER["REQUEST_METHOD"] === "POST" && $name !== "") {\n  echo "أهلًا " . htmlspecialchars($name);\n} else {\n  echo "اكتب اسمك في الفورم";\n}',
      out: "اكتب اسمك في الفورم   (لو مفيش POST)\nأهلًا طالب        (لو اتبعت name=طالب)",
      note: "أي مدخل من المستخدم لازم يتحقق ويتطبع بـ htmlspecialchars."
    },
    {
      t: "PDO و Prepared Statement",
      code: '<?php\n$pdo = new PDO("mysql:host=localhost;dbname=shop;charset=utf8mb4", "root", "");\n$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");\n$stmt->execute(["email" => $email]);\n$user = $stmt->fetch();',
      out: "صف المستخدم اللي إيميله مطابق، أو false لو مش موجود.\n(محتاج قاعدة بيانات شغالة عشان يتنفّذ فعلًا)",
      note: "Prepared Statement بيفصل SQL عن البيانات وده بيمنع SQL Injection."
    },
    {
      t: "جلسة تسجيل دخول",
      code: '<?php\nsession_start();\n\n$_SESSION["user"] = "طالب";\n\nif (isset($_SESSION["user"])) {\n  echo "أهلًا " . htmlspecialchars($_SESSION["user"]);\n}',
      out: "أهلًا طالب",
      note: "بيانات الجلسة بتتخزن على السيرفر، والمتصفح بيحتفظ بـ Session ID."
    }
  ];

  function renderPhpLab() {
    view.innerHTML =
      '<div class="crumb"><a href="#/">الرئيسية</a><span class="sep">/</span><span>مختبر PHP</span></div>' +
      '<div class="page-head"><div class="page-head-inner"><div>' +
        '<span class="eyebrow">🧪 مختبر قراءة وتجربة</span>' +
        "<h1>مختبر PHP</h1>" +
        "<p>اختار مثال، اقرأ الكود، وشوف الناتج المتوقع. المتصفح مبيشغّلش PHP — التنفيذ الحقيقي بيحتاج سيرفر PHP (XAMPP / Laragon / <code>php -S</code>).</p>" +
      "</div></div></div>" +

      '<div class="pg-layout">' +
        '<aside class="schema-panel"><div class="schema-head"><b>أمثلة PHP</b><span>' + PHP_LAB.length + " أمثلة</span></div>" +
          '<div class="schema-list" id="php-example-list">' + PHP_LAB.map(function (s, i) {
            return '<button class="st-btn php-example' + (i === 0 ? " active" : "") + '" data-php-ex="' + i + '">' +
              '<span class="st-ico">' + (i + 1) + "</span>" + esc(s.t) + "</button>";
          }).join("") + "</div>" +
        "</aside>" +
        '<div class="pg-main">' +
          '<div class="pg-toolbar">' +
            '<span class="chip">🐘 PHP 8</span>' +
            '<div class="spacer"></div>' +
            '<button class="btn ghost small" id="php-copy">📋 نسخ الكود</button>' +
            '<button class="btn primary small" id="php-expect">👁 اعرض الناتج المتوقع</button>' +
          "</div>" +
          '<div class="pg-editor"><div class="pg-editor-head">' +
            '<span class="dots"><i></i><i></i><i></i></span><span class="fname">example.php</span><span class="keys">Ctrl + Enter = الناتج</span>' +
          "</div>" +
          '<textarea id="php-code" spellcheck="false" dir="ltr" aria-label="محرر PHP"></textarea></div>' +
          '<div class="pg-actions"><span class="pg-status" id="php-status">اختار مثال من القائمة أو عدّل الكود.</span></div>' +
          '<div id="php-output"><div class="pg-result"><div class="res-empty"><span class="big">💡</span>الناتج المتوقع هيظهر هنا. ده ناتج تعليمي مش تنفيذ حقيقي.</div></div></div>' +
        "</div>" +
      "</div>";

    const ta = document.getElementById("php-code");
    const out = document.getElementById("php-output");
    const status = document.getElementById("php-status");
    let current = 0;

    function load(i) {
      current = i;
      ta.value = PHP_LAB[i].code;
      document.querySelectorAll("[data-php-ex]").forEach(function (b) {
        b.classList.toggle("active", Number(b.getAttribute("data-php-ex")) === i);
      });
      status.textContent = PHP_LAB[i].t + " — " + PHP_LAB[i].note;
      out.innerHTML = '<div class="pg-result"><div class="res-empty"><span class="big">💡</span>اضغط «اعرض الناتج المتوقع» أو Ctrl + Enter.</div></div>';
      ta.focus();
    }

    function showExpected() {
      S.phpRuns = (S.phpRuns || 0) + 1;
      markActive();
      save();
      updateChrome();
      out.innerHTML = '<div class="pg-result"><div class="pg-result-head"><b>الناتج المتوقع</b><span class="meta">' + esc(PHP_LAB[current].t) + '</span></div>' +
        '<pre class="php-lab-out">' + esc(PHP_LAB[current].out) + "</pre>" +
        '<div class="pg-msg" style="margin:10px 14px 14px">' + esc(PHP_LAB[current].note) + "</div></div>";
      status.textContent = "ده ناتج متوقع للكود الأصلي — لو عدّلت الكود، شغّله على سيرفر PHP.";
    }

    document.querySelectorAll("[data-php-ex]").forEach(function (btn) {
      btn.addEventListener("click", function () { load(Number(btn.getAttribute("data-php-ex"))); });
    });
    document.getElementById("php-copy").addEventListener("click", function () {
      const text = ta.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { toast("تم نسخ الكود 📋", "good"); },
          function () { toast("النسخ مش متاح — حدد الكود وانسخه يدويًا", "bad"); });
      } else {
        ta.select();
        document.execCommand("copy");
        toast("تم نسخ الكود 📋", "good");
      }
    });
    document.getElementById("php-expect").addEventListener("click", showExpected);
    ta.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); showExpected(); }
    });

    load(0);
  }

  function renderNoLab() {
    const meta = subjectMeta();
    const noLabText = SUBJECT === "sad"
      ? "المادة دي تحليل وتصميم نظم، فالتطبيق فيها بيبقى على الورق: ERD، DFD، وقاموس بيانات. تقدر تتدرب على المفاهيم من خلال الألعاب، وتحل مشروع كل مرحلة."
      : SUBJECT === "win"
        ? "أوامر ويندوز بتتنفذ على جهازك مباشرة من CMD أو PowerShell. انسخ الأوامر من الدروس وجرّبها على التيرمينال، واتدرب على المفاهيم من الألعاب، وحل مشروع كل مرحلة."
      : SUBJECT === "html"
        ? "HTML5 لغة توصيف صفحات الويب: الكود بيتكتب في ملفات .html والمتصفح بيرسمها. اقرأ الأمثلة وانسخها وجرّبها في محرر أو صفحة تجريبية، واتدرب على المفاهيم من الألعاب، وحل مشروع كل مرحلة."
      : SUBJECT === "css"
        ? "CSS3 مسؤولة عن شكل وتنسيق صفحات الويب. انسخ أمثلة الكود وجرّبها في ملف .css مربوط بصفحة HTML أو من DevTools، واتدرب على المفاهيم من الألعاب، وحل مشروع كل مرحلة."
        : "المادة دي ملهاش مختبر كود داخل الموقع. تقدر تتدرب على المفاهيم من خلال الألعاب، وتحل مشروع كل مرحلة.";
    view.innerHTML = '<div class="empty-state"><span class="big">' + (meta.icon || "🧠") + '</span>' +
      '<h2 style="margin:10px 0 6px">' + esc(subjectName()) + ' ملهاش مختبر كود</h2>' +
      '<p class="muted" style="max-width:560px;margin:0 auto 18px">' + esc(noLabText) + '</p>' +
      '<div class="result-actions" style="justify-content:center">' +
        '<a class="btn primary" href="#/games">🎮 افتح الألعاب</a>' +
        '<a class="btn ghost" href="#/lesson/' + (FLAT[0] ? FLAT[0].lesson.id : "") + '">ابدأ من الدرس الأول</a>' +
      '</div></div>';
  }

  function renderPlayground() {
    const lab = subjectMeta().lab;
    if (lab === "php") return renderPhpLab();
    if (lab !== "sql") return renderNoLab();
    if (!PGDB) PGDB = window.SQLDemo.createDB();
    const schema = window.SQLDemo.getSchema(PGDB);
    const pending = window.__pendingSQL || "";
    window.__pendingSQL = "";

    view.innerHTML =
      '<div class="crumb"><a href="#/">الرئيسية</a><span class="sep">/</span><span>مختبر SQL</span></div>' +
      '<div class="page-head"><div class="page-head-inner"><div>' +
        '<span class="eyebrow">🧪 تعلّم بالتنفيذ</span>' +
        "<h1>مختبر SQL</h1>" +
        "<p>اكتب استعلامك وشغّله على قاعدة بيانات متجر إلكتروني جاهزة. المختبر بيدعم SELECT وWHERE وJOIN وGROUP BY وORDER BY وTOP، وكمان INSERT وUPDATE وDELETE وTRUNCATE. تقدر تعيد ضبط البيانات في أي وقت.</p>" +
      "</div></div></div>" +

      '<div class="pg-layout">' +
        '<aside class="schema-panel"><div class="schema-head"><b>جداول الديمو</b><span>' + schema.length + " جداول</span></div>" +
          '<div class="schema-list" id="schema-list">' + schema.map(function (t) {
            return '<div class="schema-table" data-table="' + t.name + '">' +
              '<button class="st-btn"><span class="st-ico">T</span>' + t.name + '<span class="st-count">' + t.count + "</span></button>" +
              '<div class="st-cols">' + t.columns.map(function (c) {
                return '<div class="st-col">' + (c.pk ? '<span class="pk">PK</span>' : "") + "<span>" + c.name + '</span><span class="type">' + c.type + "</span></div>";
              }).join("") + "</div>" +
            "</div>";
          }).join("") + "</div>" +
        "</aside>" +
        '<div class="pg-main">' +
          '<div class="pg-toolbar">' +
            '<select class="example-select" id="pg-examples" aria-label="أمثلة جاهزة">' +
              '<option value="">📚 اختار مثال جاهز…</option>' +
              PG_EXAMPLES.map(function (e, i) { return '<option value="' + i + '">' + esc(e.t) + "</option>"; }).join("") +
            "</select>" +
            '<div class="spacer"></div>' +
            '<button class="btn ghost small" id="pg-reset">♻️ إعادة ضبط البيانات</button>' +
          "</div>" +
          '<div class="examples-row" id="pg-chips">' + PG_EXAMPLES.slice(0, 5).map(function (e, i) {
            return '<button class="example-chip" data-ex="' + i + '">' + esc(e.t) + "</button>";
          }).join("") + "</div>" +
          '<div class="pg-editor"><div class="pg-editor-head">' +
            '<span class="dots"><i></i><i></i><i></i></span><span class="fname">query.sql</span><span class="keys">Ctrl + Enter = تنفيذ</span>' +
          "</div>" +
          '<textarea id="pg-sql" spellcheck="false" dir="ltr" aria-label="محرر SQL">' + esc(pending || "SELECT * FROM products;") + "</textarea></div>" +
          '<div class="pg-actions">' +
            '<button class="btn primary" id="pg-run">▶ تنفيذ الاستعلام</button>' +
            '<button class="btn ghost" id="pg-clear">مسح</button>' +
            '<span class="pg-status" id="pg-status">جاهز — اكتب SQL واضغط تنفيذ</span>' +
          "</div>" +
          '<div id="pg-output"><div class="pg-result"><div class="res-empty"><span class="big">💡</span>النتيجة هتظهر هنا. جرّب مثال من فوق أو اكتب استعلامك.</div></div></div>' +
        "</div>" +
      "</div>";

    const ta = document.getElementById("pg-sql");
    const out = document.getElementById("pg-output");
    const status = document.getElementById("pg-status");

    function refreshCounts() {
      window.SQLDemo.getSchema(PGDB).forEach(function (t) {
        const el = document.querySelector('.schema-table[data-table="' + t.name + '"] .st-count');
        if (el) el.textContent = t.count;
      });
    }

    document.querySelectorAll(".schema-table .st-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const box = btn.closest(".schema-table");
        const name = box.getAttribute("data-table");
        if (btn.dataset.loaded === "1") { box.classList.toggle("open"); return; }
        btn.dataset.loaded = "1";
        box.classList.add("open");
        const sql = "SELECT * FROM " + name + ";";
        ta.value = sql;
      });
    });

    document.getElementById("pg-examples").addEventListener("change", function (e) {
      const idx = e.target.value;
      if (idx === "") return;
      ta.value = PG_EXAMPLES[Number(idx)].sql;
      ta.focus();
    });
    document.querySelectorAll("[data-ex]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ta.value = PG_EXAMPLES[Number(btn.getAttribute("data-ex"))].sql;
        ta.focus();
      });
    });
    document.getElementById("pg-clear").addEventListener("click", function () {
      ta.value = "";
      out.innerHTML = '<div class="pg-result"><div class="res-empty"><span class="big">💡</span>النتيجة هتظهر هنا. اكتب query جديد واضغط تنفيذ.</div></div>';
      status.textContent = "تم المسح — جاهز";
      ta.focus();
    });
    document.getElementById("pg-reset").addEventListener("click", function () {
      PGDB.reset();
      toast("تمت إعادة ضبط بيانات الديمو ♻️", "good");
      status.textContent = "تمت إعادة الضبط";
      refreshCounts();
      out.innerHTML = '<div class="pg-result"><div class="res-empty"><span class="big">♻️</span>البيانات رجعت لحالتها الأصلية.</div></div>';
    });
    document.getElementById("pg-run").addEventListener("click", run);
    ta.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); }
    });

    function run() {
      const sql = ta.value.trim();
      if (!sql) { status.textContent = "اكتب استعلام الأول 🙂"; toast("مفيش استعلام 🙂", "bad"); return; }
      const t0 = performance.now();
      try {
        const res = PGDB.run(sql);
        const ms = Math.round(performance.now() - t0);
        status.textContent = "تم التنفيذ في " + ms + " ms";
        S.pgRuns = (S.pgRuns || 0) + 1;
        markActive();
        save();
        refreshCounts();
        renderResult(res, ms, out);
      } catch (err) {
        const ms = Math.round(performance.now() - t0);
        status.textContent = "خطأ في الاستعلام";
        out.innerHTML = '<div class="pg-error"><b>خطأ:</b> ' + esc(err.message || String(err)) + "</div>";
      }
    }
  }

  function renderResult(res, ms, out) {
    if (res.type === "select") {
      const cols = res.columns || [];
      const rows = res.rows || [];
      let body;
      if (!rows.length) {
        body = '<div class="res-empty"><span class="big">🫙</span>الاستعلام رجع 0 صفوف — جرّب تغيّر الشرط.</div>';
      } else {
        body = '<div class="res-table-wrap"><table class="res-table"><thead><tr>' +
          cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") +
          "</tr></thead><tbody>" + rows.map(function (r) {
            return "<tr>" + r.map(function (v) {
              return v === null ? '<td class="null">NULL</td>' : "<td>" + esc(v) + "</td>";
            }).join("") + "</tr>";
          }).join("") + "</tbody></table></div>";
      }
      out.innerHTML = '<div class="pg-result"><div class="pg-result-head"><b>نتيجة الاستعلام</b>' +
        '<span class="meta">' + rows.length + " صف · " + ms + " ms</span></div>" + body + "</div>" +
        ((res.messages && res.messages.length) ? '<div class="pg-msg" style="margin-top:10px">' + esc(res.messages.join(" ")) + "</div>" : "");
    } else {
      out.innerHTML = '<div class="pg-result"><div class="pg-result-head"><b>تم التنفيذ</b><span class="meta">' + ms + " ms</span></div>" +
        '<div style="padding:14px"><div class="pg-msg">' + esc(res.message || "تم تنفيذ الأمر.") + "</div></div></div>";
    }
  }

  /* ----------------------------- games ----------------------------- */
  function renderGames() {
    const games = ((window.Games && window.Games.list) || []).filter(function (g) { return (g.subject || "sql") === SUBJECT; });
    const meta = subjectMeta();
    view.innerHTML =
      '<div class="page-head"><div class="page-head-inner"><div>' +
        '<span class="eyebrow">🎮 تعلّم وإنت بتلعب</span>' +
        "<h1>ألعاب " + esc(subjectName()) + "</h1>" +
        "<p>" + esc(meta.gamesBlurb || "ألعاب قصيرة بتغطي أهم مفاهيم المادة. كل لعبة بتسجل أعلى نتيجة ليك.") + "</p>" +
      "</div></div></div>" +
      '<div class="game-grid">' + games.map(gameCard).join("") + "</div>" +
      '<div class="callout tip" style="margin-top:24px"><span class="c-ico">⚡</span><div><b>نصيحة</b>العب بعد كل وحدة دراسية. اللعبة بتكشف اللي فهمته فعلًا من اللي حفظته بس.</div></div>';
  }

  function renderGame(id) {
    const def = (window.Games && window.Games.list.find(function (g) { return g.id === id; }));
    if (!def) {
      view.innerHTML = '<div class="empty-state"><span class="big">🤔</span>اللعبة غير موجودة. <a class="link" href="#/games">رجوع للألعاب</a></div>';
      return;
    }
    view.innerHTML = '<div class="crumb"><a href="#/">الرئيسية</a><span class="sep">/</span><a href="#/games">الألعاب</a><span class="sep">/</span><span>' + esc(def.title) + "</span></div>" +
      '<div id="game-root"></div>';

    const api = {
      best: function (gid) { return S.gameBest[gid] || 0; },
      submit: function (gid, score) {
        const prev = S.gameBest[gid] || 0;
        const xp = Math.max(0, score - prev);
        if (score > prev) S.gameBest[gid] = score;
        save();
        if (xp > 0) awardXP(xp);
        updateChrome();
        return { best: S.gameBest[gid] || 0, xp: xp };
      },
      toast: toast
    };
    window.Games.mount(id, document.getElementById("game-root"), api);
  }

  /* ----------------------------- exam ----------------------------- */
  function renderExam() {
    let questions = [], idx = 0, answers = [], remaining = 600, timer = null, started = false;
    const meta = subjectMeta();

    function intro() {
      view.innerHTML =
        '<div class="exam-shell">' +
          '<div class="crumb"><a href="#/">الرئيسية</a><span class="sep">/</span><span>الامتحان الشامل</span></div>' +
          '<div class="exam-head"><div><h1>🏆 الامتحان الشامل — ' + esc(subjectName()) + '</h1><p>20 سؤال عشوائي من كل الوحدات + أسئلة مراجعة إضافية.</p></div></div>' +
          '<div class="exam-card"><div class="game-intro">' +
            '<span class="gi-ico">🏆</span><h2>جاهز للتحدي؟</h2>' +
            "<p>" + esc(meta.examBlurb || "الامتحان بيغطي كل حاجة في المادة: المفاهيم الأساسية، التطبيقات، والمراجعة.") + "</p>" +
            '<div class="rules">' +
              '<div class="rule"><span>✔</span><span>20 سؤال اختيار من متعدد.</span></div>' +
              '<div class="rule"><span>✔</span><span>10 دقائق — عداد تنازلي.</span></div>' +
              '<div class="rule"><span>✔</span><span>مفيش رجوع لسؤال فات، فاختار بتركيز.</span></div>' +
              '<div class="rule"><span>✔</span><span>الأسئلة من كل الوحدات + مراجعة إضافية.</span></div>' +
              '<div class="rule"><span>✔</span><span>أفضل نتيجة بتتحفظ، والـ XP بيتحسب على التحسن.</span></div>' +
            "</div>" +
            '<button class="btn primary" id="exam-start">ابدأ الامتحان ←</button>' +
          "</div></div>" +
        "</div>";
      document.getElementById("exam-start").addEventListener("click", start);
    }

    function start() {
      started = true;
      const pool = [];
      function addQ(q, src) {
        const order = shuffle(q.options.map(function (_, idx) { return idx; }));
        pool.push({
          q: q.q,
          options: order.map(function (i) { return q.options[i]; }),
          answer: order.indexOf(q.answer),
          explain: q.explain,
          src: src
        });
      }
      C.units.forEach(function (u) {
        u.lessons.forEach(function (l) {
          (l.quiz || []).forEach(function (q) {
            addQ(q, l.title);
          });
        });
      });
      (C.examExtra || []).forEach(function (q) {
        addQ(q, "مراجعة");
      });
      questions = shuffle(pool).slice(0, 20);
      answers = new Array(questions.length).fill(null);
      idx = 0;
      remaining = 600;
      draw();
      clearTimers();
      timer = setInterval(function () {
        remaining--;
        const el = document.getElementById("exam-timer");
        if (el) {
          el.textContent = "⏱ " + mmss(remaining);
          el.classList.toggle("low", remaining <= 60);
        }
        if (remaining <= 0) { clearTimers(); finish(true); }
      }, 1000);
      activeTimer = timer;
    }

    function mmss(s) {
      s = Math.max(0, s);
      const m = Math.floor(s / 60);
      const r = s % 60;
      return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
    }

    function draw() {
      const q = questions[idx];
      view.innerHTML =
        '<div class="exam-shell">' +
          '<div class="exam-head"><div><h1>🏆 الامتحان الشامل — ' + esc(subjectName()) + '</h1><p>سؤال ' + (idx + 1) + " من " + questions.length + "</p></div>" +
            '<div class="exam-timer' + (remaining <= 60 ? " low" : "") + '" id="exam-timer">⏱ ' + mmss(remaining) + "</div></div>" +
          '<div class="exam-card">' +
            '<div class="exam-progress-row"><span>التقدم</span><span>' + Math.round((idx / questions.length) * 100) + "%</span></div>" +
            '<div class="quiz-track"><i style="width:' + Math.round((idx / questions.length) * 100) + '%"></i></div>' +
            '<div class="quiz-q">' + esc(q.q) + "</div>" +
            '<div class="options" id="exam-options">' + q.options.map(function (o, i) {
              return '<button class="option' + (answers[idx] === i ? " selected" : "") + '" data-opt="' + i + '">' +
                '<span class="opt-letter">' + ["أ", "ب", "ج", "د"][i] + "</span><span>" + esc(o) + "</span></button>";
            }).join("") + "</div>" +
            '<div class="quiz-foot"><span class="hint">مصدر السؤال: ' + esc(q.src) + "</span>" +
              '<button class="btn primary" id="exam-next"' + (answers[idx] === null ? " disabled" : "") + ">" +
                (idx === questions.length - 1 ? "إنهاء الامتحان" : "السؤال التالي ←") + "</button></div>" +
          "</div>" +
        "</div>";

      document.querySelectorAll("#exam-options .option").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const i = Number(btn.getAttribute("data-opt"));
          answers[idx] = i;
          document.querySelectorAll("#exam-options .option").forEach(function (b) {
            b.classList.toggle("selected", b === btn);
          });
          const nx = document.getElementById("exam-next");
          if (nx) nx.disabled = false;
        });
      });
      document.getElementById("exam-next").addEventListener("click", function () {
        if (answers[idx] === null) return;
        if (idx === questions.length - 1) { clearTimers(); finish(false); }
        else { idx++; draw(); }
      });
    }

    function finish(auto) {
      clearTimers();
      let correct = 0;
      questions.forEach(function (q, i) { if (answers[i] === q.answer) correct++; });
      const pct = Math.round((correct / questions.length) * 100);
      const prev = examStat(SUBJECT);
      const xp = Math.max(0, correct - prev.correct) * 5;
      S.examBestBy[SUBJECT] = {
        best: Math.max(prev.best, pct),
        correct: Math.max(prev.correct, correct)
      };
      // Keep the legacy global SQL fields in sync for old saved data/UI.
      if (SUBJECT === "sql") {
        S.examBest = S.examBestBy.sql.best;
        S.examBestCorrect = S.examBestBy.sql.correct;
      }
      save();
      if (xp > 0) awardXP(xp);
      updateChrome();

      const msg = pct >= 90 ? "ممتاز! جاهز للمشروع 🏆" :
        pct >= 75 ? "مستوى قوي جدًا 👏" :
        pct >= 50 ? "أساس كويس — راجع الأخطاء وهتتحسن" :
        "محتاج مراجعة، بس كل محاولة بتفرق 💪";

      view.innerHTML =
        '<div class="exam-shell"><div class="exam-card"><div class="exam-result">' +
          '<div class="er-score">' + pct + "%</div>" +
          "<h2>" + (auto ? "انتهى الوقت ⏱" : "خلصت الامتحان!") + "</h2>" +
          "<p>" + msg + " — أجبت صح على " + correct + " من " + questions.length + " سؤال.</p>" +
          (xp > 0 ? '<div class="xp-gain" style="margin-top:12px">⚡ +' + xp + " XP</div>" : "") +
          '<div class="result-actions" style="margin-top:16px">' +
            '<button class="btn primary" id="exam-again">امتحان جديد</button>' +
            '<a class="btn ghost" href="#/">الرئيسية</a>' +
            '<a class="btn ghost" href="#/lesson/' + FLAT[FLAT.length - 1].lesson.id + '">مراجعة سريعة</a>' +
          "</div>" +
          '<div class="review-list">' + questions.map(function (q, i) {
            const ok = answers[i] === q.answer;
            const user = answers[i] === null ? "لم تجب" : q.options[answers[i]];
            return '<div class="review-item' + (ok ? "" : " bad") + '">' +
              '<div class="ri-q">' + (i + 1) + ". " + esc(q.q) + "</div>" +
              '<div class="ri-a">✔ الصح: ' + esc(q.options[q.answer]) + "</div>" +
              (ok ? "" : '<div class="ri-w">✘ إجابتك: ' + esc(user) + "</div>") +
              (q.explain ? '<div class="ri-e">' + esc(q.explain) + "</div>" : "") +
            "</div>";
          }).join("") + "</div>" +
        "</div></div></div>";

      document.getElementById("exam-again").addEventListener("click", function () { intro(); });
    }

    intro();
  }

  /* ----------------------------- contact + EmailJS ----------------------------- */
  function renderContact() {
    CODE_STORE = [];
    const contactEmail = "kerilesaziz12@gmail.com";
    const contactPhone = "01288738812";
    const whatsappNumber = "201288738812";

    view.innerHTML =
      '<div class="contact-page fade-in">' +
        '<section class="contact-hero">' +
          '<span class="eyebrow">✉️ تواصل معي</span>' +
          "<h1>صفحة التواصل</h1>" +
          '<p class="lead">ابعت رسالة، والرسالة بتتوجه للبريد الشخصي. ممكن تتواصل كمان عن طريق الإيميل أو الواتس اب أو المكالمة.</p>' +
        "</section>" +

        '<div class="contact-layout">' +
          '<aside class="contact-card">' +
            "<h2>طرق التواصل</h2>" +
            '<a class="contact-method" href="mailto:' + contactEmail + '" dir="ltr"><span>📧</span><div><b>Email</b><small>' + contactEmail + "</small></div></a>" +
            '<a class="contact-method" href="tel:+201288738812"><span>📞</span><div><b>Phone</b><small dir="ltr">' + contactPhone + "</small></div></a>" +
            '<a class="contact-method" href="https://wa.me/' + whatsappNumber + '" target="_blank" rel="noopener noreferrer"><span>💬</span><div><b>WhatsApp</b><small dir="ltr">' + contactPhone + "</small></div></a>" +
            '<p class="contact-note">البريد: <span dir="ltr">kerilesaziz12@gmail.com</span><br>الرقم / واتس اب: <span dir="ltr">01288738812</span></p>' +
          "</aside>" +

          '<section id="emailDialog" class="contact-form-card" aria-labelledby="email-dialog-title">' +
            '<div class="contact-form-head"><span>Send message</span><span aria-hidden="true">↗</span></div>' +
            '<h2 id="email-dialog-title">اكتب رسالتك</h2>' +
            '<form id="emailForm" class="email-form">' +
              '<label class="contact-field"><span>Name</span><input type="text" name="name" autocomplete="name" placeholder="اسمك" required maxlength="80" /></label>' +
              '<label class="contact-field"><span>Email</span><input type="email" name="email" autocomplete="email" placeholder="you@example.com" dir="ltr" required maxlength="120" /></label>' +
              '<label class="contact-field"><span>Subject</span><input type="text" name="subject" placeholder="موضوع الرسالة" required maxlength="120" /></label>' +
              '<label class="contact-field"><span>Message</span><textarea name="message" placeholder="اكتب رسالتك هنا…" required minlength="3" maxlength="3000"></textarea></label>' +
              '<button class="btn primary block" id="sendEmailButton" type="submit">Send message <span>↗</span></button>' +
              '<p class="email-form-status" id="emailFormStatus" role="status" aria-live="polite"></p>' +
              '<a class="fallback-link" id="emailFallbackLink" hidden>Open email app instead</a>' +
            "</form>" +
          "</section>" +
        "</div>" +

        '<footer class="contact-page-footer">created by keroles aziz2026</footer>' +
      "</div>";

    const emailDialog = document.getElementById("emailDialog");
    const emailForm = document.getElementById("emailForm");
    const sendEmailButton = document.getElementById("sendEmailButton");
    const emailFormStatus = document.getElementById("emailFormStatus");
    const emailFallbackLink = document.getElementById("emailFallbackLink");

    // EmailJS public key is intentionally not hard-coded. Provide window.EMAILJS_PUBLIC_KEY if needed.
    if (window.emailjs && typeof window.emailjs.init === "function") {
      const publicKey = window.EMAILJS_PUBLIC_KEY || window.EMAILJS_PUBLIC_USER_ID || "";
      if (publicKey && !window.__sqlquestEmailJsInitialized) {
        window.emailjs.init(publicKey);
        window.__sqlquestEmailJsInitialized = true;
      }
    }

    if (emailDialog) emailDialog.addEventListener("close", () => {
      if (emailFormStatus) {
        emailFormStatus.textContent = "";
        emailFormStatus.removeAttribute("data-state");
      }
      if (emailFallbackLink) {
        emailFallbackLink.hidden = true;
        emailFallbackLink.removeAttribute("href");
      }
    });

    if (emailForm) emailForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (!emailForm.reportValidity()) return;

      sendEmailButton.disabled = true;
      sendEmailButton.textContent = "Sending...";
      emailFormStatus.removeAttribute("data-state");
      emailFormStatus.textContent = "Sending your message...";
      emailFallbackLink.hidden = true;
      emailFallbackLink.removeAttribute("href");

      try {
        if (!window.emailjs) throw new Error("Email service unavailable");
        await window.emailjs.sendForm("service_pb1dtfx", "template_3sn7g48", emailForm);
        emailFormStatus.dataset.state = "success";
        emailFormStatus.textContent = "Message sent successfully!";
        emailForm.reset();
      } catch (error) {
        window.__lastEmailJSError = error;
        console.error("EmailJS send failed:", error);
        emailFormStatus.dataset.state = "error";
        emailFormStatus.textContent = "Failed to send message. Please try again or use your email app.";
        const formData = new FormData(emailForm);
        const body = `From: ${formData.get("name")}\nReply-to: ${formData.get("email")}\n\n${formData.get("message")}`;
        emailFallbackLink.href = `mailto:kerilesaziz12@gmail.com?subject=${encodeURIComponent(formData.get("subject"))}&body=${encodeURIComponent(body)}`;
        emailFallbackLink.hidden = false;
      } finally {
        sendEmailButton.disabled = false;
        sendEmailButton.innerHTML = "Send message <span>↗</span>";
      }
    });
  }

  /* ----------------------------- glossary ----------------------------- */
  function renderGlossary() {
    view.innerHTML =
      '<div class="page-head"><div class="page-head-inner"><div>' +
        '<span class="eyebrow">📚 مصطلحات</span>' +
        "<h1>قاموس المصطلحات</h1>" +
        "<p>كل مصطلح بالعربي والإنجليزي مع تعريف متعمّق ومثال. ابحث بالعربي أو الإنجليزي في أي وقت.</p>" +
      "</div></div></div>" +
      '<div class="glossary-search"><span class="gs-ico">🔎</span><input id="gloss-input" type="search" placeholder="ابحث عن مصطلح… (مثال: JOIN أو مفتاح)" autocomplete="off" /></div>' +
      '<div id="gloss-count" class="table-caption" style="margin-bottom:10px"></div>' +
      '<div class="glossary-grid" id="gloss-grid"></div>';

    const input = document.getElementById("gloss-input");
    const grid = document.getElementById("gloss-grid");
    const count = document.getElementById("gloss-count");

    function paint(filter) {
      const q = (filter || "").trim().toLowerCase();
      const list = (C.glossary || []).filter(function (g) {
        if (!q) return true;
        return (g.term + " " + g.ar + " " + g.def + " " + (g.ex || "")).toLowerCase().indexOf(q) !== -1;
      });
      count.textContent = list.length + " من " + (C.glossary || []).length + " مصطلح";
      grid.innerHTML = list.length ? list.map(function (g) {
        return '<div class="glossary-card"><h3>' + esc(g.ar) + ' <span class="en-term">' + esc(g.term) + "</span></h3>" +
          "<p>" + esc(g.def) + "</p>" +
          (g.ex ? '<span class="ex">' + esc(g.ex) + "</span>" : "") +
        "</div>";
      }).join("") : '<div class="empty-state"><span class="big">🔍</span>مفيش نتائج — جرّب كلمة تانية.</div>';
    }
    paint("");
    input.addEventListener("input", function () { paint(input.value); });
  }

  /* ----------------------------- modal ----------------------------- */
  let modalEsc = null;
  function openModal(cardHtml, opts) {
    opts = opts || {};
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = '<div class="modal-overlay" id="modal-overlay"><div class="modal-card" role="dialog" aria-modal="true">' +
      cardHtml + "</div></div>";
    document.body.classList.add("no-scroll");
    const ov = document.getElementById("modal-overlay");
    if (opts.dismissible !== false && ov) {
      ov.addEventListener("click", function (e) { if (e.target === ov) closeModal(); });
    }
    root.querySelectorAll("[data-close]").forEach(function (b) {
      b.addEventListener("click", closeModal);
    });
    modalEsc = function (e) { if (e.key === "Escape") closeModal(); };
    document.addEventListener("keydown", modalEsc);
    const first = root.querySelector("input");
    if (first) setTimeout(function () { try { first.focus(); first.select(); } catch (e) { /* ignore */ } }, 80);
  }
  function closeModal() {
    const root = document.getElementById("modal-root");
    if (root) root.innerHTML = "";
    document.body.classList.remove("no-scroll");
    if (modalEsc) { document.removeEventListener("keydown", modalEsc); modalEsc = null; }
  }
  function formErr(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg || "";
    el.hidden = !msg;
  }
  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  /* ----------------------------- auth ----------------------------- */
  function showAuth(mode, opts) {
    if (!window.Auth) return;
    opts = opts || {};
    const root = document.getElementById("auth-root");
    if (!root) return;
    const canClose = opts.dismissible !== false;
    const hasGuest = Auth.hasGuestProgress();
    let m = mode === "signin" ? "signin" : "signup";

    function close() { root.innerHTML = ""; }

    function afterAuth(res, migrated) {
      close();
      reloadProgress();
      updateUserChrome();
      updateChrome();
      go("#/choose");
      toast(migrated
        ? "أهلًا " + res.user.name + " — نقلنا تقدمك القديم لحسابك ⚡"
        : "أهلًا " + res.user.name + " 👋", "good");
    }

    function asGuest() {
      Auth.enterGuest();
      close();
      reloadProgress();
      updateUserChrome();
      updateChrome();
      go("#/choose");
    }

    function draw() {
      const isSignup = m === "signup";
      root.innerHTML =
        '<div class="auth-overlay">' +
          '<div class="auth-card" role="dialog" aria-modal="true" aria-label="الحساب">' +
            (canClose ? '<button type="button" class="auth-close" id="auth-close" aria-label="إغلاق">✕</button>' : "") +
            '<div class="auth-logo">' +
              '<span class="auth-logo-mark">LQ</span>' +
              "<div><b>Learning Quest</b><small>" + (isSignup ? "اعمل حسابك وابدأ الرحلة" : "أهلًا بيك تاني 👋") + "</small></div>" +
            "</div>" +
            '<div class="auth-tabs">' +
              '<button type="button" class="auth-tab' + (isSignup ? "" : " active") + '" data-auth-tab="signin">تسجيل الدخول</button>' +
              '<button type="button" class="auth-tab' + (isSignup ? " active" : "") + '" data-auth-tab="signup">حساب جديد</button>' +
            "</div>" +
            '<form id="auth-form" novalidate>' +
              (isSignup ? '<label class="auth-field"><span>الاسم</span><input id="auth-name" type="text" autocomplete="name" placeholder="مثال: أحمد محمد" maxlength="40" /></label>' : "") +
              '<label class="auth-field"><span>البريد الإلكتروني</span><input id="auth-email" type="email" autocomplete="email" placeholder="you@example.com" dir="ltr" /></label>' +
              '<label class="auth-field"><span>كلمة المرور</span><input id="auth-pass" type="password" autocomplete="' + (isSignup ? "new-password" : "current-password") + '" placeholder="6 أحرف على الأقل" /></label>' +
              (isSignup ? '<label class="auth-field"><span>تأكيد كلمة المرور</span><input id="auth-pass2" type="password" autocomplete="new-password" placeholder="اكتبها تاني" /></label>' : "") +
              '<div class="auth-error" id="auth-error" hidden></div>' +
              '<button type="submit" class="btn primary block auth-submit">' + (isSignup ? "إنشاء الحساب 🚀" : "تسجيل الدخول") + "</button>" +
            "</form>" +
            '<div class="auth-divider"><span>أو</span></div>' +
            '<button type="button" class="btn ghost block" id="auth-guest">متابعة كزائر</button>' +
            '<p class="auth-note">' + (hasGuest
              ? "لقينا تقدم محفوظ كزائر على المتصفح — هيتنقل تلقائيًا لحسابك الجديد."
              : "كل بياناتك محفوظة على المتصفح ده فقط — مفيش سيرفر ومفيش حاجة بتطلع بره جهازك.") + "</p>" +
          "</div>" +
        "</div>";

      root.querySelectorAll("[data-auth-tab]").forEach(function (b) {
        b.addEventListener("click", function () {
          const next = b.getAttribute("data-auth-tab");
          if (next === m) return;
          m = next;
          draw();
        });
      });
      const closeBtn = document.getElementById("auth-close");
      if (closeBtn) closeBtn.addEventListener("click", asGuest);
      document.getElementById("auth-guest").addEventListener("click", asGuest);

      const form = document.getElementById("auth-form");
      form.addEventListener("submit", async function (e) {
        e.preventDefault();
        formErr("auth-error", "");
        const email = document.getElementById("auth-email").value.trim();
        const pass = document.getElementById("auth-pass").value;
        const btn = form.querySelector(".auth-submit");
        const label = btn.textContent;
        btn.disabled = true;
        btn.textContent = "لحظة…";
        try {
          if (isSignup) {
            const name = document.getElementById("auth-name").value;
            const pass2 = document.getElementById("auth-pass2").value;
            if (!email) { formErr("auth-error", "اكتب البريد الإلكتروني."); return; }
            if (pass !== pass2) { formErr("auth-error", "كلمتين المرور مش متطابقين."); return; }
            const res = await Auth.signUp({ name: name, email: email, password: pass });
            if (!res.ok) { formErr("auth-error", res.error); return; }
            const migrated = Auth.migrateGuestProgress(res.user.id);
            afterAuth(res, migrated);
          } else {
            const res = await Auth.signIn(email, pass);
            if (!res.ok) { formErr("auth-error", res.error); return; }
            afterAuth(res, false);
          }
        } catch (err) {
          formErr("auth-error", "حصلت مشكلة غير متوقعة — جرّب تاني.");
        } finally {
          btn.disabled = false;
          btn.textContent = label;
        }
      });
    }
    draw();
  }

  /* ----------------------------- account dialogs ----------------------------- */
  function editNameDialog() {
    const u = currentUser();
    if (!u) return;
    openModal(
      '<div class="modal-head"><h3>تعديل الاسم</h3><button type="button" class="modal-x" data-close aria-label="إغلاق">✕</button></div>' +
      '<form id="name-form" novalidate>' +
        '<label class="auth-field"><span>الاسم</span><input id="name-input" type="text" maxlength="40" value="' + esc(u.name) + '" /></label>' +
        '<div class="auth-error" id="name-err" hidden></div>' +
        '<div class="modal-actions"><button type="button" class="btn ghost" data-close>إلغاء</button><button type="submit" class="btn primary">حفظ</button></div>' +
      "</form>"
    );
    document.getElementById("name-form").addEventListener("submit", function (e) {
      e.preventDefault();
      const res = Auth.updateProfile({ name: document.getElementById("name-input").value });
      if (!res.ok) { formErr("name-err", res.error); return; }
      closeModal();
      updateUserChrome();
      updateChrome();
      route();
      toast("تم تحديث الاسم ✅", "good");
    });
  }

  function passwordDialog() {
    openModal(
      '<div class="modal-head"><h3>تغيير كلمة المرور</h3><button type="button" class="modal-x" data-close aria-label="إغلاق">✕</button></div>' +
      '<form id="pass-form" novalidate>' +
        '<label class="auth-field"><span>كلمة المرور الحالية</span><input id="pass-old" type="password" autocomplete="current-password" /></label>' +
        '<label class="auth-field"><span>كلمة المرور الجديدة</span><input id="pass-new" type="password" autocomplete="new-password" placeholder="6 أحرف على الأقل" /></label>' +
        '<label class="auth-field"><span>تأكيد الجديدة</span><input id="pass-new2" type="password" autocomplete="new-password" /></label>' +
        '<div class="auth-error" id="pass-err" hidden></div>' +
        '<div class="modal-actions"><button type="button" class="btn ghost" data-close>إلغاء</button><button type="submit" class="btn primary">تغيير</button></div>' +
      "</form>"
    );
    document.getElementById("pass-form").addEventListener("submit", async function (e) {
      e.preventDefault();
      const oldP = document.getElementById("pass-old").value;
      const newP = document.getElementById("pass-new").value;
      const newP2 = document.getElementById("pass-new2").value;
      if (newP !== newP2) { formErr("pass-err", "كلمتين المرور الجديدة مش متطابقين."); return; }
      const res = await Auth.changePassword(oldP, newP);
      if (!res.ok) { formErr("pass-err", res.error); return; }
      closeModal();
      toast("تم تغيير كلمة المرور 🔑", "good");
    });
  }

  function deleteDialog() {
    openModal(
      '<div class="modal-head"><h3>حذف الحساب</h3><button type="button" class="modal-x" data-close aria-label="إغلاق">✕</button></div>' +
      '<p class="modal-text">ده هيمسح حسابك وكل تقدمك وإنجازاتك نهائيًا من المتصفح. مفيش رجوع بعد كده.</p>' +
      '<form id="del-form" novalidate>' +
        '<label class="auth-field"><span>اكتب كلمة المرور للتأكيد</span><input id="del-pass" type="password" autocomplete="current-password" /></label>' +
        '<div class="auth-error" id="del-err" hidden></div>' +
        '<div class="modal-actions"><button type="button" class="btn ghost" data-close>إلغاء</button><button type="submit" class="btn danger">حذف نهائي</button></div>' +
      "</form>"
    );
    document.getElementById("del-form").addEventListener("submit", async function (e) {
      e.preventDefault();
      const res = await Auth.deleteAccount(document.getElementById("del-pass").value);
      if (!res.ok) { formErr("del-err", res.error); return; }
      closeModal();
      Auth.enterGuest();
      reloadProgress();
      updateUserChrome();
      updateChrome();
      go("#/");
      showAuth("signup", { dismissible: true });
      toast("تم حذف الحساب — نتمنى نشوفك تاني", "good");
    });
  }

  function doSignOut() {
    Auth.signOut();
    reloadProgress();
    updateUserChrome();
    updateChrome();
    go("#/");
    showAuth("signin", { dismissible: true });
    toast("تم تسجيل الخروج — تقدمك محفوظ في حسابك", "good");
  }

  function exportProgress() {
    const u = currentUser();
    const payload = {
      app: "Learning Quest", version: 1, exportedAt: new Date().toISOString(),
      user: u ? { name: u.name, email: u.email, createdAt: u.createdAt } : { guest: true },
      progress: S
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sqlquest-progress-" + dayKey() + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast("تم تصدير ملف التقدم ⬇️", "good");
    } catch (e) {
      toast("المتصفح مش سامح بالتصدير", "bad");
    }
  }

  /* ----------------------------- profile ----------------------------- */
  function renderProfile() {
    CODE_STORE = [];
    const u = currentUser();
    const guest = !u;
    const meta = subjectMeta();
    const done = doneCount();
    const lv = levelInfo();
    const rank = rankFor(S.xp);
    const streak = streakInfo();
    const games = ((window.Games && window.Games.list) || []).filter(function (g) { return (g.subject || "sql") === SUBJECT; });
    const played = games.filter(function (g) { return (S.gameBest[g.id] || 0) > 0; }).length;
    const quizIds = Object.keys(S.completed || {}).filter(function (id) {
      return S.completed[id] && S.completed[id].total && FLAT.some(function (f) { return f.lesson.id === id; });
    });
    const quizAvg = quizIds.length ? Math.round(quizIds.reduce(function (sum, id) {
      return sum + (S.completed[id].score / S.completed[id].total) * 100;
    }, 0) / quizIds.length) : 0;
    const since = fmtDate(u ? u.createdAt : S.createdAt);

    const hero =
      '<div class="profile-hero' + (guest ? " guest" : "") + '">' +
        '<div class="ph-avatar" style="--pc:' + (u ? u.color : "#64748b") + '">' + esc(u ? initials(u.name) : "ز") + "</div>" +
        '<div class="ph-info">' +
          '<span class="eyebrow">' + (u ? "👤 ملفي الشخصي" : "👤 حساب الزائر") + "</span>" +
          "<h1>" + esc(u ? u.name : "زائر") + "</h1>" +
          '<p class="ph-sub">' + (u ? esc(u.email) + " · عضو من " + esc(since) : "تقدمك محفوظ على المتصفح ده بس — من غير اسم أو بريد.") + "</p>" +
          '<div class="ph-chips">' +
            '<span class="chip">' + rank.ico + " " + rank.name + "</span>" +
            '<span class="chip">🔥 سلسلة ' + streak + " يوم</span>" +
            '<span class="chip">📘 ' + done + " / " + TOTAL_LESSONS + " درس</span>" +
          "</div>" +
        "</div>" +
        '<div class="ph-level">' +
          '<div class="ph-ring">' + ringSVG(lv.pct, "profileRing", 118) +
            '<div class="ph-ring-txt"><b>Lv ' + lv.lvl + "</b><small>" + fmt(lv.cur) + " / " + LEVEL_XP + " XP</small></div>" +
          "</div>" +
          '<span class="ph-total">' + fmt(S.xp) + " XP إجمالي</span>" +
        "</div>" +
      "</div>";

    function stat(ico, value, label) {
      return '<div class="stat-card"><span class="stat-ico">' + ico + "</span><div><b>" + value + "</b><span>" + label + "</span></div></div>";
    }
    const bestExam = examStat().best;
    const stats =
      '<div class="profile-stats">' +
        stat("📘", done + " / " + TOTAL_LESSONS, "درس مكتمل") +
        stat("⚡", fmt(S.xp), "نقطة خبرة XP") +
        stat("🔥", streak + " يوم", "سلسلة نشاط متواصل") +
        stat("🏆", bestExam + "%", "أفضل امتحان شامل") +
        stat("🎯", quizAvg + "%", "متوسط الكويزات") +
        stat("🏁", passedUnitsCount() + " / " + C.units.length, "مراحل معدية") +
        (meta.lab ? stat("💻", fmt(meta.lab === "php" ? (S.phpRuns || 0) : (S.pgRuns || 0)), meta.lab === "php" ? "سكربت في المختبر" : "استعلام في الملعب") : "") +
      "</div>";

    const unitRows = C.units.map(function (uni) {
      const st = unitStats(uni);
      return '<a class="pu-row" href="#/unit/' + uni.id + '" style="--uc:' + uni.color + '">' +
        '<span class="pu-ico">' + uni.icon + "</span>" +
        '<div class="pu-main">' +
          '<div class="pu-top"><b>' + esc(uni.title) + "</b><span>" + st.done + " / " + st.total + " · " + st.pct + "%</span></div>" +
          '<div class="progress-line"><i style="width:' + st.pct + '%"></i></div>' +
        "</div>" +
        '<span class="pu-arrow">←</span>' +
      "</a>";
    }).join("");

    const anyUnitDone = C.units.some(function (uni) {
      const st = unitStats(uni);
      return st.total > 0 && st.done === st.total;
    });
    const perfectQuiz = Object.keys(S.completed || {}).some(function (id) {
      const rec = S.completed[id];
      return rec && rec.total && rec.score >= rec.total;
    });

    const badgeList = [
      { ico: "🌱", t: "الخطوة الأولى", d: "أكمل أول درس", ok: done >= 1 },
      { ico: "📘", t: "على الطريق", d: "أكمل 10 دروس", ok: done >= 10 },
      { ico: "🚀", t: "نص الرحلة", d: "أكمل 20 درس", ok: done >= 20 },
      { ico: "🎓", t: "خريج " + subjectName() + " Quest", d: "أكمل كل الـ " + TOTAL_LESSONS + " درس + مشاريع وامتحانات المراحل", ok: done >= TOTAL_LESSONS && allUnitsPassed() },
      { ico: "🧩", t: "وحدة كاملة", d: "كمّل وحدة من أولها لآخرها", ok: anyUnitDone },
      { ico: "✅", t: "ضربة معلم", d: "علامة كاملة في كويز", ok: perfectQuiz },
      { ico: "🏆", t: "امتحان ناري", d: "90% أو أكتر في الامتحان", ok: bestExam >= 90 },
      { ico: "🎮", t: "لاعب محترف", d: "جرّب كل الألعاب", ok: games.length > 0 && played >= games.length },
      { ico: "⚡", t: "جامع الخبرة", d: "اجمع 500 XP", ok: S.xp >= 500 },
      { ico: "🔥", t: "مستمر", d: "3 أيام نشاط متتالية", ok: streak >= 3 }
    ];
    const openBadges = badgeList.filter(function (b) { return b.ok; }).length;
    const badges = badgeList.map(function (b) {
      return '<div class="badge-card ' + (b.ok ? "got" : "locked") + '">' +
        '<span class="b-ico">' + (b.ok ? b.ico : "🔒") + "</span>" +
        "<b>" + b.t + "</b><small>" + b.d + "</small>" +
      "</div>";
    }).join("");

    const gameRows = games.length ? games.map(function (g) {
      const best = S.gameBest[g.id] || 0;
      return '<a class="pgame' + (best > 0 ? " played" : "") + '" href="#/game/' + g.id + '">' +
        '<span class="pgame-ico">' + g.ico + "</span>" +
        '<div class="pgame-main"><b>' + esc(g.title) + "</b><small>" +
          (best > 0 ? "أعلى نتيجة: " + best : "لسه ما جربتهاش") + "</small></div>" +
        '<span class="pu-arrow">←</span>' +
      "</a>";
    }).join("") : '<div class="empty-state">مفيش ألعاب متاحة.</div>';

    const account = guest
      ? '<div class="profile-cta">' +
          '<div class="pcta-txt"><b>جاهز تحفظ تقدمك باسمك؟</b>' +
            "<p>الحساب بيحفظ تقدمك على المتصفح ده ويظهرلك ملف وإنجازات. مفيش سيرفر — كل حاجة على جهازك.</p></div>" +
          '<div class="pcta-btns">' +
            '<button class="btn primary" id="prof-signup">إنشاء حساب</button>' +
            '<button class="btn ghost" id="prof-signin">تسجيل الدخول</button>' +
          "</div>" +
        "</div>" +
        '<p class="profile-note">تقدمك الحالي كزائر هيتنقل تلقائيًا لحسابك الجديد وقت التسجيل.</p>'
      : '<div class="account-actions">' +
          '<button class="btn ghost" id="acc-edit">✏️ تعديل الاسم</button>' +
          '<button class="btn ghost" id="acc-pass">🔑 تغيير كلمة المرور</button>' +
          '<button class="btn ghost" id="acc-export">⬇️ تصدير التقدم</button>' +
          '<button class="btn ghost" id="acc-out">🚪 تسجيل الخروج</button>' +
          '<button class="btn danger" id="acc-delete">🗑️ حذف الحساب</button>' +
        "</div>" +
        '<p class="profile-note">الاسم والبريد وكلمة المرور (متخزّنة كـ hash مش نص صريح) وتقدمك محفوظين في localStorage على المتصفح ده فقط. مسح بيانات المتصفح بيمسح الحساب.</p>';

    view.innerHTML =
      '<div class="profile-shell fade-in">' + hero + stats +
        '<div class="section-head"><div><h2>تقدمك في الوحدات</h2><p>كل وحدة وكمّل فيها كام درس.</p></div>' +
          '<a class="link" href="#/">الرئيسية ←</a></div>' +
        '<div class="profile-units">' + unitRows + "</div>" +

        '<div class="section-head"><div><h2>الإنجازات</h2><p>الشارات بتتفتح لوحدها وانت بتتقدم.</p></div>' +
          '<span class="chip">' + openBadges + " / " + badgeList.length + " مفتوحة</span></div>" +
        '<div class="badge-grid">' + badges + "</div>" +

        '<div class="section-head"><div><h2>ألعابك</h2><p>أعلى نتيجة لكل لعبة — جرّب تكسر رقمك.</p></div>' +
          '<a class="link" href="#/games">كل الألعاب ←</a></div>' +
        '<div class="profile-games">' + gameRows + "</div>" +

        '<div class="section-head"><div><h2>إعدادات الحساب</h2><p>إدارة بياناتك المحلية.</p></div></div>' +
        account +
      "</div>";

    const on = function (id, fn) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", fn);
    };
    on("prof-signup", function () { showAuth("signup", { dismissible: true }); });
    on("prof-signin", function () { showAuth("signin", { dismissible: true }); });
    on("acc-edit", editNameDialog);
    on("acc-pass", passwordDialog);
    on("acc-export", exportProgress);
    on("acc-out", doSignOut);
    on("acc-delete", deleteDialog);
  }

  /* ----------------------------- init ----------------------------- */
  function init() {
    buildNav();
    applyTheme(((window.Auth && Auth.themePref()) || S.theme) === "light" ? "light" : "dark");
    updateChrome();
    updateUserChrome();

    document.getElementById("theme-btn").addEventListener("click", function () {
      applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
    const subjectSelect = document.getElementById("subject-select");
    if (subjectSelect) {
      subjectSelect.addEventListener("change", function () {
        setSubject(subjectSelect.value);
        const first = FLAT[0] ? FLAT[0].lesson.id : "";
        go("#/");
        if (first) toast("تم اختيار مادة " + subjectName() + " 🎓", "good");
      });
    }
    const userBtn = document.getElementById("user-btn");
    if (userBtn) {
      userBtn.addEventListener("click", function () {
        if (currentUser()) go("#/profile");
        else showAuth("signup", { dismissible: true });
      });
    }
    document.getElementById("menu-btn").addEventListener("click", function () {
      const open = sidebar.classList.toggle("open");
      backdrop.classList.toggle("show", open);
      document.body.classList.toggle("no-scroll", open);
    });
    backdrop.addEventListener("click", closeMenu);
    document.querySelectorAll(".nav-link").forEach(function (a) {
      a.addEventListener("click", function (e) {
        closeMenu();
        if (a.getAttribute("href") === location.hash) {
          e.preventDefault();
          route();
        }
      });
    });
    window.addEventListener("hashchange", route);
    route();
    if (window.Auth && !Auth.current() && !Auth.isGuest()) {
      showAuth("signup", { dismissible: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
