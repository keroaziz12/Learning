/* ============================================================
   SQL Quest — Games
   ============================================================ */
(function () {
  "use strict";

  /* ----------------------------- helpers ----------------------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  const KW = new Set(("SELECT DISTINCT TOP FROM WHERE AND OR NOT IN BETWEEN LIKE IS NULL ORDER BY ASC DESC GROUP HAVING INNER LEFT RIGHT FULL OUTER JOIN ON AS INSERT INTO VALUES UPDATE SET DELETE TRUNCATE CREATE TABLE ALTER DROP ADD COLUMN PRIMARY KEY FOREIGN REFERENCES UNIQUE CHECK DEFAULT IDENTITY INT BIGINT SMALLINT DECIMAL NUMERIC FLOAT REAL BIT CHAR VARCHAR NVARCHAR NCHAR DATE TIME DATETIME DATETIME2 TIMESTAMP MAX OFFSET FETCH NEXT ROWS ONLY EXISTS UNION ALL INTERSECT EXCEPT WITH PROCEDURE FUNCTION RETURNS BEGIN END EXEC OUTPUT DECLARE GO CASE WHEN THEN ELSE CROSS USING OF").split(" "));
  function hlSQL(src) {
    let out = "", last = 0;
    const re = /(--[^\n]*)|('(?:[^']|'')*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="com">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="str">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="num">' + esc(m[3]) + "</span>";
      else {
        const w = m[4];
        const after = src.slice(re.lastIndex, re.lastIndex + 1);
        if (KW.has(w.toUpperCase())) out += '<span class="kw">' + esc(w) + "</span>";
        else if (after === "(") out += '<span class="fn">' + esc(w) + "</span>";
        else out += esc(w);
      }
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  /* ----------------------------- metadata ----------------------------- */
  const GAMES = [
    {
      id: "builder", subject: "sql", ico: "🧩", title: "باني الاستعلامات",
      tag: "ركّب جملة SQL صح", color: "#8b5cf6",
      desc: "عندك طلب… رتّب قطع الاستعلام بالترتيب الصح وخلي SQL تشتغل.",
      rules: ["اقرأ الطلب كويس الأول.", "اضغط على القطع بالترتيب.", "اضغط على أي قطعة في الإجابة عشان تشيلها.", "كل جولة صح = 10 نقاط."]
    },
    {
      id: "relations", subject: "sql", ico: "🔗", title: "مطابقة العلاقات",
      tag: "1:1 ولا 1:N ولا M:N؟", color: "#22d3ee",
      desc: "شوف السيناريو وحدد نوع العلاقة الصح بين الكيانات.",
      rules: ["كل سيناريو وصف لعلاقة بين كيانين.", "اختار 1:1 أو 1:N أو M:N.", "الإجابة الصح = 10 نقاط.", "السلسلة بتزيد مع كل إجابة صح متتالية."]
    },
    {
      id: "types", subject: "sql", ico: "🏷️", title: "خبير الأنواع",
      tag: "اختار نوع البيانات المناسب", color: "#34d399",
      desc: "قيمة أو موقف… اختار نوع البيانات اللي يخزنها صح وبكفاءة.",
      rules: ["اقرأ القيمة أو الوصف.", "اختار النوع الأنسب من الأربعة.", "خد بالك من الحجم والدقة (Precision).", "الإجابة الصح = 10 نقاط."]
    },
    {
      id: "joinlab", subject: "sql", ico: "🌗", title: "معمل JOIN",
      tag: "شوف نتيجة كل ربط", color: "#60a5fa",
      desc: "جرّب أنواع JOIN على بيانات حقيقية وشوف مين هيظهر ومين هيتحول لـ NULL.",
      rules: ["عندك جدول عملاء وجدول أوردرات.", "اقرأ المطلوب واختار نوع JOIN.", "الجدول بيتحدث فورًا ويوضح المتطابق والناقص.", "إجابة صح من أول محاولة = 10 نقاط، ومن تاني = 5."]
    },
    {
      id: "bughunter", subject: "sql", ico: "🐞", title: "صائد الأخطاء",
      tag: "لاقي البَج في الاستعلام", color: "#fb7185",
      desc: "استعلام فيه خطأ… حدد السبب واختار التصحيح الصح.",
      rules: ["اقرأ الاستعلام بتركيز.", "اختار سبب الخطأ من الاختيارات.", "الإجابة الصح = 10 نقاط.", "بعد كل جولة هتشوف الشرح."]
    }
  ];

  /* ----------------------------- data ----------------------------- */
  const BUILDER = [
    {
      prompt: "هات كل الأعمدة من جدول products.",
      tokens: ["SELECT", "*", "FROM", "products", ";"],
      extras: ["WHERE", "name"],
      why: "SELECT * معناها كل الأعمدة، وFROM بتحدد الجدول."
    },
    {
      prompt: "هات اسم وسعر المنتجات اللي سعرها أكبر من 100.",
      tokens: ["SELECT", "name", ",", "price", "FROM", "products", "WHERE", "price", ">", "100", ";"],
      extras: ["ORDER BY", "DESC"],
      why: "WHERE بتفلتر الصفوف، والنص بيتحط بين تنصيص لكن الأرقام لأ."
    },
    {
      prompt: "هات أغلى 3 منتجات (الأعلى سعرًا الأول).",
      tokens: ["SELECT", "TOP", "3", "name", ",", "price", "FROM", "products", "ORDER BY", "price", "DESC", ";"],
      extras: ["GROUP BY", "COUNT(*)"],
      why: "TOP 3 بترجع 3 صفوف، لكن من غير ORDER BY price DESC مفيش ضمان تكون الأغلى."
    },
    {
      prompt: "هات عدد المنتجات في كل قسم.",
      tokens: ["SELECT", "category_id", ",", "COUNT(*)", "AS", "cnt", "FROM", "products", "GROUP BY", "category_id", ";"],
      extras: ["HAVING", "ORDER BY"],
      why: "GROUP BY بتجمع حسب القسم، وCOUNT(*) بتعد صفوف كل مجموعة."
    },
    {
      prompt: "هات الأقسام اللي فيها أكثر من منتجين.",
      tokens: ["SELECT", "category_id", ",", "COUNT(*)", "FROM", "products", "GROUP BY", "category_id", "HAVING", "COUNT(*)", ">", "2", ";"],
      extras: ["WHERE", "TOP"],
      why: "الفلتر على نتيجة التجميع بيكون بـ HAVING، مش WHERE."
    },
    {
      prompt: "هات اسم المنتج وسعره بعد إضافة ضريبة 14%.",
      tokens: ["SELECT", "name", ",", "price", "*", "1.14", "AS", "price_with_tax", "FROM", "products", ";"],
      extras: ["COUNT(*)", "GROUP BY"],
      why: "تقدر تحسب داخل SELECT وتسمي الناتج بـ AS."
    }
  ];

  const RELATIONS = [
    { scenario: "عميل واحد بيعمل أوردرات كتير، وكل أوردر تابع لعميل واحد.", answer: 1, explain: "عميل واحد ↔ أوردرات كتير = 1:N، والمفتاح الخارجي بيتحط في جدول الأوردر." },
    { scenario: "كل موظف له مكتب واحد، وكل مكتب مخصص لموظف واحد.", answer: 0, explain: "الطرفين واحد لواحد = 1:1." },
    { scenario: "طالب بيسجل في مواد كتير، وكل مادة فيها طلاب كتير.", answer: 2, explain: "الاتجاهين كتير = M:N، وبيتحول لجدول وسيط (Enrollment)." },
    { scenario: "أوردر فيه منتجات كتير، والمنتج الواحد ممكن يظهر في أوردرات كتير.", answer: 2, explain: "M:N بين orders وproducts، والوسيط هو order_details." },
    { scenario: "قسم فيه موظفين كتير، وكل موظف تابع لقسم واحد.", answer: 1, explain: "قسم واحد ↔ موظفين كتير = 1:N." },
    { scenario: "كتاب له مؤلف واحد، والمؤلف له كتب كتير.", answer: 1, explain: "مؤلف واحد ↔ كتب كتير = 1:N." },
    { scenario: "مريض بيزور أطباء كتير، والطبيب بيشوف مرضى كتير.", answer: 2, explain: "زيارات متعددة في الاتجاهين = M:N، وغالبًا بجدول مواعيد." },
    { scenario: "دولة ليها رئيس واحد بس، والرئيس تابع لدولة واحدة.", answer: 0, explain: "علاقة واحد لواحد = 1:1." },
    { scenario: "مستخدم عنده بروفايل واحد فقط، والبروفايل لمستخدم واحد فقط.", answer: 0, explain: "1:1، وممكن تدمجهم في جدول واحد لو مش محتاج فصل." },
    { scenario: "منتج له صور كتير، وكل صورة تابعة لمنتج واحد.", answer: 1, explain: "منتج واحد ↔ صور كتير = 1:N." }
  ];

  const TYPES = [
    { scenario: "رقم تعريف العميل: 1, 2, 3, …", answer: 0, options: [["INT", "عدد صحيح"], ["NVARCHAR(50)", "نص"], ["DATE", "تاريخ"], ["BIT", "نعم/لا"]], explain: "المعرّف رقم صحيح، وINT مناسب (أو BIGINT لو الأرقام ضخمة)." },
    { scenario: "سعر منتج: 1299.99", answer: 1, options: [["INT", "عدد صحيح"], ["DECIMAL(10,2)", "رقم عشري بدقة"], ["BIT", "نعم/لا"], ["NVARCHAR(10)", "نص"]], explain: "الأسعار محتاجة دقة، فـ DECIMAL(10,2) بيحفظ منزلتين عشريتين." },
    { scenario: "اسم منتج مكتوب بالعربي.", answer: 2, options: [["VARCHAR(100)", "نص ANSI"], ["CHAR(10)", "نص ثابت"], ["NVARCHAR(100)", "نص Unicode"], ["INT", "رقم"]], explain: "NVARCHAR بتدعم Unicode، وده مهم للعربي." },
    { scenario: "تاريخ إنشاء الأوردر مع الوقت بالدقة.", answer: 3, options: [["DATE", "تاريخ فقط"], ["TIME", "وقت فقط"], ["TIMESTAMP", "إصدار"], ["DATETIME2", "تاريخ ووقت بدقة"]], explain: "DATETIME2 هو الأنسب للتاريخ والوقت بدقة عالية." },
    { scenario: "هل العميل محذوف؟ (نعم / لا)", answer: 1, options: [["INT", "رقم"], ["BIT", "0 أو 1"], ["CHAR(1)", "حرف"], ["DATE", "تاريخ"]], explain: "BIT بيخزن 0 أو 1، مناسب للأعلام (Flags)." },
    { scenario: "عدد القطع في المخزن، من 0 إلى 32000.", answer: 2, options: [["INT", "4 بايت"], ["BIT", "بت واحد"], ["SMALLINT", "2 بايت"], ["DECIMAL(10,2)", "عشري"]], explain: "SMALLINT بيكفي للمدى ده وبيوفر مساحة عن INT." },
    { scenario: "رقم موبايل: 01000000001", answer: 0, options: [["VARCHAR(20)", "نص"], ["INT", "رقم"], ["DECIMAL(10,2)", "عشري"], ["BIT", "نعم/لا"]], explain: "أرقام الموبايل بتتخزن كنص لأن الصفر الأول مهم ومش بنعمل عليها حسابات." },
    { scenario: "وصف طويل جدًا للمنتج.", answer: 1, options: [["NVARCHAR(50)", "نص قصير"], ["NVARCHAR(MAX)", "نص طويل"], ["INT", "رقم"], ["DATE", "تاريخ"]], explain: "NVARCHAR(MAX) بيستوعب نصوص طويلة." },
    { scenario: "الراتب: 8500.75", answer: 0, options: [["DECIMAL(10,2)", "عشري بدقة"], ["INT", "صحيح"], ["BIT", "نعم/لا"], ["TIME", "وقت"]], explain: "الرواتب عشریة، فـ DECIMAL(10,2) مناسب." },
    { scenario: "كود الدولة: EG, US, FR", answer: 3, options: [["INT", "رقم"], ["DATE", "تاريخ"], ["BIT", "نعم/لا"], ["CHAR(2)", "نص ثابت الطول"]], explain: "CHAR(2) مناسب لأن الطول ثابت دايمًا حرفين." }
  ];

  const BUGS = [
    {
      title: "فلترة القيم الفارغة",
      code: "SELECT * FROM products\nWHERE description = NULL;",
      options: [
        "استخدم IS NULL بدل = NULL",
        "غيّر SELECT * لأعمدة محددة",
        "أضف ORDER BY name",
        "حوّل description لنوع INT"
      ],
      answer: 0,
      explain: "NULL مش قيمة، فالمقارنة بـ = بترجع Unknown. الصح: description IS NULL."
    },
    {
      title: "تجميع ناقص",
      code: "SELECT category_id, COUNT(*)\nFROM products;",
      options: [
        "أضف GROUP BY category_id",
        "استبدل COUNT(*) بـ SUM(price)",
        "أضف WHERE price > 0",
        "غيّر SELECT لـ SELECT *"
      ],
      answer: 0,
      explain: "عند خلط عمود عادي مع دالة تجميع، لازم GROUP BY category_id."
    },
    {
      title: "شرط بيلغي LEFT JOIN",
      code: "SELECT c.name, o.id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.status = 'Delivered';",
      options: [
        "انقل شرط o.status إلى ON",
        "غيّر LEFT JOIN لـ INNER JOIN",
        "احذف شرط ON",
        "أضف ORDER BY o.id"
      ],
      answer: 0,
      explain: "شرط على جدول اليمين في WHERE بيشيل الصفوف اللي ملهاش أوردر. لو عايز تحتفظ بالعملاء، حط الشرط في ON."
    },
    {
      title: "ترتيب الأوامر",
      code: "SELECT * FROM products\nORDER BY price TOP 3;",
      options: [
        "اكتب SELECT TOP 3 * FROM products ORDER BY price DESC",
        "حط TOP بعد ORDER BY",
        "غيّر DESC لـ ASC",
        "احذف ORDER BY"
      ],
      answer: 0,
      explain: "TOP بتتكتب بعد SELECT، وORDER BY في آخر الاستعلام."
    },
    {
      title: "INSERT ناقص أقواس",
      code: "INSERT INTO products (name, price)\nVALUES 'Laptop', 1000;",
      options: [
        "حط القيم بين أقواس: VALUES ('Laptop', 1000)",
        "احذف اسم الجدول",
        "استخدم UPDATE بدل INSERT",
        "أضف WHERE id = 1"
      ],
      answer: 0,
      explain: "VALUES محتاجة أقواس حول كل صف: VALUES ('Laptop', 1000)."
    },
    {
      title: "UPDATE من غير تحديد",
      code: "UPDATE products\nSET price = 100;",
      options: [
        "أضف WHERE id = 5 (أو الشرط المطلوب)",
        "غيّر UPDATE لـ DELETE",
        "أضف ORDER BY price",
        "استخدم SELECT بدل UPDATE"
      ],
      answer: 0,
      explain: "من غير WHERE، كل الصفوف هتتعدل. لازم تحدد الصف المطلوب."
    },
    {
      title: "BETWEEN ناقص",
      code: "SELECT name FROM products\nWHERE price BETWEEN 100;",
      options: [
        "أضف الحد الأعلى: BETWEEN 100 AND 500",
        "استخدم IN بدل BETWEEN",
        "احذف WHERE",
        "غيّر price لنص"
      ],
      answer: 0,
      explain: "BETWEEN محتاجة حد أدنى وحد أعلى: BETWEEN 100 AND 500."
    },
    {
      title: "HAVING في مكان غلط",
      code: "SELECT category_id, COUNT(*)\nFROM products\nGROUP BY category_id\nHAVING price > 100;",
      options: [
        "انقل شرط السعر إلى WHERE قبل GROUP BY",
        "احذف GROUP BY",
        "غيّر HAVING لـ ORDER BY",
        "أضف price إلى SELECT"
      ],
      answer: 0,
      explain: "HAVING بيفلتر المجموعات بدوال التجميع. شرط على price نفسه مكانه WHERE."
    }
  ];

  const JOIN_CUSTOMERS = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Mona" },
    { id: 3, name: "Omar" },
    { id: 4, name: "Sara" }
  ];
  const JOIN_ORDERS = [
    { id: 101, cid: 1, total: 120 },
    { id: 102, cid: 1, total: 80 },
    { id: 103, cid: 2, total: 50 },
    { id: 104, cid: 5, total: 200 }
  ];
  const JOIN_ROUNDS = [
    { prompt: "عايز العملاء اللي عندهم أوردرات بس — المتطابق فقط.", answer: "INNER" },
    { prompt: "عايز كل العملاء، حتى اللي معندهمش أوردر (يظهر NULL).", answer: "LEFT" },
    { prompt: "عايز كل الأوردرات، حتى لو العميل صاحبه مش موجود.", answer: "RIGHT" },
    { prompt: "عايز كل الصفوف من الجدولين، المتطابق وغير المتطابق.", answer: "FULL" },
    { prompt: "عايز العملاء اللي معندهمش أوردرات (Sara بس).", answer: "LEFT" }
  ];
  const JOIN_TYPES = ["INNER", "LEFT", "RIGHT", "FULL"];

  /* ----------------------------- shell ----------------------------- */
  function mount(id, root, api) {
    const def = GAMES.find(function (g) { return g.id === id; });
    if (!def) { root.innerHTML = '<div class="empty-state"><span class="big">🤔</span>اللعبة غير موجودة.</div>'; return; }
    if (id === "builder") return mountBuilder(def, root, api);
    if (id === "relations") return mountChoiceGame(def, root, api, RELATIONS, "سيناريو العلاقة", "🔗");
    if (id === "types") return mountChoiceGame(def, root, api, TYPES, "نوع البيانات", "🏷️");
    if (id === "bughunter") return mountBugGame(def, root, api);
    if (id === "joinlab") return mountJoinLab(def, root, api);
  }

  function shell(root, def) {
    const wrap = document.createElement("div");
    wrap.className = "game-shell fade-in";
    root.appendChild(wrap);
    return wrap;
  }

  function topHTML(def, best, score, streak) {
    const currentScore = score || 0;
    const currentStreak = streak || 0;
    return '<div class="game-top">' +
      '<div class="gt-title"><span class="g-ico">' + def.ico + '</span><div><h1>' + def.title + '</h1><p>' + def.tag + '</p></div></div>' +
      '<div class="game-score-row">' +
        '<div class="score-box"><b id="g-score">' + currentScore + '</b><span>النقاط</span></div>' +
        '<div class="score-box best"><b>' + (best || 0) + '</b><span>الأفضل</span></div>' +
        '<div class="score-box streak"><b id="g-streak">' + currentStreak + '</b><span>متتالية</span></div>' +
      '</div>' +
    '</div>';
  }

  function introHTML(def, best) {
    return topHTML(def, best) +
      '<div class="game-panel"><div class="game-intro">' +
        '<span class="gi-ico">' + def.ico + '</span>' +
        '<h2>' + def.title + '</h2>' +
        '<p>' + def.desc + '</p>' +
        '<div class="rules">' + def.rules.map(function (r) {
          return '<div class="rule"><span>✔</span><span>' + r + '</span></div>';
        }).join("") + '</div>' +
        '<button class="btn primary" data-start>ابدأ اللعب ←</button>' +
      '</div></div>';
  }

  function endHTML(def, score, best, xp, msg) {
    return '<div class="game-panel"><div class="game-end">' +
      (xp > 0 ? '<div class="xp-gain">⚡ +' + xp + ' XP</div>' : "") +
      '<div class="ge-score">' + score + '</div>' +
      '<h2>' + (score >= best ? "رقم قياسي جديد! 🏆" : "خلصت اللعبة! 🎉") + '</h2>' +
      '<p>' + msg + '</p>' +
      '<div class="game-actions" style="justify-content:center">' +
        '<button class="btn primary" data-again>العب تاني</button>' +
        '<a class="btn ghost" href="#/games">كل الألعاب</a>' +
      '</div>' +
    '</div></div>';
  }

  function bindStart(wrap, cb) {
    const b = wrap.querySelector("[data-start]");
    if (b) b.addEventListener("click", cb);
  }
  function bindAgain(wrap, cb) {
    const b = wrap.querySelector("[data-again]");
    if (b) b.addEventListener("click", cb);
  }

  /* ----------------------------- SQL builder ----------------------------- */
  function mountBuilder(def, root, api) {
    const wrap = shell(root, def);
    let score = 0, streak = 0, round = 0, best = api.best(def.id);
    let pool = [], placed = [], answered = false;

    function start() {
      score = 0; streak = 0; round = 0; best = api.best(def.id);
      drawRound();
    }

    function drawRound() {
      if (round >= BUILDER.length) return finish();
      const r = BUILDER[round];
      answered = false;
      const tokens = r.tokens.map(function (t, i) { return { text: t, id: "t" + i, ok: true }; });
      const extras = r.extras.map(function (t, i) { return { text: t, id: "x" + i, ok: false }; });
      pool = shuffle(tokens.concat(extras));
      placed = [];

      wrap.innerHTML = topHTML(def, best, score, streak) +
        '<div class="game-panel">' +
          '<div class="game-prompt">' + r.prompt + '</div>' +
          '<div class="game-sub">اضغط على القطع بالترتيب لتكوين الاستعلام.</div>' +
          '<div class="builder-answer" id="ba"></div>' +
          '<div class="builder-pool" id="bp"></div>' +
          '<div class="game-actions">' +
            '<button class="btn primary" id="g-check" disabled>تحقق ✓</button>' +
            '<button class="btn ghost" id="g-clear">مسح</button>' +
            '<div class="spacer"></div>' +
            '<span class="score-mini">جولة ' + (round + 1) + ' / ' + BUILDER.length + '</span>' +
          '</div>' +
          '<div id="g-fb"></div>' +
        '</div>';

      wrap.querySelector("#g-clear").addEventListener("click", function () {
        pool = shuffle(placed.concat(pool));
        placed = [];
        answered = false;
        paint();
        const fb = wrap.querySelector("#g-fb");
        if (fb) fb.innerHTML = "";
        const check = wrap.querySelector("#g-check");
        if (check) check.disabled = true;
      });
      wrap.querySelector("#g-check").addEventListener("click", check);
      paint();
    }

    function paint() {
      const ba = wrap.querySelector("#ba");
      const bp = wrap.querySelector("#bp");
      if (!ba) return;
      ba.innerHTML = placed.map(function (p) {
        return '<button class="token placed" data-back="' + p.id + '">' + esc(p.text) + '</button>';
      }).join("");
      bp.innerHTML = pool.map(function (p) {
        return '<button class="token" data-take="' + p.id + '">' + esc(p.text) + '</button>';
      }).join("");
      ba.querySelectorAll("[data-back]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (answered) return;
          const idx = placed.findIndex(function (p) { return p.id === btn.getAttribute("data-back"); });
          if (idx === -1) return;
          const item = placed.splice(idx, 1)[0];
          pool.push(item);
          paint();
        });
      });
      bp.querySelectorAll("[data-take]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (answered) return;
          const idx = pool.findIndex(function (p) { return p.id === btn.getAttribute("data-take"); });
          if (idx === -1) return;
          placed.push(pool.splice(idx, 1)[0]);
          paint();
        });
      });
      const check = wrap.querySelector("#g-check");
      if (check) check.disabled = placed.length === 0 || answered;
    }

    function check() {
      const r = BUILDER[round];
      answered = true;
      const got = placed.map(function (p) { return p.text; }).join(" ");
      const want = r.tokens.join(" ");
      const ok = got === want;
      const ba = wrap.querySelector("#ba");
      ba.innerHTML = placed.map(function (p) {
        return '<span class="token ' + (ok ? "correct-token" : "wrong-token") + '">' + esc(p.text) + '</span>';
      }).join("");
      if (ok) {
        score += 10;
        streak += 1;
        api.beep && api.beep(true);
      } else {
        streak = 0;
      }
      const sc = wrap.querySelector("#g-score"); if (sc) sc.textContent = score;
      const st = wrap.querySelector("#g-streak"); if (st) st.textContent = streak;
      wrap.querySelector("#g-check").disabled = true;
      wrap.querySelector("#g-fb").innerHTML = '<div class="game-feedback ' + (ok ? "" : "bad") + '">' +
        (ok ? '<b>صح ✔ +10</b> ' + r.why : '<b>مش صح ✘</b> الترتيب الصح: <span class="en" style="font-family:var(--mono);direction:ltr;display:inline-block">' + esc(want) + '</span><br>' + r.why) +
        '</div>' +
        '<div class="game-actions"><button class="btn primary" id="g-next">' + (round === BUILDER.length - 1 ? "شوف النتيجة" : "الجولة التالية ←") + '</button></div>';
      wrap.querySelector("#g-next").addEventListener("click", function () {
        round++;
        drawRound();
      });
    }

    function finish() {
      const res = api.submit(def.id, score);
      best = res.best;
      const msg = score === BUILDER.length * 10 ? "كل الجولات صح! أنت باني استعلامات محترف." : "جرّب تاني وحاول تكسر رقمك.";
      wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
      bindAgain(wrap, start);
    }

    wrap.innerHTML = introHTML(def, best);
    bindStart(wrap, start);
  }

  /* ----------------------------- choice games ----------------------------- */
  const RELATION_OPTIONS = [
    ["1:1", "واحد لواحد"],
    ["1:N", "واحد لكثير"],
    ["M:N", "كثير لكثير"]
  ];

  function mountChoiceGame(def, root, api, ROUNDS, tagLabel, tagIco) {
    const wrap = shell(root, def);
    let score = 0, streak = 0, round = 0, best = api.best(def.id);
    const letters = ["أ", "ب", "ج", "د"];

    function start() {
      score = 0; streak = 0; round = 0; best = api.best(def.id);
      drawRound();
    }

    function drawRound() {
      if (round >= ROUNDS.length) return finish();
      const raw = ROUNDS[round];
      const opts = (raw.options || RELATION_OPTIONS).map(function (o, i) {
        if (Array.isArray(o)) return { label: o[0], sub: o[1], correct: i === raw.answer };
        return { label: o, sub: "", correct: i === raw.answer };
      });
      const mixed = shuffle(opts);
      let answered = false;

      wrap.innerHTML = topHTML(def, best, score, streak) +
        '<div class="game-panel">' +
          '<div class="scenario-card"><div class="sc-tag">' + tagIco + " " + tagLabel + ' · ' + (round + 1) + "/" + ROUNDS.length + '</div>' +
            '<h3>' + raw.scenario + '</h3></div>' +
          '<div class="choice-grid">' + mixed.map(function (o, i) {
            return '<button class="choice-btn" data-i="' + i + '">' + esc(o.label) +
              (o.sub ? '<small>' + esc(o.sub) + '</small>' : "") + '</button>';
          }).join("") + '</div>' +
          '<div id="g-fb"></div>' +
        '</div>';

      const buttons = wrap.querySelectorAll(".choice-btn");
      buttons.forEach(function (btn, i) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          const opt = mixed[i];
          buttons.forEach(function (b, j) {
            b.disabled = true;
            if (mixed[j].correct) b.classList.add("correct");
            else if (j === i) b.classList.add("wrong");
          });
          if (opt.correct) {
            score += 10; streak += 1;
            btn.classList.add("correct");
          } else {
            streak = 0;
          }
          const sc = wrap.querySelector("#g-score"); if (sc) sc.textContent = score;
          const st = wrap.querySelector("#g-streak"); if (st) st.textContent = streak;
          wrap.querySelector("#g-fb").innerHTML = '<div class="game-feedback ' + (opt.correct ? "" : "bad") + '">' +
            (opt.correct ? '<b>صح ✔ +10</b> ' : '<b>مش صح ✘</b> ') + raw.explain + '</div>' +
            '<div class="game-actions"><button class="btn primary" id="g-next">' + (round === ROUNDS.length - 1 ? "شوف النتيجة" : "التالي ←") + '</button></div>';
          wrap.querySelector("#g-next").addEventListener("click", function () { round++; drawRound(); });
        });
      });
    }

    function finish() {
      const res = api.submit(def.id, score);
      best = res.best;
      const msg = score === ROUNDS.length * 10 ? "إجابات كاملة! ممتاز." : "كل جولة بتثبت المعلومة أكتر. جرّب تاني.";
      wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
      bindAgain(wrap, start);
    }

    wrap.innerHTML = introHTML(def, best);
    bindStart(wrap, start);
  }

  /* ----------------------------- bug hunter ----------------------------- */
  function mountBugGame(def, root, api) {
    const wrap = shell(root, def);
    let score = 0, streak = 0, round = 0, best = api.best(def.id);
    const ROUNDS = shuffle(BUGS).slice(0, 6);

    function start() {
      score = 0; streak = 0; round = 0; best = api.best(def.id);
      drawRound();
    }

    function drawRound() {
      if (round >= ROUNDS.length) return finish();
      const r = ROUNDS[round];
      const opts = r.options.map(function (o, i) { return { text: o, correct: i === r.answer }; });
      const mixed = shuffle(opts);
      let answered = false;

      wrap.innerHTML = topHTML(def, best, score, streak) +
        '<div class="game-panel">' +
          '<div class="game-prompt">' + r.title + '</div>' +
          '<div class="game-sub">فيه خطأ في الاستعلام ده — إيه التصحيح؟</div>' +
          '<div class="bug-code"><pre>' + hlSQL(r.code) + '</pre></div>' +
          '<div class="bug-options">' + mixed.map(function (o, i) {
            return '<button class="bug-opt" data-i="' + i + '">' + esc(o.text) + '</button>';
          }).join("") + '</div>' +
          '<div id="g-fb"></div>' +
        '</div>';

      const buttons = wrap.querySelectorAll(".bug-opt");
      buttons.forEach(function (btn, i) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          const opt = mixed[i];
          buttons.forEach(function (b, j) {
            b.disabled = true;
            if (mixed[j].correct) b.classList.add("correct");
            else if (j === i) b.classList.add("wrong");
          });
          if (opt.correct) { score += 10; streak += 1; }
          else { streak = 0; }
          const sc = wrap.querySelector("#g-score"); if (sc) sc.textContent = score;
          const st = wrap.querySelector("#g-streak"); if (st) st.textContent = streak;
          wrap.querySelector("#g-fb").innerHTML = '<div class="game-feedback ' + (opt.correct ? "" : "bad") + '">' +
            (opt.correct ? '<b>صح ✔ +10</b> ' : '<b>مش صح ✘</b> ') + r.explain + '</div>' +
            '<div class="game-actions"><button class="btn primary" id="g-next">' + (round === ROUNDS.length - 1 ? "شوف النتيجة" : "التالي ←") + '</button></div>';
          wrap.querySelector("#g-next").addEventListener("click", function () { round++; drawRound(); });
        });
      });
    }

    function finish() {
      const res = api.submit(def.id, score);
      best = res.best;
      const msg = score === ROUNDS.length * 10 ? "مفيش بَج escap منك! 🐞🚫" : "لاحظت الأخطاء الشائعة — ده أهم من الحفظ.";
      wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
      bindAgain(wrap, start);
    }

    wrap.innerHTML = introHTML(def, best);
    bindStart(wrap, start);
  }

  /* ----------------------------- JOIN lab ----------------------------- */
  function joinRows(type) {
    const rows = [];
    const byId = {};
    JOIN_CUSTOMERS.forEach(function (c) { byId[c.id] = c; });
    const used = {};
    JOIN_ORDERS.forEach(function (o) {
      const c = byId[o.cid];
      if (c) {
        rows.push({ cname: c.name, oid: o.id, total: o.total, ok: true });
        used[o.cid] = true;
      } else if (type === "RIGHT" || type === "FULL") {
        rows.push({ cname: null, oid: o.id, total: o.total, ok: false, orphan: true });
      } else if (type === "INNER") {
        /* skip */
      }
    });
    if (type === "LEFT" || type === "FULL") {
      JOIN_CUSTOMERS.forEach(function (c) {
        if (!used[c.id]) rows.push({ cname: c.name, oid: null, total: null, ok: false, missing: true });
      });
    }
    if (type === "RIGHT") {
      // keep only orders side; already built, remove unmatched customers (none added)
    }
    return rows;
  }

  function mountJoinLab(def, root, api) {
    const wrap = shell(root, def);
    let score = 0, streak = 0, round = 0, best = api.best(def.id);
    let type = "INNER", attempts = 0, solved = false;

    function start() {
      score = 0; streak = 0; round = 0; best = api.best(def.id);
      type = "INNER"; attempts = 0; solved = false;
      drawRound();
    }

    function paintTables() {
      const custRows = JOIN_CUSTOMERS.map(function (c) {
        const has = JOIN_ORDERS.some(function (o) { return o.cid === c.id; });
        let cls = "";
        if (type !== "INNER" && type !== "RIGHT") {
          if (has) cls = "hl"; else if (solved || true) cls = "miss";
        }
        if (type === "RIGHT") cls = has ? "hl" : "miss";
        return '<tr class="' + cls + '"><td class="id">' + c.id + '</td><td>' + c.name + '</td></tr>';
      }).join("");
      const orderRows = JOIN_ORDERS.map(function (o) {
        const exists = JOIN_CUSTOMERS.some(function (c) { return c.id === o.cid; });
        let cls = exists ? "hl" : "miss";
        return '<tr class="' + cls + '"><td class="id">' + o.id + '</td><td>' + o.cid + '</td><td>' + o.total + '</td></tr>';
      }).join("");
      return '<div class="join-tables">' +
        '<div class="join-tbl"><div class="jt-head"><span>customers</span><span>' + JOIN_CUSTOMERS.length + ' صفوف</span></div>' +
          '<table><thead><tr><th>id</th><th>name</th></tr></thead><tbody>' + custRows + '</tbody></table></div>' +
        '<div class="join-tbl"><div class="jt-head"><span>orders</span><span>' + JOIN_ORDERS.length + ' صفوف</span></div>' +
          '<table><thead><tr><th>id</th><th>customer_id</th><th>total</th></tr></thead><tbody>' + orderRows + '</tbody></table></div>' +
      '</div>';
    }

    function paintResult() {
      const rows = joinRows(type);
      const head = '<div class="jr-head"><span>نتيجة ' + type + ' JOIN</span><span>' + rows.length + ' صف</span></div>';
      const body = rows.length
        ? '<table><thead><tr><th>customer</th><th>order_id</th><th>total</th></tr></thead><tbody>' + rows.map(function (r) {
            return '<tr>' +
              '<td class="' + (r.cname === null ? "nullcell" : "") + '">' + (r.cname === null ? "NULL" : esc(r.cname)) + '</td>' +
              '<td class="' + (r.oid === null ? "nullcell" : "") + '">' + (r.oid === null ? "NULL" : r.oid) + '</td>' +
              '<td class="' + (r.total === null ? "nullcell" : "") + '">' + (r.total === null ? "NULL" : r.total) + '</td>' +
            '</tr>';
          }).join("") + '</tbody></table>'
        : '<div class="res-empty">مفيش صفوف مطابقة.</div>';
      return '<div class="join-result">' + head + body + '</div>';
    }

    function explainFor(t) {
      if (t === "INNER") return "<b>INNER JOIN</b> بيرجع الصفوف اللي لها تطابق في الجدولين بس. Omar وSara مش هيظهروا، والأوردر 104 (عميل 5) مش هيظهر.";
      if (t === "LEFT") return "<b>LEFT JOIN</b> بيحتفظ بكل العملاء. Omar وSara هيظهروا بأوردر NULL، والأوردر 104 مش هيظهر لأن العميل بتاعه مش موجود.";
      if (t === "RIGHT") return "<b>RIGHT JOIN</b> بيحتفظ بكل الأوردرات. الأوردر 104 هيظهر بـ NULL للعميل، والعملاء اللي معندهمش أوردر مش هيظهروا.";
      return "<b>FULL JOIN</b> بيجمع الاتنين: كل العملاء وكل الأوردرات، ومعاه NULL في الأماكن اللي ملهاش تطابق.";
    }

    function drawRound() {
      if (round >= JOIN_ROUNDS.length) return finish();
      if (attempts === 0) solved = false;
      const r = JOIN_ROUNDS[round];
      wrap.innerHTML = topHTML(def, best, score, streak) +
        '<div class="game-panel">' +
          '<div class="game-prompt">' + r.prompt + '</div>' +
          '<div class="game-sub">جرّب أنواع JOIN المختلفة وشوف النتيجة — وبعدها اختار الصح.</div>' +
          '<div class="join-controls">' + JOIN_TYPES.map(function (t) {
            return '<button class="join-type-btn ' + (t === type ? "active" : "") + '" data-jt="' + t + '">' + t + ' JOIN</button>';
          }).join("") + '</div>' +
          paintTables() +
          '<div id="join-result-slot">' + paintResult() + '</div>' +
          '<div class="join-explain" id="join-explain">' + explainFor(type) + '</div>' +
          '<div id="g-fb"></div>' +
          '<div class="game-actions"><button class="btn primary" id="g-check">تحقق ✓</button>' +
            '<div class="spacer"></div><span class="score-mini">جولة ' + (round + 1) + ' / ' + JOIN_ROUNDS.length + '</span></div>' +
        '</div>';

      bindJoinControls();
      wrap.querySelector("#g-check").addEventListener("click", check);
    }

    function bindJoinControls() {
      wrap.querySelectorAll("[data-jt]").forEach(function (btn) {
        btn.onclick = function () {
          if (solved) return;
          type = btn.getAttribute("data-jt");
          wrap.querySelectorAll("[data-jt]").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-jt") === type);
          });
          wrap.querySelector("#join-result-slot").innerHTML = paintResult();
          wrap.querySelector("#join-explain").innerHTML = explainFor(type);
          const host = wrap.querySelector(".join-tables");
          const tmp = document.createElement("div");
          tmp.innerHTML = paintTables();
          host.replaceWith(tmp.firstChild);
          bindJoinControls();
        };
      });
    }

    function check() {
      const r = JOIN_ROUNDS[round];
      attempts += 1;
      if (type === r.answer) {
        solved = true;
        const gain = attempts === 1 ? 10 : 5;
        score += gain; streak += 1;
        const sc = wrap.querySelector("#g-score"); if (sc) sc.textContent = score;
        const st = wrap.querySelector("#g-streak"); if (st) st.textContent = streak;
        wrap.querySelector("#g-fb").innerHTML = '<div class="game-feedback"><b>صح ✔ +' + gain + '</b> ' + explainFor(r.answer) + '</div>' +
          '<div class="game-actions"><button class="btn primary" id="g-next">' + (round === JOIN_ROUNDS.length - 1 ? "شوف النتيجة" : "الجولة التالية ←") + '</button></div>';
        wrap.querySelector("#g-next").addEventListener("click", function () {
          round++; attempts = 0; type = "INNER"; drawRound();
        });
      } else {
        streak = 0;
        const st = wrap.querySelector("#g-streak"); if (st) st.textContent = streak;
        wrap.querySelector("#g-fb").innerHTML = '<div class="game-feedback bad"><b>مش المطلوب ✘</b> بص على النتيجة: هل كل العملاء ظاهرين؟ هل كل الأوردرات ظاهرة؟ جرّب نوع تاني.</div>';
      }
    }

    function finish() {
      const res = api.submit(def.id, score);
      best = res.best;
      const msg = "فهمت الفرق بين INNER وLEFT وRIGHT وFULL — ده أهم درس في الـ JOINs.";
      wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
      bindAgain(wrap, start);
    }

    wrap.innerHTML = introHTML(def, best);
    bindStart(wrap, start);
  }

  window.Games = { list: GAMES, mount: mount };
})();
