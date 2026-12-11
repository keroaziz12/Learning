/* ============================================================
   PHP Quest — Projects + checkpoints for the PHP track
   Structural checks only (the browser cannot execute PHP).
   ============================================================ */
(function () {
  "use strict";

  const projects = [
    {
      id: "php-u1",
      title: "مشروع الوحدة: صفحة بروفايل ديناميكية",
      brief: "اكتب ملف profile.php فيه بيانات مستخدم (اسم، وظيفة، مدينة) واطبعها داخل HTML. استخدم متغيرات ودمج نصوص/Interpolation، وهرّب أي نص قبل طباعته.",
      requirements: [
        "فتح كود PHP بعلامة <?php",
        "متغيرات للاسم والوظيفة والمدينة",
        "طباعة بـ echo أو <?= ?>",
        "استخدام htmlspecialchars قبل طباعة النص",
        "تاريخ ديناميكي بـ date()",
        "إنهاء الأوامر بفاصلة منقوطة"
      ],
      mode: "php",
      checks: [
        { label: "فتح كود PHP", patterns: ["<\\?php"] },
        { label: "متغيرات بـ $", patterns: ["\\$[A-Za-z_][A-Za-z0-9_]*"] },
        { label: "طباعة echo أو <?= ?>", patterns: ["\\becho\\b", "<\\?="] },
        { label: "htmlspecialchars", patterns: ["htmlspecialchars\\s*\\("] },
        { label: "date()", patterns: ["\\bdate\\s*\\("] },
        { label: "فاصلة منقوطة", patterns: [";"] },
        { label: "HTML", patterns: ["<html", "<body", "<h1", "<p"] }
      ]
    },
    {
      id: "php-u2",
      title: "مشروع الوحدة: آلة حاسبة",
      brief: "اكتب آلة حاسبة تقرأ رقمين وعملية من فورم POST، وتستخدم دالة calculate بترجع الناتج، وتتحقق من القسمة على صفر.",
      requirements: [
        "دالة calculate",
        "بارامترات وعملية return",
        "قراءة $_POST أو $_SERVER",
        "شرط if أو match",
        "التحقق من القسمة على صفر",
        "تحويل المدخلات لرقم",
        "طباعة آمنة للناتج"
      ],
      mode: "php",
      checks: [
        { label: "دالة calculate", patterns: ["function\\s+calculate\\s*\\("] },
        { label: "return", patterns: ["\\breturn\\b"] },
        { label: "POST / REQUEST_METHOD", patterns: ["\\$_POST", "REQUEST_METHOD"] },
        { label: "شرط if أو match", patterns: ["\\bif\\s*\\(", "\\bmatch\\s*\\("] },
        { label: "قسمة على صفر", patterns: ["==\\s*0", "===\\s*0", "!=\\s*0"] },
        { label: "تحويل لرقم", patterns: ["\\(float\\)", "\\(int\\)", "floatval", "intval"] },
        { label: "طباعة آمنة", patterns: ["htmlspecialchars", "<\\?="] }
      ]
    },
    {
      id: "php-u3",
      title: "مشروع الوحدة: مدقق بيانات",
      brief: "اكتب دالة validateUser تتحقق من اسم وإيميل وموبايل، وترجع مصفوفة أخطاء. استخدم Regex للإيميل/الموبايل وforeach لعرض الأخطاء.",
      requirements: [
        "مصفوفة مدخلات ترابطية",
        "دالة validateUser",
        "preg_match للتعبير النمطي",
        "شرط للاسم والإيميل والموبايل",
        "مصفوفة أخطاء",
        "foreach لعرض الأخطاء",
        "استخدام htmlspecialchars"
      ],
      mode: "php",
      checks: [
        { label: "مصفوفة ترابطية =>", patterns: ["=>"] },
        { label: "دالة validateUser", patterns: ["function\\s+validateUser\\s*\\("] },
        { label: "preg_match", patterns: ["preg_match\\s*\\("] },
        { label: "تحقق من الاسم", patterns: ["mb_strlen", "strlen"] },
        { label: "تحقق الإيميل", patterns: ["FILTER_VALIDATE_EMAIL", "filter_var", "preg_match"] },
        { label: "مصفوفة أخطاء", patterns: ["\\$errors\\s*\\[", "errors\\s*="] },
        { label: "foreach", patterns: ["\\bforeach\\s*\\("] },
        { label: "htmlspecialchars", patterns: ["htmlspecialchars"] }
      ]
    },
    {
      id: "php-u4",
      title: "مشروع الوحدة: تسجيل دخول وسلة",
      brief: "اكتب صفحة login تستخدم session_start، وتتحقق من البريد وكلمة المرور، وتستخدم password_hash/password_verify. ضيف سلة بسيطة في $_SESSION.",
      requirements: [
        "session_start",
        "قراءة POST",
        "التحقق من البريد",
        "password_hash أو password_verify",
        "تخزين المستخدم في $_SESSION",
        "session_regenerate_id",
        "سلة في $_SESSION",
        "تهريب النصوص"
      ],
      mode: "php",
      checks: [
        { label: "session_start", patterns: ["session_start\\s*\\("] },
        { label: "قراءة $_POST", patterns: ["\\$_POST"] },
        { label: "التحقق من البريد", patterns: ["FILTER_VALIDATE_EMAIL", "filter_var"] },
        { label: "password_hash / verify", patterns: ["password_hash\\s*\\(", "password_verify\\s*\\("] },
        { label: "تخزين في الجلسة", patterns: ["\\$_SESSION\\s*\\["] },
        { label: "session_regenerate_id", patterns: ["session_regenerate_id\\s*\\("] },
        { label: "سلة", patterns: ["cart", "\\$_SESSION\\s*\\[\\s*[\"']cart"] },
        { label: "htmlspecialchars", patterns: ["htmlspecialchars"] }
      ]
    },
    {
      id: "php-u5",
      title: "مشروع الوحدة: CRUD بـ PDO",
      brief: "اعمل CRUD لجدول posts باستخدام PDO وPrepared Statements: اتصال، عرض، إضافة، تعديل، حذف، وتحقق من المدخلات.",
      requirements: [
        "اتصال new PDO",
        "Prepared Statements",
        "SELECT",
        "INSERT أو UPDATE أو DELETE",
        "bindValue أو execute",
        "try/catch",
        "تحقق من المدخلات",
        "عدم استخدام mysql_*"
      ],
      mode: "php",
      checks: [
        { label: "اتصال PDO", patterns: ["new\\s+PDO\\s*\\(", "\\bPDO\\b"] },
        { label: "prepare", patterns: ["->prepare\\s*\\("] },
        { label: "SELECT", patterns: ["SELECT"] },
        { label: "INSERT / UPDATE / DELETE", patterns: ["INSERT\\s+INTO", "UPDATE\\s+", "DELETE\\s+FROM"] },
        { label: "execute / bindValue", patterns: ["->execute\\s*\\(", "bindValue\\s*\\(", "bindParam\\s*\\("] },
        { label: "try / catch", patterns: ["\\btry\\s*\\{", "\\bcatch\\s*\\("] },
        { label: "تحقق", patterns: ["trim\\s*\\(", "filter_var", "htmlspecialchars"] },
        { label: "مفيش mysql_*", patterns: ["PDO", "pdo"], reject: ["mysql_query", "mysql_connect", "mysql_fetch"] }
      ]
    },
    {
      id: "php-u6",
      title: "المشروع النهائي: مدونة بسيطة",
      brief: "اجمع كل المهارات: PDO، جلسات، تسجيل دخول، CRUD مقالات، تحقق، تهريب، وتنظيم الملفات. اكتب الهيكل الأساسي والكود الرئيسي.",
      requirements: [
        "include/require للملفات",
        "اتصال PDO",
        "Prepared Statements",
        "CRUD مقالات",
        "session_start",
        "password_hash أو password_verify",
        "htmlspecialchars",
        "try/catch",
        "CSRF أو تحقق من المدخلات"
      ],
      mode: "php",
      checks: [
        { label: "include / require", patterns: ["\\brequire\\b", "\\binclude\\b", "require_once", "include_once"] },
        { label: "PDO", patterns: ["new\\s+PDO\\s*\\(", "\\bPDO\\b"] },
        { label: "prepare + execute", patterns: ["->prepare\\s*\\(", "->execute\\s*\\("] },
        { label: "CRUD", patterns: ["SELECT", "INSERT\\s+INTO", "UPDATE\\s+", "DELETE\\s+FROM"] },
        { label: "session_start", patterns: ["session_start\\s*\\("] },
        { label: "password_hash / verify", patterns: ["password_hash\\s*\\(", "password_verify\\s*\\("] },
        { label: "htmlspecialchars", patterns: ["htmlspecialchars"] },
        { label: "try / catch", patterns: ["\\btry\\s*\\{", "\\bcatch\\s*\\("] },
        { label: "CSRF / تحقق", patterns: ["csrf", "\\$_POST", "filter_var", "trim\\s*\\("] }
      ]
    }
  ];

  const base = window.UNIT_ASSESSMENTS;
  if (!base) return;
  base.projects.push.apply(base.projects, projects);
  base.forUnit = function (unitId) {
    return base.projects.find(function (p) { return p.id === unitId; }) || null;
  };
})();
