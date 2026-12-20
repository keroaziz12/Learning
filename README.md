# Learning Quest — رحلة تعلّم بالعربي (SQL + PHP + SAD + Windows + HCI + HTML5 + CSS3)

موقع تفاعلي بالعربي (RTL) فيه **7 مواد** حاليًا:

- **SQL Quest** — رحلة قواعد البيانات (8 وحدات / 88 درس / 401 سؤال / 296 مصطلح / 5 ألعاب / مختبر SQL حقيقي).
- **PHP Quest** — تطوير الويب (6 وحدات / 55 درس / 261 سؤال / 217 مصطلح / 3 ألعاب / مختبر قراءة وتوقّع مخرجات).
- **SAD Quest** — تحليل وتصميم النظم (7 وحدات / 43 درس / 132 سؤال + 22 سؤال امتحان شامل / 95 مصطلح / 3 ألعاب / بدون مختبر كود).
- **Windows Quest** — أوامر ويندوز للمطورين (7 وحدات / 28 درس / 112 سؤال + 26 سؤال امتحان شامل / 79 مصطلح / 3 ألعاب / بدون مختبر كود).
- **HCI Quest** — التفاعل بين الإنسان والكمبيوتر (وحدة واحدة / 4 دروس / 18 سؤال + 12 سؤال امتحان شامل / 20 مصطلح / لعبتين / بدون مختبر كود).
- **HTML5 Quest** — لغة توصيف النصوص وهيكلة صفحات الويب (4 وحدات / 21 درس / 174 سؤال + 22 سؤال امتحان شامل / 41 مصطلح / 3 ألعاب / بدون مختبر كود).
- **CSS3 Quest** — أوراق الأنماط المتتالية وتنسيق صفحات الويب (4 وحدات / 20 درس / 188 سؤال + 23 سؤال امتحان شامل / 52 مصطلح / 3 ألعاب / بدون مختبر كود).

الموقع **بدون أي build step** — HTML + CSS + JavaScript فقط، وبيشتغل بفتح `index.html` مباشرة.

> PHP مش بتتنفّذ في المتصفح؛ مختبر PHP تعليمي بيعرض أمثلة وناتجها المتوقع. التنفيذ الحقيقي محتاج سيرفر PHP (XAMPP / Laragon / `php -S`).
> SAD مادة تحليل وتصميم نظم، فالتطبيق العملي فيها على الورق (ERD وDFD وقاموس بيانات) ومفيش فيها مختبر كود.
> Windows Quest دليل أوامر CMD وPowerShell — مفيش مختبر داخل الموقع لأن الأوامر بتتنفذ على تيرمينال الجهاز نفسه، والأمثلة فيها زرار **نسخ** بس.
> HCI مادة مفاهيم وتجربة مستخدم، وHTML5 وCSS3 مواد توصيف وتنسيق: أمثلة الكود فيهم بتلوين Syntax مع زرار **نسخ** بس، والتدريب العملي من خلال الألعاب و**مشاريع المراحل**؛ مفيش مختبر كود داخلي.

---

## طريقة التشغيل

### 1) الأسهل: افتح الملف مباشرة
دبل كليك على `index.html` في المتصفح.

### 2) أو عن طريق سيرفر محلي (مستحسن)
```powershell
# Python
python -m http.server 8000

# أو Node
npx serve .
```
وبعدها افتح `http://localhost:8000`.

> ملاحظة: الخطوط (Cairo وJetBrains Mono) بتتحمّل من Google Fonts، فمحتاج إنترنت أول مرة.
> باقي الموقع كله شغّال أوفلاين. لو الخط مش متاح، المتصفح بيستخدم خط بديل.

---

## إيه اللي جوه؟

### 🎓 اختيار المادة وتبديلها
صفحة `#/choose` فيها **7 بطاقات**: **SQL Quest — قواعد البيانات**، **PHP Quest — تطوير الويب**، **SAD Quest — تحليل وتصميم النظم**، **Windows Quest — أوامر ويندوز للمطورين**، **HCI Quest — التفاعل بين الإنسان والكمبيوتر**، **HTML5 Quest — هيكلة صفحات الويب**، و**CSS3 Quest — تنسيق صفحات الويب**. لكل بطاقة صورة معاينة وعدد الدروس والأسئلة (ولـ SAD وWindows وHCI وHTML5 وCSS3 علامة «جديد»). عند الضغط على البطاقة تدخل أول درس في المادة دي.

كمان فيه **مُبدّل مادة** في القائمة الجانبية (`المادة الحالية`) بيخليك تنقل بين SQL وPHP وSAD وWindows وHCI وHTML5 وCSS3 في أي وقت. القائمة بتتولّد تلقائيًا من المواد المسجّلة في الموقع (7 مواد)، ولينك المختبر بيختفي مع المواد اللي ملهاش مختبر (SAD وWindows وHCI وHTML5 وCSS3). كل مادة ليها وحداتها ودروسها وقفل تدرجها المستقل، والتقدم مشترك في نفس الحساب/الزائر لكن مفاتيح الدروس namespaced (`php-u1l1` و`sad-u1l1` و`win-u1l1` و`hci-u1l1` و`html-u1l1` و`css-u1l1` مثلًا) عشان ما يحصلش تعارض.

