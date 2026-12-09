/* ============================================================
   SQL Quest — Additional lecture topics
   - Database Architecture
   - EER + ERD cases
   - Normalization
   - Transactions + Concurrency + Recovery
   Content style matches the original interactive lessons.
   ============================================================ */
(function () {
  "use strict";

  const CONTENT = window.CONTENT;
  if (!CONTENT || !Array.isArray(CONTENT.units)) return;

  function unit(id) { return CONTENT.units.find(function (u) { return u.id === id; }); }
  function q(question, options, answer, explain) { return { q: question, options: options, answer: answer, explain: explain }; }
  function prose(html) { return { type: "prose", html: html }; }
  function callout(kind, title, html) { return { type: "callout", kind: kind, title: title, html: html }; }
  function facts(items) { return { type: "facts", items: items }; }
  function steps(items) { return { type: "steps", items: items }; }
  function table(head, rows, caption) { return { type: "table", head: head, rows: rows, caption: caption || "" }; }
  function image(src, alt, caption) { return { type: "image", src: src, alt: alt, caption: caption || "" }; }
  function code(title, sql) { return { type: "code", title: title, code: sql }; }

  function add(unitId, lessons) {
    const u = unit(unitId);
    if (!u) return;
    u.lessons = u.lessons || [];
    lessons.forEach(function (lesson) { u.lessons.push(lesson); });
  }

  /* ----------------------------- Unit 1: Architecture ----------------------------- */
  add("u1", [
    {
      id: "u1x1",
      title: "Database System Architecture",
      icon: "🏗️",
      minutes: 8,
      tagline: "بنية نظام قاعدة البيانات: التركيب + التنظيم + البيانات + البرمجيات + Metadata + Interfaces.",
      blocks: [
        prose("<p><b>Architecture</b> هي شكل النظام وتنظيمه. في نظام قاعدة بيانات لازم نعرف المكونات، وإزاي بتتواصل مع بعضها، واللغات والواجهات المتاحة. المكونات الأساسية في <b>Database System</b>: Users، Application Programs، Stored DB، Stored DB Definition (Metadata)، DBMS Software، Query Processing Software، Access Software.</p>"),
        facts([
          { b: "Data", s: "البيانات المخزنة والبيانات الناتجة." },
          { b: "Metadata", s: "تعريفات قاعدة البيانات / Data Dictionary." },
          { b: "Software", s: "DBMS + Application Programs + Interfaces." },
          { b: "Users", s: "End users، Developers، Administrators." }
        ]),
        callout("info", "الفكرة", "المستخدم يكتب query أو command، الـ DBMS يحللها ويحسنها، ينفذها على البيانات المخزنة، ثم يرجع result. Metadata بتخبر النظام بنية الجداول والعلاقات والقيود."),
        callout("note", "ملاحظة عن هذا التطبيق", "مختبر SQL في SQL Quest تعليمي؛ يدعم جزءًا عمليًا من SQL، لكنه ليس DBMS كاملًا يوفر Transactions أو Indexes أو Views أو Concurrency Control.")
      ],
      quiz: [
        q("ما المقصود بـ Architecture في نظام قاعدة البيانات؟", ["التركيب والتنظيم والعلاقات بين المكونات", "نوع البيانات في عمود واحد", "اسم جدول المشروع", "لغة الـ query فقط"], 0, "الـ architecture بتوصف المكونات وكيف تتفاعل لتقديم وظائف النظام."),
        q("ما المكون المسؤول عن Metadata؟", ["Stored DB Definition / Data Dictionary", "CPU", "الطابعة", "المستخدم العابي"], 0, "Metadata تصف الجداول والأعمدة والقيود والعلاقات."),
        q("أي من هذه مهمة للـ DBMS؟", ["Query processing + access control + recovery + concurrency", "تصميم الشبكة فقط", "تشغيل الألعاب", "كتابة HTML فقط"], 0, "Database Manager يشمل integrity وauthorization وrecovery وconcurrency وdata dictionary.")
      ]
    },
    {
      id: "u1x2",
      title: "ANSI-SPARC Three-Level Architecture",
      icon: "🧅",
      minutes: 9,
      tagline: "External / Conceptual / Internal، وLogical + Physical Independence.",
      blocks: [
        prose("<p><b>ANSI-SPARC</b> (American National Standards Institute - Standards Planning and Requirements Committee) architecture يشرح نظام قاعدة البيانات على ثلاث مستويات. كل مستوى يمثل رؤية أو abstraction مختلفة للبيانات.</p>"),
        image("assets/images/ansi-sparc.svg", "مخطط ANSI-SPARC المكون من External Conceptual Internal وDBMS", "ANSI-SPARC: External Level → Conceptual Level → Internal Level."),
        table(["المستوى", "Schema", "المعنى"], [
          ["External Level", "External Schema / User View", "الجزء اللي المستخدم يشوفه؛ simplified + tailored view."],
          ["Conceptual Level", "Conceptual Schema", "بنية كاملة البيانات، entities + relationships + constraints، مشتركة بين المستخدمين."],
          ["Internal Level", "Internal / Physical Schema", "Storage organization + file organization + indexing + compression + physical layout."]
        ]),
        prose("<p><b>Physical Data Independence:</b> تغييرات internal (storage technology/indexing) لا تحتاج تعديل conceptual أو external schemas. <b>Logical Data Independence:</b> تغييرات conceptual لا تضطر external schemas للتغيير. الفصل بين المستويات بيعطي flexibility + maintainability + scalability.</p>"),
        callout("tip", "External + Conceptual + Internal", "External views بتختار/تبسّط البيانات للمستخدم، Conceptual هو shared global truth، Internal هو إزاي البيانات مخزنة فعليًا.")
      ],
      quiz: [
        q("ما الذي يمثله External Level؟", ["User Views مخصصة ومبسطة", "تخزين القرص فقط", "كود الـ app فقط", "الـ query log"], 0, "External schema بتقدم البيانات بالشكل اللي المستخدم يحتاجه."),
        q("Conceptual Level يحتوي على؟", ["Entities + relationships + constraints + rules", "ألوان الزر", "Screenshots", "CPU registers"], 0, "هو البنية المنطقية الكاملة لقاعدة البيانات."),
        q("Physical Independence تعني؟", ["تغيير التخزين/internal لا يغيّر conceptual/external", "تغيير بيانات المستخدم فقط", "إلغاء backup", "حذف schema"], 0, "تغييرات physical storage ما ينفعش تضطر schemas الأعلى."),
        q("Logical Independence تعني؟", ["تغيير conceptual schema لا يفرض تغيير external schemas", "تغيير الألوان", "حذف البيانات", "تسريع الإنترنت"], 0, "التغيير المنطقي لا يؤثر على views الأخرى إن لم تعتمد عليه.")
      ]
    },
    {
      id: "u1x3",
      title: "ANSI-SPARC Components",
      icon: "⚙️",
      minutes: 8,
      tagline: "User Interfaces · Query Processor · Database Manager · Storage Manager · Transaction Manager · Scheduler · Recovery.",
      blocks: [
        prose("<p>الـ DBMS مش مجرد مكان لتخزين الجداول. لازم مجموعة components تشتغل مع بعض.</p>"),
        table(["Component", "مسؤولية"], [
          ["User Interfaces", "CLI / GUI / APIs؛ submit queries/commands؛ retrieve + display results؛ authentication + access control."],
          ["Database Query Processor", "Parsing + validation؛ syntactic/semantic correctness؛ query optimization؛ execution plan؛ coordination with storage."],
          ["Database Manager", "Overall control؛ transactions؛ concurrency؛ integrity؛ authorization + security؛ system catalog / data dictionary."],
          ["Data Storage Manager", "Disk I/O؛ buffer pools/caching؛ data access methods؛ indexing؛ file organization؛ compression؛ storage structures."],
          ["Transaction Manager", "Lifecycle؛ atomicity + isolation؛ conflicts؛ logging؛ recovery؛ serializability / safe commit."]
        ]),
        callout("info", "Scheduler", "Special DBMS program بيرتب operations بين concurrent transactions. بيتبع concurrency control algorithms (locking / timestamping / optimistic…) عشان serializability + isolation + efficient CPU usage."),
        callout("note", "Recovery Manager", "Database recovery بترجع قاعدة بيانات من state inconsistent لآخر consistent state. Transaction log يخزن begin + operations + before/after values + commit. Deferred-write vs Write-through بيتحكموا إمتى الكتابة الفعلية تحصل.")
      ],
      quiz: [
        q("ما الذي يحول query إلى efficient execution plan؟", ["Database Query Processor", "User Interface", "Printer", "Scheduler only"], 0, "Parsing + validation + optimization + execution coordination."),
        q("من مسؤوليات Data Storage Manager؟", ["Disk I/O + buffers + indexing + file organization", "HTML rendering", "Password reset emails", "PPTX conversion"], 0, "Storage manager يدير physical storage + retrieval + efficient access."),
        q("Serializability هدف الـ Concurrency Control لضمان؟", ["Consistent results as if transactions ran serially", "زيادة حجم الهارد", "إلغاء constraints", "تكرار البيانات"], 0, "Concurrent execution يجب أن تنتج نتيجة مكافئة لتنفيذ serial."),
        q("Transaction Log يخزن؟", ["Before/after values + operations + transaction boundaries + commit/abort", "ألوان theme", "History الألعاب", "Google Fonts"], 0, "Recovery بيستخدم log لعمل undo/redo.")
      ]
    },
    {
      id: "u1x4",
      title: "Computer Architecture + Data Models",
      icon: "🖧",
      minutes: 8,
      tagline: "Centralized · Client–Server · Parallel · Distributed + Relational / Hierarchical / Network / Object + ER.",
      blocks: [
        prose("<p>بنية DBMS بتتأثر ببنية الحاسب: Networking، Parallelism، Distribution.</p>"),
        facts([
          { b: "Centralized", s: "DBMS + DB على computer واحد؛ single-user أو high-performance server." },
          { b: "Client–Server", s: "Clients بترسل requests؛ database server ينفذ queries + transactions." },
          { b: "Parallel Systems", s: "Multiple processors + disks؛ throughput + response time." },
          { b: "Distributed DB", s: "بيانات موزعة على sites/nodes؛ sharing + autonomy + availability + recovery." }
        ]),
        table(["Distributed concept", "الشرح"], [
          ["Global vs Local Transaction", "Local accesses only local site; Global accesses data at another/multiple sites."],
          ["Replication", "Multiple copies improve availability + sharing; recovery + synchronization أكثر تعقيدًا."],
          ["Sharing", "Users at one site can access data residing at other sites."],
          ["Autonomy", "كل site تحتفظ بتحكم محلي مع global coordination."],
          ["Availability", "Failure at one site لا يوقف الكل إن كانت data replicated + recovery works."]
        ]),
        callout("info", "Data Models", "Conceptual framework لتنظيم البيانات. في الكورس الأساسي <b>Relational Model</b>؛ الموديلات الأخرى تشمل Hierarchical، Network، Object، Object-Relational، Document، Key-Value. لكل موديل strengths + weaknesses."),
        callout("tip", "Parallel performance", "Two main measures: Throughput (tasks per time) + Response time. Speedup + scaleup + parallel scan/join/aggregation بتساعد لما البيانات أو العمليات كبيرة.")
      ],
      quiz: [
        q("Client–Server معناها؟", ["Clients يرسلوا requests وDatabase Server يخدمهم", "مفيش communication", "قاعدة بيانات واحدة على USB", "تصميم CSS"], 0, "Client apps بتتصل بالـ DBMS server."),
        q("الفرق الأساسي بين Parallel وDistributed؟", ["Parallel عادة على machine واحدة shared وسرعة، Distributed across sites + autonomy + geography", "لا يوجد فرق", "Distributed على CPU واحد", "Parallel = PPTX"], 0, "Distributed databases span sites، parallel databases exploit multiple processors/disks."),
        q("Throughput يعني؟", ["عدد المهام المكتملة في فترة زمنية", "حجم HTML", "عدد الألوان", "حجم password"], 0, "Throughput يقيس work per time interval."),
        q("أي موديل هو الأساس في هذا المشروع؟", ["Relational Model", "Slide Model", "Image Model", "Music Model"], 0, "SQL Quest مشروع relational database.")
      ]
    }
  ]);

  /* ----------------------------- Unit 2: EER + ERD + Normalization ----------------------------- */
  add("u2", [
    {
      id: "u2x1",
      title: "EER: Superclass و Subclass",
      icon: "🧬",
      minutes: 9,
      tagline: "Shared attributes + unique attributes + ISA + U + Total/Partial.",
      blocks: [
        prose("<p><b>Enhanced Entity-Relationship (EER)</b> يوسع ER عشان يوصف data + constraints بدقة أكبر. <b>Superclass</b> هو entity type فيه subclasses؛ <b>Subclass</b> كياناتها تشارك attributes الـ superclass وتزيد attributes خاصة أو relationships خاصة. كل instance في subclass هو instance في superclass.</p>"),
        image("assets/images/eer-hierarchy.svg", "مخطط EER superclass PERSON وsubclasses STUDENT EMPLOYEE FACULTY", "Superclass PERSON + subclasses STUDENT / EMPLOYEE / FACULTY."),
        table(["PERSON shared", "STUDENT unique", "EMPLOYEE unique"], [
          ["SSN · Name · Address · Email", "Major · GPA · Class", "Salary · HireDate · EmployeeNo"],
          ["اسم الموظف/الطالب يخزن في superclass", "Major غير مطلوب للموظف", "Salary غير مطلوب للطالب"]
        ]),
        prose("<p>المشكلة اللي EER بتحلها: جدول PERSON واحد فيه عشرات attributes كتير، كل طالب يسيب GPA فاضي وكل employee يسيب Major فاضي؛ NULLs كتير، duplication، والقراءة السيئة. Faculty/Staff/Student subclasses يخلي كل واحد يملك attributes خاصة.</p>"),
        callout("info", "Reasons to use superclass/subclass", "1) بعض attributes لا تنطبق على كل instances. 2) instance من subtype يشارك relationship فريد لهذا subtype. 3) تحافظ على الهيكل وتحسن التدفق النظري وتضيف معلومات.")
      ],
      quiz: [
        q("ما المعنى الصحيح لـ Subclass؟", ["مجموعة فرعية من superclass لها attributes/relationships إضافية", "جدول غير مرتبط تمامًا", "نوع بيانات", "Keyword SQL"], 0, "كل entity في subclass هي entity في superclass."),
        q("ما shared attributes؟", ["Attributes الموجودة في superclass لكل subclasses", "Attributes الخاصة بـ STUDENT فقط", "NULLs لكل subclass", "SQL reserved words"], 0, "Shared attributes بتورّث لكل subclasses."),
        q("PERSON + FACULTY + STAFF + STUDENT مثال على؟", ["Superclass/subclass hierarchy", "1:N relationship فقط", "Composite key", "Normalization"], 0, "PERSON superclass وFACULTY/STAFF/STUDENT subclasses."),
        q("لماذا نستخدم EER subclass؟", ["لتجنب attributes لا تنطبق + تقليل NULLs + فصل relationships", "لتكرار كل attribute", "لحذف primary keys", "لإلغاء relationships"], 0, "يضيف precision + reduce duplication.")
      ]
    },
    {
      id: "u2x2",
      title: "Specialization و Generalization",
      icon: "🔀",
      minutes: 9,
      tagline: "Top-down vs Bottom-up + attributes + relationships + common attributes.",
      blocks: [
        prose("<p><b>Specialization:</b> top-down. نبدأ بـ superclass عام ثم نحدد subclasses خاصة بها attributes أو relationships، مثل PERSON → FACULTY / STAFF / STUDENT. <b>Generalization:</b> bottom-up. نبدأ بـ subclasses ونكتشف common attributes ونجمعها في superclass، مثل FACULTY + STAFF + STUDENT → PERSON.</p>"),
        steps([
          { title: "Specialization", text: "Entity عام → subclass خاصة. نحدد distinguishing attributes + subclass relationships." },
          { title: "Generalization", text: "Subclasses → superclass. common attributes بتتحط في superclass؛ unique attributes تفضل." },
          { title: "Sharing", text: "Name + SSN + BirthDate + Address + Email مثال common. GPA + Major + OfficePhone + Salary unique." }
        ]),
        table(["", "Specialization", "Generalization"], [
          ["Direction", "Top-down", "Bottom-up"],
          ["Start", "Superclass", "Subclasses"],
          ["Discover", "Distinguishing features", "Common features"],
          ["Note", "Faculty/Staff/Student created from Person", "Person derived from Faculty/Staff/Student; generalization usually total"]
        ]),
        callout("tip", "Example", "FACULTY + STAFF + STUDENT لهم Name + SSN + BirthDate + Address + Email. FACULTY + STAFF لهم Salary لكن STUDENT لا. FACULTY له OfficePhone، STUDENT له GPA + Major.")
      ],
      quiz: [
        q("Specialization direction؟", ["Top-down", "Bottom-up", "Left-right", "Random"], 0, "يبدأ بالعام ويصنع subclasses."),
        q("Generalization direction؟", ["Bottom-up", "Top-down", "Inside-out", "Clockwise"], 0, "يجمع common features من subclasses في superclass."),
        q("أي attributes بتتنقل للـ superclass؟", ["Common shared attributes", "Unique attributes فقط", "NULLs فقط", "Passwords"], 0, "Common attributes shared by all subclasses."),
        q("PERSON تسمى في Generalization من FACULTY/STAFF/STUDENT؟", ["Superclass / generalized entity", "Composite key", "Weak entity only", "Trigger"], 0, "Superclass derived from specialized subclasses.")
      ]
    },
    {
      id: "u2x3",
      title: "EER Constraints: Disjoint + Total/Partial",
      icon: "✅",
      minutes: 8,
      tagline: "Disjoint (d) / Overlapping (o) + Total / Partial + Four combinations.",
      blocks: [
        prose("<p>EER يضيف constraints على specialization/generalization. نحتاج نجاوب سؤالين.</p>"),
        table(["Question", "Choice", "Notation", "معنى"], [
          ["هل subclass يمكن يكون member في أكثر من subclass؟", "Disjoint", "d", "كل entity في subclass واحدة فقط."],
          ["هل subclass يمكن يكون member في أكثر من subclass؟", "Overlapping", "o", "نفس entity ممكن تكون في أكثر من subclass."],
          ["هل كل superclass instance لازم تكون في subclass؟", "Total", "Double line", "كل entity في superclass member في واحدة على الأقل."],
          ["هل يمكن superclass instance لا تكون في أي subclass؟", "Partial", "Single line", "Entity ممكن ما تنتميش لأي subclass."]
        ]),
        callout("note", "Four types", "Disjoint + Total · Disjoint + Partial · Overlapping + Total · Overlapping + Partial. Original examples: disjoint partial specialization، overlapping total specialization."),
        prose("<p>Example: PERSON ممكن يكون Student أو Employee أو Faculty أو بدون دور. ده Overlapping/Partial لو Faculty ممكن يكون Student وPartial لو فيه Person مش Student/Faculty. Person type ممكن يكون Student + Employee مع بعض لو Overlapping.</p>")
      ],
      quiz: [
        q("حرف d في EER يعني؟", ["Disjoint", "Durable", "Distributed", "Double"], 0, "Disjoint = subclasses متباينة."),
        q("حرف o يعني؟", ["Overlapping", "Optional only", "Ordered", "Object"], 0, "Overlapping = يمكن membership في أكثر من subclass."),
        q("Double line يمثل؟", ["Total participation", "Partial participation", "Weak entity", "Composite key"], 0, "Total = كل entity في superclass عضو في subclass واحدة على الأقل."),
        q("Single line يمثل؟", ["Partial participation", "Total participation", "Disjoint only", "No relationship"], 0, "Partial = يمكن entity ما تنتميش لأي subclass.")
      ]
    },
    {
      id: "u2x4",
      title: "Superclass/Subclass Hierarchy + Lattice",
      icon: "🌲",
      minutes: 7,
      tagline: "Hierarchy + single inheritance vs Lattice + multiple inheritance + UNIVERSITY example.",
      blocks: [
        prose("<p>Subclass ممكن يكون لها subclass إضافية. <b>Hierarchy:</b> كل subclass لها superclass واحد فقط (Single inheritance)، الهيكل شجرة. <b>Lattice / Network:</b> subclass ممكن تكون branch من أكثر من superclass (Multiple inheritance).</p>"),
        callout("info", "UNIVERSITY lattice example", "PERSON superclass لـ FACULTY + STUDENT + STAFF... subclass مثل <b>Graduate Student</b> ممكن تكون under Student + Researcher؛ Employee + Faculty يتشاركوا superclass PERSON؛ shared attributes مورثة من أكثر من طريق."),
        facts([
          { b: "Hierarchy", s: "Tree + one immediate superclass." },
          { b: "Lattice", s: "Graph + multiple immediate superclasses." },
          { b: "Inheritance", s: "Subclass inherits attributes/relationships from all ancestors; shared attributes may need careful merging." }
        ]),
        callout("note", "Case Study", "اقرأ مثال <b>Case 3 Faculty System</b> + <b>Example 3 Platform Table</b> المرفقين، وحاول تحول unique + shared attributes لـ EER، ثم map الجداول. Faculty Platform: Faculty + Department + Student...")
      ],
      quiz: [
        q("Hierarchy constraint يعني؟", ["كل subclass لها superclass واحدة فقط", "أي subclass لها عدة superclasses", "لا يوجد inheritance", "كل entity لها key واحد"], 0, "Single inheritance + tree structure."),
        q("Lattice / Network يعني؟", ["Subclass ممكن تكون من أكثر من superclass", "لا يمكن nested subclass", "No shared attributes", "No keys"], 0, "Multiple inheritance + graph."),
        q("Nested subclass ترث attributes من؟", ["Superclass + ancestors", "Subclass فقط", "No one", "Random table"], 0, "بترث attributes/relationships المورثة من الـ superclass chain.")
      ]
    },

    /* ERD cases */
    {
      id: "u2x5",
      title: "ERD Case Study: General Hospital",
      icon: "🏥",
      minutes: 10,
      tagline: "Ward · Patient · Consultant · Nurse · Drug + relationships + composite key + multivalued attributes.",
      blocks: [
        prose("<p><b>General Hospital</b> مثال ERD من المرفقات. أي hospital فيها wards متخصصة. Ward = (ward_id, name). Patient = (patient_id, name, date_of_birth, age). Consultant = (consultant_id, name). Nurse = (nurse_number, name, address). Drug = (code_number, recommended_dosage, brand_names).</p>"),
        image("assets/images/hospital-erd-original.jpg", "General Hospital ERD original diagram with Ward Patient Consultant Nurse Drug", "المخطط الأصلي المرفق: Hospital ERD."),
        image("assets/images/hospital-erd-solved.jpg", "Solved General Hospital ER diagram", "نسخة حل ER Diagram المرفقة."),
        table(["Relationship", "Cardinality", "Participation"], [
          ["Ward hosts Patient", "1 Ward : N Patients; Ward can host zero+; Patient belongs to one Ward", "Ward partial; Patient total"],
          ["Patient has consultant", "One main Consultant per Patient; Consultant may have zero+ assigned patients", "Patient total"],
          ["Consultant examines Patient", "M : N; Consultant can examine zero+; Patient can be examined by other Consultants", "Optional on both sides"],
          ["Ward supervised by Nurse", "1 Nurse : 1 Ward; Nurse works in one Ward; Ward has one Nurse", "Total Nurse; Ward total"],
          ["Ward staffed by Nurse", "1 Ward : N Nurses; Nurse works in one Ward; Ward can have many", "Nurse total; Ward partial"]
        ]),
        prose("<p><b>Nurse gives Drug</b> relationship يسجل nurse_no + patient_id + drug_code + dosage + date + time. لو نفس Nurse تعطي نفس Drug لنفس Patient أكتر من مرة، لازم composite key يتضمن date + time أو event id. <b>Drug.brand_names</b> Multivalued attribute → غالبًا جدول Drug_Brand (drug_code, brand_name).</p>"),
        callout("warn", "Relationship attributes", "specific_dosage / recommended_dosage مختلفان. recommended_dosage attribute في Drug، وspecific_dosage attribute على relationship Nurse_gives_Drug.")
      ],
      quiz: [
        q("Ward → Patient cardinality؟", ["1:N", "M:N", "1:1", "Patient has no ward"], 0, "كل Ward can host zero+ patients؛ كل Patient hosted by one Ward."),
        q("Consultant examines Patient cardinality؟", ["M:N", "1:1", "1:N", "No relationship"], 0, "Consultants can examine many patients؛ patients can see many consultants if needed."),
        q("Main consultant relationship؟", ["Patient has one main Consultant", "Patient has no consultant", "Ward has many drugs only", "Nurse owns patients"], 0, "كل patient assigned one primary consultant; other consultants optional examination."),
        q("Ward + Nurse supervision vs staffing؟", ["Ward has one supervising Nurse + Nurse supervises one Ward; Ward can have many Nurses", "Ward has only one Nurse total", "Nurse works in many wards", "Patient supervises Nurse"], 0, "Supervision is 1:1; working in ward can be 1:N."),
        q("Drug brand names multivalued تحتاج؟", ["Separate table for brands", "Single NVARCHAR only", "No key", "DELETE"], 0, "1NF/multivalued handling.")
      ]
    },
    {
      id: "u2x6",
      title: "ERD Case Study: Airline Database",
      icon: "✈️",
      minutes: 11,
      tagline: "Airline · Employee · Aircraft · Route · Crew · Transaction + assignment relationship attributes.",
      blocks: [
        prose("<p><b>Airline Database</b> مثال ERD طويل من Arabic Lecture-2 + ER Diagram Cases + EERD. Airline = (id, name, address, contact_person, telephone_numbers, transaction info...). Employee = (employee_id, name, address, birthdate(day/month/year), gender, position, qualifications). Aircraft = (aircraft_id, capacity, model). Route = (route_id, origin, destination, distance, classification, ...). Crew per aircraft.</p>"),
        image("assets/images/airline-erd-original.jpg", "Airline Database original ER diagram attachment", "المخطط الأصلي المرفق: Airline Database."),
        image("assets/images/airline-erd-solved.jpg", "Airline Database ER diagram solution from ER Diagram Cases", "حل ER Diagram Case 2 المرفق."),
        table(["Entity", "Attributes"], [
          ["Airline", "identification number · name · address · contact person · telephone numbers"],
          ["Employee", "id · name · address · birthday · gender · position · qualifications"],
          ["Aircraft", "id · capacity · model; owned by one Airline"],
          ["Route", "id · origin · destination · distance · classification(domestic/international)"],
          ["Crew", "major pilot · assistant pilot · hostess1 · hostess2; private crew for one aircraft; not stored as employees separately unless specified"],
          ["Transaction", "transaction id · date · description · money paid/received; buy/sell transactions kept by airline"]
        ]),
        prose("<p><b>Aircraft assigned Route:</b> M:N. Aircraft can work on many routes; route can have many aircraft. Relationship attributes include number_of_passengers, price_per_passenger, departure_datetime, arrival_datetime, time_on_route. Airline owns Aircraft; Aircraft can have different models; each aircraft only one airline.</p><p><b>Airline employs Employee:</b> 1 Airline : N Employees. Airline owns Aircraft. Aircraft assigned Crew; Crew assigned one Aircraft. Airline keeps buy/sell Transactions; <b>Airline keeps Transaction = 1 Airline : N Transactions</b>, and each Transaction belongs to one Airline.</p>"),
        callout("tip", "Multivalued + Composite attributes", "TelephoneNumbers multivalued → Airline_Phone table. Birthday composite day/month/year can map to 3 fields أو DATE. Crew components pilot/hostess1/hostess2 map to Crew table fields أو Crew_Member entity if need full attributes.")
      ],
      quiz: [
        q("Aircraft ↔ Route cardinality؟", ["M:N", "1:1", "1:N", "No relation"], 0, "Aircraft on many routes; route has many aircraft."),
        q("Airline ↔ Employee؟", ["1:N", "M:N", "1:1", "No relation"], 0, "Airline can have many employees."),
        q("Airline ↔ Aircraft ownership؟", ["1:N; Aircraft owned by one Airline", "M:N", "1:1", "Aircraft owns airlines"], 0, "كل aircraft has one owner airline; airline can own many."),
        q("Route assignment attributes؟", ["passengers + price + departure + arrival + time_on_route", "GPA", "Major", "brand_names"], 0, "Assignment relationship attributes belong to aircraft-route not aircraft."),
        q("Crew cardinality per aircraft?", ["Crew private to one aircraft", "Crew shared across all aircraft", "Crew owns routes", "Crew is attribute"], 0, "كل aircraft has private crew assigned to one aircraft.")
      ]
    },
    {
      id: "u2x7",
      title: "ERD Case Study: Faculty System + Platform Table",
      icon: "🎓",
      minutes: 10,
      tagline: "Department · Student · Professor · Dependent + manager + start date + mapping.",
      blocks: [
        prose("<p><b>Faculty System:</b> Faculty organized into Departments. Department = unique name + unique number + phone + multiple locations. Department enrolls many Students; Student enrolled by one Department. Student = unique id + first name + last name + address + gender + birthday. Professor = id + name + address + gender + birthday. Professor works for one Department; Department has many Professors. Professor may manage one Department; Department managed by one Professor. Manager relationship stores start_date. Professor can have many Dependents; Dependent belongs to one Professor. Dependent = name + gender + birthday.</p>"),
        image("assets/images/faculty-platform-table.jpg", "Faculty System ERD case and Platform Table example", "Case 3 Faculty System + Example 3 Platform Table المرفق."),
        table(["Relationship", "Cardinality"], [
          ["Department enrolls Student", "1:N"],
          ["Professor works_in Department", "N:1; Department has many professors"],
          ["Professor manages Department", "1:1 optional both sides; relationship attr start_date"],
          ["Professor has Dependent", "1:N"],
          ["Department has Locations", "Multivalued attribute → Department_Location table"]
        ]),
        prose("<p><b>Example Platform Table</b> في المرفق يوضح instance + relational table: PlatformName / Description / Manager / Faculty rows، وFaculty attributes F-code + Name + Address + Telephone + Hours + Salary + StartDate + Platform. اقرأه كـ conversion من entity table إلى relational schema.</p>"),
        callout("note", "Mapping hints", "1:N → FK on N side. M:N → junction. 1:1 → FK unique أو shared key. Multivalued → separate table. Composite → multiple columns. Relationship attributes → columns on junction / relationship table.")
      ],
      quiz: [
        q("Professor ↔ Department works_in؟", ["N Professors : 1 Department", "1 Professor : N Departments", "M:N", "1:1"], 0, "كل professor one department; department many professors."),
        q("Professor manages Department؟", ["1:1 optional + start_date on relationship", "M:N", "No relation", "1:N"], 0, "Professor may manage one; department managed by one; manager relationship has start date."),
        q("Dependent belongs to?", ["One Professor", "One Student", "One Department only", "No one"], 0, "كل dependent belongs to one professor."),
        q("Multiple locations for Department تُمثل؟", ["Multivalued attribute → separate table", "Single column guaranteed", "Skip it", "Primary key"], 0, "Locations multivalued.")
      ]
    },

    /* Normalization */
    {
      id: "u2x8",
      title: "Database Normalization: Anomalies + Duplication",
      icon: "🧹",
      minutes: 9,
      tagline: "0NF / 1NF + insertion + deletion + modification anomalies + minimal redundancy + integrity.",
      blocks: [
        prose("<p><b>Database Normalization</b> tool to validate + improve logical design, avoid unnecessary duplication. Process of decomposing relations with anomalies into smaller well-structured relations according to data dependencies. Goal: minimal data redundancy + no inconsistencies on insert / delete / update.</p>"),
        image("assets/images/normalization.svg", "Database normalization diagram from 0NF 1NF 2NF 3NF", "من repeating groups إلى 1NF إلى 2NF إلى 3NF."),
        callout("warn", "Anomalies", "<b>Insertion Anomaly:</b> can't add new data without forcing unrelated data. <b>Deletion Anomaly:</b> deleting a row may lose data still needed for other rows. <b>Modification Anomaly:</b> changing one fact requires updating multiple rows; missing one creates inconsistency."),
        prose("<p>Example <b>STUDENT_REPORT</b> unnormalized relation contains student info + course info + instructor info + grade. Student name/address repeated per course; course name/hours/instructor repeated per student; instructor name/dept depends on instructor no. Many nulls + duplication.</p>"),
        table(["Student ID", "Name", "Address", "Course Code", "Course", "Hours", "Instructor ID", "Instructor", "Dept", "Grade"], [
          ["5", "Khaled", "Sheraton", "101", "IT", "3", "7", "Ali", "Computer", "A"],
          ["5", "Khaled", "Sheraton", "102", "C4", "1", "12", "Jamil", "Math", "B"],
          ["5", "Khaled", "Sheraton", "103", "C++", "4", "2", "Adel", "Computer", "C+"]
        ], "شكل مبسط من STUDENT_REPORT.")
      ],
      quiz: [
        q("Insertion Anomaly يعني؟", ["مستحيل تضيف بيانات جديدة من غير إضافة بيانات أخرى غير مطلوبة/غير متاحة", "الاستعلام بطيء فقط", "الشاشة لا تفتح", "الخط غير صحيح"], 0, "Adding one entity forces unrelated or dummy data."),
        q("Deletion Anomaly يعني؟", ["حذف صف يفقد بيانات لازمة لصفوف أخرى", "حذف الـ theme", "حذف حساب", "حذف SELECT"], 0, "Facts about another entity disappear."),
        q("Modification Anomaly يعني؟", ["تغيير قيمة تتطلب تحديث أكثر من مكان والنسيان يسبب inconsistency", "تغيير الاسم في browser", "تغيير اللون", "تعديل CSS"], 0, "Duplicate facts must all be updated."),
        q("هدف Normalization؟", ["تقليل duplication + حماية integrity + تحسين design", "إضافة duplication", "زيادة NULLs", "إلغاء keys"], 0, "Smaller well-structured relations.")
      ]
    },
    {
      id: "u2x9",
      title: "Functional Dependency + Keys + Partial/Transitive",
      icon: "🔗",
      minutes: 9,
      tagline: "A → B + Candidate Key + Primary Key + partial functional dependency + transitive functional dependency.",
      blocks: [
        prose("<p><b>Functional Dependency (FD):</b> سمة A أو مجموعة A بتحدد B، رمزها <code>A → B</code>. لو value of A known، B value معروفة. <b>Candidate Key:</b> unique identifier minimal; one candidate key becomes Primary Key. Every non-key attribute must be fully functionally dependent on every candidate key.</p>"),
        callout("info", "Examples", "Student ID → Name + Address. Course Code → Course Name + Hours + Instructor ID. (Student ID + Course Code) → Grade. Instructor ID → Instructor Name + Instructor Dept."),
        prose("<p><b>Partial Dependency:</b> attribute/set depends on part of a composite key, not whole key. مثال: Course Name + Hours + Instructor ID depends only on Course Code، بينما Grade depends on Student ID + Course Code معًا.</p><p><b>Transitive Dependency:</b> A → B و B → C، فينتج A → C لكن C not directly keyed by A. مثال: Instructor ID → Instructor Name + Dept، و Course Code → Instructor ID، فـ Course Code → Instructor Name + Dept transitively.</p>"),
        table(["Term", "Condition"], [
          ["Candidate Key", "Unique + minimal; non-key attributes fully dependent on it"],
          ["Primary Key", "Chosen candidate key"],
          ["Partial Dependency", "Depends on proper subset of composite key"],
          ["Full Dependency", "Depends on whole key"],
          ["Transitive Dependency", "A→B→C; C depends on key indirectly through B"]
        ])
      ],
      quiz: [
        q("A → B معناها؟", ["B determined by A", "A determined by B", "A + B are keys always", "No relation"], 0, "Functional dependency."),
        q("Candidate Key؟", ["Unique minimal identifier", "Any nullable column", "Only foreign key", "Transitive attribute"], 0, "One candidate key becomes primary."),
        q("Partial Dependency موجودة مع?", ["Composite key + attribute depends on part", "Single key + attribute depends on key", "No key", "NULL only"], 0, "يجب فصل ما يعتمد على جزء فقط."),
        q("Transitive Dependency مثال؟", ["CourseCode→InstructorID→InstructorName", "StudentID→StudentName", "CourseCode→Grade", "Name→Name"], 0, "Instructor name depends on instructor no which depends on course.")
      ]
    },
    {
      id: "u2x10",
      title: "1NF + 2NF",
      icon: "1️⃣",
      minutes: 9,
      tagline: "Atomic values + remove repeated groups + split partial dependencies.",
      blocks: [
        prose("<p><b>0NF → 1NF:</b> First detect repeated groups / repeating data. Split repeated fields into new relation, keep key field(s). Every attribute value should be atomic; no repeated fields / repeating groups; list-valued attributes need rows or separate tables. Remove duplicated groups + keep essential key.</p>"),
        callout("info", "1NF tests", "Can we insert records for same primary key + same repeated attributes without duplicate conflicts? Are repeated groups found? If no repeated groups and no repeated fields, relation at least 1NF. But insertion/deletion/modification anomalies may remain."),
        prose("<p><b>1NF → 2NF:</b> Check partial functional dependencies. Relation can be 2NF if no repeated groups + every non-key attribute depends fully on every key/candidate key. With composite key, no attribute may depend only on part. Split partially dependent attribute + determinant into new relation; original relation keeps what depends on whole key.</p>"),
        table(["Original", "Problem", "Split"], [
          ["(StudentID + CourseCode) key; StudentName depends on StudentID only", "Partial dependency", "Student(StudentID, StudentName, Address...); StudentCourse(StudentID,CourseCode,Grade)"],
          ["(StudentID + CourseCode) key; CourseName + Hours + InstructorID depends on CourseCode only", "Partial dependency", "Course(CourseCode,CourseName,Hours,InstructorID); StudentCourse(StudentID,CourseCode,Grade)"]
        ]),
        callout("note", "After 2NF", "No repeated groups + no partial dependencies. But transitive dependencies can remain. Example Course → InstructorID → InstructorName/Dept; remove in 3NF.")
      ],
      quiz: [
        q("1NF requirement؟", ["Atomic values + no repeating groups", "No partial dependency only", "No transitive only", "3NF"], 0, "First normal form foundation."),
        q("2NF requires firstly?", ["1NF + no partial dependency", "Only atomic values", "Only no transitive", "Only unique name"], 0, "2NF implies 1NF."),
        q("Composite key + attribute depends on part →?", ["Partial dependency → split for 2NF", "Transitive dependency only", "No problem", "1NF only"], 0, "Remove partial dependency."),
        q("Grade depends on StudentID + CourseCode together →?", ["Full dependency on composite key", "Partial dependency", "Transitive only", "No dependency"], 0, "Grade belongs with junction student-course.")
      ]
    },
    {
      id: "u2x11",
      title: "3NF + Normalization Steps",
      icon: "3️⃣",
      minutes: 10,
      tagline: "Remove transitive dependencies + final 3NF checklist + steps + BCNF note.",
      blocks: [
        prose("<p><b>2NF → 3NF:</b> Search transitive dependency. If A→B and B→C and C not directly keyed by A, C depends indirectly. Split B + C into new relation keyed by B; original relation keeps B as FK. Final 3NF table has no repeated groups + all attributes fully dependent on key + no transitive dependencies. Such relation is called Normalized.</p>"),
        callout("tip", "3NF checklist", "1) No repeated groups. 2) Every non-key attribute fully depends on every candidate key. 3) No transitive dependency. Other higher forms (BCNF, 4NF, 5NF) check stronger key + multivalued + join dependencies."),
        steps([
          { title: "0NF", text: "Find repeated data/groups. Split repeated attributes into separate relation + keep key." },
          { title: "1NF", text: "Atomic + no repetition. Confirm cannot insert duplicate repeated groups." },
          { title: "2NF", text: "Remove partial dependencies on composite keys." },
          { title: "3NF", text: "Remove transitive dependencies; inspect functional dependencies." },
          { title: "Final", text: "Smaller normalized tables + foreign keys + minimal duplication + integrity." }
        ]),
        table(["Database steps", "Context"], [
          ["1. Requirements + ERD", "Entities + relationships + constraints."],
          ["2. ERD → Tables", "Relational schema."],
          ["3. Implement + Store", "Create tables + load data + DBMS."],
          ["Normalization", "Can validate/improve ERD-to-tables output by checking anomalies + FDs."]
        ])
      ],
      quiz: [
        q("3NF requires no?", ["Repeated groups + partial + transitive dependencies", "Only no repeated groups", "Only no partial", "No keys"], 0, "Full list."),
        q("Remove transitive by?", ["Split B→C into separate relation keyed by B; original keeps B FK", "Add duplicates", "Drop key", "Merge everything"], 0, "Course instructor details split."),
        q("BCNF stronger checks?", ["Every determinant must be a key/candidate key", "No tables", "No NULLs", "No ordering"], 0, "Boyce-Codd Normal Form."),
        q("Normalization fits which phase?", ["ERD → tables / relational schema validation", "CSS styling", "Transaction recovery", "Image compression"], 0, "Database design.")
      ]
    },
    {
      id: "u2x12",
      title: "STUDENT_REPORT Worked Normalization",
      icon: "📝",
      minutes: 11,
      tagline: "0NF → 1NF → 2NF → 3NF + final relations + original exercise.",
      blocks: [
        prose("<p>Apply normalization to <b>STUDENT_REPORT</b>. Original key can be composite <code>(StudentID + CourseCode)</code> after 1NF. Student attributes depend on StudentID only; Course attributes depend on CourseCode only; Grade depends on StudentID + CourseCode. Instructor name + instructor dept depend on InstructorID; CourseCode → InstructorID. That instructor dependency on CourseCode is transitive, not partial, once course attributes are separated.</p>"),
        table(["Stage", "Relations"], [
          ["0NF", "STUDENT_REPORT repeated groups."],
          ["1NF", "STUDENT_REPORT repeated groups removed + atomic values; not necessarily no duplication."],
          ["After 2NF", "Student(StudentID, Name, Address); Course(CourseCode, CourseName, Hours, InstructorID); StudentCourse(StudentID,CourseCode,Grade)."],
          ["After 3NF", "Student(StudentID,Name,Address); Course(CourseCode,CourseName,Hours,InstructorID); Instructor(InstructorID,InstructorName,InstructorDept); StudentCourse(StudentID,CourseCode,Grade)."]
        ]),
        prose("<p><b>Final keys/FKs:</b> Student.PK=StudentID; Course.PK=CourseCode; Course.FK InstructorID→Instructor.InstructorID; Instructor.PK=InstructorID; StudentCourse.PK=(StudentID+CourseCode); StudentCourse.FK StudentID→Student; StudentCourse.FK CourseCode→Course. Original printed names may differ (طالب / مقرر / مدرس / طالب ومقرر / مقرر ومدرس).</p>"),
        callout("note", "Original exercise attached", "The attachment gives <b>Account Number + Name + Address + Postcode + Telephone + Trans Number + Date + Type + Amount</b> repeated per account transaction. Normalize to 3NF: Account(AccountNumber,Name,Address,Postcode,Telephone...); Transaction(TransNumber,AccountNumber,Date,Type,Amount); split Address/Telephone/Postcode multivalued or address dependencies if FDs require."),
        table(["Exercise check", "What to identify"], [
          ["Account-level attributes", "Name + Address + Postcode + TelNumber per AccountNumber."],
          ["Transaction-level attributes", "TransNumber + Date + Type + Amount + AccountNumber."],
          ["Multivalued / repeated", "Multiple TelNumber + multiple TransNumber; separate tables."],
          ["Candidate keys", "AccountNumber; TransNumber; possibly (AccountNumber+TransNumber) if TransNumber not globally unique."]
        ])
      ],
      quiz: [
        q("STUDENT_REPORT Grade depends on?", ["StudentID + CourseCode", "StudentID only", "InstructorName only", "Address only"], 0, "Grade belongs to student-course enrollment."),
        q("CourseName + Hours + InstructorID depends on?", ["CourseCode", "StudentID", "Grade", "StudentName"], 0, "Course attributes."),
        q("InstructorName + InstructorDept depends on?", ["InstructorID", "StudentID only", "CourseName only", "Grade"], 0, "Instructor attributes; CourseCode reaches Instructor transitively."),
        q("Final StudentCourse PK؟", ["StudentID + CourseCode", "StudentID + InstructorID", "CourseCode only", "Grade"], 0, "Enrollment junction."),
        q("Account exercise TransNumber key scope؟", ["TransNumber globally unique or composite AccountNumber+TransNumber if only per account", "No key", "Name key", "Postcode key"], 0, "Determine key from FDs.")
      ]
    }
  ]);

  /* ----------------------------- Unit 8: Transactions ----------------------------- */
  add("u8", [
    {
      id: "u8x1",
      title: "Transactions: Logical Unit of Work",
      icon: "🔄",
      minutes: 9,
      tagline: "BEGIN / END + read/write + read-only + read-write + consistent state + boundaries + examples.",
      blocks: [
        prose("<p><b>Transaction</b> هو executing program أو logical unit of work لازم تتم كاملة أو تتلغى كاملة. Transaction ممكن تشمل SELECT retrieval، INSERT، UPDATE، DELETE، combination. Successful transaction changes DB from one consistent state to another where integrity constraints satisfied. Single app program may contain multiple transactions if it contains multiple transaction boundaries.</p>"),
        image("assets/images/transaction-acid.svg", "Transaction ACID diagram + concurrency risks", "Transaction + ACID + Concurrency."),
        facts([
          { b: "Read-only Transaction", s: "Only retrieves; no insert/update/delete; doesn't change DB." },
          { b: "Read-write Transaction", s: "Inserts / deletes / modifies / retrieves + updates DB." },
          { b: "Read_item(X)", s: "Reads database item X into program variable X." },
          { b: "Write_item(X)", s: "Writes program variable X value into database item X." }
        ]),
        callout("info", "Fund transfer example", "Transfer $50 from account A to account B: read(A); A := A - 50; write(A); read(B); B := B + 50; write(B). All steps form one atomic unit."),
        prose("<p>Transaction can be embedded in application program أو specified interactively through SQL. Real-world transaction often has two+ requests. Examples: booking flight + hotel; order + order_details; transfer + audit log; insert + update inventory.</p>")
      ],
      quiz: [
        q("Transaction definition؟", ["Logical unit of work entirely completed or aborted", "Single column", "CSS animation", "Single SELECT always"], 0, "No portion exists independently."),
        q("Read-only transaction؟", ["Only retrieves data", "Updates every table", "Drops tables", "Changes schema"], 0, "No DB updates."),
        q("Consistent state؟", ["Integrity constraints satisfied", "No keys", "Duplicate everything", "Random rows"], 0, "Valid → valid."),
        q("Fund transfer operations؟", ["read/write A + read/write B + arithmetic", "Only update A", "Only read B", "Delete A"], 0, "Six steps in lecture.")
      ]
    },
    {
      id: "u8x2",
      title: "ACID + Serializability + Fund Transfer",
      icon: "🔐",
      minutes: 10,
      tagline: "Atomicity · Consistency · Isolation · Durability + Serializability.",
      blocks: [
        prose("<p>Transactions properties / correctness requirements:</p>"),
        table(["Property", "Requirement", "Fund transfer check"], [
          ["Atomicity", "All operations completed or none; no partial effects; failed transaction rolls back.", "Failure after write(A) before write(B) must restore A; can't lose $50."],
          ["Consistency", "Consistent → new consistent; integrity constraints preserved.", "A + B total unchanged; FK + CHECK + business rules satisfied."],
          ["Isolation", "Concurrent transactions can't see uncommitted partial changes; equivalent serial execution.", "Between write(A) and write(B), other transaction must not see A + B total reduced."],
          ["Durability", "Once committed, changes persist despite subsequent failures/system crashes.", "After user notified transfer completed, updates remain."]
        ]),
        callout("note", "Serializability", "Concurrency control ensures concurrent execution of several transactions yields consistent results equivalent to serializability. Scheduler + locking / timestamps / optimistic methods + recovery maintain integrity."),
        callout("tip", "Some DBMS extras", "Business-rule constraints can be enforceable in DBMS; integrity rules may be checked automatically if tables + constraints are properly defined. Improper/incomplete transactions can have devastating effect.")
      ],
      quiz: [
        q("Atomicity؟", ["All or nothing + rollback partial changes", "Only all reads", "Only committed speed", "No integrity"], 0, "Atomic unit."),
        q("Consistency؟", ["Valid state → valid state; constraints preserved", "Duplicate rows OK", "Null PK OK", "No checks"], 0, "Integrity."),
        q("Isolation؟", ["Concurrent transactions don't interfere / see partial work", "Only one user can open app", "Screens hidden", "Passwords shared"], 0, "Concurrency correctness."),
        q("Durability؟", ["Committed changes survive later failures", "Changes disappear on restart", "No logs", "Rollback after commit"], 0, "Recovery."),
        q("Serializability؟", ["Concurrent schedule equivalent to serial schedule", "Random interleaving", "No ordering", "Disjoint EER"], 0, "Concurrency control goal.")
      ]
    },
    {
      id: "u8x3",
      title: "COMMIT + ROLLBACK + Transaction Log + Recovery",
      icon: "🧾",
      minutes: 10,
      tagline: "BEGIN_TRANSACTION / END_TRANSACTION + COMMIT + ABORT + SQL Server + log + deferred-write + write-through.",
      blocks: [
        prose("<p>Recovery manager needs to know transaction starts, terminates, commits or aborts.</p>"),
        table(["Operation", "Meaning"], [
          ["BEGIN_TRANSACTION", "Marks beginning of transaction execution."],
          ["READ / WRITE", "Database access operations in transaction."],
          ["END_TRANSACTION", "READ/WRITE operations ended; transaction execution ends."],
          ["COMMIT_TRANSACTION / COMMIT", "Successful end; changes safe + permanent + will not be undone."],
          ["ROLLBACK / ABORT", "Unsuccessful end; changes/effects undone."]
        ]),
        code("SQL Server transaction pattern", `BEGIN TRANSACTION;
-- Assuming some operations are performed here
UPDATE accounts SET balance = balance - 100 WHERE account_id = 1;
UPDATE accounts SET balance = balance + 100 WHERE account_id = 2;
-- Conditionally end the transaction
IF @@ERROR = 0
    COMMIT; -- making all changes permanent
ELSE
    ROLLBACK; -- reverting all changes due to an error`),
        prose("<p><b>Transaction Log</b> stores begin transaction; each component/operation; operation type (update/delete/insert); affected table/object names; before + after values; previous + next transaction log entries; commit. Recovery can undo uncommitted + redo committed as needed.</p>"),
        table(["Recovery strategy", "Detail"], [
          ["Deferred-write", "Operations don't immediately update physical DB; log updated; DB physically updated after commit using log."],
          ["Write-through", "DB physically updated during transaction before commit; log allows undo on failure."],
          ["Database Recovery", "From inconsistent/current state to previously consistent state; aborted transactions undo all changes."]
        ])
      ],
      quiz: [
        q("COMMIT يعني؟", ["Successful permanent changes safe", "Undo changes", "Begin transaction", "Drop log"], 0, "No longer undone."),
        q("ROLLBACK / ABORT يعني؟", ["Undo all changes/effects of unsuccessful transaction", "Commit all", "Add checkpoint only", "Lock table forever"], 0, "Return previously consistent state."),
        q("Transaction Log before/after values يخدم؟", ["Undo + redo recovery", "CSS", "Routing", "Fonts"], 0, "Recovery."),
        q("Deferred-write؟", ["Physical DB update after commit using log", "Immediate physical update before commit", "No log", "No recovery"], 0, "Write-through is immediate."),
        q("SQL Server SQL Server pattern uses?", ["BEGIN TRANSACTION + COMMIT/ROLLBACK + @@ERROR check", "CREATE VIEW", "UNION", "GROUP BY"], 0, "Conditional commit pattern in lecture.")
      ]
    },
    {
      id: "u8x4",
      title: "Concurrency Problems: Lost Update + Dirty + Summary + Repeat",
      icon: "⚠️",
      minutes: 10,
      tagline: "Lost Update · Temporary Update / Dirty Read · Incorrect Summary · Unrepeatable Read + schedules.",
      blocks: [
        prose("<p>Uncontrolled concurrent transactions can cause data integrity + consistency problems. Lecture uses airline reservation DB. X = reserved seats on flight; T1 transfers N reservations from X to Y; T2 reserves M seats on X. N=5, M=4, original X=80.</p>"),
        image("assets/images/transaction-acid.svg", "Transaction concurrency problems ACID", "Concurrency + Recovery."),
        table(["Problem", "Scenario", "Wrong result"], [
          ["Lost Update", "X=80; N=5 T1 transfers reservations from X to Y; M=4 T2 reserves seats on X; T1 reads X before T2 changes it; T1's removing N loses T2 update.", "Lecture interleaving: expected X=79; actual X=84 because update in T1 removing N was lost."],
          ["Temporary Update / Dirty Read", "T1 writes X=75 then fails; T2 reads X=75 + writes X=79 before T1 restores X=80.", "T2 used dirty uncommitted value; original X=80; T2 result incorrect."],
          ["Incorrect Summary", "T3 aggregate scans X + Y while T1 updates between reads.", "Some values pre-update + some post-update; total off by N."],
          ["Unrepeatable Read", "T reads X twice; another transaction changes X between reads.", "Two reads return different values; customer sees availability change."]
        ]),
        callout("warn", "Uncommitted Data", "Data read/written by uncommitted transaction may affect another. Chapter09 calls lost updates, uncommitted data, inconsistent retrievals. Retrieval during update + inconsistent retrievals are also schedules to inspect."),
        callout("note", "Correct schedule", "Concurrency control must order operations so concurrent schedule equals serializable schedule. Simple normal execution vs correct execution diagrams in chapter09.")
      ],
      quiz: [
        q("Lost Update occurs when?", ["Interleaving causes one transaction update to overwrite another", "Query has ORDER BY", "Theme changes", "Table renamed"], 0, "Read/write interleaving loses change."),
        q("Dirty Read / Temporary Update؟", ["Reading uncommitted change that later rolls back", "Reading committed change", "Reading NULL in aggregate", "Reading second time same value"], 0, "Temporary value not permanently recorded."),
        q("Incorrect Summary scenario؟", ["Aggregate reads some items pre-update + some post-update", "Aggregate on empty table only", "ORDER BY issue", "CSS issue"], 0, "Off by N."),
        q("Unrepeatable Read scenario؟", ["Same item read twice returns different values", "Same item read twice returns same value", "No read", "INSERT only"], 0, "Another transaction modified it."),
        q("Original X=80 N=5 M=4 Lost Update in lecture?", ["Expected X=79; actual X=84 in shown interleaving", "80", "75", "100"], 0, "T1 removing N lost T2 adding M; lecture says expected X - N + M = 79, actual X=84.")
      ]
    },
    {
      id: "u8x5",
      title: "Scheduler + Locking + 2PL + Deadlock + Optimistic",
      icon: "🗓️",
      minutes: 11,
      tagline: "Scheduler · shared/exclusive/binary locks · granularity · two-phase locking · deadlock · timestamps · recovery.",
      blocks: [
        prose("<p><b>Scheduler</b> special DBMS program establishes order in which operations of concurrent transactions execute. Bases actions on concurrency control algorithms; interleaves operations to ensure serializability + isolation; efficient CPU + prevent two transactions updating same data element at same time.</p>"),
        table(["Read/Write conflicts", "Situation"], [
          ["Read-Read", "Usually compatible; both reading same item."],
          ["Read-Write", "Conflict; result depends on ordering; shared read vs exclusive write."],
          ["Write-Read", "Conflict; read may see before/after write; ordering matters."],
          ["Write-Write", "Conflict; final value depends on order; exclusive locks needed."]
        ]),
        callout("info", "Locking", "Lock guarantees exclusive use of data item to current transaction + prevents another transaction reading inconsistent data. Lock Manager assigns + polices locks. <b>Binary:</b> locked(1)/unlocked(0). <b>Shared:</b> read access with other shared locks. <b>Exclusive:</b> reserved for transaction; no conflicting reads/writes; needed when conflict potential."),
        prose("<p><b>Lock Granularity:</b> Database · Table · Page · Row · Field. DB lock blocks all; table lock blocks table; page lock blocks disk page; row lock permits concurrent access different rows; field lock permits same row if different attributes. Tradeoff concurrency vs locking overhead.</p>"),
        table(["Protocol / Method", "Idea"], [
          ["Two-Phase Locking (2PL)", "Growing phase acquire locks no unlock; shrinking phase release no new locks; conflicting locks cannot coexist; no unlock before lock in transaction; no data affected until locked point; ensures serializability not deadlock prevention."],
          ["Deadlock", "T1 waits T2 unlock; T2 waits T1 unlock. Needs prevention + detection + avoidance. Usually involves exclusive lock; no deadlock among shared locks alone."],
          ["Timestamping", "Unique monotonic increasing timestamp per transaction; explicit order; Wait/Die + Wound/Wait variants."],
          ["Optimistic", "Assume conflicts rare; no locking/timestamps initially; phases read → validation → write; run + validate + commit."],
          ["Recovery", "On abort/failure undo partial changes; restore consistent state; log + commit point; rollback."]
        ]),
        callout("note", "Wait/Die + Wound/Wait", "Older transaction + younger transaction conflicts: Wait/Die older waits, younger dies/reschedules. Wound/Wait older wounds/rolls back younger, younger waits. Exact direction must match lecture.")
      ],
      quiz: [
        q("Scheduler يقرر؟", ["Order of concurrent operations", "CSS colors", "Password hashing", "Content translation"], 0, "Concurrency control scheduling."),
        q("Shared vs Exclusive lock؟", ["Shared read vs reserved read/write access", "Both same", "Exclusive reads only", "No locks"], 0, "Exclusive prevents conflicts."),
        q("2PL phases؟", ["Growing + Shrinking", "Read + Validation + Write only", "Insert + Delete", "ACID + ERD"], 0, "Acquire locks then release; no new acquire after shrinking."),
        q("Deadlock condition؟", ["Cycle of waiting for locks", "One read-read conflict", "ORDER BY", "No transaction"], 0, "Two+ waiting on each other."),
        q("Optimistic phases؟", ["Read + Validation + Write", "Lock all + unlock + read", "ACID + EER + 1NF", "BEGIN + DROP"], 0, "Validate at commit.")
      ]
    }
  ]);

  /* ----------------------------- Glossary additions ----------------------------- */
  if (Array.isArray(CONTENT.glossary)) {
    const extraTerms = [
      ["Transaction", "معاملة / وحدة عمل منطقية لازم تتم كاملة أو تتلغى كاملة.", "UPDATE accounts...; COMMIT;"],
      ["Atomicity", "كل operations الترانزاكشن تتم كاملة أو لا شيء.", "Failure after write(A) before write(B) rolls back."],
      ["Consistency", "Transaction successful بتاخد DB من consistent state لـ consistent state.", "A+B unchanged; constraints satisfied."],
      ["Isolation", "Concurrent transactions can't see partial uncommitted changes.", "No transaction sees half fund transfer."],
      ["Durability", "Committed changes can't be lost due to later failures.", "Committed transfer persists after restart."],
      ["Serializability", "Concurrent schedule equivalent to serial schedule.", "Scheduler + concurrency control."],
      ["COMMIT", "نهاية ناجحة وتثبيت التغييرات permanently.", "COMMIT;"],
      ["ROLLBACK", "نهاية غير ناجحة والتراجع عن كل التغييرات.", "ROLLBACK;"],
      ["Transaction Log", "سجل begin/end + operations + before/after + commit.", "Undo + redo recovery."],
      ["Recovery", "Return DB from inconsistent/current to previously consistent state.", "Undo aborted + redo committed."],
      ["Concurrency Control", "تنسيق transactions المتزامنة وحماية integrity.", "Locking + scheduler + 2PL."],
      ["Scheduler", "Component ordering operations of concurrent transactions.", "Interleave safely."],
      ["Lock", "Guarantees controlled use of data item.", "Shared / Exclusive / Binary."],
      ["Shared Lock", "Read lock compatible with other readers.", "Concurrent SELECT."],
      ["Exclusive Lock", "Reserved read/write access blocking conflicts.", "UPDATE needs exclusive."],
      ["Two-Phase Locking", "Growing + Shrinking lock phases ensuring serializability.", "No new lock after first unlock."],
      ["Deadlock", "Cycle where transactions wait for each other.", "T1 waits X held T2; T2 waits Y held T1."],
      ["Lost Update", "One update overwrites another due to unsafe interleaving.", "X=80 update lost."],
      ["Dirty Read", "Reading temporary uncommitted data that may roll back.", "Temporary Update."],
      ["Unrepeatable Read", "Same item read twice returns different values.", "Changed by another transaction."],
      ["Incorrect Summary", "Aggregate reads items before + after updates.", "Off by N."],
      ["Lock Granularity", "Database / table / page / row / field locking level.", "Row locks improve concurrency."],
      ["Optimistic Concurrency", "Read → Validation → Write without requiring locks.", "Few expected conflicts."],
      ["EER", "Enhanced Entity-Relationship model.", "Superclass/subclass + constraints."],
      ["Superclass", "Entity type shared by subclasses.", "PERSON."],
      ["Subclass", "Entity type inheriting superclass + own attributes.", "STUDENT."],
      ["Specialization", "Top-down creation of subclasses.", "PERSON→STUDENT/FACULTY."],
      ["Generalization", "Bottom-up creation of superclass.", "STUDENT+FACULTY→PERSON."],
      ["Disjoint", "Entity can belong to only one subclass.", "d."],
      ["Overlapping", "Entity can belong to multiple subclasses.", "o."],
      ["Total Participation", "Every superclass entity belongs to subclass.", "Double line."],
      ["Partial Participation", "Entity can belong to no subclass.", "Single line."],
      ["Normalization", "Decompose relations to reduce redundancy + anomalies.", "0NF→1NF→2NF→3NF."],
      ["Insertion Anomaly", "Can't insert data without unrelated data.", "Course needs student."],
      ["Deletion Anomaly", "Deleting row loses needed other fact.", "Last student removes course."],
      ["Modification Anomaly", "Change requires updating duplicates.", "Instructor name."],
      ["Functional Dependency", "A determines B.", "CourseCode→CourseName."],
      ["Candidate Key", "Minimal unique identifier.", "StudentID / CourseCode."],
      ["Partial Dependency", "Depends on part of composite key.", "CourseCode only."],
      ["Transitive Dependency", "A→B→C indirectly.", "CourseCode→InstructorID→Name."],
      ["1NF", "Atomic + no repeating groups.", "Split repeated fields."],
      ["2NF", "1NF + no partial dependencies.", "Split partial FDs."],
      ["3NF", "2NF + no transitive dependencies.", "Split transitive FDs."],
      ["ANSI-SPARC", "Three-level DB architecture.", "External/Conceptual/Internal."],
      ["External Schema", "User view.", "Simplified + tailored."],
      ["Conceptual Schema", "Global logical schema.", "Entities + relationships + constraints."],
      ["Internal Schema", "Physical storage schema.", "Indexing + files + compression."],
      ["Logical Independence", "Conceptual change need not change external schemas.", "ANSI-SPARC."],
      ["Physical Independence", "Internal change need not change logical schemas.", "Storage/index changes."],
      ["Query Processor", "Parse + validate + optimize + execute queries.", "Execution plan."],
      ["Storage Manager", "Physical storage + retrieval + buffers + indexes.", "Disk I/O."],
      ["Data Model", "Conceptual framework for organizing data.", "Relational / Hierarchical / Network."],
      ["Distributed Database", "Database distributed across sites.", "Sharing + autonomy + availability."],
      ["Client–Server", "Clients request services from DB server.", "App → DBMS server."]
    ];
    const existing = new Set(CONTENT.glossary.map(function (g) { return String(g.term || "").toLowerCase(); }));
    extraTerms.forEach(function (t) {
      const key = t[0].toLowerCase();
      if (existing.has(key)) return;
      CONTENT.glossary.push({ term: t[0], ar: t[0], def: t[1], ex: t[2] });
      existing.add(key);
    });
  }
})();
