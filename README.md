# SQL Quest — رحلة تعلّم قواعد البيانات بالعربي

موقع تفاعلي بالعربي (RTL) بيحوّل محتوى عرض **SqL.pptx** (173 شريحة) لرحلة تعلّم كاملة:
شرح مبسّط + أمثلة SQL + أسئلة تفاعلية + 5 ألعاب + مختبر SQL حقيقي + امتحان شامل + قاموس مصطلحات.

الموقع **بدون أي build step** — HTML + CSS + JavaScript فقط، وبيشتغل بفتح `index.html` مباشرة.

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

### 🎓 اختيار المادة بعد الدخول
بعد تسجيل الدخول أو الدخول كزائر تظهر صفحة `#/choose`. فيها بطاقة **SQL Quest — قواعد البيانات** بصورة معاينة حقيقية للمشروع؛ عند الضغط عليها تدخل في أول درس وتبدأ رحلة التعلم. المادات الأخرى لسه مش متاضافة. الصورة مخزنة في `assets/images/sql-quest-preview.jpg`.

### 👤 حساب محلي + ملف شخصي
- **حساب جديد / تسجيل دخول / خروج** على المتصفح نفسه، بدون سيرفر أو قاعدة بيانات خارجية.
- **متابعة كزائر** مع تقدم محفوظ، و**نقل تقدم الزائر** تلقائيًا لحساب جديد لو مفيش تقدم سابق في الحساب.
- تقدم مستقل لكل مستخدم على الجهاز نفسه.
- **ملفي الشخصي**: XP ومستوى، حلقة التقدم، الدروس المكتملة، متوسط الكويزات، أفضل امتحان، سلسلة النشاط، تقدم الوحدات، الإنجازات، نتائج الألعاب، وعدد استعلامات المختبر.
- **تعديل الاسم**، **تغيير كلمة المرور**، **تصدير التقدم JSON**، **تسجيل الخروج**، و**حذف الحساب**.
- كلمات المرور بتتخزن **Salted SHA-256 عند توفر Web Crypto** مع fallback للبيئات القديمة، مش نص صريح. البريد والتقدم والحسابات محفوظين في `localStorage` على جهازك فقط.
- **الوضع الفاتح / الغامق** مضبوط للكونتراست، واختيار الثيم محفوظ.

### 📚 المحتوى
**8 وحدات / 62 درس** بيغطوا كل الشرائح + إضافات محاضرات التدريس المرفقة:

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

كل درس فيه:
- شرح بالعربي المصري المبسّط.
- أمثلة كود SQL مع تلوين + زرار **نسخ** وزرار **جرّب** (بيفتح المختبر بالكود).
- جداول مقارنة، تنبيهات، خطوات، ورسومات ERD.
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

### 🎮 الألعاب (5)
| اللعبة | الفكرة |
|---|---|
| 🧩 باني الاستعلامات | رتّب قطع SQL بالترتيب الصح |
| 🔗 مطابقة العلاقات | حدد 1:1 / 1:N / M:N من السيناريو |
| 🏷️ خبير الأنواع | اختار نوع البيانات المناسب |
| 🌗 معمل JOIN | جرّب أنواع JOIN وشوف النتيجة والمفقود |
| 🐞 صائد الأخطاء | لاقي البَج واختار التصحيح |

كل لعبة بتسجل أعلى نتيجة وبتدي XP، والـ XP بيرفع المستوى.

### 🚦 مشروع + امتحان بعد كل مرحلة
بعد كل وحدة/مرحلة فيها:
- **مشروع تطبيقي** مخصص للمرحلة، مع متطلبات واضحة، حقل فاضي للمستخدم يكتب الحل، وفحص تلقائي. في مشاريع SQL المختبر هيشغّل الحل على قاعدة بيانات المتجر ويقارن النتيجة، وفي مشاريع التصميم هيفحص العناصر المطلوبة.
- **امتحان المرحلة**: 10 أسئلة (أو كل المتاح لو المرحلة أقل) من دروس المرحلة، مع مراجعة الإجابات والشرح.
- نسبة النجاح **85% أو أكتر** في الامتحان + مشروع صحيح.
- **قفل التدرج:** مينفعش تدخل المرحلة اللي بعدها أو دروسها قبل ما تخلص مشروع المرحلة الحالية وتعدي امتحانها. الدروس داخل المرحلة المفتوحة متاحة.
- التقدم لكل مرحلة بيتحفظ: `projectPassed`، `examPassed`، `examBest`، الحل المقدّم، ونتيجة الفحص.

### 🏆 الامتحان الشامل
20 سؤال عشوائي من كل الوحدات + أسئلة مراجعة، بعداد 10 دقايق، مع مراجعة كاملة بعد التسليم (إجابتك مقابل الصح + الشرح). يفتح بعد اجتياز **كل مشاريع وامتحانات المراحل**.

### 📖 قاموس المصطلحات
100 مصطلح بالعربي والإنجليزي مع التعريف ومثال، وبحث فوري.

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

كل تقدم يشمل الـ XP والمستوى، الدروس المكتملة، أفضل نتيجة لكل درس/لعبة/امتحان، سلسلة النشاط، الاستعلامات، والمظهر.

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
├── index.html              # هيكل الصفحة والقائمة والتوب بار
├── assets/
│   ├── css/
│   │   └── style.css       # التصميم الكامل (RTL، ثيمين، responsive)
│   ├── images/
│   │   └── sql-quest-preview.jpg
│   └── js/
│       ├── content.js      # كل المحتوى: 8 وحدات، 62 درس، 209 سؤال، 100 مصطلح
│       ├── auth.js         # حسابات محلية، جلسات، hashing، ونقل تقدم الزائر
│       ├── assessments.js  # مشاريع ونقاط فحص كل مرحلة
│       ├── extra-lessons.js # دروس إضافية + رسومات + أسئلة من المحاضرات المرفقة
│       ├── sql-engine.js   # محرك SQL (Tokenizer + Parser + Evaluator)
│       ├── games.js        # الألعاب الخمسة
│       └── app.js          # الراوتر، اختيار المادة، الكويز، الامتحانات، المختبر، والملف الشخصي
└── README.md
```

---

## ملاحظات
- الموقع مش بيعتمد على أي مكتبات خارجية غير الخطوط.
- كل الأمثلة والمحتوى مكتوبين من الشرائح الأصلية بأسلوب مبسّط وتمارين أصلية.
- محرك SQL تعليمي — بيغطي أكتر من 90% من الاستخدام اليومي، لكنه مش بديل عن SQL Server حقيقي (مفيش Transactions أو Indexes أو Views).