### 👤 حساب محلي + ملف شخصي
- **حساب جديد / تسجيل دخول / خروج** على المتصفح نفسه، بدون سيرفر أو قاعدة بيانات خارجية.
- **متابعة كزائر** مع تقدم محفوظ، و**نقل تقدم الزائر** تلقائيًا لحساب جديد لو مفيش تقدم سابق في الحساب.
- تقدم مستقل لكل مستخدم على الجهاز نفسه.
- **ملفي الشخصي**: XP ومستوى، حلقة التقدم، الدروس المكتملة، متوسط الكويزات، أفضل امتحان، سلسلة النشاط، تقدم الوحدات، الإنجازات، نتائج الألعاب، وعدد استعلامات المختبر.
- **تعديل الاسم**، **تغيير كلمة المرور**، **تصدير التقدم JSON**، **تسجيل الخروج**، و**حذف الحساب**.
- كلمات المرور بتتخزن **Salted SHA-256 عند توفر Web Crypto** مع fallback للبيئات القديمة، مش نص صريح. البريد والتقدم والحسابات محفوظين في `localStorage` على جهازك فقط.
- **الوضع الفاتح / الغامق** مضبوط للكونتراست، واختيار الثيم محفوظ.

### 📚 المحتوى

#### SQL Quest — 8 وحدات / 88 درس
بيغطوا كل الشرائح + إضافات محاضرات التدريس المرفقة:

1. أساسيات قواعد البيانات — RDBMS، قواعد البيانات العلائقية، الكيانات.
2. التصميم و ERD — العلاقات 1:1 و1:N وM:N، المفاتيح، القيود، خطوات التصميم.
3. أنواع البيانات — INT، DECIMAL، CHAR، VARCHAR، NVARCHAR، DATE، DATETIME2، BIT.
4. CRUD و DDL — INSERT / UPDATE / DELETE / TRUNCATE / CREATE / ALTER / DROP.
5. SELECT والفلترة — WHERE، ORDER BY، TOP، LIKE، BETWEEN، IN، NULL، DISTINCT.
6. التجميع — COUNT/SUM/AVG/MIN/MAX، GROUP BY، HAVING.
7. JOINs و Subqueries — INNER/LEFT/RIGHT/FULL، Self Join، Subqueries، الدوال، Stored Procedures، Set Operators.
8. المشروع والمراجعة — Soft Delete، Table Expressions، مشروع متجر إلكتروني، خريطة مراجعة.

**إضافات من الملفات/المحاضرات المرفقة (بنفس الستايل):**
- **Database Architecture:** ANSI-SPARC External/Conceptual/Internal، components، Query Processor، Storage Manager، Database Manager، Transaction Manager، Scheduler، Recovery، physical/logical independence، Centralized / Client–Server / Parallel / Distributed، Data Models.
- **EER:** Superclass/Subclass، Specialization / Generalization، disjoint `d` / overlapping `o`، total / partial، hierarchy / lattice.
- **ERD Cases:** General Hospital، Airline Database، Faculty System، Platform Table + original/solved diagrams attached، plus Faculty/Airline exercises.
- **Normalization:** insertion / deletion / modification anomalies، duplication، functional dependencies، candidate keys، partial + transitive dependency، 0NF → 1NF → 2NF → 3NF، STUDENT_REPORT worked example + original exercise، BCNF note.
- **Transactions + Concurrency + Recovery:** read/write، read-only/read-write، boundaries، ACID، serializability، fund transfer، BEGIN / END / COMMIT / ROLLBACK، transaction log، recovery، COMMIT/ROLLBACK SQL Server، Lost Update، Dirty Read / Temporary Update، Incorrect Summary، Unrepeatable Read، Scheduler، shared / exclusive / binary locks، lock granularity، two-phase locking، deadlock، timestamping، optimistic concurrency، deferred-write + write-through.

#### PHP Quest — 6 وحدات / 55 درس
المرجع الأساسي: **Chapter 19 — PHP**. والجزء القديم اللي بيستخدم `mysql_*` اتبدل/اتحدّث بـ **PDO وPrepared Statements** من مراجع حديثة (PHP Manual + PHP: The Right Way):

1. **أساسيات PHP والبيئة** — PHP إيه، السيرفر، التركيب جوه HTML، `echo` / `print`، التعليقات، escaping، المتغيرات والأنواع، `gettype` / `settype` / casting، variable variables، العمليات، وأول صفحة ديناميكية.
2. **التحكم والدوال** — `if/elseif/else`، `switch`، `match`، الحلقات، الدوال والأنواع، الثوابت، `include/require`، وآلة حاسبة.
3. **المصفوفات والنصوص** — indexed / associative / multidimensional، `array` / `count`، `foreach` والمؤشر الداخلي (`reset` / `key` / `current` / `next`)، دوال النصوص و`mb_*`، `strcmp`، **Regex** (`preg_match` / `preg_match_all` / `preg_replace`)، الكويزات، ومدقق بيانات.
4. **الويب والنماذج والجلسات** — `$_GET` / `$_POST` / `$_SERVER` / `$_COOKIE` / `$_SESSION` / `$_FILES` / `$_ENV` / `$_REQUEST` / `$GLOBALS` وsuperglobals، `isset`، form POST، فورم آمن، cookies، sessions، رفع الملفات، وتسجيل دخول + سلة.
5. **PHP وقواعد البيانات** — التحويل من `mysql_connect` / `mysql_select_db` / `mysql_query` / `mysql_fetch_row` / `mysql_real_escape_string` / `mysql_error` / `mysql_close` وباقي `mysql_*` القديمة إلى PDO، اتصال آمن، CRUD، Transactions، والأمان (SQL Injection / XSS / CSRF / password hashing).
6. **مشروع نهائي ومراجعة** — هيكل مشروع PHP، الأخطاء والاستثناءات، مشروع مدونة كامل، وخريطة مراجعة.

