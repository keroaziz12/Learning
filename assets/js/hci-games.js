/* ============================================================
   HCI Quest — Games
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
            q: "إيه هو HCI؟",
            options: [
                "التفاعل بين الإنسان والكمبيوتر",
                "علم تصميم قواعد البيانات",
                "إصلاح أعطال الأجهزة",
                "برمجة أنظمة التشغيل"
            ], answer: 0,
            explain: "HCI = Human-Computer Interaction: التفاعل بين الإنسان والكمبيوتر."
        },
        {
            q: "أي مصطلح بيُستخدم بالتبادل مع HCI؟",
            options: ["HMI (Human-Machine Interaction)", "HTTP", "CPU", "SQL"], answer: 0,
            explain: "HCI وHMI وMMI مصطلحات بتُستخدم بالتبادل للتعبير عن نفس المجال."
        },
        {
            q: "HCI بيتعامل مع التصميم والتنفيذ و…",
            options: ["التقييم (Evaluation)", "البيع", "التسويق", "التصنيع"], answer: 0,
            explain: "HCI بيتعامل مع Design وImplementation وEvaluation للأنظمة التفاعلية."
        },
        {
            q: "من أهداف HCI تصميم أنظمة…",
            options: ["سهلة وطبيعية وتلقائية", "معقدة وغامضة", "كثيرة الأزرار", "بطيئة"], answer: 0,
            explain: "easy وnatural وintuitive عشان توفر الوقت والتكلفة."
        },
        {
            q: "Human Factors Engineering معناها…",
            options: [
                "تصميم التفاعلات بين الناس والمنتجات والأنظمة والأجهزة",
                "تصميم قواعد البيانات",
                "برمجة الويب",
                "إدارة الشبكات"
            ], answer: 0,
            explain: "هندسة العوامل البشرية = تصميم التفاعلات بين الناس والمنتجات أو الأنظمة أو الأجهزة."
        },
        {
            q: "اللي بيهتم بتجربة المستخدم الشاملة مع المنتج أو الموقع هو…",
            options: ["UX Design", "UI Design", "HCI فقط", "GUI فقط"], answer: 0,
            explain: "UX = تجربة المستخدم الشاملة، ودورها توجيه التفاعل."
        },
        {
            q: "UI Design بيهتم بـ…",
            options: [
                "التفاعلية وشكل وملمس الشاشة أو صفحة الويب",
                "تجربة المستخدم الشاملة فقط",
                "سرعة المعالج",
                "عدد المستخدمين"
            ], answer: 0,
            explain: "UI = interactivity, look and feel of product screen or web page."
        },
        {
            q: "HCI بيفهم التفاعل، وUX…",
            options: ["بتوجّه التفاعل", "مش ليها علاقة", "بتصمم قواعد البيانات", "بتبيع الأجهزة"], answer: 0,
            explain: "HCI فهم… UX توجيه (dictating)… UI شكل وتفاعل على الشاشة."
        },
        {
            q: "الإنسان بيميز ملايين الألوان، لكنه بيميز حوالي 30 درجة من…",
            options: ["الرمادي", "الأخضر", "الأزرق", "الأحمر"], answer: 0,
            explain: "المثال بيوضح قدرات الإنسان وحدوده اللي لازم المصمم يراعيها."
        },
        {
            q: "المستخدم في الحقيقة بيتفاعل مع…",
            options: ["المهمة اللي عايز يخلصها", "الكمبيوتر نفسه", "الألوان", "نظام التشغيل"], answer: 0,
            explain: "Human-Task: النظام وسيلة لتحقيق المهمة."
        },
        {
            q: "في مثال Zoom، هدف الدكتور مش الاعتماد على الجهاز لكن…",
            options: ["التفاعل مع الطلبة", "تفاعل الشاشة", "تجربة الكاميرا", "إعدادات الصوت"], answer: 0,
            explain: "المهمة هي التفاعل مع الطلبة والجهاز مجرد وسيلة."
        },
        {
            q: "الواجهة الناجحة زي الحكم في المباراة:…",
            options: ["متلاحظهاش (unnoticed)", "ظاهرة دائمًا", "معقدة", "مزخرفة"], answer: 0,
            explain: "الواجهة الناجحة تكون غير ملحوظة والمستخدم يتفاعل بسلاسة مع المهمة."
        }
    ];

    const UX = [
        {
            q: "الهدف من الواجهة غير المرئية (Idle Concept) إن المستخدم…",
            options: ["يركز على المهمة بدل الواجهة", "يتعلم كل تفاصيل الواجهة", "يفكر في الأداة مش المهمة", "يقضي وقت أطول في الواجهة"], answer: 0,
            explain: "الواجهة تختفي في وسط التفاعل والمستخدم يركز على المهمة."
        },
        {
            q: "«المستخدم يفكر في المهمة مش في الأداة» دي فكرة…",
            options: ["الواجهة غير المرئية", "هندسة الأجهزة", "قواعد البيانات", "التشفير"], answer: 0,
            explain: "من أهم أفكار الواجهة غير المرئية (Invisible Interface)."
        },
        {
            q: "أول مكون في عملية تصميم واجهة المستخدم هو…",
            options: ["بحث المستخدم (User Research)", "التقييم", "البرمجة", "التسويق"], answer: 0,
            explain: "الترتيب: بحث المستخدم ← التصميم والنماذج الأولية ← التقييم."
        },
        {
            q: "بحث المستخدم لازم يتعلم من…",
            options: [
                "المستخدمين وأبحاث سابقة عن قدرات الإنسان وحدوده",
                "الإعلانات فقط",
                "الكود فقط",
                "الأسعار فقط"
            ], answer: 0,
            explain: "بحث المستخدم = التعلم من المستخدمين + أبحاث سابقة عن الإنسان وإدراكه."
        },
        {
            q: "اللي يشمله بحث المستخدم…",
            options: [
                "مهارات المستخدمين والتشتيت المحتمل والاحتياجات الخاصة",
                "لغة البرمجة فقط",
                "سعر الجهاز",
                "سرعة الإنترنت فقط"
            ], answer: 0,
            explain: "مهارات، تشتيت، احتياجات خاصة (أطفال، كبار سن، ذوو إعاقة) ومهام المستخدمين."
        },
        {
            q: "تطوير البرمجيات في البحث معناه إنه…",
            options: [
                "عملية تعلّم وبحث مش مجرد إنشاء برنامج",
                "مجرد كتابة كود",
                "مرحلة بيع",
                "مش محتاج تجربة"
            ], answer: 0,
            explain: "واحدة من 12 خاصية للبرمجيات في هندسة البرمجيات."
        },
        {
            q: "التصميم السيء لميزة البحث في مكتبة الكتب كان ناقصه…",
            options: ["بحث المستخدم (user research)", "الألوان", "الخطوط", "الأسعار"], answer: 0,
            explain: "المحاضرة وصفته: Bad design, user research component is almost absent."
        },
        {
            q: "HCIL صمّم…",
            options: ["مكتبة الأطفال الرقمية الدولية", "متجر إلكتروني", "نظام بنك", "تطبيق توصيل"], answer: 0,
            explain: "International Children's Digital Library — تصميم جيد مبني على بحث المستخدم."
        },
        {
            q: "في مكتبة الأطفال الرقمية، نسبة البحث البصري كانت…",
            options: ["71%", "10%", "25%", "50%"], answer: 0,
            explain: "المستخدمون فضّلوا البحث البصري (71% من عمليات البحث)."
        },
        {
            q: "من الدروس المستفادة من مكتبة الأطفال…",
            options: [
                "نفهم المشكلة من وجهة نظر المستخدم ونشتغل معاه",
                "نخمّن المستخدمين بيحبوا إيه",
                "نعتمد على رأي المصمم فقط",
                "نقلل عدد الزوار"
            ], answer: 0,
            explain: "المصمم الجيد يفهم المشكلة من وجهة نظر المستخدم ويشتغل مع المستخدمين."
        },
        {
            q: "تجربة نموذج عيادة الطبيب انتهت بـ…",
            options: ["Internal server error", "نجاح العملية", "حفظ البيانات", "شكرًا لك"], answer: 0,
            explain: "بعد 30 دقيقة وتكرار البيانات بمتوسط 3 مرات، ظهرت رسالة Internal server error."
        },
        {
            q: "أفضل واجهة هي اللي…",
            options: [
                "المستخدم ميحسّهاش ويركز على المهمة",
                "فيها ألوان كتير",
                "فيها أكبر عدد أزرار",
                "بتطلب خطوات كتير"
            ], answer: 0,
            explain: "الواجهة غير المرئية تختفي لصالح المهمة."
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
                ? "إجابات كاملة! ممتاز — أنت فاهم أساسيات HCI كويس."
                : "كل جولة بتثبت المعلومة أكتر. راجع الشرح وجرّب تاني.";
            wrap.innerHTML = endHTML(def, score, res.best, res.xp, msg);
            const again = wrap.querySelector("[data-again]");
            if (again) again.addEventListener("click", start);
        }

        wrap.innerHTML = introHTML(def, best);
        const startBtn = wrap.querySelector("[data-start]");
        if (startBtn) startBtn.addEventListener("click", start);
    }

    const HCI_GAMES = [
        {
            id: "hci-basics", subject: "hci", ico: "🖱️", title: "أساسيات HCI",
            tag: "تعريف، أهداف، UI وUX، ومهمة المستخدم", color: "#f97316",
            desc: "أسئلة سريعة على مفاهيم المحاضرة: إيه هو HCI ومصطلحاته، أهدافه، الفرق بين HCI وUI وUX، والواجهة غير المرئية.",
            rules: ["12 سؤال اختيار من متعدد.", "الإجابة الصح = 10 نقاط.", "السلسلة بتزيد مع كل إجابة صح متتالية.", "بعد كل سؤال هتشوف الشرح."],
            _rounds: BASICS, _label: "أساسيات HCI", _ico: "🖱️"
        },
        {
            id: "hci-ux", subject: "hci", ico: "🎯", title: "تحدي تجربة المستخدم",
            tag: "بحث المستخدم، التقييم، وأمثلة المحاضرة", color: "#8b5cf6",
            desc: "جاوب على أسئلة تصميم الواجهة: بحث المستخدم، التقييم، تطوير البرمجيات كبحث، ومكتبة الأطفال الرقمية ونموذج عيادة الطبيب.",
            rules: ["12 جولة.", "اقرأ السؤال وحدد الإجابة الصح.", "الإجابة الصح = 10 نقاط.", "الشرح بيوضح سبب الإجابة."],
            _rounds: UX, _label: "تجربة المستخدم", _ico: "🎯"
        }
    ];

    const base = window.Games;
    if (!base || !Array.isArray(base.list)) return;
    base.list.push.apply(base.list, HCI_GAMES);
    const originalMount = base.mount;
    base.mount = function (id, root, api) {
        const def = HCI_GAMES.find(function (g) { return g.id === id; });
        if (def) return mountChoice(def, root, api, def._rounds, def._label, def._ico);
        return originalMount(id, root, api);
    };
})();
