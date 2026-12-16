# Learning Quest — رحلة تعلّم بالعربي (SQL + PHP + SAD)

موقع تفاعلي بالعربي (RTL) فيه **3 مواد** حاليًا:

- **SQL Quest** — رحلة قواعد البيانات (8 وحدات / 88 درس / 401 سؤال / 296 مصطلح / 5 ألعاب / مختبر SQL حقيقي).
- **PHP Quest** — تطوير الويب (6 وحدات / 55 درس / 261 سؤال / 217 مصطلح / 3 ألعاب / مختبر قراءة وتوقّع مخرجات).
- **SAD Quest** — تحليل وتصميم النظم (7 وحدات / 43 درس / 132 سؤال + 22 سؤال امتحان شامل / 95 مصطلح / 3 ألعاب / بدون مختبر كود).

الموقع **بدون أي build step** — HTML + CSS + JavaScript فقط، وبيشتغل بفتح `index.html` مباشرة.

> PHP مش بتتنفّذ في المتصفح؛ مختبر PHP تعليمي بيعرض أمثلة وناتجها المتوقع. التنفيذ الحقيقي محتاج سيرفر PHP (XAMPP / Laragon / `php -S`).
> SAD مادة تحليل وتصميم نظم، فالتطبيق العملي فيها على الورق (ERD وDFD وقاموس بيانات) ومفيش فيها مختبر كود.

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
صفحة `#/choose` فيها **3 بطاقات**: **SQL Quest — قواعد البيانات**، **PHP Quest — تطوير الويب**، و**SAD Quest — تحليل وتصميم النظم**، ولكل بطاقة صورة معاينة وعدد الدروس والأسئلة (ولـ SAD علامة «جديد»). عند الضغط على البطاقة تدخل أول درس في المادة دي.

كمان فيه **مُبدّل مادة** في القائمة الجانبية (`المادة الحالية`) بيخليك تنقل بين SQL وPHP وSAD في أي وقت. القائمة بتتولّد تلقائيًا من المواد المسجّلة في الموقع، ولينك المختبر بيختفي مع المواد اللي ملهاش مختبر (SAD). كل مادة ليها وحداتها ودروسها وقفل تدرجها المستقل، والتقدم مشترك في نفس الحساب/الزائر لكن مفاتيح الدروس namespaced (`php-u1l1` و`sad-u1l1` مثلًا) عشان ما يحصلش تعارض.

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

كل درس فيه:
- شرح بالعربي المصري المبسّط.
- أمثلة كود بتلوين Syntax في SQL وPHP. أمثلة SQL فيها زرار **نسخ** وزرار **جرّب** (بيفتح المختبر بالكود)، وأمثلة PHP فيها **نسخ** بس لأن المتصفح مبيشغّلش PHP. دروس SAD فيها رسومات توضيحية (نموذج مكونات النظام، رموز DFD، مثال ERD).
- جداول مقارنة، تنبيهات، وخطوات، ورسومات ERD في SQL.
- 3 أسئلة اختيار من متعدد بعد كل درس، والدروس الإضافية فيها أسئلة أكثر، مع **شرح للإجابة** (الاختيارات بتتخلط عشوائيًا في كل مرة).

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

كل لعبة بتسجل أعلى نتيجة وبتدي XP، والـ XP بيرفع المستوى. الألعاب بتتفلتر حسب المادة الحالية.

### 🚦 مشروع + امتحان بعد كل مرحلة
بعد كل وحدة/مرحلة فيها:
- **مشروع تطبيقي** مخصص للمرحلة، مع متطلبات واضحة، حقل فاضي للمستخدم يكتب الحل، وفحص تلقائي. في مشاريع SQL المختبر هيشغّل الحل على قاعدة بيانات المتجر ويقارن النتيجة، وفي مشاريع التصميم/PHP الفحص بيدور على العناصر المطلوبة بـ Regex/أنماط كود (PHP مش بتتنفّذ في المتصفح).
- **امتحان المرحلة**: 10 أسئلة (أو كل المتاح لو المرحلة أقل) من دروس المرحلة، مع مراجعة الإجابات والشرح.
- نسبة النجاح **85% أو أكتر** في الامتحان + مشروع صحيح.
- **تخطي المرحلة (امتحان شامل):** في بداية/خلال كل مرحلة فيها خيار **تخطي المرحلة**. لو عايز تخطيها، هتدخل امتحان شامل عليها كلها: **30 سؤال**، نسبة النجاح **90% أو أكتر**. لو نجحت، بتتحسب المرحلة مكتملة (المشروع + امتحان المرحلة + الدروس) وبيتفتح اللي بعدها، وبتتسجل `skipped` / `skippedViaExam` + `skipExamBest`. لو ما نجحتش، تقدر تذاكر الدروس والمشروع العاديين أو تعيد الامتحان. كل مرحلة في SQL وPHP وSAD فيها 30 سؤال على الأقل للامتحان الشامل.
- **قفل التدرج:** مينفعش تدخل المرحلة اللي بعدها أو دروسها قبل ما تخلص مشروع المرحلة الحالية وتعدي امتحانها، **أو** تخطي المرحلة بامتحان شامل. الدروس داخل المرحلة المفتوحة متاحة.
- التقدم لكل مرحلة بيتحفظ: `projectPassed`، `examPassed`، `examBest`، `skipped`، `skipExamBest`، الحل المقدّم، ونتيجة الفحص.