#### SAD Quest — 7 وحدات / 43 درس
مرجع المادة: **Systems Analysis and Design** (الفصول 1–7):

1. **أساسيات النظم** — تعريف النظام، خصائصه، مكوناته والتغذية العكسية، تصنيفاته، ونظم المعلومات ومواردها وأنشطتها.
2. **تحليل وتصميم النظم** — فجوة المعلومات، دور محلل النظم ومهاراته، المقابلات وJAD والاستبيانات والملاحظة وتحليل الوثائق، دورة حياة التطوير والجدوى، التصميم المنطقي والمادي، البرمجة والاختبار والتحويل، والتقييم والمداخل البديلة.
3. **تصميم نظم دعم القرارات** — مفهوم DSS وأنواع القرارات، استراتيجية التطوير والأسئلة الستة، مداخل التصميم (المستويات الإدارية وMintzberg وWetherbe)، دورة الحياة، النمذجة، والتوريد الخارجي والحزم البرمجية.
4. **مدخل حول نظم المعلومات** — نظرية النظم، مكونات النظام وأنواعه، البيانات والمعلومات والمعرفة، نظام المعلومات الإدارية وCBIS، جودة المعلومات بأبعادها الثلاثة، والعوامل المؤثرة في تطور نظم المعلومات.
5. **أنواع نظم المعلومات** — TPS وOAS وKWS وMIS وDSS وEIS، مكونات DSS وأدواتها، GDSS وأشكاله، EIS وخصائصه، الذكاء الاصطناعي، والنظم الخبيرة ومكوناتها.
6. **تصميم قواعد البيانات** — الحقل والسجل والجدول والنموذج والاستعلام والتقرير، DBMS وأنواعه ووظائفه، من تحليل النظام لتصميم القاعدة، اختيار الكيانات، الخصائص والمفاتيح والعلاقات، تحويل ERD إلى جداول، والفئات الخاصة ومشاكل الحذف والتعديل.
7. **تطبيقات تحليل وتصميم النظم** — خريطة المحتوى وDFD ورموزه وقواعده ومستوياته، قاموس البيانات، وتطبيقات كاملة: استقبال المستشفى، تسجيل الطلاب، والمشتريات.

#### Windows Quest — 7 وحدات / 28 درس
دليل شامل لأوامر Windows للمطورين (CMD + PowerShell) بأسلوب Learning Quest:

1. **أساسيات سطر الأوامر والتنقل** — CMD وPowerShell وWindows Terminal، بنية الأمر، فتح التيرمينال، `dir` / `cd` / `mkdir` / `cls`، الأنابيب `|` وإعادة التوجيه `>` `>>` `&&`، اختصارات المفاتيح وأوامر Run.
2. **الملفات والمجلدات والأرشيف** — `copy` / `xcopy` / `robocopy` / `move` / `ren`، الحذف والسمات `attrib` / `rmdir /s /q`، القراءة والبحث `type` / `findstr` / `where` / `fc`، الضغط `tar` / `Compress-Archive` / `Expand-Archive`، متغيرات البيئة والمسارات والروابط `mklink` / `subst`.
3. **الشبكة والإنترنت** — `ipconfig` / `ping` / `tracert` / `nslookup`، `netstat -ano` و`findstr`، اختبار HTTP بـ `curl.exe` و`Invoke-WebRequest` / `Invoke-RestMethod`، Wi-Fi وجدار الحماية وملف `hosts`، وورشة حل مشكلة البورت 5000 المشغول.
4. **العمليات والبرامج والخدمات والأتمتة** — `tasklist` / `taskkill` / `Get-Process` / `Stop-Process`، `start` وأوامر Run، الخدمات `sc` / `net start|stop` / `Get-Service` / `Start-Service` / `Stop-Service`، والمهام المجدولة `schtasks` / `Get-ScheduledTask` و`shell:startup`.
5. **النظام والأجهزة والمستخدمين والريجستري** — `systeminfo` / `whoami` / `Get-CimInstance`، صيانة الأقراص `chkdsk` / `sfc` / `DISM` / `diskpart`، المستخدمين والصلاحيات `net user` / `net localgroup` / `icacls` / `takeown`، الريجستري `reg` والطاقة والتشغيل `shutdown` / `powercfg` / `gpupdate`.
6. **PowerShell للمطورين وأدوات التطوير** — cmdlets وأنابيب الكائنات و`Get-Member`، المتغيرات والدوال وملفات `.ps1` وسياسة التنفيذ `Set-ExecutionPolicy RemoteSigned`، أوامر Git و.NET CLI وNode/npm وDocker و`sqlcmd` وSSH/SCP، و`winget` وحل المشاكل الشائعة.
7. **الدفعات والأمان والمشاركة والأوامر المتقدمة** — سكريبتات `.bat` (`@echo off` / `set` / `if` / `for`)، Windows Defender وBitLocker والتوقيع الرقمي و`certutil` / `Get-FileHash`، المشاركة `net share` وUNC و`mstsc` وSSH و`Enable-PSRemoting`، وأوامر متقدمة `setx` / `clip` / `assoc` / `driverquery` / `typeperf` / `slmgr`.

#### HCI Quest — وحدة واحدة / 4 دروس
مرجع المادة: **Human-Computer Interaction (CS 314)**:

1. **أساسيات التفاعل بين الإنسان والكمبيوتر** — إيه هو HCI وأهدافه ومجالاته، الفرق بين HCI وUI وUX وHuman Factors، الواجهة غير المرئية (Idle Concept) والتفاعل مع المهمة بدل الواجهة، خطوات تصميم الواجهة ودراسة المستخدم، وأمثلة المحاضرة (مكتبة الأطفال الرقمية ونموذج عيادة الطبيب).

