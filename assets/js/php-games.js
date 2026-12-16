/* ============================================================
   PHP Quest — Games
   Appended to the existing window.Games engine.
   ============================================================ */
(function () {
  "use strict";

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

  const KW = new Set(("<?php ?> <?= echo print if else elseif endif switch case default break continue for foreach while do endwhile function return class new public private protected static const define include include_once require require_once namespace use try catch finally throw match true false null and or xor not instanceof as global isset empty unset die exit array list fn yield").split(" "));
  function hlPHP(src) {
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
        if (KW.has(w)) out += '<span class="kw">' + esc(w) + "</span>";
        else if (after === "(") out += '<span class="fn">' + esc(w) + "</span>";
        else out += esc(w);
      }
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  /* ----------------------------- rounds ----------------------------- */
  const BASICS = [
    { q: "إزاي بيبدأ اسم المتغير في PHP؟", options: ["$name", "name", "@name", "#name"], answer: 0, explain: "كل متغير PHP بيبدأ بعلامة $." },
    { q: "فين بيتنفّذ كود PHP؟", options: ["على السيرفر", "في المتصفح", "في قاعدة البيانات", "في كارت الشبكة"], answer: 0, explain: "PHP لغة Server-side، والمتصفح بيستلم HTML الناتج." },
    { q: "أي نص بيعمل interpolation للمتغير؟", options: ["\"أهلًا $name\"", "'أهلًا $name'", "أهلًا $name", "$name فقط"], answer: 0, explain: "Interpolation بيحصل جوه double quotes، مش single quotes." },
    { q: "إيه ناتج \"5\" === 5؟", options: ["false", "true", "0", "خطأ"], answer: 0, explain: "=== بتقارن النوع كمان: نص vs رقم = false." },
    { q: "أي دالة ترجع نوع المتغير؟", options: ["gettype", "settype", "count", "trim"], answer: 0, explain: "gettype بترجع نوع القيمة الحالي." },
    { q: "إزاي تضيف عنصر لآخر مصفوفة؟", options: ["$arr[] = \"x\"", "$arr->add(\"x\")", "append($arr)", "$arr + \"x\""], answer: 0, explain: "$arr[] = \"x\" بتضيف في آخر المصفوفة." },
    { q: "أي حلقة مناسبة للمرور على مصفوفة؟", options: ["foreach", "for", "while", "do-while"], answer: 0, explain: "foreach معمولة للمصفوفات وبتديك القيمة والمفتاح." },
    { q: "إيه أفضل دالة لعدد حروف نص عربي؟", options: ["mb_strlen", "strlen", "count", "strcmp"], answer: 0, explain: "mb_strlen بتحسب الحروف مع دعم Unicode." },
    { q: "أي دالة بتستخدم Regex للبحث؟", options: ["preg_match", "str_replace", "trim", "strcmp"], answer: 0, explain: "preg_match بتبحث عن نمط PCRE في نص." },
    { q: "فين بتتقرأ بيانات فورم POST؟", options: ["$_POST", "$_GET", "$_COOKIE", "$_FILES"], answer: 0, explain: "بيانات POST بتتقرأ من $_POST." },
    { q: "إيه اللي بيمنع XSS عند عرض نص؟", options: ["htmlspecialchars", "trim", "PDO", "password_hash"], answer: 0, explain: "htmlspecialchars بتحوّل الرموز الخاصة لـ entities." },
    { q: "إيه البديل الحديث لدوال mysql_*؟", options: ["PDO / MySQLi مع Prepared Statements", "mysql_query", "eval", "include"], answer: 0, explain: "دوال mysql_* اتشالت، والبديل PDO أو MySQLi مع Prepared Statements." }
  ];

  const OUTPUT = [
    {
      q: "إيه اللي هيطبعه الكود ده؟",
      code: '<?php\n$name = "كريلس";\necho "أهلًا $name";',
      options: ["أهلًا كريلس", "أهلًا $name", "خطأ", "كريلس"], answer: 0,
      explain: "المتغير جوه double quotes بيتستبدل بقيمته."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\necho "5" == 5 ? "متساوي" : "مختلف";',
      options: ["متساوي", "مختلف", "خطأ", "null"], answer: 0,
      explain: "== بتقارن بعد تحويل النوع، فالنص \"5\" بيتحوّل لرقم 5."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\n$fruits = ["تفاح", "موز"];\n$fruits[] = "عنب";\necho count($fruits);',
      options: ["3", "2", "1", "خطأ"], answer: 0,
      explain: "بعد إضافة عنصر جديد، المصفوفة بقت 3 عناصر."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\nfor ($i = 1; $i <= 3; $i++) {\n  echo $i;\n}',
      options: ["123", "1234", "012", "خطأ"], answer: 0,
      explain: "الحلقة بتطبع 1 ثم 2 ثم 3 وتقف عند 4."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\nfunction add($a, $b = 2) {\n  return $a + $b;\n}\necho add(3);',
      options: ["5", "3", "2", "خطأ"], answer: 0,
      explain: "القيمة الافتراضية $b = 2 بتستخدم لأن المستدعي بعت بارامتر واحد."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\n$colors = ["a" => "red", "b" => "blue"];\necho $colors["b"];',
      options: ["blue", "red", "b", "خطأ"], answer: 0,
      explain: "المصفوفة ترابطية، والمفتاح b قيمته blue."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\n$phone = "010-1234-5678";\necho preg_replace("/[^0-9]/", "", $phone);',
      options: ["01012345678", "010-1234-5678", "12345678", "خطأ"], answer: 0,
      explain: "النمط بيشيل أي حرف مش رقم، فالشرطات بتتشال."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\n$n = 0;\nwhile ($n < 3) {\n  $n++;\n}\necho $n;',
      options: ["3", "2", "0", "لانهاية"], answer: 0,
      explain: "الحلقة بتزيد $n لحد ما يوصل 3 ويقف الشرط."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\n$role = "editor";\n$label = match ($role) {\n  "admin" => "مدير",\n  "editor" => "محرر",\n  default => "مشاهد",\n};\necho $label;',
      options: ["محرر", "مدير", "مشاهد", "خطأ"], answer: 0,
      explain: "match بيرجع القيمة المرتبطة بالحالة المطابقة."
    },
    {
      q: "إيه الناتج؟",
      code: '<?php\n$user = ["name" => "سارة"];\necho $user["email"] ?? "مفيش إيميل";',
      options: ["مفيش إيميل", "سارة", "null", "خطأ"], answer: 0,
      explain: "?? بترجع البديل لأن المفتاح email مش موجود."
    }
  ];

  const BUGS = [
    {
      q: "فين المشكلة في الكود ده؟",
      code: '<?php\n$name = "كريلس"\necho $name;',
      options: [
        "ناقصة فاصلة منقوطة بعد تعريف المتغير",
        "المتغير لازم يبدأ بحرف كبير",
        "echo مش موجودة في PHP",
        "مينفعش نستخدم double quotes"
      ], answer: 0,
      explain: "كل Statement في PHP لازم ينتهي بفاصلة منقوطة."
    },
    {
      q: "الكود ده بيعرض إيه غلط؟",
      code: '<?php\n$name = $_POST["name"];\necho "<h1>$name</h1>";',
      options: [
        "بيطبع مدخل المستخدم من غير htmlspecialchars — خطر XSS",
        "المتغير مش معناه $",
        "echo مش بتقبل HTML",
        "لازم نستخدم single quotes"
      ], answer: 0,
      explain: "أي مدخل من المستخدم لازم يهرّب بـ htmlspecialchars قبل العرض."
    },
    {
      q: "إيه الخطر في الاستعلام ده؟",
      code: '<?php\n$sql = "SELECT * FROM users WHERE email = \'" . $_POST["email"] . "\'";\n$pdo->query($sql);',
      options: [
        "SQL Injection — لازم Prepared Statement",
        "الاستعلام بطيء",
        "SELECT مش بتشتغل مع PDO",
        "محتاج نستخدم mysql_query"
      ], answer: 0,
      explain: "لصق مدخل المستخدم في SQL بيفتح باب الحقن. استخدم prepare/execute."
    },
    {
      q: "ليه الكود ده مش هيشتغل؟",
      code: '<?php\nsetcookie("theme", "dark");\necho "أهلًا";\nsetcookie("lang", "ar");',
      options: [
        "setcookie لازم تتنفّذ قبل أي إخراج (echo)",
        "setcookie للقراءة بس",
        "لازم كوكي واحد فقط",
        "echo مش بيشتغل مع الكوكيز"
      ], answer: 0,
      explain: "setcookie بتضيف Header، فلازم تتنفّذ قبل أي HTML أو echo."
    },
    {
      q: "فين المشكلة؟",
      code: '<?php\nsession_start();\n$_SESSION["user"] = "كريلس";\n?>\n<h1><?= $_SESSION["user"] ?></h1>',
      options: [
        "مفيش مشكلة كبيرة، لكن الأفضل htmlspecialchars عند العرض",
        "session_start لازم تكون في آخر الملف",
        "مينفعش نحط HTML بعد PHP",
        "لازم session_destroy الأول"
      ], answer: 0,
      explain: "الكود شغال، لكن أي قيمة بتتعرض في HTML يُفضّل تهريبها بـ htmlspecialchars."
    },
    {
      q: "إيه اللي ناقص لحماية الفورم؟",
      code: '<form method="post">\n  <input name="title">\n  <button>حفظ</button>\n</form>\n<?php\n// حفظ مباشر بدون تحقق',
      options: [
        "CSRF Token + تحقق من المدخلات",
        "لون للزر",
        "input من نوع hidden",
        "method=\"get\""
      ], answer: 0,
      explain: "الفورم محتاج Token للحماية من CSRF وتحقق من المدخلات قبل الحفظ."
    },
    {
      q: "إيه الغلط في تخزين كلمة المرور؟",
      code: '<?php\n$hash = md5($password);\n$stmt->execute([$email, $hash]);',
      options: [
        "md5 قديمة وغير آمنة — استخدم password_hash",
        "md5 بطيئة جدًا",
        "لازم نخزن النص الصريح",
        "execute مش بتقبل مصفوفة"
      ], answer: 0,
      explain: "password_hash بتولّد هاش آمن مع salt، وpassword_verify للتحقق."
    },
    {
      q: "ليه الملف المرفوع ده خطر؟",
      code: '<?php\nmove_uploaded_file($_FILES["f"]["tmp_name"], "uploads/" . $_FILES["f"]["name"]);',
      options: [
        "بيستخدم اسم الملف الأصلي من غير تحقق — ممكن يرفع PHP",
        "لازم نستخدم copy",
        "uploads مش موجود",
        "move_uploaded_file للصور بس"
      ], answer: 0,
      explain: "لازم تتحقق من النوع والحجم وتغيّر الاسم وتخزّن خارج مسار التنفيذ."
    },
    {
      q: "إيه المشكلة في الكود؟",
      code: '<?php\n$pdo = new PDO($dsn, $user, $pass);\n$pdo->query("SELECT * FROM users WHERE id = " . $_GET["id"]);',
      options: [
        "استعلام غير آمن + مفيش معالجة أخطاء",
        "PDO مش بتدعم SELECT",
        "لازم mysql_connect",
        "id لازم يكون نص"
      ], answer: 0,
      explain: "استخدم Prepared Statement، وفعّل ERRMODE_EXCEPTION مع try/catch."
    },
    {
      q: "فين الخطأ المنطقي؟",
      code: '<?php\nfunction divide($a, $b) {\n  return $a / $b;\n}\necho divide(10, 0);',
      options: [
        "قسمة على صفر من غير تحقق",
        "الدالة مش بترجع قيمة",
        "لازم نستخدم intval",
        "echo مش بيطبع أرقام"
      ], answer: 0,
      explain: "لازم تتحقق إن المقام مش صفر قبل القسمة."
    }
  ];

  /* ----------------------------- engine ----------------------------- */
  function introHTML(def, best) {
    return '<div class="game-top"><div class="gt-title"><span class="g-ico">' + def.ico + '</span><div><h1>' + def.title + '</h1><p>' + def.tag + '</p></div></div>' +
      '<div class="game-score-row"><div class="score-box"><b>0</b><span>النقاط</span></div>' +
      '<div class="score-box best"><b>' + (best || 0) + '</b><span>الأفضل</span></div>' +
      '<div class="score-box streak"><b>0</b><span>متتالية</span></div></div></div>' +
      '<div class="game-panel"><div class="game-intro">' +
        '<span class="gi-ico">' + def.ico + '</span><h2>' + def.title + '</h2><p>' + def.desc + '</p>' +
        '<div class="rules">' + def.rules.map(function (r) { return '<div class="rule"><span>✔</span><span>' + r + '</span></div>'; }).join("") + '</div>' +
        '<button class="btn primary" data-start>ابدأ اللعب ←</button>' +
      '</div></div>';
  }

  function topHTML(def, best, score, streak) {
    return '<div class="game-top"><div class="gt-title"><span class="g-ico">' + def.ico + '</span><div><h1>' + def.title + '</h1><p>' + def.tag + '</p></div></div>' +
      '<div class="game-score-row"><div class="score-box"><b id="g-score">' + score + '</b><span>النقاط</span></div>' +
      '<div class="score-box best"><b>' + (best || 0) + '</b><span>الأفضل</span></div>' +
      '<div class="score-box streak"><b id="g-streak">' + streak + '</b><span>متتالية</span></div></div></div>';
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
      '</div></div></div>';
  }

  function mountChoice(def, root, api, ROUNDS, label, ico) {
    const wrap = document.createElement("div");
    wrap.className = "game-shell fade-in";
    root.appendChild(wrap);
    let score = 0, streak = 0, round = 0, best = api.best(def.id);

    function start() {
      score = 0; streak = 0; round = 0; best = api.best(def.id);
      draw();
    }

    function draw() {
      if (round >= ROUNDS.length) return finish();
      const raw = ROUNDS[round];
      const mixed = shuffle(raw.options.map(function (o, i) {
        return { label: o, correct: i === raw.answer };
      }));
      let answered = false;

      wrap.innerHTML = topHTML(def, best, score, streak) +
        '<div class="game-panel">' +
          '<div class="scenario-card"><div class="sc-tag">' + ico + " " + label + ' · ' + (round + 1) + "/" + ROUNDS.length + '</div>' +
            "<h3>" + esc(raw.q) + "</h3></div>" +
          (raw.code ? '<pre class="php-game-code">' + hlPHP(raw.code) + "</pre>" : "") +
          '<div class="choice-grid">' + mixed.map(function (o, i) {
            return '<button class="choice-btn" data-i="' + i + '">' + esc(o.label) + "</button>";
          }).join("") + '</div>' +
          '<div id="g-fb"></div>' +
        '</div>';

      wrap.querySelectorAll(".choice-btn").forEach(function (btn, i) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          const opt = mixed[i];
          wrap.querySelectorAll(".choice-btn").forEach(function (b, j) {
            b.disabled = true;
            if (mixed[j].correct) b.classList.add("correct");
            else if (j === i) b.classList.add("wrong");
          });
          if (opt.correct) { score += 10; streak += 1; }
          else { streak = 0; }
          const sc = wrap.querySelector("#g-score"); if (sc) sc.textContent = score;
          const st = wrap.querySelector("#g-streak"); if (st) st.textContent = streak;
          wrap.querySelector("#g-fb").innerHTML = '<div class="game-feedback ' + (opt.correct ? "" : "bad") + '">' +
            (opt.correct ? '<b>صح ✔ +10</b> ' : '<b>مش صح ✘</b> ') + esc(raw.explain) + "</div>" +
            '<div class="game-actions"><button class="btn primary" id="g-next">' +
              (round === ROUNDS.length - 1 ? "شوف النتيجة" : "التالي ←") + "</button></div>";
          wrap.querySelector("#g-next").addEventListener("click", function () { round++; draw(); });
        });
      });
    }

    function finish() {
      const res = api.submit(def.id, score);
      best = res.best;
      const msg = score === ROUNDS.length * 10
        ? "إجابات كاملة! ممتاز — أنت فاهم الأساسيات كويس."
        : "كل جولة بتثبت المعلومة أكتر. راجع الشرح وجرّب تاني.";
      wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
      const again = wrap.querySelector("[data-again]");
      if (again) again.addEventListener("click", start);
    }

    wrap.innerHTML = introHTML(def, best);
    const startBtn = wrap.querySelector("[data-start]");
    if (startBtn) startBtn.addEventListener("click", start);
  }

  const PHP_GAMES = [
    {
      id: "php-basics", subject: "php", ico: "🐘", title: "أساسيات PHP",
      tag: "متغيرات، أنواع، arrays، Regex", color: "#8b5cf6",
      desc: "أسئلة سريعة على مفاهيم PHP الأساسية: اللغة، المتغيرات، المصفوفات، النصوص، والفورمات.",
      rules: ["12 سؤال اختيار من متعدد.", "الإجابة الصح = 10 نقاط.", "السلسلة بتزيد مع كل إجابة صح متتالية.", "بعد كل سؤال هتشوف الشرح."],
      _rounds: BASICS, _label: "مفهوم PHP", _ico: "🐘"
    },
    {
      id: "php-output", subject: "php", ico: "🖨️", title: "توقّع المخرجات",
      tag: "إيه اللي هيطبعه الكود؟", color: "#22d3ee",
      desc: "قطعة كود PHP… اختار الناتج الصح. اللعبة دي بتثبت فهمك للتنفيذ مش الحفظ.",
      rules: ["10 جولات.", "اقرأ الكود بهدوء قبل الاختيار.", "الإجابة الصح = 10 نقاط.", "الشرح بيوضح سبب الناتج."],
      _rounds: OUTPUT, _label: "ناتج الكود", _ico: "🖨️"
    },
    {
      id: "php-bugs", subject: "php", ico: "🐞", title: "صائد أخطاء PHP",
      tag: "لاقي المشكلة الأمنية أو البرمجية", color: "#fb7185",
      desc: "كود فيه خطأ أو ثغرة… حدد المشكلة الصح. لعبة بتجمع البرمجة والأمان مع بعض.",
      rules: ["10 جولات.", "اقرأ الكود وحدد المشكلة.", "الإجابة الصح = 10 نقاط.", "بعد كل جولة هتشوف التصحيح."],
      _rounds: BUGS, _label: "خطأ في الكود", _ico: "🐞"
    }
  ];

  const base = window.Games;
  if (!base || !Array.isArray(base.list)) return;
  base.list.push.apply(base.list, PHP_GAMES);
  const originalMount = base.mount;
  base.mount = function (id, root, api) {
    const def = PHP_GAMES.find(function (g) { return g.id === id; });
    if (def) return mountChoice(def, root, api, def._rounds, def._label, def._ico);
    return originalMount(id, root, api);
  };
})();
