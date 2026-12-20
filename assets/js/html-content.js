/* ============================================================
   HTML5 Quest — لغة توصيف النصوص وهيكلة صفحات الويب
   المرجع الأساسي: مقرر تقنيات الويب — ترجمة الشرائح الدراسية (Deitel)
   - الفصل الثاني: مقدمة في HTML5 (المحاضرات 1–6)
     * أساسيات HTML5 ونشأتها، المستند الأول، العناصر والوسوم
     * العناوين والروابط والرموز الخاصة والقوائم
     * البريد الإلكتروني والروابط الداخلية وmeta
     * الجداول البسيطة والمعقدة (rowspan / colspan)
     * النماذج: form وinput وtextarea وcheckbox وradio وselect
   - الفصل الثالث: عناصر HTML5 الجديدة (المحاضرة 7 والثامنة)
     * أنواع الإدخال الجديدة + التحقق الذاتي + autocomplete + datalist
     * العناصر الدلالية لهيكلة الصفحة
   ============================================================ */
(function () {
  "use strict";

  function p(html) { return { type: "prose", html: html }; }
  function f(items) { return { type: "facts", items: items }; }
  function c(kind, title, html) { return { type: "callout", kind: kind, title: title, html: html }; }
  function tb(head, rows, caption) { return { type: "table", head: head, rows: rows, caption: caption || "" }; }
  function st(items) { return { type: "steps", items: items }; }
  function li(items) { return { type: "list", items: items }; }
  function im(src, alt, caption) { return { type: "image", src: src, alt: alt, caption: caption || "" }; }
  function code(title, src, lang) { return { type: "code", title: title, code: src, lang: lang || "html" }; }
  function q(question, options, answer, explain) { return { q: question, options: options, answer: answer, explain: explain }; }
  function l(id, title, icon, minutes, tagline, blocks, quiz) {
    if (!quiz) {
      const qs = [];
      while (blocks.length && blocks[blocks.length - 1] && blocks[blocks.length - 1].q) {
        qs.unshift(blocks.pop());
      }
      quiz = qs;
    }
    return { id: id, title: title, icon: icon, minutes: minutes, tagline: tagline, blocks: blocks, quiz: quiz };
  }

  const meta = {
    id: "html",
    name: "HTML5",
    title: "HTML5 Quest — لغة توصيف النصوص",
    subtitle: "هيكلة صفحات الويب من الصفر",
    icon: "🧱",
    color: "#e34f26",
    selectLabel: "🧱 HTML5 — هيكلة صفحات الويب",
    kicker: "لغة توصيف النصوص",
    description: "رحلة عربية تفاعلية في HTML5: المستند الأول والوسوم، العناوين والروابط والرموز الخاصة والقوائم، الجداول والنماذج، وأنواع الإدخال الجديدة والعناصر الدلالية — بأمثلة عملية وأسئلة و3 ألعاب ومشروع وامتحان بعد كل مرحلة.",
    preview: "assets/images/html-quest-preview.svg",
    lab: false,
    isNew: true,
    gamesLabel: "3 ألعاب",
    gamesBlurb: "3 ألعاب قصيرة بتغطي HTML5: المفاهيم والمستند الأساسي، الجداول والنماذج، والعناصر الدلالية وأنواع الإدخال الجديدة. كل لعبة بتسجل أعلى نتيجة ليك.",
    examBlurb: "الامتحان بيغطي كل حاجة: نشأة HTML5 وDOCTYPE، العناصر والوسوم والسمات، العناوين والروابط والرموز الخاصة والقوائم، meta والجداول ودمج الخلايا، النماذج بأنواعها، أنواع الإدخال الجديدة والتحقق الذاتي وdatalist، والعناصر الدلالية.",
    hero: {
      title: 'اتعلم <span class="grad-text">HTML5</span> وابني صفحات الويب<br>بطريقة ممتعة وبالعربي',
      sub: "من أول مستند HTML5 لحد النماذج والعناصر الدلالية: شرح مبسط لكل أفكار الفصل الثاني والثالث، مع أمثلة كود عملية، أسئلة تفاعلية، 3 ألعاب، ومشروع وامتحان بعد كل مرحلة.",
      play: '<a class="btn ghost" href="#/games">🎮 افتح الألعاب</a>',
      art: '<div class="hero-art" aria-hidden="true">' +
        '<div class="float-chip one">✅ اكتب كود وشوف النتيجة</div>' +
        '<div class="float-chip two">⚡ +XP مع كل إجابة</div>' +
        '<div class="hero-card table-card">' +
          '<div class="hc-head"><span class="hc-dot"></span><span class="hc-dot"></span><span class="hc-dot"></span><span>index.html</span></div>' +
          '<div class="mini-code"><span class="k">&lt;!DOCTYPE html&gt;</span><br><span class="k">&lt;html</span> lang=<span class="s">"ar"</span> dir=<span class="s">"rtl"</span><span class="k">&gt;</span><br><span class="k">&lt;head&gt;</span><br>&nbsp;&nbsp;<span class="k">&lt;meta</span> charset=<span class="s">"UTF-8"</span><span class="k">&gt;</span><br>&nbsp;&nbsp;<span class="k">&lt;title&gt;</span>صفحتي الأولى<span class="k">&lt;/title&gt;</span><br><span class="k">&lt;/head&gt;</span><br><span class="k">&lt;body&gt;</span><br>&nbsp;&nbsp;<span class="k">&lt;h1&gt;</span>أهلًا بالعالم!<span class="k">&lt;/h1&gt;</span><br><span class="k">&lt;/body&gt;</span><br><span class="k">&lt;/html&gt;</span></div>' +
        "</div>" +
        '<div class="hero-card query-card">' +
          '<div class="hc-head"><span class="hc-dot"></span><span class="hc-dot"></span><span class="hc-dot"></span><span>browser</span></div>' +
          '<div class="mini-code"><span class="k">أهلًا بالعالم!</span><br><span class="c">&lt;!-- المتصفح بيرسم الصفحة من الوسوم --&gt;</span></div>' +
        "</div>" +
      "</div>"
    }
  };

  const units = [
    /* ================= UNIT 1 — مقدمة HTML5 والمستند الأساسي ================= */
    {
      id: "html-u1",
      title: "مقدمة HTML5 والمستند الأساسي",
      subtitle: "HTML5 يعني إيه؟ وإزاي تبني أول صفحة بعناوين وروابط ورموز خاصة وقوائم؟",
      icon: "🌐",
      color: "#e34f26",
      lessons: [
        l("html-u1l1", "إيه هي HTML5 ونشأتها؟", "🧱", 6,
          "HTML هي لغة توصيف (مش لغة برمجة) بتحدد محتوى وهيكلة صفحة الويب. تعرّف على HTML5 وإزاي اتطورت ومين اللي طوّرها وإيه الجديد فيها.",
          [
            p(`<p><b>HTML</b> اختصار لـ <b>HyperText Markup Language</b> — لغة توصيف النصوص التشعبي، وهي <b>لغة التوصيف الشعبية (Markup Language)</b> المستخدمة في الويب. المقصود بـ <b>HyperText</b> إن النصوص جواها تقدر تتحول لروابط تنقلك لمستندات تانية، و<b>Markup</b> يعني إننا بنحيط النص بوسوم بتوصف معناه ودوره (ده عنوان، ده فقرة، ده رابط، ده صورة).</p>
            <p>خد بالك من أول فرق مهم: <b>HTML ليست لغة برمجة</b> — ماليهاش متغيرات ولا شروط ولا حلقات. هي <b>لغة توصيف</b> صُممت لتحديد محتوى وهيكلة صفحات الويب (وتسمى أيضًا <b>Documents</b> / مستندات) بطريقة <b>قابلة للنقل والتشغيل على مختلف الأنظمة (Portable)</b>.</p>`),
            p(`<p><b>HTML5</b> هي النسخة الناشئة/المتطورة (<b>Emerging version</b>) من لغة HTML. بتتيح لك إنشاء محتوى يُعرض بشكل مناسب عبر مجموعة كبيرة ومتنوعة من الأجهزة المتصلة بالإنترنت:</p>`),
            f([
              { b: "هواتف ذكية", s: "Smartphones — تصفح من الموبايل." },
              { b: "أجهزة لوحية", s: "Tablet computers — التابلت." },
              { b: "لابتوب", s: "Notebook computers — كمبيوتر محمول." },
              { b: "كمبيوتر مكتبي", s: "Desktop computers." },
              { b: "شاشات ووسائط أخرى", s: "شاشات كبيرة، أجهزة ألعاب الفيديو، أجهزة الملاحة بالـ GPS وغيرها." }
            ]),
            p(`<p><b>قصة النشأة:</b> في الماضي كانت أحدث نسخة معتمدة من HTML هي <b>HTML 4.01</b> الصادرة سنة <b>1999</b>. ومن ساعتها شبكة الويب اتغيرت كتير جدًا، وبدأت المتصفحات الرئيسية (<b>Internet Explorer, Firefox, Chrome, Safari, Opera</b>) تضيف مميزات جديدة لـ HTML5. من المهم تعرف إن HTML5 وقتها <b>لم تكن معيارًا رسميًا بعد</b> (كانت <b>Work in progress</b> — لسه تحت التطوير)، لكن المتصفحات كانت بتدعم بالفعل عناصر كثيرة جديدة منها وواجهات برمجة التطبيقات (<b>APIs</b>).</p>`),
            p(`<p><b>مين اللي بيطوّر HTML5؟</b> فيه جهتان أساسيتان بيتعاونوا:</p>`),
            tb(["الجهة", "الاسم الكامل", "دورها"], [
              ["W3C", "World Wide Web Consortium", "اتحاد الويب العالمي — كان شغال على XHTML 2.0 (امتداد لغة HTML بمعايير XML)."],
              ["WHATWG", "Web Hypertext Application Technology Working Group", "مجموعة عمل تقنيات تطبيقات الويب التشعبية — كانت شغالة على تطوير تطبيقات الويب الحديثة."]
            ], "في سنة 2006 تقرر الاتجاه لإنشاء إصدار جديد من HTML بدل XHTML 2.0."),
            p(`<p>HTML5 اتبنت على مجموعة قواعد وأهداف واضحة أثناء تطويرها:</p>`),
            li([
              "<b>لا حاجة لإضافات خارجية (External plugins):</b> زي Flash — الفيديو والصوت والرسم بقت جوه المتصفح نفسه.",
              "<b>معالجة أفضل للأخطاء (Better error handling):</b> المتصفح يتعامل مع الكود غير المكتمل بشكل أكثر تسامحًا.",
              "<b>اعتماد أكبر على التوصيف (Markup) وأقل على السكربتات (Scripting):</b> العنصر نفسه بيقول معناه.",
              "<b>مستقلة عن الجهاز (Device independent):</b> نفس الصفحة تشتغل على الموبايل والديسكتوب.",
              "<b>تطوير مرئي وعلني ومفتوح للجمهور (Visible to the public):</b> أي حد يقدر يتابع المناقشات والتغييرات."
            ]),
            p(`<p><b>أهم المميزات الجديدة (New Features) في HTML5:</b></p>`),
            f([
              { b: "canvas", s: "عنصر <canvas> للرسم ثنائي الأبعاد (2D drawing) جوه الصفحة." },
              { b: "video و audio", s: "تشغيل الفيديو والصوت مباشرة (Media playback) من غير برامج خارجية." },
              { b: "Local Storage", s: "تخزين البيانات محليًا في المتصفح على جهاز المستخدم." },
              { b: "عناصر محتوى دلالية", s: "elements مثل <article> و<header> و<footer> و<nav> و<section>." },
              { b: "عناصر نماذج جديدة", s: "حقول تحكم زي date وtime وemail وurl وsearch." }
            ]),
            c("tip", "ليه HTML5 مهمة للمطور؟",
              `<p>لأنها بقت الأساس اللي أي صفحة ويب حديثة بتتبني عليه. لما تفهم إن HTML مسؤولة عن <b>الهيكل والمعنى</b>، وإن CSS مسؤولة عن <b>الشكل والتنسيق</b>، وإن JavaScript مسؤولة عن <b>السلوك والتفاعل</b> — هتكون واقف على أول درجة صح في تطوير الويب.</p>`),
            q("اختصار HTML معناه إيه؟", [
              "HyperText Markup Language",
              "HighText Machine Language",
              "HyperTool Multi Language",
              "Home Text Markup Link"
            ], 0, "HTML = HyperText Markup Language: لغة توصيف النصوص التشعبي."),
            q("أي وصف صحيح لـ HTML5؟", [
              "لغة توصيف (Markup Language) مش لغة برمجة",
              "لغة برمجة كائنية زي Java",
              "قاعدة بيانات للويب",
              "بروتوكول اتصال بين السيرفر والمتصفح"
            ], 0, "HTML5 لغة توصيف تحدد المحتوى والهيكل، ومش لغة برمجة."),
            q("كلمة Portable في وصف HTML معناها إن المستند…", [
              "قابل للنقل والتشغيل على مختلف الأنظمة",
              "بيشتغل على جهاز واحد فقط",
              "محمول في فلاشة USB",
              "لا يحتاج متصفح"
            ], 0, "Portable = قابل للنقل والتشغيل على مختلف الأنظمة."),
            q("الجهتان الأساسيتان المسؤولتان عن تطوير HTML5 هما…", [
              "W3C و WHATWG",
              "W3C و Google فقط",
              "IEEE و ISO",
              "Mozilla و Microsoft فقط"
            ], 0, "W3C (اتحاد الويب العالمي) وWHATWG (مجموعة عمل تقنيات تطبيقات الويب التشعبية)."),
            q("أي عنصر من عناصر HTML5 الجديدة يُستخدم للرسم ثنائي الأبعاد؟", [
              "<canvas>",
              "<svg>",
              "<paint>",
              "<draw2d>"
            ], 0, "عنصر <canvas> للرسم ثنائي الأبعاد (2D drawing)."),
            q("أي مما يلي من المميزات الجديدة في HTML5؟", [
              "تشغيل الفيديو والصوت بدون plugins خارجية",
              "إنشاء قواعد بيانات SQL داخل المتصفح",
              "تحويل الصفحة لتطبيق موبايل أصلي تلقائيًا",
              "استبدال السيرفر بالكامل"
            ], 0, "HTML5 وفّرت عناصر <video> و<audio> لتشغيل الوسائط من غير Flash وغيره."),
            q("أي مما يلي ليس من قواعد تطوير HTML5؟", [
              "إجبار المطور على استخدام Flash لكل الوسائط",
              "معالجة أفضل للأخطاء (Better error handling)",
              "الاعتماد الأكبر على الـ Markup بدل السكربتات",
              "أن تكون مستقلة عن الجهاز (Device independent)"
            ], 0, "HTML5 اتجاهها العكس: تقليل الاعتماد على الإضافات الخارجية زي Flash.")
          ]),

        l("html-u1l2", "أول مستند HTML5 وبنية الصفحة", "📄", 8,
          "DOCTYPE، html، head، body، title، التعليقات، وترميز UTF-8 — تعرّف على تشريح أي صفحة ويب وإزاي تكتب أول مستند صحيح.",
          [
            p(`<p><b>إزاي نكتب مستند HTML5؟</b> بنحرّر النص في أي محرر نصوص (زي <b>Notepad</b> أو <b>TextEdit</b> أو <b>vi</b> أو <b>emacs</b>) ونحفظ الملف بامتداد <b>.html</b> أو <b>.htm</b>. بعد كده:</p>`),
            f([
              { b: "خادم الويب (Web server)", s: "جهاز كمبيوتر بيخزّن مستندات HTML5 ويردّها للعملاء لما يطلبوها." },
              { b: "العميل (Client)", s: "المتصفح (Web browser) اللي شغال على جهاز المستخدم — بيطلب المستند من السيرفر ويعرضه." }
            ]),
            p(`<p>أبسط مثال على مستند HTML5 اسمه <b>main.html</b>:</p>`),
            code("main.html — أول مستند HTML5", `<!DOCTYPE html>
<!-- Fig. 2.1: main.html -->
<!-- First HTML5 example. -->
<html>
<head>
  <meta charset = "utf-8">
  <title>Welcome</title>
</head>
<body>
  <p>Welcome to HTML5!</p>
</body>
</html>`, "html"),
            p(`<p><b>إعلان نوع المستند (DOCTYPE):</b> أول سطر <code>&lt;!DOCTYPE html&gt;</code> مطلوب في أي مستند HTML5 عشان يجبر المتصفح على العمل في <b>وضع المعايير (Standards mode)</b>. لو الإعلان مش موجود، بعض المتصفحات بتشتغل في <b>وضع التوافق القديم (Quirks mode)</b> للحفاظ على التوافق مع الصفحات القديمة اللي اتبنت قبل المعايير — وده ممكن يخرّب التنسيق.</p>`),
            p(`<p><b>التعليقات (Comments):</b> بتبدأ بـ <code>&lt;!--</code> وتنتهي بـ <code>--&gt;</code>. المتصفح بيتجاهلها تمامًا ومش بيعرضها على الشاشة، لكنها مفيدة جدًا لتحسين <b>قراءة الكود (Readability)</b> ووصف أجزاء المستند.</p>`),
            p(`<p><b>تشريح الصفحة:</b> عنصر <code>&lt;html&gt;</code> بيحيط بالمستند كله، وجواه قسمين رئيسيين:</p>`),
            tb(["العنصر", "وظيفته", "أمثلة على ما بداخله"], [
              ["<!DOCTYPE html>", "إعلان نوع المستند وتشغيل وضع المعايير.", "سطر واحد في أول الملف."],
              ["<html>", "العنصر الجذر (root) اللي بيحيط بكل الصفحة.", "يحتوي على <head> و<body>."],
              ["<head>", "معلومات عن المستند (مش بتظهر في الصفحة نفسها).", "charset، <title>، <meta>، ويمكن <style> وسكربتات."],
              ["<title>", "عنوان الصفحة.", "يظهر في شريط عنوان النافذة/التاب وفي المفضلة ونتائج البحث."],
              ["<body>", "المحتوى الفعلي اللي المستخدم بيشوفه.", "عناوين، فقرات، صور، روابط، جداول، نماذج…"],
              ["<p>", "فقرة نصية واحدة (Paragraph).", "أي نص عادي بين <p> و</p>."]
            ], "شجرة العناصر: html ابنها head وbody، وtitle متداخل جوه head."),
            p(`<p><b>ترميز UTF-8:</b> سطر <code>&lt;meta charset = "utf-8"&gt;</code> جوه <code>&lt;head&gt;</code> بيحدد ترميز المستند. <b>UTF-8</b> هو ترميز <b>متغير الطول (Variable-width encoding)</b> يقدر يمثّل كل حرف موجود في مجموعة <b>Unicode</b> — بيستخدم من <b>1 إلى 4 بايت</b> لكل رمز (وكل بايت = 8 بت)، وبيغطي أكتر من <b>1,114,112</b> نقطة كود (code point). من غير ما تحدده، الحروف العربية ممكن تظهر كعلامات استفهام أو رموز غريبة.</p>`),
            p(`<p><b>وسوم البداية والنهاية (Start and End Tags):</b> العناصر بتتكتب بوسم بداية زي <code>&lt;html&gt;</code> ووسم نهاية زي <code>&lt;/html&gt;</code>. فيه عناصر <b>فارغة (Void elements)</b> مالهاش وسم نهاية خالص، زي <code>&lt;br&gt;</code> و<code>&lt;hr&gt;</code> و<code>&lt;img&gt;</code>. وكمان ممكن نضيف <b>سمات (Attributes)</b> للوسم لتوفير معلومات إضافية، وكل سمة ليها <b>اسم وقيمة</b> بيفصل بينهم علامة يساوي <code>=</code> والقيمة بين علامتي تنصيص، مثال: <code>lang="ar"</code>.</p>`),
            c("note", "فكرة العنصر المتداخل (Nested Element)",
              `<p>عنصر <code>&lt;title&gt;</code> يعتبر <b>متداخل (Nested)</b> جوه <code>&lt;head&gt;</code> لأن وسم بدايته ونهايته جايين جوه وسم <code>&lt;head&gt;</code>. ونفس الكلام على <code>&lt;head&gt;</code> جوه <code>&lt;html&gt;</code>. الترتيب الصح للنهايات مهم: آخر واحد اتفتح هو أول واحد يتقفل.</p>`),
            st([
              { title: "اكتب إعلان DOCTYPE", text: "<!DOCTYPE html> في أول سطر." },
              { title: "افتح <html>", text: "مع سمة اللغة والاتجاه لو الصفحة عربية (lang=\"ar\" dir=\"rtl\")." },
              { title: "جهّز <head>", text: "حدد <meta charset=\"utf-8\"> وعنوان <title> مناسب للصفحة." },
              { title: "اكتب محتوى <body>", text: "ابدأ بـ <h1> ثم فقرات <p> وروابط وغيرها." }
            ]),
            q("أي إعلان لازم يبدأ بيه كل مستند HTML5؟", [
              "<!DOCTYPE html>",
              "<html5>",
              "<!HTML version=\"5\">",
              "<meta charset=\"html5\">"
            ], 0, "<!DOCTYPE html> هو إعلان نوع المستند في HTML5."),
            q("إيه وظيفة <!DOCTYPE html>؟", [
              "يجبر المتصفح على العرض في وضع المعايير (Standards mode)",
              "يحدد لون خلفية الصفحة",
              "يحفظ الملف تلقائيًا",
              "يشغّل JavaScript"
            ], 0, "DOCTYPE يمنع الدخول في Quirks mode ويخلي المتصفح يطبّق المعايير."),
            q("أي عنصر بيحتوي على عنوان الصفحة وترميزها؟", [
              "<head>",
              "<body>",
              "<title>",
              "<footer>"
            ], 0, "<head> يحتوي معلومات المستند: charset و<title> و<meta> وغيرها."),
            q("المحتوى اللي المستخدم بيشوفه فعليًا في الصفحة يكون جوه…", [
              "<body>",
              "<head>",
              "<meta>",
              "<DOCTYPE>"
            ], 0, "<body> هو قسم جسم الصفحة اللي بيتعرض على الشاشة."),
            q("ترميز UTF-8 بيستخدم لكل رمز…", [
              "من 1 إلى 4 بايت",
              "بايت واحد فقط دائمًا",
              "بايتين فقط دائمًا",
              "4 بايت دائمًا"
            ], 0, "UTF-8 ترميز متغير الطول من 1 إلى 4 بايت لكل حرف (كل بايت 8 بت)."),
            q("التعليقات في HTML5 بتتكتب بين…", [
              "<!-- و -->",
              "/* و */",
              "// و سطر جديد",
              "# و سطر جديد"
            ], 0, "تعليقات HTML تبدأ بـ <!-- وتنتهي بـ -->، والمتصفح بيتجاهلها."),
            q("وسم النهاية الصحيح للعنصر <title> هو…", [
              "</title>",
              "<\\title>",
              "<title />",
              "</Title>"
            ], 0, "وسم النهاية بيتكتب بشرطة مائلة قبل اسم العنصر: </title>.")
          ]),

        l("html-u1l3", "العناوين والروابط التشعبية", "🔗", 7,
          "h1 لحد h6، وعنصر <a> وسمة href، وstrong وem، وإيه الفرق بين العنوان والرابط والصفحة الافتراضية و404.",
          [
            p(`<p><b>العناوين (Headings):</b> HTML5 بتوفر <b>ستة عناصر</b> للعناوين من <code>&lt;h1&gt;</code> لحد <code>&lt;h6&gt;</code>، وبتحدد <b>الأهمية النسبية للمعلومات (Relative importance)</b>. <code>&lt;h1&gt;</code> هو الأكثر أهمية وبيتعرض بأكبر حجم خط، وكل ما الرقم يزيد الحجم بيصغر تدريجيًا لحد <code>&lt;h6&gt;</code>.</p>`),
            code("heading.html — العناوين من h1 إلى h6", `<!DOCTYPE html>
<!-- Fig. 2.2: heading.html -->
<!-- Heading elements h1 through h6. -->
<html>
<head>
  <meta charset = "utf-8">
  <title>Headings</title>
</head>
<body>
  <h1>Level 1 Heading</h1>
  <h2>Level 2 heading</h2>
  <h3>Level 3 heading</h3>
  <h4>Level 4 heading</h4>
  <h5>Level 5 heading</h5>
  <h6>Level 6 heading</h6>
</body>
</html>`, "html"),
            p(`<p><b>ملاحظة:</b> حجم العنوان قد يختلف بين متصفح وآخر (Vary between browsers)، وفي الفصل الرابع هنستخدم CSS للتحكم الكامل في حجم الخط وشكله. استخدم العناوين لتنظيم هيكل الصفحة والمعنى، مش لمجرد تكبير الخط.</p>`),
            p(`<p><b>الربط التشعبي (Linking):</b> الـ <b>Hyperlink</b> هو نص أو صورة بتشير لصفحة أو مستند تاني أو مكان جوه نفس الصفحة. المتصفح بيعرض الروابط النصية عادةً <b>بخط تحته (underline)</b> وبلون مميز (أزرق افتراضي) عشان المستخدم يعرف إنها قابلة للنقر.</p>`),
            p(`<p><b>العنصر <code>&lt;a&gt;</code></b> (اختصار Anchor) بيستخدم لإنشاء الروابط، والسمة الأساسية فيه هي <b><code>href</code></b> (اختصار <b>Hypertext Reference</b>) وبتحدد موقع الملف أو الصفحة المطلوبة. ممكن رابط يشير لـ:</p>`),
            f([
              { b: "صفحة أو موقع", s: "مثلًا http://www.facebook.com — رابط خارجي لموقع تاني." },
              { b: "قسم جوه نفس الصفحة", s: "رابط داخلي لـ #id (هنشوفه بالتفصيل)." },
              { b: "ملف", s: "ملف PDF أو صورة أو أي مستند." },
              { b: "عنوان بريد إلكتروني", s: "عنوان mailto: (هنشوفه في الدرس الجاي)." }
            ]),
            code("links.html — روابط لصفحات خارجية", `<!DOCTYPE html>
<!-- Fig. 2.3: links.html -->
<!-- Linking to other web pages. -->
<html>
<head>
  <meta charset = "utf-8">
  <title>Links</title>
</head>
<body>
  <h1>Here are my favorite sites:</h1>
  <p><strong>Click a name to visit that site.</strong></p>
  <!-- create four text hyperlinks -->
  <p><a href = "http://www.facebook.com">Facebook</a></p>
  <p><a href = "http://www.twitter.com">Twitter</a></p>
  <p><a href = "http://www.foursquare.com">Foursquare</a></p>
  <p><a href = "http://www.google.com">Google</a></p>
</body>
</html>`, "html"),
            p(`<p><b>عنصر <code>&lt;strong&gt;</code></b> بيشير لأن المحتوى جواه له <b>أهمية عالية (High importance)</b>، والمتصفح بيعرضه عادةً <b>بخط عريض (Bold)</b>. وبالمقابل <code>&lt;em&gt;</code> (Emphasis) بيأكد على النص وبيتعرض عادةً <b>مائل (Italic)</b>.</p>`),
            p(`<p><b>الصفحة الافتراضية و404:</b> لما تفتح رابط موقع بدون مسار ملف محدد، السيرفر (Web server) بيرجّع <b>الصفحة الافتراضية (Default web page)</b> للموقع — وغالبًا اسمها <code>index.html</code>. يمكن ضبط أي ملف تاني ليكون هو الصفحة الافتراضية من إعدادات السيرفر. لو طلبت ملف مش موجود على السيرفر، السيرفر بيرجّع <b>خطأ 404 (404 error)</b> والمتصفح بيعرض صفحة خطأ.</p>`),
            c("tip", "اكتب نص الرابط بوضوح",
              `<p>نص الرابط (<code>Facebook</code>) هو اللي بيتحول لرابط قابل للنقر — مش لازم تكتب «اضغط هنا». وصف وجهة الرابط في النص نفسه بيساعد المستخدم ومحركات البحث.</p>`),
            q("أي عنصر هو الأعلى أهمية بين عناوين HTML5؟", ["<h1>", "<h3>", "<h6>", "<title>"], 0, "<h1> هو الأكثر أهمية وبيظهر بأكبر حجم خط."),
            q("العلاقة بين <h1> و<h6> في الحجم والأهمية…", [
              "<h1> أكبر وأهم، وكل ما الرقم يزيد الحجم والأهمية يقلوا تدريجيًا",
              "<h6> أكبر وأهم من <h1>",
              "كلاهما بنفس الحجم والأهمية تمامًا",
              "الحجم يختلف حسب اسم الملف"
            ], 0, "العناوين من h1 (الأكبر والأهم) لحد h6 (الأصغر والأقل أهمية)."),
            q("سمة href في عنصر <a> معناها…", [
              "Hypertext Reference — وتحدد وجهة الرابط",
              "High Resolution Format — دقة الصورة",
              "Header Reference — عنوان الصفحة",
              "Horizontal Reference — خط أفقي"
            ], 0, "href = Hypertext Reference، بتحدد الملف أو الصفحة اللي الرابط بيشير ليها."),
            q("المتصفح بيعرض الروابط النصية افتراضيًا بشكل…", [
              "نص بخط تحته ولون مميز (أزرق عادةً)",
              "نص عريض بدون لون مختلف",
              "زر أخضر",
              "نص مائل بلون أحمر"
            ], 0, "الروابط عادةً متسطرة (underline) وبلون أزرق افتراضي."),
            q("خطأ 404 معناه إن…", [
              "الملف أو الصفحة المطلوبة مش موجودة على السيرفر",
              "المستخدم مش متصل بالإنترنت",
              "المتصفح مش بيدعم HTML5",
              "كلمة المرور غلط"
            ], 0, "404 = Not Found: السيرفر مالقيش المستند المطلوب."),
            q("الملف اللي بيرجّعه السيرفر عادةً كثاني ما تفتح عنوان الموقع (الصفحة الافتراضية) هو…", [
              "index.html",
              "main.css",
              "home.txt",
              "default.jpg"
            ], 0, "الصفحة الافتراضية غالبًا اسمها index.html ويمكن ضبط ملف آخر بدلًا منها."),
            q("عنصر <strong> بيعرض النص عادةً بشكل…", [
              "خط عريض للدلالة على أهميته",
              "خط مائل للتأكيد",
              "نص مشطوب",
              "نص مرتفع عن السطر"
            ], 0, "<strong> = أهمية عالية، وبيتعرض عادةً بخط عريض (bold).")
          ]),

        l("html-u1l4", "الرموز الخاصة وتنسيق النص", "✨", 6,
          "إزاي تكتب < و> و& و© ورموز تانية كـ Entities، وإيه الفرق بين &lt; و&#60;، وإيه وظيفة hr وdel وsup وsub؟",
          [
            p(`<p><b>المشكلة:</b> لو كتبت رمز <code>&lt;</code> أو <code>&amp;</code> كنص عادي في HTML، المتصفح ممكن يفسّرهم كبداية وسم أو كبداية كيان ويفهم الصفحة غلط. الحل هو <b>مراجع كيانات الحروف (Character Entity References)</b>: بنكتب الرمز بصيغة <code>&amp;code;</code> — علامة <code>&amp;</code> ثم اسم/كود الرمز ثم <code>;</code>.</p>`),
            tb(["الرمز", "الوصف", "مرجع الكيان (Entity Reference)"], [
              ["&", "علامة العطف (ampersand)", "&amp;amp;"],
              ["'", "الفاصلة العليا (apostrophe)", "&amp;apos;"],
              [">", "علامة أكبر من (greater-than)", "&amp;gt;"],
              ["<", "علامة أصغر من (less-than)", "&amp;lt;"],
              ["\"", "علامة الاقتباس المزدوج (quote)", "&amp;quot;"],
              ["مسافة", "مسافة غير منقسمة (non-breaking space)", "&amp;nbsp;"],
              ["©", "رمز حقوق النشر (copyright)", "&amp;copy;"],
              ["—", "شطرة طويلة (em dash)", "&amp;mdash;"],
              ["–", "شطرة متوسطة (en dash)", "&amp;ndash;"],
              ["¼", "كسر ربع", "&amp;frac14;"],
              ["½", "كسر نصف", "&amp;frac12;"],
              ["¾", "كسر ثلاثة أرباع", "&amp;frac34;"],
              ["…", "نقاط الحذف الأفقية (horizontal ellipsis)", "&amp;hellip;"],
              ["®", "علامة تجارية مسجلة (registered trademark)", "&amp;reg;"],
              ["§", "رمز قسم (section)", "&amp;sect;"],
              ["™", "علامة تجارية (trademark)", "&amp;trade;"]
            ], "أشهر مراجع الكيانات في HTML5 — لاحظ إن كلها بتبدأ بـ & وتنتهي بـ ;"),
            p(`<p>ممكن كمان تستخدم <b>مراجع الحروف الرقمية (Numeric Character References)</b>: إما <b>عشرية (Decimal)</b> أو <b>سداسية عشرية (Hexadecimal)</b>. مثلًا رمز <code>&amp;</code> يُكتب <code>&amp;#38;</code> بالعشري و<code>&amp;#x26;</code> بالسداسي عشر.</p>`),
            code("contact2.html — رموز خاصة وتنسيق نص", `<!DOCTYPE html>
<!-- Fig. 2.9: contact2.html -->
<!-- Inserting special characters. -->
<html>
<head>
  <meta charset = "utf-8">
  <title>Contact Page</title>
</head>
<body>
  <p>
    <a href = "mailto:deitel@deitel.com">Send an email to
    Deitel &amp; Associates, Inc.</a>.
  </p>
  <hr> <!-- inserts a horizontal rule -->
  <p>All information on this site is <strong>&copy;
  Deitel &amp; Associates, Inc. 2012.</strong></p>
  <p><del>You may download 3.14 x 10<sup>2</sup>
  characters worth of information from this site.</del>
  The first item in the series is x<sub>1</sub>.</p>
  <p>Note: &lt; &frac14; of the information
  presented here is updated daily.</p>
</body>
</html>`, "html"),
            p(`<p><b>عناصر مهمة في المثال:</b></p>`),
            tb(["العنصر", "وظيفته", "ملاحظة"], [
              ["<hr>", "يعرض خطًا أفقيًا (Horizontal Rule) مع مسافة قبل وبعده.", "عنصر قديم (Legacy) ويفضل عدم استخدامه للتنسيق — استخدم CSS."],
              ["<del>", "يعرض النص المحذوف بخط يشطبه في المنتصف.", "مثال: <del>نص قديم</del>."],
              ["<sup>", "يجعل النص مرتفعًا (Superscript) زي الأسس: 10<sup>2</sup>.", "متداخل مع الفقرة."],
              ["<sub>", "يجعل النص منخفضًا (Subscript) زي x<sub>1</sub>.", "متداخل مع الفقرة."],
              ["<br>", "يكسر السطر (Line break) جوه النص.", "عنصر فارغ (Void) وقديم أيضًا — الأفضل CSS."]
            ]),
            c("warn", "أشهر غلطة للمبتدئين",
              `<p>لو عايز تعرض &lt;div&gt; كنص على الصفحة، لازم تكتبها <code>&amp;lt;div&amp;gt;</code> — مش <code>&lt;div&gt;</code>! غير كده المتصفح هيفتكرها عنصر حقيقي ومش هتظهر.</p>`),
            q("لكتابة علامة & (ampersand) كنص عادي في HTML نستخدم…", ["&amp;amp;", "&amp;and;", "&amp;amp", "#amp;"], 0, "مرجع الكيان لعلامة العطف هو &amp;amp; (لازم فاصلة منقوطة في الآخر)."),
            q("المرجع الصحيح لكتابة علامة < كنص هو…", ["&amp;lt;", "&amp;gt;", "&amp;less;", "&amp;lt"], 0, "&amp;lt; = less-than (<)، و&amp;gt; = greater-than (>)."),
            q("أي عنصر بيعرض النص المحذوف بخط يشطبه في المنتصف؟", ["<del>", "<sup>", "<sub>", "<hr>"], 0, "<del> للدلالة على نص محذوف ويُعرض strike-through."),
            q("الفرق بين <sup> و<sub> إن…", [
              "<sup> يرفع النص فوق السطر و<sub> ينزّله تحته",
              "<sup> للفقرات و<sub> للعناوين",
              "الاتنين بيعرضوا النص عريض",
              "<sup> يخفي النص و<sub> يظهره"
            ], 0, "sup = superscript مرتفع، sub = subscript منخفض."),
            q("المسافة غير المنقسمة (Non-breaking space) مرجعها…", ["&amp;nbsp;", "&amp;space;", "&amp;nbsp", "&amp;sp;"], 0, "&amp;nbsp; بتمنع كسر السطر عند المسافة."),
            q("العنصر <hr> بيعرض…", [
              "خطًا أفقيًا مع مسافة قبله وبعده",
              "عنوانًا من المستوى الأول",
              "رابطًا لصفحة خارجية",
              "جدولًا من صف واحد"
            ], 0, "<hr> = Horizontal Rule، خط أفقي قديم يفضل استبداله بتنسيق CSS."),
            q("الكتابة العشرية (Decimal) للرمز & هي…", ["&amp;#38;", "&amp;#x26;", "&amp;#amp;", "&amp;#038;"], 0, "38 هو رقم & بالعشري، أما &amp;#x26; فهي الكتابة السداسية عشرية.")
          ]),

        l("html-u1l5", "القوائم والمتداخلة", "📋", 6,
          "ul وol وli: إزاي تبني قوائم نقطية ومرقمة، وإزاي تعمل قوائم جوه قوائم لتمثيل الهيكل الهرمي.",
          [
            p(`<p><b>القوائم (Lists)</b> من أهم عناصر HTML لأنها بتحوّل مجموعات المعلومات لهيكل منظّم وسهل القراءة. فيه نوعان أساسيان:</p>`),
            f([
              { b: "قائمة غير مرتبة <ul>", s: "Unordered List — كل عنصر بيظهر جنبه رمز نقطي (Bullet)، وغالبًا بيكون قرصًا صلبًا (Disc)." },
              { b: "عنصر القائمة <li>", s: "List Item — كل بند جوه قائمة بيتكتب جوه <li>، والمتصفح بيعرضه في سطر جديد مع رمز النقطة." },
              { b: "قائمة مرتبة <ol>", s: "Ordered List — كل عنصر بيظهر جنبه رقم متسلسل (1، 2، 3…) تلقائيًا." },
              { b: "قوائم متداخلة (Nested Lists)", s: "قائمة جوه قائمة — لتمثيل العلاقات الهرمية (Hierarchical relationships) والمخططات متعددة المستويات (Multi-level outline)." }
            ]),
            p(`<p><b>إزاي بتشتغل القوائم المتداخلة؟</b> بتحط عنصر <code>&lt;ul&gt;</code> أو <code>&lt;ol&gt;</code> جديد جوه عنصر <code>&lt;li&gt;</code> من القائمة الأم. المتصفح بيزق القائمة الفرعية لليمين (أو الشمال حسب الاتجاه) وبيغيّر شكل النقطة تلقائيًا للمستوى الفرعي، والقوائم المرتبة بتُرقّم عناصرها من جديد.</p>`),
            code("list.html — قوائم غير مرتبة ومرتبة متداخلة", `<!DOCTYPE html>
<!-- Fig. 2.11: list.html -->
<html>
<head>
  <meta charset = "utf-8">
  <title>Lists</title>
</head>
<body>
  <h1>The Best Features of the Internet</h1>
  <ul>
    <li>You can meet new people from countries around the world.</li>
    <li>You have access to new media as it becomes public:
      <ul>
        <li>New games</li>
        <li>New applications
          <ol>
            <li>For business</li>
            <li>For pleasure</li>
          </ol>
        </li>
        <li>Around the clock news</li>
        <li>Search engines</li>
        <li>Shopping</li>
        <li>Programming
          <ol>
            <li>XML</li>
            <li>Java</li>
            <li>HTML5</li>
            <li>JavaScript</li>
            <li>New languages</li>
          </ol>
        </li>
      </ul>
    </li>
    <li>Links</li>
    <li>Keeping in touch with old friends</li>
    <li>It's the technology of the future!</li>
  </ul>
</body>
</html>`, "html"),
            p(`<p>لاحظ إن كل عنصر <code>&lt;ol&gt;</code> متداخل بيبدأ ترقيمه من <b>1</b> تلقائيًا، وإن القائمة الفرعية <code>&lt;ul&gt;</code> بتاخد شكل نقطة مختلف عن القائمة الأم عشان تفرّق بين المستويات. ولو حبيت تحط روابط جوه القوائم، حط <code>&lt;a&gt;</code> جوه <code>&lt;li&gt;</code> عادي جدًا.</p>`),
            c("tip", "إزاي تختار ul ولا ol؟",
              `<p>اسأل نفسك: هل ترتيب العناصر مهم؟ لو الترتيب مهم (خطوات، ترتيب تنافسي، تسلسل زمني) استخدم <code>&lt;ol&gt;</code>. لو العناصر مجرد مجموعة متساوية (مميزات، أصناف، روابط) استخدم <code>&lt;ul&gt;</code>.</p>`),
            q("أي عنصر يُستخدم لإنشاء قائمة غير مرتبة؟", ["<ul>", "<ol>", "<li>", "<list>"], 0, "<ul> = Unordered List قائمة نقطية."),
            q("أي عنصر يُستخدم لإنشاء قائمة مرتبة بترقيم تلقائي؟", ["<ol>", "<ul>", "<li>", "<dl>"], 0, "<ol> = Ordered List، والمتصفح بيرقّم العناصر تلقائيًا."),
            q("عنصر البند الواحد داخل القائمة هو…", ["<li>", "<p>", "<item>", "<tr>"], 0, "<li> = List Item."),
            q("لو حطيت <ul> جوه <li> فده اسمه…", [
              "قائمة متداخلة (Nested List)",
              "قائمة مرتبة",
              "جدول بسيط",
              "فقرة نصية"
            ], 0, "القوائم المتداخلة بتُستخدم لتمثيل العلاقات الهرمية والمخططات متعددة المستويات."),
            q("القوائم المتداخلة تُستخدم أساسًا لتمثيل…", [
              "العلاقات الهرمية والمخططات متعددة المستويات",
              "الصور الخلفية",
              "أكواد JavaScript",
              "بيانات قاعدة البيانات مباشرة"
            ], 0, "المتداخل بين القوائم بيمثّل الهرمية (Hierarchical relationships)."),
            q("في المثال، ترقيم عناصر <ol> المتداخلة بيبدأ من…", ["1 من جديد", "رقم القائمة الأم المستمر", "0", "حسب عدد عناصر <ul>"], 0, "كل قائمة مرتبة بترقّم عناصرها من 1 تلقائيًا.")
          ]),

        l("html-u1l6", "التحقق من صحة المستند — W3C Validator", "✅", 6,
          "إزاي تتأكد إن كود HTML5 بتاعك مكتوب صح؟ تعرّف على أداة W3C Markup Validation Service: ترفع الملف أو تدخل الرابط، وتشوف الأخطاء والتحذيرات وشجرة العناصر.",
          [
            p(`<p>المتصفحات متسامحة مع أخطاء HTML — الصفحة ممكن تظهر رغم إن الكود فيه غلط. عشان كده لازم أداة بتفحص الكود وفق <b>معايير W3C</b>. أشهر أداة هي <b>W3C Markup Validation Service</b> على العنوان <code>validator.w3.org</code>.</p>`),
            f([
              { b: "التحقق برفع ملف (Upload)", s: "تختار ملف HTML من جهازك وتضغط Check / Validate — مناسبة للملفات المحلية." },
              { b: "التحقق برابط (Validate by URI)", s: "تدخل عنوان صفحة منشورة على الإنترنت والأداة تجيبها وتفحصها." },
              { b: "التحقق بالكود المباشر (Direct Input)", s: "تلصق كود HTML في الصندوق مباشرة." },
              { b: "اكتشاف الترميز تلقائيًا (Auto-detect)", s: "الأداة تحاول معرفة الترميز (charset) من الملف أو الـ HTTP headers، وتقدر تحدده يدويًا." }
            ]),
            p(`<p><b>بتقرأ تقرير الأداة إزاي؟</b> التقرير بيعرض:</p>`),
            li([
              "<b>الأخطاء (Errors):</b> مخالفات حقيقية للمعيار — مثل وسم غير مقفول، عنصر مش مسموح جوه عنصر تاني، أو سمة غير صالحة. غالبًا بيعرض رقم السطر ووصف المشكلة.",
              "<b>التحذيرات (Warnings):</b> مش أخطاء قاتلة، لكن الأفضل تتصلح — زي عنصر قديم (Legacy) أو سمة مش مستحسنة.",
              "<b>المصدر (Source) وشجرة التحليل (Parse Tree):</b> بيعرض الكود مع تمييز مكان الخطأ، وكمان الشجرة الهرمية اللي المتصفح/المحلل فهمها للعناصر — مفيدة جدًا لكشف الوسوم المتداخلة غلط.",
              "<b>المخرجات المفصّلة (Verbose Output):</b> خيار بيوسّع التقرير ويعرض كل التفاصيل والرسائل بدل الملخص المختصر."
            ]),
            c("tip", "ليه الـ Validation مهم؟",
              `<p>التحقق بيضمن إن الصفحة <b>متوافقة مع المعايير (Standards-compliant)</b>، فبتتعرض بشكل متوقع على المتصفحات والأجهزة المختلفة، وبتكون أسهل في الصيانة ومحركات البحث. الكود الصح غالبًا بيشتغل أسرع وأكثر قابلية للوصول.</p>`),
            st([
              { title: "اكتب الصفحة", text: "استخدم DOCTYPE وترميز UTF-8 ووسوم مقفولة صح." },
              { title: "افتح validator.w3.org", text: "اختار Validate by File Upload أو Direct Input." },
              { title: "اضغط Check", text: "راجع الأخطاء والتحذيرات واستخدم Source / Parse Tree لتحديد مكانها." },
              { title: "صلّح وأعد الفحص", text: "كرّر لحد ما التقرير يطلع من غير أخطاء (0 errors)." }
            ]),
            q("إيه الأداة الرسمية الأشهر للتحقق من صحة كود HTML؟", [
              "W3C Markup Validation Service على validator.w3.org",
              "محرر Notepad",
              "لوحة أدوات المتصفح فقط",
              "برنامج EmailJS"
            ], 0, "W3C Validator هو أداة W3C لفحص مستندات HTML."),
            q("عايز تتحقق من ملف HTML5 محفوظ على جهازك. تستخدم…", [
              "Validate by File Upload",
              "Validate by URI فقط",
              "EmailJS",
              "PHPMyAdmin"
            ], 0, "رفع الملف (File Upload) مناسب للملفات المحلية، وURI للصفحات المنشورة."),
            q("خيار Auto-detect في الـ Validator بيعمل إيه؟", [
              "يحاول اكتشاف ترميز المستند (encoding) تلقائيًا",
              "يترجم الصفحة للعربية",
              "يشغّل JavaScript",
              "يلغي فحص الأخطاء"
            ], 0, "Auto-detect بيحدد الترميز من الملف/الـ headers، وممكن تحدده يدويًا."),
            q("شجرة التحليل (Parse Tree) في تقرير الـ Validator بتساعدك على…", [
              "رؤية التداخل الهرمي للعناصر والكشف عن الوسوم غير المقفولة أو المتداخلة غلط",
              "رؤية ألوان الصفحة النهائية",
              "قياس سرعة الإنترنت",
              "توليد قاعدة بيانات"
            ], 0, "Parse Tree بتعرض العناصر كشجرة أبوة/بنوة حسب ما المحلل فهمها."),
            q("الفرق بين الأخطاء (Errors) والتحذيرات (Warnings) في تقرير الـ Validator:", [
              "الأخطاء مخالفات للمعيار لازم تتصلح، والتحذيرات تنبيهات أقل خطورة يُفضل مراجعتها",
              "الأخطاء أقل خطورة من التحذيرات",
              "الاتنين نفس المعنى بالظبط",
              "التحذيرات لازم تتصلح أولًا والأخطاء تتجاهلها"
            ], 0, "Errors = مخالفات صريحة للمعيار، Warnings = ملاحظات وتحذيرات أقل خطورة."),
            q("عايز تشوف كل تفاصيل ورسائل التحقق بدل الملخص المختصر. تختار…", [
              "Verbose Output",
              "View Source بس",
              "File Upload",
              "Auto-detect"
            ], 0, "Verbose Output بيعرض تفاصيل موسّعة لكل الرسائل."),
            q("ليه بنستخدم W3C Validator قبل نشر الصفحة؟", [
              "للتأكد إن المستند متوافق مع المعايير ومتوقع عرضه صح على المتصفحات المختلفة",
              "لزيادة سرعة النت",
              "لتحويل HTML لـ PHP",
              "لحذف كل التحذيرات فقط"
            ], 0, "الالتزام بالمعايير = توافق أعلى، صيانة أسهل، وجودة أفضل.")
          ])
      ]
    },
    /* ================= UNIT 2 — الروابط المتقدمة وmeta والجداول ================= */
    {
      id: "html-u2",
      title: "الروابط المتقدمة وmeta والجداول",
      subtitle: "mailto والروابط الداخلية وعناصر meta، وبعدها الجداول البسيطة والمعقدة بـ rowspan وcolspan.",
      icon: "🔗",
      color: "#0ea5e9",
      lessons: [
        l("html-u2l1", "روابط البريد الإلكتروني — mailto", "📧", 5,
          "إزاي تحوّل نص لرابط يفتح برنامج البريد الإلكتروني ويملأ عنوان المرسل إليه تلقائيًا باستخدام mailto:؟",
          [
            p(`<p>عنصر <code>&lt;a&gt;</code> مش بس للربط بصفحات الويب — تقدر تستخدمه عشان تربط بعنوان بريد إلكتروني. لما المستخدم يضغط على الرابط، المتصفح بيشغّل <b>برنامج البريد الإلكتروني الافتراضي (Default e-mail program)</b> على جهازه — زي Outlook أو Apple Mail أو Thunderbird — ويفتح رسالة جديدة <b>معبّأ فيها عنوان المرسل إليه تلقائيًا</b> وجاهزة المستخدم يكتب فيها ويرسلها.</p>`),
            p(`<p><b>الصيغة:</b> بنكتب في سمة <code>href</code> القيمة <code>mailto:</code> متبوعة بعنوان البريد مباشرة، من غير أي مسافات:</p>`),
            code("contact.html — رابط بريد إلكتروني", `<!DOCTYPE html>
<html>
<head>
  <meta charset = "utf-8">
  <title>Contact Page</title>
</head>
<body>
  <p>
    To write to <a href = "mailto:deitel@deitel.com">
    Deitel &amp; Associates, Inc.</a>, click the link and your
    default email client will open an email message and
    address it to us.
  </p>
</body>
</html>`, "html"),
            p(`<p>لاحظ إن <b>النص الظاهر</b> للرابط (<code>Deitel &amp; Associates, Inc.</code>) هو اللي بيتحول لرابط متسطّر، لكن <b>العنوان الفعلي</b> اللي الرسالة هتتبعت ليه هو الموجود بعد <code>mailto:</code>. المتصفح نفسه مش بيبعت الإيميل — هو بس بيفتح برنامج البريد عند المستخدم.</p>`),
            f([
              { b: "mailto:user@example.com", s: "رابط أساسي لمراسلة عنوان واحد." },
              { b: "mailto:a@x.com,b@y.com", s: "أكثر من مستلم — تُفصل العناوين بفاصلة (comma)." },
              { b: "mailto:a@x.com?cc=b@y.com", s: "نسخة كربونية CC باستخدام ?cc=." },
              { b: "mailto:a@x.com?subject=استفسار&body=مرحبًا", s: "تعبئة الموضوع ونص الرسالة مسبقًا عبر query string (مع ترميز المسافات/العربي لو محتاج)." }
            ]),
            c("warn", "ملحوظة مهمة",
              `<p>لو المستخدم مش مضبوط عنده برنامج بريد افتراضي، أو مشغل الموقع جوّه متصفح/جهاز ما بيسمحش بفتح تطبيقات خارجية، ممكن الرابط ما يفتحش عنده حاجة. عشان كده الأفضل دايمًا تعرض العنوان نفسه كنص واضح جنب الرابط، أو تستخدم فورم تواصل على السيرفر.</p>`),
            p(`<p><b>علاقته بالتنسيق:</b> النص جوه الرابط بيتعرض بلون الرابط وتسطيره الافتراضي. في المثال في المحاضرة ظهر <code>&lt;em&gt;</code> جوه الرابط للتأكيد (غالبًا مائل) — وتقدر تستخدم <code>&lt;strong&gt;</code> كمان، بس متحوّلش نص طويل أو جملة كاملة لرابط عشان تبقى التجربة واضحة.</p>`),
            q("لإنشاء رابط يفتح برنامج البريد الإلكتروني الافتراضي نستخدم في href القيمة…", [
              "mailto: ثم عنوان البريد",
              "email: ثم عنوان البريد",
              "smtp:// ثم العنوان",
              "http://mailto"
            ], 0, "الصيغة mailto:user@example.com."),
            q("لما المستخدم يضغط على رابط mailto، المتصفح…", [
              "يشغّل برنامج البريد الافتراضي ويفتح رسالة جديدة معنونّة للمرسل إليه",
              "يرسل الإيميل فورًا من غير برنامج بريد",
              "يفتح صفحة تسجيل دخول للبريد",
              "يحفظ العنوان في قاعدة البيانات"
            ], 0, "المتصفح بيفتح برنامج البريد الافتراضي برسالة جاهزة عنوانها مملوء تلقائيًا، لكن الإرسال بيتم من البرنامج."),
            q("في المثال، إيه الجزء اللي بيتحول لرابط قابل للنقر؟", [
              "النص الظاهر جوه عنصر <a>",
              "عنوان البريد الموجود بعد mailto فقط",
              "ملف HTML كله",
              "عنصر <meta>"
            ], 0, "النص الظاهر بين <a>...</a> هو اللي يظهر كرابط، وhref بيحدد وجهته."),
            q("لو عايز تبعت الرسالة لمالك عنوانين بريد مع بعض، الصيغة الصح…", [
              "mailto:a@example.com,b@example.com",
              "mailto:a@example.com;b@example.com فقط بدون mailto",
              "mailto://a@example.com+b@example.com",
              "mailto:a@example.com?to=b@example.com"
            ], 0, "أكثر من مستلم يُفصلوا بفاصلة بعد mailto:."),
            q("عايز تعبّي موضوع الرسالة مسبقًا في رابط mailto. تستخدم…", [
              "?subject=نص الموضوع بعد العنوان",
              "&title=الموضوع",
              "#subject",
              "/subject"
            ], 0, "subject من بارامترات query string في mailto: مثل mailto:a@x.com?subject=Hello."),
            q("ليه بنكتب عنوان البريد ظاهر كنص جنب رابط mailto؟", [
              "لأن الرابط ممكن ما يفتحش لو مفيش برنامج بريد افتراضي أو التطبيق مش بيسمح",
              "لأن mailto مش مدعوم في HTML5",
              "لأن المتصفح يرسل الإيميل مرتين",
              "لأن العنوان مش مسموح بيه في href"
            ], 0, "عرض العنوان كنص يضمن إن المستخدم عنده وسيلة يدوية حتى لو mailto مشتغلش."),
            q("أي عنصر تنسيق نصي معناه التشديد/الميل (Emphasis)؟", [
              "<em>",
              "<strong>",
              "<del>",
              "<hr>"
            ], 0, "<em> = Emphasis وبيتعرض عادةً مائل، و<strong> للأهمية العالية وبيكون عريض.")
          ]),

        l("html-u2l2", "الروابط الداخلية — id وhref=\"#id\"", "🎯", 6,
          "إزاي تعمل ارتباط جوه نفس الصفحة ينقلك مباشرة لقسم معين؟ سرّ الرابط الداخلي هو سمة id + علامة #.",
          [
            p(`<p><b>الرابط الداخلي (Internal Link)</b> هو رابط ينقل المستخدم إلى <b>قسم في نفس المستند</b> (Same document) من غير ما يحمّل صفحة جديدة. تخيل صفحة طويلة فيها فهرس في الأول وعايز المستخدم ينط مباشرة لقسم «المميزات» أو «الأسئلة الشائعة».</p>`),
            p(`<p><b>إزاي بنعمله؟ خطوتين:</b></p>`),
            st([
              { title: "حدد مكان الوصول بـ id", text: "حط سمة id على العنصر اللي عايز تقفز إليه، مثل: <h1 id=\"features\">. سمة id المفروض تكون فريدة في المستند." },
              { title: "اربط بـ #id", text: "في رابط <a> اكتب href=\"#features\" — علامة الشباك # متبوعة بقيمة المعرف." }
            ]),
            code("internal.html — روابط داخلية بين قسمين", `<!DOCTYPE html>
<html>
<head>
  <meta charset = "utf-8">
  <title>Internal Links</title>
</head>
<body>
  <h1 id = "features">The Best Features of the Internet</h1>
  <p><a href = "#bugs">Go to <em>Favorite Bugs</em></a></p>
  <ul>
    <li>You can meet people from countries around the world.</li>
    <li>Search engines</li>
    <li>Shopping</li>
  </ul>

  <h1 id = "bugs">My 3 Favorite Bugs</h1>
  <p>
    <a href = "#features">Go to <em>Favorite Features</em></a>
  </p>
</body>
</html>`, "html"),
            p(`<p><b>إيه اللي بيحصل لما المستخدم يضغط؟</b> لو وقف في أول الصفحة وضغط رابط <code>href="#bugs"</code>، المتصفح بينقل عرض الصفحة <b>تلقائيًا</b> للعنصر اللي عليه <code>id="bugs"</code> (عنوان «My 3 Favorite Bugs») من غير إعادة تحميل. ومن هناك، رابط <code>href="#features"</code> بيرجّعه فوق عند عنوان «The Best Features of the Internet».</p>`),
            p(`<p>لاحظ إن قيمة <code>href</code> لازم تبدأ بـ <code>#</code>، وإن الـ <code>id</code> في العنوانين مختلفين (<code>features</code> و<code>bugs</code>) عشان كل رابط يعرف وجهته. لو الرابط <code>href="#top"</code> مش موجود فيه id بالاسم ده، بعض المتصفحات بتعتبر <code>#top</code> بيرجع لأول الصفحة — لكن الأفضل تحط <code>id="top"</code> صريح.</p>`),
            c("tip", "ليه نستخدم الروابط الداخلية؟",
              `<p>لتحسين التنقل في الصفحات الطويلة (فهرس محتويات، أقسام، أسئلة شائعة)، وتقليل الحاجة للتمرير الكتير، ومساعدة المستخدمين اللي بيستخدموا لوحة المفاتيح أو قارئات الشاشة للوصول السريع للأقسام. كمان بتشتغل مع الـ URL — تقدر تبعتي حد على <code>page.html#bugs</code> يفتح على القسم ده مباشرة.</p>`),
            f([
              { b: "href=\"#section\"", s: "رابط داخلي يروح للعنصر اللي عليه id=\"section\"." },
              { b: "id=\"section\"", s: "المعرّف الفريد للعنصر المستهدف (ممكن يكون على h1/h2/p/section/div…)." },
              { b: "href=\"#\"", s: "بيرجع لأول الصفحة (مش الأفضل) — استخدم #top مع id واضح." },
              { b: "href=\"page.html#section\"", s: "رابط لصفحة تانية ويفتح عند القسم المحدد فيها." }
            ]),
            q("الرابط الداخلي في HTML معناه…", [
              "رابط ينقل المستخدم لقسم في نفس المستند",
              "رابط لموقع خارجي",
              "رابط يفتح برنامج البريد",
              "رابط تحميل ملف"
            ], 0, "Internal link = تنقل داخل نفس المستند (Same document)."),
            q("عايز تنقل المستخدم لعنوان <h1 id=\"bugs\">. الرابط الصح…", [
              "<a href=\"#bugs\">اذهب للأخطاء</a>",
              "<a href=\"bugs\">اذهب للأخطاء</a>",
              "<a href=\"id=bugs\">اذهب للأخطاء</a>",
              "<a id=\"bugs\">اذهب للأخطاء</a>"
            ], 0, "الرابط الداخلي بيستخدم # متبوعة بقيمة id."),
            q("سمة id على العنصر المستهدف وظيفتها…", [
              "تعرّف العنصر بمعرّف يمكن الإشارة إليه في الرابط الداخلي",
              "تحدد لون الخلفية",
              "تحدد عنوان الصفحة",
              "تفتح برنامج البريد"
            ], 0, "id = معرف فريد للعنصر، وhref=\"#id\" بيشاور عليه."),
            q("في المثال، لما تضغط رابط href=\"#features\" من قسم bugs، المتصفح…", [
              "ينتقل تلقائيًا للعنوان اللي عليه id=\"features\"",
              "يفتح صفحة جديدة اسمها features.html",
              "يرسل إيميل",
              "يعيد تحميل الصفحة من السيرفر"
            ], 0, "المتصفح يقفز للعنصر المطابق للـ id من غير ما يطلب صفحة جديدة."),
            q("أي واحد من دول يعتبر رابط داخلي صحيح لقسم في صفحة تانية؟", [
              "href=\"page.html#section\"",
              "href=\"#page.html\"",
              "href=\"section.html\"",
              "href=\"mailto:page.html#section\""
            ], 0, "الملف أولًا ثم # والمعرف: page.html#section."),
            q("لو حطيت قيمتين id متطابقتين على عنصرين مختلفين في نفس الصفحة…", [
              "ده غلط لأن id لازم يكون فريد، والرابط الداخلي ممكن يروح لأول عنصر مطابق",
              "ده مطلوب عشان الرابط يشتغل",
              "المتصفح يلغي الصفحة",
              "مفيش أي مشكلة نهائيًا"
            ], 0, "id يجب أن يكون فريدًا في المستند عشان الروابط الداخلية والـ CSS/JS تشتغل صح."),
            q("أفضل طريقة تعمل بيها فهرس محتويات لصفحة طويلة؟", [
              "قائمة روابط داخلية href=\"#id\" لكل قسم مع id على العنوان",
              "استخدام mailto لكل قسم",
              "زر Reset لكل قسم",
              "جداول من غير عناوين"
            ], 0, "فهرس بروابط داخلية = تنقل سريع ومباشر لأقسام الصفحة.")
          ]),

        l("html-u2l3", "عناصر <meta> ومحركات البحث", "🔎", 6,
          "عناصر مش بتظهر للمستخدم لكن محركات البحث بتقراها: keywords وdescription وإزاي بتساعد في فهرسة الصفحة وأرشفتها.",
          [
            p(`<p><b>عناصر &lt;meta&gt;</b> هي عناصر بتوضع جوه <code>&lt;head&gt;</code> وبتقدّم <b>معلومات عن المستند (metadata)</b> — مش المحتوى المرئي. محركات البحث (Search Engines) بتستخدم عناصر <code>&lt;meta&gt;</code> في <b>فهرسة وتصنيف صفحات الويب (cataloging / indexing)</b> حسب محتواها.</p>`),
            p(`<p>عنصر <code>&lt;meta&gt;</code> عنصر <b>فارغ (Void element)</b> — مالوش وسم نهاية. بنحدد نوع المعلومة بسمة <code>name</code>، والمحتوى الفعلي بسمة <code>content</code>:</p>`),
            code("meta.html — keywords وdescription", `<!DOCTYPE html>
<html>
<head>
  <meta charset = "utf-8">
  <title>Welcome</title>
  <!-- meta tags provide search engines with information used to catalog a site -->
  <meta name = "keywords" content = "web page, design,
    HTML5, tutorial, personal, help, index, form,
    contact, feedback, list, links, deitel">
  <meta name = "description" content = "This website will
    help you learn the basics of HTML5 and web page design
    through the use of interactive examples and instruction.">
</head>
<body>
  <h1>Welcome to Our Website!</h1>
  <p>We have designed this site to teach about HTML5.</p>
</body>
</html>`, "html"),
            tb(["السمة / العنصر", "الوظيفة", "مثال"], [
              ["name=\"keywords\"", "قائمة كلمات مفتاحية تصف الصفحة، مفصولة بفواصل. محركات البحث بتقارنها بالكلمات اللي المستخدم بيكتبها.", "web page, HTML5, tutorial, form"],
              ["name=\"description\"", "وصف قصير للصفحة (غالبًا 3–4 أسطر / جملة أو جملتين). محركات البحث بتعرضه ضمن نتيجة البحث عشان تساعد المستخدم يعرف موضوع الموقع.", "This website will help you learn the basics of HTML5..."],
              ["name=\"viewport\"", "بيتحكم في عرض الصفحة على الموبايل.", "width=device-width, initial-scale=1"],
              ["charset=\"utf-8\"", "ترميز المستند (مش name/content) — بيضمن عرض الحروف العربية صح.", "—"]
            ], "عناصر meta غير مرئية للمستخدم (Not visible to users) — مكانها <head>."),
            p(`<p><b>ليه <code>&lt;meta&gt;</code> مهمة رغم إنها مش ظاهرة؟</b> لأن:</p>`),
            li([
              "<b>Keywords</b> بتساعد محركات البحث تفهم الموضوعات اللي الصفحة بتغطيها.",
              "<b>Description</b> بتظهر غالبًا كملخص تحت عنوان الصفحة في نتيجة البحث (Search result snippet)، وبتأثر على قرار المستخدم إنه يفتح الرابط ولا لأ.",
              "ترتيب الصفحة في النتائج بيعتمد على عوامل كتير — المحتوى الجيد والعنوان والوصف والكلمات المفتاحية كلها بتساهم، مش عنصر واحد بس."
            ]),
            c("warn", "ملحوظة عن keywords",
              `<p>في الماضي كانت محركات البحث بتعتمد على <code>keywords</code> بشكل كبير، لكن دلوقتي تكرار كلمات غير موجودة في المحتوى ممكن يضر الصفحة. اكتب كلمات صادقة بتوصف المحتوى فعلًا، ومتكررهاش بشكل مبالغ فيه. الأهم من <code>keywords</code> هو محتوى الصفحة نفسه و<code>&lt;title&gt;</code> و<code>description</code>.</p>`),
            q("عناصر <meta> مكانها الطبيعي جوه…", ["<head>", "<body>", "<table>", "<footer>"], 0, "meta في <head> لأنها معلومات عن المستند مش محتوى مرئي."),
            q("مين اللي بيستخدم عناصر meta في فهرسة وتصنيف صفحات الويب؟", [
              "محركات البحث (Search Engines)",
              "برنامج البريد الإلكتروني",
              "طابعة المستخدم",
              "ملف CSS الخارجي"
            ], 0, "محركات البحث بتقرأ meta لتصنيف الصفحات."),
            q("أي سمة في <meta> بتحدد نوع المعلومة (keywords / description)؟", ["name", "content", "href", "charset"], 0, "name = نوع الميتا، content = قيمتها."),
            q("السمة اللي بتحتوي على القيمة الفعلية لعنصر meta هي…", ["content", "name", "type", "class"], 0, "content = المحتوى الفعلي للمعلومة."),
            q("ميتا keywords المفروض تحتوي على…", [
              "قائمة كلمات مفتاحية تصف محتوى الصفحة مفصولة بفواصل",
              "كلمة سر الموقع",
              "أكواد JavaScript",
              "روابط الصور فقط"
            ], 0, "keywords = قائمة كلمات مفتاحية وصفية للصفحة."),
            q("ميتا description الهدف منها…", [
              "توفير وصف قصير للصفحة تستخدمه محركات البحث في ملخص نتيجة البحث",
              "تحديد لون الخلفية",
              "فتح برنامج البريد",
              "إنشاء جدول في الصفحة"
            ], 0, "description = ملخص قصير للصفحة يظهر غالبًا تحت رابط النتيجة."),
            q("أي مما يلي يعتبر عنصر <meta> صحيح؟", [
              "<meta name=\"description\" content=\"موقع لتعلم HTML5\">",
              "<meta name=\"description\">موقع لتعلم HTML5</meta>",
              "<meta href=\"description\">",
              "<description content=\"meta\">"
            ], 0, "meta عنصر فارغ: name + content جوه وسم البداية فقط بدون وسم نهاية.")
          ]),

        l("html-u2l4", "الجداول البسيطة — table وcaption وthead", "🧾", 7,
          "إزاي تعرض بيانات في صفوف وأعمدة؟ تعرّف على table وtr وth وtd وأقسام الجدول الثلاثة وليه caption وsummary مهمين.",
          [
            p(`<p><b>الجداول (Tables)</b> بتُستخدم لعرض البيانات بشكل منظّم في <b>صفوف (Rows)</b> و<b>أعمدة (Columns)</b>. الجدول المناسب هو اللي بياناته فيها علاقة صف/عمود واضحة — متستخدمهوش لتخطيط الصفحة، ده دور CSS.</p>`),
            p(`<p>عنصر <code>&lt;table&gt;</code> هو اللي بيعرّف الجدول. جواه بنستخدم:</p>`),
            tb(["العنصر / السمة", "الوظيفة"], [
              ["<table>", "بداية الجدول ونهايته. سمة border=\"1\" كانت بتضيف إطار (قديمة — الأفضل CSS)."],
              ["<caption>", "عنوان الجدول (Table's title) — بيظهر فوق الجدول وبيوضح موضوعه."],
              ["<thead>", "رأس الجدول: بيحتوي على عناوين الأعمدة (Column headers) و< tr >."],
              ["<tbody>", "جسم الجدول: بيحتوي على البيانات الأساسية للجدول (Primary data)."],
              ["<tfoot>", "تذييل الجدول: نتائج حسابية (Calculation results) أو حواشي سفلية (Footnotes)."],
              ["<tr>", "صف واحد في الجدول (Table Row)."],
              ["<th>", "خلية عنوان (Header cell) — نص عريض في المنتصف."],
              ["<td>", "خلية بيانات (Table Data)."]
            ], "ترتيب الأقسام في الكود: thead ثم tfoot ثم tbody — لكن المتصفح يعرض tfoot في أسفل الجدول."),
            p(`<p><b>مثال جدول بسيط:</b> جدول فواكه وأسعارها. لاحظ إن <code>&lt;tfoot&gt;</code> مكتوب في الكود <b>قبل</b> <code>&lt;tbody&gt;</code> لكنه بيظهر في <b>أسفل</b> الجدول:</p>`),
            code("table1.html — جدول بسيط", `<!DOCTYPE html>
<html>
<head>
  <meta charset = "utf-8">
  <title>A simple HTML5 table</title>
</head>
<body>
  <table border = "1">
    <caption><strong>Table of Fruits (1st column) and
    Their Prices (2nd column)</strong></caption>

    <thead>
      <tr>
        <th>Fruit</th>
        <th>Price</th>
      </tr>
    </thead>

    <tfoot>
      <tr>
        <th>Total</th>
        <th>$3.75</th>
      </tr>
    </tfoot>

    <tbody>
      <tr><td>Apple</td><td>$0.25</td></tr>
      <tr><td>Orange</td><td>$0.50</td></tr>
      <tr><td>Banana</td><td>$1.00</td></tr>
      <tr><td>Pineapple</td><td>$2.00</td></tr>
    </tbody>
  </table>
</body>
</html>`, "html"),
            p(`<p><b>سمة summary وسمة caption — سهولة الوصول (Accessibility):</b> الفصل الأصلي بيذكر إن سمة <code>summary</code> على <code>&lt;table&gt;</code> بتلخّص محتوى الجدول وتُستخدم بواسطة <b>أجهزة النطق (Speech devices)</b> لمساعدة المستخدمين ذوي الإعاقات البصرية على فهم الجدول. و<code>&lt;caption&gt;</code> بتحدد عنوان الجدول. <b>ملاحظة حديثة:</b> سمة <code>summary</code> اتشالت من HTML5 القياسي (غير مستحسنة)، وبديلها الأفضل <code>&lt;caption&gt;</code> + وصف واضح، ويمكن ربط الخلايا بالعناوين بسمة <code>scope</code>.</p>`),
            c("tip", "متى أستخدم th ومتى أستخدم td؟",
              `<p>لو الخلية دي <b>عنوان</b> لعمود أو صف (زي «الفاكهة» أو «السعر» أو «الإجمالي») استخدم <code>&lt;th&gt;</code>. لو الخلية دي <b>بيانات</b> (زي Apple أو $0.25) استخدم <code>&lt;td&gt;</code>. المتصفح بيعرض <code>&lt;th&gt;</code> عريض وفي المنتصف تلقائيًا.</p>`),
            q("العنصر اللي بيعرّف جدول في HTML5 هو…", ["<table>", "<grid>", "<tab>", "<rows>"], 0, "<table> هو جذر الجدول."),
            q("عنوان الجدول (Table's title) بيتحدد بعنصر…", ["<caption>", "<title>", "<thead>", "<summary>"], 0, "<caption> بيعرض عنوان الجدول فوقه."),
            q("رأس الجدول اللي فيه عناوين الأعمدة يكون جوه…", ["<thead>", "<tbody>", "<tfoot>", "<caption>"], 0, "<thead> = Table Head."),
            q("البيانات الأساسية للجدول تكون جوه…", ["<tbody>", "<thead>", "<tfoot>", "<caption>"], 0, "<tbody> = Table Body."),
            q("النتائج الحسابية والحواشي السفلية للجدول مكانها المناسب…", ["<tfoot>", "<thead>", "<caption>", "<tr>"], 0, "<tfoot> = Table Foot للنتائج والحواشي."),
            q("لو كتبنا <tfoot> قبل <tbody> في الكود، المتصفح بيعرضه…", [
              "في أسفل الجدول",
              "في أعلى الجدول قبل thead",
              "جوه caption",
              "مش بيعرضه خالص"
            ], 0, "المتصفح بيعرض tfoot في أسفل الجدول حتى لو اتكتب في الكود قبل tbody."),
            q("خلية عنوان (Header cell) بنكتبها بعنصر…", ["<th>", "<td>", "<tr>", "<head>"], 0, "<th> = Table Header cell، وبتظهر عادةً عريضة وفي المنتصف."),
            q("خلية البيانات العادية (Apple، $0.25) بنكتبها بعنصر…", ["<td>", "<th>", "<tr>", "<cell>"], 0, "<td> = Table Data cell."),
            q("عنصر <tr> بيعرّف…", ["صف واحد في الجدول", "عمود واحد", "عنوان الجدول", "إطار الجدول"], 0, "<tr> = Table Row."),
            q("سمة summary القديمة على <table> كانت بتفيد في…", [
              "مساعدة أجهزة النطق والمستخدمين ذوي الإعاقات البصرية على فهم محتوى الجدول",
              "تحديد لون الجدول",
              "ترتيب الصفوف أبجديًا",
              "إضافة زر Submit"
            ], 0, "summary كانت ملخص للجدول لسهولة الوصول، لكنها اتشالت من المعيار الحديث واستُبدلت بـ caption وscope.")
          ]),

        l("html-u2l5", "الجداول المعقدة — rowspan وcolspan", "🧩", 7,
          "دمج الخلايا رأسيًا وأفقيًا، وإزاي تبني جدول متعدد المستويات زي مثال مقارنة الجمال (Camelid comparison)، ودور br القديم.",
          [
            p(`<p>الجداول الحقيقية مش دايمًا شبكة منتظمة — أحيانًا خلية واحدة بتاخد مكان <b>أكتر من صف</b> أو <b>أكتر من عمود</b>. HTML5 بتوفر سمتَين لدمج الخلايا:</p>`),
            f([
              { b: "rowspan=\"n\"", s: "الخلية تشغل n صف (تدمج رأسيًا مع الخلايا اللي تحتها)." },
              { b: "colspan=\"n\"", s: "الخلية تشغل n عمود (تدمج أفقيًا مع الخلايا اللي جنبها)." },
              { b: "مكانها", s: "بتتحط على خلية بيانات <td> أو خلية عنوان <th>." },
              { b: "القاعدة", s: "لما خلية تاخد مكان خلايا تانية، متكتبش الخلايا التانية في الصفوف/الأعمدة اللي اتغطت." }
            ]),
            p(`<p><b>مثال: جدول «Camelid comparison»</b> — مقارنة بين الجمال (Camels) واللاما (Llamas):</p>`),
            code("table2.html — جدول معقد (rowspan وcolspan)", `<!DOCTYPE html>
<html>
<head>
  <meta charset = "utf-8">
  <title>Tables</title>
</head>
<body>
  <h1>Table Example: Spanning Rows and Columns</h1>
  <table border = "1">
    <caption>A more complex sample table</caption>
    <thead>
      <tr>
        <!-- merge two rows -->
        <th rowspan = "2">
          <img src = "camel.png" width = "205"
               height = "167" alt = "Picture of a camel">
        </th>
        <!-- merge four columns -->
        <th colspan = "4">
          <strong>Camelid comparison</strong><br>
          Approximate as of 10/2011
        </th>
      </tr>
      <tr>
        <th># of humps</th>
        <th>Indigenous region</th>
        <th>Spits?</th>
        <th>Produces wool?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Camels (bactrian)</th>
        <td>2</td>
        <td>Africa/Asia</td>
        <td>Yes</td>
        <td>Yes</td>
      </tr>
      <tr>
        <th>Llamas</th>
        <td>1</td>
        <td>Andes Mountains</td>
        <td>Yes</td>
        <td>Yes</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`, "html"),
            p(`<p><b>إزاي بنقرأ الجدول ده؟</b> أول خلية في الهيدر <code>&lt;th rowspan="2"&gt;</code> (صورة الجمل) شغلت <b>صفين</b> — صف العناوين الرئيسي وصف أسماء الأعمدة اللي تحته. تاني خلية <code>&lt;th colspan="4"&gt;</code> (Camelid comparison) شغلت <b>أربع أعمدة</b> — الأعمدة اللي هي: عدد السنام، المنطقة الأصلية، هل يبصق؟ هل ينتج صوف؟. بعد كده في الصف التاني من <code>&lt;thead&gt;</code> كتبنا أربع خلايا <code>&lt;th&gt;</code> عشان الأربع أعمدة اللي اتغطوا في الصف الأول.</p>`),
            p(`<p><b>عنصر <code>&lt;br&gt;</code>:</b> في المثال استخدمناه عشان نكسر السطر بين «Camelid comparison» و«Approximate as of 10/2011» جوه نفس الخلية. <code>&lt;br&gt;</code> عنصر <b>فارغ (Void)</b> مالوش وسم نهاية، وشبه <code>&lt;img&gt;</code> في إنه وسم واحد. زي <code>&lt;hr&gt;</code>، هو عنصر تنسيق قديم (Legacy) والسليم إنك تستخدم CSS للتحكم في كسر الأسطر.</p>`),
            c("warn", "أشهر غلطة في rowspan/colspan",
              `<p>لو استخدمت <code>rowspan="2"</code> في خلية، لازم <b>تشيل</b> الخلية المقابلة من الصف اللي بعدها، وإلا الجدول هيبقى فيه أعمدة زيادة وهيبوظ الشكل. عدّ الأعمدة في كل صف: مجموع <code>colspan</code> + الخلايا العادية لازم يساوي نفس عدد أعمدة الجدول.</p>`),
            q("السمة اللي بتدمج خلية مع الخلية اللي تحتيها (رأسيًا) هي…", ["rowspan", "colspan", "span", "merge"], 0, "rowspan = عدد الصفوف اللي الخلية تشغلها."),
            q("السمة اللي بتدمج خلية مع الخلية اللي جنبها (أفقيًا) هي…", ["colspan", "rowspan", "widthspan", "colmerge"], 0, "colspan = عدد الأعمدة اللي الخلية تشغلها."),
            q("في المثال، الخلية <th colspan=\"4\"> بتشغل…", ["أربع أعمدة", "أربع صفوف", "عمودين", "صف واحد بس"], 0, "colspan=\"4\" = دمج أربعة أعمدة."),
            q("في المثال، الخلية <th rowspan=\"2\"> بتشغل…", ["صفين", "عمودين", "أربع صفوف", "خلية واحدة فقط"], 0, "rowspan=\"2\" = دمج صفين."),
            q("سمة rowspan أو colspan تنفع تتحط على…", ["<td> أو <th>", "<tr> أو <table>", "<caption> فقط", "<br> فقط"], 0, "بتتحدد على خلية البيانات td أو خلية العنوان th."),
            q("عنصر <br> في HTML5…", [
              "عنصر فارغ (Void) بيكسر السطر ومالوش وسم نهاية",
              "لازم يتقفل بـ </br>",
              "بيعمل خط أفقي",
              "بيعرض صورة"
            ], 0, "br وسم فارغ قديم (Legacy formatting) لكسر السطر."),
            q("لو خلية في الصف الأول واخدة rowspan=\"2\"، في الصف التاني المفروض…", [
              "نكتب عدد الخلايا الناقص فقط من غير خلية مكان المدموجة",
              "نكرر نفس الخلية تاني",
              "نحط خلية فاضية إجباريًا في كل الحالات",
              "نلغي الصف كله"
            ], 0, "الخلية المدموجة غطت مكانها في الصف التاني، فمفيش خلية جديدة مكانها."),
            q("ليه بنستخدم CSS بدل <br> وborder=\"1\" في التنسيق الحديث؟", [
              "لأن HTML للهيكل والمعنى، وCSS للشكل والتنسيق — والعناصر/السمات القديمة زي br وborder غير مستحسنة",
              "لأن br مش موجود في HTML5",
              "لأن border=\"1\" بيمنع عرض الجدول",
              "لأن CSS بيحوّل الجدول لصورة"
            ], 0, "الفصل بين الهيكل (HTML) والتنسيق (CSS) هو الأساس، والسمات القديمة legacy.")
          ])
      ]
    },
    /* ================= UNIT 3 — النماذج والمدخلات في HTML5 ================= */
    {
      id: "html-u3",
      title: "النماذج والمدخلات في HTML5",
      subtitle: "من form وinput التقليدية لحد 13 نوع إدخال جديد وسمات التحقق الذاتي وdatalist وautocomplete.",
      icon: "📝",
      color: "#8b5cf6",
      lessons: [
        l("html-u3l1", "أساسيات النماذج — form وmethod وaction", "📨", 8,
          "إزاي تجمع بيانات من المستخدم وتبعتها للسيرفر؟ الفرق بين GET وPOST، الحقول المخفية، حقل النص، الأزرار.",
          [
            p(`<p><b>النماذج (Forms)</b> هي وسيلة HTML5 لجمع المعلومات والبيانات من المستخدمين وإرسالها إلى <b>خادم الويب (Web server)</b> لمعالجتها. أي صفحة تسجيل دخول أو بحث أو تواصل أو شراء فيها <code>&lt;form&gt;</code>.</p>`),
            p(`<p>عنصر <code>&lt;form&gt;</code> بيحيط بكل عناصر النموذج، وله سمتَان أساسيتان:</p>`),
            tb(["السمة", "وظيفتها", "تفاصيل"], [
              ["method", "تحدد طريقة إرسال البيانات للسيرفر.", "القيمتان الأساسيتان: post و get."],
              ["action", "تحدد البرنامج النصي (Script) على السيرفر الذي ستُرسل إليه البيانات لمعالجتها.", "لو مش موجودة، البيانات تُرسل لنفس الصفحة الحالية (وهذا أساس الفورم ذاتي المعالجة)."]
            ]),
            p(`<p><b>الفرق بين POST وGET:</b></p>`),
            f([
              { b: "method=\"post\"", s: "بيانات النموذج تُرسل داخل جسم الطلب (Request body) وليست ظاهرة في شريط العنوان URL." },
              { b: "method=\"get\"", s: "بيانات النموذج تُلحق بنهاية عنوان URL الخاص بالسكربت، وبتظهر للمستخدم في شريط العنوان (Address bar)." }
            ]),
            c("warn", "متى تستخدم GET ومتى POST؟",
              `<p>استخدم <code>GET</code> للبحث أو القراءة أو الروابط القابلة للمشاركة (لأن البيانات تظهر في الـ URL). أما البيانات الحساسة زي كلمات المرور أو العمليات اللي بتغيّر حالة (تسجيل، شراء، تعديل) فلازم <code>POST</code>. الـ GET بيتخزن في تاريخ المتصفح وفي لوجات السيرفر، فمينفعش للأسرار.</p>`),
            p(`<p><b>مثال نموذج Feedback بسيط:</b> فيه حقول مخفية (hidden) وحقل نص (text) وزرار Submit وزرار Reset:</p>`),
            code("form.html — نموذج بحقول مخفية وحقل نص", `<!DOCTYPE html>
<html>
<head>
  <meta charset = "utf-8">
  <title>Forms</title>
</head>
<body>
  <h1>Feedback Form</h1>
  <p>Please fill out this form to help us improve our site.</p>

  <form method = "post" action = "http://www.deitel.com">
    <!-- hidden inputs contain non-visual information -->
    <input type = "hidden" name = "recipient" value = "deitel@deitel.com">
    <input type = "hidden" name = "subject" value = "Feedback Form">
    <input type = "hidden" name = "redirect" value = "main.html">

    <p><label>Name:
      <input name = "name" type = "text" size = "25" maxlength = "30">
    </label></p>

    <p>
      <input type = "submit" value = "Submit">
      <input type = "reset" value = "Clear">
    </p>
  </form>
</body>
</html>`, "html"),
            p(`<p><b>الحقول المخفية (Hidden inputs):</b> عناصر <code>&lt;input type="hidden"&gt;</code> مش مرئية للمستخدم، لكنها <b>بتتبعت مع النموذج</b> زي أي حقل تاني. بتُستخدم لتخزين بيانات تحددها الصفحة — زي عنوان بريد مستقبل الرسالة أو اسم الصفحة اللي ترجع ليها — <b>لكن متعتمدش عليها للأمان</b> لأن المستخدم يقدر يشوفها ويعدّلها من أدوات المتصفح.</p>`),
            p(`<p><b>عنصر إدخال النص (text input):</b> <code>&lt;input type="text"&gt;</code> بيدّي المستخدم حقل سطر واحد. سمات مهمة:</p>`),
            tb(["السمة", "المعنى"], [
              ["name", "اسم الحقل اللي السيرفر بيستخدمه كمفتاح لقراءة القيمة."],
              ["type=\"text\"", "نوع الحقل: نص عادي في سطر واحد."],
              ["size", "عدد الأحرف المرئية في عرض الحقل (مش حد أقصى للمدخل)."],
              ["maxlength", "الحد الأقصى لعدد الأحرف اللي المستخدم يقدر يكتبها."],
              ["value", "القيمة الافتراضية اللي بتظهر في الحقل."]
            ]),
            p(`<p><b>عنصر &lt;label&gt;:</b> بيوفّر للمستخدمين معلومة واضحة عن الغرض من عنصر الإدخال. لاحظ إننا لفينا النص والحقل جوه <code>&lt;label&gt;</code>، فالمستخدم يقدر يضغط على النص ويروح التركيز للحقل. ولو استخدمت <code>for="id"</code> مع <code>id</code> على الحقل، برضه بيتربطوا.</p>`),
            p(`<p><b>الأزرار:</b> <code>&lt;input type="submit" value="Submit"&gt;</code> زرار إرسال النموذج إلى <code>action</code>. و<code>&lt;input type="reset" value="Clear"&gt;</code> زرار إعادة كل عناصر النموذج لقيمها الافتراضية (Default values).</p>`),
            c("tip", "الـ label مهم للمستخدمين وللـ Accessibility",
              `<p>ربط كل حقل بـ <code>&lt;label&gt;</code> بيخلي الضغط على النص شغّال، وبيخلي قارئ الشاشة يقول للمستخدم اسم الحقل. تجربة أحسن ومطابقة للمعايير.</p>`),
            q("سمة method في عنصر form بتحدد…", [
              "طريقة إرسال البيانات للسيرفر (post أو get)",
              "عنوان السيرفر المستقبل",
              "لون زر الإرسال",
              "عدد الحقول المسموح بها"
            ], 0, "method = طريقة الإرسال، والقيم الأساسية post وget."),
            q("سمة action في عنصر form بتحدد…", [
              "البرنامج النصي على السيرفر الذي ستُرسل إليه البيانات لمعالجتها",
              "حجم النموذج",
              "لغة الصفحة",
              "اسم الملف المحلي فقط"
            ], 0, "action = عنوان المعالج/server script."),
            q("في method=\"post\"، بيانات النموذج…", [
              "تُرسل في جسم الطلب ولا تظهر في شريط العنوان",
              "تظهر في نهاية URL",
              "لا تُرسل للسيرفر",
              "بتُرسل عن طريق البريد"
            ], 0, "POST في الـ request body، وليست في URL."),
            q("في method=\"get\"، بيانات النموذج…", [
              "تُلحق بنهاية URL وتظهر في شريط العنوان",
              "تختفي تمامًا من المتصفح والسيرفر",
              "تُشفّر تلقائيًا",
              "تُرسل لصفحة مختلفة بدون action"
            ], 0, "GET بتظهر في الـ URL كـ query string في شريط العنوان."),
            q("أي بيانات تُرسل بـ POST مش GET؟", [
              "كلمة المرور وبيانات تسجيل الدخول",
              "كلمة بحث عادية يقدر المستخدم يشارك رابطها",
              "اسم صفحة ثابت",
              "لون الخلفية"
            ], 0, "الأسرار والبيانات الحساسة لازم POST."),
            q("الحقول المخفية <input type=\"hidden\">…", [
              "مش ظاهرة للمستخدم لكن بتتبعت مع النموذج",
              "مش بتتبعت مع النموذج نهائيًا",
              "ظاهرة كأزرار",
              "بتشتغل كملف CSS"
            ], 0, "hidden = non-visual input لكن بياناته تُرسل ضمن النموذج."),
            q("سمة size في <input type=\"text\"> بتحدد…", [
              "عدد الأحرف المرئية في عرض الحقل",
              "الحد الأقصى للأحرف المسموح إدخالها",
              "عدد الصفوف",
              "عنوان الحقل"
            ], 0, "size = عدد الأحرف الظاهرة (العرض)، أما maxlength فده الحد الأقصى للمدخل."),
            q("سمة maxlength في حقل النص بتحدد…", [
              "أقصى عدد أحرف يقدر المستخدم يدخلها",
              "عرض الحقل المرئي",
              "حجم الخط",
              "عدد الأزرار"
            ], 0, "maxlength = أقصى عدد أحرف مسموح بيه."),
            q("زرار reset في النموذج بيعمل إيه؟", [
              "يرجّع كل عناصر النموذج لقيمها الافتراضية",
              "يرسل البيانات للسيرفر",
              "يحذف النموذج من الصفحة",
              "يفتح رابط mailto"
            ], 0, "reset = إعادة القيم للـ default values."),
            q("لو ضغط المستخدم على نص جوه <label> مربوط بحقل، المتصفح…", [
              "ينقل التركيز للحقل المرتبط",
              "يرسل النموذج فورًا",
              "يمسح الحقل",
              "يفتح صفحة جديدة"
            ], 0, "<label> بيربط النص بالحقل فينقل التركيز/يحدد الحقل.")
          ]),

        l("html-u3l2", "عناصر النماذج الإضافية — textarea وcheckbox وradio وselect", "☑️", 9,
          "textarea للتعليقات، password للإخفاء، checkbox للاختيار المتعدد، radio للاختيار الفردي، والقائمة المنسدلة select — مع أشهر الأخطاء المنطقية.",
          [
            p(`<p>بعد الحقول الأساسية، HTML5 فيها عناصر إدخال أغنى بتسمح للمستخدم يكتب نصوص طويلة، يخفي كلمات المرور، يختار أكثر من خيار، يختار خيار واحد من مجموعة، ويختار من قائمة منسدلة.</p>`),
            code("form2.html — نموذج متعدد المكونات", `<!DOCTYPE html>
<html>
<head>
  <meta charset = "utf-8">
  <title>More Forms</title>
</head>
<body>
  <h1>Feedback Form</h1>
  <form method = "post" action = "http://www.deitel.com">
    <input type = "hidden" name = "recipient" value = "deitel@deitel.com">
    <input type = "hidden" name = "subject" value = "Feedback Form">

    <p><label>Name:
      <input name = "name" type = "text" size = "25">
    </label></p>

    <p><label>Comments:<br>
      <textarea name = "comments" rows = "4" cols = "36">Enter comments here.</textarea>
    </label></p>

    <p><label>Password:
      <input name = "password" type = "password" size = "25">
    </label></p>

    <p><strong>Things you liked:</strong><br>
      <label>Site design
        <input name = "thingsliked" type = "checkbox" value = "Design">
      </label>
      <label>Links
        <input name = "thingsliked" type = "checkbox" value = "Links">
      </label>
      <label>Ease of use
        <input name = "thingsliked" type = "checkbox" value = "Ease">
      </label>
    </p>

    <p>
      <input type = "submit" value = "Submit">
      <input type = "reset" value = "Clear">
    </p>
  </form>
</body>
</html>`, "html"),
            tb(["العنصر", "الشكل والوظيفة", "ملاحظات مهمة"], [
              ["<textarea>", "منطقة نص متعددة الأسطر (Multiline text area) للتعليقات.", "rows = عدد الأسطر الظاهرة، cols = عدد الأعمدة. النص الافتراضي بيتكتب بين الوسمين مش في value."],
              ["type=\"password\"", "حقل كلمة مرور: القيمة تُخفى أثناء الكتابة بعلامات نجمة/نقط (Masking).", "الإخفاء بصري فقط — القيمة الفعلية هي اللي تتبعت للسيرفر، ولسه لازم HTTPS وما تتخزنهاش كنص صريح."],
              ["type=\"checkbox\"", "مربع اختيار: المستخدم يقدر يحدد أكثر من خيار.", "كل الخيارات في نفس المجموعة تحمل نفس name وقيم value مختلفة."],
              ["type=\"radio\"", "زر اختيار دائري: المستخدم يختار خيار واحد فقط من المجموعة.", "كل الأزرار في المجموعة تحمل نفس name وقيم value مختلفة."],
              ["<select> + <option>", "قائمة منسدلة (Drop-down list) فيها اختيارات.", "name على select، وكل خيار option له value. سمة selected بتحدد الاختيار الافتراضي."]
            ]),
            p(`<p><b>مثال القائمة المنسدلة:</b></p>`),
            code("select.html — قائمة منسدلة", `<label>Favorite color:
  <select name = "color">
    <option value = "red">Red</option>
    <option value = "green" selected>Green</option>
    <option value = "blue">Blue</option>
  </select>
</label>`, "html"),
            p(`<p><b>أشهر خطأين منطقيين (Logic errors) في الاختيارات:</b></p>`),
            f([
              { b: "checkboxes بنفس الاسم", s: "لازم كل مربع اختيار في المجموعة يكون ليه value مختلفة، عشان البرنامج على السيرفر يقدر يفرّق بين الاختيارات المرسلة." },
              { b: "radio buttons", s: "لازم كل أزرار المجموعة الواحدة يكون ليها نفس name بالضبط. لو الأسماء مختلفة، المتصفح هيتعامل مع كل زر كمجموعة مستقلة ويسمح باختيار أكثر من زر — وده خطأ منطقي." }
            ]),
            c("warn", "ملاحظة عن checkbox وradio",
              `<p>الـ checkbox أو radio اللي مش متحدد <b>مش بيتبعت</b> مع النموذج. ولو عايز قيمة افتراضية لمجموعة checkbox تقدر تضيف <code>&lt;input type="hidden" name="thingsliked" value=""&gt;</code> قبلهم — أو تتعامل على السيرفر مع غياب المفتاح.</p>`),
            q("<textarea> بتُستخدم لـ…", [
              "منطقة نص متعددة الأسطر (Multiline text area)",
              "اختيار واحد من قائمة",
              "كلمة مرور فقط",
              "رابط خارجي"
            ], 0, "textarea = منطقة نص طويلة متعددة الأسطر."),
            q("سمة rows في <textarea> بتحدد…", [
              "عدد الأسطر الظاهرة",
              "عدد الأعمدة الظاهرة",
              "أقصى عدد أحرف",
              "لون الخلفية"
            ], 0, "rows = عدد الصفوف/الأسطر الظاهرة، وcols = عدد الأعمدة."),
            q("النص الظاهر افتراضيًا جوه <textarea> بيتكتب…", [
              "بين وسم البداية ووسم النهاية",
              "في سمة value فقط",
              "في سمة placeholder فقط",
              "في وسم <caption>"
            ], 0, "textarea عنصر حاوٍ: القيمة الافتراضية بين <textarea> و</textarea>."),
            q("حقل <input type=\"password\">…", [
              "يخفي المدخلات بعلامات نجمة/نقط أثناء الكتابة لكن يرسل القيمة الفعلية",
              "يمنع إرسال القيمة للسيرفر",
              "يشفّر القيمة تلقائيًا قبل الإرسال",
              "بيعرض كلمة المرور كنص عادي"
            ], 0, "الإخفاء بصري (masking) فقط، والقيمة الفعلية تتبعت في النموذج."),
            q("مربعات الاختيار (checkboxes) في نفس المجموعة المفروض…", [
              "تحمل نفس name وقيم value مختلفة",
              "تحمل نفس name ونفس value",
              "تحمل أسماء مختلفة وقيمة واحدة",
              "ما يكونش ليها name"
            ], 0, "نفس الاسم عشان تتجمع في حقل واحد، وقيم مختلفة عشان السيرفر يفرّق بينها."),
            q("أزرار الاختيار (radio buttons) في نفس المجموعة لازم…", [
              "تحمل نفس name وقيم value مختلفة",
              "تحمل أسماء مختلفة",
              "تكون كلها متحددة افتراضيًا",
              "تكون جوه textarea"
            ], 0, "نفس الـ name بيخلي المتصفح يسمح باختيار واحد فقط، واختلاف value بيفرّق بين الاختيارات."),
            q("لو أزرار radio في مجموعة واحدة حملت أسماء name مختلفة، إيه اللي يحصل؟", [
              "المستخدم يقدر يختار أكثر من زر — خطأ منطقي",
              "المتصفح يمنع الإرسال",
              "كل الأزرار تختفي",
              "يتحولوا لـ checkbox تلقائيًا"
            ], 0, "المتصفح بيعتبر كل اسم مجموعة مستقلة، فيسمح باختيار أكتر من واحد."),
            q("القائمة المنسدلة بتتكتب بعنصر…", [
              "<select> مع <option> جواها",
              "<textarea> مع <label>",
              "<input type=\"dropdown\">",
              "<menu> فقط"
            ], 0, "select = القائمة، وoption = كل اختيار فيها."),
            q("سمة selected على <option> معناها…", [
              "الاختيار الافتراضي المحدد مسبقًا في القائمة",
              "منع المستخدم من اختيار العنصر",
              "إرسال القيمة مرتين",
              "تحويل القائمة لـ radio buttons"
            ], 0, "selected = option يكون محدد افتراضيًا عند تحميل الصفحة."),
            q("في نموذج checkboxes، العنصر غير المحدد…", [
              "لا تُرسل قيمته مع النموذج",
              "تُرسل قيمته دائمًا",
              "تُرسل قيمته كـ null",
              "يمنع إرسال باقي النموذج"
            ], 0, "checkbox/radio غير المحدد لا يُرسل ضمن بيانات النموذج.")
          ]),

        l("html-u3l3", "أنواع الإدخال الجديدة في HTML5", "🆕", 8,
          "13 نوع input جديد: color, date, datetime, datetime-local, email, month, number, range, search, tel, time, url, week — وكل صيغة format متوقعة.",
          [
            p(`<p>من أهم مميزات HTML5 إنها ضافت <b>أنواع إدخال جديدة (New input types)</b> للنماذج. كل نوع بيدّي المستخدم أداة مناسبة (منتقي ألوان، تقويم، شريط تمرير…) وكمان بيساعد في <b>التحقق الذاتي (Self-validation)</b> من الصيغة. <b>ملحوظة:</b> مش كل المتصفحات بتدعم كل الأنواع بنفس الشكل — المتصفحات القديمة بتتعامل مع النوع غير المدعوم كأنه <code>text</code> عادي، فمحتاج تتحقق على السيرفر برضه.</p>`),
            tb(["النوع (type)", "الصيغة / القيمة المتوقعة", "أمثلة وأداة المتصفح"], [
              ["color", "كود سداسي عشري Hexadecimal مثل #ADD8E6", "منتقي ألوان Color picker."],
              ["date", "yyyy-mm-dd", "منتقي تاريخ / Spinner."],
              ["datetime", "yyyy-mm-ddThh:mm+ff:gg بتوقيت UTC (زي 2012-01-27T03:15)", "تاريخ ووقت مع منطقة زمنية — نوع قديم مش مدعوم في المتصفحات الحديثة."],
              ["datetime-local", "yyyy-mm-ddThh:mm بدون منطقة زمنية", "تاريخ ووقت محلي."],
              ["email", "name@domain.com", "يقبل عناوين مفصولة بفواصل لو فيه سمة multiple."],
              ["month", "yyyy-mm", "سنة وشهر (مثل 2012-01)."],
              ["number", "قيمة رقمية (Numerical value)", "يدعم min وmax وstep وvalue."],
              ["range", "قيمة رقمية داخل نطاق min..max", "شريط تمرير Slider (لا يخرج عن min/max)."],
              ["search", "نص بحث (Search query)", "زي text لكن المتصفح ممكن يعرض X لمسح الحقل."],
              ["tel", "رقم تليفون (بدون صيغة عالمية ثابتة)", "مفيش تحقق تلقائي للصيغة — استخدم pattern."],
              ["time", "hh:mm أو hh:mm:ss.ss", "وقت (ساعة:دقيقة[:ثواني])."],
              ["url", "http://www.domainname.com", "يتحقق من شكل الرابط، مش من وجود الموقع فعليًا."],
              ["week", "yyyy-Wnn حيث nn من 01 إلى 53 (مثل 2012-W01)", "سنة وأسبوع."]
            ], "13 نوع إدخال جديد في HTML5 — الصيغ مهمة للحفظ."),
            p(`<p><b>مثال شامل على الأنواع الجديدة:</b></p>`),
            code("newforminputtypes.html — أنواع الإدخال الجديدة", `<form method = "post" action = "http://www.deitel.com">
  <p><label>Color:
    <input type = "color" autofocus /> (Hexadecimal code such as #ADD8E6)
  </label></p>
  <p><label>Date:
    <input type = "date" /> (yyyy-mm-dd)
  </label></p>
  <p><label>Datetime:
    <input type = "datetime" /> (yyyy-mm-ddThh:mm+ff:gg, e.g. 2012-01-27T03:15)
  </label></p>
  <p><label>Datetime-local:
    <input type = "datetime-local" /> (yyyy-mm-ddThh:mm)
  </label></p>
  <p><label>Email:
    <input type = "email" placeholder = "name@domain.com" required />
  </label></p>
  <p><label>Month:
    <input type = "month" /> (yyyy-mm)
  </label></p>
  <p><label>Number:
    <input type = "number" min = "0" max = "7" step = "1" value = "4" />
  </label></p>
  <p><label>Range:
    0 <input type = "range" min = "0" max = "20" value = "10" /> 20
  </label></p>
  <p><label>Search:
    <input type = "search" placeholder = "search query" />
  </label></p>
  <p><label>Tel:
    <input type = "tel" placeholder = "(###) ###-####"
           pattern = "\\(\\d{3}\\) +\\d{3}-\\d{4}" required />
  </label></p>
  <p><label>Time:
    <input type = "time" /> (hh:mm:ss.ff)
  </label></p>
  <p><label>URL:
    <input type = "url" placeholder = "http://www.domainname.com" />
  </label></p>
  <p><label>Week:
    <input type = "week" /> (yyyy-Wnn, e.g. 2012-W01)
  </label></p>
  <p><input type = "submit" value = "Submit" />
     <input type = "reset" value = "Clear" /></p>
</form>`, "html"),
            p(`<p><b>تفاصيل مهمة لكل نوع:</b></p>`),
            li([
              "<b>color:</b> المتصفح بيعرض منتقي ألوان يشبه لوحة الألوان، وقيمته كود Hex زي <code>#ADD8E6</code>.",
              "<b>date / month / week:</b> منتقي تاريخ أو تقويم منبثق حسب المتصفح، مع قيود على الصيغة.",
              "<b>number:</b> بيعرض أسهم زيادة/نقصان (Spinner) ولوحة مفاتيح رقمية على الموبايل. <code>step</code> بتحدد مقدار الزيادة/النقصان.",
              "<b>range:</b> شريط تمرير، والمستخدم مش قادر يطلع بره <code>min</code> و<code>max</code> — تحقق ذاتي بطبيعته.",
              "<b>search:</b> شكله زي text لكن بعض المتصفحات (Chrome/Safari) بتعرض علامة X لمسح النص.",
              "<b>tel:</b> مفيش صيغة عالمية موحدة للتليفونات، فـ HTML5 مش بتتحقق تلقائيًا — استخدم <code>pattern</code> لتحديد الصيغة المطلوبة.",
              "<b>email:</b> بتتحقق من شكل العنوان فقط، مش من وجود صندوق البريد فعلًا. مع <code>multiple</code> تقبل عدة عناوين مفصولة بفواصل.",
              "<b>url:</b> بتتحقق من صيغة العنوان (http://...) مش من إن الموقع شغال.",
              "<b>time:</b> بتقبل hh:mm ويمكن ثواني وأجزاء من الثانية ss.ss."
            ]),
            q("أي نوع إدخال HTML5 بيعرض منتقي ألوان وقيمته كود Hex؟", ["color", "range", "date", "search"], 0, "type=\"color\" = منتقي ألوان وقيمة Hexadecimal مثل #ADD8E6."),
            q("صيغة قيمة <input type=\"date\"> هي…", ["yyyy-mm-dd", "dd-mm-yyyy", "mm/dd/yy", "yyyy-Wnn"], 0, "date = yyyy-mm-dd (سنة-شهر-يوم)."),
            q("<input type=\"month\"> بيقبل قيمة بصيغة…", ["yyyy-mm", "yyyy-mm-dd", "mm-yyyy-dd", "yyyy-Wnn"], 0, "month = سنة وشهر yyyy-mm."),
            q("<input type=\"week\"> بيقبل قيمة بصيغة…", ["yyyy-Wnn (مثل 2012-W01)", "yyyy-mm", "hh:mm", "www-ww"], 0, "week = yyyy-Wnn، ورقم الأسبوع من 01 لـ 53."),
            q("أي نوع بيعرض شريط تمرير (Slider) ولا يقدر المستخدم يخرج فيه عن min/max؟", ["range", "number", "text", "tel"], 0, "range = شريط تمرير بقيمة داخل النطاق تلقائيًا."),
            q("نوع الإدخال اللي بيقبل رقم مع min وmax وstep وvalue هو…", ["number", "range", "month", "url"], 0, "number = قيمة رقمية مع حدود و step."),
            q("<input type=\"email\"> بيتحقق من…", [
              "شكل/صيغة عنوان البريد فقط",
              "وجود صندوق البريد على السيرفر",
              "كلمة مرور البريد",
              "سرعة الإنترنت"
            ], 0, "HTML5 بيتحقق من الـ format فقط، مش من حقيقة وجود العنوان."),
            q("ليه <input type=\"tel\"> محتاج سمة pattern؟", [
              "لأن صيغة أرقام التليفون تختلف عالميًا فمفيش تحقق تلقائي موحد",
              "لأن tel مش نوع إدخال في HTML5",
              "لأن pattern بيحوّله لـ email",
              "لأن المتصفح يخفي الحقل بدون pattern"
            ], 0, "tel نوع مخصص لأرقام الهواتف، لكن الصيغة تختلف، فنستخدم pattern."),
            q("<input type=\"url\"> بيتحقق من…", [
              "صيغة عنوان الموقع (مثل http://...) وليس من وجود الموقع فعليًا",
              "وجود الموقع على الإنترنت",
              "محتوى الصفحة",
              "عدد الزوار"
            ], 0, "url = تحقق من صيغة العنوان فقط."),
            q("نوع الإدخال datetime-local بيقبل…", [
              "تاريخ ووقت محلي بصيغة yyyy-mm-ddThh:mm",
              "وقت فقط",
              "تاريخ فقط",
              "سنة وأسبوع"
            ], 0, "datetime-local = تاريخ ووقت محلي بدون منطقة زمنية."),
            q("نوع الإدخال search بيشبه text لكن…", [
              "بعض المتصفحات بتضيف علامة X لمسح النص",
              "بيقبل أرقام فقط",
              "مش بيتبعت مع النموذج",
              "لازم يكون جوه textarea"
            ], 0, "search مخصص للبحث وبعض المتصفحات بتعرض له X لمسح الحقل.")
          ]),

        l("html-u3l4", "التحقق الذاتي — autofocus وplaceholder وrequired وpattern", "✅", 8,
          "إزاي تخلي المتصفح يتحقق من البيانات قبل الإرسال من غير JavaScript: autofocus، placeholder، required، pattern، formnovalidate، autocomplete.",
          [
            p(`<p>HTML5 بقت بتتحقق من صحة مدخلات النماذج على جهة العميل (<b>Client-side validation</b>) تلقائيًا، من غير ما تكتب JavaScript. لما المستخدم يحاول يرسل النموذج وقيمة غير صالحة أو حقل required فاضي، المتصفح بيعرض رسالة تنبيه (Callout) ويمنع الإرسال. <b>لكن التحقق ده مش كفاية للأمان</b> — لازم تتحقق تاني على السيرفر.</p>`),
            tb(["السمة", "وظيفتها", "تفاصيل مهمة"], [
              ["autofocus", "وضع التركيز (Focus) تلقائيًا على عنصر إدخال عند تحميل الصفحة.", "عادةً عنصر واحد فقط في النموذج هو اللي بياخد autofocus."],
              ["placeholder", "نص مؤقت توضيحي جوه الحقل يختفي بمجرد التركيز/الكتابة.", "مدعوم في 6 أنواع إدخال: email، tel، url، search، text، password."],
              ["required", "يجبر المستخدم على إدخال قيمة في الحقل قبل الإرسال.", "يشتغل على أنواع كتير زي text/email/password/url/tel/number/date…"],
              ["pattern", "تعبير نمطي (Regular Expression) للتحقق من صيغة القيمة.", "مفيد جدًا مع tel؛ القيمة لازم تطابق النمط كله."],
              ["formnovalidate", "تُحط على زرار submit لتخطي/تعطيل التحقق الذاتي لهذا الإرسال.", "مفيدة لزر «حفظ كمسودة» مثلًا."],
              ["autocomplete", "تفعيل/تعطيل التكملة التلقائية للبيانات المدخلة سابقًا.", "on أو off — على مستوى <form> أو الحقل. استخدم off للحقول الحساسة ولو مفيش name/id هتشتغل صح."]
            ]),
            p(`<p><b>1) autofocus:</b> بيدي التركيز التلقائي للحقل أول ما الصفحة تفتح، فالمستخدم يبدأ يكتب فورًا. في المثال فوق حقل <code>color</code> عليه <code>autofocus</code>. متحطّهاش على أكتر من عنصر في نفس النموذج.</p>`),
            p(`<p><b>2) placeholder:</b> مثال: <code>&lt;input type="email" placeholder="name@domain.com"&gt;</code>. النص المؤقت بيختفي أول ما المستخدم يركز على الحقل أو يبدأ يكتب. المدعوم فيه 6 أنواع فقط: <code>email</code> و<code>tel</code> و<code>url</code> و<code>search</code> و<code>text</code> و<code>password</code>.</p>`),
            p(`<p><b>3) required:</b> <code>&lt;input type="email" required&gt;</code> — لو المستخدم ساب الحقل فاضي وضغط Submit، المتصفح يمنع الإرسال ويعرض رسالة إن الحقل مطلوب.</p>`),
            p(`<p><b>4) pattern:</b> مثال التحقق من رقم تليفون بالصيغة <code>(###) ###-####</code>:</p>`),
            code("pattern مع tel", `<label>Phone:
  <input type="tel"
         placeholder="(###) ###-####"
         pattern="\\(\\d{3}\\) +\\d{3}-\\d{4}"
         required>
</label>`, "html"),
            p(`<p>التعبير النمطي <code>\\(\\d{3}\\) +\\d{3}-\\d{4}</code> معناه: قوس فتح ثم 3 أرقام ثم قوس قفل، مسافة واحدة أو أكتر، 3 أرقام، شرطة، 4 أرقام. أمثلة من المحاضرة: رقم موبايل 10 أرقام بالضبط <code>pattern="\\d{10}"</code>، أو 10 أرقام بتبدأ بـ 079: <code>pattern="079\\d{7}"</code>.</p>`),
            p(`<p><b>5) formnovalidate:</b> لو عايز زرار معين يرسل النموذج حتى لو فيه حقول مش صالحة (مثل حفظ مسودة)، ضيف <code>formnovalidate</code> على <code>&lt;input type="submit" formnovalidate&gt;</code>.</p>`),
            p(`<p><b>6) autocomplete:</b> بتخلي المتصفح يقترح قيم سابقة (زي الاسم والإيميل) لتسهيل الإدخال. <code>autocomplete="on"</code> لتفعيلها و<code>off</code> لتعطيلها. الأفضل تعطيلها في الحقول الحساسة زي بطاقات الائتمان وكلمات المرور. الشرط المهم: الحقل لازم يكون له <code>name</code> و<code>id</code> عشان المتصفح يربط القيم السابقة بالحقل.</p>`),
            code("autocomplete وdatalist", `<form method = "post" autocomplete = "on">
  <p><label>First Name:
    <input type = "text" id = "firstName" placeholder = "First name" />
  </label></p>
  <p><label>Birth Month:
    <input type = "text" id = "txtList" placeholder = "Select a month" list = "months" />
    <datalist id = "months">
      <option value = "January">
      <option value = "February">
      <option value = "December">
    </datalist>
  </label></p>
</form>`, "html"),
            c("tip", "التحقق الذاتي مش بديل عن السيرفر",
              `<p>المستخدم يقدر يعطّل JavaScript أو يعدّل الصفحة أو يرسل الطلب بأدوات خارجية. تحقق HTML5 بيحسّن التجربة ويقلل الأخطاء، لكن <b>التحقق الحقيقي والأمان لازم يحصلوا على السيرفر</b> كمان.</p>`),
            q("سمة autofocus بتعمل إيه؟", [
              "تدي التركيز التلقائي لعنصر الإدخال عند تحميل الصفحة",
              "تجبر المستخدم على ملء الحقل",
              "تحط نص توضيحي مؤقت",
              "تعطل التحقق"
            ], 0, "autofocus = Focus تلقائي أول ما الصفحة تفتح."),
            q("النص المؤقت اللي بيختفي أول ما المستخدم يركز على الحقل هو…", [
              "سمة placeholder",
              "سمة value",
              "سمة required",
              "عنصر label"
            ], 0, "placeholder = نص توضيحي مؤقت جوه الحقل."),
            q("سمة placeholder مدعومة في 6 أنواع إدخال. أي مجموعة صحيحة؟", [
              "email, tel, url, search, text, password",
              "color, date, range, number, time, week",
              "checkbox, radio, submit, reset, hidden, file",
              "month, week, datetime, datetime-local, search, color"
            ], 0, "الستة أنواع: email، tel، url، search، text، password."),
            q("سمة required على حقل إدخال…", [
              "تمنع إرسال النموذج لو الحقل فاضي",
              "تحدد أقصى عدد أحرف",
              "تخفي الحقل",
              "تفتح قائمة منسدلة"
            ], 0, "required = الحقل إلزامي قبل الإرسال."),
            q("سمة pattern بتُستخدم لـ…", [
              "التحقق من القيمة بمطابقتها مع تعبير نمطي (Regular Expression)",
              "تحديد لون النص",
              "تحديد طريقة الإرسال",
              "إنشاء جدول"
            ], 0, "pattern = regex للتحقق من صيغة القيمة."),
            q("عايز رقم موبايل 10 أرقام بالضبط. التعبير المناسب في pattern هو…", [
              "\\d{10}",
              "\\d{1,0}",
              "[0-9]{1}",
              "10"
            ], 0, "\\d{10} = عشرة أرقام بالضبط."),
            q("محتاج زرار يبعت النموذج بدون التحقق الذاتي. تستخدم…", [
              "formnovalidate على زرار submit",
              "required على النموذج",
              "autofocus على الزرار",
              "method=\"get\""
            ], 0, "formnovalidate بتتخطى الـ validation للإرسال ده."),
            q("سمة autocomplete=\"off\" على حقل حساس زي كلمة المرور…", [
              "تعطل التكملة التلقائية وتحفظ خصوصية المستخدم",
              "تمنع إرسال الحقل",
              "تجعل الحقل required",
              "تحذف الحقل"
            ], 0, "off = مفيش اقتراحات/تخزين تلقائي للقيمة في المتصفح."),
            q("من شروط عمل autocomplete بشكل صحيح على الحقل أن…", [
              "يكون للحقل name وid",
              "يكون من النوع range فقط",
              "يكون جوه table",
              "يكون عليه formnovalidate"
            ], 0, "المتصفح بيربط القيم السابقة بالحقل عن طريق name وid."),
            q("التحقق الذاتي في HTML5 (Self-validation) بيحصل…", [
              "على جهة العميل (المتصفح)",
              "على السيرفر فقط",
              "في قاعدة البيانات",
              "في ملف CSS"
            ], 0, "Client-side في المتصفح، ومع ذلك لازم تتحقق على السيرفر كمان.")
          ]),

        l("html-u3l5", "عنصر <datalist> والاقتراحات التلقائية", "🔽", 5,
          "إزاي تربط حقل نصي بقائمة اقتراحات جاهزة (datalist) عبر list وid، وإيه الفرق بينه وبين select؟",
          [
            p(`<p><b>عنصر &lt;datalist&gt;</b> بيوفّر <b>قائمة اختيارات مقترحة (Suggested options)</b> لحقل إدخال نصي، والمستخدم يقدر يختار منها <b>أو يكتب قيمة من عنده</b>. الفرق بينه وبين <code>&lt;select&gt;</code> إن select بيجبرك تختار من القائمة فقط، أما datalist فمجرد اقتراحات.</p>`),
            p(`<p><b>إزاي نربطهم؟</b> خطوتين:</p>`),
            st([
              { title: "حط سمة list على الحقل", text: "قيمتها هي id الـ datalist، مثل list=\"months\"." },
              { title: "اعمل <datalist id=\"months\">", text: "جواه اكتب كل اقتراح كعنصر <option value=\"...\">." }
            ]),
            f([
              { b: "سمة list على <input>", s: "بتشاور على قيمة id بتاعة الـ datalist، مثل list=\"months\"." },
              { b: "id على <datalist>", s: "لازم يطابق قيمة list، مثل id=\"months\"." },
              { b: "<option value=\"...\">", s: "كل اقتراح بيتكتب كعنصر option بقيمة value جواه." },
              { b: "سلوك المتصفح", s: "بيعرض الاقتراحات أثناء الكتابة، والمستخدم مش مجبر على اختيار واحد منها." }
            ]),
            code("datalist.html — اقتراحات لشهور السنة", `<label>Birth Month:
  <input type = "text" id = "txtList"
         placeholder = "Select a month" list = "months" />
  <datalist id = "months">
    <option value = "January">
    <option value = "February">
    <option value = "March">
    <!-- ... باقي الأشهر ... -->
    <option value = "December">
  </datalist>
</label>`, "html"),
            p(`<p>لاحظ إن <code>&lt;datalist&gt;</code> نفسه <b>مش بيظهر كعنصر مرئي</b> في الصفحة — هو بس مصدر الاقتراحات للحقل المرتبط بيه. وممكن تستخدمه مع حقول زي البحث أو المدينة أو الشهر أو أي قيم متكررة عايز تساعد المستخدم فيها.</p>`),
            c("tip", "select ولا datalist؟",
              `<p>استخدم <code>&lt;select&gt;</code> لما المستخدم لازم يختار من قيم محددة بالضبط (زي المحافظة أو طريقة الشحن). واستخدم <code>&lt;datalist&gt;</code> لما الاقتراحات للتسهيل لكن ممكن يدخل قيمة جديدة (زي اسم مدينة أو وظيفة).</p>`),
            q("عنصر <datalist> بيُستخدم لـ…", [
              "توفير قائمة اقتراحات اختيارية لحقل إدخال نصي",
              "عرض جدول بيانات",
              "تخزين قاعدة بيانات",
              "إنشاء رابط بريد"
            ], 0, "datalist = قائمة اقتراحات (Suggested options) لحقل input."),
            q("سمة list على عنصر <input> بتشاور على…", [
              "قيمة id بتاعة عنصر <datalist> المرتبط",
              "اسم ملف CSS",
              "رقم الصف",
              "عنوان الصفحة"
            ], 0, "list=\"months\" يطابق id=\"months\" في datalist."),
            q("الاقتراحات جوه <datalist> بتتكتب بعنصر…", [
              "<option value=\"...\">",
              "<li>",
              "<td>",
              "<suggest>"
            ], 0, "datalist بيحتوي على عناصر option بقيم value."),
            q("الفرق الأساسي بين datalist وselect إن…", [
              "datalist اقتراحات والمستخدم يقدر يكتب قيمة غيرها، أما select فاختيار من القائمة فقط",
              "datalist بيعرض جدول وselect بيعرض صورة",
              "select مش بيتبعت مع النموذج",
              "datalist بيشتغل بس مع password"
            ], 0, "datalist = suggestions قابلة للتجاوز بالكتابة اليدوية."),
            q("أي مما يلي الاستخدام الأنسب لـ datalist؟", [
              "حقل مدينة مع اقتراحات أشهر المدن والمستخدم يقدر يكتب مدينة تانية",
              "اختيار طريقة دفع من 3 خيارات ثابتة إلزامية",
              "إرسال كلمة المرور",
              "عرض جدول مقارنة الجمال"
            ], 0, "المدن قيم كثيرة ومتغيرة، فالاقتراحات مع السماح بكتابة قيمة جديدة مناسب."),
            q("عنصر <datalist> نفسه في الصفحة…", [
              "غير مرئي — بيظهر أثره كاقتراحات فقط عند الكتابة في الحقل المرتبط",
              "بيظهر كجدول كبير",
              "بيظهر كصورة",
              "لازم يكون جوه <footer>"
            ], 0, "datalist مش عنصر مرئي؛ بيوفر اقتراحات للحقل المرتبط.")
          ])
      ]
    },
    /* ================= UNIT 4 — العناصر الدلالية وبناء صفحة HTML5 ================= */
    {
      id: "html-u4",
      title: "العناصر الدلالية وبناء صفحة HTML5",
      subtitle: "header وnav وsection وarticle وaside وfooter وfigure وdetails وmeter وmark — وإزاي تبني صفحة كاملة بمعنى واضح.",
      icon: "🏗️",
      color: "#22c55e",
      lessons: [
        l("html-u4l1", "ليه العناصر الدلالية؟ header وnav وtime وfooter", "🏛️", 7,
          "العنصر الدلالي بيوصف معناه مش شكله. تعرّف على header وtime وnav وfooter وإزاي بتحسّن الهيكل والـ SEO والـ Accessibility.",
          [
            p(`<p><b>العناصر الدلالية (Semantic / Page-Structure Elements)</b> هي عناصر HTML5 الجديدة اللي بتوصف <b>معنى ودور</b> جزء من الصفحة بشكل واضح (Meaningfully identify areas of the page) — بدل ما تعتمد على <code>&lt;div&gt;</code> العامة اللي ماليهاش معنى دلالي.</p>`),
            p(`<p>قبل HTML5 كنا بنكتب <code>&lt;div id="header"&gt;</code> و<code>&lt;div class="nav"&gt;</code>، والمتصفح ومحرك البحث مش فاهمين الفرق. في HTML5 بقى عندنا عناصر زي <code>&lt;header&gt;</code> و<code>&lt;nav&gt;</code> و<code>&lt;section&gt;</code> و<code>&lt;article&gt;</code> و<code>&lt;aside&gt;</code> و<code>&lt;footer&gt;</code> — كل واحد اسمه بيقول وظيفته.</p>`),
            im("assets/images/html-semantic-layout.svg", "مخطط تخطيطي لعناصر هيكل صفحة HTML5 الدلالية", "تخطيط صفحة HTML5: header، nav، section/article، aside، footer — كل منطقة ليها عنصر دلالي."),
            tb(["العنصر الدلالي", "وظيفته (من المحاضرة)", "ملاحظات واستخدامات"], [
              ["<header>", "ينشئ رأس الصفحة أو رأس قسم (Section) بداخلها؛ يحتوي على نصوص أو صور أو عناوين h1–h6 أو روابط تنقل أو شعار الموقع.", "يمكن استخدامه أكثر من مرة في الصفحة الواحدة (مثلًا رأس لكل article)."],
              ["<time>", "يحدد تاريخًا (مثل 2012-01-17) أو وقتًا، ويُوضع عادةً داخل <header>.", "سمة datetime بتدي صيغة مفهومة للآلة مثل 2012-01-17."],
              ["<nav>", "يجمع روابط التنقل الرئيسية (Navigation links) في الصفحة — مثل قائمة ul فيها روابط أقسام الموقع.", "استخدمه للتنقل الرئيسي، مش لكل مجموعة روابط صغيرة في النص."],
              ["<footer>", "محتوى التذييل في أسفل الصفحة أو القسم: عادةً حقوق النشر ومعلومات الاتصال (مثل <address>).", "ممكن يكون footer لكل section/article كمان."]
            ], "عناصر هيكل الصفحة الدلالية في HTML5."),
            p(`<p><b>مثال عملي لرأس وتذييل صفحة:</b></p>`),
            code("semantic-header-footer.html — header وnav وtime وfooter", `<!DOCTYPE html>
<html lang = "ar" dir = "rtl">
<head>
  <meta charset = "utf-8">
  <title>مدونة تقنية</title>
</head>
<body>
  <header>
    <h1>مدونة تعلّم الويب</h1>
    <p>مقالات مبسطة في HTML5 وCSS3</p>
    <nav>
      <ul>
        <li><a href = "#html">HTML5</a></li>
        <li><a href = "#css">CSS3</a></li>
        <li><a href = "#about">عن المدونة</a></li>
      </ul>
    </nav>
    <p>آخر تحديث:
      <time datetime = "2026-12-20">20 ديسمبر 2026</time>
    </p>
  </header>

  <main>
    <p>محتوى الصفحة الأساسي هنا…</p>
  </main>

  <footer>
    <p>&copy; 2026 مدونة تعلّم الويب — جميع الحقوق محفوظة.</p>
    <address>تواصل: <a href = "mailto:info@example.com">info@example.com</a></address>
  </footer>
</body>
</html>`, "html"),
            c("tip", "المعنى قبل الشكل",
              `<p>استخدم <code>&lt;header&gt;</code> و<code>&lt;nav&gt;</code> و<code>&lt;footer&gt;</code> لأنها بتوصف <b>المعنى</b> عشان المتصفح ومحركات البحث وقارئات الشاشة. الشكل والألوان دول شغل CSS. لو محتاج حاوية بلا معنى دلالي، استخدم <code>&lt;div&gt;</code> عادي.</p>`),
            q("العناصر الدلالية في HTML5 وظيفتها الأساسية…", [
              "وصف معنى ودور أجزاء الصفحة بشكل واضح",
              "تحديد ألوان الصفحة",
              "تشغيل JavaScript",
              "حفظ البيانات في قاعدة بيانات"
            ], 0, "Semantic elements بتحدد مناطق الصفحة بمعنى واضح بدل div العامة."),
            q("العنصر اللي بيمثل رأس الصفحة أو رأس قسم (Section) هو…", ["<header>", "<head>", "<h1>", "<top>"], 0, "header = رأس الصفحة/القسم، وhead = معلومات المستند."),
            q("هل يمكن استخدام <header> أكثر من مرة في نفس الصفحة؟", [
              "نعم، مثل رأس الصفحة ورأس كل مقال",
              "لا، مرة واحدة فقط",
              "فقط جوه footer",
              "فقط لو الصفحة بالإنجليزي"
            ], 0, "header يمكن يتكرر لرأس الصفحة ولرأس كل article/section."),
            q("العنصر المناسب لتحديد تاريخ أو وقت داخل الصفحة هو…", ["<time>", "<date>", "<calendar>", "<meta>"], 0, "<time> للتاريخ/الوقت ويمكن دعمه بسمة datetime."),
            q("روابط التنقل الرئيسية في الموقع تُجمع عادةً داخل…", ["<nav>", "<footer>", "<figure>", "<aside>"], 0, "<nav> = مجموعة روابط التنقل الرئيسية."),
            q("تذييل الصفحة اللي فيه حقوق النشر ومعلومات الاتصال يكون…", ["<footer>", "<header>", "<nav>", "<mark>"], 0, "footer في أسفل الصفحة/القسم للمعلومات الختامية."),
            q("الفرق بين <header> و<head> إن…", [
              "header منطقة مرئية في أعلى الصفحة/القسم، أما head فبيحتوي معلومات المستند غير المرئية",
              "الاتنين نفس الحاجة تمامًا",
              "head للصور فقط وheader للنص فقط",
              "header مش عنصر HTML5"
            ], 0, "head = بيانات المستند (title/meta/links)، header = رأس مرئي داخل body."),
            q("العنصر <time datetime=\"2026-12-20\"> بيساعد في…", [
              "توفير صيغة تاريخ مفهومة للآلات مع إمكانية عرض نص عربي للمستخدم",
              "تحديد لون التاريخ",
              "إنشاء جدول",
              "إرسال النموذج"
            ], 0, "datetime بتدي تاريخ ISO مفهوم للآلات، والنص الظاهر للمستخدم."),
            q("أي عنصر يستخدم عادةً داخل footer لعرض معلومات الاتصال؟", ["<address>", "<mark>", "<wbr>", "<meter>"], 0, "address مخصص لمعلومات الاتصال.")
          ]),

        l("html-u4l2", "article وsection وaside وfigure وfigcaption", "🧩", 7,
          "إزاي تفرّق بين article وsection وaside؟ وإزاي تستخدم figure مع figcaption لعرض الصور والجداول والتوضيحات؟",
          [
            p(`<p>بعد رأس الصفحة وتذييلها، جسم الصفحة بيتقسم لمناطق دلالية. أهم أربعة عناصر هنا: <code>&lt;article&gt;</code> و<code>&lt;section&gt;</code> و<code>&lt;aside&gt;</code> و<code>&lt;figure&gt;</code>.</p>`),
            tb(["العنصر", "المعنى", "متى تستخدمه؟"], [
              ["<article>", "محتوى مستقل بذاته (Standalone content) يمكن عزله أو إعادة استخدامه في مكان تاني.", "مقال في مدونة، خبر، منشور في منتدى، تعليق مستقل. ممكن نضع article جوه article (تعليقات على مقال)."],
              ["<section>", "قسم من المستند (Section of a document) بيحمل عادةً عنوانًا خاصًا به.", "أقسام صفحة رئيسية، فصول مقال، أقسام «مميزات»، «أسئلة شائعة». ممكن section جوه article."],
              ["<aside>", "محتوى مرتبط بالمحتوى الرئيسي لكنه منفصل عنه (Tangentially related) وغالبًا يظهر في منطقة جانبية.", "شريط جانبي، معلومات عن الكاتب، خلفية تاريخية، إعلانات/روابط ذات صلة."],
              ["<figure>", "شكل توضيحي (صورة، رسم، مخطط، كود، جدول) يتم الإشارة إليه من النص الأساسي.", "صورة مع تعليق، مخطط ERD، جدول توضيحي."],
              ["<figcaption>", "تعليق/عنوان توضيحي للـ figure.", "يوضع كأول أو آخر عنصر جوه figure."]
            ]),
            code("article-section-aside-figure.html — مناطق المحتوى", `<!DOCTYPE html>
<html lang = "ar" dir = "rtl">
<head>
  <meta charset = "utf-8">
  <title>مقال عن HTML5</title>
</head>
<body>
  <main>
    <article>
      <header>
        <h1>إيه الجديد في HTML5؟</h1>
        <time datetime = "2026-12-20">20 ديسمبر 2026</time>
      </header>

      <section>
        <h2>عناصر دلالية</h2>
        <p>بقت الصفحة أوضح في المعنى بدل div فقط.</p>
      </section>

      <section>
        <h2>جداول ونماذج</h2>
        <p>دعم أفضل للجداول المعقدة والنماذج الذكية.</p>
      </section>

      <figure>
        <img src = "layout.png" alt = "مخطط تخطيط صفحة HTML5">
        <figcaption>شكل 1: تخطيط صفحة باستخدام العناصر الدلالية.</figcaption>
      </figure>
    </article>

    <aside>
      <h2>عن الكاتب</h2>
      <p>مطوّر ويب مهتم بتبسيط المفاهيم للمبتدئين.</p>
    </aside>
  </main>
</body>
</html>`, "html"),
            p(`<p><b>article جوه article:</b> في مدونة، كل مقال article مستقل، وجواه التعليقات ممكن تكون كل واحدة <code>&lt;article&gt;</code> كمان لأنها محتوى مستقل بذاته. لكن متلفّش كل حاجة في article لمجرد الشكل — لو المحتوى مجرد جزء من مقال، استخدم <code>&lt;section&gt;</code> أو <code>&lt;div&gt;</code>.</p>`),
            p(`<p><b>figure + figcaption:</b> <code>&lt;figure&gt;</code> بيعرض الصورة/الرسم، و<code>&lt;figcaption&gt;</code> بيعرض التعليق أو العنوان التوضيحي. الفكرة إن الشكل يكون <b>قابل للنقل</b> من مكانه في الصفحة من غير ما يفقد معناه، ويُشار إليه من النص (زي «شكل 1»). مش لازم تكون figure صورة بس — ممكن جدول أو كود أو مخطط.</p>`),
            c("warn", "section مش بديل لـ div",
              `<p>لا تستخدم <code>&lt;section&gt;</code> كحاوية شكلية بدون عنوان. لو مش هتحط عنوان/معنى للقسم، <code>&lt;div&gt;</code> هو الأنسب. ولو المحتوى مستقل بذاته (ممكن ينشر لوحده)، يبقى <code>&lt;article&gt;</code>.</p>`),
            q("المحتوى المستقل بذاته اللي يمكن عزله أو إعادة استخدامه (زي مقال أو منشور) يوضع في…", ["<article>", "<section>", "<aside>", "<figure>"], 0, "article = standalone content."),
            q("عنصر <section> يوصف بأنه…", [
              "قسم من المستند يحمل عادةً عنوانًا خاصًا به",
              "رابط خارجي",
              "قائمة منسدلة",
              "حقل كلمة مرور"
            ], 0, "section = قسم من المستند، وغالبًا له عنوان."),
            q("الشريط الجانبي أو معلومات عن الكاتب المرتبطة بالمقال لكن المنفصلة عنه توضع في…", ["<aside>", "<article>", "<footer>", "<caption>"], 0, "aside = محتوى مرتبط لكن منفصل (tangentially related)."),
            q("عنصر <figure> يمكن أن يحتوي على…", [
              "صورة أو رسم أو مخطط أو جدول أو كود مع تعليق",
              "روابط تنقل فقط",
              "حقول إدخال فقط",
              "وسوم head"
            ], 0, "figure = شكل توضيحي بأي نوع (صورة/رسم/مخطط/جدول…)."),
            q("التعليق التوضيحي المرتبط بعنصر figure يكون داخل…", ["<figcaption>", "<caption>", "<summary>", "<footer>"], 0, "figcaption = تعليق/عنوان توضيحي للـ figure (لاحظ الفرق عن caption بتاعة table)."),
            q("في مدونة، تعليق مستقل تحت المقال يمكن تمثيله كـ…", [
              "<article> جوه <article> المقال",
              "<figure> جوه <caption>",
              "<header> جوه <nav>",
              "<select> جوه <option>"
            ], 0, "كل تعليق محتوى مستقل بذاته فيمكن يكون article جوه article."),
            q("لو محتاج حاوية بلا معنى دلالي لتنسيق الشكل فقط، الأفضل تستخدم…", ["<div>", "<section> دائمًا", "<article> دائمًا", "<main> لكل حاجة"], 0, "div للحيازة الشكلية بدون معنى دلالي."),
            q("الفرق بين <figcaption> و<c <caption> (caption بتاعة الجدول) إن…", [
              "figcaption بتوصف أي figure (صورة/رسم/جدول)، أما caption فخاصة بعنوان الجدول جوه table",
              "الاتنين نفس العنصر",
              "caption للصور فقط",
              "figcaption للفيديو فقط"
            ], 0, "figcaption للـ figure عمومًا، وcaption للجدول تحديدًا جوه table."),
            q("ليه بنستخدم <figure> بدل <img> لوحدها؟", [
              "لأنها تربط الشكل بتعليق توضيحي figcaption وتوضح إنه شكل قابل للنقل والإشارة إليه",
              "لأن img مش مدعومة في HTML5",
              "لأن figure بتشغّل الفيديو",
              "لأنها بتخلي الصورة تتحرك"
            ], 0, "figure + figcaption بيوفروا سياق ومعنى للشكل.")
          ]),

        l("html-u4l3", "details وsummary وmeter وmark وwbr", "🎛️", 6,
          "عناصر تفاعلية ونصية دلالية: details/summary للـ FAQ بدون JavaScript، meter لعرض قياس، mark للتظليل، wbr لكسر الكلمات الطويلة.",
          [
            p(`<p>HTML5 ضافت كمان عناصر دلالية للنصوص والتفاعل البسيط من غير JavaScript:</p>`),
            tb(["العنصر", "وظيفته", "مثال"], [
              ["<details>", "مربع تفاصيل قابل للفتح والقفل؛ المحتوى جواه مخفي افتراضيًا.", "<details><summary>السؤال</summary><p>الإجابة…</p></details>"],
              ["<summary>", "العنوان/الملخص الظاهر بجانب سهم يشير لليمين؛ بالضغط عليه يفتح/يقفل details.", "لازم يكون أول عنصر جوه details."],
              ["<meter>", "يمثّل قياسًا مرئيًا (Visual representation of a measure) ضمن نطاق محدد.", "<meter min=\"0\" max=\"54\" value=\"14\">14 من 54</meter>"],
              ["<mark>", "يظلّل/يميّز نصًا داخل المتن (Highlighted text).", "<mark>مهم جدًا</mark>"],
              ["<wbr>", "يحدد فرصة كسر الكلمة (Word Break Opportunity) عند نهاية السطر.", "Associ<wbr>ates"]
            ]),
            p(`<p><b>مثال details وsummary (أسئلة شائعة):</b></p>`),
            code("details.html — تفاصيل قابلة للفتح", `<details>
  <summary>إيه هو DOCTYPE؟</summary>
  <p>إعلان في أول مستند HTML5 يخلي المتصفح يعرض الصفحة في وضع المعايير.</p>
</details>

<details open>
  <summary>إيه هو UTF-8؟</summary>
  <p>ترميز متغير الطول يمثّل كل حروف Unicode من 1 إلى 4 بايت.</p>
</details>`, "html"),
            p(`<p><b>مثال meter:</b> لو استطلاع رأي جاوب عليه 54 شخص و14 منهم اختاروا «نعم»، تعرض النسبة بشكل بصري:</p>`),
            code("meter.html — قياس ضمن نطاق", `<p>موافقون:
  <meter min = "0" max = "54" value = "14">14 من 54</meter>
  (14 من 54)
</p>`, "html"),
            p(`<p><b>mark وwbr:</b> <code>&lt;mark&gt;</code> بيظلل النص لجذب الانتباه (مثل نتائج البحث). <code>&lt;wbr&gt;</code> عنصر فارغ بيقول للمتصفح: لو الكلمة طويلة ومحتاجة تنكسر عند نهاية السطر، اقدر اكسرها هنا — مثل <code>Associ&lt;wbr&gt;ates</code> بدل ما الكلمة تخرج بره الصفحة أو تسبب تمرير أفقي.</p>`),
            c("tip", "تفاصيل تفاعلية بدون JavaScript",
              `<p>عنصر <code>&lt;details&gt;</code> مع <code>&lt;summary&gt;</code> بيعمل أكورديون/FAQ تفاعلي بسيط بمجرد HTML. وسمة <code>open</code> بتخليه مفتوح في البداية. مناسبة جدًا لقسم الأسئلة الشائعة.</p>`),
            q("العنصر اللي بيعرض محتوى مخفيًا يمكن فتحه وقفله بالضغط على عنوانه هو…", ["<details>", "<article>", "<meter>", "<wbr>"], 0, "details + summary = تفاصيل قابلة للفتح/القفل."),
            q("العنوان الظاهر بجانب سهم الفتح والقفل في <details> يكون داخل…", ["<summary>", "<figcaption>", "<caption>", "<mark>"], 0, "summary = الملخص/العنوان الظاهر."),
            q("عنصر <meter> يُستخدم لـ…", [
              "عرض قياس مرئي ضمن نطاق محدد (min/max/value)",
              "إدخال كلمة مرور",
              "عمل جدول بيانات",
              "رابط بريد إلكتروني"
            ], 0, "meter = visual representation of a measure within a range."),
            q("في <meter min=\"0\" max=\"54\" value=\"14\">، النطاق والقيمة الحالية هما…", [
              "النطاق من 0 إلى 54 والقيمة 14",
              "النطاق من 14 إلى 54 والقيمة 0",
              "القيمة 54 والنطاق 14",
              "مفيش نطاق"
            ], 0, "min وmax بيحددوا النطاق، وvalue القيمة الحالية."),
            q("عنصر <mark> بيعمل إيه؟", [
              "يظلّل/يميّز جزءًا من النص لجذب الانتباه",
              "يحذف النص",
              "يحوّل النص لعنوان",
              "ينشئ قائمة"
            ], 0, "mark = Highlighted text."),
            q("عنصر <wbr> فايدته…", [
              "تحديد مكان مناسب لكسر الكلمة الطويلة عند نهاية السطر",
              "عمل خط أفقي",
              "إضافة مسافة غير منقسمة",
              "إنشاء زر زر إرسال"
            ], 0, "wbr = Word Break Opportunity، مفيد مع الكلمات الطويلة زي Associ<wbr>ates."),
            q("سمة open على <details> بتخلي التفاصيل…", [
              "مفتوحة في البداية",
              "مقفولة دائمًا",
              "مخفية نهائيًا",
              "غير قابلة للفتح"
            ], 0, "open = details مفتوحة افتراضيًا."),
            q("أي ترتيب صحيح للاستخدام؟", [
              "<details><summary>سؤال</summary><p>إجابة</p></details>",
              "<details><p>إجابة</p><summary>سؤال</summary></details>",
              "<summary><details>سؤال</details></summary>",
              "<details><figcaption>سؤال</figcaption></details>"
            ], 0, "summary يكون أول عنصر جوه details.")
          ]),

        l("html-u4l4", "بناء صفحة HTML5 كاملة بالعناصر الدلالية", "📐", 8,
          "تطبيق شامل: نجمع كل العناصر الدلالية في صفحة واحدة — header وnav وmain وsection وarticle وaside وfigure وfooter — مع قواعد الترتيب والـ Accessibility.",
          [
            p(`<p>دلوقتي هنركّب العناصر الدلالية مع بعض في <b>صفحة كاملة</b> لمقال/صفحة تعريفية. الهدف إن كل جزء من الصفحة يكون واضح معناه للمتصفح ومحركات البحث وقارئات الشاشة من غير ما نعتمد على <code>&lt;div&gt;</code> لكل حاجة.</p>`),
            code("semantic-page.html — صفحة HTML5 دلالية كاملة", `<!DOCTYPE html>
<html lang = "ar" dir = "rtl">
<head>
  <meta charset = "utf-8">
  <meta name = "description" content = "صفحة تعريفية عن HTML5 والعناصر الدلالية">
  <title>تعلّم HTML5 — العناصر الدلالية</title>
</head>
<body>
  <header>
    <h1>أكاديمية الويب</h1>
    <nav aria-label = "التنقل الرئيسي">
      <ul>
        <li><a href = "#html">HTML5</a></li>
        <li><a href = "#css">CSS3</a></li>
        <li><a href = "#contact">تواصل</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article id = "html">
      <header>
        <h2>إيه الجديد في HTML5؟</h2>
        <p>نُشر في
          <time datetime = "2026-12-20">20 ديسمبر 2026</time>
        </p>
      </header>

      <section>
        <h3>نموذج أول مستند</h3>
        <p>يبدأ المستند بـ <code>&lt;!DOCTYPE html&gt;</code> ثم
        <code>&lt;html&gt;</code> وبها <code>&lt;head&gt;</code>
        و<code>&lt;body&gt;</code>.</p>
      </section>

      <section>
        <h3>مميزات جديدة</h3>
        <ul>
          <li>عناصر <mark>دلالية</mark> لهيكل الصفحة</li>
          <li>أنواع إدخال جديدة مع تحقق ذاتي</li>
          <li>دعم الصوت والفيديو والرسم بـ canvas</li>
        </ul>
      </section>

      <figure>
        <img src = "assets/images/html-semantic-layout.svg"
             alt = "مخطط تخطيط صفحة HTML5 الدلالية">
        <figcaption>شكل 1: توزيع العناصر الدلالية في الصفحة.</figcaption>
      </figure>
    </article>

    <aside>
      <h2>هل تعلم؟</h2>
      <p>عنصر <code>&lt;mark&gt;</code> بيظلل النص، و<code>&lt;wbr&gt;</code>
      بيحدد مكان كسر الكلمات الطويلة.</p>
    </aside>
  </main>

  <footer id = "contact">
    <p>&copy; 2026 أكاديمية الويب.</p>
    <address>راسلنا: <a href = "mailto:info@example.com">info@example.com</a></address>
  </footer>
</body>
</html>`, "html"),
            f([
              { b: "header", s: "رأس الصفحة: اسم الموقع + عنوان h1 + روابط nav + وقت." },
              { b: "nav", s: "قائمة روابط التنقل الرئيسية؛ ممكن تضيف aria-label لتوضيح دورها لقارئ الشاشة." },
              { b: "main", s: "المحتوى الرئيسي للصفحة (مرة واحدة غالبًا)." },
              { b: "article", s: "مقال مستقل بذاته جواه header خاص وتاريخ time وأقسام section." },
              { b: "section", s: "أقسام المقال، وكل قسم له عنوان h3." },
              { b: "figure + figcaption", s: "شكل توضيحي مع تعليق." },
              { b: "aside", s: "معلومة جانبية مرتبطة." },
              { b: "footer", s: "حقوق النشر والعنوان/التواصل." }
            ]),
            p(`<p><b>قواعد مهمة عند بناء صفحة دلالية:</b></p>`),
            li([
              "ترتيب العناوين منطقي: <code>&lt;h1&gt;</code> واحد رئيسي للصفحة، و<code>&lt;h2&gt;</code> للأقسام الرئيسية، و<code>&lt;h3&gt;</code> للأقسام الفرعية — متقفش فوق مستوى وتنزل تحته.",
              "لكل صورة <code>alt</code> وصفي مفيد (مش «صورة» ولا اسم الملف).",
              "استخدم <code>&lt;nav&gt;</code> للتنقل الرئيسي، ومتكررش <code>&lt;main&gt;</code> في نفس الصفحة.",
              "العنصر الدلالي مش لون أو شكل — الشكل ده CSS. لو الجزء مجرد حاوية تنسيق بلا معنى استخدم <code>&lt;div&gt;</code>.",
              "اختبر الصفحة بـ W3C Validator وبأدوات Accessibility (زي فحص التباين والتنقل بلوحة المفاتيح)."
            ]),
            c("tip", "فايدة الصفحة الدلالية",
              `<p>تحسين <b>SEO</b> (محركات البحث تفهم المحتوى)، وتحسين <b>Accessibility</b> (قارئات الشاشة تقدر تنقل بين header/nav/main/aside/footer)، وتسهيل <b>الصيانة</b> (الكود بيقول هو بيعمل إيه)، وتوافق أفضل مع المتصفحات والأجهزة.</p>`),
            q("في صفحة دلالية كاملة، رأس الصفحة والموقع يكون جوه…", ["<header>", "<footer>", "<aside>", "<figure>"], 0, "header = رأس الصفحة/الموقع."),
            q("المحتوى الرئيسي للمقال المستقل يوضع في…", [
              "<article> جوه <main>",
              "<footer> جوه <nav>",
              "<head> جوه <header>",
              "<meter> جوه <mark>"
            ], 0, "main للمحتوى الرئيسي، وarticle للمقال المستقل."),
            q("أي عنصر مناسب لمعلومات جانبية زي «هل تعلم؟» أو نبذة عن الكاتب؟", ["<aside>", "<main>", "<caption>", "<summary>"], 0, "aside = محتوى جانبي مرتبط بالصفحة."),
            q("ترتيب العناوين المنطقي في صفحة المقال يكون…", [
              "h1 للصفحة ثم h2 للأقسام الرئيسية ثم h3 للأقسام الفرعية",
              "h3 للصفحة ثم h6 للأقسام",
              "كل العناوين h1 في نفس المستوى",
              "مفيش داعي للعناوين لو فيه CSS"
            ], 0, "تسلسل العناوين يوضح هيكل المحتوى ويساعد SEO والـ accessibility."),
            q("أي عنصر يناسب وضع تاريخ نشر المقال بشكل دلالي؟", [
              "<time datetime=\"2026-12-20\">20 ديسمبر 2026</time>",
              "<meta name=\"date\">",
              "<date>2026-12-20</date>",
              "<caption>"
            ], 0, "time مع datetime هو الحل الدلالي."),
            q("صورة توضيحية مع تعليق «شكل 1» توضع عادةً داخل…", [
              "<figure> مع <figcaption>",
              "<table> مع <caption>",
              "<select> مع <option>",
              "<footer> فقط"
            ], 0, "figure + figcaption للشكل والتعليق."),
            q("ليه بنستخدم <nav> لقائمة الروابط الرئيسية بدل div؟", [
              "لأنها بتوضح لمحركات البحث وقارئات الشاشة إن دي منطقة تنقل رئيسية",
              "لأن div مش موجود في HTML5",
              "لأن nav بتغيّر لون الروابط",
              "لأن nav بتمنع فتح الروابط"
            ], 0, "nav = دلالة التنقل الرئيسي، ويحسّن الوصول والسيو."),
            q("سمة alt على الصورة المفروض تكون…", [
              "وصفًا مفيدًا لمحتوى الصورة",
              "اسم ملف الصورة",
              "كلمة «صورة» فقط",
              "كود CSS"
            ], 0, "alt وصفي ضروري لذوي الإعاقة البصرية ومحركات البحث ولما الصورة ما تحمّلش."),
            q("لو محتاج حاوية شكلية لتوزيع عنصرين بـ CSS ومفيش ليها معنى دلالي، تستخدم…", ["<div>", "<article>", "<nav>", "<main>"], 0, "div = حاوية عامة للتنسيق بدون دلالة."),
            q("عنصر <main> المفروض يظهر في الصفحة…", [
              "مرة واحدة للمحتوى الرئيسي",
              "10 مرات على الأقل",
              "جوه كل جدول",
              "فقط جوه <head>"
            ], 0, "main للمحتوى الرئيسي ويفضل مرة واحدة في المستند.")
          ]),

        l("html-u4l5", "مراجعة HTML5 وربطها بـ CSS3 وJavaScript", "🧠", 7,
          "خريطة طريق كاملة: HTML للهيكل، CSS للتنسيق، JavaScript للسلوك — مع مراجعة سريعة لأهم مفاهيم الفصلين الثاني والثالث.",
          [
            p(`<p>وصلنا لآخر وحدة في HTML5. قبل ما تنتقل لـ CSS3، لازم تثبّت الصورة الكبيرة: كل تقنية ليها دور مختلف في صفحة الويب.</p>`),
            tb(["التقنية", "دورها", "أمثلة من الرحلة"], [
              ["HTML5", "الهيكل والمعنى (Structure & Semantics)", "DOCTYPE، عناصر، جداول، نماذج، header/nav/article/footer"],
              ["CSS3", "الشكل والتنسيق (Presentation)", "الألوان، الخطوط، الصناديق، التموضع، الخلفيات، Media Queries"],
              ["JavaScript", "السلوك والتفاعل (Behavior)", "التفاعل مع الأحداث، التحقق، تحديث المحتوى بدون إعادة تحميل"]
            ]),
            p(`<p><b>أهم 10 نقاط مراجعة سريعة:</b></p>`),
            li([
              "HTML5 لغة توصيف (مش لغة برمجة)، بدأت تطويرها W3C وWHATWG، وأول سطر فيها <code>&lt;!DOCTYPE html&gt;</code>.",
              "التعليقات <code>&lt;!-- ... --&gt;</code>، والترميز <code>&lt;meta charset=\"utf-8\"&gt;</code>، والأدوات الفارغة زي <code>&lt;br&gt;</code> و<code>&lt;hr&gt;</code> و<code>&lt;img&gt;</code>.",
              "الرموز الخاصة مراجع كيانات (<code>&amp;amp; &amp;lt; &amp;gt; &amp;nbsp; &amp;copy;</code>) أو رقمية (<code>&amp;#38;</code> / <code>&amp;#x26;</code>).",
              "الروابط: <code>href</code> لصفحة/ملف، <code>mailto:</code> للبريد، <code>#id</code> للرابط الداخلي، وسمة id على العنصر المستهدف.",
              "<code>&lt;meta name=\"keywords|description\"&gt;</code> لمحركات البحث، وW3C Validator لفحص الصفحة.",
              "الجداول: table/caption/thead/tbody/tfoot/tr/th/td، والدمج بـ <code>rowspan</code> و<code>colspan</code>.",
              "النماذج: <code>method</code> (get/post) و<code>action</code>، والحقول: text/password/hidden/checkbox/radio/textarea/select مع label.",
              "أنواع الإدخال الجديدة (color, date, email, number, range, url… إلخ) وسمات <code>autofocus</code> و<code>placeholder</code> و<code>required</code> و<code>pattern</code> و<code>formnovalidate</code> و<code>autocomplete</code> و<code>datalist</code>.",
              "العناصر الدلالية: header/time/nav/figure/figcaption/article/summary/details/section/aside/meter/footer/mark/wbr.",
              "HTML5 بيتحقق ذاتيًا من المدخلات في المتصفح، لكن التحقق النهائي والأمان على السيرفر."
            ]),
            p(`<p><b>إزاي تكتب صفحة HTML5 نظيفة؟</b> ابدأ بالهيكل الدلالي، حط المحتوى، تأكد من الـ validation، وبعدها بس فكّر في التنسيق بـ CSS. متحطش الغرض الشكلي في HTML (زي جدول للتخطيط أو <code>&lt;br&gt;</code> للمسافات) لو له بديل CSS.</p>`),
            c("tip", "خطوتك الجاية: CSS3",
              `<p>في HTML اتعلمنا <b>إيه</b> المحتوى و<b>إيه</b> معناه. في CSS3 هنتعلم إزاي نتحكم في <b>شكله</b>: الألوان والخطوط والمحددات والصناديق والتموضع والخلفيات وMedia Queries — عشان نبني صفحة كاملة حديثة.</p>`),
            q("الفرق الأساسي بين HTML وCSS وJavaScript إن…", [
              "HTML للهيكل والمعنى، CSS للشكل والتنسيق، JavaScript للسلوك والتفاعل",
              "HTML للشكل، CSS للسلوك، JavaScript للهيكل",
              "الثلاثة نفس اللغة",
              "HTML للتنسيق فقط، CSS للهيكل فقط"
            ], 0, "HTML structure/semantics، CSS presentation، JS behavior."),
            q("أول سطر في مستند HTML5 الصحيح هو…", ["<!DOCTYPE html>", "<html>", "<head>", "<?xml version=\"1.0\">"], 0, "DOCTYPE يخلي المتصفح في Standards mode."),
            q("ترميز الحروف العربية في المستند يُضبط بـ…", [
              "<meta charset=\"utf-8\">",
              "<meta name=\"arabic\">",
              "<font encoding=\"ar\">",
              "<html dir=\"UTF-8\">"
            ], 0, "meta charset=\"utf-8\" جوه head."),
            q("سمة dir=\"rtl\" على عنصر html بتحدد…", [
              "اتجاه النص من اليمين لليسار",
              "لغة الصفحة",
              "ترميز الحروف",
              "نوع النموذج"
            ], 0, "dir=rtl = اتجاه يمين لشمال للغات زي العربية."),
            q("لرابط داخلي لقسم عليه id=\"faq\" نكتب…", [
              "<a href=\"#faq\">الأسئلة الشائعة</a>",
              "<a href=\"faq\">الأسئلة الشائعة</a>",
              "<a id=\"#faq\">الأسئلة الشائعة</a>",
              "<a mailto=\"faq\">الأسئلة الشائعة</a>"
            ], 0, "href=\"#id\" للرابط الداخلي."),
            q("أي عنصر يُستخدم لدمج خلية عبر 3 أعمدة؟", [
              "<th colspan=\"3\">",
              "<th rowspan=\"3\">",
              "<td rowspan=\"3\">",
              "<tr colspan=\"3\">"
            ], 0, "colspan لدمج الأعمدة أفقيًا."),
            q("لو عايز بيانات النموذج متظهرش في شريط العنوان، تستخدم…", [
              "method=\"post\"",
              "method=\"get\"",
              "method=\"mailto\"",
              "action=\"#\""
            ], 0, "POST في جسم الطلب ومش بتظهر في URL."),
            q("أي عنصر بيوفّر اقتراحات لحقل نصي مع السماح بكتابة قيمة جديدة؟", [
              "<datalist> مربوط بـ list",
              "<select> فقط",
              "<textarea>",
              "<caption>"
            ], 0, "datalist = اقتراحات اختيارية غير ملزمة."),
            q("أي عنصر دلالي مناسب لتاريخ نشر المقال؟", ["<time>", "<date>", "<meta>", "<mark>"], 0, "<time> للتاريخ/الوقت."),
            q("لو عايز تشرح معنى عنصر HTML5 لشخص جديد، تقول إنه…", [
              "عنصر اسمه بيوصف دوره ومعناه في الصفحة مش شكله فقط",
              "عنصر بيغيّر لون الخلفية",
              "وسم خاص بـ CSS فقط",
              "اختصار لـ JavaScript"
            ], 0, "الدلالة (Semantics) = الاسم يعبّر عن المعنى/الدور."),
            q("قبل نشر صفحة HTML5، أفضل خطوة للتأكد من صحة الكود…", [
              "فحصها بـ W3C Markup Validation Service",
              "تشغيلها على طابعة",
              "إرسالها بـ mailto",
              "حفظها كـ .css"
            ], 0, "W3C Validator يفحص التوافق مع المعايير.")
          ])
      ]
    }
  ];

  const glossary = [
    { term: "HTML", ar: "لغة توصيف النصوص التشعبي", def: "HyperText Markup Language: لغة توصيف (مش لغة برمجة) بتحدد محتوى وهيكلة صفحات الويب، والنصوص جواها تقدر تتحول لروابط لمستندات تانية.", ex: "<!DOCTYPE html><html>…</html>" },
    { term: "HTML5", ar: "الإصدار الحديث من HTML", def: "النسخة المتطورة من HTML اللي بتدعم أجهزة مختلفة، وفيها عناصر دلالية وأنواع إدخال جديدة وواجهات APIs، وبتطوّرها W3C وWHATWG.", ex: "<header> و<nav> و<video>" },
    { term: "DOCTYPE", ar: "إعلان نوع المستند", def: "أول سطر في المستند؛ <!DOCTYPE html> بيخلي المتصفح يعرض الصفحة في وضع المعايير (Standards mode).", ex: "<!DOCTYPE html>" },
    { term: "Element", ar: "العنصر", def: "وحدة بناء المستند: وسم بداية + محتوى + وسم نهاية (أو عنصر فارغ).", ex: "<p>مرحبًا</p>" },
    { term: "Tag", ar: "الوسم", def: "النص المحاط بعلامتي < و > اللي بيحدد دور العنصر، زي <h1> أو <strong>.", ex: "<strong>مهم</strong>" },
    { term: "Attribute", ar: "السمة", def: "معلومة إضافية بتتكتب جوه وسم البداية بصيغة name=\"value\"، زي href وsrc وclass.", ex: "<a href=\"page.html\">" },
    { term: "Void Element", ar: "العنصر الفارغ", def: "عنصر مالوش وسم نهاية ولا محتوى، وبيتكتب كوسم واحد زي <br> و<hr> و<img> و<input> و<meta>.", ex: "<br>, <img>, <input>" },
    { term: "Nesting", ar: "التداخل", def: "وضع عناصر جوه عناصر تانية مع مراعاة الإغلاق الصح (آخر وسم اتفتح أول وسم يتقفل).", ex: "<ul><li>عنصر</li></ul>" },
    { term: "UTF-8", ar: "ترميز الحروف", def: "ترميز Unicode متغير الطول (1 إلى 4 بايت) بيعرض العربية والإنجليزية صح، بيتحدد بـ <meta charset=\"utf-8\">.", ex: "<meta charset=\"utf-8\">" },
    { term: "Character Entity Reference", ar: "مرجع الكيان للرمز الخاص", def: "طريقة كتابة الرموز المحجوزة أو الخاصة: بالاسم مثل &amp;nbsp; أو &amp;copy; أو برقم عشري/ست عشري مثل &amp;#38; و&amp;#x26;.", ex: "&amp;lt; &amp;gt; &amp;amp; &amp;copy;" },
    { term: "Hyperlink", ar: "الرابط التشعبي", def: "عنصر <a> مع سمة href بينقل المستخدم لصفحة أو ملف أو بريد أو قسم داخل الصفحة.", ex: "<a href=\"about.html\">عن الموقع</a>" },
    { term: "Internal Link", ar: "الرابط الداخلي", def: "رابط href=\"#id\" ينقل المستخدم مباشرة لعنصر في نفس المستند عليه id مطابق من غير إعادة تحميل.", ex: "<a href=\"#faq\">الأسئلة الشائعة</a>" },
    { term: "mailto", ar: "رابط البريد الإلكتروني", def: "قيمة href=mailto:address بتفتح برنامج البريد الافتراضي برسالة جديدة معنونة للمرسل إليه، وتقبل مستلمين بفاصلة وparams مثل subject.", ex: "href=\"mailto:info@site.com?subject=استفسار\"" },
    { term: "meta", ar: "بيانات المستند الوصفية", def: "عنصر فارغ في <head> بيقدم معلومات للمحركات مش للمستخدم؛ أهم سماته name=keywords أو description مع content.", ex: "<meta name=\"description\" content=\"...\">" },
    { term: "SEO", ar: "تهيئة محركات البحث", def: "تحسين الصفحة لمحركات البحث بالعنوان والوصف والكلمات المفتاحية والمحتوى الجيد والعناصر الدلالية.", ex: "title + meta description + h1 واضح" },
    { term: "W3C Validator", ar: "أداة التحقق من صحة المستند", def: "خدمة W3C Markup Validation Service على validator.w3.org لفحص كود HTML (رفع ملف/URI/كود مباشر) وعرض Errors وWarnings وParse Tree.", ex: "Validate by File Upload" },
    { term: "Table", ar: "الجدول", def: "عنصر <table> بيعرض بيانات في صفوف وأعمدة؛ أقسامه thead وtbody وtfoot، وصفوفه tr، وخلاياه th (عنوان) وtd (بيانات).", ex: "<table><caption>…</caption><tbody>…</tbody></table>" },
    { term: "rowspan / colspan", ar: "دمج الخلايا رأسيًا وأفقيًا", def: "سمات على th أو td بتخلي الخلية تشغل أكتر من صف (rowspan) أو أكتر من عمود (colspan).", ex: "<th colspan=\"4\">عنوان</th>" },
    { term: "Form", ar: "النموذج", def: "عنصر <form> لجمع بيانات المستخدم وإرسالها للسيرفر؛ سمات method (get/post) وaction (عنوان المعالج).", ex: "<form method=\"post\" action=\"save.php\">" },
    { term: "GET / POST", ar: "طريقتا إرسال النموذج", def: "GET بتلحق البيانات بالـ URL وتظهر في شريط العنوان (للبحث والقراءة)؛ POST بترسلها في جسم الطلب (للبيانات الحساسة والتغييرات).", ex: "method=\"post\" لكلمة المرور" },
    { term: "Hidden Input", ar: "الحقل المخفي", def: "<input type=\"hidden\"> مش ظاهر للمستخدم لكن قيمته تُرسل مع النموذج؛ لا يُعتمد عليه للأمان لأنه قابل للتعديل.", ex: "<input type=\"hidden\" name=\"recipient\" value=\"a@b.com\">" },
    { term: "label", ar: "تسمية الحقل", def: "عنصر يوضح للمستخدم الغرض من حقل الإدخال؛ ضغط النص بيركّز على الحقل المرتبط (لف أو for/id) ومفيد لقارئات الشاشة.", ex: "<label for=\"name\">الاسم:</label><input id=\"name\">" },
    { term: "textarea", ar: "منطقة النص متعددة الأسطر", def: "حقل لكتابة نصوص طويلة، rows عدد الأسطر الظاهرة وcols عدد الأعمدة، والقيمة الافتراضية بين الوسمين.", ex: "<textarea name=\"msg\" rows=\"4\" cols=\"36\">…</textarea>" },
    { term: "checkbox / radio", ar: "مربع الاختيار وزر الاختيار", def: "checkbox يسمح باختيار أكثر من خيار (نفس name وقيم value مختلفة)؛ radio يسمح باختيار واحد (نفس name بالضبط لكل الأزرار).", ex: "<input type=\"radio\" name=\"c\" value=\"red\">" },
    { term: "select / option", ar: "القائمة المنسدلة والخيارات", def: "select قائمة منسدلة وأبناؤها option؛ سمة selected بتحدد الاختيار الافتراضي وتُرسل قيمة value للخيار المختار.", ex: "<select name=\"color\"><option value=\"red\">Red</option></select>" },
    { term: "New Input Types", ar: "أنواع الإدخال الجديدة", def: "13 نوع في HTML5: color, date, datetime, datetime-local, email, month, number, range, search, tel, time, url, week وكل نوع له صيغة متوقعة.", ex: "<input type=\"date\"> (yyyy-mm-dd)" },
    { term: "datalist", ar: "قائمة الاقتراحات", def: "عنصر بيوفر اقتراحات لحقل نصي عبر ربط list=\"id\" مع id=\"...\" على datalist؛ المستخدم يقدر يختار أو يكتب قيمة جديدة.", ex: "<input list=\"months\"><datalist id=\"months\"><option value=\"January\">" },
    { term: "placeholder", ar: "النص التوضيحي المؤقت", def: "سمة بتعرض نص إرشادي جوه الحقل يختفي عند التركيز/الكتابة، ومدعومة في 6 أنواع: email, tel, url, search, text, password.", ex: "<input type=\"email\" placeholder=\"name@domain.com\">" },
    { term: "autofocus", ar: "التركيز التلقائي", def: "سمة بتدي التركيز لعنصر إدخال أول ما الصفحة تفتح؛ الأفضل عنصر واحد فقط لكل صفحة/نموذج.", ex: "<input type=\"color\" autofocus>" },
    { term: "required", ar: "الحقل الإلزامي", def: "سمة بتمنع إرسال النموذج لو الحقل فاضي، والتحقق ده بيحصل على جهة العميل في المتصفح.", ex: "<input type=\"email\" required>" },
    { term: "pattern", ar: "نمط التحقق", def: "سمة بتاخد تعبيرًا نمطيًا (Regular Expression) لازم القيمة تطابقه بالكامل، وأشهر استخدام ليها رقم التليفون tel.", ex: "pattern=\"\\d{10}\"" },
    { term: "formnovalidate", ar: "تخطي التحقق للإرسال", def: "سمة على زرار submit بتخلي الإرسال ده يتخطى التحقق الذاتي، زي زرار «حفظ كمسودة».", ex: "<input type=\"submit\" formnovalidate>" },
    { term: "autocomplete", ar: "التكملة التلقائية", def: "سمة on/off بتتحكم في اقتراح القيم المدخلة سابقًا؛ تعطيلها مفيد للحقول الحساسة، ويلزم الحقل name وid.", ex: "autocomplete=\"off\" على كلمة المرور" },
    { term: "Semantic Elements", ar: "العناصر الدلالية", def: "عناصر HTML5 اللي اسمها بيوصف معناها ودورها في الصفحة بدل div العامة: header, nav, main, section, article, aside, footer, figure.", ex: "<nav><ul>…</ul></nav>" },
    { term: "header", ar: "رأس الصفحة أو القسم", def: "منطقة افتتاحية للصفحة أو لقسم/article؛ بتحتوي عادةً على عنوان h1–h6 وشعار وروابط تنقل، وممكن تتكرر في الصفحة.", ex: "<header><h1>موقعي</h1></header>" },
    { term: "nav", ar: "منطقة التنقل", def: "بيجمع روابط التنقل الرئيسية في الموقع، وغالبًا جواه قائمة ul بليها روابط.", ex: "<nav><a href=\"#html\">HTML</a></nav>" },
    { term: "article / section", ar: "مقال / قسم", def: "article محتوى مستقل بذاته يمكن عزله وإعادة نشره (مقال/منشور/تعليق)؛ section قسم من المستند غالبًا له عنوان خاص به.", ex: "<article><section><h2>…</h2></section></article>" },
    { term: "aside / footer", ar: "محتوى جانبي / تذييل", def: "aside محتوى مرتبط لكن منفصل عن المحتوى الرئيسي (شريط جانبي، نبذة عن الكاتب)؛ footer أسفل الصفحة/القسم وفيه حقوق النشر ومعلومات التواصل.", ex: "<footer>&copy; 2026</footer>" },
    { term: "figure / figcaption", ar: "الشكل وتعليقه", def: "figure شكل توضيحي (صورة/رسم/جدول/كود) قابل للنقل، وfigcaption تعليق أو عنوان توضيحي بيتحط أول أو آخر figure.", ex: "<figure><img src=\"a.png\" alt=\"…\"><figcaption>شكل 1</figcaption></figure>" },
    { term: "details / summary", ar: "تفاصيل قابلة للفتح", def: "details بيعرض محتوى مخفيًا قابل للفتح والقفل؛ summary هو العنوان الظاهر لازم يكون أول عنصر جواه، وسمة open بتفتحها افتراضيًا.", ex: "<details><summary>سؤال</summary><p>إجابة</p></details>" },
    { term: "meter / mark / wbr", ar: "قياس / تمييز / فرصة كسر", def: "meter بيعرض قياسًا مرئيًا داخل نطاق (min/max/value)؛ mark بيظلل النص؛ wbr بيحدد مكان كسر الكلمات الطويلة.", ex: "<meter min=\"0\" max=\"54\" value=\"14\">14 من 54</meter>" }
  ];

  const examExtra = [
    q("لو حطيت قائمة نقطية جوه قائمة مرقمة، فين المكان الصح لوسم <ul>؟", ["جوه عنصر <li> تابع للقائمة الأم", "جوه عنصر <ol> مباشرة", "بره <li> وبدون غلاف", "جوه <ul> نفسه"], 0, "القوائم المتداخلة بتتحط جوه <li> مش جوه <ol> أو <ul> مباشرة."),
    q("لو عايز تخلي النص «مهم جدًا» يظهر بخط عريض دلاليًا، تستخدم…", ["<strong>", "<em>", "<mark>", "<sup>"], 0, "<strong> = أهمية عالية وعرض عريض، و<em> = تشديد/ميل."),
    q("أي سمة بتحدد الوجهة (الرابط) لعنصر <a>؟", ["href", "src", "action", "link"], 0, "href = Hypertext Reference، وجهة الرابط."),
    q("للانتقال من رابط لملف PDF في نفس الموقع، تستخدم…", ["<a href=\"file.pdf\">", "<a src=\"file.pdf\">", "<pdf href=\"file.pdf\">", "<link src=\"file.pdf\">"], 0, "سمة href على <a> تقبل مسار صفحة أو ملف."),
    q("أي مما يلي عنصر فارغ (Void) مش محتاج وسم نهاية؟", ["<hr>", "<p>", "<div>", "<section>"], 0, "<hr> و<br> و<img> و<input> و<meta> كلها عناصر فارغة."),
    q("عايز تعرض رمز أكبر من (>) كنص في الصفحة بدون ما يفسره المتصفح كوسم. تستخدم…", ["&amp;gt;", "&amp;lt;", "&amp;amp;", "&amp;copy;"], 0, "&amp;gt; = greater-than، و&amp;lt; = less-than."),
    q("في <meta name=\"keywords\">، الكلمات المفتاحية بتتكتب…", ["مفصولة بفواصل (commas)", "مفصولة بشرطات سالبة", "في سمة value", "جوه وسم </meta>"], 0, "keywords = قائمة كلمات مفصولة بفواصل، والقيمة في content."),
    q("أي عنصر يُستخدم لعنوان الجدول (Table's title)؟", ["<caption>", "<summary>", "<title>", "<figcaption>"], 0, "<caption> جوه table بيعرض العنوان فوق الجدول."),
    q("خلية بيانات عادية في الجدول تُكتب بعنصر…", ["<td>", "<th>", "<tr>", "<caption>"], 0, "<td> = Table Data cell، و<th> لخلية العنوان."),
    q("في النموذج، السمتان method وaction موجودتان على عنصر…", ["<form>", "<input>", "<label>", "<select>"], 0, "method وaction من سمات <form> الأساسية."),
    q("أي نوع إدخال يستخدم للألوان بقيمة Hexadecimal زي #ADD8E6؟", ["<input type=\"color\">", "<input type=\"range\">", "<input type=\"text\">", "<input type=\"month\">"], 0, "color = منتقي ألوان وقيمته كود Hex."),
    q("أي نوع إدخال بيتحقق من شكل عنوان البريد الإلكتروني؟", ["email", "tel", "url", "search"], 0, "email بيتحقق من صيغة البريد (وmultiple تسمح بأكثر من عنوان)."),
    q("سمة formnovalidate تتكتب على…", ["<input type=\"submit\">", "<form> فقط", "<input type=\"hidden\">", "<label>"], 0, "formnovalidate على زرار submit لتخطي التحقق في هذا الإرسال."),
    q("إيه وظيفة عنصر <summary>؟", ["عنوان ظاهر لـ <details> عند الضغط عليه يفتح أو يقفل المحتوى", "عنوان للجدول", "نص مؤقت في الحقل", "ملخص لمحركات البحث"], 0, "summary = العنوان الظاهر لـ details، ولازم يكون أول عنصر جواه."),
    q("سمة dir=\"rtl\" على <html> بتخلّي اتجاه الصفحة…", ["من اليمين إلى الشمال", "من الشمال لليمين", "من أعلى لأسفل", "بدون اتجاه"], 0, "rtl = right-to-left المناسب للعربية."),
    q("أي عنصر دلالي بيجمع روابط التنقل الرئيسية؟", ["<nav>", "<aside>", "<header>", "<figure>"], 0, "nav = منطقة روابط التنقل الرئيسية."),
    q("عايز تحدد وقت وتاريخ منشور بصيغة مفهومة للآلة، تستخدم…", ["<time datetime=\"2026-12-20\">", "<date value=\"2026-12-20\">", "<meta name=\"time\">", "<meter value=\"2026\">"], 0, "time + datetime للتاريخ/الوقت."),
    q("قبل ما تنشر صفحة HTML5، فحص الكود بـ W3C Validator بيساعد على…", ["التأكد من التوافق مع المعايير واكتشاف الأخطاء والتحذيرات", "زيادة سرعة السيرفر", "ضغط الصور", "إنشاء قاعدة بيانات"], 0, "W3C Validator يفحص صحة المستند ويظهر Errors وWarnings وشجرة العناصر."),
    q("أي مجموعة كلها عناصر دلالية لهيكلة الصفحة؟", ["header, nav, main, section, article, aside, footer", "div, span, b, i, u", "font, center, marquee", "table, tr, td, br"], 0, "المجموعة الأولى عناصر HTML5 الدلالية لهيكل الصفحة."),
    q("حقل <input type=\"range\" min=\"0\" max=\"20\" value=\"10\"> بيعرض…", ["شريط تمرير قيمته بين 0 و20 ويبدأ من 10", "زر اختيار واحد", "قائمة منسدلة", "حقل تاريخ"], 0, "range = شريط تمرير محصور بين min وmax."),
    q("أي مما يلي مثال صحيح لعنصر <textarea>؟", ["<textarea rows=\"4\" cols=\"36\">نص</textarea>", "<textarea value=\"نص\">", "<input type=\"textarea\">", "<textarea rows=\"4\" text=\"نص\"/>"], 0, "textarea له وسم نهاية والقيمة الافتراضية بين الوسمين."),
    q("العنصر <mark> بيعرض النص…", ["مظللًا/مميزًا", "عريضًا", "مائلًا", "مشطوبًا"], 0, "mark = نص مميز بخلفية صفراء افتراضيًا.")
  ];

  window.HTML_CONTENT = { meta: meta, units: units, glossary: glossary, examExtra: examExtra };
})();
