/* ============================================================
   HTML5 Quest — Projects + skip-stage question banks
   - مشروع لكل مرحلة (فحص كتابة/كلمات مفتاحية)
   - بنك أسئلة إضافي لامتحان تخطي المرحلة (unit.skipExtra)
   ============================================================ */
(function () {
  "use strict";

  function sx(question, options, answer, explain) {
    return { q: question, options: options, answer: answer, explain: explain };
  }

  const projects = [
    {
      id: "html-u1",
      title: "مشروع المرحلة: صفحة تعريفية شخصية بـ HTML5",
      brief: "اكتب مستند HTML5 كامل لصفحة تعريفية عن نفسك أو عن موقع تعليمي. لازم المستند يبدأ بـ DOCTYPE ويحتوي على html بـ lang=\"ar\" وdir=\"rtl\"، وhead فيه charset=\"utf-8\" وtitle وmeta description أو keywords، وbody فيه عنوان h1 ثم h2، فقرة فيها strong أو em، قائمة ul أو ol، رابط خارجي (http/https) ورابط داخلي (#id) مع id على القسم المستهدف ورابط mailto، ورمز خاص (مثل &amp;nbsp; أو &amp;copy;) وتعليق HTML. سلّم الكود كامل.",
      requirements: [
        "<!DOCTYPE html> في أول المستند",
        "عنصر <html> عليه lang=\"ar\" وdir=\"rtl\"",
        "<head> فيه <meta charset=\"utf-8\"> و<title> و<meta name=\"description\"> أو \"keywords\"",
        "عنوان h1 ثم h2 وفقرة فيها <strong> أو <em>",
        "قائمة <ul> أو <ol> فيها عنصر <li>",
        "رابط خارجي href=\"http...\" ورابط داخلي href=\"#id\" مع id + رابط mailto:",
        "رمز خاص (&amp;nbsp; أو &amp;copy; أو &amp;lt;) وتعليق <!-- -->",
        "وسوم مقفولة صح وتداخل سليم"
      ],
      checks: [
        { label: "DOCTYPE موجود", patterns: ["<!DOCTYPE\\s+html"] },
        { label: "لغة عربية lang=\"ar\"", patterns: ["lang\\s*=\\s*[\"']?ar\\b"] },
        { label: "اتجاه من اليمين dir=\"rtl\"", patterns: ["dir\\s*=\\s*[\"']?rtl\\b"] },
        { label: "<meta charset=\"utf-8\">", patterns: ["charset\\s*=\\s*[\"']?utf-8"] },
        { label: "<title> في الـhead", patterns: ["<title[\\s>]"] },
        { label: "meta description أو keywords", patterns: ["name\\s*=\\s*[\"']?(description|keywords)[\"']"] },
        { label: "عنوان h1 ثم h2", patterns: ["<h1[\\s>][\\s\\S]*<h2[\\s>]"] },
        { label: "نص <strong> أو <em>", patterns: ["<(strong|em)[\\s>]"] },
        { label: "قائمة ul/ol فيها <li>", patterns: ["<(ul|ol)[\\s>][\\s\\S]*<li[\\s>]"] },
        { label: "رابط خارجي http/https", patterns: ["href\\s*=\\s*[\"']https?://"] },
        { label: "رابط داخلي href=\"#id\"", patterns: ["href\\s*=\\s*[\"']#[A-Za-z][\\w-]*"] },
        { label: "سمة id على قسم مستهدف", patterns: ["id\\s*=\\s*[\"'][A-Za-z][\\w-]*[\"']"] },
        { label: "رابط بريد mailto:", patterns: ["mailto:[^\"'\\s]+@"] },
        { label: "رمز خاص (&nbsp; / &copy; / &lt;…)", patterns: ["&(nbsp|copy|lt|gt|amp|#[0-9]+|#x[0-9a-fA-F]+);"] },
        { label: "تعليق HTML <!-- -->", patterns: ["<!--[\\s\\S]*-->"] }
      ]
    },
    {
      id: "html-u2",
      title: "مشروع المرحلة: صفحة تواصل وجدول مقارنة بـ HTML5",
      brief: "اكتب صفحة HTML5 فيها جدول مقارنة كامل بين منتجين أو ميزتين: استخدم <table> مع <caption> و<thead> و<tbody> و<tfoot> و<tr> و<th> و<td>، واستخدم دمج خلايا واحد على الأقل (rowspan أو colspan). ضيف قسم تواصل فيه رابط mailto مع <em>، وقائمة روابط داخلية href=\"#id\" تقفز لأقسام لها id، و<meta name=\"keywords\"> أو \"description\" في الـhead، وتعليق يوضح الجدول.",
      requirements: [
        "جدول <table> مع <caption> للعنوان",
        "أقسام الجدول: <thead> و<tbody> و<tfoot>",
        "صفوف <tr> وخلايا عناوين <th> وبيانات <td>",
        "دمج خلايا بـ rowspan أو colspan بشكل صحيح",
        "رابط بريد mailto: ونص <em> أو <strong>",
        "روابط داخلية href=\"#id\" مع id على الأقسام المستهدفة",
        "<meta name=\"keywords\" أو \"description\"> في <head>",
        "تعليق يوضح الجدول"
      ],
      checks: [
        { label: "جدول <table>", patterns: ["<table[\\s>]"] },
        { label: "عنوان الجدول <caption>", patterns: ["<caption[\\s>]"] },
        { label: "أقسام الجدول thead وtbody وtfoot", patterns: ["(?=[\\s\\S]*<thead[\\s>])(?=[\\s\\S]*<tbody[\\s>])(?=[\\s\\S]*<tfoot[\\s>])"] },
        { label: "صفوف tr وخلايا th وtd", patterns: ["(?=[\\s\\S]*<tr[\\s>])(?=[\\s\\S]*<th[\\s>])(?=[\\s\\S]*<td[\\s>])"] },
        { label: "دمج خلايا rowspan أو colspan", patterns: ["(rowspan|colspan)\\s*=\\s*[\"']?\\d+"] },
        { label: "رابط بريد mailto:", patterns: ["mailto:[^\"'\\s]+@"] },
        { label: "نص <em> أو <strong>", patterns: ["<(em|strong)[\\s>]"] },
        { label: "رابط داخلي href=\"#id\"", patterns: ["href\\s*=\\s*[\"']#[A-Za-z][\\w-]*"] },
        { label: "سمة id على قسم مستهدف", patterns: ["id\\s*=\\s*[\"'][A-Za-z][\\w-]*[\"']"] },
        { label: "meta keywords أو description", patterns: ["name\\s*=\\s*[\"']?(keywords|description)[\"']"] },
        { label: "تعليق يوضح الجدول", patterns: ["<!--[\\s\\S]*-->"] }
      ]
    },
    {
      id: "html-u3",
      title: "مشروع المرحلة: نموذج تسجيل ذكي بـ HTML5",
      brief: "اكتب نموذج <form> لتسجيل في حدث أو دورة. لازم method=\"post\" وaction، وكل حقل له <label> مرتبط (for/id أو ملفوف). استخدم حقول text وemail وpassword مع required على واحد على الأقل، وحقل tel عليه pattern وplaceholder، ونوع إدخال جديد واحد على الأقل من (color, date, number, range, week…)، وdatalist مربوط بـ list، ومجموعة radio، وcheckbox، وtextarea، وselect فيه option محدد بـ selected، وأزرار submit وreset، وسمة autocomplete.",
      requirements: [
        "<form method=\"post\" action=\"...\">",
        "<label> مرتبط بالحقل (for/id أو لف الحقل)",
        "حقول text وemail وpassword مع required",
        "حقل tel مع placeholder وpattern",
        "نوع جديد واحد على الأقل (color/date/number/range/week/url…)",
        "datalist مع id و<input list=\"...\">",
        "radio + checkbox",
        "textarea وselect/option مع selected",
        "زرا submit وreset وسمة autocomplete"
      ],
      checks: [
        { label: "form فيه method=\"post\" وaction", patterns: ["(?=[\\s\\S]*<form[\\s>])(?=[\\s\\S]*method\\s*=\\s*[\"']?post)(?=[\\s\\S]*action\\s*=\\s*[\"'][^\"']+[\"'])[\\s\\S]*</form>"] },
        { label: "label مرتبط بـfor/id أو ملفوف حول الحقل", patterns: ["<label[^>]*for\\s*=\\s*[\"']?[A-Za-z]", "<label[^>]*>[^<]*<input"] },
        { label: "حقول email وpassword وrequired", patterns: ["(?=[\\s\\S]*type\\s*=\\s*[\"']?email)(?=[\\s\\S]*type\\s*=\\s*[\"']?password)(?=[\\s\\S]*\\brequired\\b)"] },
        { label: "حقل tel مع pattern وplaceholder", patterns: ["(?=[\\s\\S]*type\\s*=\\s*[\"']?tel)(?=[\\s\\S]*pattern\\s*=\\s*[\"'][^\"']+[\"'])(?=[\\s\\S]*placeholder\\s*=\\s*[\"'][^\"']+[\"'])"] },
        { label: "نوع إدخال جديد (color/date/number/range…)", patterns: ["type\\s*=\\s*[\"']?(color|date|datetime-local|month|number|range|time|week|url)[\"']?[\\s/>]"] },
        { label: "datalist مع id وlist", patterns: ["(?=[\\s\\S]*<datalist[^>]*id\\s*=\\s*[\"']?[A-Za-z])(?=[\\s\\S]*\\blist\\s*=\\s*[\"']?[A-Za-z])"] },
        { label: "radio وcheckbox", patterns: ["(?=[\\s\\S]*type\\s*=\\s*[\"']?radio)(?=[\\s\\S]*type\\s*=\\s*[\"']?checkbox)"] },
        { label: "textarea وselect مع option محدد selected", patterns: ["(?=[\\s\\S]*<textarea[\\s>])(?=[\\s\\S]*<select[\\s>])(?=[\\s\\S]*<option[^>]*\\bselected\\b)"] },
        { label: "زرا submit وreset", patterns: ["(?=[\\s\\S]*type\\s*=\\s*[\"']?submit)(?=[\\s\\S]*type\\s*=\\s*[\"']?reset)"] },
        { label: "سمة autocomplete", patterns: ["autocomplete\\s*=\\s*[\"']?(on|off)[\"']?"] }
      ]
    },
    {
      id: "html-u4",
      title: "مشروع المرحلة: صفحة مقال دلالية كاملة",
      brief: "اكتب صفحة HTML5 دلالية لمقال أو درس. استخدم <header> لرأس الصفحة مع <nav> فيه روابط تنقل، و<main> جواه <article> مستقل، وجواه <header> فيه h1 و<time datetime=\"...\">، وأقسام <section> بعناوين h2/h3، ومخطط <figure> مع <img alt> و<figcaption>، ومحتوى جانبي <aside>، و<footer> فيه حقوق النشر و<address>. ضيف تفاصيل قابلة للفتح <details>/<summary>، وعنصر <meter min max value>، واستخدم <mark> و<wbr> في النص.",
      requirements: [
        "<header> للصفحة و<footer> فيه <address>",
        "<nav> فيه روابط تنقل <a>",
        "<main> و<article> مستقل",
        "<section> بعناوين h1/h2/h3 وترتيب عناوين منطقي",
        "<figure> فيه <img alt> و<figcaption>",
        "<aside> للمحتوى الجانبي",
        "<time datetime=\"...\"> للتاريخ",
        "<details> مع <summary>",
        "<meter min/max/value>",
        "<mark> و<wbr>"
      ],
      checks: [
        { label: "header وfooter", patterns: ["(?=[\\s\\S]*<header[\\s>])(?=[\\s\\S]*<footer[\\s>])"] },
        { label: "nav فيه رابط <a>", patterns: ["<nav[\\s>][\\s\\S]*?<a\\s"] },
        { label: "main وarticle", patterns: ["(?=[\\s\\S]*<main[\\s>])(?=[\\s\\S]*<article[\\s>])"] },
        { label: "عنوان h1 موجود", patterns: ["<h1[\\s>]"] },
        { label: "section بعناوين h2/h3", patterns: ["(?=[\\s\\S]*<section[\\s>])(?=[\\s\\S]*<h2[\\s>])(?=[\\s\\S]*<h3[\\s>])"] },
        { label: "figure فيه img بـ alt وfigcaption", patterns: ["(?=[\\s\\S]*<figure[\\s>])(?=[\\s\\S]*<figcaption[\\s>])(?=[\\s\\S]*<img[^>]*\\balt\\s*=\\s*[\"'][^\"']+[\"'])"] },
        { label: "aside للمحتوى الجانبي", patterns: ["<aside[\\s>]"] },
        { label: "footer فيه <address>", patterns: ["(?=[\\s\\S]*<footer[\\s>][\\s\\S]*?<address[\\s>])"] },
        { label: "time مع datetime", patterns: ["<time[^>]*datetime\\s*=\\s*[\"'][^\"']+[\"']"] },
        { label: "details وsummary", patterns: ["(?=[\\s\\S]*<details[\\s>])(?=[\\s\\S]*<summary[\\s>])"] },
        { label: "meter مع min وmax وvalue", patterns: ["<meter[^>]*min\\s*=[^>]*max\\s*=[^>]*value\\s*=|<meter[^>]*value\\s*=[^>]*max\\s*=[^>]*min\\s*=|(?=[\\s\\S]*<meter[\\s>])(?=[\\s\\S]*<meter[^>]*min\\s*=)(?=[\\s\\S]*<meter[^>]*max\\s*=)(?=[\\s\\S]*<meter[^>]*value\\s*=)"] },
        { label: "mark وwbr", patterns: ["(?=[\\s\\S]*<mark[\\s>])(?=[\\s\\S]*<wbr\\s*/?>)"] }
      ]
    }
  ];

  const SKIP_EXTRA = {
    "html-u1": [
      sx("أي وسم يُستخدم لكتابة تعليق طويل متعدد الأسطر في HTML5؟", ["<!-- تعليق -->", "/* تعليق */", "// تعليق", "# تعليق"], 0, "تعليقات HTML بين <!-- و-->."),
      sx("لإضافة تعليق قصير ملتصق بآخر سطر في الكود نستخدم…", ["<!-- تعليق -->", "// تعليق", "/* تعليق */", "<!-- تعليق --!>"], 0, "HTML بتستخدم <!-- --> فقط."),
      sx("العنصر اللي لازم يكون جوه <head> ويظهر في شريط تبويب المتصفح هو…", ["<title>", "<h1>", "<header>", "<meta name=\"title\">"], 0, "<title> عنوان المستند في شريط التبويب."),
      sx("لو حطيت <title> جوه <body> بدل <head>…", ["ده غلط لأن title من عناصر head", "ده صحيح ومطلوب", "المتصفح يعرضه كعنوان h1", "يحذف الصفحة كلها"], 0, "title لازم يكون جوه head."),
      sx("أي مما يلي يمثل ترتيب فتح وإغلاق صحيح (تداخل سليم)؟", [
        "<ul><li><strong>عنصر</strong></li></ul>",
        "<ul><li><strong>عنصر</li></strong></ul>",
        "<li><ul>عنصر</strong></li></ul>",
        "<ul><li>عنصر</ul></li>"
      ], 0, "آخر وسم اتفتح أول وسم يتقفل."),
      sx("الرموز الخاصة اللي ليها معنى في HTML (زي < و>) لو عايز تعرضها كنص عادي…", ["تكتبها كمراجع كيانات مثل &lt; و&gt;", "تكتبها كما هي والمتصفح يفهمها", "تحطها جوه <style>", "تستخدم <br>"], 0, "&lt; و&gt; لعرض < و> كنص."),
      sx("الغرض من <em> و<strong> هو…", ["إبراز معنى النص (تشديد/أهمية) مش مجرد شكل", "ضبط أبعاد الصفحة", "إنشاء قوائم", "ربط ملفات CSS"], 0, "دلالة النص: em=emphasis، strong=أهمية قوية."),
      sx("أي مما يلي مثال صحيح لسمة HTML؟", ["href=\"page.html\"", "href==page", "href: page.html", "href(page)"], 0, "السمة = name=\"value\" جوه وسم البداية.")
    ],
    "html-u2": [
      sx("في <table>، إذا أردنا عنوانًا للجدول يظهر فوقه نستخدم…", ["<caption>", "<figcaption>", "<title>", "<summary>"], 0, "caption جوه table لعنوان الجدول."),
      sx("العنصر اللي بيجمع خلايا رأس الأعمدة (Column headers) هو…", ["<thead>", "<tbody>", "<tfoot>", "<tr>"], 0, "thead يحتوي على th للعناوين."),
      sx("العنصر <tfoot> مكانه الطبيعي في الكود غالبًا…", ["قبل <tbody> وقد يظهر في أسفل الجدول", "بعد <body>", "جوه <caption>", "جوه <th>"], 0, "tfoot يمكن كتابته قبل tbody ويُعرض في الأسفل."),
      sx("خلايا <th> بتظهر افتراضيًا…", ["بخط عريض وفي منتصف الخلية", "بخط عادي ومحاذاة لليمين فقط", "بدون أي نص", "كصور مصغرة"], 0, "th = table header، عريض ومتوسط افتراضيًا."),
      sx("ما الفرق بين rowspan وcolspan؟", ["rowspan تدمج صفوفًا رأسيًا وcolspan تدمج أعمدة أفقيًا", "العكس تمامًا", "الاتنين لدمج الصور", "rowspan للعناوين فقط"], 0, "rowspan = صفوف، colspan = أعمدة."),
      sx("في جدول أكثر تعقيدًا، إذا كانت خلية واحدة تدمج 3 صفوف ستكتب…", ["<td rowspan=\"3\">", "<td colspan=\"3\">", "<td span=\"3\">", "<tr rowspan=\"3\">"], 0, "دمج 3 صفوف = rowspan=\"3\" على td أو th."),
      sx("الرابط mailto هو الرابط الذي…", ["يفتح برنامج البريد الافتراضي برسالة معنونة للمستلم", "يفتح صفحة جديدة في نافذة", "ينزّل ملف PDF", "ينتقل لقسم داخل الصفحة"], 0, "mailto: يفتح إيميل جاهز في برنامج البريد."),
      sx("للقفز لفقرة تحمل id=\"faq\" في نفس الصفحة نستخدم…", ["href=\"#faq\"", "href=\"faq\"", "src=\"#faq\"", "action=\"#faq\""], 0, "href=\"#id\" هو الرابط الداخلي."),
      sx("عنصر <meta> الفارغ: ما السمتان الأساسيتان للمعلومات الوصفية؟", ["name وcontent", "href وsrc", "id وclass", "method وaction"], 0, "name يحدد نوع المعلومة وcontent قيمتها.")
    ],
    "html-u3": [
      sx("في نموذج <form method=\"get\">، أين تظهر بيانات الإدخال؟", ["ملحقة بعنوان URL", "في جسم الطلب فقط", "في localStorage", "في ملف CSS"], 0, "GET تلحق البيانات بـ URL كـ query string."),
      sx("لأي نوع بيانات مناسب استخدام method=\"post\"؟", ["كلمات المرور والبيانات الحساسة والتعديلات", "روابط البحث القابلة للمشاركة", "عرض صفحة بسيطة", "تحميل CSS"], 0, "POST للبيانات الحساسة والتغييرات."),
      sx("زر <input type=\"reset\"> في النموذج يقوم بـ…", ["إعادة الحقول إلى قيمها الافتراضية", "إرسال البيانات", "مسح الصفحة من كل شيء", "إعادة تحميل الصفحة من السيرفر"], 0, "reset يعيد قيم الحقول الافتراضية."),
      sx("لجعل إدخال المستخدم غير مرئي أثناء الكتابة في حقل كلمة مرور نستخدم…", ["type=\"password\"", "type=\"hidden\"", "type=\"email\"", "type=\"search\""], 0, "password تُخفي المدخل بنقط/نجوم."),
      sx("في مجموعة radio buttons، جميع الأزرار يجب أن تتشارك في…", ["نفس الـ name وقيم value مختلفة", "نفس الـ value وأسماء مختلفة", "نفس الـ id", "نفس الـ placeholder"], 0, "نفس name = اختيار واحد فقط."),
      sx("أي عنصر يُنشئ قائمة منسدلة للاختيار من عدة خيارات؟", ["<select> مع <option>", "<datalist> فقط", "<textarea>", "<input type=\"text\">"], 0, "select/option قائمة منسدلة."),
      sx("النوع الجديد <input type=\"week\"> يتوقع قيمة بصيغة…", ["yyyy-Wnn", "yyyy-mm-dd", "hh:mm", "mm/yyyy"], 0, "week = سنة وأسبوع yyyy-Wnn."),
      sx("نوع الإدخال الذي يمنع الخروج عن النطاق min/max عن طريق شريط تمرير هو…", ["range", "number", "tel", "url"], 0, "range = شريط تمرير محصور بين min وmax."),
      sx("أي خاصية يجب استخدامها على حقل لإظهار اقتراحات أثناء الكتابة مع السماح بقيمة جديدة؟", ["<datalist> مربوط بـ list", "<select> فقط", "type=\"range\"", "<textarea>"], 0, "datalist اقتراحات اختيارية غير ملزمة."),
      sx("لجعل الحقل إلزاميًا قبل إرسال النموذج نستخدم السمة…", ["required", "placeholder", "autofocus", "selected"], 0, "required = لا يُرسل النموذج والحقل فارغ."),
      sx("عايز تمنع التحقق الذاتي عند الضغط على زرار submit معين (مثل حفظ كمسودة). تستخدم…", ["formnovalidate على الزرار", "required على النموذج", "novalidate على كل حقل", "type=\"hidden\""], 0, "formnovalidate على <input type=\"submit\"> تتخطى التحقق للإرسال ده."),
      sx("في <label>، سمة for بتشاور على…", ["قيمة id بتاعة الحقل المرتبط", "قيمة name بتاعة الحقل", "عنوان الصفحة", "رقم الصف"], 0, "for=\"fieldId\" يربط التسمية بالحقل ذي id=\"fieldId\".")
    ],
    "html-u4": [
      sx("عنصر <main> في الصفحة يُستخدم لـ…", ["المحتوى الرئيسي للمستند", "روابط التنقل", "حقوق النشر", "الرسم البياني فقط"], 0, "main = المحتوى الرئيسي (مرة واحدة غالبًا)."),
      sx("أي عنصر مناسب لكتابة تاريخ نشر بشكل مفهوم للآلة؟", ["<time datetime=\"2026-12-20\">", "<meta name=\"date\">", "<date>", "<calendar>"], 0, "time + datetime هو الحل الدلالي."),
      sx("ما الفرق بين <article> و<section>؟", ["article محتوى مستقل بذاته، وsection قسم من مستند غالبًا له عنوان", "section للصور وarticle للفيديو", "الاتنين متطابقان", "article للتنقل فقط"], 0, "article مستقل، section قسم له عنوان."),
      sx("متى نستخدم <aside>؟", ["لمحتوى مرتبط بالمحتوى الرئيسي لكنه منفصل عنه (جانبي)", "للتنقل الرئيسي", "للعناوين فقط", "للإعلانات فقط"], 0, "aside = محتوى جانبي مرتبط."),
      sx("مكان <figcaption> الصحيح…", ["كأول أو آخر عنصر جوه <figure>", "جوه <caption> فقط", "جوه <head>", "جوه <summary>"], 0, "figcaption مرتبط بـfigure."),
      sx("العنصر الذي يعرض تفاصيل قابلة للفتح والقفل بدون JavaScript هو…", ["<details> مع <summary>", "<dialog> فقط", "<meter>", "<mark>"], 0, "details/summary = أكورديون HTML أصلي."),
      sx("<meter min=\"0\" max=\"100\" value=\"75\"> تعرض…", ["قياسًا قيمته 75 ضمن نطاق من 0 إلى 100", "شريط تقدم لتحميل الصفحة", "حقل إدخال رقمي", "جدول بيانات"], 0, "meter = تمثيل بصري لقياس ضمن نطاق."),
      sx("أي عنصر يجعل الكلمة الطويلة قابلة للكسر عند نهاية السطر؟", ["<wbr>", "<br>", "<hr>", "<mark>"], 0, "wbr = Word Break Opportunity."),
      sx("أي مما يلي يمثل ترتيبًا منطقيًا للعناوين في صفحة؟", ["h1 ثم h2 ثم h3", "h1 ثم h4 ثم h2", "كلها h1", "h6 ثم h1"], 0, "ابدأ بـh1 ثم h2 ثم h3 دون قفز مستويات."),
      sx("سمة open على <details> تجعل المحتوى…", ["مفتوحًا في البداية", "مقفولًا دائمًا", "مخفيًا نهائيًا", "غير قابل للفتح"], 0, "open = details مفتوحة افتراضيًا.")
    ]
  };

  if (window.HTML_CONTENT) {
    window.HTML_CONTENT.units.forEach(function (u) {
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