### 🏆 الامتحان الشامل
20 سؤال عشوائي من كل الوحدات + أسئلة مراجعة، بعداد 10 دقايق، مع مراجعة كاملة بعد التسليم (إجابتك مقابل الصح + الشرح). يفتح بعد اجتياز **كل مشاريع وامتحانات المراحل**.

### 📖 قاموس المصطلحات
قاموس مستقل لكل مادة: **296 مصطلح SQL** و**217 مصطلح PHP** و**95 مصطلح SAD**، بالعربي والإنجليزي مع تعريف متعمّق ومثال، وبحث فوري. القاموس اتوسع بمصطلحات متقدمة وتم إثراء تعاريف المفاهيم الأساسية.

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
├── index.html              # هيكل الصفحة والقائمة والتوب بار ومبدّل المادة
├── assets/
│   ├── css/
│   │   └── style.css       # التصميم الكامل (RTL، ثيمين، responsive، PHP)
│   ├── images/
│   │   ├── sql-quest-preview.jpg
│   │   ├── php-quest-preview.svg
│   │   ├── sad-quest-preview.svg
│   │   ├── sad-system-model.svg
│   │   ├── sad-dfd-symbols.svg
│   │   └── sad-erd-example.svg
│   └── js/
│       ├── content.js      # محتوى SQL الأساسي
│       ├── php-content.js  # محتوى PHP الأساسي
│       ├── sad-content.js  # محتوى SAD الأساسي (7 فصول / 43 درس / قاموس / أسئلة الامتحان الشامل)
│       ├── extra-lessons.js # دروس SQL إضافية + رسومات + أسئلة من المحاضرات المرفقة
│       ├── expanded-content.js # توسيع محتوى SQL وإكمال فتوهات كل مرحلة
│       ├── expanded-php-content.js # توسيع محتوى PHP وإكمال فتوهات كل مرحلة
│       ├── expanded-glossary.js # توسيع وإثراء قاموس SQL + PHP المتقدم
│       ├── auth.js         # حسابات محلية، جلسات، hashing، ونقل تقدم الزائر
│       ├── assessments.js  # مشاريع ونقاط فحص كل مرحلة SQL
│       ├── php-assessments.js # مشاريع PHP + فحص الأنماط
│       ├── sad-assessments.js # مشاريع SAD + أسئلة إضافية لامتحان التخطي
│       ├── sql-engine.js   # محرك SQL (Tokenizer + Parser + Evaluator)
│       ├── games.js        # ألعاب SQL الخمسة
│       ├── php-games.js    # ألعاب PHP الثلاثة
│       ├── sad-games.js    # ألعاب SAD الثلاثة
│       └── app.js          # الراوتر، اختيار/تبديل المادة، الكويز، الامتحانات، المختبر، والملف الشخصي
└── README.md
```

---

## ملاحظات
- الموقع مش بيعتمد على أي مكتبات خارجية غير الخطوط.
- كل الأمثلة والمحتوى مكتوبين من الشرائح الأصلية بأسلوب مبسّط وتمارين أصلية.
- محرك SQL تعليمي — بيغطي أكتر من 90% من الاستخدام اليومي، لكنه مش بديل عن SQL Server حقيقي (مفيش Transactions أو Indexes أو Views).
- PHP مش بتتنفّذ في المتصفح: أمثلة PHP للقراءة والنسخ، والناتج في المختبر **متوقع/تعليمي**. لتشغيل الكود فعلًا: حطّه في ملف `.php` على XAMPP/Laragon أو شغّل `php -S localhost:8000`.
- محتوى PHP الحديث بيستخدم PDO وPrepared Statements و`password_hash` و`htmlspecialchars` بدل دوال `mysql_*` القديمة الموجودة في الفصل الأصلي.