#### HTML5 Quest — 4 وحدات / 21 درس
مرجع المادة: **الفصلان الثاني والثالث — HTML5**:

1. **مقدمة HTML5 والمستند الأساسي** — HTML5 ونشأتها ومين طوّرها، `<!DOCTYPE html>` و`html` / `head` / `body` / `title` / التعليقات وUTF-8، العناوين `h1`–`h6` والروابط `a` و`href` و`strong` / `em`، الرموز الخاصة Entities و`hr` / `del` / `sup` / `sub`، القوائم `ul` / `ol` / `li` والمتداخلة، والتحقق من المستند بـ **W3C Markup Validation Service**.
2. **الروابط المتقدمة وmeta والجداول** — `mailto:`، الروابط الداخلية `id` + `href="#id"`، عناصر `<meta>` وkeywords وdescription لمحركات البحث، الجداول البسيطة `table` / `caption` / `thead` / `tbody` / `tfoot` / `tr` / `th` / `td`، والجداول المعقدة بـ `rowspan` و`colspan`.
3. **النماذج والمدخلات في HTML5** — `<form>` و`method` (GET/POST) و`action`، `textarea` و`checkbox` و`radio` و`password` و`select`، الـ13 نوع `<input>` الجديد (color, date, datetime-local, email, month, number, range, search, tel, time, url, week…)، التحقق الذاتي `autofocus` / `placeholder` / `required` / `pattern` / `formnovalidate` / `autocomplete`، و`<datalist>` و`list`.
4. **العناصر الدلالية وبناء صفحة HTML5** — `header` و`nav` و`main` و`time` و`footer`، `article` و`section` و`aside` و`figure` و`figcaption` و`alt`، `details` / `summary` و`meter` و`mark` و`wbr`، بناء صفحة دلالية كاملة مع الـ Accessibility، ومراجعة HTML5 وربطها بـ CSS3 وJavaScript.

صورة توضيحية داخل الدروس: `assets/images/html-semantic-layout.svg` (مخطط هيكل صفحة HTML5 بالعناصر الدلالية).

#### CSS3 Quest — 4 وحدات / 20 درس
مرجع المادة: **الفصل الرابع — CSS3، الأقسام 4.1–4.13**:

1. **مقدمة CSS3 وطرق الربط والمحددات** — CSS وفصل التنسيق عن الهيكل، الأنماط المضمنة Inline (`style`)، المضمنة في الصفحة Embedded (`<style>` في `<head>`)، الخارجية External (`<link rel="stylesheet" href="...">`)، المحددات: العنصر والـclass (`.name`) والـid (`#name`) وأولوياتها.
2. **الألوان والخطوط والنصوص والوراثة** — الألوان بالأسماء والـHex `#RRGGBB`، `font-family` والعائلات العامة وقواعد البدائل، `font-weight` و`font-size`، `text-decoration` و`text-align` و`text-indent` مع ملاحظات RTL، التعارض والأولوية والوراثة Cascade & Inheritance، والفئات الزائفة `:hover` وغيرها.
3. **وحدات القياس وصندوق CSS والتموضع** — الوحدات النسبية (`px`, `em`, `ex`, `%`) والمطلقة (`in`, `cm`, `mm`, `pt`, `pc`)، `width` / `height` و`overflow` و`max-width`، نموذج الصندوق Box Model (Content ← Padding ← Border ← Margin) و`box-sizing`، `display` و`inline` / `block` و`span`، التموضع `position` (static / relative / absolute / fixed) و`z-index`، و`float` / `clear`.
4. **الخلفيات والقوائم والوسائط والتخصيص** — `background-image` / `position` / `repeat` / `attachment`، القوائم المنسدلة Drop-Down Menus بـ CSS فقط (`display` + `:hover`)، أنواع الوسائط Media Types (`screen`, `print`, `handheld`, `speech`, `all`…) وتحسينات الطباعة، Media Queries والتصميم المتجاوب (viewport و`max-width` و`orientation`)، أوراق أنماط المستخدم User Style Sheets والصيانة والتحقق من CSS.

صورة توضيحية داخل الدروس: `assets/images/css-box-model.svg` (طبقات نموذج الصندوق).

كل درس فيه:
- شرح بالعربي المصري المبسّط.
- أمثلة كود بتلوين Syntax في SQL وPHP وCMD وPowerShell و**HTML** و**CSS**. أمثلة SQL فيها زرار **نسخ** وزرار **جرّب** (بيفتح المختبر بالكود)، وأمثلة PHP وCMD وPowerShell وHTML وCSS فيها **نسخ** بس لأن المتصفح مبيشغّلش PHP ومش بينفّذ أوامر الجهاز، وHTML/CSS بيتجربوا في محرر أو متصفح خارجي. دروس SAD فيها رسومات توضيحية (نموذج مكونات النظام، رموز DFD، مثال ERD)، ودروس HTML5 وCSS3 فيها الرسمين التوضيحيين `html-semantic-layout.svg` و`css-box-model.svg`.
- جداول مقارنة، تنبيهات، وخطوات، ورسومات ERD في SQL.
- 4 أسئلة اختيار من متعدد بعد كل درس (وبعض الدروس فيها 5–12 سؤال)، والدروس الإضافية فيها أسئلة أكثر، مع **شرح للإجابة** (الاختيارات بتتخلط عشوائيًا في كل مرة).

### 🧪 مختبر SQL
محرر SQL كامل على قاعدة بيانات متجر إلكتروني جاهزة (6 جداول):
`categories` · `products` · `customers` · `orders` · `order_details` · `employees`

