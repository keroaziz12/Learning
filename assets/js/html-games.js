/* ============================================================
   HTML5 Quest — Games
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
    const TAGS = [
        {
            q: "إيه أول سطر لازم يبدأ بيه مستند HTML5؟",
            options: ["<!DOCTYPE html>", "<html>", "<head>", "<?xml version=\"1.0\"?>"],
            answer: 0,
            explain: "DOCTYPE في HTML5 مبسط: <!DOCTYPE html> وبيخلي المتصفح يعرض الصفحة في الوضع القياسي (Standards Mode)."
        },
        {
            q: "وسم <title> مكانه الصحيح…",
            options: ["جوه <head>", "جوه <body>", "جوه <h1>", "جوه <footer>"],
            answer: 0,
            explain: "title من عناصر head وبيظهر عنوان المستند في شريط تبويب المتصفح."
        },
        {
            q: "لو مستند عربي عايز يضمن لغته واتجاهه من اليمين لليسار، العنصر المناسب…",
            options: ["<html lang=\"ar\" dir=\"rtl\">", "<body lang=\"ar\">", "<meta charset=\"rtl\">", "<title dir=\"rtl\">"],
            answer: 0,
            explain: "lang=\"ar\" تحدد اللغة وdir=\"rtl\" تحدد اتجاه النص من اليمين لليسار على عنصر html."
        },
        {
            q: "أي وسم يُستخدم لعرض رمز © كنص عادي في الصفحة؟",
            options: ["&copy;", "©copy;", "&amp;copy", "<copyright>"],
            answer: 0,
            explain: "الرمز © مرجع كيان HTML اسمه &copy; ويمكن أيضًا كتابته &#169;."
        },
        {
            q: "العنصر <br> في HTML5…",
            options: ["عنصر فارغ (void) بدون وسم إغلاق", "لازم يتقفل </br>", "بيُستخدم لإنشاء جدول", "نوع من الروابط"],
            answer: 0,
            explain: "br عنصر فارغ بيفرض كسر سطر، ومش له وسم إغلاق."
        },
        {
            q: "أي مما يلي عنصر فارغ (مش بياخد محتوى)؟",
            options: ["<img>", "<p>", "<div>", "<a>"],
            answer: 0,
            explain: "img عنصر فارغ. باقي الخيارات عناصر حاوية ليها محتوى ووسم إغلاق."
        },
        {
            q: "لإضافة تعليق في HTML نكتب…",
            options: ["<!-- تعليق -->", "/* تعليق */", "// تعليق", "# تعليق"],
            answer: 0,
            explain: "تعليقات HTML جوه <!-- و--> مش /* */ ولا //."
        },
        {
            q: "إزاي نربط صفحتنا بصفحة خارجية https://www.w3.org ونفتحها في تبويب جديد؟",
            options: [
                "<a href=\"https://www.w3.org\" target=\"_blank\" rel=\"noopener\">W3C</a>",
                "<a target=\"_blank\">W3C</a>",
                "<link href=\"https://www.w3.org\">W3C</link>",
                "<a href=\"www.w3.org\" new=\"tab\">W3C</a>"
            ],
            answer: 0,
            explain: "href للعنوان وtarget=\"_blank\" لتبويب جديد مع rel=\"noopener\" للأمان."
        },
        {
            q: "للانتقال لفقرة تحمل id=\"faq\" في نفس الصفحة نكتب…",
            options: ["<a href=\"#faq\">الأسئلة الشائعة</a>", "<a href=\"faq\">الأسئلة الشائعة</a>", "<a src=\"#faq\">", "<a href=\"/faq\">"],
            answer: 0,
            explain: "الرابط الداخلي = #id، والمتصفح يقفز للعنصر اللي عليه id=\"faq\"."
        },
        {
            q: "لإنشاء رابط يفتح برنامج البريد الإلكتروني ويرسل لـ info@example.com نستخدم…",
            options: ["<a href=\"mailto:info@example.com\">راسلنا</a>", "<a href=\"email:info@example.com\">", "<a href=\"http://example.com\">", "<a type=\"email\">"],
            answer: 0,
            explain: "بروتوكول mailto: بيفتح البريد الافتراضي للمستخدم."
        },
        {
            q: "أي مما يلي يحدد وصف الصفحة لمحركات البحث (Meta Description)؟",
            options: [
                "<meta name=\"description\" content=\"وصف الصفحة\">",
                "<meta charset=\"description\">",
                "<meta content=\"description\">",
                "<title>description</title>"
            ],
            answer: 0,
            explain: "meta description جوه head بتوصف محتوى الصفحة وممكن تظهر في نتائج البحث."
        },
        {
            q: "لتعريف عنوان (Caption) يظهر فوق الجدول نستخدم…",
            options: ["<caption>", "<figcaption>", "<thead>", "<title>"],
            answer: 0,
            explain: "caption جوه table لعنوان الجدول، أما figcaption فبتُستخدم جوه figure."
        }
    ];

    const FORMS = [
        {
            q: "خاصية method=\"get\" في <form> بترسل بيانات النموذج…",
            options: ["ملحقة بعنوان URL", "في جسم الطلب (Body)", "في ملف cookie", "في localStorage"],
            answer: 0,
            explain: "GET بيلحق القيم بالـ URL كـ query string، وPOST بيبعتها في جسم الطلب."
        },
        {
            q: "أي method أنسب لإرسال كلمات المرور أو تعديل البيانات؟",
            options: ["post", "get", "put", "head"],
            answer: 0,
            explain: "POST لا يعرض البيانات في شريط العنوان وبيُستخدم للبيانات الحساسة والتغييرات."
        },
        {
            q: "خاصية action في <form> بتحدد…",
            options: ["عنوان URL (السيرفر/الصفحة) اللي بتستقبل بيانات النموذج", "نوع الإرسال", "اسم النموذج", "حجم الحقول"],
            answer: 0,
            explain: "action = مكان إرسال البيانات عند الـ submit."
        },
        {
            q: "لجعل الحقل إلزاميًا قبل إرسال النموذج نضيف السمة…",
            options: ["required", "placeholder", "readonly", "selected"],
            answer: 0,
            explain: "required = التحقق الذاتي يمنع الإرسال لو الحقل فاضي."
        },
        {
            q: "أي نوع <input> يخفي المحتوى المكتوب أثناء الكتابة؟",
            options: ["password", "hidden", "secret", "email"],
            answer: 0,
            explain: "type=\"password\" يستبدل الحروف بنقاط/نجوم. أما hidden فحقل مخفي بالكامل عن المستخدم."
        },
        {
            q: "أي مما يلي نوع <input> جديد في HTML5؟",
            options: ["email", "text", "radio", "checkbox"],
            answer: 0,
            explain: "email وurl وtel وnumber وrange وcolor وdate وweek وmonth وtime وsearch من الأنواع الجديدة."
        },
        {
            q: "عايز حقل رقم محصور بين 5 و10 عن طريق شريط تمرير. أنسب إعداد…",
            options: [
                "<input type=\"range\" min=\"5\" max=\"10\" step=\"1\">",
                "<input type=\"text\" min=\"5\" max=\"10\">",
                "<input type=\"number\" value=\"10\">",
                "<input type=\"checkbox\" min=\"5\">"
            ],
            answer: 0,
            explain: "range = شريط تمرير، وmin/max/step بيحددوا النطاق والخطوة."
        },
        {
            q: "حقل <input type=\"email\"> بيتحقق تلقائيًا من إن القيمة…",
            options: ["في صورة بريد إلكتروني صحيحة", "فريدة في قاعدة البيانات", "فيها رقم سري قوي", "موجودة بالفعل"],
            answer: 0,
            explain: "email من الأنواع اللي بيتحقق منها المتصفح تلقائيًا (بدون تحقق من وجود الحساب)."
        },
        {
            q: "إزاي نعرض اقتراحات اختيارية للمستخدم أثناء الكتابة مع السماح بقيمة جديدة؟",
            options: [
                "<input list=\"cities\"> مع <datalist id=\"cities\"><option value=\"القاهرة\"></datalist>",
                "<select id=\"cities\"> فقط",
                "<input type=\"range\">",
                "<textarea name=\"cities\">"
            ],
            answer: 0,
            explain: "datalist مربوط بـ list على input وبيقدم اقتراحات غير ملزمة."
        },
        {
            q: "في مجموعة أزرار radio لجعل المستخدم يختار واحد فقط، لازم الأزرار…",
            options: ["تتشابه في السمة name", "تتشابه في السمة value", "تتشابه في id", "تختلف في name"],
            answer: 0,
            explain: "نفس name = مجموعة واحدة والمستخدم يختار عنصر واحد فقط."
        },
        {
            q: "لإظهار عنصر محدد مسبقًا كـ selected في قائمة <select> نضيف السمة…",
            options: ["selected على <option>", "checked على <option>", "default على <option>", "required على <option>"],
            answer: 0,
            explain: "selected جوه option بيخلي الخيار هو الافتراضي المعروض."
        },
        {
            q: "للربط بين <label> وحقل <input id=\"email\"> نقدر نكتب…",
            options: [
                "<label for=\"email\">البريد</label><input id=\"email\">",
                "<label name=\"email\">البريد</label><input id=\"email\">",
                "<label href=\"#email\">البريد</label>",
                "<label input=\"email\">"
            ],
            answer: 0,
            explain: "for في label لازم يطابق id بتاع الحقل (أو نلف الحقل جوه label)."
        }
    ];

    const SEMANTIC = [
        {
            q: "أي عنصر بيمثل المحتوى الرئيسي الفريد للصفحة؟",
            options: ["<main>", "<nav>", "<aside>", "<footer>"],
            answer: 0,
            explain: "main = المحتوى الرئيسي للمستند، وغالبًا بيظهر مرة واحدة."
        },
        {
            q: "عنصر <nav> يُستخدم لـ…",
            options: ["روابط التنقل بين الصفحات وأقسام الموقع", "حقوق النشر", "الصور فقط", "كتابة الجداول"],
            answer: 0,
            explain: "nav = مجموعة روابط ملاحة رئيسية."
        },
        {
            q: "للمحتوى الجانبي المرتبط بالمقال (زي مربع «مقالات ذات صلة») نستخدم…",
            options: ["<aside>", "<section>", "<address>", "<summary>"],
            answer: 0,
            explain: "aside محتوى مكمّل ومنفصل عن التدفق الرئيسي."
        },
        {
            q: "أي مما يلي يوصف بأنه محتوى مستقل بذاته يمكن نشره منفردًا (بوست/مقال)؟",
            options: ["<article>", "<section>", "<header>", "<mark>"],
            answer: 0,
            explain: "article لازم يكون مفهوم ومستقل لو اتنشر لوحده."
        },
        {
            q: "الفرق بين <section> و<article>…",
            options: [
                "section قسم من مستند غالبًا له عنوان، أما article محتوى مستقل بذاته",
                "section للصور وarticle للنصوص فقط",
                "الاتنين نفس الشيء بالضبط",
                "section للتنقل فقط وarticle للجداول"
            ],
            answer: 0,
            explain: "section جزء ضمني من شيء أكبر، وarticle مستقل بذاته."
        },
        {
            q: "لربط صورة بشرح لها (Caption) الشكل الدلالي المناسب…",
            options: [
                "<figure><img src=\"...\" alt=\"...\"><figcaption>الوصف</figcaption></figure>",
                "<caption><img src=\"...\"></caption>",
                "<img><caption>الوصف</caption>",
                "<figure><caption>الوصف</caption></figure>"
            ],
            answer: 0,
            explain: "figure تحتوي الصورة وfigcaption بتعليق مرتبط بها."
        },
        {
            q: "ما الغرض من سمة alt على <img>؟",
            options: ["نص بديل يظهر لو الصورة مش متاحة وبيُقرأ لقارئات الشاشة", "عنوان يظهر عند المرور بالماوس", "تحديد أبعاد الصورة", "رابط للصورة"],
            answer: 0,
            explain: "alt للنص البديل وإمكانية الوصول؛ title للتلمیح عند الوقوف بالماوس."
        },
        {
            q: "أي عنصر يُستخدم مع datetime لتمثيل التاريخ بشكل مفهوم للآلة؟",
            options: ["<time>", "<date>", "<calendar>", "<span class=\"date\">"],
            answer: 0,
            explain: "<time datetime=\"2026-12-20\"> تمثيل دلالي للتاريخ أو الوقت."
        },
        {
            q: "عنصري <details> و<summary> بيوفروا…",
            options: ["قسم تفاصيل قابل للفتح والغلق بدون JavaScript", "جدول بيانات", "شريط تقدم", "قائمة منسدلة إلزامية"],
            answer: 0,
            explain: "summary هو العنوان الظاهر دائمًا، والضغط عليه بيفتح/يقفل باقي details."
        },
        {
            q: "أي عنصر بيعرض قياسًا بيانيًا ضمن نطاق (مثل نسبة امتلاء القرص 75%)؟",
            options: ["<meter>", "<progress>", "<span>", "<output>"],
            answer: 0,
            explain: "meter = قياس (gauge) مثل المساحة أو النسبة، أما progress فلتقدم مهمة."
        },
        {
            q: "أي عنصر بيُستخدم لتمييز نص ذي دلالة خاصة (زي كلمة بحث عنها المستخدم) بخلفية افتراضية صفراء؟",
            options: ["<mark>", "<strong>", "<em>", "<b>"],
            answer: 0,
            explain: "mark = تمييز/Highlight."
        },
        {
            q: "العنصر <wbr> داخل كلمة طويلة أو رابط طويل…",
            options: ["بيحدد مكان مسموح لكسر السطر لو احتج", "بيفرض كسر سطر إجباري", "بيخفي الكلمة", "بيضيف مسافة بادئة"],
            answer: 0,
            explain: "wbr = Word Break Opportunity، والفرق عن br إنه اختياري مش إجباري."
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
                ? "إجابات كاملة! ممتاز — أنت فاهم HTML5 كويس."
                : "كل جولة بتثبت المعلومة أكتر. راجع الشرح وجرّب تاني.";
            wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
            const again = wrap.querySelector("[data-again]");
            if (again) again.addEventListener("click", start);
        }

        wrap.innerHTML = introHTML(def, best);
        const startBtn = wrap.querySelector("[data-start]");
        if (startBtn) startBtn.addEventListener("click", start);
    }

    const HTML_GAMES = [
        {
            id: "html-tags", subject: "html", ico: "🧱", title: "وسوم HTML5 والمستند",
            tag: "DOCTYPE، الوسوم، الروابط، الرموز، القوائم والجداول", color: "#e34f26",
            desc: "أسئلة سريعة على أساسيات HTML5: المستند الأول والعناصر الفارغة، الروابط الداخلية والبريد وmeta، الرموز الخاصة، والتعليقات.",
            rules: ["12 سؤال اختيار من متعدد.", "الإجابة الصح = 10 نقاط.", "السلسلة بتزيد مع كل إجابة صح متتالية.", "بعد كل سؤال هتشوف الشرح."],
            _rounds: TAGS, _label: "وسوم HTML5", _ico: "🧱"
        },
        {
            id: "html-forms", subject: "html", ico: "📝", title: "النماذج الذكية",
            tag: "form، method، الأنواع الجديدة، التحقق الذاتي وdatalist", color: "#f59e0b",
            desc: "جاوب على أسئلة النماذج: GET وPOST، الحقول والأنواع الجديدة في HTML5، required وpattern، وdatalist وradio وselect.",
            rules: ["12 جولة.", "اقرأ السؤال وحدد الإجابة الصح.", "الإجابة الصح = 10 نقاط.", "الشرح بيوضح سبب الإجابة."],
            _rounds: FORMS, _label: "النماذج", _ico: "📝"
        },
        {
            id: "html-semantic", subject: "html", ico: "🧩", title: "العناصر الدلالية",
            tag: "header، nav، main، article، figure، details وmeter", color: "#10b981",
            desc: "اختبر فهمك لهيكلة صفحة HTML5 الدلالية: main وarticle وsection وaside وfigure، الوقت details/meter، وmark وwbr.",
            rules: ["12 سؤال.", "اختر العنصر أو الوصف الأدق.", "الإجابة الصح = 10 نقاط.", "بعد كل إجابة تشوف توضيح."],
            _rounds: SEMANTIC, _label: "العناصر الدلالية", _ico: "🧩"
        }
    ];

    const base = window.Games;
    if (!base || !Array.isArray(base.list)) return;
    base.list.push.apply(base.list, HTML_GAMES);
    const originalMount = base.mount;
    base.mount = function (id, root, api) {
        const def = HTML_GAMES.find(function (g) { return g.id === id; });
        if (def) return mountChoice(def, root, api, def._rounds, def._label, def._ico);
        return originalMount(id, root, api);
    };
})();
