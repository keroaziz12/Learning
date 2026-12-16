/* ============================================================
   Learning Quest — Content Expansion (SQL + PHP)
   ------------------------------------------------------------
   إضافات محتوى "لتكميل الفتوهات" في كل لغة/مادة:
   - دروس جديدة في كل مرحلة (مع شرح + أمثلة + تنبيهات + أسئلة)
   - أسئلة إضافية على الدروس القديمة
   - كل مرحلة تبقى فيها 30 سؤال على الأقل عشان
     "امتحان شامل لتخطي المرحلة" (30 سؤال / 90% نجاح).
   بيتحمّل بعد content.js + php-content.js + extra-lessons.js
   وقبل app.js.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- helpers ---------- */
  function p(html) { return { type: "prose", html: html }; }
  function f(items) { return { type: "facts", items: items }; }
  function c(kind, title, html) { return { type: "callout", kind: kind, title: title, html: html }; }
  function tb(head, rows, caption) { return { type: "table", head: head, rows: rows, caption: caption || "" }; }
  function st(items) { return { type: "steps", items: items }; }
  function codeSQL(title, src) { return { type: "code", title: title, code: src }; }
  function codePHP(title, src) { return { type: "code", title: title, code: src, lang: "php" }; }
  function q(question, options, answer, explain) { return { q: question, options: options, answer: answer, explain: explain }; }
  function L(id, title, icon, minutes, tagline, blocks, quiz) {
    return { id: id, title: title, icon: icon, minutes: minutes, tagline: tagline, blocks: blocks, quiz: quiz };
  }

  function addSQL(unitId, lessons) {
    const C = window.CONTENT;
    if (!C || !Array.isArray(C.units)) return;
    const u = C.units.find(function (x) { return x.id === unitId; });
    if (!u) return;
    u.lessons = u.lessons || [];
    lessons.forEach(function (l) { u.lessons.push(l); });
  }
  function addPHP(unitId, lessons) {
    const C = window.PHP_CONTENT;
    if (!C || !Array.isArray(C.units)) return;
    const u = C.units.find(function (x) { return x.id === unitId; });
    if (!u) return;
    u.lessons = u.lessons || [];
    lessons.forEach(function (l) { u.lessons.push(l); });
  }
  function findLessonSQL(lessonId) {
    const C = window.CONTENT;
    if (!C || !Array.isArray(C.units)) return null;
    for (let i = 0; i < C.units.length; i++) {
      const l = (C.units[i].lessons || []).find(function (x) { return x.id === lessonId; });
      if (l) return l;
    }
    return null;
  }
  function findLessonPHP(lessonId) {
    const C = window.PHP_CONTENT;
    if (!C || !Array.isArray(C.units)) return null;
    for (let i = 0; i < C.units.length; i++) {
      const l = (C.units[i].lessons || []).find(function (x) { return x.id === lessonId; });
      if (l) return l;
    }
    return null;
  }
  function extraSQL(lessonId, questions) {
    const l = findLessonSQL(lessonId);
    if (!l) return;
    l.quiz = l.quiz || [];
    questions.forEach(function (x) { l.quiz.push(x); });
  }
  function extraPHP(lessonId, questions) {
    const l = findLessonPHP(lessonId);
    if (!l) return;
    l.quiz = l.quiz || [];
    questions.forEach(function (x) { l.quiz.push(x); });
  }

  /* ============================================================
     SQL Quest expansions
     ============================================================ */

  /* ----------------------------- u1 ----------------------------- */
  addSQL("u1", [
    L("u1x5", "أنواع أوامر SQL: DDL + DML + DCL + TCL", "🧩", 7,
      "كل أوامر SQL مقسّمة في 4 عائلات: تعريف، تعديل بيانات، صلاحيات، ومعاملات.",
      [
        p("<p>أوامر SQL مش كلها نوع واحد. كل أمر بينتمي لعائلة، وكل عائلة ليها شغلها:</p>"),
        tb(
          ["العائلة", "الاسم", "أمثلة", "بتعمل إيه؟"],
          [
            ["DDL", "Data Definition Language", "CREATE · ALTER · DROP · TRUNCATE", "تعريف وتغيير بنية الجداول والعلاقات والقيود."],
            ["DML", "Data Manipulation Language", "SELECT · INSERT · UPDATE · DELETE", "قراءة وتعديل البيانات جوه الجداول."],
            ["DCL", "Data Control Language", "GRANT · DENY · REVOKE", "التحكم في الصلاحيات: مين يقدر يعمل إيه."],
            ["TCL", "Transaction Control Language", "BEGIN TRAN · COMMIT · ROLLBACK · SAVE TRANSACTION", "التحكم في المعاملات وحدود الـ Commit والـ Rollback."]
          ]
        ),
        p("<p>في SQL Server الأوامر بتختلط في سكربتات واحدة، لكن فصلها في الذهن بيخليك تعرف إيه اللي بيغيّر البنية وإيه اللي بيغيّر البيانات وإيه اللي بيغيّر الصلاحيات.</p>"),
        codeSQL("مثال شامل بكل العائلات", `-- DDL
CREATE TABLE demo (id INT PRIMARY KEY, name NVARCHAR(50));
-- DML
INSERT INTO demo (id, name) VALUES (1, N'أحمد');
SELECT * FROM demo;
-- TCL
BEGIN TRAN;
UPDATE demo SET name = N'منى' WHERE id = 1;
ROLLBACK;
-- DCL
GRANT SELECT ON demo TO app_user;`),
        c("tip", "ملاحظة عن SELECT", "في كتب كتير <b>SELECT</b> بيتصنّف لوحده كـ <b>DQL (Data Query Language)</b> لأنه بيقرأ مش بيغيّر، لكن في التقسيم الكلاسيكي اللي بنستخدمه هنا بيقع تحت DML."),
        c("warn", "DROP vs TRUNCATE vs DELETE", "<b>DROP TABLE</b> بيمسح الجدول نفسه. <b>TRUNCATE TABLE</b> بيمسح كل الصفوف بس بيسيب الجدول. <b>DELETE</b> بيمسح صفوف محددة ويقدر يتعمل عليه Rollback داخل Transaction.")
      ],
      [
        q("أي عائلة أوامر CREATE TABLE؟", ["DDL", "DML", "DCL", "TCL"], 0, "CREATE TABLE بيغيّر بنية قاعدة البيانات، يعني Data Definition Language."),
        q("أي عائلة أوامر INSERT وUPDATE وDELETE؟", ["DCL", "DML", "DDL", "TCL"], 1, "DML = Data Manipulation Language للتعديل والقراءة على البيانات."),
        q("GRANT وREVOKE وDENY تنتمي لـ…", ["DCL", "DML", "DDL", "TCL"], 0, "DCL = Data Control Language للصلاحيات."),
        q("COMMIT وROLLBACK تنتمي لـ…", ["DCL", "DML", "DDL", "TCL"], 3, "TCL = Transaction Control Language."),
        q("الفرق بين TRUNCATE وDELETE؟", ["مفيش فرق", "TRUNCATE بيمسح الجدول نفسه، DELETE بيمسح صفوف بشرط", "TRUNCATE بيمسح كل الصفوف سريعًا غالبًا، DELETE بيمسح صفوف مختارة ويقدر يتفلتر بـ WHERE", "DELETE بيمسح البنية"], 2, "TRUNCATE بيفضّي الجدول كله، وDELETE بيشتغل على صفوف ويسمح بـ WHERE."),
        q("DROP TABLE بيعمل إيه؟", ["بيمسح صفوف الجدول بس", "بيمسح الجدول نفسه بالبنية والبيانات", "بيعمل copy للجدول", "بيغيّر نوع عمود"], 1, "DROP بيشيل الكائن نفسه من قاعدة البيانات."),
        q("في SQL Server، SELECT بينتمي لـ…", ["DDL", "DML (أو DQL في كتب تفصل الاستعلام)", "DCL", "TCL"], 1, "SELECT بيقرأ؛ كتاب كتير بيفصله كـ DQL، والتقسيم الكلاسيكي بيحطّه تحت DML."),
        q("SAVE TRANSACTION بيعمل إيه؟", ["بيحفظ الجدول كملف", "بيعمل نقطة حفظ داخل المعاملة نقدر نرجع لها", "بيمنح صلاحية", "بيعمل CREATE"], 1, "Savepoint بيخليك تعمل ROLLBACK لجزء من المعاملة مش المعاملة كلها.")
      ]),
    L("u1x6", "DBMS مقابل File System + Data Independence + Integrity", "🆚", 7,
      "ليه نستخدم DBMS أصلًا؟ التكرار، التعارض، الصلاحيات، والاستقلالية.",
      [
        p("<p>قبل أنظمة قواعد البيانات، التطبيقات كانت بتخزن البيانات في ملفات. المشاكل الأساسية:</p>"),
        f([
          { b: "Redundancy", s: "نفس البيانات متكررة في أكتر من ملف." },
          { b: "Inconsistency", s: "نسخة البيانات دي تختلف عن النسخة التانية." },
          { b: "Data Isolation", s: "البيانات متفرقة ومش سهل تجميعها." },
          { b: "Integrity", s: "مفيش ضمان القيود (مثل FK وCHECK)." },
          { b: "Atomicity", s: "عملية جزئية ممكن تسيب البيانات غلط." },
          { b: "Concurrency", s: "تعارض تعديلات أكتر من مستخدم." },
          { b: "Security", s: "صعوبة تحديد مين يشوف ويعدل إيه." }
        ]),
        p("<p><b>Data Independence</b> يعني إن تغيير شكل التخزين الفيزيكال مش لازم يغيّر تطبيقات المستخدم، وفي حدود تعريفه، تغيير البنية المنطقية مش لازم يغيّر كل البرامج. المستويات التلاتة في ANSI-SPARC بتساعد نفصل: External / Conceptual / Internal.</p>"),
        tb(
          ["النوع", "المعنى", "مثال"],
          [
            ["Logical Data Independence", "تغيير البنية المنطقية من غير ما نغير التطبيقات", "إضافة عمود جديد من غير ما كل البرامج تتكسر"],
            ["Physical Data Independence", "تغيير التخزين الفيزيكال من غير ما نغير البنية المنطقية", "تغيير Index أو Storage path أو طريقة التخزين"]
          ]
        ),
        p("<p><b>Data Integrity</b> بيعني إن البيانات تبقى صحيحة ومتناسقة. أنواع شائعة: Entity Integrity (PK مش NULL ومش مكرر)، Referential Integrity (FK لازم تشاور لقيمة موجودة أو NULL)، Domain Integrity (النوع والقيم المسموحة CHECK / DEFAULT)، وBusiness Rules.</p>"),
        c("info", "الخلاصة", "DBMS بيديك هيكل + قيود + معاملات + Concurrency Control + Backup/Recovery + Security بدل ما كل تطبيق يبني ده بنفسه.")
      ],
      [
        q("Data Redundancy يعني…", ["البيانات متكررة بلا داعي", "البيانات مفقودة", "البيانات مشفرة", "البيانات مرتبة"], 0, "Redundancy = تكرار نفس المعلومة في أكثر من مكان."),
        q("Data Inconsistency بتحصل لما…", ["نفس البيانات في نسخ مختلفة بقيم مختلفة", "البيانات في جدول واحد بس", "المستخدم يغلط في الاستعلام", "السيرفر يشتغل"], 0, "لو نسخة تقول العنوان A ونسخة تانية تقول B يبقى inconsistent."),
        q("Referential Integrity بتضمن…", ["FK بتشاور لصف موجود أو NULL لو مسموح", "النصوص كلها عربي", "الجداول كلها فاضية", "الاستعلامات أسرع"], 0, "Foreign Key لازم تطابق PK/UNIQUE موجود، أو تبقى NULL لو العمود يسمح."),
        q("Entity Integrity في DBMS العلائقي بتتعلق بـ…", ["Primary Key مش NULL ومش مكرر", "ألوان الواجهة", "الصلاحيات بس", "حجم الملف"], 0, "PK لازم يتعرف السجل بشكل فريد وغير فارغ."),
        q("Physical Data Independence معناها…", ["تغيير التخزين الفيزيكال من غير تغيير البنية المنطقية", "حذف البيانات الفيزيكال", "تغيير كل التطبيقات", "إضافة HTML"], 0, "التطبيقات شايفة نفس البنية المنطقية حتى لو تغيّر Storage."),
        q("Logical Data Independence معناها…", ["تغيير البنية المنطقية من غير كسر كل التطبيقات بالكامل", "إلغاء الجداول", "تغيير الخطوط", "تشفير الشاشة"], 0, "تغيير Schema المنطقي يكون بحذر ومن غير ما كل Consumers يتأثروا."),
        q("DBMS بيوفر Concurrency Control عشان…", ["يمنع تعارض أكثر من مستخدم يعدّلوا نفس البيانات", "يخلي الخطوط أجمل", "يترجم SQL لـ HTML", "يزود الصور"], 0, "الـ Scheduler والـ Locking بينظموا الوصول المتزامن.")
      ])
  ]);

  /* ----------------------------- u3 ----------------------------- */
  addSQL("u3", [
    L("u3x1", "أنواع الأرقام في SQL Server بالتفصيل", "🔢", 8,
      "tinyint · smallint · int · bigint · decimal · numeric · float · real · bit · money.",
      [
        p("<p>الاختيار الصح للنوع بيأثر على الدقة والمساحة والأداء. في SQL Server:</p>"),
        tb(
          ["النوع", "المساحة", "النطاق / الاستخدام"],
          [
            ["tinyint", "1 byte", "0 إلى 255"],
            ["smallint", "2 bytes", "-32,768 إلى 32,767"],
            ["int", "4 bytes", "-2,147,483,648 إلى 2,147,483,647"],
            ["bigint", "8 bytes", "أرقام صحيحة كبيرة جدًا"],
            ["decimal(p,s) / numeric(p,s)", "حسب الدقة", "أرقام exact؛ p العدد الكلي وs المنازل بعد الفاصلة"],
            ["float / real", "8 / 4 bytes", "تقريبية approximate؛ مش مثالية للحسابات المالية"],
            ["bit", "1 bit-ish", "0 / 1 / NULL"],
            ["money / smallmoney", "8 / 4 bytes", "قيم نقدية لكن DECIMAL غالبًا أوضح"]
          ]
        ),
        p("<p>مثال: <code>DECIMAL(10,2)</code> بيخزن 10 خانات إجمالي و2 بعد الفاصلة، يعني أكبر رقم شكله 99999999.99.</p>"),
        c("warn", "INT Division", "في SQL Server <code>SELECT 5 / 2</code> بترجع <b>2</b> لأن int/int بيرجع int. لو عايز عشري اعمل <code>5.0 / 2</code> أو <code>CAST(5 AS DECIMAL(10,2)) / 2</code>."),
        codeSQL("اختيار أنواع لجدول products", `CREATE TABLE products_demo (
    id        INT IDENTITY PRIMARY KEY,
    name      NVARCHAR(100) NOT NULL,
    price     DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    stock     SMALLINT NOT NULL DEFAULT 0,
    is_active BIT NOT NULL DEFAULT 1,
    views     BIGINT NOT NULL DEFAULT 0
);`)
      ],
      [
        q("أنسب نوع لمعرّف مستخدم بسيط؟", ["INT", "VARCHAR(MAX)", "FLOAT", "IMAGE"], 0, "INT مناسب للمعرّفات؛ IDENTITY بيولّد القيم تلقائيًا."),
        q("tinyint بيخزن…", ["0 إلى 255", "-128 إلى 127", "نص", "تاريخ"], 0, "tinyint unsigned-style range في SQL Server من 0 لـ255."),
        q("السعر المالي الأفضل غالبًا…", ["FLOAT", "DECIMAL(10,2)", "VARCHAR", "BIT"], 1, "DECIMAL exact أفضل للأسعار والمبالغ."),
        q("DECIMAL(10,2) بيعني…", ["10 بعد الفاصلة و2 إجمالي", "10 إجمالي و2 بعد الفاصلة", "10 جداول", "2 bytes"], 1, "p=10 precision total، s=2 scale."),
        q("أي نوع approximate numeric؟", ["FLOAT", "INT", "CHAR", "DATE"], 0, "float/real تقريبية، وFLOAT في SQL Server اسم نوع approximate."),
        q("BIT بيخزن…", ["0/1/NULL", "نص 0", "قائمة", "JSON"], 0, "BIT بيستخدم للقيم true/false غالبًا 0/1."),
        q("الحل لمشكلة SELECT 5 / 2 بترجع 2؟", ["CAST لعدد عشري أو استخدام 5.0", "استخدام VARCHAR", "حذف السطر", "استخدام BIT"], 0, "خلي طرف واحد عشري أو DECIMAL.")
      ]),
    L("u3x2", "النصوص: CHAR + VARCHAR + NVARCHAR + MAX + Collation", "🔤", 8,
      "أنواع النصوص في SQL Server والفرق بين Unicode وnon-Unicode وfixed وvariable.",
      [
        p("<p>SQL Server ليه عائلتين نصوص: <b>non-Unicode</b> (VARCHAR/CHAR) و<b>Unicode</b> (NVARCHAR/NCHAR)، ولكلها <b>MAX</b> عشان قيم كبيرة.</p>"),
        tb(
          ["النوع", "المعنى", "متى تستخدمه؟"],
          [
            ["CHAR(n)", "fixed-length non-Unicode", "كودات ثابتة الطول"],
            ["VARCHAR(n)", "variable-length non-Unicode", "نص إنجليزي بطول متغير"],
            ["VARCHAR(MAX)", "non-Unicode كبير", "نص طويل"],
            ["NCHAR(n)", "fixed-length Unicode", "نص Unicode ثابت الطول"],
            ["NVARCHAR(n)", "variable-length Unicode", "العربي، emoji، أسماء متعددة اللغات"],
            ["NVARCHAR(MAX)", "Unicode كبير", "محتوى طويل Unicode"]
          ]
        ),
        p("<p><b>NVARCHAR</b> بيخزن Unicode (UTF-16 في SQL Server) ومناسب للعربي. النصوص الـ Unicode في SQL Server بتتكتب بـ <code>N'نص عربي'</code> لما تدخلها يدويًا.</p>"),
        p("<p><b>Collation</b> بيحدد قواعد الترتيب والمقارنة وحساسية الحروف واللغة. مثال: <code>Latin1_General_CI_AS</code> — CI case-insensitive، AS accent-sensitive. Collation على مستوى السيرفر / الداتابيز / العمود / التعبير. للمقارنة المؤقتة: <code>COLLATE</code>.</p>"),
        p("<p>الفروقات: CHAR بيملأ بمسافات لحد n. LEN بيعد الحروف من غير trailing spaces، وDATALENGTH بيعد الـ bytes. NVARCHAR حرف عادي غالبًا 2 bytes. <code>VARCHAR(MAX)</code> بيسمح قيمة كبيرة لكن بعض العمليات ممكن تختلف عن n الصغير.</p>"),
        c("warn", "VARCHAR والعربي", "VARCHAR مش دايمًا يظهر العربي صح حسب الـ Collation والـ Code Page. للمحتوى العربي استخدم NVARCHAR + N'…'.")
      ],
      [
        q("أنسب نوع لاسم عميل عربي؟", ["NVARCHAR(100)", "VARCHAR(1)", "BIT", "INT"], 0, "NVARCHAR Unicode مناسب للعربي."),
        q("CHAR(n) يعني…", ["طول ثابت n وبيُملأ بمسافات", "طول متغير", "Unicode طويل", "رقم"], 0, "CHAR fixed-length."),
        q("VARCHAR(n) يعني…", ["non-Unicode طول متغير حتى n", "Unicode طول ثابت", "صورة", "تاريخ"], 0, "VARCHAR variable-length non-Unicode."),
        q("VARCHAR(MAX) / NVARCHAR(MAX) بيستخدم لـ…", ["نصوص كبيرة جدًا", "أرقام integer", "مفاتيح PK دايمًا", "BIT"], 0, "MAX للقيم الكبيرة."),
        q("Collation بيتحكم في…", ["الترتيب والمقارنة وحساسية الحالة/اللهجة حسب الإعداد", "لون النص", "نوع الصورة", "عدد الصفوف"], 0, "Collation مرتبط باللغة وقواعد مقارنة النص."),
        q("CI في Collation معناها…", ["case-insensitive", "case-insert", "column-internal", "compressed image"], 0, "CI = Case Insensitive؛ CS = Case Sensitive."),
        q("N'…' قبل string literal بيعني…", ["نص Unicode", "نوع NULL", "رقم N", "تعليق"], 0, "البادئة N بتدخل Unicode literal.")
      ]),
    L("u3x3", "التواريخ والأوقات في SQL Server بالتفصيل", "📅", 8,
      "date · time · datetime · datetime2 · datetimeoffset · smalldatetime + دوال التاريخ.",
      [
        p("<p>اختيار نوع التاريخ بيعتمد هل محتاج وقت، دقة، timezone، أو نطاق أوسع:</p>"),
        tb(
          ["النوع", "بيخزن", "ملاحظات"],
          [
            ["date", "التاريخ فقط", "0001-01-01 إلى 9999-12-31"],
            ["time", "الوقت فقط", "دقة كسرية حسب scale"],
            ["smalldatetime", "تاريخ + وقت", "دقة دقيقة ونطاق أصغر"],
            ["datetime", "تاريخ + وقت", "legacy؛ دقة أقل وتقريب أقديم"],
            ["datetime2", "تاريخ + وقت", "الأفضل حديثًا؛ دقة عالية ونطاق واسع"],
            ["datetimeoffset", "تاريخ + وقت + timezone offset", "للتطبيقات متعددة المناطق"]
          ]
        ),
        p("<p>الدوال الشائعة: <code>GETDATE()</code> (تاريخ السيرفر local)، <code>SYSDATETIME()</code>، <code>SYSUTCDATETIME()</code>، <code>DATEADD(DAY, 7, order_date)</code>، <code>DATEDIFF(DAY, start, end)</code>، <code>YEAR/MONTH/DAY</code>، <code>EOMONTH()</code>، <code>FORMAT()</code>، <code>CONVERT</code>، <code>TRY_CONVERT</code>، <code>CAST</code>، <code>TRY_CAST</code>.</p>"),
        c("tip", "Date format", "عشان تتجنب لبس الصيغ، استخدم ISO 8601 زي <code>'2025-01-31'</code> أو <code>'2025-01-31T14:30:00'</code>. للـ Unicode والتاريخ الآمن استخدم CONVERT بأسلوب صريح."),
        codeSQL("تقرير آخر 30 يوم", `SELECT id, customer_id, order_date, total
FROM orders
WHERE order_date >= DATEADD(DAY, -30, CAST(GETDATE() AS DATE))
ORDER BY order_date DESC;`),
        c("warn", "DATEDIFF boundaries", "<code>DATEDIFF(DAY, a, b)</code> بيحسب عدد حدود اليوم اللي اتعدّت مش بالضرورة فرق 24 ساعة بالظبط.")
      ],
      [
        q("أنسب نوع لتاريخ فقط؟", ["date", "varchar(8)", "bit", "money"], 0, "date بيخزن التاريخ من غير وقت."),
        q("datetime2 أفضل من datetime لأن…", ["دقة أعلى ونطاق أوسع واستخدام حديث", "بيخزن نص بس", "بيحذف الوقت", "بيمنع NULL"], 0, "datetime2 نوع حديث وموصى به."),
        q("datetimeoffset بيخزن…", ["timezone offset مع التاريخ والوقت", "صورة", "JSON", "integer"], 0, "مناسب للتطبيقات متعددة المناطق."),
        q("DATEADD(DAY, 7, order_date) بيعمل…", ["يضيف 7 أيام", "يمسح 7 صفوف", "يعد 7", "يغير الصلاحية"], 0, "DATEADD بترجع تاريخ جديد بعد الإضافة."),
        q("DATEDIFF(DAY, a, b) بيحسب…", ["عدد حدود اليوم بين a وb", "سعر اليوم", "عدد الجداول", "أطول نص"], 0, "بيحسب فرق حسب datepart المطلوب."),
        q("EOMONTH(date) بيرجع…", ["آخر يوم في الشهر", "أول يوم", "السنة", "الساعة"], 0, "End Of Month."),
        q("SYSUTCDATETIME() بترجع…", ["تاريخ ووقت UTC بدقة عالية", "تاريخ الميلاد", "تاريخ الإنشاء للملف", "string"], 0, "أحسن للتخزين الموحّد UTC.")
      ]),
    L("u3x4", "دقة الأرقام: DECIMAL vs FLOAT + MONEY + Rounding", "⚖️", 7,
      "Exact vs approximate numeric، دقة التخزين، وأخطاء التقريب في الحسابات.",
      [
        p("<p><b>DECIMAL/NUMERIC</b> بيخزن الرقم بدقة exact بعدد خانات محدد. <b>FLOAT/REAL</b> بيخزن تقريب binary floating point. الفرق مهم جدًا في الحسابات المالية والعلمية.</p>"),
        p("<p>المثال الكلاسيكي: <code>0.1 + 0.2</code> ممكن مايطلعش <code>0.3</code> بالظبط في floating point. مع DECIMAL الناتج مضبوط حسب الدقة.</p>"),
        p("<p><code>ROUND(value, n)</code> بيقرّب، <code>FLOOR</code> بينزل، <code>CEILING</code> بيصعّد، <code>ABS</code> قيمة موجبة، <code>SIGN</code> الإشارة، <code>POWER</code> قوة، <code>SQRT</code> جذر. القسمة على صفر بتعمل error. Integer division زي ما اتقال.</p>"),
        p("<p><b>MONEY / SMALLMONEY</b> أنواع نقدية في SQL Server بس دقتها وسلوكها لها تفاصيل؛ غالبًا <code>DECIMAL(19,4)</code> أو <code>DECIMAL(10,2)</code> اختيار أوضح وأكثر تحكمًا. المهم: متستخدمش FLOAT للأسعار والحسابات المالية.</p>"),
        tb(
          ["السؤال", "الأفضل"],
          [
            ["سعر منتج", "DECIMAL(10,2)"],
            ["حساب علمي تقريبي", "FLOAT/REAL حسب الحاجة"],
            ["IDs", "INT / BIGINT"],
            ["Flag", "BIT"]
          ]
        ),
        c("warn", "Rounding modes", "في SQL Server، ROUND لها length وfunction أو scientific حسب overload؛ وسلوك التقريب عند النصف يعتمد على الدالة ونوع البيانات. جرّب أو اختبر الحالة مش تفترض.")
      ],
      [
        q("الحسابات المالية الأفضل بـ…", ["DECIMAL", "FLOAT", "VARCHAR", "BIT"], 0, "Exact numeric مطلوب."),
        q("FLOAT / REAL اسمها…", ["approximate numeric", "fixed string", "unicode", "integer"], 0, "Floating-point تقريبية."),
        q("ROUND(12.345, 2) بيحاول يقرّب لـ…", ["12.35 حسب السياق/التقريب", "12.34 دايمًا", "1234", "NULL"], 0, "الناتج حسب rounding rules والنوع."),
        q("FLOOR بيعمل…", ["ينزل لأصغر integer", "يصعّد", "يمسح", "يضيف"], 0, "FLOOR للأسفل."),
        q("CEILING بيعمل…", ["يصعّد لأكبر integer", "ينزل", "يطبع", "ينسخ"], 0, "CEILING للأعلى."),
        q("القسمة على صفر…", ["خطأ Divide by zero", "NULL دايمًا", "0", "1"], 0, "SQL Server بيرفض القسمة على صفر."),
        q("INT / INT في SQL Server بيرجع…", ["integer مقطوع", "decimal دايمًا", "string", "NULL"], 0, "Integer division truncation.")
      ]),
    L("u3x5", "IDENTITY + SEQUENCE + UNIQUEIDENTIFIER + ROWVERSION + XML + JSON", "✨", 8,
      "أنواع وخصائص إضافية في SQL Server تكمّل جدولك من غير فتوهات.",
      [
        p("<p><b>IDENTITY(1,1)</b> بيولّد أرقام integer تصاعدية داخل جدول. <code>SCOPE_IDENTITY()</code> بيرجع آخر identity في الـ scope الحالي، و<code>OUTPUT inserted.id</code> أكثر أمانًا ودقة. <code>IDENTITY_INSERT</code> لو محتاج تدخل قيمة يدويًا.</p>"),
        p("<p><b>SEQUENCE</b> كائن مستقل بيولّد أرقام، مش مربوط بجدول، وممكن يشترك فيه أكثر من جدول. <code>NEXT VALUE FOR mySequence</code>.</p>"),
        p("<p><b>UNIQUEIDENTIFIER</b> بيخزن GUID. <code>NEWID()</code> عشوائي، و<code>NEWSEQUENTIALID()</code> تسلسلي-ish لتحسين index. GUIDs أكبر وأبطأ fragmentation مقارنة بـ int identity في كتير حالات.</p>"),
        p("<p><b>ROWVERSION</b> (الاسم القديم <code>TIMESTAMP</code>) بيتغيّر تلقائيًا مع كل تعديل على الصف، ومناسب optimistic concurrency. هو مش تاريخ/وقت!</p>"),
        p("<p><b>Computed Columns</b> أعمدة بترجع تعبير محسوب. <b>XML</b> نوع XML. <b>JSON</b> في SQL Server حديث بيتخزن غالبًا في NVARCHAR ويقدر يتفحص بدوال JSON وممكن SQL Server يدعم native JSON type حسب الإصدار؛ JSON_VALUE / JSON_QUERY / OPENJSON / FOR JSON شائعة.</p>"),
        c("info", "علاقة مع الدروس", "Soft Delete عمود bit، Transactions + rowversion optimistic concurrency، Security + uniqueidentifier tokens، XML/JSON لتبادل البيانات.")
      ],
      [
        q("IDENTITY بيعمل…", ["يولّد قيم تلقائيًا متزايدة غالبًا", "يمسح الجدول", "يشفر النص", "يقفل الجدول"], 0, "IDENTITY(1,1) مثال شائع."),
        q("OUTPUT inserted.id بيفيد لـ…", ["إرجاع المعرّف المضاف من نفس العملية بأمان", "مسح الـ identity", "تغيير الـ Collation", "إنشاء view"], 0, "OUTPUT بيرجع الصفوف المتأثرة inserted/deleted."),
        q("SEQUENCE الفرق عن IDENTITY؟", ["مستقل عن جدول ويقدر يشتغل مع أكثر من جدول", "مش بيولد أرقام", "بيخزن نص", "بيشتغل على المتصفح"], 0, "Sequence server-side independent object."),
        q("UNIQUEIDENTIFIER بيخزن…", ["GUID", "كلمة مرور", "صورة", "XML"], 0, "128-bit globally unique identifier."),
        q("ROWVERSION / TIMESTAMP في SQL Server…", ["بيتغير تلقائيًا مع التعديل، مش تاريخ", "بيخزن تاريخ إنشاء", "بيخزن UTC time", "نوع نص"], 0, "Version stamp للتزامن."),
        q("Optimistic Concurrency ممكن يستخدم…", ["rowversion / version column check", "DROP TABLE", "TRUNCATE", "COLLATE"], 0, "تحفظ version وتتأكد ما اتغيرش قبل UPDATE."),
        q("JSON في SQL Server غالبًا بيتخزن…", ["في NVARCHAR ويتقرأ بدوال JSON، حسب الإصدار", "في BIT", "كـ binary image إجباري", "كـ DATE"], 0, "نسخ SQL Server الحديثة ليها دعم JSON أقوى.")
      ])
  ]);

  /* ----------------------------- u4 ----------------------------- */
  addSQL("u4", [
    L("u4x1", "INSERT متقدم: multi-row + INSERT…SELECT + OUTPUT + IDENTITY_INSERT", "➕", 8,
      "كل طرق إضافة البيانات في SQL Server مع إرجاع الـ identity بأمان.",
      [
        p("<p><b>INSERT INTO</b> ممكن يضيف صف واحد، أكتر من صف بـ <code>VALUES (...), (...)</code>، أو بيانات ناتجة من query بـ <code>INSERT INTO … SELECT …</code>. حدد الأعمدة دايمًا عشان تحمي نفسك لو ترتيب الجدول اتغير.</p>"),
        codeSQL("INSERT أشكال مختلفة", `-- صف واحد
INSERT INTO products (name, category_id, price, stock, is_active)
VALUES (N'Smart Watch', 1, 199.00, 12, 1);

-- أكتر من صف
INSERT INTO products (name, category_id, price, stock, is_active)
VALUES
    (N'USB-C Cable', 1, 15.00, 100, 1),
    (N'Phone Stand', 1, 22.50, 30, 1);

-- من query
INSERT INTO products (name, category_id, price, stock, is_active)
SELECT name, category_id, price * 0.9, stock, 1
FROM products
WHERE is_active = 1 AND id = 1;

-- إرجاع الـ identity
INSERT INTO products (name, category_id, price, stock)
OUTPUT inserted.id, inserted.name
VALUES (N'E-Book', 4, 12.00, 999);`),
        p("<p><b>IDENTITY_INSERT tableName ON</b> بيخليك تدخل قيمة في identity column يدويًا، ولازم <code>IDENTITY_INSERT tableName OFF</code> بعدين. استخدمه لنقل بيانات/بذر، مش في التشغيل العادي.</p>"),
        p("<p><b>SELECT INTO</b> بينشئ جدول جديد من نتيجة query. <b>OUTPUT</b> بيرجع inserted/deleted صفوف. <b>SET NOCOUNT ON</b> بيوقف رسائل عدد الصفوف مش نتائج SELECT.</p>"),
        c("warn", "Defaults + NOT NULL", "أي عمود NOT NULL من غير DEFAULT لازم يتبعت في INSERT أو يكون identity/computed. أعمدة nullable وDEFAULT مش لازم تتبعت.")
      ],
      [
        q("INSERT INTO … SELECT بيعمل…", ["إضافة نتيجة query في جدول", "حذف query", "إنشاء View", "منح صلاحية"], 0, "Source query results are inserted."),
        q("ليه نحدد أسماء الأعمدة؟", ["ترتيب الجدول ممكن يتغير والأعمدة NOT NULL تحتاج قيم", "أسرع دايمًا بس", "SQL مش بيقبل SELECT *", "لتغيير الـ Collation"], 0, "Explicit columns أأمن."),
        q("multi-row VALUES في SQL Server بتكتب…", ["VALUES (...), (...)", "VALUES [...]", "VALUES (...); (...)", "VALUES (...)(...)"], 0, "Rows separated by commas."),
        q("OUTPUT inserted.id بيرجع…", ["القيم الموجودة في الصفوف المضافة", "جدول جديد", "صلاحية", "schema"], 0, "inserted pseudo-table."),
        q("SCOPE_IDENTITY بترجع…", ["آخر identity في scope الحالي", "أول identity في الجدول", "عدد الصفوف", "آخر GUID"], 0, "OUTPUT أكثر تحديدًا للصف المعني."),
        q("IDENTITY_INSERT بيسمح…", ["إدخال قيمة identity يدويًا مؤقتًا", "حذف identity", "تغيير PK لـ FK", "مسح seed"], 0, "ON ثم OFF."),
        q("أي عمود ممكن نحذفه من INSERT؟", ["nullable / has default / identity / computed حسب الحالة", "NOT NULL بلا default", "PK identity فقط", "كل الأعمدة دايمًا"], 0, "شوف constraints.")
      ]),
    L("u4x2", "UPDATE متقدم: UPDATE…FROM + JOIN + TOP + OUTPUT + Safe Update", "✏️", 8,
      "تعديل بيانات مرتبطة بأمان ومن غير تحديثات جماعية غلط.",
      [
        p("<p>أساس UPDATE: <code>UPDATE table SET col = value WHERE condition</code>. من غير WHERE، كل الصفوف بتتعدل!</p>"),
        codeSQL("UPDATE بسيط وآمن", `-- شوف اللي هتتغير الأول
SELECT id, name, price FROM products WHERE id = 1;

UPDATE products
SET price = price * 1.10
WHERE id = 1;

-- راجع النتيجة
SELECT id, name, price FROM products WHERE id = 1;`),
        p("<p><b>UPDATE … FROM</b> في SQL Server بيسمح تربط جداول. عشان تمنع تكرار وتحديث غلط، اربط بمفتاح فريد، وغالبًا تحتاج CTE أو derived table لو الـ JOIN ممكن يكرر الصفوف.</p>"),
        codeSQL("UPDATE من جدول تاني", `-- حدّث أسعار products من staging حسب id فريد
UPDATE p
SET p.price = s.new_price
FROM products AS p
INNER JOIN products_staging AS s ON s.id = p.id
WHERE s.new_price > 0;`),
        p("<p><b>UPDATE TOP (n)</b> بيعدل n صفوف بس لكن الترتيب مش مضمون. لو عايز أقدم/أعلى n، استخدم CTE أو subquery فيها ORDER BY + TOP.</p>"),
        p("<p><b>OUTPUT deleted.col / inserted.col</b> بيرجع القيم قبل/بعد. <b>TRY_CONVERT</b> / <b>TRY_CAST</b> مفيدين لتحويل آمن. التحديثات على PK/FK لازم تراعي الـ Referential Integrity والـ Cascade.</p>"),
        c("warn", "Backup + WHERE + Transaction", "للتحديثات الكبيرة: 1) Backup 2) SELECT نفس الشرط 3) BEGIN TRAN 4) UPDATE + OUTPUT 5) راجع count 6) COMMIT أو ROLLBACK.")
      ],
      [
        q("UPDATE من غير WHERE بيعمل…", ["تعديل كل الصفوف في الجدول", "مفيش تعديل", "خطأ دايمًا", "حذف"], 0, "خطورة! لازم filter."),
        q("UPDATE … FROM بيسمح…", ["تحديث بناءً على جداول تانية بـ JOIN", "إنشاء جدول", "منح صلاحية", "CREATE"], 0, "Source + target."),
        q("JOIN في UPDATE FROM ممكن يكرر الصف…", ["نعم لو source بيرجع أكثر من match", "لأ أبدًا", "بس مع BIT", "بس مع NVARCHAR"], 0, "التأكد من uniqueness."),
        q("OUTPUT deleted.col في UPDATE بيرجع…", ["القيمة قبل التعديل", "القيمة بعد", "العمود المحذوف فقط", "schema"], 0, "deleted = old, inserted = new."),
        q("OUTPUT inserted.col في UPDATE بيرجع…", ["القيمة بعد التعديل", "القيمة قبل", "الجدول الجديد", "NULL"], 0, "inserted pseudo-table."),
        q("UPDATE TOP (10)… الترتيب…", ["مش مضمون من غير ORDER BY داخل subquery/CTE", "دايمًا الأقدم", "دايمًا الأعلى", "بيترتب بـ ORDER BY بعد UPDATE"], 0, "TOP من غير order = arbitrary."),
        q("Safe Update بيعني…", ["SELECT preview + WHERE + transaction + verification + backup", "UPDATE * من غير شرط", "DROP backup", "TRUNCATE"], 0, "الحذر في التعديلات الجماعية.")
      ]),
    L("u4x3", "DELETE متقدم + MERGE + TRUNCATE vs DELETE vs DROP", "🗑️", 8,
      "حذف الصفوف، الـ Upsert بـ MERGE، والفروقات الدقيقة بين DELETE / TRUNCATE / DROP.",
      [
        p("<p><b>DELETE FROM table WHERE condition</b> بيمسح صفوف. من غير WHERE كل الصفوف! <code>DELETE TOP (n)</code> بيحذف n صفوف بس من غير ordering ضمني. <code>OUTPUT deleted.*</code> بيرجع اللي اتحذف. في المتاجر كتير بنفضّل <b>Soft Delete</b> (is_deleted = 1) بدل الحذف النهائي.</p>"),
        p("<p><b>MERGE</b> بيستخدم source + target وcondition، وينفذ <code>WHEN MATCHED THEN UPDATE/DELETE</code>، <code>WHEN NOT MATCHED BY TARGET THEN INSERT</code>، و<code>WHEN NOT MATCHED BY SOURCE THEN …</code>. مناسب Upsert/sync، لكن الاستخدام الصح يحتاج matching key فريد ومراجعة الـ duplicates والـ concurrency. في حالات بسيطة ممكن UPDATE ثم INSERT أو check exists.</p>"),
        tb(
          ["الأمر", "بيمسح", "البنية", "Rollback داخل Transaction؟", "Identity"],
          [
            ["DELETE", "صفوف مختارة/كل الصفوف", "يبقى", "نعم غالبًا", "counter مش بيرجع تلقائيًا"],
            ["TRUNCATE TABLE", "كل الصفوف", "يبقى", "في SQL Server نعم داخل transaction", "identity بيتصفر غالبًا"],
            ["DROP TABLE", "جدول + بيانات + بنية + قيود الجدول", "يشيل", "نعم داخل transaction في SQL Server", "الجدول نفسه يختفي"]
          ],
          "التفاصيل تختلف بين أنظمة DBMS؛ اللي هنا لـ SQL Server."
        ),
        c("warn", "FK والحذف", "لو في FK references، DELETE / TRUNCATE / DROP ممكن يتمنع أو يسبب cascade. متجربش على production. Referential Integrity بيحمي من صفوف يتيمة."),
        codeSQL("MERGE مثال مختصر", `MERGE products AS target
USING products_staging AS source
    ON target.id = source.id
WHEN MATCHED THEN
    UPDATE SET price = source.price
WHEN NOT MATCHED BY TARGET THEN
    INSERT (name, category_id, price, stock, is_active)
    VALUES (source.name, source.category_id, source.price, source.stock, 1);`)
      ],
      [
        q("DELETE بشرط WHERE بيمسح…", ["صفوف matching بس", "كل الجداول", "البنية", "الـ Collation"], 0, "بدون WHERE كل الصفوف."),
        q("Soft Delete بيعني…", ["تعليم الصف كمحذوف بعمود flag بدل حذف فيزيائي", "DROP TABLE", "TRUNCATE", "حذف Backup"], 0, "مثلاً is_deleted=1 والقراءة تفلتر."),
        q("TRUNCATE TABLE بيمسح…", ["كل الصفوف ويسيب الجدول", "البنية فقط", "صف واحد", "الصلاحيات"], 0, "Fast deallocate + identity reset حسب DBMS."),
        q("DROP TABLE بيمسح…", ["الجدول والبنية والبيانات", "صفوف فقط", "عمود فقط", "index فقط"], 0, "الكائن نفسه."),
        q("MERGE بيُستخدم لـ…", ["Sync / Upsert بين source وtarget", "طباعة", "تشفير", "تصدير"], 0, "Matched/not matched actions."),
        q("MERGE لازم matching key…", ["يكون فريد ومضبوط عشان ما يتكررش match", "يكون نص طويل", "يكون NULL", "يكون FLOAT دايمًا"], 0, "Duplicates ممكن تسبب error أو سلوك غير متوقع."),
        q("OUTPUT deleted.* في DELETE بيرجع…", ["الصفوف اللي اتحذفت", "الصفوف الجديدة", "البنية", "الصلاحيات"], 0, "deleted pseudo-table.")
      ]),
    L("u4x4", "Constraints: PK + FK + UNIQUE + CHECK + DEFAULT + Cascade + Naming", "🔐", 8,
      "إيه القيود اللي تحمي البيانات، وإزاي تسميها وتربطها صح.",
      [
        p("<p><b>PRIMARY KEY</b>: صف فريد + NOT NULL. <b>FOREIGN KEY</b>: القيمة لازم تشاور لـ PK/UNIQUE في جدول تاني أو NULL. <b>UNIQUE</b>: قيمة فريدة (الـ NULL handling حسب DBMS). <b>CHECK</b>: شرط قيمة. <b>DEFAULT</b>: قيمة افتراضية. <b>NOT NULL</b>: القيمة مطلوبة.</p>"),
        codeSQL("Constraints مسمّاة", `CREATE TABLE orders_demo (
    id          INT IDENTITY CONSTRAINT PK_orders_demo PRIMARY KEY,
    customer_id INT NOT NULL CONSTRAINT FK_orders_demo_customers
                         FOREIGN KEY REFERENCES customers(id)
                         ON DELETE CASCADE,
    order_date  DATE NOT NULL CONSTRAINT DF_orders_demo_date DEFAULT (CAST(GETDATE() AS DATE)),
    status      NVARCHAR(20) NOT NULL CONSTRAINT DF_orders_demo_status DEFAULT (N'Pending'),
    total       DECIMAL(10,2) NOT NULL CONSTRAINT CK_orders_demo_total CHECK (total >= 0),
    email       NVARCHAR(100) NULL CONSTRAINT UQ_orders_demo_email UNIQUE
);`),
        p("<p><b>Cascade</b>: <code>ON DELETE CASCADE</code> بيحذف الصفوف المرتبطة، <code>ON UPDATE CASCADE</code> بيحدث المفاتيح. <code>ON DELETE SET NULL</code> / <code>SET DEFAULT</code> خيارات حسب DBMS. في SQL Server بعض الـ cascade cycles مش مسموحة. من غير cascade، الحذف الأب يترفض لو في أبناء.</p>"),
        p("<p>الـ constraints اللي مش مسمّاة بيتعمل لها اسم random من النظام، وده بيصعّب التعديل والحذف. تسمية واضحة مثل <code>PK_table</code>، <code>FK_child_parent</code>، <code>CK_table_rule</code>، <code>UQ_table_col</code>، <code>DF_table_col</code>.</p>"),
        c("tip", "ALTER TABLE + Constraints", "تقدر تضيف/تشيل constraint بـ ALTER TABLE، لكن البيانات الحالية لازم تتوافق. لو في صفوف مخالفة، إضافة القيد بيفشل.")
      ],
      [
        q("Primary Key لازم…", ["فريد + NOT NULL", "يبقى NULL", "متكرر", "FLOAT دايمًا"], 0, "Entity integrity."),
        q("Foreign Key بتضمن…", ["Referential integrity", "سرعة الخطوط", "Unicode", "الصلاحيات"], 0, "القيمة لازم تطابق جدول آخر أو NULL."),
        q("CHECK بيستخدم لـ…", ["شرط على القيم المسموحة", "طباعة", "تشفير", "إنشاء trigger"], 0, "Domain integrity."),
        q("DEFAULT بيعمل…", ["قيمة تُستخدم لو العمود ما اتبعتش", "إلزام القيمة", "منع NULL", "منع UPDATE"], 0, "Default value."),
        q("ON DELETE CASCADE بيعني…", ["حذف الصفوف المرتبطة في الجدول الابن", "حذف PK", "منع أي حذف", "تشفير"], 0, "Cascade action."),
        q("ON DELETE SET NULL…", ["يحط FK في الأبناء NULL لو الأب اتحذف", "يحذف الأبناء", "يمنع الـ NULL", "يغير schema"], 0, "العمود لازم nullable."),
        q("تسمية constraints واضحة بتفيد…", ["ALTER/DROP والتشخيص والـ migrations", "لون الواجهة", "سرعة الخطوط", "حجم الشاشة"], 0, "بدون أسماء random.")
      ]),
    L("u4x5", "ALTER TABLE متقدم + sp_rename + Schema + Temp Tables + SELECT INTO", "🔧", 8,
      "تغيير البنية بعد الإنشاء + جداول مؤقتة + نسخ بنية/بيانات.",
      [
        p("<p><b>ALTER TABLE</b> بيعدل بنية جدول موجود: <code>ADD col</code>، <code>DROP COLUMN</code>، <code>ALTER COLUMN type NULL/NOT NULL</code>، <code>ADD/DROP CONSTRAINT</code>. البيانات الحالية لازم تتوافق. تغيير نوع عمود ممكن يفشل لو في قيم مش متوافقة أو constraints.</p>"),
        codeSQL("ALTER TABLE أمثلة", `ALTER TABLE products ADD description NVARCHAR(200) NULL;
ALTER TABLE products ALTER COLUMN name NVARCHAR(150) NOT NULL;
ALTER TABLE products ADD CONSTRAINT CK_products_price_positive CHECK (price >= 0);
ALTER TABLE products DROP CONSTRAINT CK_products_price_positive;
ALTER TABLE products DROP COLUMN description;

-- إعادة تسمية
EXEC sp_rename 'products.name', 'product_name', 'COLUMN';
EXEC sp_rename 'products', 'items';`),
        p("<p><b>Schemas</b> بتنظم الكائنات: <code>schema.table</code>. مثال <code>sales.orders</code>. Default schema في SQL Server غالبًا <code>dbo</code>. <code>CREATE SCHEMA sales;</code> ثم <code>CREATE TABLE sales.orders (...)</code>. Permissions ممكن تتحكم على schema level.</p>"),
        p("<p><b>Temporary Tables</b>: <code>#temp</code> local temp table، <code>##temp</code> global temp table. <b>Table Variables</b> <code>DECLARE @t TABLE (...)</code>. <b>CTE</b> temp result scope للاستعلام. <b>SELECT INTO</b> بينشئ جدول جديد وينسخ نتيجة query؛ عادة بينسخ البيانات والبنية الأساسية مش كل constraints/indexes. <b>CREATE TABLE + INSERT</b> بيديك تحكم أكتر.</p>"),
        c("warn", "Production migrations", "تغييرات schema على جداول كبيرة ممكن تسبب locks. اختبر على نسخة، خذ backup، واكتب migration قابلة للتراجع حيث أمكن.")
      ],
      [
        q("ALTER TABLE ADD بيعمل…", ["يضيف عمود/constraint", "ينشئ جدول جديد", "يمسح الجدول", "يطبع"], 0, "يغيّر بنية جدول موجود."),
        q("ALTER COLUMN بيستخدم لـ…", ["تغيير نوع/NULLability لعمود مع مراعاة البيانات", "إضافة row", "حذف table", "منح صلاحية"], 0, "يجب تتوافق القيم الحالية."),
        q("sp_rename بيُستخدم لـ…", ["إعادة تسمية كائن/عمود في SQL Server", "نسخ backup", "تشغيل query", "حذف identity"], 0, "EXEC sp_rename."),
        q("Schema بيعمل…", ["namespace/group للكائنات ويمكن تحكم صلاحيات", "بيانات جديدة", "query output", "PHP"], 0, "schema.table."),
        q("#temp table…", ["temporary table local للجلسة", "جدول permanent", "view", "trigger"], 0, "## global temp متاحة بشروط."),
        q("Table Variable في SQL Server…", ["DECLARE @t TABLE (...)", "CREATE TABLE #t", "SELECT INTO #t", "VARCHAR(MAX)"], 0, "Scope وtransactions ليها فروقات عن temp tables."),
        q("SELECT INTO بينشئ…", ["جدول جديد من نتيجة query", "View فقط", "trigger", "schema permission"], 0, "لكن constraints/indexes مش كلها بتتنسخ.")
      ])
  ]);

  /* ----------------------------- u5 ----------------------------- */
  addSQL("u5", [
    L("u5x1", "CASE + IIF + COALESCE + NULLIF + ISNULL + Conditional Logic", "🔀", 8,
      "اختيار قيم وتحويل NULL بأسلوب نظيف في SQL Server.",
      [
        p("<p><b>CASE</b> بيسمح conditional expression. Simple CASE بيقارن قيمة، Searched CASE بيقيّم شروط boolean:</p>"),
        codeSQL("CASE أمثلة", `SELECT name,
       price,
       CASE
           WHEN price >= 1000 THEN N'Premium'
           WHEN price >= 100  THEN N'Mid'
           ELSE N'Budget'
       END AS price_band,
       CASE stock
           WHEN 0 THEN N'Out of stock'
           ELSE N'Available'
       END AS stock_status
FROM products;`),
        p("<p><code>IIF(condition, true_value, false_value)</code> اختصار بسيط لـ CASE ثنائي. <code>COALESCE(a, b, c, ...)</code> بترجع أول قيمة غير NULL. <code>ISNULL(a, b)</code> في SQL Server بترجع b لو a NULL وبس parameter اثنين. <code>NULLIF(a, b)</code> بترجع NULL لو a = b وإلا a.</p>"),
        tb(
          ["الدالة", "بتعمل", "مثال"],
          [
            ["COALESCE(description, name, N'—')", "أول non-null", "وصف بديل"],
            ["ISNULL(description, N'—')", "fallback لو NULL", "SQL Server-specific"],
            ["NULLIF(phone, '')", "NULL لو القيمتين يساويا", "تحويل empty string لـ NULL"],
            ["IIF(stock > 0, N'Yes', N'No')", "if/else", "قيمة شرطية"]
          ]
        ),
        p("<p>متاكدش من NULL بـ <code>= NULL</code>! استخدم <code>IS NULL</code> / <code>IS NOT NULL</code>. للمقارنة مع NULL، النتيجة UNKNOWN مش TRUE/FALSE.</p>"),
        c("tip", "اختيار نوع البيانات", "COALESCE بتحدد نوع النتيجة بقواعد type precedence بين القيم؛ ISNULL في SQL Server غالبًا بياخد نوع أول قيمة. خلي القيم نوع واحد واضح.")
      ],
      [
        q("CASE WHEN … THEN … ELSE … END بيعمل…", ["Conditional expression", "Loop", "JOIN", "Transaction"], 0, "CASE conditional."),
        q("Simple CASE بيقارن…", ["قيمة واحدة بخيارات", "شروط WHERE معقدة دايمًا", "جداول", "strings فقط"], 0, "CASE input WHEN value."),
        q("Searched CASE بيقيّم…", ["شروط boolean منفصلة", "قيمة واحدة بس", "NULL كـ true", "schema"], 0, "CASE WHEN condition."),
        q("COALESCE(a,b,c) بترجع…", ["أول قيمة non-null", "آخر قيمة", "NULL دايمًا", "مجموع"], 0, "Fallbacks."),
        q("ISNULL(a,b) في SQL Server…", ["a لو مش NULL وإلا b", "a لو NULL بس وإلا error", "يختبر empty string", "يجمع"], 0, "Two-argument null replacement."),
        q("NULLIF(a,b) بترجع…", ["NULL لو a=b وإلا a", "a لو a=b", "b لو a=b", "0"], 0, "مثال NULLIF(x, 0) لمنع division by zero."),
        q("IIF(cond,a,b) معناها…", ["a لو cond true وإلا b", "a+b", "JOIN", "ORDER"], 0, "Conditional shorthand.")
      ]),
    L("u5x2", "Window Functions: ROW_NUMBER + RANK + DENSE_RANK + NTILE + LAG + LEAD", "🪟", 9,
      "تحليل صفوف من غير GROUP BY: ترقيم، ترتيب، تقسيم، ومقارنة الصفوف.",
      [
        p("<p><b>Window Functions</b> بتحسب فوق set من الصفوف مرتبطة بالصف الحالي من غير ما تجمّع الصفوف. الشكل العام:</p>"),
        codeSQL("الشكل العام", `function_name(...) OVER (
    PARTITION BY grouping_column
    ORDER BY sort_column
    /* frame optional */
);`),
        p("<p><code>PARTITION BY</code> بيقسّم النافذة لمجموعات. <code>ORDER BY</code> بيرتّب داخل المجموعة. <code>ROW_NUMBER()</code> رقم فريد 1,2,3. <code>RANK()</code> نفس rank للتعادل ويسيب فجوة. <code>DENSE_RANK()</code> نفس rank للتعادل من غير فجوة. <code>NTILE(n)</code> بيقسم لـ n buckets. <code>LAG(col)</code> قيمة صف سابق. <code>LEAD(col)</code> قيمة صف تالي. LAG/LEAD بيقبلوا offset وdefault.</p>"),
        codeSQL("مثال على المنتجات", `SELECT name,
       category_id,
       price,
       ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY price DESC) AS rn,
       RANK()       OVER (PARTITION BY category_id ORDER BY price DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY category_id ORDER BY price DESC) AS dense_rnk,
       NTILE(4)     OVER (ORDER BY price DESC) AS quartile,
       LAG(price)   OVER (PARTITION BY category_id ORDER BY price) AS prev_price,
       LEAD(price)  OVER (PARTITION BY category_id ORDER BY price) AS next_price
FROM products;`),
        p("<p>عشان تفلتر على window result لازم <b>CTE</b> أو derived table، لأن WHERE بيتقيّم قبل SELECT/window. مثال: <code>WITH x AS (...) SELECT * FROM x WHERE rn = 1;</code> — أشهر pattern لأعلى N per group.</p>"),
        c("tip", "Top N per group", "ROW_NUMBER + PARTITION BY + ORDER BY + outer WHERE rn <= N هو الحل العام. لو تعادل مهم، RANK / DENSE_RANK.")
      ],
      [
        q("Window Functions بتختلف عن GROUP BY إن…", ["بترجع صفوف من غير ما تجمعها لصف واحد", "بتحذف الصفوف", "بتمنع ORDER BY", "بتعدل الجدول"], 0, "كل صف يظل وتُضاف قيمة نافذة."),
        q("PARTITION BY بيعمل…", ["يقسم النافذة لمجموعات مستقلة", "يفلتر WHERE", "يمسح التكرار", "ينشئ جدول"], 0, "Grouping داخل window."),
        q("ROW_NUMBER() OVER (ORDER BY price DESC) بيعطي…", ["1,2,3 فريدين بترتيب السعر", "RANK مع ties", "مجموع", "NULL"], 0, "Unique sequential numbering."),
        q("RANK vs DENSE_RANK الفرق؟", ["RANK يسيب فجوة بعد tie، DENSE_RANK لا", "مفيش فرق", "DENSE_RANK يمنع ORDER", "RANK يحذف tie"], 0, "مثال 1,2,2,4 vs 1,2,2,3."),
        q("NTILE(4) بيعمل…", ["يقسم الصفوف لـ4 buckets تقريبًا", "يختار 4 صفوف", "يعمل 4 partitions على عمود", "يرجع 4 columns"], 0, "Quartiles."),
        q("LAG(col) بيرجع…", ["قيمة الصف السابق في النافذة", "الصف التالي", "متوسط", "أول قيمة"], 0, "LEAD للتالي."),
        q("Top N per group بيعمله غالبًا…", ["CTE فيها ROW_NUMBER + WHERE rn <= N برا", "WHERE rn <= N بداخل SELECT نفس المستوى", "HAVING rn", "ORDER BY rn فقط"], 0, "Window filters after evaluation.")
      ]),
    L("u5x3", "Window Frames + Running Totals + Moving Average + FIRST/LAST_VALUE", "📈", 9,
      "الحسابات الجارية والمتحركة بدقة: ROWS / RANGE / FIRST_VALUE / LAST_VALUE.",
      [
        p("<p>عدا PARTITION وORDER، الـ <b>frame</b> بيحدد أي صفوف داخل الـ partition داخل الحساب للصف الحالي. مثال:</p>"),
        codeSQL("Window Frames", `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
ROWS BETWEEN 3 PRECEDING AND CURRENT ROW
ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING
RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`),
        p("<p><b>ROWS</b> بيعد صفوف فعلية. <b>RANGE</b> بيعتمد على قيم ORDER BY والـ peers. الافتراضي كتير مرات <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code> لو ORDER BY موجود. للـ running totals وmoving averages وضّح <code>ROWS</code>.</p>"),
        codeSQL("Running total + moving average + first/last", `SELECT id,
       customer_id,
       order_date,
       total,
       SUM(total) OVER (
           PARTITION BY customer_id
           ORDER BY order_date, id
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_total,
       AVG(total) OVER (
           PARTITION BY customer_id
           ORDER BY order_date, id
           ROWS BETWEEN 3 PRECEDING AND CURRENT ROW
       ) AS moving_avg_3,
       FIRST_VALUE(total) OVER (
           PARTITION BY customer_id
           ORDER BY order_date, id
       ) AS first_total,
       LAST_VALUE(total) OVER (
           PARTITION BY customer_id
           ORDER BY order_date, id
           ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING
       ) AS last_total
FROM orders;`),
        c("warn", "LAST_VALUE gotcha", "LAST_VALUE من غير frame غالبًا يرجع current row لأن frame الافتراضي يوقف عند CURRENT ROW. حدد <code>ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING</code> أو UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING."),
        p("<p><code>FIRST_VALUE(col)</code> أول قيمة في الـ frame. <code>LAST_VALUE(col)</code> آخر قيمة في الـ frame. <code>SUM/AVG/COUNT/MIN/MAX</code> بتشتغل window aggregates. لو عايز آخر قيمة للـ partition كلها، frame يوسّع للنهاية.</p>")
      ],
      [
        q("Running Total بيحتاج frame غالبًا…", ["ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW", "ROWS BETWEEN CURRENT ROW AND CURRENT ROW", "PARTITION BY total", "WHERE running_total"], 0, "كل الصفوف لحد الحالي."),
        q("Moving Average 3 بتحتاج…", ["ROWS BETWEEN 3 PRECEDING AND CURRENT ROW أو تعريف مناسب", "UNBOUNDED FOLLOWING فقط", "DROP", "TRUNCATE"], 0, "آخر 3 صفوف حسب الترتيب."),
        q("ROWS vs RANGE الفرق؟", ["ROWS عدد صفوف، RANGE يعتمد على قيم ORDER BY/peers", "مفيش فرق", "RANGE يعد الأعمدة", "ROWS للنصوص"], 0, "دقة frame."),
        q("FIRST_VALUE بترجع…", ["أول قيمة في الـ frame", "القيمة الصغرى", "القيمة الأولى في الجدول دايمًا", "NULL"], 0, "حسب frame وORDER BY."),
        q("LAST_VALUE gotcha الشهير…", ["frame الافتراضي ممكن يوقف عند CURRENT ROW", "LAST_VALUE مش دالة window", "لازم PARTITION دايمًا", "مش موجودة"], 0, "وسّع frame."),
        q("Peers في RANGE يعني…", ["صفوف ليها نفس قيمة ORDER BY", "صفوف متجاورة بالعدد", "Foreign keys", "NULLs فقط"], 0, "نفس ranking value."),
        q("ORDER BY داخل OVER بيأثر على…", ["ترتيب النافذة وتحديد frame", "ترتيب النتيجة النهائية للاستعلام بالضرورة", "الـ Collation بس", "JOIN"], 0, "ORDER BY برا OVER مطلوب لترتيب النتيجة.")
      ]),
    L("u5x4", "CTE + Recursive CTE + PIVOT + UNPIVOT + Pagination + Conditional Aggregation", "🔄", 9,
      "CTE عادية وrecursive، تحويل صفوف↔أعمدة، وأنماط مشاركة متقدمة.",
      [
        p("<p><b>CTE</b> (Common Table Expression) بيعرّف result set مؤقت قبل query بـ <code>WITH name AS (SELECT …)</code>. ممكن أكتر من CTE واحدة. بيخلي القراءة أسهل وبيستخدم مع window functions وrecursive.</p>"),
        p("<p><b>Recursive CTE</b> بتتكون من anchor member + recursive member + UNION ALL. مثال hierarchy employee→manager، tree، bill-of-materials، calendar generation. <code>OPTION (MAXRECURSION n)</code> في SQL Server بيحدد عدد recursion؛ 0 = unlimited لكن خطر loops. لازم base case وشرط إيقاف وUNION ALL.</p>"),
        codeSQL("Recursive CTE — المدير والموظفين", `WITH OrgTree AS (
    -- Anchor
    SELECT id, name, manager_id, 0 AS level
    FROM employees
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive
    SELECT e.id, e.name, e.manager_id, t.level + 1
    FROM employees AS e
    INNER JOIN OrgTree AS t ON e.manager_id = t.id
)
SELECT id, name, manager_id, level
FROM OrgTree
ORDER BY level, name
OPTION (MAXRECURSION 100);`),
        p("<p><b>PIVOT</b> بيحوّل rows لـ columns. <b>UNPIVOT</b> عكسها. بديل portable: <b>conditional aggregation</b> بـ CASE + GROUP BY، وغالبًا أسهل. Dynamic pivot محتاج بناء SQL string و<code>sp_executesql</code> مع مراعاة SQL injection.</p>"),
        codeSQL("Conditional aggregation بدل PIVOT", `SELECT customer_id,
       SUM(CASE WHEN YEAR(order_date) = 2024 THEN total ELSE 0 END) AS y2024,
       SUM(CASE WHEN YEAR(order_date) = 2025 THEN total ELSE 0 END) AS y2025
FROM orders
GROUP BY customer_id;`),
        p("<p><b>Pagination</b>: <code>ORDER BY … OFFSET n ROWS FETCH NEXT m ROWS ONLY</code>. ORDER BY إجباري. مفيش cursor-based pagination؟ keyset pagination (<code>WHERE id > @lastId ORDER BY id FETCH…</code>) أسرع من OFFSET كبير حسب الحالة.</p>")
      ],
      [
        q("CTE بيعني…", ["WITH name AS (query) ثم query بيستخدمه", "DROP table", "Stored procedure", "Transaction"], 0, "Temporary result scope."),
        q("Recursive CTE لازم…", ["Anchor + recursive member + UNION ALL + stop condition", "FLOAT", "TRUNCATE", "DCL"], 0, "Base case يمنع loops."),
        q("Anchor member بيعني…", ["البداية غير المكررة", "الحذف", "الـ trigger", "الصلاحية"], 0, "Non-recursive base query."),
        q("MAXRECURSION في SQL Server…", ["حد عدد recursion", "عدد الجداول", "حجم الصف", "الصلاحيات"], 0, "Default 100 غالبًا."),
        q("PIVOT بيحوّل…", ["rows لـ columns", "columns لـ rows فقط", "جدول لـ view", "SQL لـ PHP"], 0, "UNPIVOT عكس."),
        q("UNPIVOT بيحوّل…", ["columns لـ rows", "rows لـ columns", "NULL لـ 0", "CSV لـ JSON"], 0, "Normalization-style reshape."),
        q("Conditional aggregation بديل PIVOT الشائع…", ["SUM(CASE WHEN … THEN … END) + GROUP BY", "DROP COLUMN", "MERGE", "TRIGGER"], 0, "Portable وسهل.")
      ])
  ]);

  /* ----------------------------- u6 ----------------------------- */
  addSQL("u6", [
    L("u6x1", "Self Join + Recursive Relationships + Manager/Employee + Hierarchy", "👥", 8,
      "ربط جدول بنفسه للعلاقات المتكررة والهرميات.",
      [
        p("<p><b>Self Join</b> بيربط جدول بنفسه باستخدام aliases. الحالة الكلاسيكية: employees.employee + employees.manager، أو employee + supervisor، أو customers + referrer، أو categories.parent_category.</p>"),
        codeSQL("Manager / Employee", `SELECT e.id AS employee_id,
       e.name AS employee_name,
       e.manager_id,
       m.name AS manager_name
FROM employees AS e
LEFT JOIN employees AS m ON m.id = e.manager_id
ORDER BY e.name;`),
        p("<p>لو عايز موظفين ليهم مدير فقط استخدم INNER JOIN. لو عايز الكل + manager_name NULL للجذر استخدم LEFT JOIN. الـ hierarchy متعدد المستويات مش self join واحد؛ محتاج recursive CTE أو أداة hierarchy. SQL Server ليه <b>hierarchyid</b> type كمان.</p>"),
        p("<p>في ERD العلاقة recursive 1:N: موظف ليه manager واحد، وmanager ليه موظفين كتير. الـ FK <code>manager_id</code> بيشاور لنفس PK الجدول.</p>"),
        c("tip", "Aliases إجبارية", "من غير alias مش هتعرف تحدد employee columns وmanager columns. اسمّيهم e/m أو emp/mgr."),
        c("info", "Faculty case", "Faculty System والجداول اللي عندها supervisor/manager recursive relationships محتاجة self-referencing FK.")
      ],
      [
        q("Self Join يعني…", ["ربط جدول بنفسه بـ aliases", "ربط جدولين بأسماء مختلفة بس", "CROSS JOIN", "Subquery"], 0, "نفس الجدول دورين."),
        q("Manager/Employee classic يستخدم…", ["employees e + employees m ON e.manager_id=m.id", "orders + products", "customers + categories", "orders + order_details"], 0, "Recursive relationship."),
        q("LEFT JOIN employees m… لو manager_id NULL…", ["manager_name NULL والموظف ظاهر", "الموظف يختفي", "خطأ", "manager_id=0"], 0, "LEFT preserves left rows."),
        q("INNER JOIN employees m… بيخلي…", ["موظفين من غير manager match يختفوا", "الكل ظاهر", "manager NULL", "CROSS"], 0, "Only matches."),
        q("Recursive relationship في ERD…", ["كيان بيشاور لنفسه", "جدولين بنفس الاسم", "FK لجدول مش موجود", "M:N إجباري"], 0, "Self-referencing FK."),
        q("Hierarchy متعدد المستويات…", ["محتاج recursive CTE / hierarchyid / recursive queries", "self join واحد يكفي دايمًا", "TRUNCATE", "CASE"], 0, "Depth arbitrary."),
        q("Alias بيفيد…", ["تمييز نفس الجدول دورين + أسماء واضحة", "حذف columns", "منع ORDER", "تشفير"], 0, "e/m.")
      ]),
    L("u6x2", "CROSS JOIN + CROSS APPLY + OUTER APPLY + STRING_SPLIT + Table-valued", "➕", 8,
      "التركيب الكارتيزي وربط كل صف بنتائج function ترجع جدول.",
      [
        p("<p><b>CROSS JOIN</b> بيرجع التركيب الكارتيزي: كل صف من A مع كل صف من B. لو A فيها m صفوف وB n، النتيجة m×n. مفيش ON. استخدامات: توليد combinations، calendar × products، sizes × colors. متخليش CROSS JOIN يظهر بالغلط.</p>"),
        p("<p><b>CROSS APPLY</b> بيستدعي table-valued expression لكل صف من left، وبيرجع بس الصفوف اللي function/subquery بترجع match؛ <b>OUTER APPLY</b> بيسيب left row بـ NULLs لو اليمين رجع فاضي. شبيه LEFT JOIN لكن اليمين يقدر يشوف columns من الشمال.</p>"),
        codeSQL("OUTER APPLY + STRING_SPLIT", `SELECT id, name, value AS tag
FROM products
OUTER APPLY STRING_SPLIT(COALESCE(description, ''), ',');`),
        p("<p><code>STRING_SPLIT(string, separator)</code> table-valued function بترجع rows. في SQL Server النسخ الحديثة فيها ordinal output اختياري. <b>Table-valued functions</b>: inline TVF بيرجع query، multi-statement TVF بيبني table. ممكن تظهر بعد FROM أو عبر APPLY. <b>CROSS APPLY</b> مع TVF يشتغل حتى لو parameter من left.</p>"),
        c("tip", "CROSS APPLY vs CROSS JOIN", "CROSS JOIN لا يعتمد على left values. CROSS APPLY/OUTER APPLY بتسمح اليمين يعتمد على left columns.")
      ],
      [
        q("CROSS JOIN بيرجع…", ["التركيب الكارتيزي m×n", "مطابقات فقط", "left rows + NULL", "schema"], 0, "كل صف مع كل صف."),
        q("لو A 3 صفوف وB 4، CROSS JOIN نتيجته…", ["12", "7", "3", "4"], 0, "3×4."),
        q("CROSS APPLY بيعني…", ["apply right table expression per left row + keep matching results", "Cartesian product دايمًا", "DELETE", "DCL"], 0, "Correlated table source."),
        q("OUTER APPLY الفرق عن CROSS APPLY؟", ["يسيب left rows حتى لو right فاضي", "يحذف left", "يمنع NULL", "يضم كل الجداول"], 0, "Outer apply."),
        q("STRING_SPLIT بترجع…", ["table rows للقيم المنفصلة", "string واحدة", "NULL", "XML"], 0, "Table-valued."),
        q("Inline Table-valued Function…", ["بترجع query result بـ RETURN (SELECT …)", "بترجع scalar", "PHP function", "Trigger"], 0, "ITVF."),
        q("OUTER APPLY زي…", ["LEFT JOIN لكن اليمين correlated + table-returning", "INNER JOIN بس", "CROSS JOIN", "FULL JOIN فقط"], 0, "Shape analogy.")
      ]),
    L("u6x3", "Anti-Joins + Semi-Joins + NOT IN vs NOT EXISTS + LEFT JOIN + NULL Pitfalls", "🚫", 8,
      "أنماط 'الموجود' و'الغير موجود' والمشاكل اللي NULL بيسببها.",
      [
        p("<p><b>Semi-join</b> بيسأل: هل في match في الجدول التاني؟ من غير ما يكرر left row. في SQL غالبًا <code>EXISTS</code> أو <code>IN</code>. <b>Anti-join</b> بيسأل: هل مفيش match؟ <code>NOT EXISTS</code> أو <code>NOT IN</code> أو <code>LEFT JOIN … WHERE right.key IS NULL</code>.</p>"),
        codeSQL("Anti-join صحيح", `SELECT c.id, c.name
FROM customers AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM orders AS o
    WHERE o.customer_id = c.id
);`),
        p("<p><b>NOT IN gotcha:</b> لو subquery بترجع NULL، الشرط ممكن يبقى UNKNOWN لكل الصفوف والنتيجة فاضية. مثال <code>WHERE id NOT IN (1, NULL)</code> مش بيرجع id=2. الحل: <code>NOT EXISTS</code> أو <code>NOT IN (SELECT col … WHERE col IS NOT NULL)</code>.</p>"),
        p("<p><code>LEFT JOIN + IS NULL</code> بيشتغل للـ anti-join، لكن لو right table فيها NULL values في key، الشرط key IS NULL ممكن يطابق unmatched وright-with-null. keys غالبًا NOT NULL. اختار NOT EXISTS للوضوح والأمان.</p>"),
        p("<p>لو عايز 'customers with at least one order' استخدم EXISTS بدل DISTINCT + JOIN لو مش محتاج columns من orders. EXISTS مش بيكرر left rows ومش بيتأثر بتكرار right.</p>"),
        c("warn", "Duplicate rows", "JOIN + DISTINCT ممكن يحل تكرار، لكن EXISTS أوضح لو السؤال semi-join.")
      ],
      [
        q("Semi-join بيرجع…", ["left rows لو في match، من غير تكرار", "كل combinations", "left + nulls", "right rows"], 0, "EXISTS."),
        q("Anti-join بيرجع…", ["left rows من غير match", "matching rows", "CROSS", "DCL"], 0, "NOT EXISTS."),
        q("NOT IN + NULL problem…", ["subquery returns NULL can make NOT IN not return expected rows", "بيمسح NULL", "بيحول NULL لـ0", "بيعطل WHERE"], 0, "UNKNOWN logic."),
        q("NOT EXISTS أكثر أمانًا لأن…", ["correlated check بيشوف match ولا لا من غير NULL IN list issue", "بيحذف", "بيمنع ORDER", "بيشغل PHP"], 0, "No NOT IN null pitfall."),
        q("LEFT JOIN + right.key IS NULL…", ["anti-join pattern", "semi-join", "CROSS JOIN", "SELECT INTO"], 0, "With key NOT NULL caveat."),
        q("EXISTS بيختلف عن IN في…", ["EXISTS بيختبر وجود row، IN بيقارن قيمة", "EXISTS بيرجع الصف", "IN بيمنع NULL دايمًا", "EXISTS لـ DDL"], 0, "Semantics."),
        q("SELECT 1 في EXISTS…", ["قيمة placeholder؛ المهم وجود row", "بيرجع 1 للمستخدم", "بيجمع", "ORDER BY 1"], 0, "Existence test.")
      ]),
    L("u6x4", "Join Performance + ON vs WHERE + Duplicates + Types + SARGable", "⚡", 8,
      "أخطاء JOIN الشائعة اللي بتكسر النتيجة أو الأداء.",
      [
        p("<p>صحة النتيجة أهم من الأداء. أخطاء شائعة: JOIN على keys غير matching types/collation، JOIN على key مكرر، نسيان ON، filter على right table داخل WHERE بيحوّل LEFT JOIN لـ INNER، ORDER BY بلا index، functions على columns بتمنع index usage (non-SARGable).</p>"),
        p("<p><b>ON vs WHERE:</b> في INNER JOIN كتير filters ممكن تنقل ON/WHERE بنفس النتيجة، لكن مش في OUTER JOIN. في LEFT JOIN، شرط على right table في WHERE بيمنع right-only nulls ويحوّل لـ inner matching. شرط على left في WHERE بيفلتر left. شرط الربط في ON. شرط الفلترة بعد الـ join في WHERE.</p>"),
        codeSQL("LEFT JOIN filter placement", `-- كل العملاء + orders shipped بس (LEFT عمليًا مش كامل)
SELECT c.*, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = N'Shipped';   -- right filter in WHERE

-- كل العملاء، وorders shipped فقط جنبهم
SELECT c.*, o.id
FROM customers c
LEFT JOIN orders o
       ON o.customer_id = c.id
      AND o.status = N'Shipped';  -- right filter in ON`),
        p("<p><b>Duplicates:</b> لو key في الجانب المرتبط مكرر، rows بتتكرر. Semi-joins EXISTS، aggregation قبل join، أو SELECT DISTINCT حسب الحاجة. <b>Types:</b> key matching أفضل نفس type/size/collation. Implicit conversions بتكلف وممكن تغير النتيجة.</p>"),
        p("<p><b>SARGable</b> predicates بتسمح index seek، مثل <code>order_date >= @from</code>. non-SARGable زي <code>YEAR(order_date)=2025</code> أو <code>name LIKE '%x%'</code> ممكن يحتاج scan. اختبر execution plan مش تفترض. Indexes تعتمد keys + includes + selectivity + workload.</p>")
      ],
      [
        q("WHERE right.col=x مع LEFT JOIN…", ["بيفلتر right rows وبيحوله لـ inner-like", "بيسيب كل left", "بيعمل FULL", "بيمنع error"], 0, "Right filter placement."),
        q("AND right.col=x داخل ON مع LEFT JOIN…", ["بيفلتر matching right rows قبل outer preserve", "بيفلتر left بعد النهاية", "بيحذف left", "بيمنع ORDER"], 0, "ON vs WHERE."),
        q("Duplicate matching keys بتعمل…", ["row multiplication", "merge rows", "ignore duplicates", "rollback"], 0, "m×n per key."),
        q("ON vs WHERE في INNER JOIN…", ["كتير filters equivalent لكن placement بيختلف في OUTER", "دايمًا فرق حاد", "WHERE ممنوع", "ON للـ ORDER"], 0, "Context."),
        q("SARGable predicate مثال…", ["order_date >= @d", "YEAR(order_date)=2025", "name LIKE '%x%'", "CAST(name AS INT)=1"], 0, "Index-friendly form."),
        q("non-SARGable مثال…", ["YEAR(order_date)=2025", "order_date >= @d", "id = @id", "name = @n"], 0, "Function on column."),
        q("Implicit conversions بتعمل…", ["تكلفة أداء واحتمال نتيجة مختلفة + scans", "سرعة", "NULL removal", "COMMIT"], 0, "Match types.")
      ])
  ]);

  /* ----------------------------- u7 ----------------------------- */
  addSQL("u7", [
    L("u7x1", "Scalar + Aggregate + Table-valued Functions + Schema Binding + Deterministic", "🧮", 8,
      "أنواع الدوال في SQL Server وشروط بنائها.",
      [
        p("<p><b>Scalar Function</b> بترجع قيمة واحدة. <b>Aggregate Function</b> بتحسب فوق group (COUNT/SUM/AVG/MIN/MAX + aggregates أخرى)، وممكن custom aggregate CLR لكن مش شائعة. <b>Table-valued Function</b> بترجع table. <b>Window Functions</b> بتشتغل فوق window من غير collapse.</p>"),
        p("<p><b>Inline Table-valued Function:</b> <code>CREATE FUNCTION dbo.f(@x INT) RETURNS TABLE AS RETURN (SELECT …);</code>. <b>Multi-statement Table-valued Function:</b> <code>RETURNS @t TABLE (...) BEGIN … RETURN; END</code>. <b>Scalar UDF:</b> <code>RETURNS type AS BEGIN … RETURN @v; END</code>. في SQL Server scalar UDFs ممكن تؤثر على performance، والأداء بيعتمد version + scalar UDF inlining + plan. Schema-bound functions (<code>WITH SCHEMABINDING</code>) بتمنع تغييرات schema المعتمد عليها ومطلوبة في حالات indexed views / deterministic checks.</p>"),
        p("<p><b>Deterministic</b> function بترجع نفس النتيجة لنفس inputs وسياق محدد. مثل UPPER deterministic؛ GETDATE/RAND مش. للفحص على function object موجود استخدم <code>OBJECTPROPERTYEX(OBJECT_ID(N'schema.function'), 'IsDeterministic')</code>. Built-ins شوف توثيق SQL Server؛ OBJECT_ID لوحده مش دايمًا بيلاقي built-ins. User-defined scalar functions مش deterministic من غير الشروط. الـ inlining بيعتمد الشروط.</p>"),
        p("<p>متخترش Scalar UDF لو simple expression ينفع inline. استخدم iTVF لمنطق returning rows. اختبر performance بالـ execution plan.</p>"),
        c("warn", "Side effects", "Functions المفترض تكون read-only. Side effects (INSERT/UPDATE/DELETE/LOG) داخل functions بتخلي السلوك صعب التنبؤ وكتير DBMS تمنعها.")
      ],
      [
        q("Scalar Function بترجع…", ["قيمة واحدة", "table", "void", "trigger"], 0, "Scalar."),
        q("Table-valued Function بترجع…", ["result set/table", "scalar", "PHP array فقط", "XML output"], 0, "Rows."),
        q("Aggregate Function بتحسب…", ["فوق مجموعة صفوف", "صف واحد بس", "DDL", "permissions"], 0, "COUNT/SUM/AVG/MIN/MAX."),
        q("Inline TVF بترجع…", ["RETURN (SELECT …)", "scalar", "void", "trigger"], 0, "Single query TVF."),
        q("Multi-statement TVF…", ["بتبني table variable وترجعها", "بترجع scalar", "بتمسح", "Stored procedure بالضرورة"], 0, "RETURNS @table TABLE."),
        q("WITH SCHEMABINDING بيعمل…", ["يربط function بالـ schema ويمنع تغيير المعتمد ويمكّن شروط معينة", "يحذف schema", "يعطل params", "PHP"], 0, "Schema protection + indexed views/deterministic."),
        q("Deterministic معناها…", ["نفس المدخلات ترجع نفس الناتج في الشروط المناسبة", "بطئة دايمًا", "بترجع NULL", "بتطبع"], 0, "No random/time dependence.")
      ]),
    L("u7x2", "Stored Procedure متقدم: Params + OUTPUT + RETURN + TRY/CATCH + EXEC", "🧾", 9,
      "برمجة Stored Procedures كاملة مع المعاملات والأخطاء والأمان.",
      [
        p("<p><b>Stored Procedure</b> برنامج محفوظ على السيرفر بيتنفذ بـ EXEC/EXECUTE. مزايا: reuse، encapsulation، permissions، reduced round trips، precompiled plan caching (مش ضمان السرعة دايمًا). الدرس الأساسي عندك عنده intro؛ ده تفصيل.</p>"),
        codeSQL("Stored Procedure كاملة", `CREATE OR ALTER PROCEDURE sales.GetProductsByCategory
    @CategoryID INT,
    @MinPrice DECIMAL(10,2) = 0,      -- default
    @ProductCount INT OUTPUT           -- output param
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        SELECT id, name, price
        FROM products
        WHERE category_id = @CategoryID
          AND price >= @MinPrice
        ORDER BY price DESC;

        SET @ProductCount = @@ROWCOUNT;
        RETURN 0;                       -- status code
    END TRY
    BEGIN CATCH
        SET @ProductCount = 0;
        THROW;                          -- re-raise
        RETURN 1;                       -- not reached after THROW
    END CATCH
END;`),
        p("<p>التنفيذ:</p>"),
        codeSQL("EXEC + OUTPUT + RETURN", `DECLARE @n INT;
DECLARE @rc INT;

EXEC @rc = sales.GetProductsByCategory
    @CategoryID = 1,
    @MinPrice = 50,
    @ProductCount = @n OUTPUT;

SELECT @rc AS return_code, @n AS product_count;`),
        p("<p><b>OUTPUT params</b> بترجع قيم scalar بعد التنفيذ. <b>RETURN int</b> بيرجع status code (مش result set). <b>Result sets</b> بترجع SELECT. <b>TRY/CATCH</b> في SQL Server: <code>ERROR_NUMBER()</code>، <code>ERROR_MESSAGE()</code>، <code>ERROR_SEVERITY()</code>، <code>ERROR_STATE()</code>، <code>ERROR_LINE()</code>، <code>ERROR_PROCEDURE()</code>. <b>THROW;</b> re-throw. <b>RAISERROR</b> legacy/advanced؛ <code>THROW 50000, 'msg', 1;</code> بيرمي error. <code>XACT_ABORT</code> وTransactions rollback مهمة. <b>sp_executesql</b> dynamic SQL مع parameters بدل concatenation injection.</p>"),
        c("warn", "SQL Injection", "متعملش dynamic SQL بـ string concatenation. sp_executesql + @params. وPermissions: GRANT EXECUTE على procedure مش لازم GRANT SELECT على الجداول.")
      ],
      [
        q("Stored Procedure بيتنفذ بـ…", ["EXEC / EXECUTE", "SELECT FROM procedure دايمًا", "INSERT procedure", "CREATE VIEW"], 0, "Procedure invocation."),
        q("OUTPUT parameter بيستخدم لـ…", ["إرجاع قيمة scalar بعد execution", "إرجاع result set فقط", "حذف", "منح صلاحية"], 0, "Caller passes var OUTPUT."),
        q("RETURN في SP غالبًا…", ["integer status code", "table", "XML", "HTML"], 0, "Result sets بترجع SELECT."),
        q("Default parameter في SP…", ["قيمة تستخدم لو المستدعي ما بعتش البارامتر", "بتجبر القيمة", "PRIMARY KEY", "OUTPUT"], 0, "@p type = value."),
        q("TRY/CATCH في SQL Server بيتعامل مع…", ["errors + rethrow + logging + rollback patterns", "CSS", "HTML", "PHP only"], 0, "ERROR_MESSAGE etc."),
        q("THROW بيعمل…", ["بيرمي error؛ THROW; يعيد نفس error داخل CATCH", "بيحذف table", "commit", "print"], 0, "Re-raise."),
        q("sp_executesql بيستخدم لـ…", ["dynamic SQL مع parameters وsafety", "طباعة", "Backup", "PHP"], 0, "Avoid injection.")
      ]),
    L("u7x3", "Views + Updatable Views + Schema Binding + Indexed Views + Permissions", "👁️", 8,
      "طبقة استعلام قابلة لإعادة الاستخدام + حماية + أداء حديدية.",
      [
        p("<p><b>View</b> استعلام مخزن باسم، بيتستخدم زي جدول في SELECT. بيبسط queries، يشكّل interface، يخفي columns/sensitive data، يعيد استخدام joins/filters، ويقدر يطبّق permissions. View مش بيخزن نتيجة مع نفسه عادة؛ بيتنفذ query كل مرة.</p>"),
        codeSQL("CREATE VIEW", `CREATE OR ALTER VIEW sales.ActiveProducts
AS
SELECT id, name, price, stock, category_id
FROM products
WHERE is_active = 1;`),
        p("<p><b>Updatable views</b>: إذا view بسيطة على جدول واحد غالبًا updatable؛ views مع JOINs/aggregates/distinct كتير مش. INSTEAD OF trigger يقدر يخلي view updatable. <b>WITH CHECK OPTION</b> بيمنع inserts/updates اللي تخلي الصف يختفي من الـ view.</p>"),
        p("<p><b>WITH SCHEMABINDING</b> بيمنع تغيير/حذف الأشياء المعتمد عليها. <b>Indexed View</b> (materialized view) في SQL Server بتحتاج schema binding + deterministic + precise conditions + clustered unique index، وقواعد كتير. مناسبة pre-aggregation لكن maintenance cost على writes.</p>"),
        p("<p><b>Permissions:</b> GRANT SELECT ON view + deny base table، عشان المستخدم يشوف subset. View مش دايمًا security boundary لو owner chaining/schema authorization settings مش مظبوطة. Sensitive columns متتضافش للـ view.</p>"),
        c("info", "View vs CTE vs TVF", "CTE scope استعلام واحد؛ View reusable named query؛ TVF reusable query مع parameters.")
      ],
      [
        q("View هو…", ["استعلام مخزن باسم يستخدم كـ table source", "جدول منفصل دايمًا", "Trigger", "Procedure"], 0, "Virtual table."),
        q("View عادية بتخزن نتيجة؟", ["لا؛ query بيتنفذ، ما يكنش result materialized", "نعم دايمًا", "كـ JSON file", "كـ Excel"], 0, "Indexed views استثناء."),
        q("WITH CHECK OPTION بيعمل…", ["يمنع تعديلات تخلي row خارج conditions الـ view", "يشيل ORDER", "يمنع SELECT", "يعمل Backup"], 0, "Data modification check."),
        q("Updatable views…", ["بسيطة غالبًا؛ aggregates/joins كتير لا", "كل views", "views مع DISTINCT دايمًا", "views مع GROUP BY دايمًا"], 0, "Or INSTEAD OF."),
        q("Indexed View في SQL Server…", ["materialized + clustered index + schema binding + conditions", "view فيها ORDER BY", "temp view", "PHP"], 0, "Maintenance tradeoff."),
        q("Views + permissions…", ["ممكن تعرض subset + تخفي base access", "بتشيل authentication", "بتخص PHP", "بتمنع backups"], 0, "Security facade."),
        q("CTE vs View؟", ["CTE scope واحد؛ view reusable named query", "مفيش فرق", "CTE permanent", "View per query only"], 0, "Reuse.")
      ]),
    L("u7x4", "Triggers + INSERTED + DELETED + AFTER + INSTEAD OF + Audit + Recursion", "⚡", 8,
      "أتمتة على أحداث الجدول مع مخاطر واضحة وتصميم نظيف.",
      [
        p("<p><b>Trigger</b> كود بيتنفذ تلقائيًا على INSERT/UPDATE/DELETE. في SQL Server triggers بتشتغل <b>per statement</b> مش per row الافتراضي، وليها pseudo-tables <b>inserted</b> و<b>deleted</b>. UPDATE بيملأ inserted بالقيم الجديدة وdeleted بالقيم القديمة. INSERT inserted؛ DELETE deleted.</p>"),
        p("<p><b>AFTER</b> (DML trigger) بيتنفذ بعد العملية وconstraints؛ <b>INSTEAD OF</b> بيحل محل العملية. DDL triggers على CREATE/ALTER/DROP. <b>Recursion</b>: trigger recursion setting + nested triggers + guards. <code>SET NOCOUNT ON</code>. Rollback في trigger بيلغي العملية المسببة. Audit trigger بينسخ inserted/deleted لجدول audit مع user/time/action/keys.</p>"),
        codeSQL("Audit trigger مختصر", `CREATE OR ALTER TRIGGER tr_products_price_audit
ON products
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    IF UPDATE(price)
    BEGIN
        INSERT INTO product_price_audit (product_id, old_price, new_price, changed_by, changed_at)
        SELECT i.id, d.price, i.price, SYSTEM_USER, SYSDATETIME()
        FROM inserted AS i
        INNER JOIN deleted AS d ON d.id = i.id
        WHERE i.price <> d.price OR (i.price IS NULL AND d.price IS NOT NULL) OR (i.price IS NOT NULL AND d.price IS NULL);
    END
END;`),
        p("<p><b>متى trigger ومتى لا؟</b> للـ audit، enforcement تعب الـ CHECK constraints، cascades، sync derived data بحذر. متعملش business logic كله triggers. Hidden side effects بيصعب debugging. Concurrency + error handling لازم تختبر. Stored procedure / app logic / check constraints / FK أبسط لو تكفي.</p>"),
        c("warn", "Trigger pitfalls", "Recursive triggers، nested triggers، trigger chains، deadlocks، trigger failure rollback، inserted/deleted multi-row. دايمًا اختبر multi-row operations.")
      ],
      [
        q("SQL Server DML triggers بتشتغل…", ["per statement مش per row الافتراضي", "per row دايمًا", "per column", "على SELECT"], 0, "inserted/deleted sets."),
        q("inserted / deleted يعني…", ["pseudo-tables بالقيم الجديدة/القديمة", "ملفات", "schema", "PHP vars"], 0, "UPDATE both."),
        q("في UPDATE trigger، inserted بيحمل…", ["new values", "old values", "deleted table", "empty دايمًا"], 0, "deleted old."),
        q("AFTER trigger بيتنفذ…", ["بعد العملية وconstraints", "قبل", "بدلاً من", "بعد COMMIT فقط"], 0, "Rollback possible."),
        q("INSTEAD OF trigger بيعمل…", ["يحل محل العملية", "يشغل بعد", "يمنع trigger داخلي", "Stored procedure"], 0, "Can make views updatable."),
        q("Audit trigger لازم…", ["يتعامل مع multi-row + NULL + changed fields + identity", "يطبع فقط", "يمسح audit", "SELECT * بلا filter"], 0, "Quality."),
        q("Recursion في triggers…", ["ممكن يشغل triggers nested/recursive ويحتاج guards/settings", "مستحيل", "دايمًا 30", "PHP"], 0, "Careful.")
      ])
  ]);

  /* ----------------------------- u8 ----------------------------- */
  addSQL("u8", [
    L("u8x6", "Transactions في SQL Server + SAVE + XACT_ABORT + TRY/CATCH + Isolation", "🔒", 9,
      "المعاملات العملية في SQL Server ومستويات العزل والأخطاء.",
      [
        p("<p>الدرس النظري شرح ACID + locking. هنا التطبيق في SQL Server:</p>"),
        codeSQL("Transaction + TRY/CATCH", `SET XACT_ABORT ON;
SET NOCOUNT ON;

BEGIN TRY
    BEGIN TRANSACTION;

    UPDATE accounts SET balance = balance - 100 WHERE id = 1;
    IF @@ROWCOUNT <> 1 THROW 50001, 'Source account missing', 1;

    UPDATE accounts SET balance = balance + 100 WHERE id = 2;
    IF @@ROWCOUNT <> 1 THROW 50002, 'Target account missing', 1;

    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;`),
        p("<p><code>BEGIN TRAN</code> بيبدأ explicit transaction. <code>COMMIT</code> يحفظ. <code>ROLLBACK</code> يلغي. <code>SAVE TRANSACTION name</code> بيعمل savepoint، و<code>ROLLBACK TRANSACTION name</code> بيرجع لنقطة الحفظ من غير ما يلغي المعاملة كلها. <code>@@TRANCOUNT</code> عدد transactions النشطة. <code>XACT_ABORT ON</code> بيوقف ويلغي عند runtime errors كتير. <code>SET NOCOUNT ON</code> يقلل messages.</p>"),
        p("<p><b>Isolation Levels</b> بتحدد تأثير الـ concurrency على القراءة:</p>"),
        tb(
          ["Level", "يمنع", "ممكن يحصل", "ملاحظة"],
          [
            ["READ UNCOMMITTED", "قليل", "Dirty Reads + باقي المشاكل", "غير آمن غالبًا"],
            ["READ COMMITTED", "Dirty Reads", "Nonrepeatable + Phantom + Incorrect Summary", "افتراضي SQL Server غالبًا"],
            ["REPEATABLE READ", "Dirty + Nonrepeatable", "Phantom + بعض shared locks range issues", "Shared locks held للنهاية"],
            ["SERIALIZABLE", "Dirty + Nonrepeatable + Phantom", "ممكن blocking/deadlocks زيادة", "أقوى لكن cost"],
            ["SNAPSHOT", "Dirty + Nonrepeatable + Phantom", "Write conflicts / update conflicts", "row versioning؛ setup"],
            ["READ COMMITTED SNAPSHOT", "Dirty Reads", "Nonrepeatable + Phantom", "READ COMMITTED reads snapshot"]
          ]
        ),
        p("<p><code>SET TRANSACTION ISOLATION LEVEL …</code> أو table hints. Higher isolation بتزود correctness لكن بتزود blocking/deadlocks/versioning cost. Application transactions لازم تبقى قصيرة. Lock escalation + granularity + 2PL + timestamping اتشرحوا في الدرس النظري.</p>"),
        c("warn", "Transaction + TRY/CATCH", "لو error بعد BEGIN TRAN وXACT_ABORT أو CATCH rollback مش checks، ممكن transaction تفضل open. CHECK @@TRANCOUNT في CATCH. متعملش COMMIT في CATCH إلا لو تصميم صريح.")
      ],
      [
        q("COMMIT بيعمل…", ["حفظ كل تعديلات المعاملة", "إلغاؤها", "بدء transaction", "طباعة"], 0, "Persist changes."),
        q("ROLLBACK بيعمل…", ["إلغاء تعديلات المعاملة أو لنقطة savepoint", "COMMIT", "CREATE", "GRANT"], 0, "Undo."),
        q("SAVE TRANSACTION name…", ["Savepoint داخل transaction", "Commit partial permanently", "Backup database", "DROP"], 0, "Partial rollback."),
        q("@@TRANCOUNT بيرجع…", ["عدد transactions النشطة", "عدد rows", "عدد columns", "XP"], 0, "Check before rollback."),
        q("XACT_ABORT ON بيعمل…", ["يلغي transaction عند runtime errors كتير", "يختار isolation", "يمنع rollback", "PHP"], 0, "Safer failure."),
        q("SNAPSHOT isolation بيعتمد على…", ["row versioning", "FLOAT", "COLLATE", "TRUNCATE"], 0, "Readers don't block writers."),
        q("READ COMMITTED بيمنع…", ["Dirty Reads", "كل الـ Phantoms", "كل Nonrepeatables", "كل Lost Updates"], 0, "Only dirty reads."),
        q("SERIALIZABLE بيقدم…", ["أقوى isolation لكن بـ locking cost", "لا protection", "سرعة دايمًا", "NoSQL"], 0, "Tradeoff.")
      ]),
    L("u8x7", "Performance + Indexes + Execution Plans + SARGable + Query Tuning + Checklist", "🚀", 9,
      "آخر مراجعة عملية للسرعة والجودة قبل المشروع النهائي.",
      [
        p("<p><b>Indexes</b> هيكل مساعد للبحث والترتيب والـ joins. <b>Clustered index</b> بيحدد تخزين/ترتيب الجدول الأساسي (غالبًا PK). <b>Nonclustered index</b> بيخزن keys + row locators + included columns. <b>Composite index</b> key columns order مهم. <b>Covering index</b> فيه الأعمدة المطلوبة. <b>Filtered index</b> على subset. <b>Unique index</b> يمنع تكرار.</p>"),
        p("<p>Tradeoff: reads faster لكن writes slower + storage + maintenance. Index مفيد لو selectivity عالي وquery frequency عالي وworkload مناسب. Statistics لازم updated. Fragmentation + page fullness + fill factor. متعملش index على كل عمود.</p>"),
        p("<p><b>Execution Plans</b> بتوضح operations: Scan vs Seek، Key Lookup، RID Lookup، Nested Loops / Hash Match / Merge Join، Sort، Spills، Parallelism، Estimated vs Actual rows، CPU + I/O + duration + logical reads. <code>SET STATISTICS IO ON</code>، <code>SET STATISTICS TIME ON</code>، actual execution plan. Slow query checklist:</p>"),
        st([
          { title: "صح قبل سرعة", text: "WHERE + JOIN conditions + filters + type matching + NULL + duplicates + result correctness." },
          { title: "SELECT", text: "جيب الأعمدة المطلوبة بس، مش SELECT * في production." },
          { title: "Predicates", text: "اجعلها SARGable: order_date >= @d مش YEAR(order_date)=…؛ leading wildcard LIKE '%x%' مش sargable." },
          { title: "Joins", text: "keys matching + FK indexes + filter order + avoid unnecessary joins + avoid duplicates." },
          { title: "Aggregation", text: "GROUP BY + HAVING correctly؛ filter early WHERE when safe." },
          { title: "Indexes", text: "أضف index لو plan يستفيد، measure before/after." },
          { title: "Batch", text: "pagination + batching للعمليات الكبيرة + short transactions." }
        ]),
        p("<p>Review final checklist: schema + keys + constraints + data types + naming + Normalization + queries + joins + subqueries + functions + procedures + transactions + concurrency + recovery + security + performance + tests + documentation.</p>")
      ],
      [
        q("Clustered index بيحدد…", ["تخزين/ترتيب الجدول الأساسي غالبًا", "مجرد lookup منفصل", "PHP class", "View"], 0, "One clustered per table typical."),
        q("Nonclustered index بيخزن…", ["keys + row locator + includes", "كل الجدول دايمًا", "صور", "trigger"], 0, "Separate structure."),
        q("Composite index key order…", ["مهم", "غير مهم", "عكسي دايمًا", "PHP"], 0, "Leftmost prefix patterns matter."),
        q("SARGable مثال…", ["order_date >= @d", "YEAR(order_date)=2025", "name LIKE '%x%'", "CAST(name AS INT)=1"], 0, "Search argument able."),
        q("Key Lookup بيعني…", ["nonclustered يجيب row/clustered key عشان columns ناقصة", "PHP", "Rollback", "Cross join"], 0, "Covering can help."),
        q("Scan vs Seek…", ["Scan يقرأ جزء/كل الجدول، Seek يذهب للمكان", "مفيش فرق", "Scan دايمًا أسرع", "Seek للكل"], 0, "Plan operator."),
        q("Index tradeoff…", ["reads faster لكن writes/storage/maintenance أعلى", "free speed", "no writes impact", "less storage"], 0, "Measure."),
        q("Pagination للعمليات الكبيرة…", ["OFFSET/FETCH أو keyset + ORDER BY + batching", "SELECT * بلا order", "TRUNCATE", "NOLOCK دايمًا"], 0, "Scale safely.")
      ])
  ]);

})();