بيدعم:
- `SELECT` مع أعمدة، `DISTINCT`، `TOP`، `OFFSET/FETCH`
- `WHERE` وكل المعاملات (`= <> > < LIKE BETWEEN IN IS NULL`)
- `ORDER BY`، `GROUP BY`، `HAVING`
- `INNER / LEFT / RIGHT / FULL JOIN` و`CROSS JOIN`
- `Subqueries` و`EXISTS` و`UNION / INTERSECT / EXCEPT`
- دوال شائعة: `COUNT/SUM/AVG/MIN/MAX`، النصوص، التواريخ (`DATEADD`, `DATEDIFF`, `YEAR`, `MONTH`, `DAY`)
- `INSERT / UPDATE / DELETE / TRUNCATE`
- تنفيذ أكتر من جملة ورا بعض في نفس المحرر
- إعادة ضبط البيانات في أي وقت ♻️

### 🧪 مختبر PHP
مختبر قراءة وتجربة فيه **9 أمثلة PHP** (متغيرات، أنواع، شروط، حلقات، دوال، Regex، فورم POST، PDO، جلسات):
- تختار المثال من القائمة → الكود يتحمّل في المحرر.
- **نسخ الكود** بزرار واحد.
- **اعرض الناتج المتوقع** (أو `Ctrl + Enter`) بيعرض الناتج والشرح.
- تنبيه واضح إن ده ناتج تعليمي مش تنفيذ حقيقي، لأن PHP سيرفر-سايد.

### 🧠 أدوات SAD (بدل المختبر)
مادة تحليل وتصميم النظم ملهاش مختبر كود، فبدلًا منه:
- رسومات SVG أصلية للمفاهيم الأساسية: **نموذج مكونات النظام**، **رموز DFD بأسلوب Gane & Sarson**، و**مثال ERD** فيه الكيانات والعلاقات والمفاتيح.
- قسم **الألعاب** بيدربك على المفاهيم بدل تنفيذ الكود.
- **مشروع كل مرحلة** بيتحقق من إجابة مكتوبة بالعربي (ERD / DFD / قاموس بيانات / خطة تحليل) بالكلمات المفتاحية المطلوبة.
- لو فتحت لينك المختبر وأنت على SAD، الصفحة بتوضح إن المادة ملهاش مختبر وترشدك للألعاب والدرس الأول.

### 🪟 أوامر Windows (بدون مختبر)
مادة أوامر ويندوز ملهاش مختبر جوه الموقع لأن الأوامر بتتنفذ على التيرمينال الحقيقي (CMD / PowerShell)، وبدلًا من كده:
- أمثلة CMD وPowerShell بتلوين Syntax مع زرار **نسخ** بس (من غير «جرّب»).
- قسم **الألعاب** فيه 3 ألعاب على أساسيات التيرمينال والشبكة والبورتات وأوامر المطورين.
- **مشروع كل مرحلة** بيتحقق من الأوامر المكتوبة بالأنماط المطلوبة (Regex) — نسخ الأوامر وتشغيلها على جهازك هو التطبيق العملي.
- لو فتحت لينك المختبر وأنت على Windows، الصفحة بتوضح إن الأوامر بتتنفذ على جهازك مباشرة وترشدك للألعاب والدرس الأول.

### 🖱️ أدوات HCI (بدل المختبر)
مادة التفاعل بين الإنسان والكمبيوتر ملهاش مختبر كود:
- **لعبتين** قصيرتين على تعريف HCI وأهدافه والفرق بين UI وUX، والواجهة غير المرئية ومهمة المستخدم.
- **مشروع المرحلة** بيتحقق من تشخيص تجربة مستخدم وتصميم تحسينات مكتوبة بالعربي بالكلمات المفتاحية المطلوبة.
- لو فتحت لينك المختبر وأنت على HCI، الصفحة بتوضح إن المادة ملهاش مختبر كود وترشدك للألعاب والدرس الأول.

### 🧱 HTML5 وCSS3 (بدون مختبر)
مادتين مستقلتين بأسلوب نفس الموقع:
- **HTML5 Quest** — 4 وحدات و21 درسًا بتغطي الفصلين الثاني والثالث: المستند الأساسي، الروابط وmeta والجداول، النماذج والمدخلات الجديدة، والعناصر الدلالية. فيه رسم توضيحي `html-semantic-layout.svg`، و**3 ألعاب**، و**4 مشاريع مراحل**، و**41 مصطلح** في القاموس.
- **CSS3 Quest** — 4 وحدات و20 درسًا بتغطي الفصل الرابع (الأقسام 4.1–4.13): طرق الربط والمحددات، الألوان والخطوط والنصوص والتعارض والوراثة والفئات الزائفة، الوحدات والصندوق والتموضع والـfloat، الخلفيات والقوائم المنسدلة والوسائط وMedia Queries وأوراق أنماط المستخدم. فيه رسم توضيحي `css-box-model.svg`، و**3 ألعاب**، و**4 مشاريع مراحل**، و**52 مصطلح** في القاموس.
- أمثلة HTML وCSS بتلوين Syntax (HTML/CSS) مع زرار **نسخ** بس من غير «جرّب»؛ تقدر تنسخها وتجربها في محرر أو متصفح خارجي.
- **مشروع كل مرحلة** بيتحقق من الكود المكتوب بالأنماط المطلوبة (Regex) وبيعرض قائمة النقاط الناقصة.
- لو فتحت لينك المختبر وأنت على HTML5 أو CSS3، الصفحة بتوضح إن المادة ملهاش مختبر كود وترشدك للألعاب والدرس الأول.

