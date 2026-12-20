/* ============================================================
   PHP Quest — PHP content for the Learning Quest site
   Primary reference: Chapter 19 — PHP (Deitel, Internet & WWW)
   Modernized with the PHP Manual + PHP: The Right Way:
   - PDO / prepared statements instead of deprecated mysql_* functions
   - password_hash / password_verify, htmlspecialchars, filter_var
   - Sessions, cookies, file uploads, error handling and security
   ============================================================ */
(function () {
  "use strict";

  function p(html) { return { type: "prose", html: html }; }
  function f(items) { return { type: "facts", items: items }; }
  function c(kind, title, html) { return { type: "callout", kind: kind, title: title, html: html }; }
  function tb(head, rows, caption) { return { type: "table", head: head, rows: rows, caption: caption || "" }; }
  function st(items) { return { type: "steps", items: items }; }
  function code(title, src) { return { type: "code", title: title, code: src, lang: "php" }; }
  function q(question, options, answer, explain) { return { q: question, options: options, answer: answer, explain: explain }; }
  function l(id, title, icon, minutes, tagline, blocks, quiz) {
    return { id: id, title: title, icon: icon, minutes: minutes, tagline: tagline, blocks: blocks, quiz: quiz };
  }

  const units = [
    /* ================= UNIT 1 ================= */
    {
      id: "php-u1",
      title: "أساسيات PHP والبيئة",
      subtitle: "PHP إيه، إزاي بتتنفّذ على السيرفر، وأول سكربت ومتغيرات وأنواع.",
      icon: "🐘",
      color: "#8b5cf6",
      lessons: [
        l("php-u1l1", "PHP إيه وليه؟", "🐘", 6,
          "PHP لغة سيرفر بتولّد HTML ديناميكي — الكود بيتنفّذ على السيرفر قبل ما الصفحة توصل للمتصفح.",
          [
            p(`<p><b>PHP</b> اختصار <span class="en">PHP: Hypertext Preprocessor</span> — لغة برمجة <b>Server-side</b> بتشتغل على السيرفر مش في المتصفح. لما تطلب صفحة <code>.php</code>، السيرفر بينفّذ كود PHP الأول، وبعدين يبعت للمتصفح <b>HTML</b> جاهز.</p>
            <p>يعني المتصفح عمره ما يشوف كود PHP نفسه؛ هو بيشوف الناتج بس. وده اللي بيخلي الصفحة <b>ديناميكية</b>: نفس الملف ممكن يطلّع محتوى مختلف لكل مستخدم، حسب البيانات أو الـ Request.</p>`),
            f([
              { b: "Server-side", s: "الكود بيتنفّذ على السيرفر، والمتصفح بيستلم HTML." },
              { b: "Open Source", s: "مجانية ومفتوحة المصدر، وبتتطوّر باستمرار." },
              { b: "Cross-platform", s: "بتشتغل على Windows وLinux وmacOS." },
              { b: "Databases", s: "بتتعامل مع MySQL وPostgreSQL وSQLite وغيرها." }
            ]),
            c("info", "المتصفح بيشوف إيه؟", `لو كتبت <code>&lt;?php echo "مرحبا"; ?&gt;</code>، المتصفح هيستلم <code>مرحبا</code> كـ HTML. مفيش أي طريقة تشوف كود PHP من الـ View Source.`),
            code("أول سكربت PHP", String.raw`<?php
echo "Hello, PHP!";
?>`),
            tb(["النوع", "الوصف", "مثال"], [
              ["Static Page", "محتوى ثابت في ملف HTML", "صفحة \"عن الموقع\""],
              ["Dynamic Page", "المحتوى بيتولّد حسب بيانات/طلب", "صفحة بروفايل مستخدم"],
              ["PHP File", "HTML + كود PHP بين العلامات", "profile.php"]
            ], "PHP مش بديل HTML — هو بيولّد HTML."),
            p(`<p><b>PHP 8</b> هي النسخة الحديثة اللي هنتعلم عليها: أسرع، وفيها <code>match</code> و<code>Nullsafe operator</code> وتحسينات في الأنواع والأخطاء. الفكرة الأساسية واحدة من أول نسخة: كود بين <code>&lt;?php</code> و<code>?&gt;</code> بيتنفّذ على السيرفر.</p>`),
            p(`<p><b>echo</b> و<b>print</b> بيطبعوا نص. الفرق إن <code>print</code> بترجع <code>1</code> وغالبًا بتستخدم في expressions، و<code>echo</code> أسرع وتقدر تطبع أكتر من argument. والتعليمة أو النص المقسّم على أكتر من سطر كل شيء داخل الأقواس/النص بيتبعت؛ الفصل الأصلي يذكر print على عدة سطور تطبع كل البيانات داخل الأقواس.</p>`),
            code("print و echo", String.raw`<?php
echo "السطر الأول<br>", "السطر التاني<br>";

print("الكلمة الأولى
   والكلمة التانية
   والتالتة<br>");   // نص متعدد الأسطر بيتطبع كامل
?>`)
          ],
          [
            q("PHP بتتنفّذ فين؟", ["على السيرفر قبل إرسال الصفحة", "في المتصفح بعد تحميل الصفحة", "داخل قاعدة البيانات", "في كارت الشبكة"], 0, "PHP لغة Server-side، والكود بيتنفّذ على السيرفر وبعدين يبعت HTML للمتصفح."),
            q("امتداد ملفات PHP الطبيعي إيه؟", [".html", ".php", ".css", ".js"], 1, "ملفات PHP بتتحفظ بامتداد .php عشان السيرفر يعرف ينفّذها."),
            q("إيه اللي بيخلي صفحة PHP ديناميكية؟", ["إنها بتتفتح بسرعة", "إن المحتوى بيتولّد حسب الطلب والبيانات", "إنها فيها صور", "إنها مكتوبة بالعربي"], 1, "الديناميكية معناها إن السيرفر بيبني المحتوى حسب المدخلات أو البيانات، مش نص ثابت.")
          ]),

        l("php-u1l2", "تركيب PHP جوه HTML", "🧩", 7,
          "علامات PHP، أمر echo، والكومنتات — وإزاي تخلط PHP مع HTML من غير ما تلخبط الملف.",
          [
            p(`<p>كود PHP بيتحط بين علامتين: <code>&lt;?php</code> في البداية و<code>?&gt;</code> في النهاية. تقدر تفتح وتقفل العلامات أكثر من مرة داخل نفس ملف HTML، والسيرفر ينفّذ كل جزء PHP ويسيب HTML زي ما هو.</p>
            <p>فيه اختصار مفيد للطباعة: <code>&lt;?= ... ?&gt;</code> وهو نفسه <code>&lt;?php echo ...; ?&gt;</code>. مفيد جدًا جوه HTML.</p>`),
            code("HTML + PHP", String.raw`<?php
$name = "طالب";
$year = date("Y");
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<body>
  <h1>أهلًا يا <?= htmlspecialchars($name) ?></h1>
  <p>السنة الحالية: <?= $year ?></p>
</body>
</html>`),
            tb(["الشكل", "الوظيفة"], [
              ["<?php ... ?>", "فتح وقفل كود PHP"],
              ["<?= ... ?>", "اختصار echo"],
              ["// أو #", "كومنت سطر واحد"],
              ["/* ... */", "كومنت متعدد الأسطر"],
              [";", "نهاية كل Statement"]
            ]),
            c("tip", "افصل المسؤوليات", `خلي HTML للعرض، وPHP للمنطق. في المشاريع الكبيرة بتفصل الملفات: <code>config.php</code> و<code>header.php</code> و<code>functions.php</code>، وبعدين تعمل <code>include</code>.`),
            c("warn", "خد بالك من المسافات", `لو فيه مسافة أو سطر فاضي قبل <code>&lt;?php</code> أو بعد <code>?&gt;</code>، ممكن تتبعت للمتصفح وتسبب مشكلة في الهيدرز مثلًا. الأفضل تفتح الملف بـ <code>&lt;?php</code> على طول.`),
            p(`<p>جرّب تعديل المثال: غيّر الاسم، ضيف مدينة، واطبعها في عنصر <code>&lt;p&gt;</code> جديد. لاحظ إن أي HTML بره علامات PHP بيتبعت زي ما هو.</p>`)
          ],
          [
            q("إيه وظيفة <?= ?>؟", ["اختصار لـ echo", "تعريف متغير", "فتح قاعدة بيانات", "إنشاء دالة"], 0, "<?= ?> اختصار قديم/حديث لـ echo، وبيشتغل في النسخ الحديثة افتراضيًا."),
            q("أي علامة بتقفل كود PHP؟", ["?>", "</php>", "}", "END"], 0, "كود PHP بيتقفل بـ ?> (أو نهاية الملف)."),
            q("لو حطيت HTML بره علامات PHP، يحصل إيه؟", ["بيتبعت للمتصفح زي ما هو", "بيتحوّل PHP", "بيتمسح", "بيتعمل له compile"], 0, "السيرفر بينفّذ أجزاء PHP بس، وأي HTML خارجها بيوصل للمتصفح كما هو.")
          ]),

        l("php-u1l3", "المتغيرات والأنواع", "🔤", 8,
          "المتغير بيبدأ بـ $، وPHP مرنة في الأنواع — لكن فيه فرق بين النص والرقم وطريقة التحويل.",
          [
            p(`<p>المتغير في PHP بيبدأ بعلامة <code>$</code>، وبيتعمل أول ما تديله قيمة. مش محتاج تعرّف نوعه؛ PHP <b>loosely typed</b> يعني المتغير الواحد ممكن يحمل رقم بعدين نص. كل Statement بينتهي بـ <code>;</code>.</p>`),
            code("متغيرات وأنواع", String.raw`<?php
$name  = "طالب";   // string
$age   = 21;        // int
$price = 99.5;      // float
$active = true;     // bool

echo "الاسم: $name<br>";
echo 'العمر: $age<br>';       // single quotes: no interpolation
echo "الإجمالي: " . ($price * 2) . " جنيه";
?>`),
            tb(["النوع", "مثال", "ملاحظة"], [
              ["string", "\"PHP\"", "نص بين علامات تنصيص"],
              ["int", "42", "عدد صحيح"],
              ["float", "3.14", "عدد عشري"],
              ["bool", "true / false", "قيمة منطقية"],
              ["null", "null", "مفيش قيمة"],
              ["array", "[1, 2, 3]", "مجموعة قيم"],
              ["object", "new User()", "كائن من كلاس"]
            ]),
            p(`<p><b>Variable variables (متغيرات المتغيرات):</b> لو قيمة متغير هي <i>اسم</i> متغير تاني، الصيغة <code>$$variable</code> (أو <code>\${$variable}</code> للتصريف الواضح) بتقرأ المتغير اللي اسمه قيمة <code>$variable</code>. الفصل الأصلي يذكر الصيغة <code>$$variable</code>. مفيدة نادرًا، وغالبًا <b>associative array</b> أوضح وأأمن.</p>`),
            code("Variable variables", String.raw`<?php
$name = "title";
$title = "PHP Quest";

echo $$name;      // prints $title because $name contains "title"
echo $$name;      // again reads $title
?>`),
            p(`<p><b>Interpolation</b> معناها إن PHP بتحط قيمة المتغير جوه النص لو النص بين <b>double quotes</b>. بين <b>single quotes</b> النص بيتبعت حرفيًا. النصوص اللي بين single quotes وهي جوه نص بين double quotes مش بتوقف عملية interpolation للنص الخارجي. ولو عايز تلصق نصوص ببعض استخدم <code>.</code> (concatenation).</p>`),
            code("gettype / settype / casting", String.raw`<?php
$value = "100";
echo gettype($value);      // string

settype($value, "integer"); // المتغير نفسه بقى int
echo gettype($value);       // integer

$price = "49.99";
$intPrice = (int) $price;   // casting: نسخة مؤقتة
echo $intPrice;             // 49

$duration = "5.3 seconds";
echo (float) $duration;     // 5.3 — بيقرأ الرقم من أول النص
?>`),
            c("warn", "التحويل ممكن يضيّع بيانات", `لما تحوّل <code>float</code> لـ <code>int</code>، الجزء العشري بيتقطع. ولو حوّلت نص مش رقم لرقم، PHP بتحاول تقرأ الرقم من أوله؛ لو النص يبدأ برقم زي <code>"5.3 seconds"</code> يطلع <code>5.3</code>، ولو مفيش رقم في أوله، الناتج <code>0</code>.`),
            c("info", "Escaping بـ backslash", `الشرطة المائلة <code>\\</code> بتلغي المعنى الخاص لحرف يليها. في double quotes استخدم <code>\\n</code> لسطر جديد، <code>\\t</code> لـ tab، <code>\\r</code>، <code>\\$</code>، <code>\\"</code>، <code>\\\\</code>؛ وفي single quotes أهمها <code>\\'</code> و<code>\\\\</code>. لو عايز backslash literal لازم تكتب <code>\\\\</code>. الفصل الأصلي يذكر escaping أي حرف بـ backslash؛ PHP modern لها escape sequences محددة.`),
            p(`<p><b>الثوابت</b> قيم ما بتتغيرش. استخدم <code>define("SITE_NAME", "PHP Quest");</code> أو <code>const MAX_USERS = 100;</code> جوه الكلاس/الملف. الثوابت حساسة لحالة الحروف افتراضيًا.</p>`)
          ],
          [
            q("إزاي بنكتب اسم متغير في PHP؟", ["name", "$name", "@name", "#name"], 1, "كل متغير PHP بيبدأ بعلامة $."),
            q("إمتى يحصل interpolation للمتغير جوه النص؟", ["مع single quotes", "مع double quotes", "دايمًا", "مش بيحصل أبدًا"], 1, "PHP بتستبدل المتغير بقيمته جوه النصوص اللي بين double quotes."),
            q("إيه الفرق بين settype و casting؟", ["مفيش فرق", "settype بيغيّر المتغير نفسه، والcasting بيعمل نسخة مؤقتة", "casting بيغيّر النوع دايمًا", "settype للarrays بس"], 1, "settype بتعدّل المتغير الأصلي، أما (int) أو (string) فبترجع قيمة مؤقتة بالنوع الجديد.")
          ]),

        l("php-u1l4", "العمليات والتحويل بين الأنواع", "🧮", 7,
          "عمليات حسابية ومقارنات — وليه === أهم من == في كتير من الحالات.",
          [
            p(`<p>PHP فيها العمليات الحسابية المعتادة: <code>+ - * / % **</code>، وعمليات المقارنة: <code>== != &lt; &lt;= &gt; &gt;=</code>، والمنطقية: <code>&amp;&amp; || !</code>. الفرق المهم إن <code>==</code> بتقارن القيمة بعد تحويل النوع، بينما <code>===</code> بتقارن القيمة <b>والنوع</b>.</p>`),
            code("== مقابل ===", String.raw`<?php
$a = "5";
$b = 5;

var_dump($a == $b);   // true  (بعد تحويل النوع)
var_dump($a === $b);  // false (نص vs رقم)

$name = $_GET["name"] ?? "زائر";
echo "أهلًا " . htmlspecialchars($name);
?>`),
            tb(["المعامل", "المعنى", "مثال"], [
              ["=", "إسناد", "$x = 10;"],
              ["==", "يساوي بالقيمة", "\"5\" == 5 → true"],
              ["===", "يساوي بالقيمة والنوع", "\"5\" === 5 → false"],
              ["??", "لو القيمة null استخدم البديل", "$_GET[\"name\"] ?? \"زائر\""],
              ["?:", "اختصار شرط", "$name ?: \"زائر\""],
              ["." , "دمج نصوص", "\"Hi \" . $name"]
            ]),
            c("info", "متغير غير معرّف", `الفصل الأصلي يذكر إن القيم غير المهيأة بتتحوّل لـ <code>0</code> في سياق رقمي وإن سياق نصي قد يستخدم <code>"undef"</code>. ده شرح قديم ومش contract حديث. في PHP 8، القراءة من متغير/مفتاح غير موجود بتطلّع Warning، والقيمة غالبًا <code>null</code>، والسياقات الرقمية بتحوّلها لـ <code>0</code>. استخدم <code>isset()</code>، <code>empty()</code>، <code>??</code>، أو <code>isset(...) &amp;&amp; ...</code>. والثوابت غير المعرّفة بتطلّع Error مش صفرًا.`),
            p(`<p>خد بالك من الأولوية: الأقواس بتحدد الترتيب. ولو بتكتب شرط طويل، قسّمه على أسطر وقصّره بمتغيرات واضحة.</p>`)
          ],
          [
            q("إيه ناتج \"5\" == 5؟", ["true", "false", "خطأ", "null"], 0, "== بتقارن بعد تحويل النوع، فالنص \"5\" بيتحوّل لرقم 5."),
            q("إيه ناتج \"5\" === 5؟", ["true", "false", "خطأ", "null"], 1, "=== بتقارن النوع كمان؛ نص vs رقم = false."),
            q("إيه وظيفة ?? ؟", ["قسمة", "ترجع البديل لو القيمة null", "تكرار", "تحويل لنص"], 1, "Null coalescing operator ?? بترجع القيمة لو موجودة، والبديل لو null.")
          ]),

        l("php-u1l5", "أول صفحة ديناميكية", "🖥️", 8,
          "نجمع كل حاجة: بيانات، HTML، طباعة آمنة، وتاريخ — صفحة بروفايل بسيطة.",
          [
            p(`<p>هنبني صفحة بروفايل بتقرأ بيانات من مصفوفة (وممكن بعد كده تيجي من قاعدة بيانات). الهدف إنك تشوف إزاي PHP بتولّد HTML كامل، وإزاي تطلع النص بأمان.</p>`),
            code("profile.php", String.raw`<?php
$user = [
  "name" => "طالب",
  "role" => "طالب",
  "city" => "القاهرة"
];
$today = date("Y-m-d");
?>
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>بروفايل <?= htmlspecialchars($user["name"]) ?></title>
</head>
<body>
  <h1><?= htmlspecialchars($user["name"]) ?></h1>
  <p>الوظيفة: <?= htmlspecialchars($user["role"]) ?></p>
  <p>المدينة: <?= htmlspecialchars($user["city"]) ?></p>
  <small>آخر زيارة: <?= $today ?></small>
</body>
</html>`),
            c("warn", "htmlspecialchars مش رفاهية", `أي نص جاي من المستخدم لازم يتطبع بـ <code>htmlspecialchars($value, ENT_QUOTES, "UTF-8")</code> عشان تمنع XSS. لو طبعت <code>$_GET["name"]</code> زي ما هو، حد يقدر يحقن HTML/JavaScript.`),
            st([
              { title: "ثبّت PHP", text: "استخدم XAMPP أو Laragon أو PHP مباشرة. تأكد إن php -v شغالة." },
              { title: "حط الملف", text: "حط profile.php جوه مجلد htdocs أو public." },
              { title: "شغّل السيرفر", text: "افتح http://localhost/profile.php أو استخدم php -S localhost:8000." },
              { title: "جرّب وعدّل", text: "غيّر البيانات، ضيف صورة، واختبر إن كل نص متطبوع بأمان." }
            ]),
            p(`<p>لاحظ إن الصفحة فيها HTML عادي + كود PHP. لما تكبر، هتفصل الأجزاء المتكررة في ملفات <code>header.php</code> و<code>footer.php</code> وتستخدم <code>include</code>.</p>`)
          ],
          [
            q("ليه بنستخدم htmlspecialchars مع بيانات المستخدم؟", ["عشان الصفحة تبقى أسرع", "عشان نمنع حقن HTML/JavaScript (XSS)", "عشان نخزنها في الداتابيز", "عشان نغيّر نوعها"], 1, "htmlspecialchars بتحوّل الرموز الخاصة لـ HTML entities، فالمتصفح يعرضها كنص مش كود."),
            q("أي دالة بترجع التاريخ الحالي بصيغة سنة-شهر-يوم؟", ["date(\"Y-m-d\")", "time()", "now()", "today()"], 0, "date(\"Y-m-d\") بترجع التاريخ الحالي بالصيغة المطلوبة."),
            q("إيه أفضل مكان لملفات PHP في XAMPP؟", ["htdocs", "Desktop", "C:\\Windows", "مجلد الخطوط"], 0, "XAMPP بيخدم الملفات من htdocs افتراضيًا.")
          ])
      ]
    },

    /* ================= UNIT 2 ================= */
    {
      id: "php-u2",
      title: "التحكم والدوال",
      subtitle: "الشروط والحلقات والدوال والثوابت — قلب منطق أي تطبيق PHP.",
      icon: "🔀",
      color: "#22d3ee",
      lessons: [
        l("php-u2l1", "الشروط والقرارات", "🔀", 7,
          "if / elseif / else، switch، وmatch في PHP 8 — وإزاي تختار الأسلوب الأنسب.",
          [
            p(`<p>الشروط بتخلي الكود ياخد قرار. أبسط شكل <code>if (condition) { ... } else { ... }</code>. لو عندك احتمالات كثيرة، <code>switch</code> أو <code>match</code> بيبقوا أوضح.</p>`),
            code("if / elseif / else", String.raw`<?php
$score = 82;

if ($score >= 90) {
  echo "ممتاز";
} elseif ($score >= 75) {
  echo "جيد جدًا";
} elseif ($score >= 50) {
  echo "مقبول";
} else {
  echo "محتاج مراجعة";
}
?>`),
            code("switch و match", String.raw`<?php
$role = "admin";

switch ($role) {
  case "admin":
    echo "كل الصلاحيات";
    break;
  case "editor":
    echo "تعديل المحتوى";
    break;
  default:
    echo "مشاهد";
}

// PHP 8+
$label = match ($role) {
  "admin" => "مدير",
  "editor" => "محرر",
  default => "مشاهد",
};
echo $label;
?>`),
            tb(["الأسلوب", "مناسب لـ", "ملاحظة"], [
              ["if / else", "شرط أو شرطين", "الأوضح للقراءة"],
              ["switch", "مقارنة قيمة واحدة باحتمالات", "ما بتنساش break"],
              ["match", "ترجيع قيمة بسرعة", "بيستخدم === وممكن يرمي خطأ لو مفيش تطابق"]
            ]),
            c("tip", "Truthy و Falsy", `القيم دي بتتعتبر false في الشرط: <code>false</code>، <code>0</code>، <code>0.0</code>، <code>""</code>، <code>"0"</code>، <code>null</code>، مصفوفة فاضية. أي حاجة تانية غالبًا true.`),
            p(`<p><b>Nullsafe operator</b> من PHP 8: <code>$user?->profile?->name ?? "Guest";</code>. لو أي جزء في السلسلة يرجع <code>null</code>، باقي السلسلة يُخطّ، و<code>??</code> يعطي قيمة بديلة. الفرق إن استخدام <code>-&gt;</code> على <code>null</code> بيطلّع Error.</p>`),
            p(`<p>فيه صيغة بديلة للـ templates: <code>if (...): ... endif;</code>. مفيدة جوه HTML لكن الأفضل تفصل المنطق عن العرض.</p>`)
          ],
          [
            q("إيه الفرق بين switch و match؟", ["match بيرجع قيمة ويقارن بـ ===", "switch أسرع دايمًا", "match مش موجود في PHP", "switch بيرجع قيمة"], 0, "match (PHP 8) بيرجع قيمة، بيقارن بـ ===، ولو مفيش حالة مطابقة بيرمي UnhandledMatchError."),
            q("أي قيمة بتتعتبر false؟", ["\"0\"", "\"false\"", "0", "[]"], 2, "الرقم 0 و0.0 والنص الفاضي و\"0\" وnull والمصفوفة الفاضية كلها false."),
            q("ليه بنحط break في switch؟", ["عشان نطبع", "عشان نمنع fall-through للحالة اللي بعدها", "عشان نعرّف متغير", "عشان نسرّع السيرفر"], 1, "من غير break، التنفيذ بيكمل للحالات اللي بعدها.")
          ]),

        l("php-u2l2", "الحلقات والتكرار", "🔁", 7,
          "for وwhile وdo-while وforeach — وإمتى تستخدم كل واحدة.",
          [
            p(`<p>الحلقات بتكرر كود. <code>for</code> لما تعرف عدد التكرارات، <code>while</code> لما التكرار يعتمد على شرط، <code>do-while</code> لما لازم تنفّذ مرة على الأقل، و<code>foreach</code> للمرور على المصفوفات.</p>`),
            code("أمثلة الحلقات", String.raw`<?php
for ($i = 1; $i <= 5; $i++) {
  echo "الطالب رقم $i<br>";
}

$count = 1;
while ($count <= 3) {
  echo "محاولة $count<br>";
  $count++;
}

$fruits = ["تفاح", "موز", "عنب"];
foreach ($fruits as $fruit) {
  echo $fruit . "<br>";
}
?>`),
            tb(["الحلقة", "أفضل استخدام"], [
              ["for", "عدد مرات معروف أو عدّاد"],
              ["while", "شرط ممكن يتغير جوه الحلقة"],
              ["do...while", "لازم تنفيذ مرة واحدة على الأقل"],
              ["foreach", "المصفوفات وkey/value"]
            ]),
            c("warn", "احذر الحلقة اللانهائية", `لو شرط الحلقة ما بيتغيّرش جواها، هتفضل شغالة. استخدم <code>break</code> للخروج أو <code>continue</code> لتخطي الدورة الحالية بحكمة.`),
            code("break و continue", String.raw`<?php
for ($i = 1; $i <= 10; $i++) {
  if ($i === 4) continue;  // تخطي 4
  if ($i === 8) break;     // وقف عند 8
  echo $i . " ";
}
?>`),
            p(`<p>جرّب تعمل جدول ضرب صغير بـ <code>for</code> متداخل: حلقة للصفوف وحلقة للأعمدة. ده تمرين ممتاز على التفكير في الأبعاد.</p>`)
          ],
          [
            q("أي حلقة مناسبة للمرور على مصفوفة؟", ["for", "while", "foreach", "do-while"], 2, "foreach معمولة للمصفوفات وبتديك القيمة (والمفتاح لو حبيت) مباشرة."),
            q("إيه اللي بيعمله continue؟", ["يخرج من الحلقة", "يتخطى باقي الدورة الحالية", "يعيد تشغيل السيرفر", "يوقف السكربت"], 1, "continue بتتخطى باقي الكود في الدورة الحالية وتكمل للدورة اللي بعدها."),
            q("do-while بتختلف عن while في إيه؟", ["بتنفّذ مرة واحدة على الأقل", "أسرع", "مش بتقبل شرط", "بتشتغل للمصفوفات بس"], 0, "الشرط في do-while بيتقيّم بعد تنفيذ الجسم، فالجسم بيتنفّذ مرة على الأقل.")
          ]),

        l("php-u2l3", "الدوال", "🧰", 8,
          "function، parameters، return، النطاق، وtype declarations — وإزاي تكتب كود قابل لإعادة الاستخدام.",
          [
            p(`<p>الدالة بتجمّع منطق باسم، وتقدر تستدعيها أكثر من مرة. في PHP: <code>function name($params) { ... return $value; }</code>. من PHP 7+ تقدر تحدد أنواع الـ parameters والـ return.</p>
            <p><b>الكلمات المحجوزة (keywords)</b> مينفعش تتستخدم كأسماء للدوال أو الميثودات أو الكلاسات أو الـ namespaces؛ اختار اسم واضح غير محجوز.</p>`),
            code("دالة بسيطة", String.raw`<?php
function greet(string $name, string $prefix = "أهلًا"): string {
  return $prefix . " " . $name;
}

echo greet("طالب");          // أهلًا طالب
echo greet("سارة", "مرحبًا"); // مرحبًا سارة
?>`),
            tb(["المفهوم", "الشرح"], [
              ["Parameter", "متغير بيستقبل قيمة وقت الاستدعاء"],
              ["Default value", "قيمة افتراضية لو المستخدم مبعتش قيمة"],
              ["Return", "القيمة اللي الدالة بترجعها"],
              ["Type hint", "تحديد نوع المدخل أو الناتج"],
              ["Scope", "المتغيرات جوه الدالة مش بتشوف بره إلا بـ global أو تمرير"]
            ]),
            c("tip", "دالة = مسؤولية واحدة", `لو الدالة بتعمل حاجتين مختلفين، قسّمها. الاسم الواضح + مهمة واحدة = كود أسهل في الاختبار والصيانة.`),
            c("info", "Named arguments + PHP 8 types", `<code>greet(name: "Sara", prefix: "Hi")</code> بيمرر قيم بالاسم. PHP 7+ لها parameter/return types؛ PHP 8 فيها union types مثل <code>int|float</code>، nullable <code>?string</code>، <code>mixed</code>، <code>match</code>، <code>Nullsafe</code>، constructor promotion، attributes. PHP 8.1+ فيها <code>readonly</code> و<code>enum</code>. استخدم ما تحتاجه بس ولا تخلط features من غير سبب.`),
            code("cast و gettype جوه دالة", String.raw`<?php
function priceWithTax(float $price, float $rate = 0.14): float {
  return round($price * (1 + $rate), 2);
}

echo priceWithTax(100);       // 114
echo priceWithTax(250, 0.10); // 275
?>`),
            p(`<p>المتغيرات بره الدالة مش متاحة جواها افتراضيًا. استخدم البارامترات بدل <code>global</code>؛ ده أوضح وأأمن. ولو محتاج قيمة تفضل مع كل استدعاء، استخدم <code>static</code> جوه الدالة.</p>`)
          ],
          [
            q("إزاي نرجّع قيمة من دالة؟", ["echo", "return", "print", "break"], 1, "return بترجع القيمة للمكان اللي استدعى الدالة."),
            q("إيه فايدة القيمة الافتراضية للبارامتر؟", ["بتخلي الدالة أسرع", "بتستخدم لو مفيش قيمة اتبعتت", "بتمنع الأخطاء كلها", "بتخلي المتغير عام"], 1, "لو المستدعي مبعتش القيمة، PHP بتستخدم القيمة الافتراضية."),
            q("إيه أفضل من global؟", ["تمرير القيمة كبارامتر", "استخدام define", "حذف الدالة", "استخدام echo"], 0, "تمرير القيم كبارامترات بيخلي الاعتماديات واضحة ويقلل الأخطاء.")
          ]),

        l("php-u2l4", "الثوابت والملفات", "📦", 6,
          "define وconst وinclude/require — تنظيم مشروع PHP من غير تكرار.",
          [
            p(`<p>الثوابت قيم ثابتة زي اسم الموقع أو نسخة الإعدادات. <code>define("SITE_NAME", "PHP Quest");</code> أو <code>const SITE_NAME = "PHP Quest";</code>. الفرق إن <code>const</code> بتتعرف وقت الترجمة وغالبًا جوه الكلاسات، و<code>define</code> بتشتغل وقت التشغيل.</p>`),
            code("constants.php", String.raw`<?php
define("SITE_NAME", "PHP Quest");
const MAX_USERS = 100;

echo SITE_NAME;
echo MAX_USERS;
?>`),
            c("info", "الحالة الأصلية والتعديل الحديث", `الفصل الأصلي يذكر إن <code>define</code> بتأخذ name وvalue، وبيانات third optional argument boolean لجعل اسم الثابت <b>case-insensitive</b>. الثوابت <b>case-sensitive</b> افتراضيًا. الخيار ده legacy وتمت إزالته في PHP 8؛ الكود الحديث يخلي الاسم case-sensitive ولا يعتمد على <code>define("FOO", "bar", true)</code>. والكلمات المحجوزة keywords مينفعش تستخدم كأسماء دوال/ميثودات/كلاسات/namespaces.`),
            p(`<p>لتقسيم المشروع، استخدم <code>include</code> أو <code>require</code>. الفرق: <code>require</code> بتمنع السكربت يكمل لو الملف مش موجود، و<code>include</code> بتطلّع Warning وتكمل. في الملفات الأساسية استخدم <code>require_once</code> عشان ما تتضمنش مرتين.</p>`),
            code("header.php + index.php", String.raw`<?php
// header.php
$site = "PHP Quest";
?>
<header>
  <h1><?= htmlspecialchars($site) ?></h1>
</header>

<?php
// index.php
require_once __DIR__ . "/header.php";
echo "مرحبًا في الصفحة الرئيسية";
?>`),
            tb(["الأمر", "لو الملف مش موجود"], [
              ["include", "Warning ويكمل"],
              ["require", "Fatal Error ويقف"],
              ["include_once", "مرة واحدة بس"],
              ["require_once", "مرة واحدة + توقف لو مش موجود"]
            ]),
            c("warn", "المسارات", `استخدم <code>__DIR__</code> عشان المسار يبقى نسبي لمكان الملف، مش لمكان التشغيل. ده يمنع مشاكل في السيرفر.`)
          ],
          [
            q("إيه الفرق الأساسي بين include و require؟", ["مفيش فرق", "require بتوقف لو الملف مش موجود", "include أسرع", "require للصور بس"], 1, "require بتعمل Fatal Error وتوقف السكربت لو الملف مش موجود، include بتطلع Warning وتكمل."),
            q("إمتى نستخدم require_once؟", ["لملف أساسي محتاجينه مرة واحدة", "لكل ملف CSS", "للملفات النصية", "للمتغيرات المحلية"], 0, "require_once بتضمن الملف يتحمّل مرة واحدة وبتوقف لو مش موجود."),
            q("إيه فايدة __DIR__؟", ["بترجع مسار الملف الحالي", "بترجع اسم المتغير", "بتحذف الملف", "بتنشئ مجلد"], 0, "__DIR__ بترجع المسار المطلق لمجلد الملف الحالي، وده بيثبت المسارات.")
          ]),

        l("php-u2l5", "تطبيق: آلة حاسبة", "🧮", 8,
          "form + دالة + تحقق من المدخلات — تطبيق صغير بيجمع كل أساسيات الوحدة.",
          [
            p(`<p>هنبني آلة حاسبة بسيطة: المستخدم يدخل رقمين والعملية، وPHP تتحقق من المدخلات وتحسب الناتج. التركيز على <b>التحقق</b> و<b>الدوال</b> مش على الشكل.</p>`),
            code("calculator.php", String.raw`<?php
function calculate(float $a, float $b, string $op): float|string {
  return match ($op) {
    "+" => $a + $b,
    "-" => $a - $b,
    "*" => $a * $b,
    "/" => $b == 0 ? "لا يمكن القسمة على صفر" : $a / $b,
    default => "عملية غير معروفة",
  };
}

$result = null;
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $a = (float) ($_POST["a"] ?? 0);
  $b = (float) ($_POST["b"] ?? 0);
  $op = $_POST["op"] ?? "+";
  $result = calculate($a, $b, $op);
}
?>
<form method="post">
  <input name="a" type="number" step="any" required>
  <select name="op">
    <option>+</option><option>-</option>
    <option>*</option><option>/</option>
  </select>
  <input name="b" type="number" step="any" required>
  <button>احسب</button>
</form>
<?php if ($result !== null): ?>
  <h2>الناتج: <?= htmlspecialchars((string) $result) ?></h2>
<?php endif; ?>`),
            c("warn", "لا تثق في الفورم", `أي حد يقدر يبعت POST بأي قيم. استخدم <code>(float)</code> للتحويل، وتحقق من القسمة على صفر، واطبع الناتج بـ <code>htmlspecialchars</code>.`),
            p(`<p>جرّب تضيف عمليات <code>%</code> و<code>**</code>، وتحقق من إن المدخلات أرقام فعلًا باستخدام <code>is_numeric</code> أو <code>filter_var</code>. ده تمرين كويس قبل المشروع.</p>`)
          ],
          [
            q("ليه بنحوّل المدخلات لـ float؟", ["عشان نمنع أي نص من التأثير على الحساب", "عشان نطبعها", "عشان نخزنها", "عشان نسرّع"], 0, "التحويل لـ float بيضمن إن العملية الحسابية على رقم، ولو النص مش رقم بيبقى 0 مع تحذير."),
            q("إزاي نتحقق إن الطلب POST؟", ["$_SERVER[\"REQUEST_METHOD\"]", "$_POST فقط", "isset($_GET)", "date()"], 0, "$_SERVER[\"REQUEST_METHOD\"] بيرجع طريقة الطلب: GET أو POST."),
            q("إيه اللي لازم نعمله قبل القسمة؟", ["نتأكد إن المقام مش صفر", "نطبع رسالة", "نحذف المتغير", "نغيّر النوع"], 0, "القسمة على صفر غير معرفة، فلازم نتحقق من المقام.")
          ])
      ]
    },

    /* ================= UNIT 3 ================= */
    {
      id: "php-u3",
      title: "المصفوفات والنصوص",
      subtitle: "arrays مفهرسة وترابطية، foreach، دوال النصوص، والتعبيرات النمطية.",
      icon: "🧺",
      color: "#34d399",
      lessons: [
        l("php-u3l1", "المصفوفات المفهرسة", "🔢", 7,
          "array() و[]، الفهرس، الإضافة، count — أول خطوة للتعامل مع مجموعات البيانات.",
          [
            p(`<p>المصفوفة بتخزن أكتر من قيمة في متغير واحد. المصفوفة المفهرسة أرقامها بتبدأ من <code>0</code>. تقدر تعرّفها بـ <code>array(...)</code> أو الاختصار <code>[...]</code>.</p>`),
            code("مصفوفة مفهرسة", String.raw`<?php
$fruits = ["تفاح", "موز", "عنب"];

echo $fruits[0];        // تفاح
$fruits[] = "مانجو";    // إضافة في الآخر
echo count($fruits);    // 4

print_r($fruits);
?>`),
            tb(["العملية", "الكود", "النتيجة"], [
              ["قراءة عنصر", "$fruits[1]", "موز"],
              ["إضافة عنصر", "$fruits[] = \"مانجو\"", "يتضاف في النهاية"],
              ["عدد العناصر", "count($fruits)", "4"],
              ["آخر عنصر", "$fruits[count($fruits)-1]", "مانجو"]
            ]),
            c("tip", "print_r و var_dump", `استخدم <code>print_r</code> لقراءة سريعة، و<code>var_dump</code> لما تحتاج تعرف النوع والطول كمان. للعرض النهائي استخدم HTML منسّق مش الطباعة الخام.`),
            p(`<p>المصفوفة ممكن تحتوي أنواع مختلفة، لكن الأفضل تحافظ على نوع منطقي واحد. ولو محتاج مفاتيح نصية، تبقى <b>associative array</b> وده الدرس اللي بعده.</p>`)
          ],
          [
            q("أول فهرس في مصفوفة مفهرسة عادةً يكون إيه؟", ["1", "0", "-1", "أي رقم"], 1, "PHP بتبدأ الفهرسة من 0 افتراضيًا."),
            q("إزاي تضيف عنصر في آخر مصفوفة؟", ["$arr[] = \"x\"", "$arr->add(\"x\")", "append($arr, \"x\")", "$arr + \"x\""], 0, "$arr[] = \"x\" بتضيف عنصر جديد في آخر المصفوفة."),
            q("إيه اللي بترجعه count؟", ["عدد العناصر", "آخر عنصر", "نوع المصفوفة", "أول عنصر"], 0, "count بترجع عدد عناصر المصفوفة.")
          ]),

        l("php-u3l2", "المصفوفات الترابطية والمتعددة", "🗂️", 8,
          "=>، مفاتيح نصية، ومصفوفات جوه مصفوفات — الشكل اللي بيشبه صفوف قاعدة البيانات.",
          [
            p(`<p>المصفوفة الترابطية بتستخدم مفاتيح نصية بدل الأرقام: <code>["name" => "طالب", "age" => 21]</code>. ده بيخلي الكود أوضح، وبيشبه صف من جدول في قاعدة البيانات.</p>`),
            code("Associative array", String.raw`<?php
$user = [
  "name" => "طالب",
  "age"  => 21,
  "city" => "القاهرة"
];

echo $user["name"];
echo $user["age"];

foreach ($user as $key => $value) {
  echo "$key: $value<br>";
}
?>`),
            p(`<p>المصفوفة المتعددة (multidimensional) هي مصفوفة جوه مصفوفة. أكتر استخدام عملي: قائمة مستخدمين أو منتجات، كل عنصر مصفوفة ترابطية.</p>`),
            code("قائمة مستخدمين", String.raw`<?php
$users = [
  ["name" => "طالب", "role" => "admin"],
  ["name" => "سارة",  "role" => "editor"],
  ["name" => "Omar",  "role" => "viewer"]
];

foreach ($users as $user) {
  echo $user["name"] . " - " . $user["role"] . "<br>";
}
?>`),
            tb(["الدالة", "الوظيفة"], [
              ["array_keys", "ترجع كل المفاتيح"],
              ["array_values", "ترجع كل القيم"],
              ["in_array", "هل القيمة موجودة؟"],
              ["array_key_exists", "هل المفتاح موجود حتى لو قيمته null؟"],
              ["array_search", "يرجع المفتاح المطابق أو false"],
              ["array_map", "طبّق دالة على كل عنصر ويرجع مصفوفة"],
              ["array_filter", "احتفظ بالعناصر اللي بتطابق شرطاً"],
              ["array_merge", "دمج مصفوفات، ومفاتيح string تُكتب وnumeric تُضاف"],
              ["array_sum", "مجموع القيم الرقمية"],
              ["sort / asort", "ترتيب القيم / مع الحفاظ على المفاتيح"]
            ]),
            c("warn", "المفتاح لازم يكون موجود", `لو قرأت <code>$user["email"]</code> والمفتاح مش موجود، PHP 8 بتطلّع Warning. استخدم <code>$user["email"] ?? ""</code> أو <code>isset($user["email"])</code>.`)
          ],
          [
            q("إيه الفرق بين مصفوفة مفهرسة وترابطية؟", ["الترابطية بتستخدم مفاتيح نصية", "المفهرسة أسرع دايمًا", "الترابطية للملفات بس", "مفيش فرق"], 0, "الترابطية مفاتيحها نصية أو مختلطة، والمفهرسة مفاتيحها أرقام متسلسلة."),
            q("إزاي تمر على مصفوفة ترابطية بالقيمة والمفتاح؟", ["foreach ($arr as $k => $v)", "foreach ($arr as $v)", "for ($i=0; $i<count($arr); $i++)", "while ($arr)"], 0, "الصيغة foreach ($arr as $key => $value) بتديك المفتاح والقيمة."),
            q("إيه وظيفة in_array؟", ["ترتيب المصفوفة", "تتحقق من وجود قيمة", "تحذف عنصر", "تضيف مفتاح"], 1, "in_array بترجع true لو القيمة موجودة في المصفوفة.")
          ]),

        l("php-u3l3", "المرور على المصفوفات", "🔄", 6,
          "foreach هو الأساس، ومعاه المؤشر الداخلي reset/key/next/current.",
          [
            p(`<p><code>foreach</code> هي الطريقة المفضلة للمرور على المصفوفات. ولو محتاج تتحكم في المؤشر الداخلي، فيه <code>reset</code> و<code>key</code> و<code>current</code> و<code>next</code>.</p>`),
            code("foreach", String.raw`<?php
$scores = ["Ali" => 90, "Mona" => 85, "Omar" => 70];

foreach ($scores as $name => $score) {
  echo "$name: $score<br>";
}
?>`),
            code("المؤشر الداخلي", String.raw`<?php
$items = ["a", "b", "c"];
reset($items);            // رجّع المؤشر للبداية
while (($key = key($items)) !== null) {
  echo "$key = " . current($items) . "<br>";
  next($items);
}
?>`),
            tb(["الدالة", "الوظيفة"], [
              ["reset", "ترجّع المؤشر لأول عنصر"],
              ["key", "ترجع مفتاح العنصر الحالي"],
              ["current", "ترجع قيمة العنصر الحالي"],
              ["next", "تنقل المؤشر للعنصر التالي"],
              ["end", "تنقل المؤشر لآخر عنصر"]
            ]),
            c("tip", "foreach أفضل في 95% من الحالات", `المؤشر الداخلي مفيد في حالات خاصة، لكن foreach أوضح وأقل عرضة للأخطاء. متخلطش بينهم في نفس المصفوفة من غير ما تعرف تأثير كل دالة.`),
            p(`<p>لو بتتعامل مع مصفوفة كبيرة جدًا، خد بالك من الأداء. في الغالب foreach كفاية، ومحتاج تفكير في الذاكرة بس لو البيانات ضخمة جدًا.</p>`)
          ],
          [
            q("أي دالة بترجع قيمة العنصر الحالي؟", ["key", "current", "next", "reset"], 1, "current بترجع قيمة العنصر اللي المؤشر الداخلي عليه."),
            q("إزاي ترجّع المؤشر لأول المصفوفة؟", ["reset($arr)", "next($arr)", "end($arr)", "key($arr)"], 0, "reset بترجع المؤشر لأول عنصر."),
            q("أفضل طريقة للمرور على مصفوفة عادية؟", ["foreach", "while + next", "for مع count", "do-while"], 0, "foreach أوضح وأأمن للاستخدام اليومي.")
          ]),

        l("php-u3l4", "دوال النصوص والمقارنة", "🔤", 7,
          "strlen وtrim وstrtoupper وstr_replace وstrcmp — والتعامل الصح مع النصوص العربية.",
          [
            p(`<p>PHP فيها مكتبة ضخمة لدوال النصوص. أهمها: <code>strlen</code> للطول، <code>trim</code> لحذف المسافات، <code>strtoupper</code> / <code>strtolower</code> للحالة، <code>str_replace</code> للاستبدال، و<code>substr</code> لتقطيع جزء.</p>`),
            code("دوال النصوص", String.raw`<?php
$name = "  طالب  ";
$clean = trim($name);

echo strlen($clean);          // عدد البايتات
echo mb_strlen($clean);       // عدد الحروف (أفضل للعربي)
echo strtoupper("php");       // PHP
echo str_replace("PHP", "PHP 8", "أنا بحب PHP");
echo substr("PHP Quest", 0, 3); // PHP
?>`),
            p(`<p>للمقارنة: <code>==</code> بتقارن القيمة بعد تحويل النوع، لكن النصوص غالبًا محتاجة مقارنة دقيقة. <code>strcmp</code> بترجع <code>0</code> إذا النصين متساويين، عدد <b>أصغر من صفر</b> إذا النص الأول قبل التاني، أو عدد <b>أكبر من صفر</b> إذا بعده؛ لا تعتمد على أن الرقم المختلف هو بالضبط <code>-1</code> أو <code>1</code>. الفصل الأصلي بيستخدم التبسيط <code>-1</code>/<code>1</code>، لكن PHP manual بيقول شرط المهم <code>&lt;0</code> / <code>===0</code> / <code>&gt;0</code>. وفيه <code>strcasecmp</code> للمقارنة بدون حساسية لحالة الحروف.</p>`),
            code("strcmp", String.raw`<?php
$result = strcmp("apple", "banana");
echo $result; // عدد أصغر من صفر لأن apple قبل banana (ليس بالضبط -1)

if (strcmp("PHP", "php") !== 0) {
  echo "مختلفين بسبب حالة الحروف";
}
?>`),
            tb(["الدالة", "الاستخدام"], [
              ["strlen", "طول النص بالبايت"],
              ["mb_strlen", "عدد الحروف مع Unicode"],
              ["trim", "حذف المسافات من الطرفين"],
              ["str_replace", "استبدال نص بنص"],
              ["substr", "جزء من النص"],
              ["strcmp", "مقارنة أبجدية"]
            ]),
            c("warn", "العربي وstrlen", `الحرف العربي في UTF-8 بياخد أكتر من بايت، فـ <code>strlen</code> ممكن ترجع رقم أكبر من عدد الحروف. استخدم <code>mb_strlen</code> و<code>mb_substr</code> لو بتتعامل مع عربي.`)
          ],
          [
            q("إيه أفضل دالة لعدد حروف نص عربي؟", ["strlen", "mb_strlen", "count", "strcmp"], 1, "mb_strlen بتحسب عدد الحروف مع دعم Unicode، وده الأدق للعربي."),
            q("إيه اللي بترجعه strcmp لو النصين متساويين؟", ["عدد أصغر من صفر", "عدد أكبر من صفر", "0", "null"], 2, "strcmp بترجع 0 لو النصين متساويين."),
            q("إيه وظيفة trim؟", ["تحذف المسافات من الطرفين", "تحوّل الحروف لكبيرة", "تقارن النصوص", "تقطع النص"], 0, "trim بتحذف المسافات (وأحرف التحكم) من بداية ونهاية النص.")
          ]),

        l("php-u3l5", "التعبيرات النمطية Regex", "🧬", 9,
          "preg_match وpreg_replace: بحث ذكي في النصوص بأنماط، مش مجرد نص ثابت.",
          [
            p(`<p>التعبير النمطي (Regular Expression) هو نمط بتبحث بيه في النص. PHP بتدعم <b>PCRE</b> عبر <code>preg_match</code> للبحث و<code>preg_replace</code> للاستبدال. النمط بيتحط بين محددين، غالبًا <code>/.../</code>.</p>`),
            code("preg_match", String.raw`<?php
$email = "user@example.com";

if (preg_match("/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/", $email)) {
  echo "إيميل صحيح";
} else {
  echo "إيميل غير صحيح";
}
?>`),
            p(`<p>أهم الرموز: <code>^</code> بداية النص، <code>$</code> نهايته، <code>.</code> أي حرف، <code>[]</code> مجموعة حروف، <code>-</code> مدى، <code>\\b</code> حدود الكلمة، و<code>\\d</code> رقم. الكميات: <code>*</code> صفر أو أكثر، <code>+</code> واحد أو أكثر، <code>?</code> صفر أو واحد، <code>{2,5}</code> من 2 لـ 5.</p>`),
            c("warn", "Case sensitivity والمطابقة الحقيقية", `الفصل الأصلي يذكر أن <code>preg_match</code> بتعمل <b>case-insensitive</b> matching؛ في PHP الحديث، PCRE بتكون <b>case-sensitive</b> افتراضيًا. لو عايز case-insensitive استخدم flag <code>i</code> مثل <code>/pattern/i</code>. وإذا pattern وُجد، <code>preg_match</code> بترجع <code>1</code>، وإذا لم يُوجد <code>0</code>، وإذا حدث خطأ <code>false</code>؛ استخدم <code>if (preg_match(...))</code> للحالة الناجحة.`),
            tb(["الرمز", "المعنى", "مثال"], [
              ["^", "بداية النص", "^PHP"],
              ["$", "نهاية النص", "PHP$"],
              [".", "أي حرف واحد", "p.p"],
              ["\\d", "رقم", "\\d{3}"],
              ["\\w", "حرف/رقم/شرطة سفلية", "\\w+"],
              ["[...]", "مجموعة حروف", "[A-Za-z]"],
              ["[[:alpha:]]", "POSIX alpha جوه []", "[[:alpha:]]+"],
              ["[[:digit:]]", "POSIX digit", "[[:digit:]]+"],
              ["[[:alnum:]]", "POSIX alnum", "[[:alnum:]]+"],
              ["[[:space:]]", "POSIX whitespace", "[[:space:]]+"],
              ["[[:lower:]]", "POSIX lower", "[[:lower:]]+"],
              ["[[:upper:]]", "POSIX upper", "[[:upper:]]+"],
              ["[[:alpha:][:digit:]]", "POSIX classes combined", "[[:alpha:][:digit:]]+"],
              ["+ * ?", "كميات", "a+ / a* / a?"],
              ["(...)", "مجموعة وقبض", "(\\d{3})-(\\d{4})"]
            ]),
            p(`<p>الفصل الأصلي يقول إن finding multiple instances needs repeated <code>preg_match</code> وإزالة matched instances بـ <code>preg_replace</code>. في PHP الحديث، <code>preg_match_all</code> أسهل: بتجمع كل المطابقات وكمان full match + captures.</p>`),
            code("preg_match_all", String.raw`<?php
$text = "2026-12-11 2026-12-12 ليس تاريخ";
preg_match_all("/\d{4}-\d{2}-\d{2}/", $text, $matches);

print_r($matches[0]);      // كل المطابقات كاملة
// preg_match_all("/(\d{4})-(\d{2})-(\d{2})/", $text, $m);
// $m[1] كل قيم المجموعة الأولى، $m[2] كل قيم المجموعة التانية...
?>`),
            p(`<p>الفصل الأصلي يشرح <code>preg_replace</code>: pattern + replacement + search → return string modified. مفيدة لتنظيف النص أو find multiple instances + remove matched instances، لكن <code>preg_match_all</code> أبسط لما تحتاج جمع كل المطابقات من غير تعديل النص.</p>`),
            code("preg_replace + captures", String.raw`<?php
$phone = "010-1234-5678";
$clean = preg_replace("/[^0-9]/", "", $phone);
echo $clean; // 01012345678

$date = "2026-12-11";
if (preg_match("/^(\d{4})-(\d{2})-(\d{2})$/", $date, $m)) {
  echo "السنة: " . $m[1];
  echo "الشهر: " . $m[2];
  echo "اليوم: " . $m[3];
}
?>`),
            c("warn", "Regex مش سحر", `متكتبش نمط معقد من أول مرة. اختبره على حالات صحيحة وخاطئة. وفيه مواقع زي regex101 تساعدك تشوف المطابقات خطوة بخطوة.`),
            p(`<p>مثال شائع: التحقق من رقم موبايل مصري: <code>/^01[0125][0-9]{8}$/</code>. جرّب تفهم كل جزء قبل ما تستخدمه.</p>`)
          ],
          [
            q("أي دالة بتستخدم للبحث بنمط Regex؟", ["preg_match", "str_replace", "trim", "count"], 0, "preg_match بتبحث عن نمط PCRE في نص."),
            q("إيه معنى ^ في بداية النمط؟", ["نهاية النص", "بداية النص", "أي حرف", "رقم"], 1, "^ بتربط النمط ببداية النص."),
            q("إيه اللي بيتحط في $m بعد preg_match بـ captures؟", ["كل المطابقة ثم المجموعات", "اسم الملف", "عدد الأسطر", "نوع المتغير"], 0, "$m[0] المطابقة الكاملة، و$m[1] أول مجموعة، وهكذا.")
          ]),

        l("php-u3l6", "تطبيق: مدقق بيانات", "✅", 8,
          "مصفوفة مدخلات + دوال تحقق + Regex + رسائل أخطاء — نموذج عملي لتنظيف البيانات.",
          [
            p(`<p>هنبني مدقق بيانات بسيط لمستخدم: اسم، إيميل، ورقم موبايل. كل حقل له قاعدة، ولو فيه خطأ بنجمّعه في مصفوفة أخطاء.</p>`),
            code("validator.php", String.raw`<?php
function validateUser(array $data): array {
  $errors = [];

  $name = trim($data["name"] ?? "");
  if (mb_strlen($name) < 3) {
    $errors["name"] = "الاسم لازم 3 حروف على الأقل";
  }

  $email = trim($data["email"] ?? "");
  if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors["email"] = "الإيميل غير صحيح";
  }

  $phone = trim($data["phone"] ?? "");
  if (!preg_match("/^01[0125][0-9]{8}$/", $phone)) {
    $errors["phone"] = "رقم الموبايل غير صحيح";
  }

  return $errors;
}

$errors = validateUser([
  "name" => "طالب",
  "email" => "user@example.com",
  "phone" => "01012345678"
]);

if (empty($errors)) {
  echo "كل البيانات صحيحة";
} else {
  print_r($errors);
}
?>`),
            c("tip", "افصل التحقق عن العرض", `خلي دالة التحقق ترجع مصفوفة أخطاء، وبعدين اعرض الرسائل في HTML. ده يخليك تقدر تستخدم نفس الدالة في API أو CLI.`),
            p(`<p>جرّب تضيف حقول: تاريخ ميلاد، دولة، وكلمة مرور. لكل حقل قاعدة واضحة ورسالة خطأ مفهومة. ده أساس أي فورم احترافي.</p>`)
          ],
          [
            q("ليه بنرجع مصفوفة أخطاء من دالة التحقق؟", ["عشان نفصل المنطق عن العرض ونعرض كل الأخطاء", "عشان الكود يبقى أطول", "عشان نمنع الدالة", "عشان نطبع بس"], 0, "الرجوع بمصفوفة أخطاء بيخلي العرض مرن ويسمح بجمع كل المشاكل مرة واحدة."),
            q("أي فلتر مناسب للتحقق من إيميل؟", ["FILTER_VALIDATE_EMAIL", "FILTER_SANITIZE_STRING", "FILTER_VALIDATE_INT", "FILTER_NONE"], 0, "filter_var مع FILTER_VALIDATE_EMAIL بتحقق من صيغة الإيميل."),
            q("إيه أفضل من كتابة رسائل الأخطاء جوه دالة التحقق؟", ["رجوع الأخطاء وعرضها في طبقة العرض", "echo مباشرة", "die", "حذف الأخطاء"], 0, "فصل التحقق عن العرض بيخلي الكود أنظف وقابل لإعادة الاستخدام.")
          ])
      ]
    },

    /* ================= UNIT 4 ================= */
    {
      id: "php-u4",
      title: "الويب والنماذج والجلسات",
      subtitle: "GET وPOST، تأمين الفورم، الكوكيز، الجلسات، ورفع الملفات.",
      icon: "🌐",
      color: "#60a5fa",
      lessons: [
        l("php-u4l1", "GET و POST والـ Superglobals", "📨", 7,
          "إزاي البيانات بتوصل للسيرفر، وإيه الفرق بين $_GET و$_POST و$_SERVER.",
          [
            p(`<p>لما المستخدم يبعت فورم، البيانات بتوصل للسيرفر في Request. لو الميثود <code>GET</code>، البيانات بتظهر في الـ URL وبتتقرأ من <code>$_GET</code>. لو <code>POST</code>، البيانات في جسم الطلب وبتتقرأ من <code>$_POST</code>.</p>`),
            code("form بسيط", String.raw`<form method="post" action="welcome.php">
  <input type="text" name="name" placeholder="اسمك">
  <button type="submit">إرسال</button>
</form>

<?php
// welcome.php
$name = $_POST["name"] ?? "";
echo "أهلًا " . htmlspecialchars($name);
?>`),
            tb(["المصفوفة", "فيها إيه"], [
              ["$_GET", "قيم Query String في الـ URL"],
              ["$_POST", "قيم الفورم المرسل بـ POST"],
              ["$_SERVER", "معلومات السيرفر والطلب (REQUEST_METHOD، ...)"],
              ["$_COOKIE", "قيم الكوكيز"],
              ["$_SESSION", "بيانات الجلسة"],
              ["$_FILES", "ملفات مرفوعة"],
              ["$_ENV", "متغيرات البيئة"],
              ["$_REQUEST", "GET + POST + COOKIE حسب request_order، لكن explicit input أفضل"],
              ["$GLOBALS", "مصفوفة بتدخل على المتغيرات العامة في scope"]
            ]),
            c("warn", "GET مش مكان للأسرار", `كلمة المرور أو البيانات الحساسة لازم تتبعت بـ POST مش GET، لأن GET بتتخزن في التاريخ واللوجات وقد تظهر في الـ URL.`),
            p(`<p><b>Superglobals</b> هي مصفوفات جاهزة متاحة في أي مكان في السكربت. لازم تتحقق من وجود المفتاح قبل استخدامه: <code>isset($_POST["name"])</code> أو <code>??</code>.</p>`)
          ],
          [
            q("فين بتتقرأ بيانات فورم POST؟", ["$_GET", "$_POST", "$_SERVER", "$_COOKIE"], 1, "بيانات POST بتتقرأ من المصفوفة السوبرجلوبال $_POST."),
            q("ليه GET مش مناسب لكلمات المرور؟", ["لأن البيانات تظهر في URL وتتخزن في اللوجات", "لأنه أبطأ", "لأنه مش بيدعم العربية", "لأنه بيتحذف"], 0, "GET بتحط البيانات في URL، وده خطر للبيانات الحساسة."),
            q("إزاي تعرف طريقة الطلب؟", ["$_SERVER[\"REQUEST_METHOD\"]", "$_GET[\"method\"]", "date()", "phpinfo()"], 0, "$_SERVER[\"REQUEST_METHOD\"] بيرجع GET أو POST أو غيره.")
          ]),

        l("php-u4l2", "فورم آمن وتحقق من المدخلات", "🛡️", 8,
          "trim وfilter_var وhtmlspecialchars — قاعدة ذهبية: أي بيانات من المستخدم غير موثوقة.",
          [
            p(`<p>أي بيانات جاية من المستخدم (<code>$_GET</code>, <code>$_POST</code>, <code>$_COOKIE</code>, <code>$_FILES</code>) مش موثوقة. لازم تتحقق من الشكل، وتنظّف، وتطبع بأمان.</p>`),
            st([
              { title: "1) تحقق من الوجود", text: "استخدم isset أو ?? قبل قراءة المفتاح." },
              { title: "2) نظّف", text: "trim للمسافات، وتحويل النوع لو رقم." },
              { title: "3) تحقق", text: "filter_var أو Regex أو شروط واضحة." },
              { title: "4) اطبع بأمان", text: "htmlspecialchars قبل أي إخراج في HTML." }
            ]),
            code("تحقق وإخراج آمن", String.raw`<?php
$name = trim($_POST["name"] ?? "");
$email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);

$errors = [];
if (mb_strlen($name) < 3) {
  $errors[] = "الاسم قصير";
}
if (!$email) {
  $errors[] = "الإيميل غير صحيح";
}
?>
<?php if ($errors): ?>
  <ul>
    <?php foreach ($errors as $error): ?>
      <li><?= htmlspecialchars($error) ?></li>
    <?php endforeach; ?>
  </ul>
<?php endif; ?>`),
            tb(["الخطر", "الحل"], [
              ["XSS", "htmlspecialchars عند العرض"],
              ["SQL Injection", "Prepared Statements (PDO)"],
              ["بيانات ناقصة", "تحقق من الوجود والقيم"],
              ["ملفات خطرة", "تحقق من النوع والحجم والاسم"],
              ["CSRF", "Token في الفورم + تحقق في السيرفر"]
            ]),
            c("warn", "filter_var مش كافية لوحدها", `فلتر الإيميل بيتحقق من الشكل بس. لو الإيميل لازم يكون فريد، لازم تسأل قاعدة البيانات. ولو بتخزن HTML، استخدم مكتبة تنظيف متخصصة.`),
            c("info", "فورم ذاتية المعالجة (Self-processing form)", `تقدر تخلي الفورم ترجع لنفس الصفحة بدل ملف تاني: استخدم <code>action="&lt;?= htmlspecialchars($_SERVER['PHP_SELF']) ?&gt;"</code> أو سيب <code>action</code> فاضي، وبعد الإرسال اتحقق بـ <code>isset($_POST["submit"])</code> مع <code>$_SERVER["REQUEST_METHOD"] === "POST"</code>، ولو فيه خطأ استخدم <code>die()</code> أو اعرض رسالة التحقق. في الكود الحديث الأفضل تسيب <code>action</code> فاضي أو تهرّب <code>PHP_SELF</code> بـ <code>htmlspecialchars</code> لتجنب XSS.`),
            p(`<p>لاحظ إننا بنطبع رسائل الأخطاء بـ <code>htmlspecialchars</code> كمان، لأنها ممكن تحتوي على مدخلات. القاعدة: <b>أي إخراج في HTML لازم يكون مهرّب</b>.</p>`)
          ],
          [
            q("إيه اللي بيمنع XSS عند طباعة نص المستخدم؟", ["htmlspecialchars", "trim", "strlen", "count"], 0, "htmlspecialchars بتحوّل الرموز الخاصة لـ entities فالمتصفح يعرضها كنص."),
            q("filter_input(INPUT_POST, \"email\", FILTER_VALIDATE_EMAIL) بترجع إيه لو الإيميل غلط؟", ["false", "0", "null", "خطأ"], 0, "بترجع false لو القيمة غير صالحة، أو null لو المفتاح مش موجود."),
            q("إيه أول خطوة قبل قراءة $_POST[\"name\"]؟", ["التأكد إنها موجودة بـ isset أو ??", "طبعها", "حذفها", "تحويلها لـ array"], 0, "لازم تتأكد من وجود المفتاح قبل استخدامه.")
          ]),

        l("php-u4l3", "الكوكيز", "🍪", 7,
          "setcookie و$_COOKIE — بيانات صغيرة على جهاز المستخدم، وإمتى تستخدمها.",
          [
            p(`<p>الكوكي قطعة بيانات صغيرة السيرفر بيخزنها على جهاز المستخدم. السيرفر بيقرأها في الطلبات الجاية من <code>$_COOKIE</code>. بتستخدم لتذكر تفضيل أو حالة بسيطة، مش لتخزين بيانات حساسة.</p>`),
            code("setcookie", String.raw`<?php
setcookie("theme", "dark", [
  "expires" => time() + 60 * 60 * 24 * 30, // 30 يوم
  "path" => "/",
  "httponly" => true,
  "samesite" => "Lax"
]);

echo $_COOKIE["theme"] ?? "light";
?>`),
            tb(["النوع", "المدة"], [
              ["Session cookie", "بتنتهي لما المتصفح يتقفل"],
              ["Persistent cookie", "لها تاريخ انتهاء محدد"],
              ["HttpOnly", "JavaScript ما تقدرش تقرأها"],
              ["Secure", "بتتبعت عبر HTTPS فقط"],
              ["SameSite", "تحكم إرسالها مع الطلبات من مواقع تانية"]
            ]),
            c("info", "تفاصيل الفصل الأصلي", `الكوكي يُخزّن من السيرفر على جهاز المستخدم، والسيرفر يقدر يقرأ فقط الكوكيز اللي هو أضافها، والمتصفح لا يرسل الكوكيز التابعة لمواقع أخرى (Third-party cookies). <code>setcookie</code> يأخذ name وvalue، وthird optional argument expiration. الأصلي يشرح Session cookie وPersistent cookie، ويذكر إن تمرير name فقط يحذف cookie؛ النسخة الحديثة/الأكيدة هي قيمة فارغة أو expiration في الماضي + <b>نفس</b> <code>path</code>/<code>domain</code> التي ضُبطت عند إنشاء الكوكي. وخد بالك: لو المستخدم قافل الكوكيز أو مسحها، الكوكي مش هتتبعت أو هتختفي، فمتبنيش حالة أساسية عليها لوحدها واستخدم الجلسات/تخزين السيرفر للحالة المهمة.`),
            c("warn", "setcookie قبل أي إخراج", `لازم تستدعي <code>setcookie</code> قبل أي HTML أو مسافات، لأنها بتضيف Header. لو ظهر خطأ "headers already sent"، يبقى فيه إخراج قبلها.`),
            p(`<p>لحذف كوكي: <code>setcookie("theme", "", time() - 3600, "/");</code>. لكن تذكر إن المستخدم يقدر يعدّل الكوكيز، فمتعتمدش عليها في قرارات أمنية حساسة.</p>`)
          ],
          [
            q("فين بتتقرأ الكوكيز في PHP؟", ["$_COOKIE", "$_GET", "$_POST", "$_SESSION"], 0, "الكوكيز المتاحة للطلب بتظهر في $_COOKIE."),
            q("إيه فايدة HttpOnly؟", ["تمنع JavaScript من قراءة الكوكي", "تسرّع الموقع", "تحذف الكوكي", "تشفّرها"], 0, "HttpOnly بتمنع وصول JavaScript للكوكي، وده يقلل خطر XSS."),
            q("إمتى لازم تستدعي setcookie؟", ["قبل أي إخراج", "بعد HTML", "في آخر الصفحة", "بعد session_start فقط"], 0, "setcookie بتضيف Header، فلازم تتنفّذ قبل أي إخراج.")
          ]),

        l("php-u4l4", "الجلسات Sessions", "🔑", 8,
          "session_start و$_SESSION — تتبّع المستخدم من غير ما تخزّن كل حاجة في الكوكي.",
          [
            p(`<p>الجلسة بتخلي السيرفر يتذكر المستخدم بين الطلبات. PHP بتنشئ Session ID وبتخزنه في كوكي، والبيانات نفسها بتتخزن على السيرفر في <code>$_SESSION</code>. ده أفضل من تخزين بيانات حساسة في الكوكي.</p>`),
            code("login + session", String.raw`<?php
session_start();

$_SESSION["user_id"] = 5;
$_SESSION["name"] = "طالب";

echo "أهلًا " . htmlspecialchars($_SESSION["name"]);

// logout
// session_unset();
// session_destroy();
?>`),
            tb(["الخطوة", "الكود"], [
              ["بدء الجلسة", "session_start();"],
              ["تخزين قيمة", "$_SESSION[\"key\"] = $value;"],
              ["قراءة قيمة", "$_SESSION[\"key\"] ?? null"],
              ["حذف كل القيم", "session_unset();"],
              ["إنهاء الجلسة", "session_destroy();"]
            ]),
            c("warn", "بعد تسجيل الدخول", `استخدم <code>session_regenerate_id(true)</code> بعد تسجيل الدخول لمنع Session Fixation. واستخدم <code>password_hash</code> و<code>password_verify</code> لكلمات المرور.`),
            p(`<p>الجلسة بتفيد في: تسجيل الدخول، سلة المشتريات، رسائل Flash، وحماية الفورم بـ CSRF Token. لكن متخزّنش فيها بيانات ضخمة أو كلمات مرور خام.</p>`),
            c("info", "Logout آمن", `لتسجيل الخروج لا يكفي <code>session_unset()</code>. امسح القيم، أنهِ session، وإن أمكن أرسل session cookie expired. <code>$params = session_get_cookie_params();</code> ثم <code>$_SESSION=[];</code> ثم <code>session_destroy();</code>، و<code>setcookie(session_name(), "", time()-42000, $params["path"], $params["domain"], $params["secure"], $params["httponly"]);</code>. راجع PHP manual session destroy وsession fixation.`)
          ],
          [
            q("فين بتتخزن بيانات الجلسة؟", ["على السيرفر", "في المتصفح بس", "في قاعدة البيانات دايمًا", "في الـ URL"], 0, "PHP بتخزن بيانات الجلسة على السيرفر، والمتصفح بيحتفظ بـ Session ID."),
            q("إيه اللي لازم نعمله بعد تسجيل الدخول؟", ["session_regenerate_id", "setcookie theme", "حذف الجلسة", "إيقاف السيرفر"], 0, "regenerate ID بيمنع Session Fixation."),
            q("أي دالة بتبدأ الجلسة؟", ["session_start", "session_begin", "start_session", "cookie_start"], 0, "session_start() لازم تتنفّذ قبل استخدام $_SESSION.")
          ]),

        l("php-u4l5", "رفع الملفات", "📤", 7,
          "$_FILES وmove_uploaded_file — وإزاي تمنع رفع ملفات خطرة.",
          [
            p(`<p>رفع الملفات بيتم بفورم <code>enctype="multipart/form-data"</code> وميثود POST. بيانات الملف بتظهر في <code>$_FILES</code>، وبعد التحقق بتنقل الملف بـ <code>move_uploaded_file</code>.</p>`),
            code("upload.php", String.raw`<form method="post" enctype="multipart/form-data">
  <input type="file" name="avatar" accept="image/*">
  <button>رفع</button>
</form>

<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $file = $_FILES["avatar"] ?? null;

  if ($file && $file["error"] === UPLOAD_ERR_OK) {
    if ($file["size"] > 2 * 1024 * 1024) {
      die("الملف أكبر من 2MB");
    }

    $ext = strtolower(pathinfo($file["name"], PATHINFO_EXTENSION));
    $mime = mime_content_type($file["tmp_name"]);
    $allowedExtensions = ["jpg", "jpeg", "png"];
    $allowedMimes = ["image/jpeg", "image/png"];

    if (!in_array($ext, $allowedExtensions, true) ||
        !in_array($mime, $allowedMimes, true)) {
      die("نوع الصورة غير مسموح");
    }
    if (getimagesize($file["tmp_name"]) === false) {
      die("محتوى الصورة غير صحيح");
    }

    $safeName = bin2hex(random_bytes(8)) . "." . ($ext === "jpeg" ? "jpg" : $ext);
    $destination = __DIR__ . "/uploads/" . $safeName;
    if (!move_uploaded_file($file["tmp_name"], $destination)) {
      die("فشل نقل الملف");
    }
    echo "تم الرفع";
  }
}
?>`),
            tb(["الخطر", "التحقق"], [
              ["ملف كبير", "$file[\"size\"]"],
              ["نوع خطر", "mime_content_type + الامتداد"],
              ["اسم خطير", "غيّر الاسم بالكامل"],
              ["مكان التنفيذ", "خزّن خارج public أو امنع التنفيذ"],
              ["فشل الرفع", "$file[\"error\"]"]
            ]),
            c("warn", "متثقش في الامتداد", `المستخدم يقدر يسمي ملف PHP بـ <code>image.jpg.php</code>. تحقق من الـ MIME، غيّر الاسم، وخزّن الملفات في مجلد مش قابل للتنفيذ.`),
            p(`<p>كمان تحقق من أبعاد الصور لو محتاج، وحدد حد أقصى للحجم في إعدادات PHP (<code>upload_max_filesize</code> و<code>post_max_size</code>).</p>`)
          ],
          [
            q("فين بتظهر بيانات الملف المرفوع؟", ["$_FILES", "$_GET", "$_POST", "$_SESSION"], 0, "بيانات الملف المرفوع بتظهر في $_FILES."),
            q("أي دالة بتنقل الملف من مكانه المؤقت؟", ["move_uploaded_file", "copy", "rename", "upload"], 0, "move_uploaded_file بتنقل الملف المرفوع بأمان."),
            q("إيه أهم تحقق أمني للملف؟", ["النوع والحجم والاسم", "لونه", "اسم المستخدم", "سرعة الرفع"], 0, "لازم تتحقق من MIME والحجم والامتداد وتغيّر الاسم.")
          ]),

        l("php-u4l6", "تطبيق: تسجيل دخول وسلة", "🛒", 9,
          "Session + password_hash + تحقق + سلة مشتريات — أول تطبيق ويب متماسك.",
          [
            p(`<p>هنبني نموذج تسجيل دخول بسيط: بريد وكلمة مرور، تخزين آمن للهاش، وجلسة. وبعدها سلة مشتريات بسيطة في <code>$_SESSION</code>.</p>`),
            code("login.php", String.raw`<?php
session_start();

$users = [
  "user@example.com" => [
    "name" => "طالب",
    "hash" => password_hash("secret123", PASSWORD_DEFAULT)
  ]
];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);
  $password = $_POST["password"] ?? "";

  if ($email && isset($users[$email]) &&
      password_verify($password, $users[$email]["hash"])) {
    session_regenerate_id(true);
    $_SESSION["user"] = $users[$email]["name"];
    header("Location: dashboard.php");
    exit;
  } else {
    $error = "بيانات الدخول غير صحيحة";
  }
}
?>
<form method="post">
  <input type="email" name="email" required>
  <input type="password" name="password" required>
  <button>دخول</button>
</form>
<?php if (!empty($error)) echo htmlspecialchars($error); ?>`),
            code("cart.php", String.raw`<?php
session_start();

$id = (int) ($_GET["id"] ?? 0);
if ($id > 0) {
  $_SESSION["cart"][$id] = ($_SESSION["cart"][$id] ?? 0) + 1;
}

foreach ($_SESSION["cart"] ?? [] as $productId => $qty) {
  echo "منتج $productId - الكمية $qty<br>";
}
?>`),
            c("warn", "متخزّنش كلمات المرور", `في تطبيق حقيقي، كلمات المرور بتتخزن في قاعدة البيانات كـ hash باستخدام <code>password_hash</code>، ومتخزّنهاش في الكود أو في الجلسة.`),
            p(`<p>ده تطبيق تعليمي. في المشروع الحقيقي هتضيف قاعدة بيانات (الوحدة الجاية)، CSRF Token، وتسجيل خروج يمسح الجلسة.</p>`)
          ],
          [
            q("أي دالة بنستخدمها للتحقق من كلمة المرور؟", ["password_verify", "md5", "sha1", "base64"], 0, "password_verify بتقارن كلمة المرور بالهاش الآمن."),
            q("إزاي نخزّن كلمة المرور؟", ["password_hash", "نص صريح", "md5 فقط", "في الكوكي"], 0, "password_hash بتولّد هاش آمن مع salt."),
            q("إزاي نخلي السلة تفضل بين الصفحات؟", ["$_SESSION", "$_GET", "$_COOKIE فقط", "متغير محلي"], 0, "Session بتخلي البيانات متاحة بين الطلبات.")
          ])
      ]
    },

    /* ================= UNIT 5 ================= */
    {
      id: "php-u5",
      title: "PHP وقواعد البيانات",
      subtitle: "من mysql_* القديمة إلى PDO وPrepared Statements — وربط PHP بـ MySQL بأمان.",
      icon: "🗄️",
      color: "#f59e0b",
      lessons: [
        l("php-u5l1", "من mysql_* إلى PDO", "🔌", 7,
          "دوال الفصل القديمة اتشالت — إيه البديل، وليه PDO أفضل.",
          [
            p(`<p>الفصل الأصلي كان بيستخدم <code>mysql_connect</code> و<code>mysql_select_db</code> و<code>mysql_query</code> و<code>mysql_fetch_row</code>، وكان بيذكر كمان <code>mysql_real_escape_string</code> و<code>mysql_error</code> و<code>mysql_close</code>. دوال <code>mysql_*</code> القديمة <b>deprecated</b> واتشالت من PHP 7، ومينفعش تستخدمها في أي كود حديث.</p>`),
            tb(["القديم (mysql_*)", "الحديث (PDO)"], [
              ["mysql_connect", "new PDO(...)"],
              ["mysql_select_db", "اسم قاعدة البيانات في DSN"],
              ["mysql_query", "$pdo->query() أو prepare/execute؛ في mysql_query الأصلية يمكن تنفيذ INSERT أو DELETE التي لا ترجع نتائج، وفي PDO استخدم exec() للعبارات التي لا ترجع rows إن لم تحتج قيماً مربوطة"],
              ["mysql_fetch_row", "$stmt->fetch(PDO::FETCH_NUM) أو PDO::FETCH_ASSOC"],
              ["mysql_fetch_assoc", "$stmt->fetch(PDO::FETCH_ASSOC) / fetchAll(PDO::FETCH_ASSOC)"],
              ["mysql_fetch_array", "$stmt->fetch(PDO::FETCH_NUM) أو PDO::FETCH_ASSOC أو PDO::FETCH_BOTH"],
              ["mysql_num_rows", "SELECT COUNT(*)، أو count($stmt->fetchAll())، أو rowCount حسب driver والسياق"],
              ["mysql_affected_rows", "$stmt->rowCount() بعد INSERT/UPDATE/DELETE"],
              ["mysql_insert_id", "$pdo->lastInsertId()"],
              ["mysql_free_result", "$stmt->closeCursor() أو $stmt=null؛ PDO مش محتاج mysql_free_result"],
              ["mysql_real_escape_string", "Prepared Statements"],
              ["mysql_error", "PDOException + errorInfo"],
              ["mysql_errno", "PDOException::getCode + PDO::errorInfo"],
              ["mysql_close", "$pdo = null / مفيش mysql_close؛ الاتصال بيتسكر تلقائيًا"]
            ], "لو شفت كود mysql_* في مشروع، ده مؤشر إنه قديم ومحتاج تحديث."),
            p(`<p><b>PDO</b> (PHP Data Objects) طبقة موحدة للتعامل مع أكتر من قاعدة بيانات: MySQL وPostgreSQL وSQLite. و<b>mysqli</b> بديل خاص بـ MySQL. في الكورس هنستخدم PDO لأنه أنسب وأكثر مرونة.</p>`),
            c("warn", "متستخدمش mysql_*", `حتى لو لقيت كود قديم شغال، متبنِ عليه. الدوال دي مش موجودة في PHP الحديث، وأي كود جديد لازم يستخدم PDO أو MySQLi مع Prepared Statements.`),
            code("شكل الاتصال الحديث", String.raw`<?php
$dsn = "mysql:host=localhost;dbname=shop;charset=utf8mb4";
$pdo = new PDO($dsn, "root", "", [
  PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
  PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
?>`)
          ],
          [
            q("ليه بنستخدم PDO بدل mysql_*؟", ["لأن mysql_* اتشالت ومش آمنة/حديثة", "لأن PDO أبطأ", "لأن PDO للصور", "لأن mysql_* أفضل"], 0, "دوال mysql_* اتشالت من PHP 7، وPDO بتدعم Prepared Statements وأكتر من قاعدة بيانات."),
            q("إيه وظيفة DSN؟", ["بيحدد نوع قاعدة البيانات والمكان", "بيحفظ كلمة المرور", "بيطبع النتائج", "بيعمل جدول"], 0, "DSN هو Data Source Name، وبيحدد الـ driver والمضيف واسم قاعدة البيانات."),
            q("أي وضع أخطاء أفضل مع PDO؟", ["PDO::ERRMODE_EXCEPTION", "PDO::ERRMODE_SILENT", "PDO::ERRMODE_WARNING فقط", "مفيش"], 0, "EXCEPTION بيخليك تتعامل مع الأخطاء بـ try/catch بشكل واضح.")
          ]),

        l("php-u5l2", "اتصال PDO آمن", "🔐", 8,
          "new PDO، try/catch، وPrepared Statements — الطريقة الصح لتمرير بيانات المستخدم.",
          [
            p(`<p>الاتصال بيتم بـ <code>new PDO($dsn, $user, $pass, $options)</code>. الأفضل تحطه في ملف إعدادات وتستخدم <code>try/catch</code> عشان تتعامل مع فشل الاتصال من غير ما تعرض تفاصيل حساسة للمستخدم.</p>`),
            code("connection.php", String.raw`<?php
function db(): PDO {
  static $pdo = null;
  if ($pdo instanceof PDO) return $pdo;

  $dsn = "mysql:host=localhost;dbname=shop;charset=utf8mb4";
  try {
    $pdo = new PDO($dsn, "root", "", [
      PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
      PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
      PDO::ATTR_EMULATE_PREPARES => false,
    ]);
  } catch (PDOException $e) {
    error_log($e->getMessage());
    die("تعذّر الاتصال بقاعدة البيانات");
  }
  return $pdo;
}
?>`),
            p(`<p><b>Prepared Statement</b> بيفصل الـ SQL عن البيانات. بتحط <code>?</code> أو <code>:name</code> مكان القيمة، وبعدين تربط القيمة بـ <code>bindValue</code> أو <code>execute</code>. ده بيمنع SQL Injection لأن البيانات مش بتتفسّر كأوامر SQL.</p>`),
            code("Prepared Statement", String.raw`<?php
$stmt = db()->prepare("SELECT * FROM users WHERE email = :email");
$stmt->execute(["email" => $email]);
$user = $stmt->fetch();

if ($user) {
  echo "أهلًا " . htmlspecialchars($user["name"]);
}
?>`),
            c("warn", "متعملش concatenation", `متحطش <code>$email</code> جوه نص SQL مباشرة. استخدم دائمًا placeholders. حتى لو استخدمت <code>quote()</code>، Prepared Statements تبقى أأمن وأوضح.`),
            p(`<p>خلي بالك من <code>charset=utf8mb4</code> عشان تدعم العربي والإيموجي. وفعّل <code>ATTR_EMULATE_PREPARES => false</code> عشان تستفيد من الـ prepared statements الحقيقية في MySQL.</p>`)
          ],
          [
            q("إيه اللي بيمنع SQL Injection؟", ["Prepared Statements", "trim", "strlen", "htmlspecialchars فقط"], 0, "Prepared Statements بتفصل SQL عن البيانات، فالمدخلات ما بتتفسّرش كأوامر."),
            q("إزاي نمرر قيمة لـ Prepared Statement؟", ["execute([...]) أو bindValue", "نلصقها في النص", "نستخدم eval", "نحذفها"], 0, "execute بتاخد مصفوفة قيم، أو bindValue/bindParam."),
            q("إيه أفضل طريقة للتعامل مع فشل الاتصال؟", ["try/catch وتسجيل الخطأ", "عرض رسالة PDO للمستخدم", "die بالباسورد", "تجاهل الخطأ"], 0, "سجّل التفاصيل في اللوج واعرض رسالة عامة للمستخدم.")
          ]),

        l("php-u5l3", "CRUD بـ PDO", "🧱", 9,
          "SELECT وINSERT وUPDATE وDELETE، fetch/fetchAll، والمعاملات (Transactions).",
          [
            p(`<p>CRUD = Create, Read, Update, Delete. مع PDO: <code>query</code> للاستعلامات الثابتة، و<code>prepare/execute</code> لأي بيانات من المستخدم. <code>fetch</code> بيرجع صف واحد، و<code>fetchAll</code> كل الصفوف.</p>`),
            code("قراءة البيانات", String.raw`<?php
$stmt = db()->prepare("SELECT id, name, price FROM products WHERE price > :min");
$stmt->execute(["min" => 100]);
$products = $stmt->fetchAll();

foreach ($products as $product) {
  echo htmlspecialchars($product["name"]) . " - " . $product["price"] . "<br>";
}
?>`),
            code("إضافة وتعديل وحذف", String.raw`<?php
// INSERT
$stmt = db()->prepare("INSERT INTO products (name, price) VALUES (?, ?)");
$stmt->execute(["Laptop", 1200]);
$newId = db()->lastInsertId();

// UPDATE
$stmt = db()->prepare("UPDATE products SET price = ? WHERE id = ?");
$stmt->execute([1100, $newId]);

// DELETE
$stmt = db()->prepare("DELETE FROM products WHERE id = ?");
$stmt->execute([$newId]);
?>`),
            tb(["العملية", "SQL", "PDO"], [
              ["Create", "INSERT", "prepare + execute"],
              ["Read", "SELECT", "query/fetchAll أو prepare"],
              ["Update", "UPDATE", "prepare + execute"],
              ["Delete", "DELETE", "prepare + execute"],
              ["آخر ID", "-", "lastInsertId()"]
            ]),
            p(`<p>لو عندك أكتر من عملية لازم تنجح كلها أو تفشل كلها، استخدم Transaction: <code>beginTransaction()</code> ثم <code>commit()</code> أو <code>rollBack()</code> عند الخطأ.</p>`),
            code("Transaction", String.raw`<?php
try {
  db()->beginTransaction();
  db()->prepare("UPDATE accounts SET balance = balance - ? WHERE id = ?")
      ->execute([100, 1]);
  db()->prepare("UPDATE accounts SET balance = balance + ? WHERE id = ?")
      ->execute([100, 2]);
  db()->commit();
} catch (Exception $e) {
  db()->rollBack();
  echo "فشل التحويل";
}
?>`),
            c("tip", "اختبر على بيانات تجريبية", `قبل أي UPDATE أو DELETE على بيانات حقيقية، جرّب على نسخة تجريبية وتأكد من شرط WHERE. من غير WHERE، كل الصفوف هتتأثر.`)
          ],
          [
            q("إيه الفرق بين fetch وfetchAll؟", ["fetch صف واحد، fetchAll كل الصفوف", "fetch أسرع دايمًا", "fetchAll للـ INSERT", "مفيش فرق"], 0, "fetch بترجع الصف التالي، وfetchAll بترجع كل النتائج."),
            q("إمتى نستخدم Transaction؟", ["لما عمليات متعددة لازم تنجح أو تفشل مع بعض", "لكل SELECT", "لطباعة HTML", "لرفع الصور"], 0, "Transaction بتحافظ على اتساق البيانات في العمليات المرتبطة."),
            q("إيه اللي بترجعه lastInsertId؟", ["ID آخر صف تم إدخاله", "عدد الصفوف", "اسم الجدول", "آخر خطأ"], 0, "lastInsertId بترجع الـ ID المولّد لآخر INSERT.")
          ]),

        l("php-u5l4", "الأمان: SQL Injection وXSS وCSRF", "🛡️", 9,
          "أشهر 3 ثغرات في تطبيقات الويب — وإزاي PHP الحديث بتحميك منها.",
          [
            p(`<p>الأمان مش خاصية تُضاف في الآخر، هو طريقة كتابة. في PHP، أهم 3 مخاطر: <b>SQL Injection</b> من استعلامات مبنية بالنصوص، <b>XSS</b> من طباعة مدخلات زي ما هي، و<b>CSRF</b> من طلبات بتتنفّذ من غير إذن المستخدم.</p>`),
            tb(["الثغرة", "إزاي بتحصل", "الوقاية"], [
              ["SQL Injection", "لصق مدخلات المستخدم في SQL", "Prepared Statements + تحقق"],
              ["XSS", "طباعة مدخلات كـ HTML", "htmlspecialchars + CSP"],
              ["CSRF", "طلب من موقع تاني بجلسة المستخدم", "CSRF Token + SameSite"],
              ["Session Fixation", "ID جلسة معروف", "session_regenerate_id"],
              ["كلمات مرور ضعيفة", "تخزين خام أو md5", "password_hash + password_verify"]
            ]),
            code("CSRF Token", String.raw`<?php
session_start();
if (empty($_SESSION["csrf"])) {
  $_SESSION["csrf"] = bin2hex(random_bytes(32));
}
?>
<form method="post">
  <input type="hidden" name="csrf" value="<?= htmlspecialchars($_SESSION["csrf"]) ?>">
  <button>حفظ</button>
</form>

<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $token = $_POST["csrf"] ?? "";
  if (!is_string($token) || !hash_equals($_SESSION["csrf"], $token)) {
    die("طلب غير صالح");
  }
}
?>`),
            c("warn", "htmlspecialchars مش بديل عن كل حاجة", `htmlspecialchars بتحمي عرض HTML، لكنها مش بتحمي SQL ولا JavaScript جوه سياق خاص. لكل سياق فيه حماية مناسبة.`),
            p(`<p>كمان: استخدم HTTPS، خزّن الأسرار خارج الكود (متغيرات بيئة)، حدّث PHP والمكتبات، وحدد صلاحيات قاعدة البيانات بأقل قدر ممكن. الأمان طبقات مش طبقة واحدة.</p>`),
            code("password_hash", String.raw`<?php
$hash = password_hash($password, PASSWORD_DEFAULT);

if (password_verify($password, $storedHash)) {
  echo "كلمة المرور صحيحة";
}
?>`)
          ],
          [
            q("إيه أفضل حماية من SQL Injection؟", ["Prepared Statements", "trim", "htmlspecialchars", "md5"], 0, "Prepared Statements بتفصل البيانات عن SQL."),
            q("إيه اللي بيمنع XSS عند عرض نص؟", ["htmlspecialchars", "PDO", "password_hash", "setcookie"], 0, "htmlspecialchars بتحوّل الرموز لـ entities."),
            q("إيه وظيفة CSRF Token؟", ["يتأكد إن الطلب من الفورم بتاعك", "يشفّر كلمة المرور", "يسرّع الموقع", "يحذف الكوكيز"], 0, "Token عشوائي في الفورم والجلسة بيثبت إن الطلب أصلي.")
          ]),

        l("php-u5l5", "تطبيق: CRUD كامل", "📝", 10,
          "منتج/مقال: إضافة، عرض، تعديل، حذف — بـ PDO وتنظيم بسيط.",
          [
            p(`<p>هنبني CRUD بسيط لجدول <code>posts</code>: عنوان ومحتوى. كل الصفحات بتستخدم <code>db()</code> وPrepared Statements.</p>`),
            code("schema.sql", String.raw`CREATE TABLE posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`),
            code("list.php + create.php", String.raw`<?php
require_once __DIR__ . "/connection.php";

$posts = db()->query("SELECT * FROM posts ORDER BY id DESC")->fetchAll();

foreach ($posts as $post) {
  echo "<h2>" . htmlspecialchars($post["title"]) . "</h2>";
  echo "<p>" . nl2br(htmlspecialchars($post["body"])) . "</p>";
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $title = trim($_POST["title"] ?? "");
  $body  = trim($_POST["body"] ?? "");

  if ($title !== "" && $body !== "") {
    $stmt = db()->prepare("INSERT INTO posts (title, body) VALUES (?, ?)");
    $stmt->execute([$title, $body]);
    header("Location: list.php");
    exit;
  }
}
?>`),
            c("tip", "افصل الصفحات", `خلي صفحة للعرض وصفحة للإضافة وصفحة للتعديل. أو استخدم Front Controller واحد يوجّه حسب <code>?action=</code>. التنظيم أهم من عدد الملفات.`),
            p(`<p>متطلبات المشروع: اتصال PDO، جدول، عرض، إضافة، تعديل، حذف، تحقق، وتهريب الإخراج. لو عملت كل ده، أنت جاهز للوحدة الأخيرة.</p>`)
          ],
          [
            q("إيه أفضل طريقة لعرض محتوى المقال؟", ["htmlspecialchars + nl2br", "echo مباشر", "eval", "base64"], 0, "htmlspecialchars بتمنع XSS وnl2br بتحوّل الأسطر لـ <br>."),
            q("إزاي نحمي INSERT من SQL Injection؟", ["prepare + execute", "لصق القيم", "trim فقط", "md5"], 0, "Prepared Statement بيفصل القيم عن الاستعلام."),
            q("ليه بنعمل redirect بعد POST ناجح؟", ["لمنع إعادة إرسال الفورم عند التحديث", "لتسريع الموقع", "لحذف البيانات", "لإخفاء الأخطاء"], 0, "PRG (Post/Redirect/Get) بيمنع تكرار الإرسال.")
          ])
      ]
    },

    /* ================= UNIT 6 ================= */
    {
      id: "php-u6",
      title: "مشروع نهائي ومراجعة",
      subtitle: "هيكل مشروع PHP، الأخطاء والاستثناءات، مشروع مدونة، وخريطة مراجعة.",
      icon: "🏁",
      color: "#fb7185",
      lessons: [
        l("php-u6l1", "هيكل مشروع PHP", "🏗️", 7,
          "فصل الملفات، config، includes، وfront controller — من سكربت متفرق لمشروع منظم.",
          [
            p(`<p>المشروع الجيد مش ملف واحد ضخم. الأفضل تفصل: <code>config/</code> للإعدادات، <code>src/</code> للدوال والكلاسات، <code>public/</code> للملفات المتاحة للويب، و<code>views/</code> للقوالب.</p>`),
            code("هيكل مقترح", String.raw`project/
├── public/
│   ├── index.php
│   └── assets/
├── src/
│   ├── db.php
│   └── helpers.php
├── views/
│   ├── header.php
│   └── footer.php
└── config/
    └── config.php`),
            tb(["المجلد", "فيه إيه"], [
              ["public", "نقطة الدخول والملفات العامة"],
              ["src", "الكود المنطقي والدوال والكلاسات"],
              ["views", "قوالب HTML"],
              ["config", "الإعدادات والأسرار"],
              ["uploads", "ملفات مرفوعة (خارج public أو بحماية)"]
            ]),
            c("warn", "الأسرار خارج public", `ملف فيه كلمة مرور قاعدة البيانات مينفعش يكون متاح من المتصفح. حطه خارج public، واستخدم متغيرات بيئة.`),
            p(`<p><b>Front Controller</b> معناه كل الطلبات تعدي على <code>index.php</code>، وهو يوجّه للصفحة المناسبة. ده بيسهّل الأمان والـ Routing والتحديث.</p>`)
          ],
          [
            q("فين مكان ملف الإعدادات الآمن؟", ["خارج public", "جوه public", "في مجلد الصور", "في الـ URL"], 0, "الإعدادات والأسرار لازم تكون خارج المسار المتاح للويب."),
            q("إيه فايدة Front Controller؟", ["نقطة دخول واحدة وتوجيه مركزي", "يسرّع كل صفحة", "يلغي الحاجة لـ PHP", "يخزن الصور"], 0, "Front Controller بيمر كل الطلبات على ملف واحد للتوجيه والتحكم."),
            q("إيه أفضل مكان لملفات العرض؟", ["views/", "public/", "uploads/", "config/"], 0, "القوالب بتتحط في views وتتضمن من الكود.")
          ]),

        l("php-u6l2", "الأخطاء والاستثناءات", "🚨", 7,
          "error_reporting، try/catch/finally، وthrow — إزاي تتعامل مع الفشل بهدوء.",
          [
            p(`<p>الأخطاء جزء من الحياة. في التطوير عايز تشوفها، وفي الإنتاج عايز تسجلها من غير ما تعرض تفاصيل للمستخدم. PHP فيها <code>error_reporting</code> و<code>display_errors</code> وExceptions.</p>`),
            code("try / catch / finally", String.raw`<?php
try {
  $pdo = new PDO($dsn, $user, $pass);
  $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
  error_log($e->getMessage());
  echo "حدث خطأ، حاول لاحقًا";
} finally {
  echo "انتهت المحاولة";
}
?>`),
            tb(["الإعداد", "التطوير", "الإنتاج"], [
              ["display_errors", "On", "Off"],
              ["error_reporting", "E_ALL", "E_ALL مع تسجيل"],
              ["log_errors", "اختياري", "On"],
              ["رسالة المستخدم", "تفصيلية", "عامة"]
            ]),
            c("warn", "متسرّبش تفاصيل", `رسائل PDO ممكن تحتوي على اسم الجدول أو مسار الملف. سجّلها في اللوج واعرض رسالة عامة للمستخدم.`),
            p(`<p>استخدم <code>throw new Exception("...")</code> للفشل المتوقع، و<code>finally</code> للتنظيف. ولو عندك طبقات، اعمل Exception مخصصة لكل نوع خطأ.</p>`)
          ],
          [
            q("فين نعرض الأخطاء؟", ["في التطوير فقط", "دايمًا للمستخدم", "في الإنتاج", "في الـ URL"], 0, "في الإنتاج نعرض رسالة عامة ونسجل التفاصيل."),
            q("إيه وظيفة finally؟", ["تنفّذ كود بعد try/catch سواء نجح أو فشل", "توقف السكربت", "تطبع فقط", "تعرّف دالة"], 0, "finally بيتنفّذ دايمًا، ومفيد للتنظيف."),
            q("أي Exception مناسبة لأخطاء PDO؟", ["PDOException", "RuntimeException", "LogicException", "ErrorException"], 0, "PDO بيرمي PDOException في وضع ERRMODE_EXCEPTION.")
          ]),

        l("php-u6l3", "مشروع نهائي: مدونة بسيطة", "📰", 10,
          "اجمع كل حاجة: PDO، Sessions، تحقق، تهريب، وتنظيم — مدونة صغيرة كاملة.",
          [
            p(`<p>المشروع النهائي: مدونة بسيطة فيها قائمة مقالات، صفحة مقال، إضافة/تعديل/حذف للمشرف، وتسجيل دخول. هنستخدم PDO وSessions وHTML آمن.</p>`),
            st([
              { title: "1) قاعدة البيانات", text: "جدول users وجدول posts. اربط posts بـ user_id." },
              { title: "2) الاتصال", text: "connection.php بـ PDO وERRMODE_EXCEPTION." },
              { title: "3) المصادقة", text: "login/logout، password_hash/verify، session_regenerate_id." },
              { title: "4) CRUD المقالات", text: "إنشاء، عرض، تعديل، حذف — كلها Prepared Statements." },
              { title: "5) العرض", text: "views + htmlspecialchars + CSRF Token للفورم." },
              { title: "6) الاختبار", text: "جرّب مدخلات خاطئة، محاولات SQL Injection، وملفات مش صورة." }
            ]),
            code("posts schema", String.raw`CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  body TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);`),
            c("tip", "اقلبها لمشروعك", `بدل المدونة، اعمل متجر صغير (منتجات/أقسام)، أو نظام مهام (مستخدمين/مهام)، أو مكتبة (كتب/استعارات). نفس المهارات.`),
            p(`<p>المشروع ده هو اللي هيثبت إنك فهمت PHP مش بس حفظت Syntax. ركّز على الأمان والتنظيم، مش على شكل الصفحة.</p>`)
          ],
          [
            q("إيه أهم حاجة في مشروع CRUD؟", ["الأمان والتحقق والتنظيم", "الألوان", "عدد الملفات", "اسم المشروع"], 0, "الأمان والتحقق والتنظيم هما اللي بيفرقوا في مشروع حقيقي."),
            q("إزاي نربط posts بـ users؟", ["Foreign Key user_id", "نحط الاسم في كل مقال", "نحذف users", "نستخدم كوكي"], 0, "FK user_id بيضمن العلاقة الصحيحة."),
            q("إيه اللي لازم نختبره قبل التسليم؟", ["مدخلات خاطئة ومحاولات حقن وحدود الملفات", "سرعة الإنترنت", "حجم الشاشة فقط", "اسم المتصفح"], 0, "اختبر الحالات السلبية والأمنية، مش الحالة السعيدة بس.")
          ]),

        l("php-u6l4", "مراجعة شاملة وخريطة الطريق", "🧭", 8,
          "خريطة مفاهيم PHP، checklist سريع، والخطوة الجاية بعد الأساسيات.",
          [
            p(`<p>وصلت لآخر الوحدة. خلّي عندك خريطة: <b>اللغة</b> (متغيرات، شروط، حلقات، دوال، arrays، نصوص) → <b>الويب</b> (GET/POST، فورم، كوكيز، جلسات، ملفات) → <b>قواعد البيانات</b> (PDO، CRUD، أمان) → <b>مشروع</b> (تنظيم، أخطاء، نشر).</p>`),
            tb(["الموضوع", "أهم حاجة تفتكرها"], [
              ["Variables", "$ + loosely typed + semicolon"],
              ["Arrays", "indexed / associative / foreach"],
              ["Strings", "double quotes interpolate, single quotes لا"],
              ["Regex", "preg_match للبحث، preg_replace للاستبدال"],
              ["Forms", "تحقق + تهريب + لا تثق في المستخدم"],
              ["Sessions", "بيانات على السيرفر، ID في الكوكي"],
              ["Database", "PDO + Prepared Statements دايمًا"],
              ["Security", "SQL Injection / XSS / CSRF / passwords"],
              ["Structure", "public / src / views / config"]
            ]),
            c("tip", "Checklist قبل أي مشروع", `اتأكد إن كل استعلام فيه Prepared Statement، كل إخراج فيه htmlspecialchars، كل فورم فيه CSRF Token، كل كلمة مرور فيها password_hash، وكل ملف مرفوع متحقق من نوعه وحجمه واسمه.`),
            p(`<p>الخطوة الجاية: <b>Composer</b> لإدارة الحزم، <b>Namespaces</b> و<code>PSR-4</code>، ثم إطار عمل مثل <b>Laravel</b> أو <b>Symfony</b>. الأساس اللي بنيته هنا هو اللي هيخليك تفهم الأطر مش تحفظها.</p>`),
            p(`<p>مرجع أساسي للكورس: Chapter 19 — PHP. ومراجع حديثة: PHP Manual (php.net) وPHP: The Right Way. الكود القديم بـ <code>mysql_*</code> اتبدل هنا بـ PDO عشان تتعلم طريقة شغالة وآمنة في 2026.</p>`)
          ],
          [
            q("إيه أهم قاعدة في التعامل مع مدخلات المستخدم؟", ["لا تثق فيها أبدًا", "اطبعها زي ما هي", "حطها في SQL مباشرة", "استخدم eval"], 0, "أي مدخل من المستخدم لازم يتحقق ويتنقّى ويُهرّب حسب السياق."),
            q("إيه البديل الحديث لـ mysql_query؟", ["PDO prepared statements", "mysql_real_escape_string", "eval", "include"], 0, "PDO مع Prepared Statements هو البديل الحديث والآمن."),
            q("إيه الخطوة الجاية بعد الأساسيات؟", ["Composer وNamespaces وإطار عمل", "ترك PHP", "حفظ الأوامر فقط", "استخدام mysql_*"], 0, "Composer وPSR-4 ثم إطار عمل زي Laravel هي الخطوة الطبيعية.")
          ])
      ]
    },
  ];

  window.PHP_CONTENT = {
    meta: {
      id: "php",
      name: "PHP",
      title: "PHP Quest — تطوير الويب",
      subtitle: "تطوير الويب من الصفر",
      icon: "🐘",
      color: "#8b5cf6"
    },
    units: units,
    glossary: [
      { term: "PHP", ar: "لغة PHP", def: "لغة برمجة مفتوحة المصدر بتشتغل على السيرفر لتوليد صفحات ويب ديناميكية.", ex: "<?php echo \"Hi\"; ?>" },
      { term: "Hypertext Preprocessor", ar: "المعالج المسبق للنصوص التشعبية", def: "الاسم الكامل لـ PHP، وبيوضح إنها بتعالج النص قبل إرساله للمتصفح.", ex: "PHP: Hypertext Preprocessor" },
      { term: "Server-side", ar: "من جهة السيرفر", def: "الكود بيتنفّذ على السيرفر قبل ما الصفحة توصل للمتصفح.", ex: "PHP / Node.js / Python" },
      { term: "Client-side", ar: "من جهة العميل", def: "الكود بيتنفّذ في متصفح المستخدم.", ex: "JavaScript / CSS" },
      { term: "PHP Tag", ar: "علامة PHP", def: "العلامات اللي بتحيط بكود PHP داخل HTML.", ex: "<?php ... ?>" },
      { term: "echo", ar: "أمر الطباعة", def: "بيطبع نص أو قيمة في مخرجات الصفحة.", ex: "echo $name;" },
      { term: "print", ar: "أمر الطباعة", def: "زي echo لكن بيرجع 1 وبيستخدم كتعبير.", ex: "print $name;" },
      { term: "Variable", ar: "متغير", def: "مكان لتخزين قيمة، وبيبدأ بعلامة $ في PHP.", ex: "$age = 21;" },
      { term: "Loosely Typed", ar: "نوع مرن", def: "المتغير مش مربوط بنوع ثابت؛ ممكن يحمل أنواع مختلفة.", ex: "$x = 1; $x = \"نص\";" },
      { term: "Interpolation", ar: "استبدال المتغير", def: "وضع قيمة المتغير جوه نص بين double quotes.", ex: "\"أهلًا $name\"" },
      { term: "Concatenation", ar: "دمج النصوص", def: "لصق نصين أو أكثر باستخدام النقطة.", ex: "\"Hi \" . $name" },
      { term: "gettype", ar: "نوع المتغير", def: "دالة بترجع نوع قيمة المتغير الحالي.", ex: "gettype($price)" },
      { term: "settype", ar: "تغيير النوع", def: "دالة بتغيّر نوع المتغير نفسه وقد تفقد بيانات.", ex: "settype($x, \"integer\")" },
      { term: "Type Casting", ar: "تحويل مؤقت للنوع", def: "إنشاء نسخة بقيمة من نوع جديد من غير تغيير الأصل.", ex: "(int) \"49.99\"" },
      { term: "define", ar: "تعريف ثابت", def: "دالة لتعريف ثابت بقيمة ما بتتغيرش.", ex: "define(\"SITE\", \"PHP Quest\")" },
      { term: "const", ar: "ثابت", def: "طريقة تعريف ثابت وقت الترجمة.", ex: "const MAX = 100;" },
      { term: "Array", ar: "مصفوفة", def: "متغير بيخزن مجموعة قيم مفهرسة.", ex: "[1, 2, 3]" },
      { term: "Indexed Array", ar: "مصفوفة مفهرسة", def: "مصفوفة مفاتيحها أرقام متسلسلة تبدأ من 0.", ex: "$fruits[0]" },
      { term: "Associative Array", ar: "مصفوفة ترابطية", def: "مصفوفة مفاتيحها نصوص واضحة المعنى.", ex: "[\"name\" => \"طالب\"]" },
      { term: "Multidimensional Array", ar: "مصفوفة متعددة الأبعاد", def: "مصفوفة جوه مصفوفة، مثل قائمة صفوف.", ex: "$users[0][\"name\"]" },
      { term: "foreach", ar: "حلقة المرور", def: "حلقة مخصصة للمرور على عناصر المصفوفة.", ex: "foreach ($arr as $v)" },
      { term: "count", ar: "عدد العناصر", def: "دالة بترجع عدد عناصر المصفوفة.", ex: "count($items)" },
      { term: "Internal Pointer", ar: "المؤشر الداخلي", def: "مؤشر بيشاور على العنصر الحالي في المصفوفة.", ex: "reset / next / current" },
      { term: "strcmp", ar: "مقارنة نصوص", def: "دالة بتقارن نصين أبجديًا وترجع عدد أصغر من صفر، أو 0، أو عدد أكبر من صفر. المهم check العلامة.", ex: "strcmp(\"a\", \"b\")" },
      { term: "Regular Expression", ar: "تعبير نمطي", def: "نمط لوصف والبحث عن نصوص معقدة.", ex: "/^\\d{3}$/" },
      { term: "preg_match", ar: "بحث بنمط", def: "دالة بتفحص وجود نمط Regex في نص.", ex: "preg_match($pattern, $text)" },
      { term: "preg_replace", ar: "استبدال بنمط", def: "دالة بتستبدل كل تطابق لنمط بنص بديل.", ex: "preg_replace($pat, $rep, $str)" },
      { term: "Metacharacter", ar: "رمز خاص", def: "رمز له معنى في Regex مثل ^ $ . * + ?", ex: "^ بداية النص" },
      { term: "Quantifier", ar: "كمّية", def: "تحديد عدد مرات ظهور عنصر في Regex.", ex: "{2,5} / + / *" },
      { term: "Character Class", ar: "فئة حروف", def: "مجموعة حروف بين أقواس بيتطابق معها حرف واحد.", ex: "[A-Za-z]" },
      { term: "Superglobal", ar: "سوبرجلوبال", def: "مصفوفة مدمجة متاحة في كل مكان في السكربت.", ex: "$_GET / $_POST / $_SESSION" },
      { term: "$_GET", ar: "بيانات GET", def: "مصفوفة قيم الـ Query String في الرابط.", ex: "$_GET[\"id\"]" },
      { term: "$_POST", ar: "بيانات POST", def: "مصفوفة قيم فورم بيتبعت بـ POST.", ex: "$_POST[\"email\"]" },
      { term: "$_SERVER", ar: "بيانات السيرفر", def: "معلومات عن السيرفر والطلب الحالي.", ex: "$_SERVER[\"REQUEST_METHOD\"]" },
      { term: "$_COOKIE", ar: "بيانات الكوكيز", def: "مصفوفة الكوكيز اللي بعتها المتصفح.", ex: "$_COOKIE[\"theme\"]" },
      { term: "$_SESSION", ar: "بيانات الجلسة", def: "بيانات المستخدم المحفوظة على السيرفر بين الطلبات.", ex: "$_SESSION[\"user_id\"]" },
      { term: "$_FILES", ar: "بيانات الملفات", def: "مصفوفة معلومات الملفات المرفوعة.", ex: "$_FILES[\"avatar\"]" },
      { term: "isset", ar: "هل موجود؟", def: "دالة بتتحقق إن المتغير موجود ومش null.", ex: "isset($_POST[\"name\"])" },
      { term: "empty", ar: "هل فاضي؟", def: "دالة بتتحقق إن القيمة فاضية أو صفر أو null.", ex: "empty($errors)" },
      { term: "htmlspecialchars", ar: "تهريب HTML", def: "دالة بتحوّل الرموز الخاصة لـ entities لمنع XSS.", ex: "htmlspecialchars($name)" },
      { term: "filter_var", ar: "فلترة قيمة", def: "دالة للتحقق أو تنظيف قيمة بفلتر محدد.", ex: "filter_var($email, FILTER_VALIDATE_EMAIL)" },
      { term: "setcookie", ar: "تعيين كوكي", def: "دالة بتبعت كوكي للمتصفح، ولازم تتنفّذ قبل أي إخراج.", ex: "setcookie(\"theme\", \"dark\")" },
      { term: "Session", ar: "جلسة", def: "آلية لتتبع المستخدم وتخزين بياناته على السيرفر.", ex: "session_start();" },
      { term: "PDO", ar: "كائنات بيانات PHP", def: "طبقة موحدة للتعامل مع قواعد بيانات مختلفة.", ex: "new PDO($dsn, $user, $pass)" },
      { term: "DSN", ar: "اسم مصدر البيانات", def: "نص بيحدد نوع قاعدة البيانات ومكانها.", ex: "mysql:host=localhost;dbname=shop" },
      { term: "Prepared Statement", ar: "استعلام مُعد", def: "استعلام بيفصل SQL عن البيانات لمنع الحقن.", ex: "$pdo->prepare(\"SELECT ... WHERE id = ?\")" },
      { term: "SQL Injection", ar: "حقن SQL", def: "ثغرة بيدخل فيها المهاجم أوامر SQL عبر مدخلات غير محمية.", ex: "' OR 1=1 --" },
      { term: "XSS", ar: "حقن سكربت", def: "ثغرة بتحقن JavaScript في صفحة يشوفها مستخدم آخر.", ex: "<script>alert(1)</script>" },
      { term: "CSRF", ar: "تزوير الطلب", def: "ثغرة بتخلي موقع تاني يبعت طلب باسم المستخدم.", ex: "CSRF Token" },
      { term: "password_hash", ar: "هاش كلمة المرور", def: "دالة بتولّد هاش آمن لكلمة المرور مع salt.", ex: "password_hash($pass, PASSWORD_DEFAULT)" },
      { term: "password_verify", ar: "التحقق من كلمة المرور", def: "دالة بتقارن كلمة المرور بالهاش المخزن.", ex: "password_verify($pass, $hash)" },
      { term: "include / require", ar: "تضمين ملف", def: "أوامر لإدخال محتوى ملف PHP داخل ملف آخر.", ex: "require_once __DIR__ . \"/db.php\"" },
      { term: "Exception", ar: "استثناء", def: "كائن بيمثل خطأ ويمكن التقاطه بـ try/catch.", ex: "throw new Exception(\"...\")" },
      { term: "Composer", ar: "مدير الحزم", def: "أداة لإدارة مكتبات PHP والاعتماديات.", ex: "composer require package/name" },
      { term: "Front Controller", ar: "المتحكم الأمامي", def: "ملف دخول واحد بيوجّه كل الطلبات.", ex: "public/index.php" },
      { term: "MVC", ar: "نموذج-عرض-متحكم", def: "نمط معماري بيفصل البيانات والعرض والمنطق.", ex: "Model / View / Controller" }
    ],

    examExtra: [
      q("إيه اللي بيتنفّذ الأول لما تطلب ملف PHP؟", ["كود PHP على السيرفر", "HTML في المتصفح", "JavaScript", "CSS"], 0, "السيرفر بينفّذ PHP الأول، وبعدين يبعت HTML الناتج للمتصفح."),
      q("أي علامة بتفتح كود PHP؟", ["<?php", "<script>", "<%", "<php>"], 0, "العلامة القياسية هي <?php."),
      q("إزاي نطبع متغير جوه نص double quotes؟", ["نكتب $name مباشرة", "نستخدم single quotes", "نستخدم echo فقط", "نستخدم define"], 0, "PHP بتعمل interpolation للمتغير جوه النص لما يكون بين double quotes."),
      q("أي دالة بترجع نوع المتغير؟", ["gettype", "settype", "count", "trim"], 0, "gettype بترجع نوع القيمة الحالي."),
      q("أي دالة بتضيف عنصر لآخر مصفوفة؟", ["$arr[] = $value", "array_push فقط", "$arr + $value", "$arr->append"], 0, "$arr[] = $value بتضيف عنصر جديد في النهاية."),
      q("إيه وظيفة foreach؟", ["المرور على عناصر المصفوفة", "تعريف دالة", "فتح ملف", "حذف متغير"], 0, "foreach حلقة مخصصة للمرور على المصفوفات."),
      q("أي دالة بتقارن نصين أبجديًا؟", ["strcmp", "strlen", "trim", "substr"], 0, "strcmp بترجع <0 أو 0 أو >0، والمهم check العلامة، مش بالضبط -1/1."),
      q("أي دالة بتستخدم Regex للبحث؟", ["preg_match", "str_replace", "strcmp", "count"], 0, "preg_match بتبحث عن نمط PCRE في نص."),
      q("فين بتتقرأ بيانات فورم POST؟", ["$_POST", "$_GET", "$_SERVER", "$_FILES"], 0, "بيانات POST بتتقرأ من $_POST."),
      q("ليه بنستخدم htmlspecialchars؟", ["لمنع XSS", "لتسريع الموقع", "لتشفير كلمة المرور", "لحذف الكوكيز"], 0, "htmlspecialchars بتحوّل الرموز الخاصة لـ entities فتمنع تنفيذ HTML/JS."),
      q("إمتى لازم نستدعي setcookie؟", ["قبل أي إخراج", "بعد HTML", "في آخر الصفحة", "بعد session_destroy"], 0, "setcookie بتضيف Header فلازم تتنفّذ قبل أي إخراج."),
      q("أي دالة بتبدأ الجلسة؟", ["session_start", "session_begin", "start_session", "cookie_start"], 0, "session_start() لازم تتنفّذ قبل استخدام $_SESSION."),
      q("إيه البديل الحديث لدوال mysql_*؟", ["PDO / MySQLi مع Prepared Statements", "mysql_query", "mysql_connect", "eval"], 0, "دوال mysql_* اتشالت، والبديل PDO أو MySQLi مع Prepared Statements."),
      q("إيه اللي بيمنع SQL Injection؟", ["Prepared Statements", "trim", "strlen", "htmlspecialchars"], 0, "Prepared Statements بتفصل البيانات عن أوامر SQL."),
      q("إزاي نخزّن كلمة المرور بأمان؟", ["password_hash", "md5", "sha1", "نص صريح"], 0, "password_hash بتولّد هاش آمن مع salt."),
      q("إيه وظيفة CSRF Token؟", ["يتأكد إن الطلب من فورم الموقع نفسه", "يشفّر البيانات", "يسرّع الصفحة", "يحذف الجلسة"], 0, "Token عشوائي في الفورم والجلسة بيثبت إن الطلب أصلي."),
      q("إيه أفضل طريقة لتمرير قيمة لاستعلام PDO؟", ["execute([...]) أو bindValue", "لصق القيمة في SQL", "eval", "htmlspecialchars فقط"], 0, "execute أو bindValue بتربط القيمة بأمان."),
      q("إيه اللي بيعمله finally؟", ["يتنفّذ دايمًا بعد try/catch", "يوقف السكربت", "يطبع فقط", "يعرّف دالة"], 0, "finally بيتنفّذ سواء نجح try أو فشل."),
      q("فين الأفضل نخزن ملفات الإعدادات؟", ["خارج public", "جوه public", "في مجلد الصور", "في الـ URL"], 0, "الأسرار لازم تكون خارج المسار المتاح للويب."),
      q("إيه الخطوة الجاية بعد أساسيات PHP؟", ["Composer وNamespaces وإطار عمل", "ترك PHP", "mysql_*", "حفظ الأوامر فقط"], 0, "Composer وPSR-4 ثم إطار عمل زي Laravel هي الخطوة الطبيعية.")
    ]
  };
})();
