/* ============================================================
   PHP Quest — Content Expansion
   - دروس جديدة في كل الوحدات (شرح + أمثلة + تحذيرات + أسئلة)
   - كل مرحلة تبقى فيها 30 سؤال على الأقل للامتحان الشامل لتخطي المرحلة
     (30 سؤال / 90% نجاح).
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
  function L(id, title, icon, minutes, tagline, blocks, quiz) {
    return { id: id, title: title, icon: icon, minutes: minutes, tagline: tagline, blocks: blocks, quiz: quiz };
  }

  function addPHP(unitId, lessons) {
    const C = window.PHP_CONTENT;
    if (!C || !Array.isArray(C.units)) return;
    const u = C.units.find(function (x) { return x.id === unitId; });
    if (!u) return;
    u.lessons = u.lessons || [];
    lessons.forEach(function (l) { u.lessons.push(l); });
  }
  function findPHP(lessonId) {
    const C = window.PHP_CONTENT;
    if (!C || !Array.isArray(C.units)) return null;
    for (let i = 0; i < C.units.length; i++) {
      const l = (C.units[i].lessons || []).find(function (x) { return x.id === lessonId; });
      if (l) return l;
    }
    return null;
  }
  function extraPHP(lessonId, questions) {
    const l = findPHP(lessonId);
    if (!l) return;
    l.quiz = l.quiz || [];
    questions.forEach(function (x) { l.quiz.push(x); });
  }

  /* ========================= UNIT 1 ========================= */
  addPHP("php-u1", [
    L("php-u1x1", "PHP Environment + php.ini + Errors + XAMPP + Composer", "⚙️", 9,
      "تشغيل PHP صح، إعدادات البيئة، الأخطاء، وComposer من غير فتوهات.",
      [
        p(`<p><b>PHP CLI</b>: <code>php -v</code> الإصدار، <code>php -m</code> الإضافات، <code>php -i</code> معلومات، <code>php -l file.php</code> فحص syntax، <code>php -S localhost:8000</code> server محلي بسيط، <code>php -a</code> interactive shell. <b>XAMPP / Laragon</b> على Windows بيجهز Apache + PHP + MariaDB/MySQL. <b>phpinfo();</b> بيطبع تفاصيل البيئة — للتطوير بس، مش للـ production.</p>`),
        p(`<p><b>php.ini</b> ملف إعدادات. أهم المفاتيح: <code>display_errors</code>، <code>error_reporting</code>، <code>log_errors</code>، <code>error_log</code>، <code>memory_limit</code>، <code>max_execution_time</code>، <code>upload_max_filesize</code>، <code>post_max_size</code>، <code>default_charset=UTF-8</code>، <code>date.timezone</code>، <code>extension</code>. <code>php_ini_loaded_file()</code> بيرجع مسار ini.</p>`),
        p(`<p>للتطوير: <code>ini_set('display_errors','1'); error_reporting(E_ALL);</code> و<code>zend.assertions=1</code>. للإنتاج: <code>display_errors=0</code>، <code>log_errors=1</code>، <code>error_reporting=E_ALL</code>، أخطاء تتسجل مش تتعرض. بعض الإعدادات لازم تتغير من php.ini قبل startup، وبعضها يقبل <code>ini_set</code> runtime.</p>`),
        p(`<p><b>Composer</b> package manager. <code>composer require vendor/package</code>، <code>composer install</code> من <code>composer.lock</code>، <code>composer update</code>، <code>composer dump-autoload</code>. <code>composer.json</code> بيحدد require + autoload، <code>vendor/</code> packages. PSR-4 مثال <code>"autoload": {"psr-4": {"App\\": "src/"}}</code>. بعدها <code>require __DIR__ . '/vendor/autoload.php';</code>.</p>`),
        c("tip", "First checks", `<code>php -l</code> أول شي. لو syntax error مفيش debugging قبل ما الكود يشتغل. تأكد <code>&lt;?php</code> ومفيش spaces قبله، وUTF-8 بدون BOM عشان headers.`),
        code("Development error setup", String.raw`<?php
declare(strict_types=1);

ini_set('display_errors', '1');
error_reporting(E_ALL);

// php -l hello.php
echo "PHP works";
`)
      ],
      [
        q("إيه الفرق بين `php -l` وتشغيل الصفحة؟", ["php -l بيفحص syntax من غير execution", "php -l بيشغل الكود", "php -l بيشغل PDO", "php -l بينشئ server"], 0, "Lint قبل runtime."),
        q("php -S localhost:8000 بيعمل…", ["server محلي للتطوير", "production server آمن", "composer package", "syntax check"], 0, "Built-in web server."),
        q("display_errors في production المفضل…", ["0 والأخطاء تتسجل log", "1 للمستخدمين", "0 وlog_errors=0", "1 مع phpinfo"], 0, "Don't leak details."),
        q("error_reporting(E_ALL) بيعمل…", ["يخلي كل الأخطاء تتعدي reporting", "يمنع errors", "يطبع CSS", "يغير DB"], 0, "Detection."),
        q("phpinfo() استخدمه…", ["للتطوير لفحص البيئة، مش public production", "في production public", "بدل composer", "لطباعة SQL"], 0, "Info disclosure."),
        q("Composer autoload بيتضاف بـ…", ["require vendor/autoload.php", "include php.ini", "require index.html", "echo composer"], 0, "Autoloading."),
        q("XAMPP / Laragon بيساعدوا على…", ["تشغيل Apache/PHP/DB محليًا على Windows", "تشغيل PHP في المتصفح", "بدون server", "JavaScript only"], 0, "Local stack.")
      ]),
    L("php-u1x2", "العمليات والمعاملات بالتفصيل: === + ?? + Ternary + Precedence", "➗", 9,
      "PHP operators الحقيقية: مقارنة strict، null coalescing، concat، precedence.",
      [
        p(`<p><b>Arithmetic:</b> <code>+ - * / % **</code>. <code>/</code> بيرجع float لو الناتج مش integer exact. <b>Assignment:</b> <code>= += -= *= /= %= **= .= ??=</code>. <b>Comparison:</b> <code>==</code> loose، <code>===</code> same type + value، <code>!=</code>، <code>!==</code>، <code>&lt;</code>، <code>&gt;</code>، <code>&lt;=</code>، <code>&gt;=</code>، <code>&lt;=&gt;</code> spaceship، <code>===</code> strict. <b>Logical:</b> <code>&amp;&amp; || !</code> والكلمات <code>and or xor not</code> لكن precedence مختلفة.</p>`),
        p(`<p><b>Concatenation:</b> <code>.</code> و<code>.=</code>. <b>Interpolation:</b> داخل double quotes، <code>"$name"</code>، <code>"Hello $name"</code>، <code>"{$user['name']}"</code>. <b>Increment:</b> <code>++$x</code> returns incremented، <code>$x++</code> returns old. <b>Decrement</b> نفس الفكرة.</p>`),
        p(`<p><b>Null coalescing:</b> <code>$a ?? $b</code> بترجع <code>$a</code> لو not NULL وإلا <code>$b</code>، من غير warning لو key مش موجود. <code>$a ??= $b</code> assign لو NULL. <b>Ternary:</b> <code>$a ? $b : $c</code>، short <code>$a ?: $b</code>. Nested ternary لازم parentheses للوضوح.</p>`),
        p(`<p><b>Match comparison:</b> <code>match</code> بيستخدم strict <code>===</code>، بينما <code>switch</code> كتير بيستخدم loose <code>==</code>. الـ operator precedence مهمة: <code>&amp;&amp;</code> أعلى precedence من <code>and</code>، <code>||</code> أعلى من <code>or</code>؛ assignment precedence ليها تفاصيل. لما تشك، استخدم parentheses.</p>`),
        c("warn", "Loose comparison pitfalls", `متعتمدش على <code>==</code> للمدخلات. استخدم <code>===</code>، validation، و casting صريح. التفاصيل الكاملة في الوحدة الأولى، لكن القاعدة: strict غالبًا أأمن.`),
        code("Operators example", String.raw`<?php
$a = 5;
$b = 2;

var_dump($a / $b);      // float(2.5)
var_dump($a % $b);      // int(1)
var_dump($a ** $b);     // int(25)

$name = $_POST['name'] ?? 'زائر';
$role = $role ?? 'user';
$label = $name ?: 'زائر';

echo $a > $b ? 'a larger' : 'b larger';
echo $a === '5' ? 'same' : 'different type';
`)
      ],
      [
        q("`===` في PHP بتشترط…", ["نفس القيمة + نفس النوع", "نفس القيمة loose", "NULL", "truthy"], 0, "Strict comparison."),
        q("`??` بترجع القيمة اليمين لو…", ["اليسار NULL أو key مش موجود", "اليسار false", "اليسار ''", "اليسار 0"], 0, "Only NULL."),
        q("`?:` short ternary بترجع اليمين لو…", ["اليسار falsy", "اليسار NULL بس", "اليسار === false", "اليسار string"], 0, "Truthiness."),
        q("`.` في PHP بيعني…", ["concatenation", "addition", "comment", "scope"], 0, "String concat."),
        q("`**` بيعني…", ["power", "xor", "reference", "namespace"], 0, "Exponentiation."),
        q("`$x++` returns…", ["القيمة قبل increment وبتزود بعدها", "القيمة بعد increment", "NULL", "error"], 0, "Post-increment."),
        q("`++$x` returns…", ["القيمة بعد increment", "القيمة قبل", "NULL", "string"], 0, "Pre-increment.")
      ]),
    L("php-u1x3", "أنواع PHP بالتفصيل + Truthiness + strict_types + Type Juggling", "🧬", 9,
      "scalar + compound + special types، conversion، nullable/union، وstrict checking.",
      [
        p(`<p><b>Scalar:</b> bool، int، float، string. <b>Compound:</b> array، object. <b>Special:</b> NULL، resource. <b>Pseudo/callable types:</b> callable، iterable، mixed. <b>Return-only-ish types:</b> void، never، false/true/null standalone types حسب إصدار PHP الحديث. <b>Nullable:</b> <code>?int</code>. <b>Union:</b> <code>int|string</code>. <b>Intersection:</b> <code>Countable&amp;Iterator</code>. DNF types في PHP الحديث. PHP scalar type names في <code>gettype</code> بترجع integer/double/boolean/string مش int/float/bool.</p>`),
        p(`<p><b>Truthiness:</b> Falsy هي <code>false</code>، <code>0</code>، <code>0.0</code>، <code>""</code>، <code>"0"</code>، <code>[]</code>، <code>null</code>. أي حاجة تانية truthy، حتى <code>-1</code>، <code>"false"</code>، <code>"php"</code>، <code>[0]</code>، object. <code>isset</code> بيفحص not NULL + exists، <code>empty</code> بيفحص falsy، <code>??</code> لـ NULL فقط.</p>`),
        p(`<p><b>Type Juggling:</b> PHP بيحوّل types في contexts معينة. مثال <code>"5" + 1</code> numeric string conversion، <code>"5" . 1</code> concat string. <code>(int)</code>، <code>(float)</code>، <code>(string)</code>، <code>(bool)</code>، <code>(array)</code>، <code>(object)</code>. <code>settype</code> بيعدل المتغير. <code>intval</code>، <code>floatval</code>، <code>strval</code>. <code>gettype</code>، <code>get_debug_type</code>، <code>is_int</code>، <code>is_numeric</code>، <code>is_string</code>، <code>is_array</code>، <code>is_null</code>.</p>`),
        p(`<p><code>declare(strict_types=1);</code> لازم أول statement في الملف. بيجعل scalar type checks للـ calls اللي بتتنفذ من الملف ده strict مش coercive، لكن مش بيغيّر internal functions دايمًا ومش بيفرض strictness على callers في files تانية. Scalar return type checks للدوال اللي متعرفة في الملف ده بتتفحص strict لو strict_types مفعّل هنا.</p>`),
        code("Types inspection", String.raw`<?php
declare(strict_types=1);

$value = "100";
var_dump(gettype($value));  // string
var_dump($value);           // string(3) "100"

$num = (int) $value;
var_dump($num);             // int(100)

function add(int $a, int $b): int { return $a + $b; }

// add("1", "2");           // TypeError with strict_types=1 in this file
add((int)$value, 2);
`)
      ],
      [
        q("Falsy values في PHP…", ["false, 0, 0.0, \"\", \"0\", [], null", "false و null بس", "-1", "\"false\""], 0, "Only these falsy."),
        q("\"0\" truthy ولا falsy؟", ["falsy", "truthy", "NULL", "error"], 0, "Numeric zero string."),
        q("\"false\" truthy ولا falsy؟", ["truthy", "falsy", "NULL", "0"], 0, "Non-empty string."),
        q("strict_types=1 لازم…", ["أول statement في الملف بعد <?php", "داخل function", "في php.ini فقط", "آخر سطر"], 0, "Per-file declaration."),
        q("gettype(1) بترجع…", ["integer", "int", "number", "INT"], 0, "PHP type names."),
        q("isset($a['x']) false لو…", ["key مش موجود أو value NULL", "value empty string", "value 0", "value false"], 0, "Only NULL + existence."),
        q("empty($a['x']) true لو…", ["key مش موجود أو value falsy", "value === true", "value === 1", "value === 'x'"], 0, "Falsy.")
      ]),
    L("php-u1x4", "Scope + References + Variable Variables + Constants + Magic + Strings", "📦", 9,
      "إدارة المتغيرات والثوابت والنصوص الخام والنطاقات في PHP.",
      [
        p(`<p><b>Scope:</b> المتغيرات داخل function local، الخارجية مش visible من غير <code>global</code> أو <code>$GLOBALS</code>. <code>static $x=0;</code> داخل function بيحتفظ بالقيمة بين الاستدعاءات. <b>Superglobals</b> متاحة everywhere: $_GET $_POST $_SERVER $_COOKIE $_SESSION $_FILES $_ENV $_REQUEST $GLOBALS.</p>`),
        p(`<p><b>References:</b> <code>$b =&amp; $a;</code> يخلي الاثنين يشاوروا لنفس value. <code>function f(&amp;$x)</code> pass-by-reference. <code>foreach ($arr as &amp;$v)</code> + <code>unset($v)</code>. References بتخلي الكود صعب يتتبع؛ استخدمها لو فيه سبب. <b>Variable variables:</b> <code>$name='color'; $$name='red';</code> → <code>$color='red'</code>. قوية لكن ممكن تخلي debugging صعب.</p>`),
        p(`<p><b>Constants:</b> <code>define('SITE_NAME','X');</code> أو <code>const SITE_NAME='X';</code>. الثوابت مفيش <code>$</code>، وممكن array constants. <code>defined('SITE_NAME')</code>. Class constants <code>class C { public const X=1; }</code> + <code>C::X</code>. <b>Magic constants:</b> __DIR__ __FILE__ __LINE__ __FUNCTION__ __METHOD__ __CLASS__ __TRAIT__ __NAMESPACE__.</p>`),
        p(`<p><b>Strings raw:</b> Single quotes بتقرأ حرفيًا ما عدا <code>\\'</code> و<code>\\\\</code>. Double quotes بتعمل escape + interpolation. <b>Heredoc</b> <code>&lt;&lt;&lt;EOT ... EOT;</code> بتعمل interpolation. <b>Nowdoc</b> <code>&lt;&lt;&lt;'EOT' ... EOT;</code> raw. Closing marker في PHP الحديث ممكن يكون indented، وlabel في البداية بعد <code>&lt;&lt;&lt;</code> من غير space. Comments: <code>//</code>، <code>#</code>، <code>/* */</code>، <code>/** doc */</code>.</p>`),
        p(`<p><b>Namespaces intro:</b> <code>namespace App;</code>، <code>use App\\Service\\Mailer;</code>، fully-qualified <code>\\App\\Service\\Mailer</code>. Namespace والـ autoloading مهمين لمشاريع أكبر. في PHP <code>require</code> + <code>include</code> تحمّل files، لكن namespace لوحده مش autoload.</p>`),
        c("warn", "Arabic + encoding", `ملفات PHP لازم UTF-8. <code>strlen</code> بتعد bytes، وللعربي استخدم <code>mb_strlen</code> و<code>mb_*</code>.`)
      ],
      [
        q("متغير داخل function بيشوف الخارجي؟", ["لا من غير global أو $GLOBALS", "نعم دايمًا", "بس لو echo", "بس لو string"], 0, "Local scope."),
        q("static داخل function بيعني…", ["القيمة بتفضل بين الاستدعاءات", "global permanent", "const", "readonly"], 0, "Calls retain value."),
        q("$a=&$b بيعني…", ["reference لنفس value", "copy", "comparison", "namespace"], 0, "References."),
        q("Variable variable `$$name`…", ["اسم المتغير نفسه من قيمة $name", "concat", "match", "comment"], 0, "Dynamic name."),
        q("const vs define؟", ["const compile-time scope، define runtime global constant غالبًا", "مفيش فرق", "define للـ class", "const للـ arrays بس"], 0, "Scope + timing."),
        q("Heredoc vs Nowdoc؟", ["Heredoc interpolation، Nowdoc raw", "Heredoc raw، Nowdoc interpolation", "مفيش فرق", "Heredoc HTML only"], 0, "EOT vs 'EOT'."),
        q("__DIR__ بيرجع…", ["مجلد الملف الحالي", "URL", "namespace", "class name"], 0, "Reliable paths.")
      ])
  ]);

  /* ========================= UNIT 2 ========================= */
  addPHP("php-u2", [
    L("php-u2x1", "switch + match بالتفصيل", "🔀", 8,
      "الفرق الحقيقي بين switch/match في PHP 8 واختيار الأنسب.",
      [
        p(`<p><b>switch</b> بيقيّم expression ويقارن cases (في PHP loosely compared == غالبًا). مفيش break تلقائي؛ من غير <code>break</code> بيحصل fallthrough. <code>break;</code>، <code>default:</code>، cases order مهمة. ممكن multiple cases يشتركوا في نفس body.</p>`),
        p(`<p><b>match</b> (PHP 8) بيرجع value، comparisons strict <code>===</code>، arms مش statements. <code>match($x) { 1 => 'one', 2,3 => 'two or three', default => 'other' };</code> مفيش fallthrough، مفيش break. لو مفيش match ومفيش default بيرمي <code>UnhandledMatchError</code>. match arms ممكن تكون expression. <code>switch</code> مناسب لما محتاج statements/fallthrough legacy.</p>`),
        code("switch vs match", String.raw`<?php
$status = 'paid';

$label = match ($status) {
    'paid' => 'مدفوع',
    'pending' => 'معلق',
    'cancelled', 'failed' => 'لم يكتمل',
    default => 'غير معروف',
};

switch ($status) {
    case 'paid':
        echo 'مدفوع';
        break;
    case 'pending':
        echo 'معلق';
        break;
    default:
        echo 'غير معروف';
}
`),
        c("warn", "case 1 vs match 1", `switch loose comparison ممكن <code>case 1</code> يطابق "1". match لا. match strict بيخلي bugs واضحة.`)
      ],
      [
        q("match بيستخدم…", ["=== strict comparison", "== loose", "regex", "LIKE"], 0, "Strict."),
        q("match بيرجع…", ["value", "void دايمًا", "statement list", "trigger"], 0, "Expression."),
        q("match من غير default + no match…", ["UnhandledMatchError", "NULL دايمًا", "fallthrough", "warning بس"], 0, "Exception."),
        q("switch من غير break…", ["fallthrough للcase التالي", "بيوقف تلقائي", "خطأ syntax", "match"], 0, "Fallthrough."),
        q("match يدعم multiple conditions؟", ["cond1, cond2 => result", "cond1; cond2", "cond1 && cond2 دايمًا", "cond1 OR cond2"], 0, "Comma-separated."),
        q("switch default…", ["fallback لو مفيش case match", "بيتنفذ دايمًا", "بيمنع break", "match"], 0, "Default."),
        q("match strict مثال...", ["match('1') { 1 => ... } مايطابقش", "match('1') { 1 => ... } يطابق", "match true", "regex"], 0, "Type matters.")
      ]),
    L("php-u2x2", "الحلقات بالتفصيل + break + continue + foreach + References + Generators", "🔁", 9,
      "كل أنواع loops في PHP وكيفية التحكم والتعامل مع arrays وkeys وreferences.",
      [
        p(`<p><b>while</b> condition قبل body. <b>do-while</b> body مرة واحدة على الأقل. <b>for</b> init; condition; increment. <b>foreach</b> للـ arrays/objects. <code>foreach ($a as $v)</code>، <code>foreach ($a as $k => $v)</code>. Nested loops. <b>break;</b> يخرج من أقرب loop، <code>break 2;</code> يخرج اثنين. <b>continue;</b> يتجاوز iteration، <code>continue 2;</code>. <code>break</code>/<code>continue</code> accept numeric depth.</p>`),
        p(`<p><b>Foreach references:</b> <code>foreach ($a as &$v) { $v *= 2; } unset($v);</code>. لو ما unsetش، $v reference يفضل ويؤثر على last element. Copy-on-write: foreach by value مش بيغير array من غير reference. <b>Keys:</b> integer + string keys؛ order insertion order. <b>Generators:</b> <code>function nums() { yield 1; yield 2; }</code>، iterator lazy، <code>yield $k => $v</code>، <code>yield from</code>. مفيدة للبيانات الكبيرة.</p>`),
        code("foreach + break + continue + references", String.raw`<?php
$scores = ['Ali' => 90, 'Mona' => 55, 'Omar' => 70];

foreach ($scores as $name => $score) {
    if ($score < 60) {
        continue;
    }
    echo "$name: $score\n";
    if ($score >= 90) break;
}

foreach ($nums = [1,2,3] as &$n) { $n *= 2; }
unset($n);
`),
        c("warn", "Infinite loops", `while/for لازم condition تتغير. في foreach، متعملش append/unset لنفس array أثناء iteration من غير تصميم واضح.`)
      ],
      [
        q("do-while الفرق؟", ["body يتنفذ مرة على الأقل", "body ممكن مايتنفذش", "لا condition", "foreach"], 0, "Post-test."),
        q("continue بيعمل…", ["يتخطى iteration الحالية", "يخرج من الكل", "يعيد match", "يمسح array"], 0, "Skip."),
        q("break 2 بيعمل…", ["يخرج من اثنين loops", "يكسر 2 chars", "يعيد", "sleep"], 0, "Depth."),
        q("foreach keys بيستخدم…", ["$k => $v", "$v => $k", "$k->v", "$v.key"], 0, "Key/value."),
        q("foreach references لازم بعدها…", ["unset($v) للreference الأخيرة", "break", "match", "echo"], 0, "Hygiene."),
        q("foreach by value بيغير original؟", ["لا", "نعم دايمًا", "لو array object", "في PHP 4 فقط"], 0, "Reference needed."),
        q("Generator بيستخدم…", ["yield lazy values", "RETURN array كاملة بس", "TRUNCATE", "session"], 0, "Iterator.")
      ]),
    L("php-u2x3", "الدوال المتقدمة + Closures + Arrow + Variadic + Spread + Callables", "🧩", 9,
      "دوال PHP 8 كاملة: types، named args، references، recursion، closures، first-class callables.",
      [
        p(`<p><b>Function params:</b> typed params، nullable <code>?int</code>، union <code>int|string</code>، <code>mixed</code>، defaults، <b>named arguments</b> <code>name: $value</code>، variadic <code>...$args</code>. <b>Pass by value</b> default؛ <b>pass by reference</b> <code>&amp;$x</code>. Return types: <code>int</code>، <code>?string</code>، <code>array</code>، <code>void</code>، <code>never</code>، class. <code>static</code>. <b>Recursion</b>. Function scope local.</p>`),
        p(`<p><b>Closures:</b> <code>$fn = function (int $x): int { return $x + $n; };</code>. <code>use ($n)</code> captures by value؛ <code>use (&amp;$n)</code> by reference. <code>$this</code> داخل closure داخل class. <b>Arrow functions:</b> <code>$fn = fn($x) => $x * 2;</code> single expression، auto-capture by value. <b>Spread:</b> <code>array_merge(...$arrays)</code>، <code>$fn(...$args)</code>. Array unpacking + named unpacking حسب PHP version. <b>First-class callable:</b> <code>$fn = strlen(...);</code> PHP 8.1. <b>Callable</b> forms: <code>'strlen'</code>، <code>[$obj,'method']</code>، <code>[Class::class,'method']</code>، <code>Class::method(...)</code>.</p>`),
        code("Advanced functions", String.raw`<?php
function total(int ...$nums): int {
    return array_sum($nums);
}

echo total(1,2,3);       // 6
echo total(...[4,5]);    // 9

$multiplier = 3;
$triple = fn(int $x): int => $x * $multiplier; // captures $multiplier by value

$add = function (int $a, int $b = 0): int { return $a + $b; };
$add(1, b: 2); // named argument for b

$upper = strtoupper(...);
echo $upper('php');
`),
        c("tip", "Defaults + named args", `Named args يخلي optional params وسط call تقدر تستخدمها، لكن راجع version وLibrary API. متعتمدش على order من غير داعي.`)
      ],
      [
        q("Variadic `...$args` بتعمل…", ["تجمع arguments زيادة في array", "تنشر array", "optional واحد", "reference"], 0, "Inside function."),
        q("Spread `...$array` في call…", ["ينشر elements كـ arguments", "يعمل concat", "match", "session"], 0, "Argument unpacking."),
        q("Arrow fn auto-capture…", ["by value", "by reference", "global", "static"], 0, "Single expression."),
        q("Closure `use ($x)`…", ["capture by value؛ `use (&$x)` by reference", "capture by reference دايمًا", "global", "delete"], 0, "Explicit."),
        q("First-class callable `strlen(...)`…", ["Closure wrapping callable", "variadic", "string", "PHP 4"], 0, "PHP 8.1."),
        q("Named arguments مثال…", ["foo(name: $x)", "foo($x => name)", "foo[name]=$x", "foo name=$x"], 0, "name: value."),
        q("Pass by reference بتحتاج…", ["&$param + caller variable", "=== + match", "$$var", "global"], 0, "Modify caller.")
      ]),
    L("php-u2x4", "include + require + Namespaces + Composer + PSR-4 Autoload", "📁", 8,
      "تقسيم الكود، التحميل، والـ namespace + autoloading الاحترافي.",
      [
        p(`<p><b>include / require:</b> <code>include 'file.php';</code> warning ويكمل لو failure؛ <code>require</code> fatal لو failure. <code>include_once</code> / <code>require_once</code> مايحملش نفس الملف مرتين. Paths relative ممكن تخدع؛ استخدم <code>__DIR__ . '/config.php'</code>. Included file ممكن يرجع value بـ <code>return</code>، و<code>$x = require 'x.php';</code>.</p>`),
        p(`<p><b>Namespace:</b> <code>namespace App\\Service;</code>. <code>use App\\Model\\User;</code>، <code>use function</code>، <code>use const</code>، <code>use App\\Long\\Name as N;</code>. Fully-qualified <code>\\App\\Service\\Mailer</code>. Unqualified class name في namespace بيشاور current namespace. Unqualified function في namespace بيرجع global fallback حسب PHP rules، لكن explicit <code>\\trim()</code> ممكن. Constants/functions ليها تفاصيل.</p>`),
        p(`<p><b>Composer PSR-4:</b></p>`),
        code("composer.json autoload", String.raw`{
  "require": {
    "vendor/package": "^1.0"
  },
  "autoload": {
    "psr-4": {
      "App\\": "src/"
    }
  }
}`),
        p(`<p>بعد تعديل autoload: <code>composer dump-autoload</code>. <code>App\\Model\\User</code> → <code>src/Model/User.php</code>. <code>vendor/autoload.php</code> يسجّل autoloader. <b>spl_autoload_register</b> ممكن بيدك بس Composer/PSR-4 أنضف. Class name + file name + namespace + case-sensitive filesystems مهمة. <b>Single responsibility</b>: file واحد class واحد لكل component.</p>`),
        c("warn", "Blank output often headers", `Space أو BOM قبل <?php أو بعد ?> في included files ممكن يمنع headers/cookies/session. اقفل PHP files بدون closing <code>?&gt;</code>.`)
      ],
      [
        q("require vs include الفرق؟", ["require fatal لو failure، include warning + continue", "include fatal", "require warning", "مفيش فرق"], 0, "Strictness."),
        q("include_once / require_once بيعمل…", ["مايحملش نفس file مرتين", "يحمّل مرتين", "namespace", "PDO"], 0, "Prevent redefinition."),
        q("__DIR__ بيفيد لـ…", ["paths موثوقة نسبيًا لملف الحالي", "URL printing", "SQL", "CSS"], 0, "Includes."),
        q("PSR-4 `App\\` => `src/` mapping...", ["App\\Model\\User → src/Model/User.php", "App\\Model\\User → src/App/Model/User.php", "AppModelUser", "src/User"], 0, "Namespace prefix."),
        q("Composer autoload بعد تعديل mapping...", ["composer dump-autoload", "php -S", "php -l", "session_start"], 0, "Regenerate."),
        q("vendor/autoload.php بيـ…", ["loads Composer packages + autoloading", "loads php.ini", "runs server", "starts session"], 0, "Bootstrap."),
        q("`use` في namespace…", ["alias/import name، مش include file لوحده", "require file", "session", "PDO connect"], 0, "Namespace import.")
      ])
  ]);

  /* ========================= UNIT 3 ========================= */
  addPHP("php-u3", [
    L("php-u3x1", "المصفوفات بالتفصيل + Keys + isset + empty + unset + in_array + array_search", "📚", 9,
      "PHP arrays ordered maps كاملة: keys، values، existence، searching.",
      [
        p(`<p><b>PHP arrays</b> ordered maps. Keys integer + string. Numeric strings ممكن تتحول integers، floats truncated (مع precision concerns)، bool/null casting، invalid keys error. Value can be any type incl arrays/objects. Insertion order محفوظة. Creation <code>[]</code> أو <code>array()</code>. Assignment <code>$a[]=$x;</code>، <code>$a[key]=$x;</code>. Append + overwrite. <code>count($a)</code>.</p>`),
        p(`<p><b>Existence:</b> <code>isset($a['k'])</code> true if key exists + value not NULL; false if key missing or NULL. <code>array_key_exists('k',$a)</code> true if key exists even value NULL. <code>empty($a['k'])</code> true if missing OR falsy. <code>in_array($x,$a,true)</code> strict value search. <code>array_key_exists</code> vs isset. <code>array_search($x,$a,true)</code> returns key or false; check with <code>!== false</code>. <code>unset($a['k']);</code>. <code>array_keys</code>، <code>array_values</code>. NULL value vs missing key مهم.</p>`),
        code("Arrays checks", String.raw`<?php
$user = ['name' => 'أحمد', 'email' => null];

var_dump(isset($user['email']));      // false (NULL)
var_dump(array_key_exists('email', $user)); // true
var_dump(empty($user['name']));       // false
var_dump(empty($user['phone']));      // true (missing)

$needle = 'php';
$key = array_search($needle, ['a','php'], true);
if ($key !== false) { /* found */ }
`),
        c("warn", "array_search returns false key 0", `متستخدمش <code>if (array_search(...))</code> لأن key 0 false-y. استخدم <code>!== false</code>.`)
      ],
      [
        q("PHP arrays نوعها…", ["ordered maps integer+string keys", "lists only", "sets only", "hashes without order"], 0, "Ordered map."),
        q("isset($a['x']) false لو…", ["key مش موجود أو value NULL", "value 0", "value false", "value ''"], 0, "Only null/missing."),
        q("array_key_exists true لو…", ["key موجود حتى value NULL", "value truthy", "value not empty", "value string"], 0, "Existence."),
        q("empty($a['x']) true لو…", ["key مش موجود أو value falsy", "value 1", "value true", "value 'x'"], 0, "Falsy."),
        q("in_array strict...", ["in_array($x,$a,true)", "in_array($x,$a,'strict')", "in_array($x === $a)", "in_array($x,$a,1)"], 0, "Third param true."),
        q("array_search returns...", ["key أو false", "value", "true/false فقط", "NULL"], 0, "Check !== false."),
        q("unset($a['k']) بيعمل…", ["يشيل key/value", "يخلي value NULL", "يمسح array كلها", "sort"], 0, "Remove key.")
      ]),
    L("php-u3x2", "Array Functions + Sorting + map/filter/reduce + merge + slices + columns", "🧰", 9,
      "دوال المصفوفات الأهم في PHP وكيفية استخدامها من غير فتوهات.",
      [
        p(`<p><b>Transformation:</b> <code>array_map</code>، <code>array_filter</code>، <code>array_reduce</code>. <code>array_filter</code> default remove falsy؛ callback + <code>ARRAY_FILTER_USE_KEY</code> / <code>ARRAY_FILTER_USE_BOTH</code>. <code>array_map(fn, $a, $b)</code> multiple arrays. Keys preservation بيختلف. <code>array_column($rows,'name','id')</code>. <code>array_sum</code>، <code>array_product</code>، <code>array_count_values</code>، <code>array_unique</code>، <code>array_flip</code>، <code>array_chunk</code>، <code>array_pad</code>، <code>range</code>، <code>shuffle</code>، <code>array_rand</code>.</p>`),
        p(`<p><b>Sorting:</b> <code>sort</code> values reindex، <code>rsort</code>، <code>asort</code> values preserve keys، <code>arsort</code>، <code>ksort</code> keys، <code>krsort</code>، <code>usort</code> custom value comparator، <code>uasort</code>، <code>uksort</code>، <code>natsort</code>، <code>natcasesort</code>. Sorting functions return bool and sort in place. <code>array_reverse</code> returns new. <code>array_slice</code> returns portion، <code>array_splice</code> removes + replacement + reindex integer keys. Sort flag <code>SORT_REGULAR</code>، <code>SORT_NUMERIC</code>، <code>SORT_STRING</code>، <code>SORT_NATURAL</code>، <code>SORT_FLAG_CASE</code>.</p>`),
        p(`<p><b>Merge + union:</b> <code>array_merge</code> appends + renumbers integer keys، string keys later overwrite. <code>+</code> array union keeps left value for duplicate key (doesn't overwrite) + doesn't renumber integers. <code>array_merge_recursive</code>. <code>array_diff</code>، <code>array_diff_key</code>، <code>array_diff_assoc</code>، <code>array_intersect</code>. <b>implode(separator,array)</b> string؛ <b>explode(separator,string)</b> array. <code>join</code> alias.</p>`),
        code("Array functions", String.raw`<?php
$nums = [3, 1, 2, 1, 4];

$doubled = array_map(fn($n) => $n * 2, $nums);
$evens   = array_filter($nums, fn($n) => $n % 2 === 0);
$sum     = array_reduce($nums, fn($carry, $n) => $carry + $n, 0);

$rows = [
    ['id' => 1, 'name' => 'Laptop', 'price' => 1200],
    ['id' => 2, 'name' => 'Mouse',  'price' => 25],
];

$names = array_column($rows, 'name', 'id');
$top = array_filter($rows, fn($row) => $row['price'] > 100);
`)
      ],
      [
        q("array_map بيعمل…", ["يحوّل كل element", "يفلتر", "يجمع scalar", "يرتب"], 0, "Map."),
        q("array_filter default بيشيل…", ["falsy values", "NULL فقط", "strings", "keys"], 0, "Default callback."),
        q("array_reduce بيعمل…", ["يراكم نتيجة scalar/value من array", "يرتب", "ينشئ map بس", "session"], 0, "Fold."),
        q("sort بيعمل reindex؟", ["sort/rsort renumber integer keys؛ asort/ksort preserve", "sort يحافظ keys", "ksort renumbers", "rsort preserve"], 0, "Sorting keys."),
        q("array_merge integer keys…", ["reindexed؛ string keys later overwrite", "kept left duplicates", "error", "NULL"], 0, "Merge vs +."),
        q("array_merge + same string key...", ["later value overwrites for array_merge", "+ يختار left", "merge يختار left", "error"], 0, "Contrast."),
        q("array_column($rows,'name','id')…", ["map id=>name", "name=>id", "list names", "sort"], 0, "Column extract.")
      ]),
    L("php-u3x3", "النصوص بالتفصيل + mb + Formatting + Escaping", "🔤", 9,
      "PHP strings byte vs Unicode، escaping، searching، replacing، formatting.",
      [
        p(`<p><b>Quoting:</b> single quotes raw except <code>\\'</code> + <code>\\\\</code>. Double quotes escape + interpolation. Heredoc/Nowdoc. <b>Concat:</b> <code>.</code>. <b>Interpolation:</b> <code>"$name"</code>، <code>"{$arr['key']}"</code>. PHP strings byte arrays. UTF-8 content needs mb functions for characters. <code>strlen</code> bytes، <code>mb_strlen</code>. <code>strpos</code> byte offset، <code>mb_strpos</code>. <code>substr</code> bytes، <code>mb_substr</code>.</p>`),
        p(`<p><b>Case:</b> <code>strtolower</code>/<code>strtoupper</code> ASCII-ish؛ <code>mb_strtolower</code>/<code>mb_strtoupper</code> Unicode. <code>ucfirst</code>، <code>lcfirst</code>، <code>ucwords</code>. <b>Whitespace:</b> trim/ltrim/rtrim + charlist. <b>Search/replace:</b> <code>str_contains</code>، <code>str_starts_with</code>، <code>str_ends_with</code>، <code>strpos</code>، <code>strrpos</code>، <code>stripos</code>، <code>str_replace</code>، <code>str_ireplace</code>، <code>substr_replace</code>، <code>str_pad</code>، <code>str_repeat</code>، <code>nl2br</code>، <code>wordwrap</code>.</p>`),
        p(`<p><b>Formatting:</b> <code>sprintf</code> returns، <code>printf</code> prints. Placeholders <code>%s</code>، <code>%d</code>، <code>%f</code>، <code>%.2f</code>، <code>%1$s</code>. <code>number_format($n, 2)</code>. <b>Escaping output:</b> <code>htmlspecialchars($s, ENT_QUOTES, 'UTF-8')</code>. النص الخام مش بيتحول تلقائيًا. <code>json_encode</code>، <code>urlencode</code>، <code>rawurlencode</code> contexts مختلفة.</p>`),
        code("Strings + mb + sprintf", String.raw`<?php
$name = 'طالب';
$price = 49.9;

echo strlen($name);        // bytes, not necessarily characters
echo mb_strlen($name, 'UTF-8'); // characters

echo sprintf("Hello %s, total: %.2f", $name, $price);
echo number_format($price, 2);

echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
`)
      ],
      [
        q("strlen بيعد…", ["bytes مش necessarily characters", "Unicode chars دايمًا", "words", "lines"], 0, "mb_strlen."),
        q("mb_substr بيستخدم لـ…", ["substring by characters حسب encoding", "bytes only", "regex", "sort"], 0, "Unicode."),
        q("str_contains($s,$needle)…", ["هل needle موجود", "position", "replace", "case-insensitive دايمًا"], 0, "Boolean."),
        q("str_replace($search,$replace,$subject)…", ["replace occurrences", "regex", "split", "trim"], 0, "Plain replace."),
        q("sprintf `%.2f`…", ["float with 2 decimals", "string 2 chars", "2 floats", "precision integer"], 0, "Formatting."),
        q("htmlspecialchars للـ…", ["output escaping in HTML context", "SQL injection prevention", "CSRF", "password hash"], 0, "XSS."),
        q("Single quotes بتعمل interpolation؟", ["لا", "نعم", "للـ arrays بس", "داخل heredoc بس"], 0, "Double quotes.")
      ]),
    L("php-u3x4", "Regex بالتفصيل + preg_* + Patterns + Validation", "🧪", 9,
      "التعبيرات النمطية في PHP بتعمق أكتر مع أمثلة وتحذيرات.",
      [
        p(`<p><b>Pattern anatomy:</b> <code>/pattern/modifiers</code>. Delimiters ممكن <code>~ ~</code>، <code># #</code>، أو غيره؛ escape delimiter داخل pattern أو اختار delimiter غير موجود. <b>Modifiers:</b> <code>i</code> case-insensitive، <code>m</code> multiline anchors، <code>s</code> dot matches newline، <code>x</code> ignore whitespace + comments، <code>u</code> UTF-8، <code>U</code> ungreedy. <b>Anchors:</b> <code>^ $</code> start/end (multiline line starts/ends with m)، <code>\\A \\z</code> absolute start/end، <code>\\b</code> word boundary.</p>`),
        p(`<p><b>Classes:</b> <code>[a-z]</code>، <code>[A-Za-z0-9_]</code>، <code>[^...]</code>، <code>.</code> any except newline. Shortcuts <code>\\d \\D \\w \\W \\s \\S</code>. <b>Quantifiers:</b> <code>*</code> 0+، <code>+</code> 1+، <code>?</code> 0/1، <code>{n}</code>، <code>{n,}</code>، <code>{n,m}</code>. Greedy default؛ lazy <code>*? +? ?? {n,m}?</code>. <b>Groups:</b> <code>(...)</code>، named <code>(?&lt;name&gt;...)</code>، alternation <code>a|b</code>. Backrefs <code>\\1</code>، <code>\\k&lt;name&gt;</code>. Replacement backrefs <code>$1</code>، <code>\${1}</code>، <code>\${name}</code>. <code>preg_quote</code>.</p>`),
        p(`<p><b>Functions:</b> <code>preg_match</code> first match + matches output + PREG_OFFSET_CAPTURE etc؛ <code>preg_match_all</code> all + PREG_SET_ORDER/PREG_PATTERN_ORDER; <code>preg_replace</code>، <code>preg_replace_callback</code>، <code>preg_split</code>. Return checks: <code>preg_match === 1</code>، errors can return false/null; <code>preg_last_error()</code>. Egyptian mobile regex <code>/^01[0125][0-9]{8}$/</code>. <b>Validation</b>: <code>FILTER_VALIDATE_EMAIL</code> + app policy vs full regex. Regex can't validate semantic truth.</p>`),
        p(`<p><b>ReDoS:</b> nested quantifiers + ambiguous alternations on untrusted input can cause catastrophic backtracking. استخدم timeouts (PHP PCRE backtrack_limit)، simplest patterns، input length caps، and review. Regex مش HTML sanitizer.</p>`),
        code("Regex examples", String.raw`<?php
$phone = '01012345678';

if (preg_match('/^01[0125][0-9]{8}$/', $phone)) {
    echo 'valid Egyptian mobile';
}

$text = 'Contact a@example.com or b@example.org';
preg_match_all('/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/', $text, $m);
print_r($m[0]);

$slug = preg_replace('/[^a-z0-9]+/i', '-', 'Hello PHP World!');
$slug = trim($slug, '-');
`)
      ],
      [
        q("`i` modifier بيعمل…", ["case-insensitive", "multiline", "dotall", "UTF-8"], 0, "Matching."),
        q("`m` modifier بيعمل…", ["^ $ match start/end of lines", "multibyte", "dot matching newline", "match all"], 0, "Multiline."),
        q("`s` modifier بيعمل…", ["dot يطابق newline", "multiline anchors", "case", "UTF-8"], 0, "Dotall."),
        q("`u` modifier بيعمل…", ["UTF-8 patterns/subjects", "ungreedy", "multiline", "case"], 0, "Unicode."),
        q("\\d + \\w + \\s shortcuts…", ["digit + word + whitespace", "delete + write + space only", "date + week + string", "PHP"], 0, "Classes."),
        q("`*?` بيعني…", ["lazy/non-greedy star", "optional star", "reference", "comment"], 0, "Lazy quantifier."),
        q("preg_match return checks...", ["=== 1 match، ===0 no match، false error", "truthy check دايمًا", "=== true", "string"], 0, "Errors.")
      ])
  ]);

  /* ========================= UNIT 4 ========================= */
  addPHP("php-u4", [
    L("php-u4x1", "Forms بالتفصيل + GET/POST + Fields + Validation + PRG", "📝", 9,
      "فورم HTML آمنة ومتحقق منها + redisplay + Post-Redirect-Get.",
      [
        p(`<p><b>HTML Form:</b> <code>&lt;form method="post" action="..."&gt;</code>. GET للقراءة/search/idempotent، POST للتغييرات. <code>enctype="multipart/form-data"</code> لرفع files. <code>application/x-www-form-urlencoded</code> default. <code>name</code> يحدد key، <code>value</code>، <code>required</code>، <code>minlength</code>، <code>maxlength</code>، <code>min</code>، <code>max</code>، <code>pattern</code> client-side hints only. <code>placeholder</code>. <code>disabled</code> مش بيتبعت؛ <code>readonly</code> بيتبعت. <code>hidden</code> بيتبعت لكن مش trusted.</p>`),
        p(`<p><b>Fields:</b> text، password، email، number، checkbox + hidden fallback، radio، select + selected، textarea، hidden، file. <code>name[]</code> multi-values، <code>name[key]</code> nested-ish form arrays. Checkbox unchecked مش بيتبعت. Checked/selected values. <code>$_POST</code>، <code>$_GET</code>، <code>$_REQUEST</code>، <code>$_SERVER['REQUEST_METHOD']</code>. PHP يستقبل form fields في arrays حسب name.</p>`),
        p(`<p><b>Redisplay:</b> preserve user input + escape output <code>htmlspecialchars($old, ENT_QUOTES, 'UTF-8')</code>. Show errors per field + summary. <b>Post-Redirect-Get (PRG):</b> POST handling → validate → mutate → redirect 303 → GET result، يمنع resubmission عند refresh. Flash errors/data in session carefully. CSRF token في كل state-changing form.</p>`),
        code("Safe simple form", String.raw`<?php
$errors = [];
$old = ['name' => '', 'email' => ''];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $old['name'] = trim($_POST['name'] ?? '');
    $old['email'] = trim($_POST['email'] ?? '');

    if ($old['name'] === '') $errors['name'] = 'الاسم مطلوب';
    if (!filter_var($old['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'بريد غير صحيح';

    // CSRF check + server-side processing + redirect on success
}
?>
<form method="post">
  <input name="name" value="<?= htmlspecialchars($old['name'], ENT_QUOTES, 'UTF-8') ?>">
  <input name="email" value="<?= htmlspecialchars($old['email'], ENT_QUOTES, 'UTF-8') ?>">
  <button type="submit">Send</button>
</form>`)
      ],
      [
        q("GET forms أنسب لـ…", ["search/read/idempotent؛ POST للتغييرات", "delete always", "password login", "uploads"], 0, "Semantics + safety."),
        q("multipart/form-data مطلوب لـ…", ["file uploads", "text only", "GET search", "JSON"], 0, "Enctype."),
        q("Unchecked checkbox…", ["مش بيتبعت", "بيتبعت فاضي", "بيتبعت 0", "selected"], 0, "Forms."),
        q("disabled vs readonly...", ["disabled مش بيتبعت؛ readonly بيتبعت", "الاثنين مش", "الاثنين بيتبعتوا", "readonly only"], 0, "Submission."),
        q("name[] بيخلي…", ["PHP يستقبل array values", "JS object", "regex", "GET only"], 0, "Multi-value."),
        q("Client-side validation…", ["UX بس؛ server validation إجباري", "بتغني server", "CSRF", "SQL injection prevention"], 0, "Trust boundary."),
        q("PRG بيمنع…", ["re-submission عند refresh بعد POST + redirect", "CSRF كله", "XSS كله", "SQL injection"], 0, "Pattern.")
      ]),
    L("php-u4x2", "Validation + Sanitization + CSRF + Server-side + Security Basics", "🛡️", 9,
      "معالجة المدخلات المحترفة: trim، filter_var، allowlists، XSS، CSRF، SQLi.",
      [
        p(`<p><b>Validation vs Sanitization:</b> Validation تشوف valid/invalid. Sanitization تعدّل القيمة لشكل آمن/مقبول. لا تفترض client validation. Server-side إجباري. <code>trim</code>. <code>filter_var($email, FILTER_VALIDATE_EMAIL)</code>، <code>FILTER_VALIDATE_URL</code>، <code>FILTER_VALIDATE_INT</code>، <code>FILTER_VALIDATE_FLOAT</code>، <code>FILTER_VALIDATE_BOOL</code>. <code>filter_input(INPUT_POST,'x',...)</code>. <code>FILTER_NULL_ON_FAILURE</code>. Allowlists للقيم choices. Length checks <code>mb_strlen</code>. Regex عند الحاجة. Bounds numeric. Type checks.</p>`),
        p(`<p><b>Output escaping:</b> <code>htmlspecialchars($s, ENT_QUOTES, 'UTF-8')</code>. Contextual output: HTML text، HTML attribute، JS، URL، CSS، SQL contexts مختلفة. <code>strip_tags</code> مش XSS sanitizer. Validation مش enough. <b>SQL injection:</b> prepared statements + bound params. <b>CSRF:</b> random token <code>bin2hex(random_bytes(32))</code> or base64url; store server-side session; hidden field; <code>hash_equals($_SESSION['_csrf'], $_POST['_csrf'] ?? '')</code>; per-form; expiry; regenerate; SameSite cookies. State-changing requests POST + CSRF. Re-auth sensitive.</p>`),
        p(`<p>Errors user-friendly but no sensitive detail. Don't trust hidden/disabled/readonly fields، MAX_FILE_SIZE، client checks، cookies، session ids from input. Rate limiting. Upload validation separate.</p>`),
        code("CSRF + validation", String.raw`<?php
session_start();

if (empty($_SESSION['_csrf'])) {
    $_SESSION['_csrf'] = bin2hex(random_bytes(32));
}

function e(string $s): string {
    return htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['_csrf'] ?? '';
    if (!is_string($token) || !hash_equals($_SESSION['_csrf'], $token)) {
        http_response_code(419);
        exit('CSRF check failed');
    }
    // validate + process
}
?>
<form method="post">
  <input type="hidden" name="_csrf" value="<?= e($_SESSION['_csrf']) ?>">
  <!-- fields -->
</form>`)
      ],
      [
        q("Validation الفرق عن Sanitization؟", ["validation يشوف صحة؛ sanitization يعدّل القيمة", "مفيش فرق", "sanitization يتخطى server", "validation CSS"], 0, "Both can help."),
        q("FILTER_VALIDATE_EMAIL بيعمل…", ["format email validation", "sanitize all HTML", "SQL prepared", "CSRF"], 0, "Email."),
        q("FILTER_VALIDATE_INT returns...", ["int أو false؛ FILTER_NULL_ON_FAILURE يغير failure null", "string", "0 دايمًا", "1"], 0, "Flags."),
        q("htmlspecialchars بيحمي من…", ["XSS output injection", "SQL injection في SQL", "CSRF في POST", "password"], 0, "Context."),
        q("SQL injection prevention الصح…", ["prepared statements + bound params + allowlist identifiers", "escape only + concat", "strip_tags", "htmlspecialchars"], 0, "Parameterization."),
        q("CSRF token يتخزن...", ["server session + sent form + hash_equals check", "hidden only", "JS only", "cookie readable"], 0, "Synchronizer token."),
        q("hash_equals بيستخدم لـ…", ["timing-safe string comparison", "password hashing", "SQL injection", "escaping"], 0, "CSRF compare.")
      ]),
    L("php-u4x3", "Sessions بالتفصيل + Regenerate + Flash + Fixation + Hijacking + Cookie Params", "🪪", 9,
      "دورة حياة الجلسات، حماية session id، flash، timeouts، وإعدادات cookie.",
      [
        p(`<p><code>session_start();</code>، <code>$_SESSION['user_id']=...;</code>. Session data server-side؛ browser يحمل session id cookie (default <code>PHPSESSID</code>) أو id من طريقة أخرى. <code>session_name</code>، <code>session_id</code>. <code>session_regenerate_id(true);</code> مهم عند login وprivilege change لمنع session fixation. <code>session_destroy()</code> + <code>$_SESSION=[];</code> + expire session cookie للـ logout. <code>session_unset</code>. <code>session_write_close</code> لتقليل locking.</p>`),
        p(`<p><b>Cookie params:</b> <code>session_set_cookie_params(['lifetime'=>0,'path'=>'/','domain'=>'','secure'=>true,'httponly'=>true,'samesite'=>'Lax']);</code>. ini: <code>session.cookie_secure</code>، <code>session.cookie_httponly</code>، <code>session.cookie_samesite</code>، <code>session.use_strict_mode</code>، <code>session.use_only_cookies</code>، <code>session.cookie_lifetime</code>، <code>session.gc_maxlifetime</code>. HTTPS. Session id regeneration. <b>Hijacking</b> mitigate secure transport، HttpOnly، SameSite، short lifetimes، regeneration، logout، no session id in URL. Don't over-trust IP/User-Agent checks without consequences. <b>Fixation</b> regenerate id.</p>`),
        p(`<p><b>Flash messages:</b> store message in session، read + unset next request. <b>CSRF</b> token in session separate. <b>Session vs data:</b> don't store secrets/passwords unnecessarily. <b>Session lifetime:</b> idle timeout + absolute timeout in app. Concurrent requests need session locking awareness. Session files + permissions. PHP session data isn't encrypted just because it's server-side unless you implement it.</p>`),
        code("Login session regeneration + logout", String.raw`<?php
session_start();

// Login success:
session_regenerate_id(true);
$_SESSION['user_id'] = $userId;
$_SESSION['auth_at'] = time();

// Flash:
$_SESSION['_flash'][] = 'تم تسجيل الدخول';

// Read flash:
$messages = $_SESSION['_flash'] ?? [];
unset($_SESSION['_flash']);

// Logout:
$_SESSION = [];
if (ini_get('session.use_cookies')) {
    $p = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
}
session_destroy();
`)
      ],
      [
        q("session_regenerate_id(true) مهم عند…", ["login / privilege changes لمنع fixation", "كل echo", "SQL query", "CSS"], 0, "New id + delete old."),
        q("Session data stored...", ["server-side؛ browser keeps id", "browser stores all data", "SQL query", "HTML"], 0, "Cookie id."),
        q("session_destroy alone...", ["يمسح server session data؛ cookie may remain", "يمسح cookie + session + output", "logout HTML", "CSRF"], 0, "Full logout steps."),
        q("session.use_strict_mode بيعمل…", ["rejects uninitialized session ids", "plain output", "SQL injection", "CSRF"], 0, "Security."),
        q("SameSite=Lax/Strict/None...", ["cookie cross-site sending rules؛ None needs Secure", "JS access", "SQL", "HTTP"], 0, "Cookie attr."),
        q("HttpOnly session cookie بيعمل…", ["JS can't read cookie", "JS can read", "server can't read", "no HTTPS"], 0, "XSS mitigation."),
        q("Session fixation بيمنع بـ…", ["regenerate session id on login", "session_destroy on every request", "echo", "match"], 0, "New id.")
      ]),
    L("php-u4x4", "Cookies بالتفصيل + setcookie + Delete + Signed + Session vs Cookie + SameSite", "🍪", 8,
      "Cookie lifecycle، scope، security attributes، deletion، والفرق بين cookie وsession.",
      [
        p(`<p><code>setcookie($name, $value, $options)</code>. Options: <code>expires</code> Unix timestamp؛ 0 session cookie؛ past timestamp delete. <code>path</code> scope URL path، <code>domain</code>، <code>secure</code> HTTPS only، <code>httponly</code> no JS، <code>samesite</code> Lax/Strict/None. Values rawurlencode if needed. Set-Cookie response header applies to subsequent requests; current request doesn't see new value in <code>$_COOKIE</code>. Headers already sent checks.</p>`),
        p(`<p><b>Delete cookie:</b> <code>setcookie('name','',time()-3600,$path,$domain,$secure,$httponly);</code> + samesite matching. Same path/domain required. <b>Persistent</b> expires future؛ session cookie expires=0. <b>Size</b> small ~4KB. <b>Never trust cookie values</b>; user can read/modify unless protected. <b>Signed cookies</b> HMAC <code>hash_hmac('sha256',$payload,$secret)</code> + <code>hash_equals</code> prevents tampering but not reading; encryption for confidentiality. Server-side session better for sensitive data. <b>SameSite=None</b> needs Secure. <code>SameSite=Lax</code> defaults browser. <code>secure</code> + HTTPS. <code>httponly</code>.</p>`),
        tb(
          ["Cookie", "Session"],
          [
            ["Client sends value; limited size; expires persistent/session; can't trust", "Browser sends id; data server-side; can regenerate id; server expiration + cookie expiration"],
            ["Good for theme/preference non-sensitive", "Good for login state, CSRF, cart/flash server-side"]
          ]
        ),
        code("setcookie + delete", String.raw`<?php
setcookie('theme', 'dark', [
    'expires' => time() + 30 * 24 * 60 * 60,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);

// Delete with matching path/domain:
setcookie('theme', '', [
    'expires' => time() - 3600,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);
`)
      ],
      [
        q("Cookie value ممكن user يعدّلها؟", ["نعم من غير protection؛ don't trust", "لا أبدًا", "server يمنع", "SQL"], 0, "Integrity."),
        q("httponly بيعمل…", ["JS can't read cookie؛ still server sends", "server can't read", "HTTPS", "encrypt value"], 0, "XSS mitigation."),
        q("secure بيعمل…", ["cookie over HTTPS only", "JS safe", "no expiry", "SQL injection"], 0, "Transport."),
        q("SameSite=None requires…", ["Secure", "httponly", "session_destroy", "PDO"], 0, "Browser rule."),
        q("Delete cookie لازم matching...", ["path/domain + name + expired + attrs", "name only", "session_destroy only", "httponly off"], 0, "Scope."),
        q("Signed cookie HMAC بيحمي…", ["tampering، مش confidentiality", "reading value", "SQL injection", "CSRF كله"], 0, "Integrity not secrecy."),
        q("Session cookie vs persistent...", ["expires=0 session lifetime؛ expires future persistent", "same", "persistent no expires attr", "session needs past"], 0, "Expiration.")
      ])
  ]);

  /* ========================= UNIT 5 ========================= */
  addPHP("php-u5", [
    L("php-u5x1", "PDO Fetch Modes + query + exec + Transactions + lastInsertId", "🧲", 9,
      "استخدام PDO كامل: result fetching، affected rows، transactions، inserted ids، errors.",
      [
        p(`<p><b>Query:</b> <code>query()</code> للاستعلامات بدون params. <code>exec()</code> للـ non-result statements وبيرجع affected row count أو false. <code>prepare()</code> + <code>execute()</code> للمدخلات. <code>PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION</code>.</p>`),
        p(`<p><b>Fetch:</b> <code>fetch()</code> row or false. <code>fetchAll()</code> array. <code>fetchColumn(0)</code>. <code>fetchObject()</code>. <code>PDO::FETCH_ASSOC</code>، <code>FETCH_NUM</code>، <code>FETCH_BOTH</code>، <code>FETCH_OBJ</code>، <code>FETCH_COLUMN</code>، <code>FETCH_KEY_PAIR</code>، <code>FETCH_UNIQUE</code>، <code>FETCH_GROUP</code>، <code>FETCH_CLASS</code>. <code>PDO::ATTR_DEFAULT_FETCH_MODE</code>. <code>setFetchMode</code> on statement. <b>rowCount</b> affected rows for DML reliable; SELECT row count not portable; use <code>COUNT(*)</code>. <b>lastInsertId</b> inserted id؛ driver + context.</p>`),
        p(`<p><b>Transactions:</b> <code>beginTransaction</code>، <code>commit</code>، <code>rollBack</code>، <code>inTransaction</code>. Atomic multi-query. Check DB-specific DDL implicit commit. <b>Quoting</b>: PDO::quote for literal quoting only if needed; prepared statements preferred. Can't bind identifiers. Don't concatenate untrusted data. Errors <code>errorCode</code>، <code>errorInfo</code>، <code>PDOException::getCode</code>، <code>getMessage</code>. Server error details logged not shown.</p>`),
        code("PDO query + prepared + fetch", String.raw`<?php
$pdo = new PDO('mysql:host=localhost;dbname=shop;charset=utf8mb4', 'root', '', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
]);

$users = $pdo->query('SELECT id, name FROM users ORDER BY name')->fetchAll();

$stmt = $pdo->prepare('SELECT * FROM users WHERE email = :email');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch(); // false if none

$pdo->exec('UPDATE products SET stock = stock + 1 WHERE id = 1');
`)
      ],
      [
        q("PDO::FETCH_ASSOC بيرجع…", ["associative array keys=column names", "numeric only", "object", "CSV"], 0, "Fetch."),
        q("PDO::FETCH_OBJ بيرجع…", ["object properties", "array", "XML", "JSON"], 0, "Fetch."),
        q("fetch() no row...", ["false", "NULL", "[]", "error"], 0, "Fetch."),
        q("fetchColumn() بيرجع…", ["single column value or false", "all rows", "column name", "object"], 0, "Scalar."),
        q("rowCount for SELECT...", ["not portable reliable; use COUNT(*)", "always rows returned", "PDO injection", "CSRF"], 0, "DML affected."),
        q("query vs prepare...", ["query no params؛ prepare + bound params", "query injection safe", "prepare no execute", "exec SELECT"], 0, "Safety."),
        q("Transaction methods...", ["beginTransaction/commit/rollBack", "BEGIN_TRANS()", "session", "match"], 0, "PDO.")
      ]),
    L("php-u5x2", "Prepared Statements متقدمة + bindValue + bindParam + IN + LIKE + ORDER BY", "🔐", 9,
      "Parameter binding الصح مع LIKE/IN/ORDER + identifiers + SQL injection prevention.",
      [
        p(`<p><b>Named params:</b> <code>:email</code> + <code>execute(['email'=>$email])</code>. <b>Positional:</b> <code>?</code> + list. <code>bindValue($param,$value,$type)</code> value snapshot. <code>bindParam($param,$var,$type)</code> binds variable reference evaluated at execute. Types <code>PDO::PARAM_INT</code>، <code>PARAM_STR</code>، <code>PARAM_BOOL</code>، <code>PARAM_NULL</code>. <code>NULL</code> param type. PDO type handling depends <code>ATTR_EMULATE_PREPARES</code> + driver. Never put values in SQL string.</p>`),
        p(`<p><b>Can bind:</b> values in WHERE/INSERT/UPDATE. <b>Cannot bind:</b> table names، column names، ORDER BY direction، keywords، SQL identifiers، lists as one scalar. <b>ORDER BY allowlist:</b> <code>$sorts=['name'=>'name','price'=>'price']; $col=$sorts[$_GET['sort'] ?? 'name'] ?? 'name'; $dir=($_GET['dir']??'asc')==='desc'?'DESC':'ASC';</code> then insert safe whitelisted SQL fragments. <code>LIMIT</code>/<code>OFFSET</code> numeric casting + validation; driver support checks.</p>`),
        p(`<p><b>LIKE:</b> bind <code>%</code> wrapping outside SQL, e.g. <code>LIKE :term</code> + <code>'%'.$term.'%'</code>، but escape wildcard <code>%</code> + <code>_</code> in user term + <code>ESCAPE '\\'</code> if literal match. Separator escaping + DB collation. <b>IN:</b> build placeholders count <code>?,?,?</code> or named <code>:id0,:id1</code>; can't bind one array. Empty list short-circuit <code>WHERE 1=0</code>. <b>Transactions</b> + atomic operations.</p>`),
        code("IN + LIKE + safe ORDER BY", String.raw`<?php
// IN
$ids = array_map('intval', $ids);
if ($ids === []) {
    $rows = [];
} else {
    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $stmt = $pdo->prepare("SELECT * FROM products WHERE id IN ($placeholders)");
    $stmt->execute($ids);
    $rows = $stmt->fetchAll();
}

// LIKE wildcard escaping (example separator \)
$term = str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $search);
$stmt = $pdo->prepare("SELECT * FROM products WHERE name LIKE ? ESCAPE '\\'");
$stmt->execute(['%' . $term . '%']);

// Safe ORDER BY allowlist
$sortColumns = ['name' => 'name', 'price' => 'price', 'created_at' => 'created_at'];
$orderColumn = $sortColumns[$_GET['sort'] ?? 'name'] ?? 'name';
$orderDirection = (($_GET['dir'] ?? 'asc') === 'desc') ? 'DESC' : 'ASC';
$sql = "SELECT * FROM products ORDER BY $orderColumn $orderDirection"; // safe fragments only
`)
      ],
      [
        q("Prepared statements بتحمي من…", ["SQL injection للقيم bound", "SQL injection في identifiers", "XSS output", "CSRF"], 0, "Separation."),
        q("Named params syntax...", [":email + execute(['email'=>$email])", "$email inside SQL + execute", "email=? + named array", "match"], 0, "PDO."),
        q("bindValue vs bindParam...", ["value snapshot vs variable reference evaluated at execute", "encrypt vs decrypt", "string vs int only", "match"], 0, "Binding."),
        q("Can you bind table name?", ["لا", "نعم param", "نعم if int", "نعم named"], 0, "Identifiers."),
        q("Can you bind ORDER BY direction?", ["لا؛ allowlist ASC/DESC", "نعم param", "نعم INT", "match"], 0, "Structure."),
        q("IN list...", ["placeholders per value؛ can't bind array as one", "one array param", "IN :ids", "OR concatenation always"], 0, "Dynamic placeholders."),
        q("LIKE wildcards...", ["bind term but escape %/_ if literal + ESCAPE", "user can inject regex", "SQL injection prevented by wrapping %", "strip_tags"], 0, "Pattern injection.")
      ]),
    L("php-u5x3", "الأمان الشامل: SQLi + XSS + CSRF + Passwords + Sessions + Secrets + HTTPS", "🛡️", 9,
      "حماية تطبيق PHP + قاعدة بيانات كاملة من أكثر التهديدات شيوعًا.",
      [
        p(`<p><b>SQL Injection:</b> untrusted data in SQL structure. Solution prepared statements + bound values + allowlisted identifiers + least privilege + error hiding. Bad <code>$pdo->query("SELECT * FROM users WHERE email = '$email'")</code>. Good <code>$stmt=$pdo->prepare('SELECT * FROM users WHERE email = :email'); $stmt->execute(['email'=>$email]);</code>. Blind injection + error-based + UNION + second-order injection. Validation helpful not substitute.</p>`),
        p(`<p><b>XSS:</b> output escaping context-aware + <code>htmlspecialchars(...ENT_QUOTES,'UTF-8')</code>. Stored/reflected/DOM XSS. Content-Security-Policy. Don't put untrusted data in JS/CSS/URL contexts with HTML escaping only. Sanitize rich HTML carefully allowlisting + library. <b>CSRF:</b> per-session random token + <code>hash_equals</code> + SameSite + reauth. <b>Session security:</b> secure/httponly/samesite + regenerate + timeout + logout + strict ids. <b>Passwords:</b> <code>password_hash($password, PASSWORD_DEFAULT)</code>، <code>password_verify</code>، <code>password_needs_rehash</code>. Never MD5/SHA1/plain. Rate limiting + locking + timing.</p>`),
        p(`<p><b>Secrets:</b> DB passwords، API keys، app keys outside repo; environment/vault; <code>.env</code> ignored + not served + not printed. <code>getenv</code>. <b>HTTPS</b>. Least privilege DB user. <b>Input + output + transport + storage + authorization</b> defense in depth. Authorization checks server-side per resource. <code>display_errors=0</code> production + logs. <code>SELECT *</code> hygiene. File upload + path traversal + SSRF + open redirect + command injection + insecure deserialization notes.</p>`),
        p(`<p><b>Security != validation alone.</b> Validation restricts shape; escaping protects output; parameterization protects SQL; CSRF protects actions; authentication proves identity; authorization protects permission. Each layer separate.</p>`),
        c("warn", "Escape at output, validate at input", `Validation + sanitization at input doesn't replace output escaping for XSS, nor prepared statements for SQL injection.`)
      ],
      [
        q("SQL injection core fix…", ["prepared + bound params + identifier allowlists + least privilege", "trim + htmlspecialchars", "match + case", "session"], 0, "Layered."),
        q("XSS output fix…", ["context-aware output escaping + CSP", "prepared statements only", "trim only", "match"], 0, "Rendering."),
        q("CSRF fix…", ["CSRF token + SameSite + reauth for sensitive", "XSS escaping only", "SQL prepared", "password_hash"], 0, "State-changing."),
        q("Password storage...", ["password_hash + password_verify + needs_rehash", "MD5", "SHA1", "plain text"], 0, "PASSWORD_DEFAULT."),
        q("Session cookies secure flags...", ["Secure + HttpOnly + SameSite + regenerate + HTTPS", "JS readable", "SameSite=None no secure", "no timeout"], 0, "Session."),
        q("Secrets لازم…", ["مش في repo + env/vault + permissions + no printing", "hardcoded", "README", "logs"], 0, "Secrets."),
        q("Authorization checks...", ["server-side per action/resource + least privilege", "hidden fields", "CSRF only", "XSS"], 0, "Access control.")
      ]),
    L("php-u5x4", "Errors + PDOException + Transactions + Logging + Production", "🚨", 8,
      "معالجة أخطاء قواعد البيانات والـ transactions من غير إخفاء bugs أو تسريب secrets.",
      [
        p(`<p><b>PDO ERRMODE:</b> <code>PDO::ERRMODE_EXCEPTION</code>. <code>PDOException</code>. <code>$e->getMessage()</code>، <code>getCode()</code>، <code>getPrevious()</code>، DB <code>errorInfo</code>. DB-specific SQLSTATE + driver code + message inside errorInfo. Don't show DB messages to end users; log them.</p>`),
        p(`<p><b>Transaction pattern:</b></p>`),
        code("Safe transaction", String.raw`<?php
try {
    $pdo->beginTransaction();

    // Steps that must succeed/fail together

    $pdo->commit();
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    error_log($e->getMessage()); // details to protected logs
    // throw new RuntimeException('Operation failed', 0, $e); // or rethrow
    throw $e;
}`),
        p(`<p>Don't swallow exceptions. Catch what you can handle; rethrow rest. Friendly user message + protected detailed log. <code>finally</code> cleanup. Check <code>inTransaction</code> before rollback. DDL implicit commits check DB. Failed query in transaction + rollback. Rollback itself may throw; don't mask original in sloppy catch. Connection errors. Retry only idempotent + transient with backoff. <b>Production:</b> <code>display_errors=0</code>, <code>log_errors=1</code>, <code>error_reporting=E_ALL</code>, secure <code>error_log</code>, no secrets in logs, hide <code>phpinfo</code>, disable debug, correct permissions.</p>`),
        p(`<p><b>PDO + app error handler:</b> PDOException extends RuntimeException; app can wrap. Require config safety. Connection checks. DB access layer. <b>Mysql_* removed</b>; use PDO/MySQLi. <b>SQL injection + XSS + CSRF + secrets</b> review. <b>Failed check stays failing honestly</b>; don't silence.</p>`)
      ],
      [
        q("PDO::ERRMODE_EXCEPTION بيعمل…", ["throws PDOException on DB errors", "prints HTML errors", "hides errors", "CSRF"], 0, "Error mode."),
        q("Transaction rollback check...", ["if ($pdo->inTransaction()) $pdo->rollBack();", "if ($pdo->query())", "session_destroy", "match"], 0, "Safe."),
        q("User-facing vs logged errors...", ["friendly message user؛ details protected logs", "print DB message", "silent false", "echo password"], 0, "Information leakage."),
        q("Don't catch + hide...", ["rethrow or handle explicitly", "return success false positive", "sleep", "truncate"], 0, "Honesty + reliability."),
        q("display_errors production...", ["0 + log_errors=1", "1 + print stack", "log_errors=0", "phpinfo"], 0, "Config."),
        q("Retry DB transients...", ["only safe/idempotent + backoff + checks", "retry inserts blindly", "loop forever", "sleep in transaction"], 0, "Avoid duplicates."),
        q("mysql_* old functions...", ["removed; use PDO/MySQLi", "PDO aliases", "PHP 8", "session"], 0, "Modernization.")
      ])
  ]);

  /* ========================= UNIT 6 ========================= */
  addPHP("php-u6", [
    L("php-u6x1", "Errors + Exceptions بالتفصيل + Throwable + Custom + Finally + Production", "⚠️", 9,
      "نظام errors/exceptions في PHP 8، custom exceptions، handlers، logging، production.",
      [
        p(`<p><b>Throwable</b> root interface. Two main branches: <code>Exception</code> and <code>Error</code>. PHP engine errors like TypeError، ValueError، ErrorException، UnhandledMatchError. Common exceptions: RuntimeException، LogicException، InvalidArgumentException، PDOException. <b>Custom exception:</b> <code>class OrderException extends Exception {}</code>. <b>throw new X(msg, code, $previous);</code>. Exception chaining <code>getPrevious()</code>. <b>try/catch/finally:</b> finally always runs (except abrupt process exit). <b>catch (A|B $e)</b>. <code>catch (Throwable $e)</code>. Rethrow <code>throw;</code> inside catch preserves؛ <code>throw $e;</code> rethrows object.</p>`),
        p(`<p><b>Errors vs exceptions:</b> PHP 8 converts many recoverable warnings/notices to ValueError/TypeError/etc؛ fatal engine errors may not be catchable. <code>trigger_error('msg', E_USER_WARNING);</code>. <code>set_error_handler</code> can convert selected PHP errors to ErrorException; check error_reporting + fatal limitations. <code>set_exception_handler</code> last-resort. <code>register_shutdown_function</code>. <b>Logging:</b> protected logs + no secrets. <b>Production:</b> display_errors=0، log_errors=1، error_reporting=E_ALL، user-friendly output. Correct HTTP status <code>http_response_code(500)</code>.</p>`),
        code("Custom exception + finally", String.raw`<?php
class OrderException extends RuntimeException {}

function reserveStock(PDO $pdo, int $productId, int $qty): void {
    if ($qty <= 0) {
        throw new InvalidArgumentException('Quantity must be positive');
    }
    // ...
}

try {
    reserveStock($pdo, 1, 3);
} catch (InvalidArgumentException $e) {
    // validation handling
} catch (OrderException | PDOException $e) {
    // known domain/database issue
} finally {
    // cleanup always
}`),
        c("warn", "Don't hide bugs", `catch (Throwable) + return null بدون logging بيخفي real bugs. الدرس العملي: متسكتش error وتدي success.`)
      ],
      [
        q("Throwable root...", ["Exception + Error", "only Exception", "only PDOException", "match"], 0, "Hierarchy."),
        q("TypeError vs ValueError...", ["wrong type vs right type invalid value", "same", "CSRF", "session"], 0, "PHP 8."),
        q("finally بيتنفذ…", ["after try/catch unless process aborts", "بس لو no exception", "قبل try", "لو match"], 0, "Cleanup."),
        q("Custom exception...", ["extends Exception/RuntimeException + domain fields if needed", "extends PDO only", "implements match", "PHP 4"], 0, "Domain."),
        q("throw; vs throw $e...", ["rethrow current preserving vs rethrow object", "delete vs create", "match", "CSRF"], 0, "Catch."),
        q("set_error_handler بيقدر…", ["convert eligible PHP errors to exceptions + custom handling", "catch fatal engine all", "SQL prepared", "XSS"], 0, "Conversion."),
        q("Production errors...", ["hide details + protected logs + user message + status", "display stack", "echo DB pass", "silence"], 0, "Ops.")
      ]),
    L("php-u6x2", "OOP أساسيات في PHP + Namespaces + PSR-4 + Autoload", "🏗️", 9,
      "أول خطوات البرمجة الكائنية في PHP 8 من غير تشتيت عن مسار الدورة.",
      [
        p(`<p><b>Class + Object:</b> <code>class User { ... }</code>، <code>$u = new User();</code>. <b>Properties</b> typed، <b>methods</b>، <code>$this</code>. <b>Visibility:</b> public/protected/private. <b>Constructor:</b> <code>__construct</code>، <b>constructor property promotion</b>، readonly properties، defaults. <b>Destructor</b>. <b>Class constants</b>. <b>self / parent / static</b>. <b>Inheritance:</b> <code>extends</code>، override، <code>final</code>، <code>abstract</code>. PHP 8.3 <code>override</code> attribute. <b>Interfaces</b> <code>implements</code>. <b>Traits</b> reuse. <b>Match</b> no. <b>Exceptions</b> classes.</p>`),
        p(`<p><b>Encapsulation</b>: expose behavior not raw fields. <b>Polymorphism</b>: common interface + implementations. <b>Composition</b> often preferred over inheritance. <b>Namespaces + PSR-4 + Composer autoloading</b> as in unit 2. One class per file. <b>DTO / Value Object / Service / Repository</b> patterns. <b>Enums</b> PHP 8.1 backed/pure enums. <b>Readonly</b>. <b>Cloning + magic methods</b> mention not dive.</p>`),
        code("Modern small class", String.raw`<?php
namespace App\Model;

final class User
{
    public function __construct(
        private readonly int $id,
        private string $name,
        private string $email,
    ) {}

    public function id(): int { return $this->id; }
    public function name(): string { return $this->name; }

    public function rename(string $name): void
    {
        if (trim($name) === '') throw new \InvalidArgumentException('Name required');
        $this->name = $name;
    }
}`),
        c("info", "Scope", `هذا addon للامتحان الشامل للمرحلة؛ OOP chapter full can come next. The point is no holes in current track.`)
      ],
      [
        q("Visibility private بيعني…", ["access inside class only", "public", "protected + subclass", "global"], 0, "Encapsulation."),
        q("protected بيعني…", ["class + subclasses", "public", "private + subclass external", "namespace"], 0, "Inheritance."),
        q("Constructor property promotion...", ["public function __construct(private string $x)", "match", "readonly array", "extends"], 0, "PHP 8."),
        q("implements vs extends...", ["interface implementation vs class inheritance", "match vs case", "trait vs namespace", "PDO"], 0, "OOP."),
        q("Trait بيستخدم…", ["reuse methods/properties", "autoload package", "interface replacement دايمًا", "namespace"], 0, "Horizontal reuse."),
        q("PSR-4 mapping...", ["namespace prefix → directory", "class → random file", "PHP → HTML", "SQL"], 0, "Autoload."),
        q("Composition vs inheritance...", ["has-a reuse vs is-a; composition often simpler", "same", "match", "CSRF"], 0, "Design.")
      ]),
    L("php-u6x3", "MVC + Router + Controller + Model + View + Service + Repository + Testing", "🧱", 9,
      "تنظيم مشروع PHP نهائي واحترافي وربطه بالأمان والاختبار.",
      [
        p(`<p><b>Recommended structure:</b> <code>public/index.php</code> front controller، <code>public/assets/</code>، <code>src/</code>، <code>templates/</code>، <code>config/</code>، <code>vendor/</code>، <code>tests/</code>، <code>var/log/</code>. Public document root only public. <b>MVC:</b> Model data/domain، View output/template escaped، Controller orchestrates request → validation → service/model → response. Router maps method+path to controller. Service business logic. Repository PDO persistence + prepared statements. Layout + partials. Flash + PRG. CSRF. Session auth + password verify + regenerate + authorization. Secrets env. Logging. Errors production.</p>`),
        p(`<p><b>Quality:</b> <code>php -l</code>، <code>PHPUnit</code> unit/integration/feature tests، <code>PHPStan</code> / <code>Psalm</code> static analysis، <code>PHP_CodeSniffer</code> / <code>PHP-CS-Fixer</code> style، <code>Xdebug</code> debugging. Composer scripts. <code>opcache</code> production. DB migrations + seeds. Docker optional. README. <b>Separation</b> no SQL in views، no printing unescaped. Keep controllers thin. Validate request. Return proper status + content type. JSON APIs <code>json_encode</code> + error handling + content type. <code>htmlspecialchars</code> HTML output.</p>`),
        p(`<p><b>Security checklist:</b> prepared statements، XSS، CSRF، password_hash، session flags، auth + authorization، rate limiting، secrets، HTTPS، CSP، uploads، paths، SSRF، open redirect، deserialization، dependencies. Final project blog requirements match php-assessments.</p>`)
      ],
      [
        q("MVC responsibilities...", ["model data/domain؛ view output؛ controller orchestration", "all in one file", "SQL in view", "CSS in PDO"], 0, "Separation."),
        q("Front controller...", ["single public entry + router", "every file separate server", "no index", "view"], 0, "Routing."),
        q("Repository بيفصل…", ["PDO/persistence عن business/domain", "HTML from CSS", "match", "CSRF"], 0, "Layering."),
        q("Service بيعمل…", ["business logic reuse", "render HTML only", "session cookie name", "CSS"], 0, "Application layer."),
        q("PHPUnit بيختبر…", ["behavior regressions + edge cases", "CSS only", "syntax only", "production logs"], 0, "Quality."),
        q("PHPStan/Psalm بيفحصوا…", ["static type/shape errors", "CSRF tokens", "DB data truth", "CSS"], 0, "Static analysis."),
        q("Public document root...", ["public/ مش project root لحماية files", "root لكل شي", "src/ web", "vendor public"], 0, "Deployment.")
      ]),
    L("php-u6x4", "مراجعة نهائية شاملة + Pitfalls + Checklist + Learning Roadmap", "🎯", 8,
      "خريطة مراجعة PHP كاملة قبل الامتحان الشامل والمشروع.",
      [
        p(`<p><b>Pitfalls:</b> <code>==</code> vs <code>===</code>، NULL checks isset/empty/??، array key coercion، string byte vs character، references، scope، include path، namespace + autoload، session_start ordering + headers + output، session fixation، CSRF، prepared statements vs escaping vs validation، XSS contexts، password hashing، secrets، transactions + exception rollback، error suppression @، type strictness، integer/float، timezone، UTF-8، JSON errors، file permissions + uploads + path traversal + safe deserialization + production errors.</p>`),
        st([
          { title: "Fundamentals", text: "variables/types/operators/control/functions/arrays/strings/regex." },
          { title: "Web", text: "GET/POST/superglobals/forms/validation/XSS/CSRF/cookies/sessions/uploads/PRG." },
          { title: "Database", text: "PDO/prepared/transactions/CRUD + SQL injection + query safety + concurrency." },
          { title: "Structure", text: "includes/namespaces/PSR-4/Composer/OOP/MVC/errors/testing." },
          { title: "Project", text: "blog PDO + sessions + login + CRUD + validation + CSRF + XSS + password + layout + routing." }
        ]),
        p(`<p><b>Review questions:</b> ليه strict types؟ إيه falsy؟ فرق match/switch؟ فرق isset/empty/array_key_exists؟ فرق require/include؟ فرق PDO query/prepare/execute؟ كيف تمنع injection + XSS + CSRF؟ كيف transaction rollback؟ كيف session login regeneration + logout؟ كيف password verify + rehash؟ كيف file upload safe؟ كيف production errors + secrets؟</p>`),
        p(`<p><b>Learning roadmap:</b> OOP بتفصيل، PSR standards، Laravel/Symfony أو framework، testing TDD، APIs + JSON + cURL + auth tokens + rate limiting، Caching + Redis + queues + jobs + websockets، SQL advanced + migrations + performance، Docker + CI/CD + deployment + monitoring + security hardening. Practice small apps + reading PHP Manual + PHP: The Right Way.</p>`)
      ],
      [
        q("Safe password check...", ["password_verify($input,$hash)", "md5($input)===$hash", "sha1", "$input===$hash"], 0, "PASSWORD_DEFAULT."),
        q("Session login regeneration...", ["session_regenerate_id(true)", "session_id($_POST['id'])", "no session_start", "setcookie PHPSESSID untrusted"], 0, "Fixation."),
        q("Output escaping + SQL injection...", ["separate output escaping vs query parameterization + validation", "one strip_tags for all", "trim", "match"], 0, "Layers."),
        q("isset + empty + array_key_exists...", ["NULL + falsy + key existence differences", "same", "match", "unset"], 0, "Checks."),
        q("Production error output...", ["hide + log + user message + protected logs", "display_errors=1", "phpinfo", "echo getMessage"], 0, "Ops."),
        q("File upload checks...", ["error + size + type inspection + extension allowlist + random path + permissions + no execution", "trust name/type + original path", "MAX_FILE_SIZE only", "shell move"], 0, "Security."),
        q("Learning roadmap after fundamentals...", ["OOP + frameworks + testing + APIs + databases + deployment + security + performance", "stop", "HTML only", "mysql_*"], 0, "Next.")
      ])
  ]);

})();