### 🎮 الألعاب
**SQL (5 ألعاب):**

| اللعبة | الفكرة |
|---|---|
| 🧩 باني الاستعلامات | رتّب قطع SQL بالترتيب الصح |
| 🔗 مطابقة العلاقات | حدد 1:1 / 1:N / M:N من السيناريو |
| 🏷️ خبير الأنواع | اختار نوع البيانات المناسب |
| 🌗 معمل JOIN | جرّب أنواع JOIN وشوف النتيجة والمفقود |
| 🐞 صائد الأخطاء | لاقي البَج واختار التصحيح |

**PHP (3 ألعاب):**

| اللعبة | الفكرة |
|---|---|
| 🐘 أساسيات PHP | 12 سؤال على المتغيرات والأنواع والمصفوفات وRegex |
| 🖨️ توقّع المخرجات | قطعة كود… اختار الناتج الصح |
| 🐞 صائد أخطاء PHP | لاقي الخطأ البرمجي أو الثغرة الأمنية |

**SAD (3 ألعاب):**

| اللعبة | الفكرة |
|---|---|
| 🧠 أساسيات النظم | 12 سؤال على تعريف النظام وخصائصه وأنواعه والبيانات والمعلومات |
| 🗺️ خريطة DFD | 12 سؤال على رموز DFD وخريطة المحتوى وقواعد الرسم وقاموس البيانات |
| 🗃️ تحدي ERD | 12 سؤال على الكيانات والخصائص والمفاتيح والعلاقات وتحويل ERD لجداول |

**Windows (3 ألعاب):**

| اللعبة | الفكرة |
|---|---|
| 💻 أساسيات التيرمينال | 12 سؤال على CMD وPowerShell والتنقل والأنابيب وإعادة التوجيه والاختصارات |
| 🌐 الشبكة والبورتات | 12 سؤال على ipconfig وnetstat وcurl واختبار APIs وقواعد جدار الحماية |
| 🧰 أوامر المطورين | 12 سؤال على العمليات والخدمات وwinget وdotnet وDocker وrobocopy وsfc |

**HCI (لعبتين):**

| اللعبة | الفكرة |
|---|---|
| 🖱️ أساسيات HCI | 12 سؤال على تعريف HCI وأهدافه والفرق بينه وبين UI وUX وHuman Factors |
| 🎯 تحدي تجربة المستخدم | 12 سؤال على الواجهة غير المرئية ومهمة المستخدم وخطوات تصميم الواجهة وبحث المستخدم |

**HTML5 (3 ألعاب):**

| اللعبة | الفكرة |
|---|---|
| 🧱 وسوم HTML5 والمستند | 12 سؤال على DOCTYPE وبنية المستند والوسوم الفارغة والروابط والرموز الخاصة والتعليقات |
| 📝 النماذج الذكية | 12 سؤال على form وGET/POST والحقول والأنواع الجديدة والتحقق الذاتي وdatalist وradio وselect |
| 🧩 العناصر الدلالية | 12 سؤال على main وnav وarticle وsection وaside وfigure وdetails وmeter وmark وwbr |

**CSS3 (3 ألعاب):**

| اللعبة | الفكرة |
|---|---|
| 🎨 أساسيات CSS والمحددات | 12 سؤال على طرق الربط الثلاث وصيغة القاعدة والمحددات و:hover والألوان والخطوط |
| ⚖️ التعارض والوراثة والوحدات | 12 سؤال على Cascade وInheritance وأولوية الأنماط ووحدات القياس النسبية والمطلقة وoverflow |
| 📱 الصندوق والتموضع والوسائط | 12 سؤال على Box Model وposition وz-index وfloat والخلفيات والقوائم المنسدلة وMedia Queries |

كل لعبة بتسجل أعلى نتيجة وبتدي XP، والـ XP بيرفع المستوى. الألعاب بتتفلتر حسب المادة الحالية.

### 🚦 مشروع + امتحان بعد كل مرحلة
بعد كل وحدة/مرحلة فيها:
- **مشروع تطبيقي** مخصص للمرحلة، مع متطلبات واضحة، حقل فاضي للمستخدم يكتب الحل، وفحص تلقائي. في مشاريع SQL المختبر هيشغّل الحل على قاعدة بيانات المتجر ويقارن النتيجة، وفي باقي المواد (PHP وSAD وWindows وHCI وHTML5 وCSS3) الفحص بيدور على العناصر المطلوبة بـ Regex/أنماط كود (PHP مش بتتنفّذ في المتصفح).
- **امتحان المرحلة**: 10 أسئلة (أو كل المتاح لو المرحلة أقل) من دروس المرحلة، مع مراجعة الإجابة والشرح.
- نسبة النجاح **85% أو أكتر** في الامتحان + مشروع صحيح.
- **تخطي المرحلة (امتحان شامل):** في بداية/خلال كل مرحلة فيها خيار **تخطي المرحلة**. لو عايز تخطيها، هتدخل امتحان شامل عليها كلها: **30 سؤال**، نسبة النجاح **90% أو أكتر**. لو نجحت، بتتحسب المرحلة مكتملة (المشروع + امتحان المرحلة + الدروس) وبيتفتح اللي بعدها، وبتتسجل `skipped` / `skippedViaExam` + `skipExamBest`. لو ما نجحتش، تقدر تذاكر الدروس والمشروع العاديين أو تعيد الامتحان. كل مرحلة في المواد السبع فيها 30 سؤال فريد على الأقل (أسئلة الدروس + بنك `skipExtra` الخاص بالمرحلة) للامتحان الشامل من غير تكرار.
- **قفل التدرج:** مينفعش تدخل المرحلة اللي بعدها أو دروسها قبل ما تخلص مشروع المرحلة الحالية وتعدي امتحانها، **أو** تخطي المرحلة بامتحان شامل. الدروس داخل المرحلة المفتوحة متاحة.
- التقدم لكل مرحلة بيتحفظ: `projectPassed`، `examPassed`، `examBest`، `skipped`، `skipExamBest`، الحل المقدّم، ونتيجة الفحص.

