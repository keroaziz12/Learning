/* ============================================================
   SQL Quest — محتوى الرحلة (مستخرج ومُبسّط من ملف SqL.pptx)
   ============================================================ */
window.CONTENT = {
  units: [
    /* ================= UNIT 1 ================= */
    {
      id: "u1",
      title: "أساسيات قواعد البيانات",
      subtitle: "يعني إيه RDBMS؟ وإزاي البيانات بتتحول لجداول لها علاقات؟",
      icon: "🗄️",
      color: "#8b5cf6",
      lessons: [
        {
          id: "u1l1",
          title: "RDBMS يعني إيه؟",
          icon: "🧠",
          minutes: 6,
          tagline: "الفكرة كلها في جداول: صفوف وأعمدة، وSQL هي اللغة اللي بتكلم بيها الداتابيز.",
          blocks: [
            { type: "prose", html: "<p><b>RDBMS</b> اختصار لـ <span class='en'>Relational Database Management System</span> — يعني <b>نظام إدارة قواعد بيانات علائقية</b>. ده برنامج بيخزّن البيانات في <b>جداول (Tables)</b> وبيسمح لك تضيف وتعدّل وتقرأ البيانات باستخدام لغة اسمها <b>SQL</b>.</p><p>تخيل الداتابيز زي ملف Excel كبيـر، لكن organized وذكي: كل جدول بيمثل <b>كيان (Entity)</b> زي المستخدمين أو المنتجات أو الأقسام، وكل عمود بيمثل <b>خاصية</b> من خصائص الكيان.</p>" },
            { type: "facts", items: [
              { b: "Table", s: "جدول = كيان واحد (Users / Products)." },
              { b: "Row", s: "صف = سجل واحد (مستخدم واحد)." },
              { b: "Column", s: "عمود = خاصية + نوع بيانات." },
              { b: "SQL", s: "اللغة اللي بتسأل بيها الداتابيز." }
            ]},
            { type: "prose", html: "<p>مثال: جدول <code>users</code> فيه الأعمدة <code>id</code> و<code>name</code> و<code>age</code>. كل صف جوّاه مستخدم واحد. ولو عايز تجيب كل المستخدمين اللي أكبر من 20 سنة، بتكتب استعلام واحد بس:</p>" },
            { type: "code", title: "أول استعلام SQL", code: "SELECT id, name, age\nFROM users\nWHERE age > 20;" },
            { type: "callout", kind: "tip", title: "ليه اسمه Relational؟", html: "لأن الجداول بتتربط ببعضها عن طريق <b>مفاتيح (Keys)</b>. مثلاً عميل عنده أوردرات — بنربط جدول العملاء بجدول الأوردرات بدل ما نكرر بيانات العميل في كل أوردر." },
            { type: "prose", html: "<p>أشهر أنظمة إدارة قواعد البيانات العلائقية: <b>Microsoft SQL Server</b> و<b>MySQL</b> و<b>PostgreSQL</b> و<b>SQLite</b>. كلهم بيتكلموا SQL، مع اختلافات بسيطة في اللهجة (Dialect).</p>" }
          ],
          quiz: [
            { q: "إيه معنى RDBMS؟", options: ["نظام إدارة قواعد بيانات علائقية", "لغة برمجة كائنية", "نوع من ملفات الصور", "برنامج لتصميم الجرافيك"], answer: 0, explain: "RDBMS = Relational Database Management System، نظام بيخزن البيانات في جداول ويستخدم SQL." },
            { q: "في الجدول، الصف (Row) بيمثل إيه؟", options: ["سجل واحد من الكيان", "خاصية واحدة", "نوع بيانات", "قاعدة بيانات كاملة"], answer: 0, explain: "الصف = Record = سجل واحد، زي مستخدم واحد. أما العمود فهو الخاصية." },
            { q: "إيه اللغة اللي بنستخدمها للتواصل مع قواعد البيانات العلائقية؟", options: ["HTML", "SQL", "CSS", "Python فقط"], answer: 1, explain: "SQL هي لغة الاستعلامات اللي بتفهمها أنظمة RDBMS." }
          ]
        },
        {
          id: "u1l2",
          title: "قواعد البيانات العلائقية",
          icon: "🔗",
          minutes: 6,
          tagline: "الداتابيز مش جدول واحد… دي مجموعة جداول بتتكلم مع بعض.",
          blocks: [
            { type: "prose", html: "<p>قاعدة البيانات فيها <b>Objects</b> و<b>Data</b>: جداول، Views، Stored Procedures، Functions… لكن أهم جزء هو الجداول. كل قاعدة بيانات تحتوي على <b>أكثر من جدول</b>، وكل جدول مسؤول عن جزء من الحكاية.</p><p>مثال متجر إلكتروني: <code>customers</code> و<code>orders</code> و<code>order_details</code> و<code>products</code> و<code>categories</code>. مفيش جدول لوحده بيحكي كل القصة — بنربطهم ببعض عشان نطلع معلومة مفيدة زي «مين العملاء اللي اشتروا منتجات من قسم الإلكترونيات؟».</p>" },
            { type: "table", head: ["الميزة", "ملف عادي", "قاعدة بيانات علائقية"], rows: [
              ["الترابط", "مفيش علاقات حقيقية", "جداول مترابطة بمفاتيح"],
              ["التكرار", "بيانات مكررة بسهولة", "مصدر واحد للحقيقة"],
              ["الاستعلام", "بحث يدوي", "SQL سريع ومرن"],
              ["الأمان والصلاحيات", "محدود", "صلاحيات وأدوار"]
            ]},
            { type: "prose", html: "<p>لما بنربط جدولين، بنستخدم <b>مفتاح أساسي (Primary Key)</b> في جدول، و<b>مفتاح خارجي (Foreign Key)</b> في الجدول التاني. العلاقة دي هي اللي بتخلي الداتابيز «Relational».</p>" },
            { type: "code", title: "ربط جدولين", code: "SELECT c.name, o.id AS order_id, o.total\nFROM customers AS c\nINNER JOIN orders AS o ON o.customer_id = c.id;" },
            { type: "callout", kind: "info", title: "قاعدة ذهبية", html: "كل معلومة تتخزن <b>مرة واحدة</b> في مكانها الصح، وباقي الجداول تشاور عليها بالمفتاح. ده بيقلل التكرار والأخطاء." }
          ],
          quiz: [
            { q: "إزاي بنربط جدول العملاء بجدول الأوردرات؟", options: ["بنسخ بيانات العميل في كل أوردر", "بمفتاح خارجي customer_id في جدول الأوردرات", "باسم العميل", "مفيش ربط"], answer: 1, explain: "بنحط customer_id كـ Foreign Key في orders يشاور على id الـ Primary Key في customers." },
            { q: "ليه بنقسم النظام لأكثر من جدول؟", options: ["عشان نقلل تكرار البيانات وننظمها", "عشان الملف يبقى أكبر", "لأن SQL بترفض الجداول الكبيرة", "عشان نمنع العلاقات"], answer: 0, explain: "التقسيم بيقلل التكرار ويمنع التعارض ويخلي كل جدول مسؤول عن كيان واحد." },
            { q: "إيه وظيفة Foreign Key في جدول orders؟", options: ["إنه يشاور على Primary Key في جدول تاني", "إنه يخلي كل الصفوف فريدة", "إنه يمنع استخدام NULL في كل الأعمدة", "إنه يخزن نسخة من بيانات العميل"], answer: 0, explain: "الـ Foreign Key بيربط صف بصف في جدول تاني، زي orders.customer_id → customers.id." }
          ]
        },
        {
          id: "u1l3",
          title: "الجدول: صفوف وأعمدة ومفتاح أساسي",
          icon: "📋",
          minutes: 7,
          tagline: "كل جدول لازم يكون له مفتاح أساسي يميز كل صف عن التاني.",
          blocks: [
            { type: "prose", html: "<p>الجدول بيتكوّن من <b>Rows (سجلات)</b> و<b>Columns (أعمدة)</b>. كل عمود له <b>Data Type</b> يحدد نوع القيم اللي بيتقبلها: رقم، نص، تاريخ… وكل صف لازم يكون له شيء يميزه.</p>" },
            { type: "table", head: ["id", "name", "age", "email"], rows: [
              ["1", "Ali", "22", "ali@mail.com"],
              ["2", "Mona", "25", "mona@mail.com"],
              ["3", "Omar", "19", "omar@mail.com"]
            ], caption: "جدول users — العمود id هو Primary Key." },
            { type: "prose", html: "<p><b>Primary Key</b> هو عمود (أو أكثر) قيمه <b>فريدة</b> ومش ممكن تكون <code>NULL</code>. وظيفته إنه يحدد كل صف بشكل لا لبس فيه. في أغلب الجداول بنستخدم عمود <code>id</code> رقمي وبيزيد تلقائيًا باستخدام <b>IDENTITY</b>.</p>" },
            { type: "code", title: "إنشاء جدول بمفتاح أساسي", code: "CREATE TABLE users (\n    id    INT IDENTITY(1,1) PRIMARY KEY,\n    name  NVARCHAR(100) NOT NULL,\n    age   INT,\n    email NVARCHAR(150) UNIQUE\n);" },
            { type: "callout", kind: "warn", title: "مش أي عمود يصلح Primary Key", html: "الإيميل ممكن يتغير، ورقم الموبايل ممكن يتحول لشخص تاني. الأفضل مفتاح صناعي ثابت زي <code>id</code>، ومتخليش معنى البيانات يعتمد عليه." },
            { type: "prose", html: "<p>لو مفيش عمود واحد فريد، ممكن نكوّن <b>Composite Primary Key</b> من أكتر من عمود مع بعض، زي جدول <code>order_details</code> اللي مفتاحه (order_id + product_id).</p>" }
          ],
          quiz: [
            { q: "أي وصف صح للـ Primary Key؟", options: ["قيمه فريدة ومش NULL", "ممكن يتكرر وممكن يكون NULL", "لازم يكون نص", "بنستخدمه للربط بس ومش لازم يكون فريد"], answer: 0, explain: "الـ Primary Key لازم يكون Unique + Not Null، وبيعرف الصف بشكل فريد." },
            { q: "IDENTITY(1,1) معناها إيه؟", options: ["القيمة بتبدأ من 1 وتزيد 1 كل مرة", "القيمة دايمًا 1", "بتمنع القيم المكررة بس", "بتخلي العمود نص"], answer: 0, explain: "IDENTITY(start, increment): أول قيمة 1 وكل صف جديد بيزيد 1." },
            { q: "متى نستخدم Composite Primary Key؟", options: ["لما نحتاج أكتر من عمود مع بعض لتمييز الصف", "لما الجدول صغير", "لما مفيش بيانات", "بدل الـ Foreign Key"], answer: 0, explain: "زي order_details: (order_id + product_id) مع بعض بيميزوا السطر." }
          ]
        },
        {
          id: "u1l4",
          title: "SQL Engines و SQL Server",
          icon: "🖥️",
          minutes: 5,
          tagline: "نفس اللغة… محركات مختلفة. اعرف الفرق عشان متتلخبطش.",
          blocks: [
            { type: "prose", html: "<p><b>SQL Engine / Server</b> هو البرنامج اللي بيستضيف قاعدة البيانات وينفذ أوامر القراءة والكتابة. أشهر الخيارات:</p>" },
            { type: "facts", items: [
              { b: "Microsoft SQL Server", s: "قوي ومتكامل، وده محور الكورس. أداته الشهيرة SSMS." },
              { b: "MySQL", s: "مفتوح المصدر وشائع جدًا في الويب." },
              { b: "PostgreSQL", s: "مفتوح المصدر وقوي في الميزات المتقدمة." },
              { b: "SQLite", s: "خفيف جدًا وبدون سيرفر، مناسب للموبايل والتجارب." }
            ]},
            { type: "prose", html: "<p>إحنا هنشتغل على <b>SQL Server</b>، وبنستخدم <b>SQL Server Management Studio (SSMS)</b> كواجهة لكتابة الاستعلامات وإدارة الجداول. الفروق بين المحركات بسيطة لكن موجودة، زي:</p><ul><li><code>TOP</code> في SQL Server مقابل <code>LIMIT</code> في MySQL/PostgreSQL.</li><li>دوال التاريخ والصياغة ممكن تختلف.</li><li>أنواع بيانات زي <code>UNIQUEIDENTIFIER</code> موجودة في SQL Server.</li></ul>" },
            { type: "callout", kind: "tip", title: "لو هتشتغل على محرك تاني", html: "افهم الفكرة قبل اللهجة. أغلب SQL واحدة، والاختلاف بيكون في أنواع البيانات وبعض الدوال وطريقة تحديد عدد الصفوف." }
          ],
          quiz: [
            { q: "أي محرك SQL خفيف وبيشتغل من غير سيرفر؟", options: ["SQLite", "SQL Server", "MySQL", "PostgreSQL"], answer: 0, explain: "SQLite قاعدة بيانات مدمجة وملف واحد، مش محتاجة سيرفر." },
            { q: "في SQL Server، بأي كلمة بنحدد عدد الصفوف الناتجة؟", options: ["LIMIT", "TOP", "ROWS ONLY", "COUNT"], answer: 1, explain: "SQL Server بتستخدم TOP، زي SELECT TOP 5 * FROM products. أما LIMIT ففي MySQL/PostgreSQL." },
            { q: "SSMS هي إيه؟", options: ["واجهة لإدارة SQL Server وكتابة الاستعلامات", "لغة برمجة", "نوع بيانات", "محرك قاعدة بيانات"], answer: 0, explain: "SQL Server Management Studio أداة واجهة للتعامل مع SQL Server." }
          ]
        }
      ]
    },

    /* ================= UNIT 2 ================= */
    {
      id: "u2",
      title: "التصميم و ERD",
      subtitle: "ارسم الداتابيز قبل ما تكتبها: كيانات، خصائص، علاقات، وقيود.",
      icon: "🧩",
      color: "#22d3ee",
      lessons: [
        {
          id: "u2l1",
          title: "إيه هو الـ ERD؟",
          icon: "🗺️",
          minutes: 7,
          tagline: "خريطة النظام: الكيانات والعلاقات والخصائص قبل أي سطر SQL.",
          blocks: [
            { type: "prose", html: "<p><b>ERD = Entity Relationship Diagram</b>. رسم بيوضح المعلومات اللي محتاجها البيزنس: <b>الكيانات (Entities)</b> والعلاقات بينها. الـ ERD هو مرحلة التصميم، وبيوفر عليك تعديلات مؤلمة بعد ما الداتابيز تكبر.</p>" },
            { type: "facts", items: [
              { b: "Entity", s: "شيء له وجود مستقل: عميل، منتج، أوردر." },
              { b: "Attribute", s: "خاصية للكيان: الاسم، السعر، التاريخ." },
              { b: "Relationship", s: "الرابط بين كيانين: العميل بيعمل أوردر." },
              { b: "Key", s: "الخاصية اللي تميز كل كيان." }
            ]},
            { type: "prose", html: "<p>مثال متجر: الكيانات هي <b>Customer</b> و<b>Order</b> و<b>Product</b> و<b>Category</b>. علاقة العميل بالأوردر: عميل واحد ممكن يعمل أوردرات كتير. وعلاقة الأوردر بالمنتج علاقة متعدد لمتعدد، فبنحتاج جدول وسيط <b>OrderDetails</b>.</p>" },
            { type: "callout", kind: "note", title: "قاعدة مهمة", html: "في ERD سليم، كل كيان لازم يكون له علاقة واحدة على الأقل. مفيش كيان «جزيرة» معزولة… لو موجود، يبقى فيه حاجة ناقصة في التحليل." },
            { type: "prose", html: "<p>الـ ERD بيتحول بعد كده لجداول: كل Entity = جدول، كل Attribute = عمود، وكل Relationship = مفتاح خارجي أو جدول وسيط.</p>" }
          ],
          quiz: [
            { q: "الـ Entity في ERD بيمثل إيه؟", options: ["شيء له وجود مستقل زي عميل أو منتج", "عمود داخل الجدول", "نوع بيانات", "استعلام SQL"], answer: 0, explain: "Entity كيان مستقل، وبالتالي يتحول لجدول." },
            { q: "الـ Attribute بيمثل إيه؟", options: ["خاصية للكيان", "علاقة بين كيانين", "جدول كامل", "مفتاح خارجي فقط"], answer: 0, explain: "Attribute = خاصية زي الاسم أو السعر، وبيتحول لعمود." },
            { q: "ليه بنعمل ERD قبل التنفيذ؟", options: ["عشان نفهم المتطلبات ونصمم صح قبل الكتابة", "عشان نكتب كود أسرع", "عشان نحذف الجداول", "مفيش فايدة"], answer: 0, explain: "التصميم المبكر بيوفر وقت ويمنع أخطاء التكرار والعلاقات." }
          ]
        },
        {
          id: "u2l2",
          title: "أنواع الخصائص Attributes",
          icon: "🏷️",
          minutes: 6,
          tagline: "Simple / Multi-valued / Composite / Derived / Candidate Key.",
          blocks: [
            { type: "prose", html: "<p>مش كل الخصائص زي بعض. في ERD بنصنفها كده:</p>" },
            { type: "table", head: ["النوع", "المعنى", "مثال"], rows: [
              ["Simple / Single", "قيمة واحدة بسيطة", "ID، SSN"],
              ["Multi-valued", "أكثر من قيمة لنفس الخاصية", "Hobbies، أرقام هواتف"],
              ["Composite", "مكوّنة من أجزاء", "Name = First + Last"],
              ["Derived", "بتتحسب من خاصية تانية", "Age من DateOfBirth"],
              ["Candidate Key", "مرشحة تكون مفتاح فريد", "SSN، Email"]
            ]},
            { type: "prose", html: "<p><b>Multi-valued</b> مينفعش تتحط في عمود واحد كسلسلة نصية لأن ده بيكسر البحث والفلترة. الحل الصح: جدول منفصل (مثلاً <code>user_hobbies</code>) أو علاقة متعدد لمتعدد.</p><p><b>Derived</b> زي العمر: مش بنخزنه، بنحسبه وقت الحاجة من تاريخ الميلاد. ده يمنع مشكلة العمر اللي بيقدم لوحده كل سنة!</p>" },
            { type: "callout", kind: "tip", title: "Composite ≠ Multi-valued", html: "Composite = <b>أجزاء</b> بتكوّن قيمة واحدة زي الاسم الأول والأخير. Multi-valued = <b>قيم متعددة</b> لنفس الخاصية زي 3 هوايات." }
          ],
          quiz: [
            { q: "العمر (Age) المحسوب من تاريخ الميلاد هو أي نوع Attribute؟", options: ["Derived", "Multi-valued", "Composite", "Primary Key"], answer: 0, explain: "Derived attribute بيتحسب من خاصية تانية، ومش لازم يتخزن." },
            { q: "الهوايات (Hobbies) المتعددة لأكثر من شخص تتخزن إزاي؟", options: ["في جدول منفصل بعلاقة مناسبة", "في عمود نصي واحد", "في عمود Age", "مش تتخزن"], answer: 0, explain: "تخزين قيم متعددة في عمود واحد بيكسر قواعد التطبيع، والأفضل جدول منفصل." },
            { q: "الاسم المكوّن من First و Last هو مثال على إيه؟", options: ["Composite Attribute", "Derived Attribute", "Multi-valued", "Weak Entity"], answer: 0, explain: "Composite بيتكوّن من أجزاء زي الاسم الأول والأخير." }
          ]
        },
        {
          id: "u2l3",
          title: "Strong vs Weak Entity",
          icon: "🏛️",
          minutes: 5,
          tagline: "قوي عنده مفتاح… وضعيف مرتبط بكيان تاني ومش موجود لوحده.",
          blocks: [
            { type: "prose", html: "<p><b>Strong Entity</b>: عنده مفتاح خاص بيه يميزه، ومستقل. في ERD بيترسم <b>مستطيل مفرد</b>.</p><p><b>Weak Entity</b>: مش عنده مفتاح كامل لوحده، ومعتمد على كيان تاني (Owner) عشان يتعرف. بيترسم <b>مستطيل مزدوج</b>.</p>" },
            { type: "facts", items: [
              { b: "Strong", s: "Customer, Product, Order — كلهم عندهم id فريد." },
              { b: "Weak", s: "مثلاً Dependent (فرد من عائلة الموظف) — معرفه بيعتمد على الموظف + رقمه." },
              { b: "المفتاح", s: "Weak entity بيتعرف بمفتاح مركّب: مفتاح المالك + مميز جزئي." }
            ]},
            { type: "prose", html: "<p>مثال: موظف عنده أفراد عائلة. فرد العائلة ممكن يكون اسمه مكرر، فمش بنقدر نعرفه لوحده. بنعرفه بـ <code>employee_id + dependent_no</code>. كده الـ Dependent ضعيف ومعتمد على Employee.</p>" },
            { type: "callout", kind: "warn", title: "الضعف مش معناه إن البيانات مش مهمة", html: "Weak entity كيان حقيقي وله خصائص، لكنه مش قادر يتعرّف على نفسه من غير المالك. ده اختلاف في التصميم مش في الأهمية." }
          ],
          quiz: [
            { q: "Weak Entity بيتعرف إزاي؟", options: ["بمفتاح المالك + مميز جزئي", "بمفتاح أساسي خاص بيه", "باسمه فقط", "مش بيتعرف"], answer: 0, explain: "لأنه معتمد، معرفه بيضم مفتاح الكيان المالك مع مميز خاص بيه." },
            { q: "Strong Entity بيرسم إزاي في ERD؟", options: ["مستطيل مفرد", "مستطيل مزدوج", "معين", "دائرة"], answer: 0, explain: "Strong = مستطيل مفرد. Weak = مستطيل مزدوج." },
            { q: "أي مثال أقرب لـ Weak Entity؟", options: ["Dependent تابع للموظف", "Product", "Customer", "Category"], answer: 0, explain: "Dependent مالوش وجود مستقل عن الموظف، فبيتعرف من خلاله." }
          ]
        },
        {
          id: "u2l4",
          title: "العلاقات: Degree و Cardinality و Participation",
          icon: "🕸️",
          minutes: 8,
          tagline: "كل علاقة لها عدد أطراف، وحد أقصى، وحد أدنى للمشاركة.",
          blocks: [
            { type: "prose", html: "<p>عشان توصف علاقة بشكل كامل، محتاج تحدد 3 حاجات:</p>" },
            { type: "table", head: ["المفهوم", "بيجاوب على", "القيم"], rows: [
              ["Degree", "كام كيان مشارك؟", "Unary (1) / Binary (2) / Ternary (3) / N-ary"],
              ["Cardinality", "أقصى عدد علاقات لكل طرف؟", "1:1 / 1:N / M:N"],
              ["Participation", "هل المشاركة إلزامية؟", "Must (خط مزدوج) / May (خط مفرد)"]
            ]},
            { type: "prose", html: "<p><b>Degree أمثلة:</b></p><ul><li><b>Unary:</b> الموظف بيدير موظف تاني (نفس الكيان).</li><li><b>Binary:</b> العميل بيعمل أوردر (كيانين).</li><li><b>Ternary:</b> الطالب بيحضر كورس مع مدرس (3 كيانات).</li></ul><p><b>Cardinality أمثلة:</b> شخص ↔ جواز سفر = 1:1. عميل ↔ أوردرات = 1:N. طالب ↔ مواد = M:N. وفيه Many-to-One وهي نفس علاقة 1:N بس من الاتجاه التاني.</p>" },
            { type: "prose", html: "<p><b>Participation:</b> لو كل أوردر لازم يكون له عميل، مشاركة العميل <b>Must</b> وبتترسم بخطين. لكن ممكن يكون فيه عميل لسه معملش أوردرات، فمشاركة العميل في علاقة الأوردر <b>May</b>. ده مهم جدًا لأن بيحدد هل الـ Foreign Key يبقى <code>NOT NULL</code> ولا لأ.</p>" },
            { type: "callout", kind: "tip", title: "اسأل سؤالين", html: "1) الواحد عنده كام من التاني؟ 2) هل ممكن يكون عنده صفر؟ الإجابة على السؤالين بتحدد Cardinality وParticipation." }
          ],
          quiz: [
            { q: "علاقة الموظف بمديره (نفس الكيان) اسمها إيه؟", options: ["Unary", "Binary", "Ternary", "N-ary"], answer: 0, explain: "Unary = كيان واحد بيرتبط بنفسه، زي الموظف ومديره." },
            { q: "العميل الواحد له أوردرات كتير، والأوردر لعميل واحد. دي علاقة؟", options: ["One-to-Many", "One-to-One", "Many-to-Many", "Ternary"], answer: 0, explain: "One-to-Many: عميل واحد ↔ أوردرات كتير." },
            { q: "Participations بتحدد إيه؟", options: ["الحد الأدنى للمشاركة (Must/May)", "عدد الأعمدة", "نوع البيانات", "اسم العلاقة"], answer: 0, explain: "Participation = هل المشاركة إلزامية (Must) أو اختيارية (May)." },
            { q: "طالب بيدرس مواد كتير، ومادة بيدرسها طلاب كتير. العلاقة؟", options: ["Many-to-Many", "One-to-One", "One-to-Many", "Unary"], answer: 0, explain: "M:N، وبتتحول لجدول وسيط فيه مفتاحي الطرفين." }
          ]
        },
        {
          id: "u2l5",
          title: "قيود قاعدة البيانات Constraints",
          icon: "🛡️",
          minutes: 8,
          tagline: "القواعد اللي بتحمي البيانات من الغلط قبل ما تدخل.",
          blocks: [
            { type: "prose", html: "<p><b>Constraints</b> قواعد بتتطبق على الأعمدة أو الجداول، ولو البيانات مخالفة ليها العملية بترفض. دي أهم خط دفاع لجودة البيانات.</p>" },
            { type: "table", head: ["القيد", "بيضمن إيه", "مثال"], rows: [
              ["PRIMARY KEY", "فريد + مش NULL", "id في users"],
              ["NOT NULL", "لازم يكون له قيمة", "name في users"],
              ["UNIQUE", "ممنوع التكرار", "email في users"],
              ["CHECK", "شرط على القيمة", "salary BETWEEN 1000 AND 2000"],
              ["DEFAULT", "قيمة افتراضية لو مفيش إدخال", "status = 'New'"],
              ["FOREIGN KEY", "القيمة موجودة في الجدول الأب", "orders.customer_id → customers.id"]
            ]},
            { type: "code", title: "قيود كاملة", code: "CREATE TABLE employees (\n    id       INT IDENTITY(1,1) PRIMARY KEY,\n    name     NVARCHAR(100) NOT NULL,\n    email    NVARCHAR(150) UNIQUE,\n    salary   DECIMAL(10,2) CHECK (salary BETWEEN 1000 AND 20000),\n    status   NVARCHAR(20) DEFAULT 'Active',\n    dept_id  INT NOT NULL,\n    FOREIGN KEY (dept_id) REFERENCES departments(id)\n);" },
            { type: "callout", kind: "warn", title: "الـ Foreign Key مش رفاهية", html: "من غير FK ممكن تحط أوردر لعميل مش موجود! القيد بيمنع القيم اليتيمة (Orphan rows) ويحافظ على التكامل المرجعي." },
            { type: "prose", html: "<p><b>UNIQUE</b> بيمنع التكرار لكن في SQL Server بيسمح بقيمة <code>NULL</code> واحدة (لأن NULL مش قيمة). أما <b>PRIMARY KEY</b> فبيرفض NULL تمامًا. وفيه قيود على مستوى الجدول زي Composite PK أو CHECK على أكتر من عمود.</p>" }
          ],
          quiz: [
            { q: "أي قيد بيمنع تكرار الإيميل؟", options: ["UNIQUE", "NOT NULL", "CHECK", "DEFAULT"], answer: 0, explain: "UNIQUE بيمنع القيم المكررة في العمود." },
            { q: "CHECK (salary BETWEEN 1000 AND 2000) بيعمل إيه؟", options: ["بيرفض أي راتب خارج النطاق", "بيخلي الراتب 1000 دايمًا", "بيحذف عمود الراتب", "بيربط الراتب بجدول تاني"], answer: 0, explain: "CHECK قيد بيفرض شرط منطقي على القيمة." },
            { q: "Foreign Key بيحافظ على إيه؟", options: ["التكامل المرجعي بين الجداول", "سرعة الاستعلام فقط", "ترتيب الأعمدة", "نوع البيانات"], answer: 0, explain: "FK بيضمن إن القيمة موجودة في الجدول المرجعي، فبيمنع السجلات اليتيمة." }
          ]
        },
        {
          id: "u2l6",
          title: "تصميم DB خطوة بخطوة + 1:N و M:N",
          icon: "🏗️",
          minutes: 9,
          tagline: "من تحليل النظام… لجداول ومفاتيح جاهزة للتنفيذ.",
          blocks: [
            { type: "steps", items: [
              { title: "حلّل النظام وقسّمه لكيانات", text: "في متجر إلكتروني: Customers, Products, Categories, Orders, OrderDetails." },
              { title: "حدد خصائص كل جدول وأنواعها", text: "الاسم نص، السعر رقم عشري، التاريخ DateTime… ولا تنسى id فريد لكل جدول." },
              { title: "حدد العلاقات وحدد الـ Foreign Keys", text: "1:N → المفتاح الخارجي في جانب الـ Many. M:N → جدول وسيط فيه المفتاحين." }
            ]},
            { type: "prose", html: "<p><b>علاقة 1:N:</b> قسم واحد عنده منتجات كتير، والمنتج تابع لقسم واحد. بنحط <code>category_id</code> في جدول <code>products</code> — أي في جانب الـ Many.</p><p><b>علاقة M:N:</b> أوردر فيه منتجات كتير، والمنتج ممكن يكون في أوردرات كتير. مينفعش نحط <code>order_id</code> في products أو العكس. بنعمل جدول وسيط <code>order_details</code> فيه <code>order_id</code> و<code>product_id</code> + عمود <code>quantity</code>.</p>" },
            { type: "code", title: "تحويل M:N لجدول وسيط", code: "CREATE TABLE order_details (\n    order_id   INT NOT NULL,\n    product_id INT NOT NULL,\n    quantity   INT NOT NULL DEFAULT 1,\n    unit_price DECIMAL(10,2) NOT NULL,\n    PRIMARY KEY (order_id, product_id),\n    FOREIGN KEY (order_id)   REFERENCES orders(id),\n    FOREIGN KEY (product_id) REFERENCES products(id)\n);" },
            { type: "erd" },
            { type: "callout", kind: "tip", title: "قاعدة الاتجاه", html: "في 1:N المفتاح الخارجي بيتحط في جدول الـ <b>Many</b>. في 1:1 بيتحط في أي طرف (الأفضل في الجانب الإلزامي). في M:N لازم جدول وسيط." }
          ],
          quiz: [
            { q: "في علاقة 1:N، المفتاح الخارجي بيتحط فين؟", options: ["جدول الجانب Many", "جدول الجانب One", "جدول جديد دائمًا", "مش بيتحط"], answer: 0, explain: "مثال: products.category_id يشاور على categories.id." },
            { q: "علاقة M:N بتتحول إزاي؟", options: ["جدول وسيط فيه المفتاحين", "عمود واحد في أحد الجدولين", "حذف أحد الجدولين", "مش بتتحول"], answer: 0, explain: "جدول وسيط (Junction Table) فيه FK للطرفين، وأحيانًا أعمدة إضافية زي quantity." },
            { q: "order_details مفتاحها الأساسي إيه؟", options: ["(order_id, product_id) مركّب", "order_id فقط", "product_id فقط", "مفيش مفتاح"], answer: 0, explain: "الزوج مع بعض بيميز السطر، ومنع تكرار نفس المنتج في نفس الأوردر." }
          ]
        }
      ]
    },

    /* ================= UNIT 3 ================= */
    {
      id: "u3",
      title: "أنواع البيانات في SQL Server",
      subtitle: "اختار النوع الصح: أرقام، نصوص، تواريخ، بيناري، وقيم خاصة.",
      icon: "🔢",
      color: "#34d399",
      lessons: [
        {
          id: "u3l1",
          title: "عائلات أنواع البيانات",
          icon: "🧬",
          minutes: 5,
          tagline: "7 عائلات… وكل نوع له حجم وحدود واستخدام.",
          blocks: [
            { type: "prose", html: "<p>SQL Server فيه عشرات الأنواع، لكن بيتقسموا لعائلات:</p>" },
            { type: "facts", items: [
              { b: "Numeric", s: "أرقام صحيحة وعشرية: INT, DECIMAL, FLOAT." },
              { b: "Character", s: "نصوص: CHAR, VARCHAR, NVARCHAR." },
              { b: "Date & Time", s: "تواريخ وأوقات: DATE, TIME, DATETIME2." },
              { b: "Binary", s: "بايتات وملفات: BINARY, VARBINARY." },
              { b: "Boolean", s: "BIT: 0 أو 1." },
              { b: "Special", s: "UNIQUEIDENTIFIER, XML, JSON (خارج SQL Server), GEOGRAPHY." },
              { b: "LOB", s: "نصوص/بايتات ضخمة لحد 2GB: VARCHAR(MAX)…" }
            ]},
            { type: "callout", kind: "tip", title: "ليه نوع البيانات مهم؟", html: "النوع بيحدد المساحة والتخزين، والقيم المسموحة، والعمليات اللي تقدر تعملها. اختيار نوع غلط بيضيّع مساحة أو يمنع قيم صحيحة، وأحيانًا يسبب أخطاء في المقارنة والفرز." }
          ],
          quiz: [
            { q: "أي عائلة بينتمي ليها BIT؟", options: ["Boolean / Logical", "Date & Time", "Binary", "LOB"], answer: 0, explain: "BIT بيمثل 0 أو 1، فهو Boolean." },
            { q: "أي نوع مناسب لتخزين صورة أو ملف؟", options: ["VARBINARY(MAX)", "NVARCHAR(50)", "INT", "BIT"], answer: 0, explain: "الملفات والصور بتتخزن كبيانات ثنائية Binary." },
            { q: "أي نوع مناسب لتخزين التاريخ والوقت معًا؟", options: ["NVARCHAR(10)", "BIT", "DATETIME2", "VARBINARY(MAX)"], answer: 2, explain: "DATETIME2 من عائلة Date & Time وبيخزن التاريخ والوقت بدقة عالية." }
          ]
        },
        {
          id: "u3l2",
          title: "الأرقام و BIT",
          icon: "🔟",
          minutes: 7,
          tagline: "INT مش دايمًا كفاية… وTINYINT مش دايمًا مناسب.",
          blocks: [
            { type: "table", head: ["النوع", "المدى / الاستخدام", "مثال"], rows: [
              ["INT", "أعداد صحيحة ±2.1 مليار", "123"],
              ["SMALLINT", "±32,767", "12000"],
              ["TINYINT", "0 إلى 255", "100"],
              ["BIGINT", "أعداد ضخمة", "9876543210"],
              ["DECIMAL(p,s)", "رقم ثابت بدقة محددة", "1234.56"],
              ["FLOAT / REAL", "أرقام عشرية تقريبية", "3.14159"],
              ["BIT", "0 أو 1 (Boolean)", "1"]
            ]},
            { type: "prose", html: "<p><b>DECIMAL(p,s):</b> الـ <code>p</code> إجمالي عدد الأرقام، والـ <code>s</code> عدد الأرقام بعد العلامة العشرية. مثال <code>DECIMAL(10,2)</code> بيخزن 8 أرقام قبل العلامة و2 بعدها. وده <b>الأنسب للفلوس</b> لأن الدقة ثابتة.</p>" },
            { type: "code", title: "أعمدة رقمية", code: "CREATE TABLE products (\n    id       INT IDENTITY(1,1) PRIMARY KEY,\n    price    DECIMAL(10,2) NOT NULL,\n    stock    SMALLINT DEFAULT 0,\n    is_active BIT DEFAULT 1\n);" },
            { type: "callout", kind: "warn", title: "FLOAT للفلوس؟ لأ", html: "FLOAT تقريبي وممكن يطلع فروق صغيرة في الحسابات. استخدم <code>DECIMAL</code> للمبالغ المالية." }
          ],
          quiz: [
            { q: "أي نوع الأفضل لتخزين السعر؟", options: ["DECIMAL(10,2)", "FLOAT", "NVARCHAR(10)", "BIT"], answer: 0, explain: "DECIMAL دقيق ومناسب للمبالغ المالية، عكس FLOAT التقريبي." },
            { q: "TINYINT في SQL Server بيخزن من كام لكام؟", options: ["0 إلى 255", "-128 إلى 127", "0 إلى 65535", "أي رقم صحيح"], answer: 0, explain: "TINYINT في SQL Server بيبدأ من 0 لحد 255." },
            { q: "BIT بيخزن إيه؟", options: ["0 أو 1", "نص", "تاريخ", "رقم عشري"], answer: 0, explain: "BIT مناسب للقيم المنطقية true/false أو 0/1." }
          ]
        },
        {
          id: "u3l3",
          title: "النصوص والتواريخ",
          icon: "📝",
          minutes: 9,
          tagline: "CHAR vs VARCHAR vs NVARCHAR… و DATETIME vs DATETIME2.",
          blocks: [
            { type: "table", head: ["النوع", "الوصف", "مثال"], rows: [
              ["CHAR(n)", "طول ثابت، بيتكمل مسافات", "'ABC '"],
              ["VARCHAR(n)", "طول متغير", "'Hello'"],
              ["NCHAR(n)", "طول ثابت Unicode", "N'مرحبا'"],
              ["NVARCHAR(n)", "طول متغير Unicode", "N'مرحبا بالعالم'"],
              ["TEXT / NTEXT", "نص طويل (Deprecated)", "—"],
              ["VARCHAR(MAX)", "نص طويل جدًا لحد 2GB", "مقالة كاملة"]
            ]},
            { type: "prose", html: "<p><b>Unicode</b> يعني دعم لغات زي العربية والصينية. في SQL Server بنستخدم <code>N</code> قبل النص: <code>N'مرحبا'</code>. لو هتخزن عربي، اختار <b>NVARCHAR</b> مش VARCHAR.</p><p><b>CHAR</b> مناسب للقيم ثابتة الطول زي كود الدولة (EG, US) أو أكواد ثابتة. <b>VARCHAR/NVARCHAR</b> مناسب للنصوص المتغيرة زي الأسماء والعناوين.</p>" },
            { type: "table", head: ["نوع التاريخ", "بيخزن", "مثال"], rows: [
              ["DATE", "تاريخ فقط", "'2025-11-12'"],
              ["TIME", "وقت فقط", "'14:30:00'"],
              ["DATETIME", "تاريخ + وقت بدقة أقل", "'2025-11-12 14:30:00'"],
              ["SMALLDATETIME", "تاريخ + وقت بالدقايق", "'2025-11-12 14:30'"],
              ["DATETIME2", "دقة عالية (موصى به)", "'2025-11-12 14:30:00.1234567'"],
              ["DATETIMEOFFSET", "مع فرق التوقيت", "'2025-11-12 14:30 +02:00'"],
              ["TIMESTAMP", "مش تاريخ! قيمة ثنائية", "0x00000000000172A3"]
            ]},
            { type: "callout", kind: "warn", title: "TIMESTAMP مش DateTime", html: "في SQL Server، <code>TIMESTAMP</code> (أو ROWVERSION) قيمة ثنائية بتتغير مع تعديل الصف — مش لتخزين وقت! استخدم <code>DATETIME2</code> للوقت." },
            { type: "code", title: "أعمدة نصوص وتواريخ", code: "CREATE TABLE customers (\n    id         INT IDENTITY(1,1) PRIMARY KEY,\n    name       NVARCHAR(100) NOT NULL,\n    phone      VARCHAR(20),\n    created_at DATETIME2 DEFAULT SYSDATETIME()\n);" }
          ],
          quiz: [
            { q: "إيه الفرق الأساسي بين CHAR و VARCHAR؟", options: ["CHAR طول ثابت وVARCHAR طول متغير", "CHAR للعربي فقط", "VARCHAR أسرع دائمًا", "مفيش فرق"], answer: 0, explain: "CHAR بيتكمل مسافات لطول ثابت، VARCHAR بيستخدم الطول الفعلي." },
            { q: "لتخزين نص عربي، الأنسب إيه؟", options: ["NVARCHAR", "VARCHAR", "CHAR", "TEXT"], answer: 0, explain: "NVARCHAR بيدعم Unicode، وبنكتب N قبل النص العربي." },
            { q: "أي نوع مش لتخزين التاريخ فعليًا؟", options: ["TIMESTAMP", "DATE", "DATETIME2", "TIME"], answer: 0, explain: "TIMESTAMP/ROWVERSION قيمة ثنائية للإصدار، مش تاريخ ووقت." }
          ]
        },
        {
          id: "u3l4",
          title: "Binary و Special و LOB + إزاي تختار",
          icon: "🧰",
          minutes: 7,
          tagline: "ملفات، GUID، XML، وقيم ضخمة… لكل نوع مكانه.",
          blocks: [
            { type: "table", head: ["النوع", "الاستخدام", "مثال"], rows: [
              ["BINARY(n)", "بايتات ثابتة الطول", "0x1234"],
              ["VARBINARY(n)", "بايتات متغيرة الطول", "0xFFD8FFE0..."],
              ["VARBINARY(MAX)", "ملفات كبيرة لحد 2GB", "صورة/PDF"],
              ["UNIQUEIDENTIFIER", "GUID فريد عالميًا", "'6F9619FF-...'"],
              ["XML", "مستند XML", "<root>...</root>"],
              ["GEOGRAPHY / GEOMETRY", "بيانات مكانية", "POINT(30.1 -31.4)"]
            ]},
            { type: "prose", html: "<p><b>LOB = Large Object:</b> أنواع بتخزن محتوى ضخم لحد 2 جيجابايت: <code>VARCHAR(MAX)</code> للنصوص، <code>NVARCHAR(MAX)</code> للنصوص Unicode، <code>VARBINARY(MAX)</code> للبايتات. النوع <code>IMAGE</code> قديم واتشال لصالح <code>VARBINARY(MAX)</code>.</p><p><b>JSON:</b> SQL Server ماعندهوش نوع JSON مستقل؛ بتخزن JSON في <code>NVARCHAR</code> وتستخدم دوال زي <code>JSON_VALUE</code>. أما MySQL وPostgreSQL فعندهم نوع JSON.</p>" },
            { type: "steps", items: [
              { title: "اسأل: القيمة رقم ولا نص ولا تاريخ؟", text: "ابدأ بالعائلة، وبعدها اختار النوع المناسب." },
              { title: "قدّر الحجم الأقصى", text: "اسم 100 حرف؟ NVARCHAR(100). مقالة؟ NVARCHAR(MAX)." },
              { title: "فكّر في الدقة", text: "فلوس → DECIMAL. تواريخ → DATETIME2. أعلام → BIT." },
              { title: "متفترضش إن الأكبر أفضل", text: "NVARCHAR(MAX) في كل مكان بيضيّع أداء ومساحة." }
            ]},
            { type: "callout", kind: "tip", title: "GUID vs INT", html: "UNIQUEIDENTIFIER مفيد في الأنظمة الموزعة، لكنه أكبر من INT وأبطأ في الفهرسة. لو مش محتاج فريد عالميًا، INT IDENTITY أبسط وأسرع." }
          ],
          quiz: [
            { q: "أي نوع مناسب لتخزين ملف PDF كبير؟", options: ["VARBINARY(MAX)", "NVARCHAR(100)", "INT", "DATE"], answer: 0, explain: "VARBINARY(MAX) بيخزن بيانات ثنائية لحد 2GB." },
            { q: "UNIQUEIDENTIFIER بيخزن إيه؟", options: ["GUID فريد", "تاريخ", "رقم صحيح", "نص عربي"], answer: 0, explain: "GUID/UUID قيمة فريدة عالميًا." },
            { q: "في SQL Server، JSON بيتخزن غالبًا في إيه؟", options: ["NVARCHAR مع دوال JSON", "نوع JSON أصلي", "BIT", "IMAGE"], answer: 0, explain: "SQL Server بيستخدم NVARCHAR لJSON مع دوال JSON_VALUE وOPENJSON." }
          ]
        }
      ]
    },

    /* ================= UNIT 4 ================= */
    {
      id: "u4",
      title: "CRUD و DDL",
      subtitle: "أنشئ، أضف، عدّل، امسح… وعدّل هيكل الجداول بأمان.",
      icon: "🛠️",
      color: "#fbbf24",
      lessons: [
        {
          id: "u4l1",
          title: "CREATE DATABASE و CREATE TABLE",
          icon: "🏗️",
          minutes: 7,
          tagline: "أول خطوة: اعمل الداتابيز والجدول بالأنواع والقيود.",
          blocks: [
            { type: "prose", html: "<p><b>DDL = Data Definition Language</b>: أوامر بتعرّف هيكل الداتابيز (CREATE / ALTER / DROP / TRUNCATE). أول أمر بنعمله هو إنشاء قاعدة البيانات:</p>" },
            { type: "code", title: "إنشاء قاعدة بيانات", code: "CREATE DATABASE ShopDB;\nGO\nUSE ShopDB;" },
            { type: "code", title: "إنشاء جدول", code: "CREATE TABLE products (\n    id          INT IDENTITY(1,1) PRIMARY KEY,\n    name        NVARCHAR(100) NOT NULL,\n    description NVARCHAR(200),\n    price       DECIMAL(10,2) NOT NULL DEFAULT 0,\n    rate        DECIMAL(3,2),\n    category_id INT,\n    FOREIGN KEY (category_id) REFERENCES categories(id)\n);" },
            { type: "prose", html: "<p><b>IDENTITY(1,1)</b> بيخلي <code>id</code> يزيد تلقائيًا. <b>PRIMARY KEY</b> بيمنع التكرار وNULL. <b>FOREIGN KEY</b> بيربط بالجدول الأب. و<code>DEFAULT</code> بيحط قيمة لو المستخدم مدخلش حاجة.</p>" },
            { type: "callout", kind: "tip", title: "ترتيب الإنشاء مهم", html: "لو products بتشاور على categories، لازم تنشئ categories الأول. ولو فيه دورة (Cycle) بين جدولين، هتحتاج تضيف الـ FK بعدين بـ ALTER TABLE." }
          ],
          quiz: [
            { q: "أي أمر بينتمي لـ DDL؟", options: ["CREATE TABLE", "SELECT", "UPDATE", "INSERT"], answer: 0, explain: "DDL بيشمل CREATE/ALTER/DROP/TRUNCATE. SELECT DML/استعلام، UPDATE وINSERT DML." },
            { q: "IDENTITY(1,1) فايدتها إيه؟", options: ["ترقيم تلقائي يبدأ من 1 ويزيد 1", "منع الحذف", "ربط الجداول", "تحويل النوع لنص"], answer: 0, explain: "بتولّد رقم فريد تلقائيًا لكل صف جديد." },
            { q: "لو عايز تمنع تكرار الإيميل في جدول users، تستخدم؟", options: ["IDENTITY", "UNIQUE constraint", "DEFAULT", "TRUNCATE"], answer: 1, explain: "UNIQUE بيمنع تكرار القيمة، مع إنه بيسمح بـ NULL واحد في SQL Server." }
          ]
        },
        {
          id: "u4l2",
          title: "INSERT و UPDATE",
          icon: "✍️",
          minutes: 8,
          tagline: "أضف صفوف جديدة… وعدّل بحرص شديد مع WHERE.",
          blocks: [
            { type: "prose", html: "<p><b>INSERT</b> بيضيف صفوف جديدة. ممكن تضيف صف واحد أو عدة صفوف مرة واحدة. لو العمود Identity متساب، الداتابيز بتولّد قيمته تلقائيًا.</p>" },
            { type: "code", title: "إدخال بيانات", code: "INSERT INTO products (name, description, price, category_id)\nVALUES\n    (N'Laptop Pro', N'16GB RAM, 512GB SSD', 1200.00, 1),\n    (N'Wireless Mouse', N'Bluetooth mouse', 25.50, 1),\n    (N'Coffee Maker', N'Easy to use', 80.00, 2);" },
            { type: "prose", html: "<p><b>UPDATE</b> بيعدّل صفوف موجودة. القاعدة الذهبية: <b>اكتب WHERE</b> قبل ما تضغط تنفيذ. من غير WHERE، كل الصفوف هتتعدّل.</p>" },
            { type: "code", title: "تعديل سعر منتجات قسم معين", code: "UPDATE products\nSET price = price * 1.04\nWHERE category_id = 1\n  AND is_active = 1;" },
            { type: "callout", kind: "warn", title: "UPDATE من غير WHERE = كارثة", html: "لو كتبت <code>UPDATE products SET price = 0;</code> كل المنتجات هتبقى صفر. اختبر الـ WHERE الأول باستعلام SELECT، وبعدها نفّذ UPDATE في Transaction واعمل COMMIT بعد المراجعة." },
            { type: "code", title: "تأكد قبل التعديل", code: "-- اول اعرض الصفوف\nSELECT * FROM products WHERE category_id = 1;\n\n-- بعدها عدّل\nUPDATE products\nSET price = price * 1.04\nWHERE category_id = 1;" }
          ],
          quiz: [
            { q: "إيه أخطر غلطة في UPDATE؟", options: ["نسيان WHERE فيتعدل كل الصفوف", "استخدام SET", "كتابة أسماء الأعمدة", "استخدام عدد عشري"], answer: 0, explain: "من غير WHERE التعديل بيطبق على كل الجدول." },
            { q: "أي أمر بيضيف صف جديد؟", options: ["INSERT", "UPDATE", "DELETE", "SELECT"], answer: 0, explain: "INSERT INTO … VALUES بتضيف صفوف جديدة." },
            { q: "إزاي تعدّل سعر منتج واحد بس بأمان؟", options: ["UPDATE products SET price = 100;", "UPDATE products SET price = 100 WHERE id = 3;", "INSERT INTO products (price) VALUES (100);", "ALTER TABLE products SET price = 100;"], answer: 1, explain: "لازم WHERE يحدد الصف المطلوب، وإلا كل الصفوف هتتعدل." }
          ]
        },
        {
          id: "u4l3",
          title: "DELETE و TRUNCATE",
          icon: "🧹",
          minutes: 7,
          tagline: "امسح صفوف معينة… أو فرّغ الجدول بالكامل—مش نفس الحاجة.",
          blocks: [
            { type: "prose", html: "<p><b>DELETE</b> بيمسح صفوف حسب شرط <code>WHERE</code>. لو مفيش شرط، بيمسح كل الصفوف لكن بيسجل كل صف في الـ Log. <b>TRUNCATE</b> بيفرّغ الجدول بالكامل بسرعة، مش بيقبل WHERE، وبيعيد ضبط الـ Identity.</p>" },
            { type: "table", head: ["المقارنة", "DELETE", "TRUNCATE"], rows: [
              ["WHERE", "نعم", "لا"],
              ["السرعة", "أبطأ للجداول الكبيرة", "أسرع بكثير"],
              ["التسجيل Log", "كل صف", "Deallocation للصفحات"],
              ["Identity", "مش بيتصفّر تلقائيًا", "بيتصفّر"],
              ["Triggers", "بتشتغل", "مش بتشتغل"],
              ["FK", "ممكن يمسح لو مفيش تعارض", "بيفشل لو الجدول مرتبط بـ FK"]
            ]},
            { type: "code", title: "DELETE vs TRUNCATE", code: "DELETE FROM orders\nWHERE status = 'Cancelled';\n\nTRUNCATE TABLE temp_logs;" },
            { type: "callout", kind: "warn", title: "التراجع مش مضمون", html: "الاتنين ممكن يكونوا ضمن Transaction وتعمل Rollback، لكن بعد Commit مفيش رجوع إلا من Backup. TRUNCATE أخطر لأنه بيمسح كل حاجة فورًا." },
            { type: "prose", html: "<p>لو محتاج تحذف بيانات مع الاحتفاظ بأثر (Audit) أو استرجاع، فكّر في <b>Soft Delete</b> — هنشرحه في آخر الرحلة.</p>" }
          ],
          quiz: [
            { q: "أي أمر بيقبل WHERE؟", options: ["DELETE", "TRUNCATE", "DROP DATABASE", "CREATE"], answer: 0, explain: "DELETE بيقبل WHERE، أما TRUNCATE بيفرّغ الجدول كله." },
            { q: "TRUNCATE بيعمل إيه مع Identity؟", options: ["بيعيد ضبطها للبداية", "بيوقفها", "بيخليها نص", "مش بيأثر عليها"], answer: 0, explain: "TRUNCATE بيعيد الـ Identity counter، عكس DELETE." },
            { q: "DROP TABLE customers معناها إيه؟", options: ["حذف الصفوف فقط", "تفريغ الجدول مع الاحتفاظ بهيكله", "حذف الجدول نفسه وكل بياناته", "إخفاء الجدول مؤقتًا"], answer: 2, explain: "DROP بيمسح الجدول بهيكله وبياناته، عكس DELETE وTRUNCATE." }
          ]
        },
        {
          id: "u4l4",
          title: "ALTER TABLE",
          icon: "🔧",
          minutes: 8,
          tagline: "عدّل هيكل الجدول: أضف/غيّر/احذف عمود أو قيد.",
          blocks: [
            { type: "prose", html: "<p><b>ALTER TABLE</b> بيعدّل جدول موجود من غير ما تمسحه. تقدر تضيف عمود، تغيّر نوعه، تحذفه، تضيف قيود، أو تعيد تسميته.</p>" },
            { type: "code", title: "إضافة أعمدة", code: "ALTER TABLE products\nADD price DECIMAL(10,2), rate DECIMAL(3,2);" },
            { type: "code", title: "تغيير نوع عمود", code: "ALTER TABLE products\nALTER COLUMN description NVARCHAR(200);" },
            { type: "code", title: "حذف عمود", code: "ALTER TABLE products\nDROP COLUMN rate;" },
            { type: "prose", html: "<p>إضافة قيود:</p>" },
            { type: "code", title: "إضافة Primary / Foreign Key", code: "ALTER TABLE products\nADD CONSTRAINT PK_products PRIMARY KEY (id);\n\nALTER TABLE products\nADD CONSTRAINT FK_products_categories\n    FOREIGN KEY (category_id) REFERENCES categories(id);" },
            { type: "callout", kind: "note", title: "إعادة التسمية في SQL Server", html: "SQL Server مش بيدعم <code>ALTER TABLE ... RENAME COLUMN</code> مباشرة. بتستخدم <code>sp_rename 'table.old', 'new', 'COLUMN'</code>. بعض قواعد البيانات التانية بتدعم صيغة RENAME COLUMN." },
            { type: "callout", kind: "warn", title: "قبل ما تحذف عمود", html: "لو العمود مستخدم في Index أو Constraint أو View، لازم تشيلهم الأول. وخد Backup أو اختبر على نسخة تجريبية." }
          ],
          quiz: [
            { q: "أي أمر بيغيّر نوع عمود موجود؟", options: ["ALTER TABLE … ALTER COLUMN", "UPDATE", "CREATE", "SELECT"], answer: 0, explain: "ALTER COLUMN بيغيّر نوع/خصائص العمود، لكن لازم التوافق مع البيانات." },
            { q: "لإضافة Foreign Key لجدول موجود نستخدم؟", options: ["ALTER TABLE … ADD CONSTRAINT", "INSERT", "DELETE", "TRUNCATE"], answer: 0, explain: "ALTER TABLE ADD CONSTRAINT بيضيف القيد بعد إنشاء الجدول." },
            { q: "لحذف عمود من جدول موجود نستخدم؟", options: ["DELETE COLUMN rate", "ALTER TABLE products DROP COLUMN rate;", "TRUNCATE COLUMN rate", "DROP TABLE rate"], answer: 1, explain: "ALTER TABLE … DROP COLUMN بتحذف العمود من هيكل الجدول." }
          ]
        },
        {
          id: "u4l5",
          title: "ملخص DDL + مشروع المتجر",
          icon: "📦",
          minutes: 9,
          tagline: "نفّذ مخطط E-commerce كامل: جداول، علاقات، وبيانات تجريبية.",
          blocks: [
            { type: "prose", html: "<p>خلاصة أوامر DDL:</p>" },
            { type: "table", head: ["الأمر", "وظيفته"], rows: [
              ["CREATE", "إنشاء Database / Table / View / Procedure"],
              ["ALTER", "تعديل هيكل موجود (أعمدة/قيود)"],
              ["DROP", "حذف الجدول أو الداتابيز بالكامل"],
              ["TRUNCATE", "تفريغ البيانات مع بقاء الجدول"]
            ]},
            { type: "prose", html: "<p><b>تدريب المتجر:</b> اعمل قاعدة بيانات فيها:</p><ul><li><b>customers</b> (id, name, email, phone)</li><li><b>orders</b> (id, customer_id)</li><li><b>order_details</b> (id, order_id, product_id, quantity)</li><li><b>products</b> (id, name, description) + أضف price وrate</li><li>عدّل description لـ NVARCHAR(200)، وأدخل 3 صفوف في products وcustomers.</li></ul>" },
            { type: "code", title: "حل مقترح", code: "CREATE DATABASE ECommerce;\nGO\nUSE ECommerce;\n\nCREATE TABLE customers (\n    id    INT IDENTITY(1,1) PRIMARY KEY,\n    name  NVARCHAR(100) NOT NULL,\n    email NVARCHAR(150) UNIQUE,\n    phone VARCHAR(20)\n);\n\nCREATE TABLE products (\n    id          INT IDENTITY(1,1) PRIMARY KEY,\n    name        NVARCHAR(100) NOT NULL,\n    description NVARCHAR(200),\n    price       DECIMAL(10,2),\n    rate        DECIMAL(3,2)\n);\n\nCREATE TABLE orders (\n    id          INT IDENTITY(1,1) PRIMARY KEY,\n    customer_id INT NOT NULL,\n    order_date  DATETIME2 DEFAULT SYSDATETIME(),\n    FOREIGN KEY (customer_id) REFERENCES customers(id)\n);\n\nCREATE TABLE order_details (\n    id         INT IDENTITY(1,1) PRIMARY KEY,\n    order_id   INT NOT NULL,\n    product_id INT NOT NULL,\n    quantity   INT NOT NULL DEFAULT 1,\n    FOREIGN KEY (order_id) REFERENCES orders(id),\n    FOREIGN KEY (product_id) REFERENCES products(id)\n);\n\nINSERT INTO customers (name, email, phone) VALUES\n    (N'Ali Hassan', 'ali@mail.com', '01000000001'),\n    (N'Mona Samir', 'mona@mail.com', '01000000002'),\n    (N'Omar Khaled', 'omar@mail.com', '01000000003');\n\nINSERT INTO products (name, description, price, rate) VALUES\n    (N'Laptop', N'16GB RAM', 1200.00, 4.80),\n    (N'Mouse', N'Wireless', 25.50, 4.20),\n    (N'Keyboard', N'Mechanical', 95.00, 4.50);" },
            { type: "callout", kind: "tip", title: "جرّبها بنفسك", html: "المختبر في الموقع فيه نفس الجداول تقريبًا. افتح <b>مختبر SQL</b> ونفّذ استعلاماتك وشوف النتيجة فورًا." }
          ],
          quiz: [
            { q: "أي أمر بيحذف الجدول نفسه من الداتابيز؟", options: ["DROP TABLE", "DELETE", "TRUNCATE", "ALTER"], answer: 0, explain: "DROP TABLE بيشيل الجدول وهيكله. DELETE/TRUNCATE بيشيلوا بيانات بس." },
            { q: "TRUNCATE TABLE بيعمل إيه؟", options: ["بيفرّغ البيانات ويسيب الجدول", "بيحذف الجدول", "بيضيف عمود", "بيعدل النوع"], answer: 0, explain: "TRUNCATE بيفرّغ كل الصفوف مع بقاء الجدول وهيكله." },
            { q: "عشان تضيف عمود price لجدول موجود، تستخدم؟", options: ["ALTER TABLE products ADD price DECIMAL(10,2)", "CREATE TABLE", "DROP TABLE", "SELECT"], answer: 0, explain: "ALTER TABLE ADD بتضيف عمود جديد." }
          ]
        }
      ]
    },

    /* ================= UNIT 5 ================= */
    {
      id: "u5",
      title: "SELECT: قراءة وتصفية البيانات",
      subtitle: "اعرض، فلتر، رتّب، جمّع، واحسب… ده قلب شغل SQL.",
      icon: "🔎",
      color: "#f472b6",
      lessons: [
        {
          id: "u5l1",
          title: "SELECT الأساسي",
          icon: "👁️",
          minutes: 6,
          tagline: "هات كل الأعمدة أو اللي تحتاجه بس… وسمّي النتائج بأسماء مفهومة.",
          blocks: [
            { type: "prose", html: "<p><b>SELECT</b> هو أمر القراءة. أبسط شكل: <code>SELECT * FROM table;</code> — النجمة معناها كل الأعمدة. لكن في الشغل الحقيقي بنحدد الأعمدة اللي محتاجينها بس، لأن ده أسرع وأوضح.</p>" },
            { type: "code", title: "أشكال SELECT", code: "-- كل الأعمدة\nSELECT * FROM products;\n\n-- أعمدة محددة\nSELECT name, price FROM products;\n\n-- أسماء مستعارة (Alias)\nSELECT name AS product_name, price * 1.15 AS price_with_tax\nFROM products;\n\n-- قيم فريدة فقط\nSELECT DISTINCT category_id FROM products;" },
            { type: "prose", html: "<p><b>DISTINCT</b> بيشيل التكرار من النتيجة. و<b>AS</b> بيسمّي العمود في الناتج — مفيد جدًا في التقارير وفي الحسابات. وتقدر تعمل عمليات حسابية مباشرة: <code>price * quantity</code>.</p>" },
            { type: "callout", kind: "tip", title: "SELECT * في الإنتاج؟", html: "مناسب للتجربة السريعة، لكن في الكود النهائي حدد الأعمدة. لو الجدول اتغير أو كبر، <code>SELECT *</code> ممكن يكسر التطبيق أو يسحب بيانات مش محتاجها." }
          ],
          quiz: [
            { q: "إيه وظيفة DISTINCT؟", options: ["إزالة الصفوف المكررة من النتيجة", "ترتيب الصفوف", "تصفية الصفوف بشرط", "حساب المتوسط"], answer: 0, explain: "DISTINCT بيرجع القيم الفريدة بس." },
            { q: "إزاي تسمّي عمود الناتج باسم total؟", options: ["SELECT price * quantity AS total", "SELECT total(price)", "RENAME total", "SELECT price TO total"], answer: 0, explain: "AS بتعمل alias لعمود النتيجة." },
            { q: "SELECT * معناها إيه؟", options: ["كل الأعمدة", "كل الجداول", "كل قواعد البيانات", "كل الصفوف المكررة"], answer: 0, explain: "النجمة = كل الأعمدة من الجدول المحدد في FROM." }
          ]
        },
        {
          id: "u5l2",
          title: "WHERE والمقارنات",
          icon: "🎯",
          minutes: 7,
          tagline: "فلتر الصفوف قبل ما تظهر… بالأرقام والنصوص والتواريخ.",
          blocks: [
            { type: "prose", html: "<p><b>WHERE</b> بيحدد الصفوف اللي هتظهر. من غيره، كل الصفوف هترجع. المقارنات الأساسية:</p>" },
            { type: "table", head: ["المعامل", "المعنى", "مثال"], rows: [
              ["=", "يساوي", "price = 100"],
              ["<> أو !=", "لا يساوي", "status <> 'Cancelled'"],
              ["> / <", "أكبر / أصغر", "price > 50"],
              [">= / <=", "أكبر أو يساوي / أصغر أو يساوي", "stock >= 10"]
            ]},
            { type: "code", title: "WHERE بأرقام ونصوص", code: "SELECT name, price\nFROM products\nWHERE price > 100;\n\nSELECT name\nFROM products\nWHERE name = N'Laptop Pro';\n\nSELECT name, status\nFROM orders\nWHERE status <> N'Cancelled';" },
            { type: "prose", html: "<p>النصوص بتتحط بين علامتي تنصيص <code>'...'</code>، والأرقام من غيرهم. لو النص عربي استخدم <code>N'...'</code> في SQL Server عشان Unicode. ومتنساش إن المقارنة مع <code>NULL</code> مش بـ <code>=</code> — هنشوفها بعد شوية.</p>" },
            { type: "callout", kind: "warn", title: "نص من غير تنصيص", html: "<code>WHERE status = Cancelled</code> خطأ لأن الداتابيز هتفتكر Cancelled اسم عمود. الصح: <code>WHERE status = N'Cancelled'</code>." }
          ],
          quiz: [
            { q: "إزاي نكتب شرط إن السعر لا يساوي 100؟", options: ["price <> 100", "price =! 100", "price NOT 100", "price != 100 فقط"], answer: 0, explain: "في SQL Server الاتنين <> و!= شغالين، لكن <> هي القياسية." },
            { q: "النص في شرط WHERE بيتكتب إزاي؟", options: ["بين علامتي تنصيص '...'", "من غير علامات", "بأقواس ()", "بشرطة --"], answer: 0, explain: "القيم النصية لازم تكون محاطة بعلامات تنصيص، وN'...' للعربي." },
            { q: "لو شلت WHERE من SELECT، هيحصل إيه؟", options: ["كل الصفوف هترجع", "خطأ في التنفيذ", "صف واحد فقط", "مفيش نتيجة"], answer: 0, explain: "WHERE اختيارية، وبدونها كل الصفوف بتظهر." }
          ]
        },
        {
          id: "u5l3",
          title: "BETWEEN و IN و LIKE و NULL",
          icon: "🧰",
          minutes: 9,
          tagline: "أدوات فلترة أذكى: نطاقات، مجموعات، أنماط نصية، وقيم NULL.",
          blocks: [
            { type: "prose", html: "<p><b>BETWEEN</b> بيفلتر نطاق شامل الطرفين. <b>IN</b> بيختار من قائمة قيم. <b>LIKE</b> بيدور على نمط نصي. و<b>NULL</b> معناه «لا قيمة» — مش صفر ومش نص فاضي.</p>" },
            { type: "code", title: "أمثلة", code: "-- من 50 إلى 200 (شامل)\nSELECT * FROM products\nWHERE price BETWEEN 50 AND 200;\n\n-- قسم 1 أو 3\nSELECT * FROM products\nWHERE category_id IN (1, 3);\n\n-- يبدأ بحرف M\nSELECT * FROM customers\nWHERE name LIKE N'M%';\n\n-- يحتوي على كلمة Pro\nSELECT * FROM products\nWHERE name LIKE N'%Pro%';\n\n-- الوصف فاضي\nSELECT * FROM products\nWHERE description IS NULL;" },
            { type: "facts", items: [
              { b: "%", s: "أي عدد من الحروف (حتى صفر)." },
              { b: "_", s: "حرف واحد بالظبط." },
              { b: "M%", s: "يبدأ بـ M." },
              { b: "%Pro%", s: "يحتوي على Pro في أي مكان." }
            ]},
            { type: "prose", html: "<p><b>NULL</b> مش قيمة، فمينفعش <code>description = NULL</code>. الصح <code>IS NULL</code> أو <code>IS NOT NULL</code>. وأي عملية حسابية مع NULL نتيجتها NULL غالبًا.</p>" },
            { type: "callout", kind: "tip", title: "NOT مع الأدوات", html: "تقدر تكتب <code>NOT BETWEEN</code> و<code>NOT IN</code> و<code>NOT LIKE</code> و<code>IS NOT NULL</code>. بس خلي بالك: <code>NOT IN</code> مع NULL في القائمة ممكن يطلع نتيجة غير متوقعة." }
          ],
          quiz: [
            { q: "إزاي تختبر إن القيمة NULL؟", options: ["description IS NULL", "description = NULL", "description == NULL", "NULL(description)"], answer: 0, explain: "NULL مش قيمة، فالمقارنة ب= مش هتشتغل. استخدم IS NULL." },
            { q: "LIKE N'A%' معناها إيه؟", options: ["أي نص يبدأ بحرف A", "أي نص ينتهي بحرف A", "نص فيه A فقط", "نص طوله حرف واحد"], answer: 0, explain: "% بعد A معناها أي عدد من الحروف بعدها." },
            { q: "IN (1,3) بتعمل إيه؟", options: ["ترجع الصفوف اللي القيمة فيها 1 أو 3", "ترجع القيم بين 1 و3", "ترجع 1 و3 بس كأعمدة", "تحذف 1 و3"], answer: 0, explain: "IN بتقارن القيمة بقائمة، وبتنفع بدل OR المتكرر." },
            { q: "BETWEEN 10 AND 20 بيشمل 10 و20؟", options: ["نعم شامل الطرفين", "لا يستثني الطرفين", "يشمل 10 فقط", "يشمل 20 فقط"], answer: 0, explain: "BETWEEN في SQL شامل (Inclusive) للطرفين." }
          ]
        },
        {
          id: "u5l4",
          title: "AND و OR و NOT",
          icon: "🧠",
          minutes: 7,
          tagline: "اجمع شروط… بس اعرف ترتيب التنفيذ عشان النتيجة تطلع صح.",
          blocks: [
            { type: "prose", html: "<p><b>AND</b> محتاج الشرطين يتحققوا. <b>OR</b> كفاية شرط واحد. <b>NOT</b> بيعكس الشرط. الأولوية: <code>NOT</code> ثم <code>AND</code> ثم <code>OR</code> — وده سبب أخطاء كتير، فاستخدم الأقواس.</p>" },
            { type: "code", title: "شروط مركبة", code: "SELECT name, price, category_id\nFROM products\nWHERE category_id = 1\n  AND (price < 50 OR price > 500);\n\nSELECT *\nFROM orders\nWHERE NOT status = N'Cancelled';" },
            { type: "prose", html: "<p>في المثال فوق، الأقواس بتخلي الشرط: «القسم 1، وسعره إما أقل من 50 أو أكبر من 500». لو شلت الأقواس، المعنى بيتغير لأن AND بتنفذ قبل OR.</p>" },
            { type: "table", head: ["A", "B", "A AND B", "A OR B"], rows: [
              ["True", "True", "True", "True"],
              ["True", "False", "False", "True"],
              ["False", "True", "False", "True"],
              ["False", "False", "False", "False"]
            ]},
            { type: "callout", kind: "tip", title: "اقرأ الشرط بصوت عالي", html: "لو محتاج تشرح الشرط لحد، يبقى محتاج أقواس. الأقواس بتوضح النية وتمنع مفاجآت الأولوية." }
          ],
          quiz: [
            { q: "أي معامل له أولوية أعلى: AND ولا OR؟", options: ["AND", "OR", "متساويان دائمًا", "NOT أقل من الاثنين"], answer: 0, explain: "الأولوية: NOT ثم AND ثم OR. عشان كده الأقواس مهمة." },
            { q: "عايز منتجات قسم 1 وسعرها أقل من 50 أو أكبر من 500. الصح؟", options: ["category_id = 1 AND (price < 50 OR price > 500)", "category_id = 1 AND price < 50 OR price > 500", "category_id = 1 OR price < 50 AND price > 500", "category_id = 1 NOT price BETWEEN 50 AND 500"], answer: 0, explain: "الأقواس بتحصر شرط السعر مع بعضه قبل AND مع القسم." },
            { q: "NOT status = 'Cancelled' بتساوي؟", options: ["status <> 'Cancelled'", "status = 'Cancelled'", "status IS NULL", "مفيش فرق"], answer: 0, explain: "NOT بتعكس الشرط، فبتساوي <> (مع مراعاة NULL)." }
          ]
        },
        {
          id: "u5l5",
          title: "ORDER BY و TOP و OFFSET",
          icon: "📊",
          minutes: 8,
          tagline: "رتّب النتيجة… وبعدها هات أول N صف أو اعمل Pagination.",
          blocks: [
            { type: "prose", html: "<p><b>ORDER BY</b> بيرتب النتيجة. الافتراضي <b>ASC</b> (تصاعدي)، و<b>DESC</b> تنازلي. تقدر ترتب بأكثر من عمود، والترتيب بيتطبق عمود بعد عمود.</p>" },
            { type: "code", title: "ترتيب", code: "SELECT name, price\nFROM products\nORDER BY price DESC;\n\nSELECT name, category_id, price\nFROM products\nORDER BY category_id ASC, price DESC;" },
            { type: "prose", html: "<p><b>TOP</b> في SQL Server بترجع أول عدد من الصفوف. لكن «أول» مش معناها حاجة من غير ترتيب! لازم <b>ORDER BY</b> يحدد الأفضل/الأغلى/الأحدث.</p>" },
            { type: "code", title: "TOP و Pagination", code: "-- أغلى 3 منتجات\nSELECT TOP 3 name, price\nFROM products\nORDER BY price DESC;\n\n-- التاني والتالت من نفس الترتيب\nSELECT name, price\nFROM products\nORDER BY price DESC\nOFFSET 1 ROWS FETCH NEXT 2 ROWS ONLY;" },
            { type: "callout", kind: "note", title: "ORDER BY في آخر الاستعلام", html: "الترتيب المنطقي: <code>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → TOP/OFFSET</code>. عشان كده ORDER BY بييجي في النهاية تقريبًا." },
            { type: "prose", html: "<p>في MySQL/PostgreSQL بنستخدم <code>LIMIT 3</code> بدل TOP. نفس الفكرة بلهجة مختلفة.</p>" }
          ],
          quiz: [
            { q: "إزاي ترجع أغلى 3 منتجات؟", options: ["SELECT TOP 3 * FROM products ORDER BY price DESC", "SELECT * FROM products LIMIT 3", "SELECT 3 * FROM products", "SELECT TOP price 3"], answer: 0, explain: "TOP 3 مع ORDER BY price DESC، وإلا النتيجة عشوائية." },
            { q: "الترتيب الافتراضي في ORDER BY هو؟", options: ["ASC", "DESC", "عشوائي", "حسب الـ id دائمًا"], answer: 0, explain: "لو مذكرتش ASC أو DESC، الافتراضي تصاعدي." },
            { q: "OFFSET 10 ROWS FETCH NEXT 5 ROWS ONLY معناها؟", options: ["تخطى 10 صفوف وهات 5", "هات 10 صفوف واتخطى 5", "رتّب 10 صفوف", "احذف 10 صفوف"], answer: 0, explain: "OFFSET بيحدد عدد الصفوف اللي تتخطاها، FETCH بيحدد عدد اللي ترجعه." }
          ]
        },
        {
          id: "u5l6",
          title: "Aggregate Functions",
          icon: "🧮",
          minutes: 7,
          tagline: "COUNT وSUM وAVG وMIN وMAX: من صفوف كتير… لقيمة واحدة.",
          blocks: [
            { type: "prose", html: "<p><b>Aggregate Functions</b> بتاخد مجموعة صفوف وترجع قيمة واحدة ملخصة. أهمها:</p>" },
            { type: "table", head: ["الدالة", "بتعمل إيه", "مثال"], rows: [
              ["COUNT(*)", "عدد الصفوف", "COUNT(*) = 10"],
              ["COUNT(col)", "عدد القيم غير NULL", "COUNT(phone)"],
              ["SUM(col)", "مجموع القيم", "SUM(total)"],
              ["AVG(col)", "المتوسط", "AVG(price)"],
              ["MIN(col)", "أصغر قيمة", "MIN(price)"],
              ["MAX(col)", "أكبر قيمة", "MAX(price)"]
            ]},
            { type: "code", title: "ملخص سريع", code: "SELECT\n    COUNT(*)       AS total_products,\n    SUM(price)     AS total_value,\n    AVG(price)     AS avg_price,\n    MIN(price)     AS cheapest,\n    MAX(price)     AS most_expensive\nFROM products;" },
            { type: "callout", kind: "warn", title: "COUNT(*) مش زي COUNT(col)", html: "<code>COUNT(*)</code> بيعد كل الصفوف حتى لو فيها NULL. <code>COUNT(phone)</code> بيعد القيم الموجودة بس، فبيتجاهل NULL." },
            { type: "prose", html: "<p>كل الدوال ما عدا COUNT بتتجاهل NULL في الحساب. ولو الجدول فاضي، COUNT بترجع 0 لكن SUM وAVG بيرجعوا NULL.</p>" }
          ],
          quiz: [
            { q: "أي دالة ترجع عدد الصفوف؟", options: ["COUNT(*)", "SUM()", "AVG()", "MAX()"], answer: 0, explain: "COUNT(*) بتعد كل الصفوف." },
            { q: "COUNT(phone) وCOUNT(*) ممكن يختلفوا ليه؟", options: ["لأن COUNT(phone) بتتجاهل NULL", "لأن COUNT(*) أبطأ دايمًا", "لأن phone نص", "مش بيختلفوا أبدًا"], answer: 0, explain: "COUNT(col) بتعد القيم غير NULL فقط." },
            { q: "لو عايز متوسط أسعار المنتجات، تستخدم؟", options: ["AVG(price)", "SUM(price)", "COUNT(price)", "MAX(price)"], answer: 0, explain: "AVG بتحسب المتوسط الحسابي للقيم غير NULL." }
          ]
        },
        {
          id: "u5l7",
          title: "GROUP BY و HAVING",
          icon: "🗂️",
          minutes: 9,
          tagline: "جمّع الصفوف في مجموعات… وطبّق الحساب على كل مجموعة.",
          blocks: [
            { type: "prose", html: "<p><b>GROUP BY</b> بيقسم الصفوف لمجموعات حسب عمود (أو أكثر)، وكل <b>Aggregate</b> بتتحسب لكل مجموعة لوحدها. مثال: عدد المنتجات ومتوسط السعر لكل قسم.</p>" },
            { type: "code", title: "تجميع حسب القسم", code: "SELECT\n    category_id,\n    COUNT(*)      AS product_count,\n    AVG(price)    AS avg_price\nFROM products\nGROUP BY category_id;" },
            { type: "prose", html: "<p><b>HAVING</b> بيفلتر <b>المجموعات</b> بعد التجميع. أما <b>WHERE</b> فبيفلتر <b>الصفوف</b> قبل التجميع. لو عايز تشوف الأقسام اللي فيها أكثر من منتجين:</p>" },
            { type: "code", title: "HAVING", code: "SELECT category_id, COUNT(*) AS cnt\nFROM products\nGROUP BY category_id\nHAVING COUNT(*) > 2;" },
            { type: "table", head: ["المرحلة", "بتشتغل على", "مثال"], rows: [
              ["WHERE", "الصفوف قبل التجميع", "price > 100"],
              ["GROUP BY", "تقسيم لمجموعات", "GROUP BY category_id"],
              ["HAVING", "المجموعات بعد التجميع", "HAVING COUNT(*) > 2"],
              ["ORDER BY", "النتيجة النهائية", "ORDER BY avg_price DESC"]
            ]},
            { type: "callout", kind: "warn", title: "قاعدة SQL Server", html: "كل عمود في SELECT مش داخل في دالة تجميع لازم يكون موجود في GROUP BY. غير كده هيحصل خطأ." }
          ],
          quiz: [
            { q: "إيه الفرق بين WHERE وHAVING؟", options: ["WHERE قبل التجميع وHAVING بعده", "WHERE بعد التجميع وHAVING قبله", "مفيش فرق", "HAVING للترتيب فقط"], answer: 0, explain: "WHERE بتفلتر الصفوف، HAVING بتفلتر المجموعات الناتجة من GROUP BY." },
            { q: "عايز عدد الأوردرات لكل عميل. تستخدم؟", options: ["GROUP BY customer_id مع COUNT(*)", "ORDER BY customer_id", "WHERE customer_id", "DISTINCT COUNT فقط"], answer: 0, explain: "التجميع حسب العميل ثم عدّ صفوف كل مجموعة." },
            { q: "أي عمود لازم يكون في GROUP BY؟", options: ["أي عمود غير مجمّع في SELECT", "كل الأعمدة", "الأعمدة الرقمية فقط", "مفيش"], answer: 0, explain: "غير كده SQL Server مش هيعرف أي قيمة يعرضها لكل مجموعة." }
          ]
        },
        {
          id: "u5l8",
          title: "DateTime Functions",
          icon: "🕰️",
          minutes: 8,
          tagline: "هات الوقت الحالي، أضف أيام، احسب الفروق، ونسّق التاريخ.",
          blocks: [
            { type: "prose", html: "<p>SQL Server فيه أنواع تاريخ/وقت متعددة، وأشهرها <b>DATE</b> و<b>TIME</b> و<b>DATETIME2</b> (الموصى به). النوع <b>TIMESTAMP</b> مش تاريخ — دي قيمة ثنائية للإصدار.</p>" },
            { type: "code", title: "دوال شائعة", code: "-- الوقت الحالي\nSELECT GETDATE()      AS now_old,\n       SYSDATETIME()  AS now_precise;\n\n-- إضافة 7 أيام\nSELECT DATEADD(DAY, 7, '2025-01-01') AS next_week;\n\n-- الفرق بين تاريخين\nSELECT DATEDIFF(YEAR, '2000-05-10', GETDATE()) AS age;\n\n-- تنسيق\nSELECT FORMAT(GETDATE(), 'yyyy-MM-dd') AS today;\n\n-- آخر يوم في الشهر\nSELECT EOMONTH(GETDATE()) AS month_end;" },
            { type: "facts", items: [
              { b: "GETDATE()", s: "التاريخ والوقت الحالي (دقة أقل)." },
              { b: "SYSDATETIME()", s: "وقت أدق (DATETIME2)." },
              { b: "DATEADD", s: "إضافة/طرح فترة: يوم، شهر، سنة…" },
              { b: "DATEDIFF", s: "الفرق بين تاريخين بوحدة محددة." },
              { b: "FORMAT", s: "تنسيق التاريخ كنص (من 2012+)." },
              { b: "EOMONTH", s: "آخر يوم في الشهر." }
            ]},
            { type: "callout", kind: "tip", title: "خزّن UTC", html: "في الأنظمة اللي فيها مستخدمين من مناطق مختلفة، خزّن الوقت بـ UTC واعرضه حسب المنطقة. ده يمنع مشاكل الساعة والتوقيت الصيفي." },
            { type: "prose", html: "<p>للفلترة بتاريخ، استخدم نطاق بدل ما تحوّل العمود لدالة، عشان الـ Index يشتغل:</p>" },
            { type: "code", title: "فلترة ذكية", code: "-- أفضل\nWHERE order_date >= '2025-01-01'\n  AND order_date <  '2025-02-01'\n\n-- أقل كفاءة\nWHERE YEAR(order_date) = 2025" }
          ],
          quiz: [
            { q: "أي دالة بترجع الوقت الحالي بدقة أعلى؟", options: ["SYSDATETIME()", "GETDATE()", "NOW()", "CURRENT_TIMESTAMP فقط"], answer: 0, explain: "SYSDATETIME بترجع DATETIME2 بدقة أعلى من GETDATE." },
            { q: "DATEADD(DAY, 7, '2025-01-01') بتعمل إيه؟", options: ["تضيف 7 أيام", "تطرح 7 أيام", "تحسب الفرق 7", "تنسّق التاريخ"], answer: 0, explain: "DATEADD(unit, number, date) بتضيف المدة للتاريخ." },
            { q: "TIMESTAMP في SQL Server بيخزن إيه؟", options: ["قيمة ثنائية للإصدار مش تاريخ", "تاريخ ووقت", "وقت فقط", "نص"], answer: 0, explain: "TIMESTAMP/ROWVERSION للإصدار، مش لتخزين التاريخ." }
          ]
        }
      ]
    },

    /* ================= UNIT 6 ================= */
    {
      id: "u6",
      title: "JOIN و Subqueries",
      subtitle: "اربط الجداول… واسأل أسئلة جواها أسئلة.",
      icon: "🔗",
      color: "#60a5fa",
      lessons: [
        {
          id: "u6l1",
          title: "INNER JOIN",
          icon: "🤝",
          minutes: 8,
          tagline: "هات الصفوف اللي لها تطابق في الجدولين… بس.",
          blocks: [
            { type: "prose", html: "<p><b>JOIN</b> بيجمع صفوف من جدولين بناءً على شرط في <b>ON</b>. الـ <b>INNER JOIN</b> بيرجع الصفوف اللي لها <b>تطابق</b> في الجدولين فقط. أي صف من غير تطابق بيتشال من النتيجة.</p>" },
            { type: "code", title: "INNER JOIN", code: "SELECT c.name AS customer_name,\n       o.id   AS order_id,\n       o.total\nFROM customers AS c\nINNER JOIN orders AS o\n    ON o.customer_id = c.id\nORDER BY o.id;" },
            { type: "prose", html: "<p>لاحظ استخدام <b>Aliases</b>: <code>customers AS c</code> و<code>orders AS o</code>. ده بيختصر الكتابة ويمنع الغموض لما يكون فيه أعمدة بنفس الاسم زي <code>id</code>. وشرط الربط <code>o.customer_id = c.id</code> هو اللي بيحدد العلاقة.</p>" },
            { type: "callout", kind: "warn", title: "لو نسيت ON", html: "من غير شرط ربط، هتحصل <b>Cartesian Product</b> — كل صف من الأول مع كل صف من التاني. الأرقام بتنفجر بسرعة، وده غالبًا مش المطلوب." },
            { type: "prose", html: "<p>العملاء اللي معندهمش أوردرات مش هيظهروا في INNER JOIN. لو محتاجهم، استخدم LEFT JOIN.</p>" }
          ],
          quiz: [
            { q: "INNER JOIN بيرجع إيه؟", options: ["الصفوف المتطابقة في الجدولين فقط", "كل صفوف الجدول الشمال", "كل صفوف الجدول اليمين", "كل الصفوف من غير تطابق"], answer: 0, explain: "INNER = تقاطع الجدولين، الصفوف اللي لها match." },
            { q: "إيه وظيفة شرط ON؟", options: ["تحديد علاقة الربط بين الجدولين", "ترتيب النتيجة", "تجميع الصفوف", "حذف الجدول"], answer: 0, explain: "ON بيحدد الأعمدة اللي بتتطابق، زي o.customer_id = c.id." },
            { q: "لو حذفت ON، هيحصل إيه؟", options: ["Cartesian Product", "خطأ دائمًا", "نفس النتيجة", "مفيش بيانات"], answer: 0, explain: "كل صف مع كل صف، وده بيضاعف النتائج بشكل خطير." }
          ]
        },
        {
          id: "u6l2",
          title: "LEFT و RIGHT و FULL JOIN",
          icon: "🌗",
          minutes: 9,
          tagline: "خليك محتفظ بصفوف من غير تطابق… وNULL يوضح الأماكن الفاضية.",
          blocks: [
            { type: "table", head: ["النوع", "بيرجع", "الفكرة"], rows: [
              ["INNER JOIN", "المتطابق فقط", "التقاطع"],
              ["LEFT JOIN", "كل الشمال + المتطابق من اليمين", "غير المتطابق يمين = NULL"],
              ["RIGHT JOIN", "كل اليمين + المتطابق من الشمال", "غير المتطابق شمال = NULL"],
              ["FULL OUTER JOIN", "كل الصفوف من الاتجاهين", "أي غير متطابق = NULL"]
            ]},
            { type: "code", title: "كل العملاء حتى اللي معندهمش أوردر", code: "SELECT c.name, o.id AS order_id\nFROM customers AS c\nLEFT JOIN orders AS o\n    ON o.customer_id = c.id\nORDER BY c.name;" },
            { type: "prose", html: "<p>في LEFT JOIN، العميل اللي معندوش أوردر هيظهر مرة واحدة بقيمة <code>NULL</code> في أعمدة الأوردر. لو عايز تجيب اللي معندهمش أوردرات بس:</p>" },
            { type: "code", title: "العملاء بدون أوردرات", code: "SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o\n    ON o.customer_id = c.id\nWHERE o.id IS NULL;" },
            { type: "callout", kind: "tip", title: "مشهد سريع", html: "تخيل جدولين: العملاء والأوردرات. INNER = اللي اشتروا بس. LEFT = كل العملاء حتى اللي لسه. RIGHT = كل الأوردرات حتى لو العميل مش موجود. FULL = الاتنين." },
            { type: "callout", kind: "warn", title: "شرط في WHERE ممكن يلغي LEFT", html: "لو حطيت شرط على جدول اليمين في WHERE زي <code>o.status = 'Delivered'</code>، الصفوف اللي ملهاش أوردر هتتشال. حط الشرط في ON لو عايز تحتفظ بالشمال." }
          ],
          quiz: [
            { q: "أي JOIN بترجع كل العملاء حتى اللي معندهمش أوردرات؟", options: ["LEFT JOIN", "INNER JOIN", "RIGHT JOIN", "CROSS JOIN"], answer: 0, explain: "LEFT JOIN بيحتفظ بكل صفوف الجدول الشمال ويحط NULL في اليمين لو مفيش تطابق." },
            { q: "FULL OUTER JOIN بيرجع إيه؟", options: ["كل الصفوف من الجدولين", "المتطابق فقط", "الشمال فقط", "اليمين فقط"], answer: 0, explain: "FULL = LEFT + RIGHT، وبيحط NULL في الجانب اللي مش متطابق." },
            { q: "إزاي تجيب العملاء اللي معندهمش أوردرات؟", options: ["LEFT JOIN + WHERE o.id IS NULL", "INNER JOIN", "RIGHT JOIN فقط", "CROSS JOIN"], answer: 0, explain: "LEFT JOIN بيرجعهم بـ NULL، وWHERE o.id IS NULL بيفلترهم." }
          ]
        },
        {
          id: "u6l3",
          title: "JOIN أكتر من جدولين",
          icon: "🧱",
          minutes: 8,
          tagline: "سلسلة JOINs: عميل ← أوردر ← تفاصيل ← منتج.",
          blocks: [
            { type: "prose", html: "<p>تقدر تربط أكثر من جدولين في استعلام واحد. كل JOIN بيضيف جدول وشرط ON. الترتيب مهم للقراءة، لكن SQL بتبني الخطة بنفسها.</p>" },
            { type: "code", title: "تقرير أوردرات كامل", code: "SELECT\n    c.name        AS customer_name,\n    o.id          AS order_id,\n    p.name        AS product_name,\n    od.quantity,\n    od.unit_price,\n    od.quantity * od.unit_price AS line_total\nFROM orders AS o\nINNER JOIN customers AS c\n    ON c.id = o.customer_id\nINNER JOIN order_details AS od\n    ON od.order_id = o.id\nINNER JOIN products AS p\n    ON p.id = od.product_id\nORDER BY o.id, p.name;" },
            { type: "prose", html: "<p>الفكرة: الأوردر بيشاور على العميل، وتفاصيل الأوردر بتشاور على الأوردر والمنتج. كل JOIN بيكمل الصورة. لو حرفت نوع JOIN، ممكن تفقد صفوف أو تظهرها بـ NULL.</p>" },
            { type: "callout", kind: "tip", title: "ابدأ من الجدول المحوري", html: "في التقارير، ابدأ من <code>orders</code> أو <code>order_details</code> لأنه قلب العملية، وبعدها اضم الجداول اللي حواليه." }
          ],
          quiz: [
            { q: "لربط orders → order_details → products، محتاج كام JOIN؟", options: ["2", "1", "3", "0"], answer: 0, explain: "JOIN واحد لorder_details وواحد للمنتجات = 2." },
            { q: "أي جدول بيربط الأوردر بالمنتج؟", options: ["order_details", "customers", "categories", "employees"], answer: 0, explain: "order_details فيه order_id وproduct_id، فهو جدول الربط." },
            { q: "لو عايز كل الأوردرات حتى اللي ملهاش تفاصيل، تستخدم؟", options: ["LEFT JOIN order_details", "INNER JOIN order_details", "CROSS JOIN", "DELETE"], answer: 0, explain: "LEFT JOIN بيحتفظ بالأوردر ويحط NULL في التفاصيل لو مش موجودة." }
          ]
        },
        {
          id: "u6l4",
          title: "Subqueries",
          icon: "🪆",
          minutes: 9,
          tagline: "استعلام جوه استعلام: لما معلومة صغيرة تحدد نتيجة كبيرة.",
          blocks: [
            { type: "prose", html: "<p><b>Subquery</b> استعلام جوا استعلام تاني. بنستخدمه لما محتاجين بيانات من جدول، لكن الشرط بيعتمد على معلومة من جدول آخر. النوعين الأساسيين:</p><ul><li><b>Scalar Subquery:</b> بيرجع قيمة واحدة.</li><li><b>Multi-valued Subquery:</b> بيرجع عمود قيم، وبيتستخدم مع <code>IN</code>.</li></ul>" },
            { type: "code", title: "Scalar Subquery", code: "-- المنتجات الأغلى من متوسط السعر\nSELECT name, price\nFROM products\nWHERE price > (\n    SELECT AVG(price) FROM products\n);" },
            { type: "code", title: "Multi-valued Subquery", code: "-- منتجات الأقسام الإلكترونية والرياضية\nSELECT name, price\nFROM products\nWHERE category_id IN (\n    SELECT id\n    FROM categories\n    WHERE name IN (N'Electronics', N'Sports')\n);" },
            { type: "prose", html: "<p><b>Self-contained Subquery</b> مستقل وبيتنفذ لوحده. أما <b>Correlated Subquery</b> فبيعتمد على صف من الاستعلام الخارجي وبيتنفذ لكل صف — هنشوفه في الدرس الجاي.</p>" },
            { type: "callout", kind: "tip", title: "Subquery ولا JOIN؟", html: "لو محتاج تعرض أعمدة من الجدول التاني، JOIN غالبًا أوضح. لو محتاج بس قيمة/قائمة للفلترة، Subquery ممكن يكون أبسط. جرّب الاتنين وقارن الخطة عند الحاجة." }
          ],
          quiz: [
            { q: "Scalar Subquery بيرجع إيه؟", options: ["قيمة واحدة", "جدول كامل", "أكثر من عمود", "لا شيء"], answer: 0, explain: "Scalar = قيمة واحدة، وبيتستخدم في المقارنات." },
            { q: "Multi-valued Subquery بيتستخدم مع أي معامل؟", options: ["IN", "=", "BETWEEN", "LIKE"], answer: 0, explain: "لأنه بيرجع قائمة قيم، فبنستخدم IN (أو NOT IN)." },
            { q: "لو الـ Subquery رجع صفوف أكتر من المتوقع في مقارنة =، يحصل إيه؟", options: ["خطأ لأن = يتوقع قيمة واحدة", "بياخد أول قيمة", "بيجمع القيم", "بيشتغل عادي"], answer: 0, explain: "المقارنة = تحتاج Scalar. لو رجع أكثر من صف، الخطأ بيظهر." }
          ]
        },
        {
          id: "u6l5",
          title: "Correlated Subqueries و EXISTS",
          icon: "🔍",
          minutes: 9,
          tagline: "استعلام بيتنفذ لكل صف… واختبار وجود سريع بـ EXISTS.",
          blocks: [
            { type: "prose", html: "<p><b>Correlated Subquery</b> بيشاور على عمود من الاستعلام الخارجي، فبيتنفذ مرة لكل صف خارجي. مثال: هات آخر أوردر لكل موظف.</p>" },
            { type: "code", title: "Correlated Subquery", code: "SELECT o1.id, o1.empid, o1.orderdate\nFROM orders AS o1\nWHERE o1.orderdate = (\n    SELECT MAX(o2.orderdate)\n    FROM orders AS o2\n    WHERE o2.empid = o1.empid\n)\nORDER BY o1.empid;" },
            { type: "prose", html: "<p><b>EXISTS</b> اختبار وجود: بيرجع True لو الـ Subquery رجّع صف واحد على الأقل، وFalse لو مفيش. مش بيرجع البيانات نفسها، فمش مهم تكتب <code>SELECT *</code> ولا عمود معين.</p>" },
            { type: "code", title: "العملاء اللي عندهم أوردرات", code: "SELECT c.id, c.name\nFROM customers AS c\nWHERE EXISTS (\n    SELECT 1\n    FROM orders AS o\n    WHERE o.customer_id = c.id\n);\n\n-- والعكس: العملاء بدون أوردرات\nSELECT c.id, c.name\nFROM customers AS c\nWHERE NOT EXISTS (\n    SELECT 1\n    FROM orders AS o\n    WHERE o.customer_id = c.id\n);" },
            { type: "callout", kind: "note", title: "EXISTS vs IN", html: "EXISTS بيتوقف عند أول صف مطابق، وممكن يكون أسرع مع الجداول الكبيرة. IN مناسب للقوائم الصغيرة. دائمًا اختبر الأداء على بياناتك." }
          ],
          quiz: [
            { q: "Correlated Subquery بيعتمد على إيه؟", options: ["صف من الاستعلام الخارجي", "جدول مؤقت", "نتيجة ORDER BY", "قيمة ثابتة"], answer: 0, explain: "بيشاور على عمود من الخارجي وبيتنفذ لكل صف." },
            { q: "EXISTS بيرجع إيه؟", options: ["True أو False", "كل الصفوف", "عدد الصفوف", "قيمة واحدة"], answer: 0, explain: "EXISTS اختبار وجود فقط، مش بيرجع بيانات." },
            { q: "عايز العملاء بدون أوردرات بأسلوب EXISTS. تستخدم؟", options: ["NOT EXISTS", "EXISTS", "IN فقط", "LEFT JOIN دائمًا"], answer: 0, explain: "NOT EXISTS بيتحقق إن مفيش صف مطابق." }
          ]
        }
      ]
    },

    /* ================= UNIT 7 ================= */
    {
      id: "u7",
      title: "Functions و SP و Set Operators",
      subtitle: "دوال جاهزة، إجراءات مخزنة، وعمليات على مجموعات النتائج.",
      icon: "⚙️",
      color: "#c084fc",
      lessons: [
        {
          id: "u7l1",
          title: "SQL Functions: إيه هي؟",
          icon: "🧪",
          minutes: 6,
          tagline: "بلوك كود بياخد مدخلات ويرجع قيمة أو جدول.",
          blocks: [
            { type: "prose", html: "<p><b>Function</b> في SQL بلوك كود: بياخد <b>Input Parameters</b>، بيعمل معالجة/حساب، ويرجع <b>قيمة واحدة (Scalar)</b> أو <b>جدول (Table)</b>. فيه نوعين:</p><ul><li><b>Built-in Functions:</b> جاهزة من SQL Server زي UPPER وLEN وGETDATE.</li><li><b>User-Defined Functions (UDF):</b> انت اللي بتكتبها.</li></ul>" },
            { type: "code", title: "دوال جاهزة", code: "SELECT UPPER(N'hello')       AS upper_name,   -- HELLO\n       LEN(N'hello')         AS name_length,  -- 5\n       GETDATE()             AS now_time;\n\nSELECT name, LEN(name) AS name_length\nFROM customers;" },
            { type: "callout", kind: "tip", title: "Function vs Stored Procedure", html: "الدالة بترجع قيمة وبتتستخدم جوه SELECT غالبًا. الـ Stored Procedure بتعمل خطوات وأوامر متعددة، وبتتنفذ بـ EXEC، ومش لازم ترجع قيمة." }
          ],
          quiz: [
            { q: "Function بترجع إيه؟", options: ["قيمة Scalar أو Table", "دايمًا جدول", "دايمًا نص", "مفيش قيمة"], answer: 0, explain: "فيه Scalar Functions وفيه Table-Valued Functions." },
            { q: "أي نوع Function جاهز في SQL Server؟", options: ["Built-in", "User-Defined", "Stored", "Trigger"], answer: 0, explain: "UPPER وLEN وGETDATE دوال مدمجة (Built-in)." },
            { q: "إيه الفرق الأساسي بين Function وStored Procedure؟", options: ["Function بترجع قيمة وبتتستخدم جوه استعلام، والإجراء بينفّذ خطوات ومش لازم يرجع قيمة", "مفيش فرق خالص", "الإجراء بيشتغل في SELECT بس", "Function ملهاش Parameters"], answer: 0, explain: "الدالة بترجع قيمة أو جدول وبتتستخدم في SELECT، أما الإجراء (SP) فبينفّذ مجموعة خطوات بـ EXEC." }
          ]
        },
        {
          id: "u7l2",
          title: "String و Date Functions + UDF",
          icon: "✂️",
          minutes: 9,
          tagline: "نظّف النصوص، قصّها، بدّلها… واكتب دالتك الخاصة.",
          blocks: [
            { type: "table", head: ["الدالة", "بتعمل إيه", "مثال"], rows: [
              ["UPPER / LOWER", "تحويل الحالة", "UPPER('ali') → ALI"],
              ["LEN", "عدد الحروف", "LEN('Ali') → 3"],
              ["LEFT / RIGHT", "أول/آخر عدد حروف", "LEFT('Hello',2) → He"],
              ["SUBSTRING", "جزء من النص", "SUBSTRING('Hello',2,3) → ell"],
              ["REPLACE", "استبدال", "REPLACE('a-b','-','_') → a_b"],
              ["TRIM", "إزالة المسافات", "TRIM('  Ali  ') → Ali"],
              ["CONCAT", "دمج نصوص", "CONCAT('A',' ','B') → A B"]
            ]},
            { type: "code", title: "تنظيف بيانات", code: "SELECT\n    TRIM(name)                    AS clean_name,\n    UPPER(LEFT(name, 1)) +\n        LOWER(SUBSTRING(name, 2, 100)) AS formatted_name,\n    REPLACE(phone, ' ', '')       AS clean_phone\nFROM customers;" },
            { type: "prose", html: "<p><b>User-Defined Scalar Function</b> بترجع قيمة واحدة:</p>" },
            { type: "code", title: "دالة حساب الضريبة", code: "CREATE FUNCTION dbo.CalcTax (@price DECIMAL(10,2))\nRETURNS DECIMAL(10,2)\nAS\nBEGIN\n    RETURN @price * 0.14;\nEND;\nGO\n\nSELECT name, price, dbo.CalcTax(price) AS tax\nFROM products;" },
            { type: "prose", html: "<p>وفي <b>Table-Valued Function</b> بترجع جدول، وبتتستخدم في FROM كأنها جدول. اختر النوع حسب هل محتاج قيمة واحدة ولا مجموعة صفوف.</p>" },
            { type: "callout", kind: "warn", title: "الأداء", html: "استخدام دالة على عمود في WHERE ممكن يمنع استخدام الـ Index. خلي الحسابات على الثابت أو استخدم عمود محسوب مفهرس عند الحاجة." }
          ],
          quiz: [
            { q: "أي دالة بترجع أول 3 حروف؟", options: ["LEFT(text, 3)", "RIGHT(text, 3)", "LEN(text, 3)", "TRIM(text, 3)"], answer: 0, explain: "LEFT بترجع أول عدد محدد من الحروف." },
            { q: "SUBSTRING('Hello', 2, 3) بترجع إيه؟", options: ["ell", "Hel", "llo", "lo"], answer: 0, explain: "البداية من الحرف 2 (e) وطول 3 = ell." },
            { q: "UDF نوعين: Scalar و؟", options: ["Table-Valued", "Stored", "Trigger", "View"], answer: 0, explain: "User-Defined Functions: Scalar (قيمة) وTable-Valued (جدول)." }
          ]
        },
        {
          id: "u7l3",
          title: "Stored Procedures",
          icon: "📜",
          minutes: 9,
          tagline: "سكربت SQL محفوظ… أسرع وأكثر أمانًا وقابل لإعادة الاستخدام.",
          blocks: [
            { type: "prose", html: "<p><b>Stored Procedure (SP)</b> مجموعة أوامر SQL محفوظة في الداتابيز وبتتنفذ بنداء واحد. مميزاتها: أسرع (خطة تنفيذ محفوظة)، أكثر أمانًا (صلاحيات محددة)، قابلة لإعادة الاستخدام، وبتدعم Parameters وLogic وIF وLoops وTransactions.</p>" },
            { type: "code", title: "إنشاء SP بسيطة", code: "CREATE PROCEDURE dbo.GetProductsByCategory\n    @CategoryID INT\nAS\nBEGIN\n    SELECT id, name, price\n    FROM products\n    WHERE category_id = @CategoryID\n    ORDER BY price DESC;\nEND;\nGO\n\nEXEC dbo.GetProductsByCategory @CategoryID = 1;" },
            { type: "prose", html: "<p><b>Output Parameter</b> بيسمح للـ Procedure ترجع قيمة للمتصل، غير Result Set:</p>" },
            { type: "code", title: "Output Parameter", code: "CREATE PROCEDURE dbo.GetProductCount\n    @CategoryID INT,\n    @Total INT OUTPUT\nAS\nBEGIN\n    SELECT @Total = COUNT(*)\n    FROM products\n    WHERE category_id = @CategoryID;\nEND;\nGO\n\nDECLARE @count INT;\nEXEC dbo.GetProductCount @CategoryID = 1, @Total = @count OUTPUT;\nSELECT @count AS product_count;" },
            { type: "steps", items: [
              { title: "CREATE PROCEDURE", text: "اكتب الاسم والـ Parameters والجسم." },
              { title: "EXEC", text: "نفّذها مع تمرير القيم." },
              { title: "OUTPUT", text: "لو محتاج قيمة راجعة، عرّفها OUTPUT واستقبلها في متغير." }
            ]},
            { type: "callout", kind: "tip", title: "SP ولا كود في التطبيق؟", text: "", html: "الاتنين لهم مكان. SP مفيد للأمان وتقليل نقل البيانات وتوحيد المنطق. لكن متخليش كل حاجة SP لمجرد إنها ممكنة — التوازن مهم." }
          ],
          quiz: [
            { q: "بأي أمر بننفذ Stored Procedure؟", options: ["EXEC", "CALL فقط", "RUN", "SELECT"], answer: 0, explain: "في SQL Server بنستخدم EXEC (أو EXECUTE). CALL في قواعد بيانات تانية." },
            { q: "Output Parameter بيستخدم لإيه؟", options: ["إرجاع قيمة من الإجراء للمتصل", "طباعة النتيجة", "حذف الجدول", "تعديل الهيكل"], answer: 0, explain: "بيسمح للـ SP ترجع قيمة محددة عبر متغير OUTPUT." },
            { q: "أي ميزة من دول مش من مزايا SP؟", options: ["إنها بتلغي الحاجة لـ SQL", "الأمان", "إعادة الاستخدام", "سرعة التنفيذ"], answer: 0, explain: "SP مكتوبة بـ SQL أصلًا، وبتنظمها مش بتلغيها." }
          ]
        },
        {
          id: "u7l4",
          title: "UNION و UNION ALL",
          icon: "➕",
          minutes: 7,
          tagline: "اجمع نتيجتين فوق بعض… مع أو بدون تكرار.",
          blocks: [
            { type: "prose", html: "<p><b>Set Operators</b> بتشتغل على مجموعتين نتيجة. الشرط الأساسي: نفس عدد الأعمدة وأنواع متوافقة. <b>UNION</b> بتجمع وبتشيل التكرار، <b>UNION ALL</b> بتجمع كل الصفوف زي ما هي.</p>" },
            { type: "code", title: "UNION vs UNION ALL", code: "-- بدون تكرار\nSELECT country, city FROM employees\nUNION\nSELECT country, city FROM customers;\n\n-- كل الصفوف (أسرع)\nSELECT country, city FROM employees\nUNION ALL\nSELECT country, city FROM customers;" },
            { type: "table", head: ["المعامل", "التكرار", "ملاحظة"], rows: [
              ["UNION", "بيشيل المكرر", "أبطأ شوية بسبب الفرز"],
              ["UNION ALL", "بيحتفظ بالكل", "أسرع، استخدمه لو التكرار مقبول"]
            ]},
            { type: "callout", kind: "warn", title: "ORDER BY مرة واحدة", html: "ممنوع تحط ORDER BY جوه كل استعلام فرعي. ORDER BY بيتكتب <b>مرة واحدة في آخر النتيجة</b> كلها. وترتيب الأعمدة لازم يكون متطابق." },
            { type: "prose", html: "<p>UNION بتعتبر NULL = NULL عند المقارنة، فلو صف فيه NULL في نفس الأعمدة، بيتعامل كتكرار ويتشال.</p>" }
          ],
          quiz: [
            { q: "أي معامل بيحتفظ بالصفوف المكررة؟", options: ["UNION ALL", "UNION", "INTERSECT", "EXCEPT"], answer: 0, explain: "UNION ALL بترجع كل الصفوف، وUNION بتشيل المكرر." },
            { q: "شرط استخدام UNION إيه؟", options: ["نفس عدد الأعمدة وأنواع متوافقة", "نفس أسماء الجداول", "نفس الـ Primary Key", "مفيش شروط"], answer: 0, explain: "المجموعتين لازم يكونوا متوافقين في عدد الأعمدة والأنواع." },
            { q: "ORDER BY في UNION بيتكتب فين؟", options: ["آخر الاستعلام كله", "جوه كل استعلام", "قبل UNION", "مش مسموح"], answer: 0, explain: "ORDER BY بيتطبق على النتيجة النهائية، مش على المدخلات." }
          ]
        },
        {
          id: "u7l5",
          title: "INTERSECT و EXCEPT",
          icon: "🔀",
          minutes: 7,
          tagline: "المشترك بين المجموعتين… أو اللي في واحدة بس.",
          blocks: [
            { type: "prose", html: "<p><b>INTERSECT</b> بترجع الصفوف المشتركة في المجموعتين. <b>EXCEPT</b> بترجع الصفوف اللي في المجموعة الأولى <b>ومش موجودة</b> في الثانية — الترتيب هنا مهم!</p>" },
            { type: "code", title: "INTERSECT", code: "-- مدن موجودة عند الموظفين والعملاء\nSELECT city FROM employees\nINTERSECT\nSELECT city FROM customers;" },
            { type: "code", title: "EXCEPT", code: "-- مدن عند الموظفين ومش عند العملاء\nSELECT city FROM employees\nEXCEPT\nSELECT city FROM customers;\n\n-- لو عكسنا الترتيب النتيجة تتغير\nSELECT city FROM customers\nEXCEPT\nSELECT city FROM employees;" },
            { type: "table", head: ["المعامل", "النتيجة"], rows: [
              ["A UNION B", "كل الصفوف (بدون تكرار)"],
              ["A INTERSECT B", "المشترك فقط"],
              ["A EXCEPT B", "في A وليس في B"]
            ]},
            { type: "callout", kind: "tip", title: "فكر بالدوائر", html: "UNION = الدائرتين مع بعض. INTERSECT = التقاطع. EXCEPT = الجزء اللي في دا ومش في دا. ارسمها دماغيًا وكل حاجة تبقى واضحة." }
          ],
          quiz: [
            { q: "INTERSECT بترجع إيه؟", options: ["الصفوف المشتركة", "كل الصفوف", "صفوف A فقط", "صفوف B فقط"], answer: 0, explain: "INTERSECT = التقاطع بين المجموعتين." },
            { q: "A EXCEPT B بترجع إيه؟", options: ["صفوف في A ومش في B", "صفوف في B ومش في A", "المشترك", "كل الصفوف"], answer: 0, explain: "EXCEPT بترجع الفرق، والترتيب مهم." },
            { q: "لو عكسنا ترتيب EXCEPT، النتيجة؟", options: ["ممكن تتغير", "نفس النتيجة دايمًا", "خطأ", "ترجع كل الصفوف"], answer: 0, explain: "A EXCEPT B مش نفس B EXCEPT A." }
          ]
        },
        {
          id: "u7l6",
          title: "Table Expressions",
          icon: "🧾",
          minutes: 7,
          tagline: "Derived Table وCTE: استعلام مؤقت بشكل أوضح وأسهل قراءة.",
          blocks: [
            { type: "prose", html: "<p><b>Table Expression</b> طريقة لاستخدام نتيجة استعلام كأنها جدول مؤقت جوه استعلام أكبر. أشهر شكلين:</p><ul><li><b>Derived Table:</b> Subquery في <code>FROM</code>.</li><li><b>CTE (Common Table Expression):</b> <code>WITH name AS (...)</code> — أوضح وأسهل في القراءة، وممكن تتكرر.</li></ul>" },
            { type: "code", title: "Derived Table", code: "SELECT category_id, avg_price\nFROM (\n    SELECT category_id, AVG(price) AS avg_price\n    FROM products\n    GROUP BY category_id\n) AS category_stats\nWHERE avg_price > 100;" },
            { type: "code", title: "CTE", code: "WITH category_stats AS (\n    SELECT category_id, AVG(price) AS avg_price\n    FROM products\n    GROUP BY category_id\n)\nSELECT *\nFROM category_stats\nWHERE avg_price > 100;" },
            { type: "prose", html: "<p>الـ CTE بيخلي الاستعلام المعقد أسهل في القراءة والصيانة، وبيتنفذ في نطاق الاستعلام اللي بعده. مش View دائم — ده مؤقت للاستعلام فقط.</p>" },
            { type: "callout", kind: "tip", title: "امتى أستخدمه؟", html: "لما تلاقي Subquery متداخل كتير أو بتكرر نفس الحساب. سمّي الـ CTE باسم معبر، وهتلاقي الاستعلام بقى يحكي قصة." }
          ],
          quiz: [
            { q: "CTE بيبدأ بأي كلمة؟", options: ["WITH", "SELECT", "CREATE", "FROM"], answer: 0, explain: "الصيغة: WITH cte_name AS (query) SELECT ..." },
            { q: "Derived Table بيتحط فين؟", options: ["جوه FROM كأنه جدول", "جوه ORDER BY", "جوه VALUES", "بعد GO"], answer: 0, explain: "Subquery في FROM مع Alias، وبيتعامل كجدول مؤقت." },
            { q: "CTE دائم ولا مؤقت؟", options: ["مؤقت للاستعلام", "دائم زي الجدول", "View دائم", "Index"], answer: 0, explain: "CTE موجود في نطاق الاستعلام اللي بعده فقط." }
          ]
        },
        {
          id: "u7l7",
          title: "Soft Delete",
          icon: "🪶",
          minutes: 8,
          tagline: "علّم السجل كمحذوف… من غير ما تشيله من الداتابيز.",
          blocks: [
            { type: "prose", html: "<p><b>Soft Delete</b> معناه تعليم السجل إنه «محذوف» بدل حذفه فعليًا. الصف بيفضل في الجدول، لكن الاستعلامات بتتجاهله. ده عكس <b>Hard Delete</b> اللي بيمسح الصف نهائيًا.</p>" },
            { type: "facts", items: [
              { b: "استرجاع سهل", s: "تقدر ترجع السجل بتغيير Flag." },
              { b: "تاريخ ومراجعة", s: "بيحتفظ بالسجل لأغراض Audit." },
              { b: "مشاكل أقل مع FK", s: "مش بتكسر العلاقات المرجعية." },
              { b: "أمان", s: "بيقلل خطر الحذف بالغلط." }
            ]},
            { type: "steps", items: [
              { title: "أضف عمود IsDeleted", text: "BIT DEFAULT 0، وممكن تضيف DeletedAt." },
              { title: "استخدم UPDATE بدل DELETE", text: "UPDATE ... SET IsDeleted = 1 WHERE id = ..." },
              { title: "فلتر دايمًا", text: "WHERE IsDeleted = 0 في كل استعلامات القراءة." },
              { title: "للاسترجاع", text: "UPDATE ... SET IsDeleted = 0 WHERE id = ..." }
            ]},
            { type: "code", title: "التطبيق", code: "ALTER TABLE customers\nADD IsDeleted BIT NOT NULL DEFAULT 0,\n    DeletedAt DATETIME2 NULL;\n\n-- حذف ناعم\nUPDATE customers\nSET IsDeleted = 1, DeletedAt = SYSDATETIME()\nWHERE id = 4;\n\n-- قراءة فقط غير المحذوف\nSELECT * FROM customers\nWHERE IsDeleted = 0;\n\n-- استرجاع\nUPDATE customers\nSET IsDeleted = 0, DeletedAt = NULL\nWHERE id = 4;" },
            { type: "callout", kind: "warn", title: "مش سحر", html: "لازم تفتكر الفلتر في كل استعلام، أو تعمل View يفلتر تلقائيًا. كمان الـ Unique Constraints ممكن تتعارض مع السجلات المحذوفة — فكر في الحل المناسب." }
          ],
          quiz: [
            { q: "Soft Delete بيعمل إيه؟", options: ["بيعلّم السجل كمحذوف ويسيبه", "بيمسح الصف نهائيًا", "بيحذف الجدول", "بيوقف الداتابيز"], answer: 0, explain: "الصف بيفضل موجود مع Flag، والاستعلامات بتتجاهله." },
            { q: "بأي أمر بنفذ Soft Delete؟", options: ["UPDATE", "DELETE", "DROP", "TRUNCATE"], answer: 0, explain: "بنغير IsDeleted = 1 بدل مسح الصف." },
            { q: "ليه بنفلتر WHERE IsDeleted = 0؟", options: ["عشان نستبعد السجلات المحذوفة من النتائج", "عشان نسرع الحذف", "عشان نمنع التعديل", "مفيش سبب"], answer: 0, explain: "من غير الفلتر هتظهر سجلات المفروض متعاملة كمحذوفة." }
          ]
        }
      ]
    },

    /* ================= UNIT 8 ================= */
    {
      id: "u8",
      title: "المشروع والمراجعة",
      subtitle: "طبّق كل حاجة على متجر إلكتروني… وراجع قبل التسليم.",
      icon: "🚀",
      color: "#fb923c",
      lessons: [
        {
          id: "u8l1",
          title: "مشروع الطالب: متجر إلكتروني",
          icon: "🛒",
          minutes: 10,
          tagline: "صمم ونفّذ قاعدة بيانات كاملة من الصفر.",
          blocks: [
            { type: "prose", html: "<p>المشروع النهائي: قاعدة بيانات لمتجر إلكتروني. المطلوب يغطي التصميم، الإنشاء، العلاقات، البيانات، والاستعلامات.</p>" },
            { type: "steps", items: [
              { title: "ارسم ERD", text: "كيانات: Customers, Products, Categories, Orders, OrderDetails, Employees. حدد الخصائص والعلاقات." },
              { title: "أنشئ الجداول", text: "أنواع مناسبة، Primary Keys، Foreign Keys، قيود NOT NULL / UNIQUE / CHECK." },
              { title: "أدخل بيانات تجريبية", text: "3 عملاء على الأقل، 5 منتجات، 3 أوردرات وتفاصيلها." },
              { title: "اكتب استعلامات", text: "تقرير أوردرات، أفضل العملاء، متوسط الأسعار لكل قسم، منتجات بدون أوردرات، تقرير شهري." },
              { title: "أضف Soft Delete", text: "عمود IsDeleted للعملاء، وفلتر الاستعلامات، وجرّب الاسترجاع." }
            ]},
            { type: "erd" },
            { type: "code", title: "نموذج استعلام تقرير", code: "SELECT\n    c.name           AS customer_name,\n    COUNT(DISTINCT o.id) AS orders_count,\n    SUM(od.quantity * od.unit_price) AS total_spent\nFROM customers AS c\nLEFT JOIN orders AS o\n    ON o.customer_id = c.id\nLEFT JOIN order_details AS od\n    ON od.order_id = o.id\nWHERE c.IsDeleted = 0\nGROUP BY c.id, c.name\nORDER BY total_spent DESC;" },
            { type: "callout", kind: "tip", title: "التسليم مش بس كود", html: "ارفق ERD، وسكربت الإنشاء، وبيانات تجريبية، و5-10 استعلامات مع وصف لكل واحد. التنظيم بيفرق في التقييم." }
          ],
          quiz: [
            { q: "أول خطوة في المشروع؟", options: ["تحليل الكيانات ورسم ERD", "كتابة INSERT", "تنسيق الألوان", "حذف الجداول"], answer: 0, explain: "التصميم الأول، بعدها التنفيذ." },
            { q: "العلاقة بين الأوردر والمنتج بتحتاج إيه؟", options: ["جدول وسيط OrderDetails", "عمود في المنتجات", "حذف أحد الجدولين", "مفتاح أساسي مشترك"], answer: 0, explain: "M:N بتتحول لجدول وسيط فيه المفتاحين." },
            { q: "مشروع سليم لازم يحتوي على؟", options: ["ERD + جداول + بيانات + استعلامات", "جداول فقط", "استعلامات فقط", "صورة فقط"], answer: 0, explain: "المشروع المتكامل بيغطي التصميم والتنفيذ والاستعلامات." }
          ]
        },
        {
          id: "u8l2",
          title: "خريطة المراجعة النهائية",
          icon: "✅",
          minutes: 8,
          tagline: "كل اللي اتعلمته في صفحة واحدة… واختبر نفسك.",
          blocks: [
            { type: "table", head: ["الموضوع", "أهم حاجة تفتكرها"], rows: [
              ["RDBMS", "جداول + علاقات + SQL"],
              ["ERD", "Entity / Attribute / Relationship"],
              ["Keys", "PK فريد وغير NULL، FK بيربط"],
              ["Constraints", "NOT NULL / UNIQUE / CHECK / DEFAULT / FK"],
              ["Data Types", "INT, DECIMAL, NVARCHAR, DATE/DATETIME2, BIT"],
              ["CRUD", "INSERT / SELECT / UPDATE / DELETE"],
              ["DDL", "CREATE / ALTER / DROP / TRUNCATE"],
              ["Filtering", "WHERE + BETWEEN/IN/LIKE/IS NULL"],
              ["Ordering", "ORDER BY + TOP / OFFSET FETCH"],
              ["Aggregates", "COUNT/SUM/AVG/MIN/MAX"],
              ["Grouping", "GROUP BY ثم HAVING"],
              ["Joins", "INNER / LEFT / RIGHT / FULL"],
              ["Subqueries", "Scalar / IN / Correlated / EXISTS"],
              ["Set Ops", "UNION / INTERSECT / EXCEPT"],
              ["SP & Functions", "EXEC / Parameters / Scalar vs Table"],
              ["Soft Delete", "IsDeleted + فلترة + استرجاع"]
            ]},
            { type: "prose", html: "<p><b>نصيحة أخيرة:</b> متحفظش الأوامر. افهم السؤال، ارسم الجداول، وحدد:</p><ol><li>مين الجداول؟</li><li>إيه العلاقات والمفاتيح؟</li><li>إيه الفلتر والترتيب؟</li><li>هل محتاج تجميع أو Join؟</li></ol><p>ولو غلطت، ده جزء من التعلم. ارجع للمختبر وجرّب تاني.</p>" },
            { type: "callout", kind: "tip", title: "اختبر نفسك", html: "افتح <b>الامتحان الشامل</b> أو أي لعبة من صفحة الألعاب. كل محاولة بتثبت المعلومة أكتر." }
          ],
          quiz: [
            { q: "أي ترتيب منطقي صحيح؟", options: ["WHERE → GROUP BY → HAVING → ORDER BY", "ORDER BY → WHERE → GROUP BY", "HAVING → WHERE → ORDER BY", "GROUP BY → WHERE → HAVING"], answer: 0, explain: "FROM ثم WHERE ثم GROUP BY ثم HAVING ثم SELECT ثم ORDER BY." },
            { q: "لتجميع المبيعات حسب الشهر، تحتاج؟", options: ["GROUP BY مع دالة تاريخ", "ORDER BY فقط", "DELETE", "UNION"], answer: 0, explain: "بتستخرج الشهر من التاريخ وتجمع عليه." },
            { q: "أي JOIN بيحافظ على كل صفوف الجدول الأساسي؟", options: ["LEFT JOIN", "INNER JOIN", "CROSS JOIN", "SELF JOIN"], answer: 0, explain: "LEFT JOIN بيحتفظ بكل صفوف الشمال." },
            { q: "الفرق بين UNION وUNION ALL؟", options: ["UNION يشيل التكرار وUNION ALL يحتفظ به", "العكس", "مفيش فرق", "UNION للجداول فقط"], answer: 0, explain: "UNION بيعمل DISTINCT ضمنيًا، وUNION ALL أسرع." },
            { q: "أفضل طريقة لاسترجاع سجل محذوف؟", options: ["Soft Delete + إعادة IsDeleted = 0", "استرجاع من الـ Log يدويًا", "إعادة إنشاء الداتابيز", "مفيش طريقة"], answer: 0, explain: "لو مطبق Soft Delete، الاسترجاع تحديث بسيط للـ Flag." }
          ]
        }
      ]
    }
  ],

  glossary: [
    { term: "RDBMS", ar: "نظام إدارة قواعد بيانات علائقية", def: "برنامج بيخزن البيانات في جداول مترابطة ويستخدم SQL لإدارتها.", ex: "SQL Server / MySQL" },
    { term: "Table", ar: "جدول", def: "كيان واحد بيتخزن في صفوف وأعمدة.", ex: "customers" },
    { term: "Row", ar: "صف / سجل", def: "سجل واحد داخل الجدول.", ex: "عميل واحد" },
    { term: "Column", ar: "عمود", def: "خاصية للكيان ولها نوع بيانات.", ex: "name NVARCHAR(100)" },
    { term: "Entity", ar: "كيان", def: "شيء له وجود مستقل وبيتحول لجدول في التصميم.", ex: "Product" },
    { term: "Attribute", ar: "خاصية", def: "وصف للكيان، وبيتحول لعمود.", ex: "price" },
    { term: "ERD", ar: "مخطط الكيانات والعلاقات", def: "رسم بيوضح الكيانات والعلاقات والخصائص قبل التنفيذ.", ex: "Customer — Order" },
    { term: "Primary Key", ar: "المفتاح الأساسي", def: "عمود أو أكثر يميز كل صف، فريد وغير NULL.", ex: "id" },
    { term: "Foreign Key", ar: "المفتاح الخارجي", def: "عمود بيشاور على PK في جدول تاني ويحافظ على التكامل المرجعي.", ex: "orders.customer_id" },
    { term: "Candidate Key", ar: "مفتاح مرشح", def: "عمود فريد ممكن يبقى مفتاح أساسي.", ex: "email / SSN" },
    { term: "Composite Key", ar: "مفتاح مركب", def: "مفتاح أساسي مكوّن من أكثر من عمود.", ex: "(order_id, product_id)" },
    { term: "Constraint", ar: "قيد", def: "قاعدة بتمنع إدخال بيانات غير صحيحة.", ex: "CHECK (price > 0)" },
    { term: "NOT NULL", ar: "غير فارغ", def: "قيد بيمنع ترك العمود بدون قيمة.", ex: "name NOT NULL" },
    { term: "UNIQUE", ar: "فريد", def: "قيد بيمنع تكرار القيم في العمود.", ex: "email UNIQUE" },
    { term: "CHECK", ar: "شرط تحقق", def: "قيد بيفرض شرطًا منطقيًا على القيمة.", ex: "salary BETWEEN 1000 AND 20000" },
    { term: "DEFAULT", ar: "قيمة افتراضية", def: "قيمة بتتحط تلقائيًا لو مفيش إدخال.", ex: "status DEFAULT 'New'" },
    { term: "Relationship", ar: "علاقة", def: "الرابط بين كيانين أو أكثر.", ex: "Customer — Order" },
    { term: "Cardinality", ar: "الحد الأقصى للعلاقة", def: "1:1 أو 1:N أو M:N.", ex: "Customer 1:N Orders" },
    { term: "Participation", ar: "المشاركة", def: "هل مشاركة الكيان إلزامية (Must) أم اختيارية (May).", ex: "Order Must Customer" },
    { term: "Degree", ar: "درجة العلاقة", def: "عدد الكيانات المشاركة: Unary/Binary/Ternary/N-ary.", ex: "Binary = 2" },
    { term: "Strong Entity", ar: "كيان قوي", def: "عنده مفتاح خاص ومستقل.", ex: "Customer" },
    { term: "Weak Entity", ar: "كيان ضعيف", def: "مش عنده مفتاح كامل ومعتمد على كيان مالك.", ex: "Dependent" },
    { term: "DDL", ar: "لغة تعريف البيانات", def: "أوامر الهيكل: CREATE / ALTER / DROP / TRUNCATE.", ex: "CREATE TABLE" },
    { term: "DML", ar: "لغة معالجة البيانات", def: "أوامر البيانات: INSERT / UPDATE / DELETE / SELECT.", ex: "INSERT INTO" },
    { term: "CRUD", ar: "إنشاء وقراءة وتعديل وحذف", def: "Create, Read, Update, Delete.", ex: "INSERT / SELECT / UPDATE / DELETE" },
    { term: "Query", ar: "استعلام", def: "طلب بيانات من الداتابيز بلغة SQL.", ex: "SELECT * FROM products" },
    { term: "JOIN", ar: "ربط الجداول", def: "دمج صفوف من جدولين بناءً على شرط.", ex: "INNER JOIN" },
    { term: "INNER JOIN", ar: "الربط الداخلي", def: "يرجع الصفوف المتطابقة في الجدولين فقط.", ex: "ON o.customer_id = c.id" },
    { term: "LEFT JOIN", ar: "الربط الأيسر", def: "يحتفظ بكل صفوف الجدول الشمال مع NULL عند عدم التطابق.", ex: "customers LEFT JOIN orders" },
    { term: "FULL JOIN", ar: "الربط الكامل", def: "يرجع كل الصفوف من الجدولين مع NULL في غير المتطابق.", ex: "FULL OUTER JOIN" },
    { term: "Subquery", ar: "استعلام فرعي", def: "استعلام داخل استعلام آخر.", ex: "WHERE price > (SELECT AVG(price)...)" },
    { term: "Correlated Subquery", ar: "استعلام فرعي مترابط", def: "بيعتمد على صف من الاستعلام الخارجي ويتنفذ لكل صف.", ex: "O2.empid = O1.empid" },
    { term: "EXISTS", ar: "اختبار الوجود", def: "يرجع True لو الاستعلام الفرعي رجع صفًا واحدًا على الأقل.", ex: "WHERE EXISTS (...)" },
    { term: "Aggregate Function", ar: "دالة تجميع", def: "تلخص صفوفًا في قيمة واحدة.", ex: "COUNT / SUM / AVG" },
    { term: "GROUP BY", ar: "التجميع", def: "تقسيم الصفوف لمجموعات لحساب Aggregate لكل مجموعة.", ex: "GROUP BY category_id" },
    { term: "HAVING", ar: "فلتر المجموعات", def: "شرط بيتطبق بعد التجميع.", ex: "HAVING COUNT(*) > 2" },
    { term: "ORDER BY", ar: "الترتيب", def: "ترتيب النتيجة تصاعديًا أو تنازليًا.", ex: "ORDER BY price DESC" },
    { term: "UNION", ar: "اتحاد", def: "جمع نتيجتين مع إزالة التكرار.", ex: "SELECT ... UNION SELECT ..." },
    { term: "INTERSECT", ar: "تقاطع", def: "الصفوف المشتركة بين نتيجتين.", ex: "A INTERSECT B" },
    { term: "EXCEPT", ar: "فرق", def: "صفوف في النتيجة الأولى وغير موجودة في الثانية.", ex: "A EXCEPT B" },
    { term: "Stored Procedure", ar: "إجراء مخزن", def: "سكربت SQL محفوظ بيتنفذ بـ EXEC ويدعم Parameters.", ex: "EXEC GetProducts @CategoryID = 1" },
    { term: "Function", ar: "دالة", def: "بلوك كود بيرجع قيمة أو جدول.", ex: "UPPER(name)" },
    { term: "Soft Delete", ar: "حذف ناعم", def: "تعليم السجل كمحذوف بدل مسحه فعليًا.", ex: "IsDeleted = 1" },
    { term: "NULL", ar: "لا قيمة", def: "غياب القيمة، وليس صفرًا أو نصًا فارغًا.", ex: "IS NULL" },
    { term: "IDENTITY", ar: "ترقيم تلقائي", def: "توليد قيمة رقمية متزايدة تلقائيًا.", ex: "IDENTITY(1,1)" },
    { term: "CTE", ar: "تعبير جدولي شائع", def: "نتيجة مؤقتة معرّفة بـ WITH قبل الاستعلام.", ex: "WITH stats AS (...)" },
    { term: "View", ar: "عرض", def: "استعلام محفوظ بيتعامل كجدول افتراضي.", ex: "CREATE VIEW active_customers AS ..." }
  ],

  examExtra: [
    { q: "عايز تخزن تاريخ إنشاء الحساب بالوقت بدقة عالية. أي نوع تختار؟", options: ["DATETIME2", "DATE", "TIME", "TIMESTAMP"], answer: 0, explain: "DATETIME2 بدقة عالية ومناسب للتاريخ والوقت معًا." },
    { q: "عميل عنده أوردرات كتير، وعايز تجيب كل العملاء حتى اللي معندهمش أوردر. تستخدم؟", options: ["LEFT JOIN من customers إلى orders", "INNER JOIN", "RIGHT JOIN من customers", "CROSS JOIN"], answer: 0, explain: "LEFT يحتفظ بكل العملاء ويضع NULL لغير المتطابق." },
    { q: "جدول products فيه 10 صفوف 3 منها description = NULL. COUNT(description) هترجع؟", options: ["7", "10", "3", "0"], answer: 0, explain: "COUNT(col) بتتجاهل NULL، فبتعد 7 قيم فقط." },
    { q: "أي استعلام يرجع الأقسام اللي فيها أكثر من 3 منتجات؟", options: ["GROUP BY category_id HAVING COUNT(*) > 3", "WHERE COUNT(*) > 3", "ORDER BY COUNT(*) > 3", "GROUP BY COUNT(*) > 3"], answer: 0, explain: "الفلتر على التجميع بيكون بـ HAVING بعد GROUP BY." },
    { q: "عايز تحذف كل بيانات جدول temp مع الاحتفاظ بهيكله وإعادة Identity. تستخدم؟", options: ["TRUNCATE TABLE temp", "DROP TABLE temp", "DELETE TABLE temp", "ALTER TABLE temp"], answer: 0, explain: "TRUNCATE بيفرغ البيانات ويعيد Identity ويسيب الهيكل." },
    { q: "أي جملة تحمي من إدخال قيمة غير موجودة في الجدول الأب؟", options: ["Foreign Key", "Default", "Check", "Unique"], answer: 0, explain: "FK بيمنع القيم اليتيمة ويحافظ على التكامل المرجعي." },
    { q: "عندك جدولين بنفس عدد الأعمدة، وعايز الصفوف المشتركة فقط. تستخدم؟", options: ["INTERSECT", "UNION", "EXCEPT", "UNION ALL"], answer: 0, explain: "INTERSECT بترجع التقاطع." },
    { q: "أي جملة بترجع آخر 5 أوردرات حسب التاريخ؟", options: ["SELECT TOP 5 * FROM orders ORDER BY order_date DESC", "SELECT * FROM orders LIMIT 5", "SELECT LAST 5 * FROM orders", "SELECT TOP order_date 5"], answer: 0, explain: "TOP 5 مع ORDER BY DESC، وLIMIT لغة محركات تانية." },
    { q: "إزاي تسترجع عميل اتحذف Soft Delete؟", options: ["UPDATE customers SET IsDeleted = 0 WHERE id = ...", "DELETE FROM customers WHERE id = ...", "DROP TABLE customers", "INSERT نفس العميل"], answer: 0, explain: "الاسترجاع تغيير الـ Flag إلى 0." },
    { q: "أي استعلام آمن لتعديل راتب موظف واحد؟", options: ["UPDATE employees SET salary = 9000 WHERE id = 5", "UPDATE employees SET salary = 9000", "DELETE FROM employees", "ALTER TABLE employees"], answer: 0, explain: "WHERE id = 5 بيحدد الصف المطلوب فقط." },
    { q: "الـ Weak Entity بيتعرف إزاي؟", options: ["بمفتاح المالك + مميز جزئي", "بمفتاح أساسي مستقل", "بالاسم فقط", "بالتاريخ"], answer: 0, explain: "لأنه معتمد على كيان مالك في تعريفه." },
    { q: "عايز تعرض اسم القسم مع عدد منتجاته ومتوسط السعر. أي استعلام؟", options: ["JOIN categories مع GROUP BY category_id و COUNT/AVG", "SELECT * FROM categories", "ORDER BY products", "UNION بين الجدولين"], answer: 0, explain: "ربط الجدولين ثم تجميع حسب القسم مع الدوال التجميعية." }
  ]
};

