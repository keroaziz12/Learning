/* ============================================================
   SAD Quest — Games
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

  /* ----------------------------- rounds ----------------------------- */
  const BASICS = [
    {
      q: "النظام كما عرّفه Buckley هو…",
      options: [
        "الكل المكوّن من أجزاء مترابطة ومتفاعلة",
        "مجموعة أجهزة حاسوب متصلة",
        "برنامج بيعالج البيانات",
        "ملف تخزين واحد"
      ], answer: 0,
      explain: "تعريف Buckley: النظام كل مكوّن من أجزاء مترابطة ومتفاعلة مع بعضها."
    },
    {
      q: "أي مما يلي من خصائص النظام؟",
      options: ["هدف وحدود وتكيف", "سرعة الإنترنت", "حجم الشاشة", "نوع الطابعة"], answer: 0,
      explain: "الخصائص: هدف، مستويات، كلية وشمول، تكيف، وحدود."
    },
    {
      q: "مخرجات كل نظام فرعي تكون…",
      options: ["مدخلات لنظام فرعي آخر", "مخرجات نهائية دائمًا", "حدودًا للنظام", "بيئة للنظام"], answer: 0,
      explain: "النظام متعدد المستويات، ومخرجات النظام الفرعي بتغذي نظامًا فرعيًا آخر."
    },
    {
      q: "التغذية العكسية هدفها…",
      options: [
        "مقارنة المخرجات بالمعايير ومعالجة الانحرافات",
        "زيادة المدخلات فقط",
        "إلغاء العمليات",
        "تخزين البيانات"
      ], answer: 0,
      explain: "التغذية العكسية بترجع نتيجة المقارنة للنظام للحفاظ على الأداء والوصول للتوازن."
    },
    {
      q: "النظام المفتوح يتميز بأن…",
      options: ["له تفاعل تبادلي مع البيئة", "منفصل تمامًا عن البيئة", "مدخلاته كلها معروفة", "لا يتعرض للاضطراب"], answer: 0,
      explain: "المفتوح بيستقبل من البيئة ويعطيها، ومدخلاته بعضها غير معروف."
    },
    {
      q: "النظام الذي لا يتصل بالبيئة ووُجد للدراسة النظرية هو…",
      options: ["المغلق", "المفتوح", "نصف المفتوح", "الاستراتيجي"], answer: 0,
      explain: "النظام المغلق منفصل عن البيئة، ووجوده نظري للدراسة."
    },
    {
      q: "النظام نصف المفتوح أكثر استقرارًا لأن…",
      options: [
        "مدخلاته محددة ومعروفة بسبب الرقابة عليها",
        "مخرجاته مجهولة",
        "لا يوجد فيه تغذية عكسية",
        "يعمل بدون مدخلات"
      ], answer: 0,
      explain: "الرقابة على المدخلات بتخليها معروفة، فيقل أثر الاضطرابات."
    },
    {
      q: "البيانات هي…",
      options: [
        "حقائق خام أولية ليست ذات قيمة بشكلها الأولي",
        "بيانات تم تحليلها وتلخيصها",
        "خبرة مبتكرة",
        "قرار نهائي"
      ], answer: 0,
      explain: "البيانات مادة خام، والقيمة بتظهر بعد المعالجة والتنظيم."
    },
    {
      q: "المعياران المميزان بين البيانات والمعلومات هما…",
      options: ["درجة الاستفادة والمعالجة", "الحجم والسرعة", "اللون والشكل", "المكان والزمان"], answer: 0,
      explain: "لو اتحقق المعياران تبقى معلومات، ولو فقد أحدهما تبقى بيانات."
    },
    {
      q: "المعلومات هي المادة الخام للحصول على…",
      options: ["المعرفة", "البيانات", "الأجهزة", "الشبكات"], answer: 0,
      explain: "بيانات ← معلومات ← معرفة."
    },
    {
      q: "نظام المعلومات الإدارية ليس شرطًا أن يكون…",
      options: ["محوسبًا", "له مدخلات", "له مخرجات", "له هدف"], answer: 0,
      explain: "يمكن أن يكون يدويًا بالكامل، لكنه أبطأ وأقل دقة."
    },
    {
      q: "90% من نجاح القرار يعتمد على…",
      options: ["المعلومات", "الحظ", "عدد الأجهزة", "سرعة الطباعة"], answer: 0,
      explain: "الدراسات: 90% معلومات و10% مهارات متخذ القرار."
    }
  ];

  const DFD = [
    {
      q: "خريطة المحتوى (Context Diagram) بتعرض…",
      options: [
        "النظام كعملية واحدة والجهات الخارجية والتدفقات الرئيسية",
        "كل جدول في قاعدة البيانات",
        "كود البرنامج سطر بسطر",
        "شاشات الإدخال فقط"
      ], answer: 0,
      explain: "خريطة المحتوى نظرة من برّه: النظام صندوق واحد + الجهات الخارجية."
    },
    {
      q: "مخزن البيانات في DFD يُمثَّل بـ…",
      options: ["مستطيل مفتوح من ناحية وله رقم", "دائرة", "معين", "سهم"], answer: 0,
      explain: "Data Store = مستطيل مفتوح برقم. العملية = مستطيل بحواف دائرية."
    },
    {
      q: "السهم المكتوب عليه اسم البيانات يمثل…",
      options: ["تدفق بيانات", "مخزن بيانات", "جهة خارجية", "عملية"], answer: 0,
      explain: "Data Flow = حركة البيانات، وبيتكتب اسمها على السهم."
    },
    {
      q: "الجهة الخارجية في DFD تُمثَّل بـ…",
      options: ["مستطيل", "معين", "مستطيل مفتوح", "دائرة"], answer: 0,
      explain: "الجهة الخارجية = مستطيل. المعين للعلاقة في ERD، والمفتوح للمخزن."
    },
    {
      q: "العملية في DFD تُمثَّل بـ…",
      options: ["مستطيل بحواف دائرية وله رقم", "معين", "سهم", "مستطيل مفتوح"], answer: 0,
      explain: "العملية مستطيل بحواف دائرية وله رقم مميز."
    },
    {
      q: "في DFD، ترقيم العمليات الفرعية للعملية رقم 1 يكون…",
      options: ["1.1 و1.2 و1.3", "2 و3 و4", "A وB وC", "لا يتم ترقيمها"], answer: 0,
      explain: "الترقيم هرمي: العملية 1 تتفجّر إلى 1.1 و1.2 وهكذا."
    },
    {
      q: "لو تكرر رسم مخزن البيانات في أكثر من مكان لازم…",
      options: ["يكون له نفس الرقم ونفس الاسم", "ياخد رقم جديد كل مرة", "يتحذف", "يتحول لعملية"], answer: 0,
      explain: "التكرار للتوضيح فقط، لكن الهوية واحدة: نفس الرقم والاسم."
    },
    {
      q: "التوازن في DFD معناه…",
      options: [
        "توافق تدفقات المستوى التفصيلي مع تدفقات العملية الأب",
        "تساوي عدد العمليات والمخازن",
        "استخدام ألوان متساوية",
        "عدم استخدام أسهم"
      ], answer: 0,
      explain: "التوازن = اتساق التدفقات الداخلة والخارجة بين المستويات."
    },
    {
      q: "قاموس البيانات بيشمل توثيق…",
      options: [
        "التدفقات والمخازن والعمليات والجهات الخارجية",
        "أكواد البرمجة فقط",
        "أسماء المبرمجين فقط",
        "أسعار الأجهزة"
      ], answer: 0,
      explain: "أربعة أنواع من البطاقات في قاموس البيانات."
    },
    {
      q: "في نظام استقبال المستشفى، «ملف الدخول» هو…",
      options: ["مخزن بيانات", "جهة خارجية", "عملية", "تدفق"], answer: 0,
      explain: "ملف الدخول مخزن بيتخزن فيه بيانات المرضى."
    },
    {
      q: "في نظام المشتريات، «المورد» يُعتبر…",
      options: ["جهة خارجية", "مخزن بيانات", "عملية", "تدفق"], answer: 0,
      explain: "المورد شخص/جهة خارج حدود النظام."
    },
    {
      q: "أي جملة غالبًا بتدل على عملية في الحالة العملية؟",
      options: ["«يقوم قسم المشتريات بمقارنة عروض الأسعار»", "«ملف بيانات الطلاب»", "«المريض»", "«فاتورة الشراء»"], answer: 0,
      explain: "«يقوم بـ…» نشاط بيحوّل مدخل لمخرج = عملية."
    }
  ];

  const ERD = [
    {
      q: "الكيان (Entity) في ERD يُمثَّل بـ…",
      options: ["مستطيل", "بيضاوي", "معين", "سهم"], answer: 0,
      explain: "Entity = مستطيل، Attribute = بيضاوي، Relationship = معين."
    },
    {
      q: "شرط اختيار الكيان أنه…",
      options: [
        "متكرر ويحتوي على العديد من السجلات",
        "يحتوي على سجل واحد فقط",
        "يكون اسمه جمعًا",
        "يكون ماديًا فقط"
      ], answer: 0,
      explain: "لو هيحتوي على سجل واحد فقط ما نعتبرهاش كيانًا."
    },
    {
      q: "في قاعدة بيانات لجامعة القاهرة فقط، الجامعة…",
      options: [
        "ليست كيانًا لأنها ستحتوي على سجل واحد",
        "كيان لأنها كبيرة",
        "كيان لأنها مبنية من طوب",
        "كيان لأنها حكومية"
      ], answer: 0,
      explain: "جامعة واحدة = سجل واحد، فلا داعي لجدول كامل ليها."
    },
    {
      q: "الخصائص في ERD تُمثَّل بشكل…",
      options: ["بيضاوي متصل بالكيان", "مستطيل", "معين", "خط فقط"], answer: 0,
      explain: "Attribute = شكل بيضاوي متصل بالكيان."
    },
    {
      q: "المفتاح (Key) هو حقل…",
      options: [
        "لا يمكن أن يتكرر لباقي عناصر الكيان",
        "يمكن أن يتكرر بحرية",
        "دائمًا نصي",
        "لا يظهر في ERD"
      ], answer: 0,
      explain: "المفتاح فريد ولا يتكرر، ويُرسم تحته خط."
    },
    {
      q: "علاقة «الأستاذ يدرّس العديد من المقررات والمقرر يدرّسه أستاذ واحد» نوعها…",
      options: ["1:N", "1:1", "M:N", "لا توجد علاقة"], answer: 0,
      explain: "واحد (أستاذ) إلى العديد (مقررات) = 1:N."
    },
    {
      q: "علاقة «كل طالب يدرس العديد من المقررات وكل مقرر يدرسه العديد من الطلاب» نوعها…",
      options: ["M:N", "1:N", "1:1", "لا توجد علاقة"], answer: 0,
      explain: "العديد للعديد = M:N، ولازم تتفكك."
    },
    {
      q: "في تحويل علاقة 1:N، المفتاح الأجنبي يوضع في…",
      options: ["الجدول اللي في ناحية N", "الجدول اللي في ناحية 1", "جدول جديد دائمًا", "ما يتم وضعه"], answer: 0,
      explain: "بنأخذ مفتاح طرف 1 ونضعه FK في طرف N."
    },
    {
      q: "تحويل علاقة M:N يتم بـ…",
      options: [
        "إنشاء جدول جديد بمفتاح مركب من مفتاحي الطرفين",
        "دمج الجدولين في جدول واحد",
        "وضع مفتاح أحدهما في الآخر فقط",
        "حذف أحد الجدولين"
      ], answer: 0,
      explain: "M:N بتحتاج جدول وصل بمفتاح مركب."
    },
    {
      q: "«الاسم» الذي يمكن فكه إلى اسم أول واسم أوسط واسم عائلة هو خاصية…",
      options: ["مركبة", "متعددة القيم", "بسيطة", "أجنبية"], answer: 0,
      explain: "الخاصية المركبة يمكن فكها لخصائص أصغر."
    },
    {
      q: "رقم التليفون اللي يمكن أن يكون للطالب أكثر من واحد هو خاصية…",
      options: ["متعددة القيم", "مركبة", "بسيطة", "أجنبية"], answer: 0,
      explain: "Multi-valued = لها أكثر من قيمة."
    },
    {
      q: "حذف سجل من جدول يستلزم حذف السجلات المرتبطة به في باقي الجداول. ده…",
      options: ["Delete Anomaly", "Update Anomaly", "Composite Key", "Data Warehouse"], answer: 0,
      explain: "مشكلة الحذف = Delete Anomaly. مشكلة التعديل = Update Anomaly."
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
          (raw.code ? '<pre class="php-game-code">' + esc(raw.code) + "</pre>" : "") +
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

  const SAD_GAMES = [
    {
      id: "sad-basics", subject: "sad", ico: "🧠", title: "أساسيات النظم",
      tag: "نظام، مدخلات، مخرجات، بيانات ومعلومات", color: "#0ea5e9",
      desc: "أسئلة سريعة على مفاهيم النظم ونظم المعلومات: التعريف، الخصائص، الأنواع، والبيانات والمعلومات والمعرفة.",
      rules: ["12 سؤال اختيار من متعدد.", "الإجابة الصح = 10 نقاط.", "السلسلة بتزيد مع كل إجابة صح متتالية.", "بعد كل سؤال هتشوف الشرح."],
      _rounds: BASICS, _label: "مفهوم النظم", _ico: "🧠"
    },
    {
      id: "sad-dfd", subject: "sad", ico: "🗺️", title: "خريطة DFD",
      tag: "رموز، تدفقات، ومخازن بيانات", color: "#22c55e",
      desc: "اختبر معرفتك برموز DFD وخريطة المحتوى وقاموس البيانات والقواعد اللي بتخلي المخطط سليم.",
      rules: ["12 جولة.", "اقرأ السؤال وحدد الرمز أو القاعدة الصح.", "الإجابة الصح = 10 نقاط.", "الشرح بيوضح سبب الإجابة."],
      _rounds: DFD, _label: "رموز DFD", _ico: "🗺️"
    },
    {
      id: "sad-erd", subject: "sad", ico: "🗃️", title: "تحدي ERD",
      tag: "كيانات، مفاتيح، وعلاقات", color: "#f59e0b",
      desc: "من اختيار الكيان لحد تحويل العلاقات لجداول: لعبة بتثبت أهم مهارات تصميم قواعد البيانات.",
      rules: ["12 جولة.", "ركز في نوع العلاقة قبل ما تختار.", "الإجابة الصح = 10 نقاط.", "بعد كل جولة هتشوف التصحيح."],
      _rounds: ERD, _label: "ERD والعلاقات", _ico: "🗃️"
    }
  ];

  const base = window.Games;
  if (!base || !Array.isArray(base.list)) return;
  base.list.push.apply(base.list, SAD_GAMES);
  const originalMount = base.mount;
  base.mount = function (id, root, api) {
    const def = SAD_GAMES.find(function (g) { return g.id === id; });
    if (def) return mountChoice(def, root, api, def._rounds, def._label, def._ico);
    return originalMount(id, root, api);
  };
})();
