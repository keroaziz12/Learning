/* ============================================================
   CSS3 Quest — Games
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
            q: "إيه هو CSS؟",
            options: [
                "لغة أوراق الأنماط المتتالية (Cascading Style Sheets) لتحديد شكل وتنسيق عناصر HTML",
                "لغة برمجة للسيرفر",
                "نظام قواعد بيانات",
                "لغة توصيف بديلة عن HTML"
            ],
            answer: 0,
            explain: "CSS مسؤولة عن العرض والتنسيق (Presentation) بشكل منفصل عن هيكل HTML."
        },
        {
            q: "أي مما يلي مثال صحيح لنمط Inline على عنصر؟",
            options: [
                "<p style=\"color: navy;\">نص</p>",
                "<p css=\"color: navy;\">نص</p>",
                "<style color=\"navy\">نص</style>",
                "<p font=\"navy\">نص</p>"
            ],
            answer: 0,
            explain: "Inline style = سمة style=\"property: value;\" مباشرة على العنصر."
        },
        {
            q: "لكتابة قواعد CSS داخل المستند نفسه (Embedded) نضعها جوه…",
            options: [
                "<style type=\"text/css\"> ... </style> في <head>",
                "<css> ... </css> في <body>",
                "<link> في <body>",
                "سمة style على <html>"
            ],
            answer: 0,
            explain: "Embedded Style Sheet = عنصر <style> جوه <head>."
        },
        {
            q: "أي كود يربط صفحة بملف خارجي styles.css؟",
            options: [
                "<link rel=\"stylesheet\" type=\"text/css\" href=\"styles.css\">",
                "<a rel=\"stylesheet\" href=\"styles.css\">",
                "<stylesheet src=\"styles.css\">",
                "<script type=\"text/css\" src=\"styles.css\">"
            ],
            answer: 0,
            explain: "External CSS يُربط بـ <link> مع rel=\"stylesheet\" وtype=\"text/css\" وhref."
        },
        {
            q: "الصيغة الصحيحة لتعليق في CSS هي…",
            options: ["/* تعليق */", "<!-- تعليق -->", "// تعليق", "# تعليق"],
            answer: 0,
            explain: "تعليقات CSS بين /* و*/ ويمكن تمتد لأكثر من سطر."
        },
        {
            q: "في القاعدة p { color: red; }، إيه هو الـ selector والـ declaration؟",
            options: [
                "p هي المحدد، وcolor: red; هو التعريف",
                "color هي المحدد، وp هو التعريف",
                "{ color: red; } هي المحدد، وp هو التعريف",
                "p { } هو التعريف، وcolor هو المحدد"
            ],
            answer: 0,
            explain: "المحدد قبل {}، والتعريف جوه {} بيتكون من خاصية : قيمة ;"
        },
        {
            q: "المحدد اللي يستهدف كل العناصر الحاملة class=\"note\" هو…",
            options: [".note", "#note", "note", "*note"],
            answer: 0,
            explain: "محدد الفئة يبدأ بنقطة . متبوعة باسم الفئة."
        },
        {
            q: "المحدد اللي يستهدف العنصر الفريد الحامل id=\"main-title\" هو…",
            options: ["#main-title", ".main-title", "main-title", "*main-title"],
            answer: 0,
            explain: "محدد المعرف يبدأ بعلامة الشباك #."
        },
        {
            q: "أي كتابة صحيحة لتفاعل الرابط عند مرور الماوس؟",
            options: ["a:hover { color: red; }", "a : hover { color: red; }", "a:hover() { }", "hover(a) { color: red; }"],
            answer: 0,
            explain: "الفئة الزائفة بتتكتب بعد المحدد بنقطتين رأسيتين من غير مسافة: :hover."
        },
        {
            q: "اللون #FF0000 يساوي…",
            options: ["أحمر خالص", "أخضر خالص", "أزرق خالص", "أسود"],
            answer: 0,
            explain: "صورته #RRGGBB؛ FF في القناة الحمراء = أحمر."
        },
        {
            q: "أي قيمة font-family مناسبة لنهاية قائمة الخطوط كضمان؟",
            options: ["sans-serif", "Arial", "Tahoma", "Georgia"],
            answer: 0,
            explain: "sans-serif عائلة عامة؛ Arial وTahoma خطوط محددة، وGeorgia عائلة serif."
        },
        {
            q: "قيمة font-weight: 700 تعادل…",
            options: ["bold", "normal", "lighter", "medium"],
            answer: 0,
            explain: "normal = 400 وbold = 700."
        }
    ];

    const CASCADE = [
        {
            q: "في حالة تعارض القواعد لنفس العنصر، أي أولوية أعلى (لأنماط المؤلف العادية)؟",
            options: ["Inline style ثم ID ثم Class ثم Element", "Element ثم Class ثم ID ثم Inline", "Class ثم Inline ثم Element ثم ID", "كلهم متساوون"],
            answer: 0,
            explain: "Inline > ID > Class > Element؛ وعند التساوي يفوز الأحدث في الترتيب."
        },
        {
            q: "أي مما يلي خاصية تُورَّث تلقائيًا من الأب للابن؟",
            options: ["color", "margin", "padding", "border"],
            answer: 0,
            explain: "اللون والخطوط خصائص وراثية، أما خصائص الصناديق (margin/padding/border) فلا تُورَّث."
        },
        {
            q: "أنماط المتصفح الافتراضية (زي حجم عناوين h1 وتسطير الروابط) تُسمى…",
            options: ["User Agent styles", "Author styles", "User styles", "Inline styles"],
            answer: 0,
            explain: "User Agent = المتصفح نفسه، ولها أقل أولوية في التتالي."
        },
        {
            q: "أوراق أنماط المستخدم (User Style Sheets) هي…",
            options: [
                "أنماط يحددها المستخدم في إعدادات متصفحه (خط أكبر/تباين أعلى) لتخصيص تجربة التصفح",
                "أنماط يكتبها مطور الصفحة",
                "الأنماط الافتراضية للمتصفح",
                "ملفات JavaScript"
            ],
            answer: 0,
            explain: "المستخدم يقدر يفرض أنماطه الخاصة، والنسبية تحترم إعداداته."
        },
        {
            q: "لو مؤلف الصفحة حدد font-size: 9pt (وحدة مطلقة)، إيه اللي يحصل مع تكبير المستخدم للخط؟",
            options: [
                "الحجم يفضل ثابت وممكن يتجاوز إعدادات المستخدم",
                "الحجم يكبر تلقائيًا مع إعدادات المستخدم",
                "المتصفح يحذف القاعدة",
                "النص يختفي"
            ],
            answer: 0,
            explain: "الوحدات المطلقة ثابتة ومش بتستجيب لتكبير المستخدم؛ النسبية زي em/% أفضل للوصول."
        },
        {
            q: "عنصر أب حجم خطه 14px وعليه ابن بـ font-size: 2em. حجم خط الابن…",
            options: ["28px", "14px", "16px", "7px"],
            answer: 0,
            explain: "em نسبية لحجم خط الأب: 2 × 14 = 28px."
        },
        {
            q: "وحدة pc (البيكا) تساوي…",
            options: ["12pt", "72pt", "1pt", "6pt"],
            answer: 0,
            explain: "1pc = 12pt، و1pt = 1/72 بوصة."
        },
        {
            q: "أي مما يلي ليس من الوحدات المطلقة (حسب المحاضرة)؟",
            options: ["em", "cm", "mm", "pc"],
            answer: 0,
            explain: "em نسبية لحجم الخط؛ المطلقة: in, cm, mm, pt, pc."
        },
        {
            q: "عنصر width: 50% بيتحسب نسبةً إلى…",
            options: ["عرض العنصر الحاوي (الأب)", "عرض الشاشة دائمًا", "حجم الخط", "ارتفاع العنصر"],
            answer: 0,
            explain: "النسبة المئوية لنفس الخاصية بتكون من العنصر الحاوي."
        },
        {
            q: "عايز تخفي المحتوى الزائد عن أبعاد الصندوق المحددة (يقصّه). تستخدم…",
            options: ["overflow: hidden;", "overflow: visible;", "overflow: auto;", "overflow: scroll;"],
            answer: 0,
            explain: "hidden بتقصّ الفائض؛ auto تضيف أشرطة حين الحاجة؛ scroll دايمًا."
        },
        {
            q: "ترتيب طبقات نموذج الصندوق من الداخل للخارج هو…",
            options: [
                "Content ← Padding ← Border ← Margin",
                "Content ← Border ← Padding ← Margin",
                "Margin ← Border ← Padding ← Content",
                "Padding ← Content ← Margin ← Border"
            ],
            answer: 0,
            explain: "المحتوى ثم الحشوة الداخلية ثم الإطار ثم الهامش الخارجي."
        },
        {
            q: "اختصار padding: 10px 20px; معناه…",
            options: [
                "أعلى/أسفل 10px ويمين/شمال 20px",
                "أعلى/أسفل 20px ويمين/شمال 10px",
                "كل الجهات 10px",
                "أعلى 20px فقط"
            ],
            answer: 0,
            explain: "قيمتان: الأولى رأسي (top/bottom) والثانية أفقي (right/left)."
        }
    ];

    const LAYOUT = [
        {
            q: "عنصر width: 400px وpadding: 20px وborder: 1px solid بالوضع الافتراضي content-box. عرضه الكلي…",
            options: ["442px", "400px", "420px", "440px"],
            answer: 0,
            explain: "content-box: 400 + حشوة 40 (20×2) + إطار 2 (1×2) = 442px. الحل box-sizing: border-box."
        },
        {
            q: "أي مما يلي قيمة صحيحة لـ border-style؟",
            options: ["dashed", "thin", "bold", "center"],
            answer: 0,
            explain: "border-style: solid, dashed, dotted, double, groove, ridge, inset, outset… أما thin فـ border-width."
        },
        {
            q: "قيمة position الافتراضية لأي عنصر هي…",
            options: ["static", "relative", "absolute", "fixed"],
            answer: 0,
            explain: "static = التدفق الطبيعي؛ top/left/right/bottom وz-index لا تؤثر عليه."
        },
        {
            q: "position: absolute بيتموضع نسبةً إلى…",
            options: [
                "أقرب عنصر حاوي/أب عليه position غير static (أو الصفحة لو مفيش)",
                "نافذة العرض دائمًا",
                "موضعه الطبيعي فقط",
                "أول عنصر في المستند"
            ],
            answer: 0,
            explain: "لذلك بنحط position: relative على الأب المرجعي."
        },
        {
            q: "الفرق بين relative وabsolute في إن relative…",
            options: [
                "بيزح العنصر مع الاحتفاظ بمكانه الأصلي محجوزًا في التدفق",
                "بيخرج العنصر تمامًا من التدفق",
                "بيثبته في الشاشة أثناء التمرير",
                "بيخفي العنصر"
            ],
            answer: 0,
            explain: "relative يحتفظ بمساحته الأصلية؛ absolute يخرج من التدفق."
        },
        {
            q: "عنصر متموضع بـ z-index: 5 وآخر بـ z-index: 2. مين فوق؟",
            options: ["صاحب z-index: 5", "صاحب z-index: 2", "الاتنين جنب بعض", "z-index لا يعمل مع absolute"],
            answer: 0,
            explain: "القيمة الأعلى تظهر في المقدمة (والسالبة في الخلفية)."
        },
        {
            q: "عايز صورة الخلفية تتكرر أفقيًا فقط. تستخدم…",
            options: ["background-repeat: repeat-x;", "background-repeat: repeat-y;", "background-repeat: no-repeat;", "background-repeat: repeat;"],
            answer: 0,
            explain: "repeat-x أفقي، repeat-y رأسي، repeat في الاتجاهين (الافتراضي)."
        },
        {
            q: "background-attachment: fixed تعني إن صورة الخلفية…",
            options: [
                "ثابتة في نافذة العرض بينما المحتوى يتحرك عند التمرير",
                "تتحرك أسرع من الصفحة",
                "تتكرر في الجهتين",
                "تختفي عند التمرير"
            ],
            answer: 0,
            explain: "fixed = ثابتة في الـviewport؛ scroll (الافتراضي) تتحرك مع الصفحة."
        },
        {
            q: "في قائمة منسدلة بـ CSS فقط، إزاي نخفي القائمة الفرعية ونظهرها عند المرور؟",
            options: [
                "display: none للفرعية، ثم li:hover > ul { display: block; }",
                "visibility: block ثم display: none",
                "display: block للفرعية ثم display: none عند hover",
                "clear: both ثم float: left"
            ],
            answer: 0,
            explain: "display: none ثم display: block في حالة hover على العنصر الأب."
        },
        {
            q: "أي مما يلي من تحسينات @media print المذكورة؟",
            options: [
                "خلفية بيضاء وخطوط serif ولون داكن/أسود وحجم أوضح وإخفاء التنقل",
                "خلفية سوداء وخطوط fantasy وصور متحركة",
                "إظهار القوائم الجانبية والإعلانات",
                "تصغير الخط لأصغر حجم ممكن"
            ],
            answer: 0,
            explain: "تحسينات الطباعة: توفير الحبر ووضوح القراءة على الورق."
        },
        {
            q: "أي مما يلي قيمة صحيحة لـ orientation في Media Queries؟",
            options: ["landscape", "square", "horizontal-screen", "widescreen-only"],
            answer: 0,
            explain: "orientation: portrait (طولي) أو landscape (عرضي)."
        },
        {
            q: "الصيغة الصحيحة لتطبيق قواعد على الشاشات اللي عرضها 600px أو أقل…",
            options: [
                "@media screen and (max-width: 600px) { ... }",
                "@media screen (width <= 600px max) { ... }",
                "@screen and max-width 600px { ... }",
                "@media 600px screen { ... }"
            ],
            answer: 0,
            explain: "@media نوع-الوسيط and (الشرط) { القواعد }."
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
                ? "إجابات كاملة! ممتاز — أنت فاهم CSS3 كويس."
                : "كل جولة بتثبت المعلومة أكتر. راجع الشرح وجرّب تاني.";
            wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
            const again = wrap.querySelector("[data-again]");
            if (again) again.addEventListener("click", start);
        }

        wrap.innerHTML = introHTML(def, best);
        const startBtn = wrap.querySelector("[data-start]");
        if (startBtn) startBtn.addEventListener("click", start);
    }

    const CSS_GAMES = [
        {
            id: "css-basics", subject: "css", ico: "🎨", title: "أساسيات CSS والمحددات",
            tag: "طرق الربط، الصيغة، المحددات، الفئات الزائفة والألوان والخطوط", color: "#2965f1",
            desc: "أسئلة سريعة على أول الفصل الرابع: CSS وطرق ربطها الثلاث، شكل القاعدة والمحددات، :hover، الألوان والخطوط.",
            rules: ["12 سؤال اختيار من متعدد.", "الإجابة الصح = 10 نقاط.", "السلسلة بتزيد مع كل إجابة صح متتالية.", "بعد كل سؤال هتشوف الشرح."],
            _rounds: BASICS, _label: "أساسيات CSS", _ico: "🎨"
        },
        {
            id: "css-cascade-units", subject: "css", ico: "⚖️", title: "التعارض والوراثة والوحدات",
            tag: "Cascade، الوراثة، الوحدات النسبية والمطلقة، وoverflow", color: "#8b5cf6",
            desc: "جاوب على أسئلة الأولوية والتعارض والوراثة وأوراق أنماط المستخدم، ووحدات القياس نسبية ومطلقة وأبعاد العناصر.",
            rules: ["12 جولة.", "اقرأ السؤال وحدد الإجابة الصح.", "الإجابة الصح = 10 نقاط.", "الشرح بيوضح سبب الإجابة."],
            _rounds: CASCADE, _label: "التعارض والوحدات", _ico: "⚖️"
        },
        {
            id: "css-layout-media", subject: "css", ico: "📱", title: "الصندوق والتموضع والوسائط",
            tag: "Box Model، position، float، الخلفيات، القائمة المنسدلة وMedia Queries", color: "#10b981",
            desc: "اختبر فهمك لنموذج الصندوق والتموضع والـfloat والخلفيات، والقوائم المنسدلة بـ CSS فقط، وأنواع الوسائط والتصميم المتجاوب.",
            rules: ["12 سؤال.", "اختر الإجابة الأدق.", "الإجابة الصح = 10 نقاط.", "بعد كل إجابة تشوف توضيح."],
            _rounds: LAYOUT, _label: "الصندوق والوسائط", _ico: "📱"
        }
    ];

    const base = window.Games;
    if (!base || !Array.isArray(base.list)) return;
    base.list.push.apply(base.list, CSS_GAMES);
    const originalMount = base.mount;
    base.mount = function (id, root, api) {
        const def = CSS_GAMES.find(function (g) { return g.id === id; });
        if (def) return mountChoice(def, root, api, def._rounds, def._label, def._ico);
        return originalMount(id, root, api);
    };
})();
