/* ============================================================
   CSS3 Quest — Projects + skip-stage question banks
   - مشروع لكل مرحلة (فحص كتابة/كلمات مفتاحية للكود)
   - بنك أسئلة إضافي لامتحان تخطي المرحلة (unit.skipExtra)
   ============================================================ */
(function () {
  "use strict";

  function sx(question, options, answer, explain) {
    return { q: question, options: options, answer: answer, explain: explain };
  }

  const projects = [
    {
      id: "css-u1",
      title: "مشروع المرحلة: ورقة أنماط لصفحة شخصية (الربط والمحددات)",
      brief: "اكتب صفحة HTML5 + CSS لصفحة شخصية قصيرة توضّح فيها طرق الربط الثلاثة والمحددات: اربط ملف styles.css خارجي بـ <link rel=\"stylesheet\" type=\"text/css\" href=\"styles.css\">، وضيف <style type=\"text/css\"> في <head> فيه تعليق CSS /* ... */ وقاعدة محدد عنصر (مثل body أو h1 أو p)، وقاعدة class (تبدأ بنقطة وترتبط بسمة class)، وقاعدة id (تبدأ بـ# وترتبط بسمة id)، وفئة زائفة a:hover بدون مسافة قبل النقطتين. استخدم كمان inline style على عنصر واحد. سلّم كود HTML وCSS.",
      requirements: [
        "<link rel=\"stylesheet\" type=\"text/css\" href=\"styles.css\"> في <head>",
        "<style type=\"text/css\"> في <head> فيه قواعد CSS",
        "تعليق CSS /* ... */",
        "محدد عنصر (body / h1 / p …) لأول مرة بدون نقطة",
        "محدد class .name مع سمة class في HTML",
        "محدد id #name مع سمة id في HTML",
        "فئة زائفة a:hover بدون مسافة",
        "Inline style على عنصر واحد",
        "كتابة التعريفات property: value; بشكل صحيح"
      ],
      checks: [
        { label: "<link> خارجي لملف .css", patterns: ["(?=[\\s\\S]*<link[^>]*rel\\s*=\\s*[\"']?stylesheet)(?=[\\s\\S]*href\\s*=\\s*[\"'][^\"']+\\.css)"] },
        { label: "<style type=\"text/css\"> جوه head", patterns: ["(?=[\\s\\S]*<style[^>]*type\\s*=\\s*[\"']?text/css)(?=[\\s\\S]*<style[\\s\\S]*\\{[\\s\\S]*\\})"] },
        { label: "تعليق CSS /* ... */", patterns: ["/\\*[\\s\\S]*?\\*/"] },
        { label: "محدد عنصر زي p { أو h1 {", patterns: ["(?:^|[\\n}])\\s*(body|html|p|h1|h2|a|ul|li)\\s*\\{"] },
        { label: "محدد class .name مع class=\"...\"", patterns: ["(?=[\\s\\S]*\\.[A-Za-z][\\w-]*\\s*\\{[^}]*\\})(?=[\\s\\S]*class\\s*=\\s*[\"'][^\"']+[\"'])"] },
        { label: "محدد id #name مع id=\"...\"", patterns: ["(?=[\\s\\S]*#[A-Za-z][\\w-]*\\s*\\{[^}]*\\})(?=[\\s\\S]*id\\s*=\\s*[\"'][^\"']+[\"'])"] },
        { label: "فئة زائفة :hover بدون مسافة قبلها", patterns: ["[^\\s]:hover\\s*\\{"] },
        { label: "Inline style على عنصر", patterns: ["style\\s*=\\s*[\"'][^\"']+:[^\"']+[\"']"] },
        { label: "كتابة التعريفات property: value;", patterns: ["[a-z-]+\\s*:\\s*[^;{}]+;"] }
      ]
    },
    {
      id: "css-u2",
      title: "مشروع المرحلة: ورقة تنسيق مقال (ألوان وخطوط ونصوص وتعارض)",
      brief: "اكتب CSS لمقال: اضبط على <body> لونًا وخطًا (font-family بقائمة خطوط تنتهي بعائلة عامة) للاستفادة من الوراثة، واستخدم color بكود Hex أو اسم لون. اجعل عناوين h1 بحجم نسبي (em/%/rem) ووزن bold، وفقرة p عليها text-align: justify وtext-indent وline-height. أزل التسطير من الروابط بـ text-decoration: none وأضف a:hover. اعمل تعارض مقصود على خاصية color بين قاعدة عنصر وقاعدة class وقاعدة id بحيث يظهر أن id أقوى من class الأقوى من العنصر.",
      requirements: [
        "قاعدة body فيها color وfont-family (وراثة)",
        "font-family قائمة تنتهي بعائلة عامة (serif / sans-serif / …)",
        "لون color بـ Hex (#...) أو اسم لون",
        "font-size بوحدة نسبية (em / rem / %)",
        "font-weight (bold / 700…)",
        "text-align: justify أو center/right",
        "text-indent مع line-height",
        "text-decoration: none للروابط",
        "فئة زائفة a:hover",
        "تعارض color بين element وclass وid (id هو الفائز)"
      ],
      checks: [
        { label: "قاعدة body فيها color/font-family (وراثة)", patterns: ["(body|html)\\s*\\{[^}]*(color|font-family|font-size)\\s*:"] },
        { label: "font-family بقائمة تنتهي بعائلة عامة", patterns: ["font-family\\s*:[^;]*(serif|sans-serif|monospace|cursive|fantasy)\\s*;"] },
        { label: "color بـ Hex أو اسم لون", patterns: ["color\\s*:\\s*(#[0-9a-fA-F]{3,6}|[a-zA-Z]+)\\s*;"] },
        { label: "font-size بوحدة نسبية (em/rem/%)", patterns: ["font-size\\s*:\\s*[\\d.]+(em|rem|%)\\s*;"] },
        { label: "font-weight مناسب", patterns: ["font-weight\\s*:\\s*(bold|normal|[1-9]00|lighter|bolder)\\s*;"] },
        { label: "text-align مناسب", patterns: ["text-align\\s*:\\s*(left|right|center|justify)\\s*;"] },
        { label: "text-indent وline-height", patterns: ["(?=[\\s\\S]*text-indent\\s*:\\s*[^;]+;)(?=[\\s\\S]*line-height\\s*:\\s*[^;]+;)"] },
        { label: "text-decoration: none للروابط", patterns: ["text-decoration\\s*:\\s*none"] },
        { label: "فئة زائفة :hover", patterns: [":hover\\s*\\{"] },
        { label: "قاعدة id فيها color (أعلى أولوية)", patterns: ["#[A-Za-z][\\w-]*[^{]*\\{[^}]*color\\s*:"] },
        { label: "قاعدة class فيها color", patterns: ["\\.[A-Za-z][\\w-]*[^{]*\\{[^}]*color\\s*:"] },
        { label: "قاعدة عنصر فيها color", patterns: ["(?:^|[\\n}])\\s*(p|h1|h2|body|a|li|span)\\s*\\{[^}]*color\\s*:"] }
      ]
    },
    {
      id: "css-u3",
      title: "مشروع المرحلة: بطاقة منتج بصندوق وتموضع",
      brief: "اكتب HTML + CSS لبطاقة منتج: حدد width أو max-width للبطاقة، وحشوة padding وإطارًا border بنمط (solid/dashed…)، ووسّط البطاقة أفقيًا بـ margin: 0 auto، واستخدم box-sizing: border-box، وoverflow: hidden أو auto. ضيف شارة «جديد» فوق يمين البطاقة باستخدام position: relative على البطاقة وposition: absolute على الشارة مع top/right وz-index. ضيف صورة للمنتج عليها float: left/right ونص يلتف حولها مع عنصر عليه clear: both. استخدم وحدات نسبية (em أو % أو rem).",
      requirements: [
        "width أو max-width للبطاقة",
        "padding وmargin مع margin: 0 auto للتوسيط",
        "border بنمط (solid / dashed / dotted…)",
        "box-sizing: border-box",
        "overflow: hidden أو auto",
        "position: relative على البطاقة وabsolute على الشارة",
        "top/right (أو bottom/left) مع z-index",
        "float للصورة مع clear: both",
        "وحدات نسبية em أو % أو rem"
      ],
      checks: [
        { label: "width أو max-width محدد", patterns: ["(max-)?width\\s*:\\s*[\\d.]+(px|%|em|rem|vw)\\s*;"] },
        { label: "padding وmargin", patterns: ["(?=[\\s\\S]*padding\\s*:)(?=[\\s\\S]*margin\\s*:)"] },
        { label: "margin: 0 auto للتوسيط", patterns: ["margin\\s*:[^;]*\\bauto\\b"] },
        { label: "border بنمط مناسب", patterns: ["border(-style)?\\s*:[^;]*(solid|dashed|dotted|double|groove|ridge|inset|outset)"] },
        { label: "box-sizing: border-box", patterns: ["box-sizing\\s*:\\s*border-box"] },
        { label: "overflow محدد", patterns: ["overflow\\s*:\\s*(hidden|auto|scroll|visible)"] },
        { label: "position: relative وabsolute معًا", patterns: ["(?=[\\s\\S]*position\\s*:\\s*relative)(?=[\\s\\S]*position\\s*:\\s*absolute)"] },
        { label: "إزاحة top/right/bottom/left مع z-index", patterns: ["(?=[\\s\\S]*(top|right|bottom|left)\\s*:\\s*[^;]+;)(?=[\\s\\S]*z-index\\s*:\\s*-?\\d+)"] },
        { label: "float مع clear", patterns: ["(?=[\\s\\S]*float\\s*:\\s*(left|right))(?=[\\s\\S]*clear\\s*:\\s*(left|right|both))"] },
        { label: "وحدة نسبية (em / % / rem) مستخدمة", patterns: [":\\s*[\\d.]+(em|rem|%)\\s*[;\\s]"] }
      ]
    },
    {
      id: "css-u4",
      title: "مشروع المرحلة: صفحة خلفية وقائمة منسدلة متجاوبة",
      brief: "اكتب HTML + CSS لصفحة موقع صغير: للـbody لون خلفية احتياطي + صورة خلفية background-image url مع background-repeat وbackground-position وbackground-attachment: fixed. اعمل شريط تنقل <nav> فيه قائمة ul (list-style: none) وقائمة فرعية منسدلة مخفية بـ display: none وتظهر عند :hover بـ display: block مع position: absolute وz-index. ضيف @media print بتحسينات الطباعة (خلفية بيضاء وخطوط serif وإخفاء التنقل)، و@media query تفحص max-width/min-width أو orientation، وضيف <meta name=\"viewport\"> في HTML، واستخدم وحدات نسبية.",
      requirements: [
        "background-color احتياطي + background-image: url(...)",
        "background-repeat وbackground-position",
        "background-attachment: fixed (أو scroll)",
        "قائمة ul بـ list-style: none",
        "قائمة فرعية مخفية بـ display: none",
        "ظهورها عند li:hover بـ display: block",
        "position: absolute للقائمة الفرعية",
        "@media print (خلفية بيضاء / serif / إخفاء عناصر)",
        "@media (...) فيها max-width أو min-width أو orientation",
        "meta viewport في HTML",
        "وحدات نسبية em أو %"
      ],
      checks: [
        { label: "background-image: url(...)", patterns: ["background(-image)?\\s*:[^;]*url\\("] },
        { label: "background-color احتياطي", patterns: ["background(-color)?\\s*:\\s*(#[0-9a-fA-F]{3,6}|rgb|[a-zA-Z]+)"] },
        { label: "background-repeat مناسب", patterns: ["background(-repeat)?\\s*:\\s*(no-repeat|repeat-x|repeat-y|repeat)"] },
        { label: "background-position مناسب", patterns: ["background(-position)?\\s*:[^;]*(center|top|bottom|left|right|[\\d.]+(px|%|em))"] },
        { label: "background-attachment: fixed/scroll", patterns: ["background(-attachment)?\\s*:\\s*(fixed|scroll)"] },
        { label: "list-style: none للقائمة", patterns: ["list-style(-type)?\\s*:\\s*none"] },
        { label: "القائمة الفرعية مخفية display: none", patterns: ["display\\s*:\\s*none"] },
        { label: "تظهر عند :hover بـ display: block", patterns: [":hover[^{]*\\{[^}]*display\\s*:\\s*block"] },
        { label: "position: absolute للقائمة الفرعية", patterns: ["position\\s*:\\s*absolute"] },
        { label: "@media print فيه تحسينات طباعة", patterns: ["@media[^{]*print[^{]*\\{[\\s\\S]{0,1200}?(white|#fff|serif|display\\s*:\\s*none)"] },
        { label: "@media query فيها max-width/min-width أو orientation", patterns: ["@media[^{]*\\((max-width|min-width|max-height|min-height|orientation|max-device-width|min-device-width)\\s*[:)]"] },
        { label: "meta viewport في HTML", patterns: ["<meta[^>]*name\\s*=\\s*[\"']?viewport"] },
        { label: "وحدة نسبية (em / % / rem)", patterns: [":\\s*[\\d.]+(em|rem|%)\\s*[;\\s]"] }
      ]
    }
  ];

  const SKIP_EXTRA = {
    "css-u1": [
      sx("في CSS، الفرق بين Embedded Style Sheets وExternal Style Sheets إن…", ["Embedded داخل <style> في صفحة واحدة، وExternal ملف .css منفصل يخدم عدة صفحات", "Embedded ملف خارجي وExternal داخل الصفحة", "الاتنين نفس الشيء", "External مش بيستخدم <link>"], 0, "Embedded في head لصفحة واحدة، وExternal ملف .css منفصل."),
      sx("لو حابب تغير شكل الموقع كله (ثيم جديد) بأقل مجهود، الأفضل…", ["ملف CSS خارجي واحد مربوط بكل الصفحات", "Inline style على كل عنصر في كل صفحة", "ورقة أنماط لكل صفحة", "إعادة كتابة HTML"], 0, "External CSS + Skinning = تعديل مظهر الموقع من مكان واحد."),
      sx("في محدد <p class=\"intro\">، أفضل طريقة لتنسيق هذا العنصر تحديدًا من غير باقي الفقرات…", [".intro { ... }", "p { ... }", "#intro { ... }", "intro { ... }"], 0, "class selector يبدأ بنقطة ويستهدف class=\"intro\"."),
      sx("أي مما يلي يصف أولوية المحددات من الأقوى للأضعف (في أنماط المؤلف)؟", ["Inline ثم ID ثم Class ثم Element", "Element ثم Class ثم ID ثم Inline", "Class ثم ID ثم Inline ثم Element", "كلهم متساوون"], 0, "Inline > ID > Class > Element."),
      sx("عايز تطبق نفس التنسيق على فقرات h2 وh3 كلها. تستخدم…", ["h2, h3 { ... } (محددات مجموعة بفاصلة)", "h2 h3 { ... }", ".h2, .h3 { ... }", "#h2, #h3 { ... }"], 0, "الفاصلة بين المحددات تجمعهم في قاعدة واحدة."),
      sx("أي كود CSS صحيح لإزالة التسطير عن كل الروابط؟", ["a { text-decoration: none; }", "a { text-decoration: underline; }", "a { text: none; }", "a { font-decoration: none; }"], 0, "text-decoration: none على a."),
      sx("في ملف CSS، أي مما يلي تعليق صالح؟", ["/* ملاحظة */", "<!-- ملاحظة -->", "// ملاحظة", "-- ملاحظة"], 0, "تعليقات CSS بين /* و*/."),
      sx("لو كتبت في <style> القاعدة .note { color: red; } بدون تعريف class=\"note\" في HTML، يحصل إيه؟", ["القاعدة موجودة لكن مش هتطبق على أي عنصر", "المتصفح يعرض خطأ ويوقف الصفحة", "كل الفقرات تبقى حمراء", "القاعدة تتحول لمحدد id"], 0, "لازم عنصر يحمل class=\"note\" ليطبق عليه المحدد.")
    ],
    "css-u2": [
      sx("أي مما يلي من الخصائص الوراثية اللي تنتقل من body للأبناء تلقائيًا؟", ["color وfont-family", "margin وpadding", "border وwidth", "background-color وheight"], 0, "اللون والخطوط تتوارث، أما خصائص الصناديق فمش بتتوارث."),
      sx("لو عايز تبعت اللون الأحمر لكل النصوص في الصفحة بأقل كود، تحط color: red على…", ["body", "كل فقرة p لوحدها", "كل span لوحدها", "كل حقل input"], 0, "الوراثة من body بتوصل لكل الأبناء."),
      sx("أي قيمة لـ font-family مناسبة كضمان أخير بعد خطوط محددة؟", ["sans-serif", "Arial", "Tahoma", "\"Times New Roman\""], 0, "sans-serif عائلة عامة، والباقي خطوط محددة."),
      sx("عايز تخلي كل الروابط بدون خط تحت، إلا لما الماوس يمر عليها يظهر الخط. الترتيب الصح…", ["a { text-decoration: none; } ثم a:hover { text-decoration: underline; }", "a:hover { text-decoration: none; } ثم a { text-decoration: underline; }", "a { text-decoration: underline; } فقط", "a:hover { text-decoration: none; } فقط"], 0, "نلغي التسطير افتراضيًا ونرجعه في حالة hover."),
      sx("في صفحة عربية RTL، أي محاذاة تناسب نص مقال طويل؟", ["text-align: justify مع text-indent", "text-align: left فقط", "text-align: center لكل الفقرات", "text-align: overline"], 0, "justify + text-indent للفقرات الطويلة، وتبدأ من اليمين تلقائيًا في RTL."),
      sx("أي مما يلي يُستخدم لتظليل/تمييز كلمة في نص عادي؟", ["<mark>", "<strong>", "<em>", "<del>"], 0, "mark = تمييز بخلفية صفراء افتراضيًا (دلالي)."),
      sx("لو عندك قاعدتان بنفس الأولوية (نفس نوع المحدد) وبنفس الخاصية، مين اللي يفوز؟", ["القاعدة الأحدث في الترتيب داخل CSS", "القاعدة الأقدم دايمًا", "القاعدة اللي فيها Hex", "الاتنين مع بعض"], 0, "عند تساوي الأولوية، الأحدث في الترتيب هو اللي يطبق."),
      sx("ليه يُفضل تحديد حجم العناوين بـ em أو % بدل pt؟", ["لأنها تتكيف مع حجم الخط اللي اختاره المستخدم", "لأن pt غير مدعومة في CSS3", "لأن em أسرع في العرض", "لأن pt تمنع تغيير الألوان"], 0, "الوحدات النسبية تحترم إعدادات المستخدم والوصول.")
    ],
    "css-u3": [
      sx("لو حابب تحافظ على عرض إجمالي ثابت للكارت مع وجود padding وborder، تستخدم…", ["box-sizing: border-box", "box-sizing: content-box", "overflow: visible", "display: inline"], 0, "border-box بتضم الحشوة والإطار جوه العرض المحدد."),
      sx("أي خاصية لازم تضعها على العنصر الأب لو عايز عنصرًا بداخله بـ position: absolute يتموضع بالنسبة له؟", ["position: relative (أو غير static)", "overflow: hidden", "float: none", "z-index: -1"], 0, "الأب يكون positioned مرجع للابن المطلق."),
      sx("في تخطيط فيه عمود جانبي عائم، إزاي تخلي الفوتر يبدأ أسفل العمود العائم وما يتداخلش معاه؟", ["clear: both على الفوتر", "float: left على الفوتر", "z-index: 999", "position: static"], 0, "clear: both بتنزل العنصر تحت كل العائمين."),
      sx("لو استخدمت font-size: 2em على عنصر جوه عنصر أب حجم خطه 14px، يكون حجم خط الابن…", ["28px", "16px", "14px", "2px"], 0, "2em = ضعف حجم خط الأب = 28px."),
      sx("أي مما يلي وحدة مطلقة لا تتأثر بتمدد الشاشة؟", ["cm", "em", "%", "rem"], 0, "cm مطلقة، أما em/%/rem فنسبية."),
      sx("عايز تخلي صورة تعوم يمين الفقرة والنص يحيط بيها على اليسار في صفحة عربية RTL. الأنسب…", ["float: right على الصورة", "float: left على الصورة", "clear: right على الصورة", "position: fixed على الصورة"], 0, "في RTL يمين الصفحة هو بداية السطر، فـ float: right."),
      sx("لو حطيت على عنصر width: 100%، padding: 20px، border: 2px solid، بالوضع الافتراضي content-box، إيه اللي يحصل؟", ["العرض الكلي يصبح أكبر من 100% فيسبب تمرير أفقي", "العرض الكلي يفضل 100% بالضبط", "المتصفح يحذف الحشوة", "العنصر يختفي"], 0, "content-box بيضيف الحشوة والإطار فوق 100%، والحل box-sizing: border-box."),
      sx("أي مما يلي مثال صحيح لدمج التوسيط الأفقي مع عرض محدد؟", ["width: 600px; margin: 0 auto;", "width: 600px; text-align: center;", "text-align: center; height: 600px;", "margin: auto 0;"], 0, "margin: 0 auto مع width معروف بيوسّط البلوك.")
    ],
    "css-u4": [
      sx("لخلفية صفحة تتحرك مع التمرير (الافتراضي) نستخدم background-attachment:…", ["scroll", "fixed", "center", "repeat"], 0, "scroll = تتحرك مع الصفحة عند التمرير."),
      sx("في قائمة منسدلة CSS فقط، ليه بنحط القائمة الفرعية position: absolute؟", ["عشان تطلع فوق المحتوى من غير ما تزقّ العناصر التانية", "عشان تخفيها دائمًا", "عشان تمنع hover", "عشان تحويلها لجدول"], 0, "absolute بيخرجها من التدفق فتظهر متراكبة فوق المحتوى."),
      sx("عايز تطبع صفحة مقال ويختفي منها شريط التنقل والإعلانات. تكتب…", ["@media print { nav, .ads { display: none; } }", "@media screen { nav { display: none; } }", "nav { display: none; } لكل الوسائط", "clear: both على nav"], 0, "إخفاء عناصر غير المفيدة للطباعة داخل @media print."),
      sx("ليه بنستخدم @media print اللون الأسود وخلفية بيضاء وخط serif؟", ["لتوفير الحبر ووضوح القراءة على الورق", "لأن الشاشات لا تدعم الألوان", "لأن الطباعة لا تدعم sans-serif نهائيًا", "لأنه يسرع الإنترنت"], 0, "تحسينات الطباعة: وضوح على الورق وتوفير الحبر."),
      sx("أي استعلام Media Query يطبق على الشاشات اللي عرضها 768px أو أقل؟", ["@media screen and (max-width: 768px)", "@media screen and (min-width: 768px)", "@media print and (width: 768px)", "@media (orientation: 768px)"], 0, "max-width: 768px = 768 فأقل."),
      sx("لو عايز تصميم يبدأ للموبايل ثم يكبر على الشاشات الأكبر، تستخدم أسلوب…", ["Mobile-first بـ min-width", "Desktop-first بـ max-width فقط", "float لكل العناصر", "fixed لكل العناصر"], 0, "Mobile-first: قواعد الأساس للموبايل ثم min-width للشاشات الأكبر."),
      sx("أي مما يلي يساعد المتصفح على عرض الصفحة بعرض جهاز الموبايل الفعلي؟", ["<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "<meta charset=\"utf-8\">", "<meta name=\"keywords\">", "viewport: device; في CSS"], 0, "viewport meta ضروري التصميم المتجاوب."),
      sx("قائمة ul فيها قائمة فرعية ul. إزاي تخفي الفرعية في البداية وتظهرها لما الماوس على li؟", ["nav ul ul { display: none; } ثم nav li:hover > ul { display: block; }", "nav ul ul { display: block; } ثم nav li:hover > ul { display: none; }", "nav ul { visibility: none; }", "nav li:hover { display: none; }"], 0, "none للفرعية ثم block عند hover.")
    ]
  };

  if (window.CSS_CONTENT) {
    window.CSS_CONTENT.units.forEach(function (u) {
      if (SKIP_EXTRA[u.id]) u.skipExtra = SKIP_EXTRA[u.id];
    });
  }

  const base = window.UNIT_ASSESSMENTS;
  if (!base) return;
  base.projects.push.apply(base.projects, projects);
  base.forUnit = function (unitId) {
    return base.projects.find(function (p) { return p.id === unitId; }) || null;
  };
})();