### 🏆 الامتحان الشامل
20 سؤال عشوائي من كل الوحدات + أسئلة مراجعة، بعداد 10 دقايق، مع مراجعة كاملة بعد التسليم (إجابتك مقابل الصح + الشرح). يفتح بعد اجتياز **كل مشاريع وامتحانات المراحل**.

### 📖 قاموس المصطلحات
قاموس مستقل لكل مادة: **296 مصطلح SQL** و**217 مصطلح PHP** و**95 مصطلح SAD** و**79 مصطلح Windows** و**20 مصطلح HCI** و**41 مصطلح HTML5** و**52 مصطلح CSS3**، بالعربي والإنجليزي مع تعريف متعمّق ومثال، وبحث فوري. قاموس SQL وPHP اتوسع بمصطلحات متقدمة وتم إثراء تعاريف المفاهيم الأساسية.

### ✉️ Footer + صفحة التواصل + EmailJS
Footer أسفل الموقع يحتوي:
- **Email:** `kerilesaziz12@gmail.com`
- **Phone:** `01288738812`
- **WhatsApp:** `https://wa.me/201288738812`
- **Centered:** `created by keroles aziz2026`
- Shortcut لصفحة **`#/contact`**.

صفحة التواصل فيها template فيه:
- `name`
- `email`
- `subject`
- `message`
- `Send message ↗`
- `emailFormStatus`
- `emailFallbackLink` (fallback `mailto` للبريد الشخصي)
- `Ctrl`-friendly standalone contact UI + Arabic explanation.

**EmailJS:** تم إضافة CDN `@emailjs/browser@4`. **Public Key مضبوط في `index.html`:** `window.EMAILJS_PUBLIC_KEY`. الكود يستخدم:
```js
await window.emailjs.sendForm(
  "service_pb1dtfx",
  "template_3sn7g48",
  emailForm
);
```
Service ID: `service_pb1dtfx`. Template ID: `template_3sn7g48`. كمان اتأكد إن `service_pb1dtfx` + `template_3sn7g48` موجودين في حساب EmailJS وإن template fields بتطابق `name` + `email` + `subject` + `message` + reply-to المطلوبة. Recipient في EmailJS template لازم يشير لـ `kerilesaziz12@gmail.com`. **تم اختبار إرسال تجريبي وEmailJS أعاد `Message sent successfully!`.** لو الإرسال فشل، الموقع بيظهر error + fallback `mailto` وسبب الفشل بيتطبع في Console + `window.__lastEmailJSError`.

---

## حفظ التقدم
التقدم بيتحفظ في `localStorage` بدون backend أو قاعدة بيانات:

- **الزائر:** `sqlquest_v1`.
- **حساب مسجّل:** `sqlquest_progress_<userId>` لكل مستخدم على الجهاز نفسه.
- **الحسابات والجلسة:** `sqlquest_accounts_v1`.
- **علامة الزائر:** `sqlquest_guest_v1`.
- **المظهر:** `sqlquest_theme_v1`.

كل تقدم يشمل الـ XP والمستوى، الدروس المكتملة، أفضل نتيجة لكل درس/لعبة/امتحان، سلسلة النشاط، الاستعلامات، **المادة النشطة (`activeSubject`)**، والمظهر.

عشان تصفّر تقدمك الحالي فقط: من **ملفي الشخصي** احذف الحساب، أو من DevTools ➜ Console:
```js
const a = JSON.parse(localStorage.getItem('sqlquest_accounts_v1') || '{}');
localStorage.removeItem(a.session ? 'sqlquest_progress_' + a.session : 'sqlquest_v1');
location.reload();
```

عشان تمسح **كل حاجة** من المتصفح ده، وكل الحسابات المحلية:
```js
localStorage.clear(); location.reload();
```

---

## هيكل الملفات
```
sql/
├── index.html              # هيكل الصفحة والقائمة ومبدّل المواد السبع ووسوم السكربتات
├── assets/
│   ├── css/
│   │   └── style.css       # التصميم الكامل (RTL، ثيمين، responsive، أكواد، ألعاب، امتحانات)
│   ├── images/
│   │   ├── sql-quest-preview.jpg
│   │   ├── php-quest-preview.svg
│   │   ├── sad-quest-preview.svg
│   │   ├── windows-quest-preview.svg
│   │   ├── hci-quest-preview.svg
│   │   ├── html-quest-preview.svg
│   │   ├── css-quest-preview.svg
│   │   ├── html-semantic-layout.svg   # مخطط العناصر الدلالية في HTML5
│   │   ├── css-box-model.svg          # مخطط نموذج الصندوق Box Model
│   │   ├── sad-system-model.svg
│   │   ├── sad-dfd-symbols.svg
│   │   ├── sad-erd-example.svg
│   │   ├── airline-erd-original.jpg / airline-erd-solved.jpg
│   │   ├── hospital-erd-original.jpg / hospital-erd-solved.jpg
│   │   ├── faculty-platform-table.jpg
│   │   ├── ansi-sparc.svg / eer-hierarchy.svg / normalization.svg / transaction-acid.svg
│   │   └── pattern.png
│   └── js/
│       ├── content.js            # محتوى SQL الأساسي
│       ├── php-content.js        # محتوى PHP الأساسي
│       ├── sad-content.js        # محتوى SAD الأساسي (7 فصول / 43 درس / قاموس / أسئلة الامتحان الشامل)
│       ├── windows-content.js    # محتوى Windows الأساسي (7 وحدات / 28 درس / قاموس / أسئلة الامتحان الشامل)
│       ├── hci-content.js        # محتوى HCI (وحدة واحدة / 4 دروس / قاموس / أسئلة إضافية)
│       ├── html-content.js       # محتوى HTML5 المستقل (4 وحدات / 21 درس / كويزات / قاموس / examExtra)
│       ├── css-content.js        # محتوى CSS3 المستقل (4 وحدات / 20 درس / كويزات / قاموس / examExtra)
│       ├── extra-lessons.js      # دروس SQL إضافية + رسومات + أسئلة من المحاضرات المرفقة
│       ├── expanded-content.js   # توسيع محتوى SQL وإكمال فتوهات كل مرحلة
│       ├── expanded-php-content.js # توسيع محتوى PHP وإكمال فتوهات كل مرحلة
│       ├── expanded-glossary.js  # توسيع وإثراء قاموس SQL + PHP المتقدم
│       ├── auth.js               # حسابات محلية، جلسات، hashing، ونقل تقدم الزائر
│       ├── assessments.js        # مشاريع ونقاط فحص كل مرحلة SQL
│       ├── php-assessments.js    # مشاريع PHP + فحص الأنماط
│       ├── sad-assessments.js    # مشاريع SAD + أسئلة إضافية لامتحان التخطي
│       ├── windows-assessments.js # مشاريع Windows + أسئلة إضافية لامتحان التخطي
│       ├── hci-assessments.js    # مشروع HCI + أسئلة skipExtra لامتحان التخطي
│       ├── html-assessments.js   # مشاريع HTML5 + بنك skipExtra لكل وحدة
│       ├── css-assessments.js    # مشاريع CSS3 + بنك skipExtra لكل وحدة
│       ├── sql-engine.js         # محرك SQL (Tokenizer + Parser + Evaluator)
│       ├── games.js              # ألعاب SQL الخمسة
│       ├── php-games.js          # ألعاب PHP الثلاثة
│       ├── sad-games.js          # ألعاب SAD الثلاثة
│       ├── windows-games.js      # ألعاب Windows الثلاثة
│       ├── hci-games.js          # لعبتي HCI
│       ├── html-games.js         # ألعاب HTML5 الثلاثة
│       ├── css-games.js          # ألعاب CSS3 الثلاثة
│       └── app.js                # الراوتر، اختيار/تبديل المواد، الكويز، الامتحانات، المختبر، والملف الشخصي
└── README.md
```

---

## ملاحظات
- الموقع مش بيعتمد على أي مكتبات خارجية غير الخطوط.
- كل الأمثلة والمحتوى مكتوبين من الشرائح الأصلية بأسلوب مبسّط وتمارين أصلية.
- **HTML5 Quest** مبني على الفصلين الثاني والثالث من مرجع HTML5، و**CSS3 Quest** مبني على الفصل الرابع (الأقسام 4.1–4.13) من مرجع CSS3؛ كل مادة مستقلة بوحداتها ومشاريعها وألعابها وقاموسها ومفاتيح تقدم namespaced.
- **مراجعة الفصل 19 من PHP:** موضوعات الفصل الأصلي (الدوال القديمة `mysql_*`، `gettype/settype/casting`، الثوابت والمعاملات، المصفوفات والمؤشرات الداخلية، `strcmp` وRegex، الفورم ذاتية المعالجة و`$_SERVER['REQUEST_METHOD']`، الـ superglobals، الكوكيز والجلسات وحدودها، وقواعد الأمان) كلها مغطاة في مسار PHP الحديث؛ الفرق الأساسي إن الكود الحديث بيستخدم **PDO وPrepared Statements و`password_hash` و`htmlspecialchars`** بدل الدوال القديمة، مع الحفاظ على شرح المفاهيم القديمة ومقارنتها بالحديثة.
- محرك SQL تعليمي — بيغطي أكتر من 90% من الاستخدام اليومي، لكنه مش بديل عن SQL Server حقيقي (مفيش Transactions أو Indexes أو Views).
- PHP مش بتتنفّذ في المتصفح: أمثلة PHP للقراءة والنسخ، والناتج في المختبر **متوقع/تعليمي**. لتشغيل الكود فعلًا: حطّه في ملف `.php` على XAMPP/Laragon أو شغّل `php -S localhost:8000`.
- محتوى PHP الحديث بيستخدم PDO وPrepared Statements و`password_hash` و`htmlspecialchars` بدل دوال `mysql_*` القديمة الموجودة في الفصل الأصلي.
- أمثلة HTML5 وCSS3 للقراءة والنسخ والتجربة في المتصفح: انسخ الكود في ملف `.html` أو `.css` أو جرّب CSS من DevTools؛ الموقع نفسه مفيهوش مختبر كود ليهم.
- أوامر Windows في Windows Quest للتعليم والنسخ: نفّذها على تيرمينال جهازك (CMD أو PowerShell)، وخد بالك من الأوامر اللي بتحذف أو تعدّل إعدادات النظام (`del`, `rmdir /s`, `format`, `diskpart`, `reg`, `shutdown`, `Set-ExecutionPolicy`) وجرّبها في بيئة آمنة أولًا.
