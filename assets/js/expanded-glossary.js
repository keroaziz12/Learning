/* ============================================================
   Learning Quest — Glossary Expansion (SQL + PHP)
   - توسيع قاموس المصطلحات في المادتين
   - إضافة مصطلحات متقدمة + تعمق تعاريف المفاهيم الأساسية
   ============================================================ */
(function () {
  "use strict";

  function key(term) { return String(term || "").trim().toLowerCase(); }
  function addGlossary(course, items) {
    if (!course) return;
    course.glossary = course.glossary || [];
    const seen = new Set(course.glossary.map(function (g) { return key(g.term); }));
    items.forEach(function (g) {
      if (!g || !g.term || !g.ar || !g.def) return;
      const k = key(g.term);
      if (seen.has(k)) return;
      seen.add(k);
      course.glossary.push({
        term: g.term,
        ar: g.ar,
        def: g.def,
        ex: g.ex || ""
      });
    });
  }
  function findTerm(course, term) {
    if (!course || !course.glossary) return null;
    return course.glossary.find(function (g) { return key(g.term) === key(term); }) || null;
  }
  function deepen(course, term, extraDef, extraEx) {
    const g = findTerm(course, term);
    if (!g) return;
    if (extraDef) g.def = String(g.def || "").trim() + " " + extraDef;
    if (extraEx) g.ex = extraEx;
  }

  /* ========================= SQL GLOSSARY ========================= */
  const SQL = window.CONTENT;

  if (SQL) {
    /* Enrich key existing entries, not just append shallow duplicates. */
    deepen(SQL, "Primary Key", "يجب أن تكون القيمة غير NULL وفريدة، وتُختار عادةً بحيث تتعرف على السجل بثبات دون اعتماد على attributes قابلة للتغيير. يمكن أن يكون PK من عمود واحد (simple) أو أكثر (composite)، ويمكن أن يكون natural key أو surrogate key. Foreign Keys في الجداول الأخرى غالبًا تشير إليه.", "CREATE TABLE customers (id INT PRIMARY KEY, name NVARCHAR(100) NOT NULL);");
    deepen(SQL, "Foreign Key", "بتضمن Referential Integrity: القيمة لازم تطابق Primary Key أو UNIQUE key في جدول مرجعي، أو تكون NULL إذا العمود nullable. يمكن تحديد ON DELETE / ON UPDATE actions مثل CASCADE أو SET NULL أو NO ACTION، والـ FK columns وreferenced columns يفضّل تكون matching types وindexed.", "orders.customer_id → customers.id");
    deepen(SQL, "Candidate Key", "أي key ممكن يتحدد بيها السجل بشكل فريد وminimal؛ من بين candidate keys نختار واحدًا Primary Key والباقي UNIQUE keys. Candidate key مايقدرش يحتوي على attributes زائدة إذا تحقق uniqueness من غيرها.", "customers.id أو customers.email");
    deepen(SQL, "Cardinality", "في ERD، cardinality بتحدد maximum number of related instances (1 أو N/M) بين entities. كمان في query tuning، cardinality بيشير لعدد rows/distinct values المتوقعة؛ estimated vs actual cardinality بيساعد نفهم execution plan.", "1:N / M:N / estimated rows");
    deepen(SQL, "Participation", "بتحدد هل entity participation في relationship total (إجباري) أو partial (اختياري). Total participation يعني كل instance يجب أن يشارك في relationship واحدة على الأقل.", "كل order لازم customer، لكن customer ممكن يكون من غير orders");
    deepen(SQL, "Weak Entity", "كيان بيعتمد على strong entity للـ existence و/أو identification. Weak entity غالبًا partial key + discriminator + FK للـ owner، وPK composite غالبًا owner key + partial key.", "Order_Item مرتبط بـ Order + line_number");
    deepen(SQL, "JOIN", "بيربط rows من جداول حسب condition. INNER يرجع matches؛ LEFT/RIGHT/FULL outer بيحافظ على صفوف من جهة/جهات؛ CROSS Cartesian؛ SELF self join؛ CROSS/OUTER APPLY correlated table expressions في SQL Server. الـ ON filters مش دايمًا equivalent للـ WHERE filters في OUTER JOIN.", "FROM customers c INNER JOIN orders o ON o.customer_id=c.id");
    deepen(SQL, "Subquery", "Query جوه query. Scalar subquery بترجع قيمة واحدة؛ multi-row بترجع set وتستخدم مع IN/ANY/SOME/ALL أو operators مناسبة؛ EXISTS بيختبر presence. Correlated subquery بتشير لأعمدة من outer query وبيتنفذ حسب scoping/optimizer. Derived tables / CTE ممكن تخلي الكود أوضح.", "WHERE price > (SELECT AVG(price) FROM products)");
    deepen(SQL, "CTE", "Named temporary result scope للاستعلام الواحد، يُكتب بـ WITH. يمكن تعريف CTEs متعددة، وrecursive CTE بتتكون anchor + recursive member + UNION ALL + stop condition؛ SQL Server MAXRECURSION. CTE ليس table permanent.", "WITH recent AS (SELECT …) SELECT * FROM recent");
    deepen(SQL, "Stored Procedure", "Routine مخزنة على السيرفر تُنفّذ بـ EXEC/EXECUTE. يمكن تمرير input/output params، defaults، return status، result sets، transactions، TRY/CATCH. Reuse + permissions + encapsulation، لكن performance مش guaranteed. Dynamic SQL يفضّل sp_executesql + params مش concatenation injection.", "CREATE PROCEDURE sales.GetProducts @CategoryID INT …");
    deepen(SQL, "Function", "Routine بترجع scalar أو table أو aggregate. Scalar UDF / iTVF / mTVF / aggregate CLR وwindow functions ليها سياقات مختلفة. Deterministic + schema-bound + side-effects + performance تختلف. Functions غالبًا read-only.", "UPPER(name) / dbo.fn(...) / RETURNS TABLE");
    deepen(SQL, "View", "Named query reusable زي table source. Simple views ممكن تكون updatable؛ aggregate/join views غالبًا لا. WITH SCHEMABINDING + WITH CHECK OPTION + permissions. Indexed View materialized في SQL Server وليها requirements وwrite maintenance. View مش دايمًا snapshot.", "CREATE VIEW sales.ActiveProducts AS SELECT … WHERE is_active=1");
    deepen(SQL, "Soft Delete", "بدل hard DELETE، تعليم الصف كمحذوف بعمود flag/timestamp وفلترة القراءة. يحافظ على history + relationships + restore، لكن يحتاج uniqueness + audit + retention + authorization considerations. الحذف النهائي ممكن لاحقًا بسياسة.", "UPDATE customers SET is_deleted=1 WHERE id=4; SELECT … WHERE is_deleted=0");

    addGlossary(SQL, [
      /* Language + command categories */
      { term: "SQL", ar: "لغة الاستعلام المهيكلة", def: "لغة تقييسية بتستخدم لتعريف وتعديل واستعلام البيانات العلائقية والتحكم في الصلاحيات والمعاملات، مع فروقات dialect بين DBMSs.", ex: "SELECT * FROM products WHERE price > 100;" },
      { term: "DCL", ar: "لغة التحكم في البيانات", def: "أوامر إدارة الصلاحيات مثل GRANT وDENY وREVOKE، بتحدد مين يقدر يعمل إيه على schema/table/procedure وغيرها.", ex: "GRANT SELECT ON dbo.products TO app_user;" },
      { term: "TCL", ar: "لغة التحكم في المعاملات", def: "أوامر transaction control مثل BEGIN TRANSACTION وCOMMIT وROLLBACK وSAVE TRANSACTION، بتحدد boundaries وsavepoints وحالة commit/rollback.", ex: "BEGIN TRAN; …; COMMIT;" },
      { term: "DQL", ar: "لغة الاستعلام", def: "تقسيم بعض الكتب لعائلة Data Query Language، وSELECT بيرجع result sets. في التقسيمات الكلاسيكية ممكن يكون SELECT تحت DML.", ex: "SELECT name FROM customers;" },
      { term: "Schema", ar: "مخطط قاعدة البيانات", def: "البنية المنطقية: tables, columns, keys, constraints, views, routines, permissions، وكمان namespace/schema لتنظيم الكائنات في SQL Server.", ex: "CREATE SCHEMA sales; CREATE TABLE sales.orders (...);" },
      { term: "Instance", ar: "نسخة من DBMS", def: "Server process/system instance تشتغل وتستضيف databases، settings، security، connections، resources. لا تخلط instance بقاعدة بيانات واحدة.", ex: "SQL Server instance → many databases" },
      { term: "Catalog", ar: "كتالوج قاعدة البيانات", def: "System-level catalog/data dictionary يخزن metadata عن databases وobjects وpermissions وsettings. في SQL Server مثال sys.* وINFORMATION_SCHEMA views.", ex: "SELECT * FROM INFORMATION_SCHEMA.TABLES;" },
      { term: "Metadata", ar: "بيانات وصفية", def: "بيانات عن البيانات: table names, column types, constraints, owner, version, statistics, permissions. Data Dictionary بيخزنها والنظام يعتمد عليها في parsing + planning + security.", ex: "column name + type + nullability + PK/FK" },
      { term: "Data Dictionary", ar: "قاموس البيانات", def: "مستودع metadata يصف schema + constraints + relationships + users + permissions + rules. في DBMS عادة system-generated + maintained.", ex: "tables, columns, keys, constraints" },
      { term: "DBA", ar: "مدير قاعدة البيانات", def: "شخص/دور مسؤول عن installation, schema review, security, backup/restore, performance, capacity, recovery, monitoring, patches, governance.", ex: "backup + restore + index + permissions + incident" },
      { term: "Relational Model", ar: "النموذج العلائقي", def: "نموذج بيانات بيمثل البيانات relations/tables من tuples/rows + attributes/columns + domains، وintegrity constraints، وoperations زي select/project/join.", ex: "relation(Student) → rows + attributes" },
      { term: "Relation", ar: "علاقة / جدول", def: "في relational model، relation هو set/bag من tuples على same attributes؛ table تمثل relation instance، وschema تصف name + columns + constraints.", ex: "Students(id, name, major)" },
      { term: "Tuple", ar: "صف في النموذج العلائقي", def: "Collection من attribute name/value pairs تمثل record واحدًا داخل relation؛ في SQL row عمليًا. Relational tuples conceptually unordered by position.", ex: "id=1, name='Ali', major='IT'" },
      { term: "Domain", ar: "مجال القيم", def: "مجموعة القيم المسموحة لـ attribute + type + constraints + semantic meaning. Domain integrity بتتحقق type + CHECK + NULL rules + FK/UNIQUE حسب الحالة.", ex: "price: DECIMAL(10,2) CHECK (price >= 0)" },
      { term: "Attribute Cardinality", ar: "تعدد قيم الخاصية", def: "في ERD، attribute cardinality بتحدد single-valued vs multi-valued، mandatory vs optional، atomic vs composite. لا تخلطها بـ relationship cardinality.", ex: "multi-valued Phone vs single-valued id" },
      { term: "Referential Integrity", ar: "سلامة المرجعية", def: "Foreign key value لازم تطابق key موجودة في referenced table أو تكون NULL لو nullable. DBMS بيفرضها ويختار referential actions.", ex: "orders.customer_id يشاور لـ customers.id موجود" },
      { term: "Entity Integrity", ar: "سلامة الكيانات", def: "Primary key في relational table لا يمكن أن يكون NULL ولا مكرر؛ كل row قابلة للتعرف بشكل فريد.", ex: "id NOT NULL + UNIQUE/PRIMARY KEY" },
      { term: "Domain Integrity", ar: "سلامة المجال", def: "القيم المخزنة يجب أن تكون من نوع/مجال/قيم مسموحة. NOT NULL + CHECK + DEFAULT + type + FK/UNIQUE تساهم.", ex: "CHECK (age >= 0); price DECIMAL(10,2)" },
      { term: "Business Rule", ar: "قاعدة عمل", def: "قيد من المؤسسة يحدد كيفية تخزين البيانات أو التحقق منها أو التصرف. يمكن تطبيقها في constraints + triggers + app + procedures + policy.", ex: "الطالب لا يسجّل أكثر من 6 مقررات" },
      { term: "Data Redundancy", ar: "تكرار البيانات", def: "تخزين نفس المعلومة أكثر من مرة بلا داعي. Redundancy ممكن تسبب inconsistency + storage + update anomalies؛ denormalization ممكن تعمل redundancy مقصودة للأداء مع controls.", ex: "customer phone في كل order بدل customers.phone" },
      { term: "Data Consistency", ar: "اتساق البيانات", def: "البيانات في كل الأماكن غير متعارضة ومطابقة للقيود والحقائق. Constraints + transactions + normalization + validation تساعد.", ex: "name في customers وcopies كلها نفس القيمة" },
      { term: "Data Independence", ar: "استقلالية البيانات", def: "تغيير تفاصيل schema/storage من غير ما يغيّر كل applications. Logical data independence + physical data independence هما النوعان.", ex: "إضافة index من غير تغيير query logic" },
      { term: "Logical Data Independence", ar: "استقلالية البيانات المنطقية", def: "إمكانية تغيير conceptual/logical schema مثل إضافة columns/tables أو إعادة تنظيم من غير ما يتغير external views/applications بالكامل.", ex: "إضافة column من غير كسر SELECTs الحالية" },
      { term: "Physical Data Independence", ar: "استقلالية البيانات الفيزيائية", def: "إمكانية تغيير internal storage details مثل file layout + indexes + clustering + partitioning من غير تغيير logical schema/apps.", ex: "إضافة Index أو تغيير storage" },
      { term: "ANSI-SPARC", ar: "معمارية ANSI-SPARC", def: "نموذج ثلاث مستويات: External schemas للـ users، Conceptual schema للكل، Internal schema للتخزين. يشرح data independence.", ex: "External / Conceptual / Internal" },
      { term: "External Schema", ar: "مخطط خارجي", def: "View مخصص لمستخدم/تطبيق فوق conceptual schema، بيعرض subset + derived data + renames + permissions، ويخفي تفاصيل الباقي.", ex: "CREATE VIEW ActiveProducts AS …" },
      { term: "Conceptual Schema", ar: "مخطط مفاهيمي", def: "البنية المنطقية الكاملة لقاعدة البيانات: entities + attributes + relationships + constraints + data types من غير تفاصيل physical storage.", ex: "tables + columns + PK/FK + rules" },
      { term: "Internal Schema", ar: "مخطط داخلي", def: "تفاصيل physical storage: files + pages + indexes + clustering + partitions + compression + encryption + allocation.", ex: "clustered index + filegroup + page layout" },
      { term: "Data Model", ar: "نموذج البيانات", def: "مجموعة concepts + rules + representations لوصف البيانات والعلاقات والتحويل. Relational + EER + NoSQL document/key-value/graph + hierarchical + network + object.", ex: "Relational / EER / Document / Graph" },
      { term: "Conceptual Design", ar: "التصميم المفاهيمي", def: "مرحلة تحويل requirements إلى conceptual schema/ERD مستقل عن DBMS details. Entities + attributes + relationships + constraints + rules.", ex: "ERD للمستشفى أو المتجر" },
      { term: "Logical Design", ar: "التصميم المنطقي", def: "تحويل conceptual design إلى logical schema للـ DBMS المختار، مثل relational tables + keys + constraints + normalized schemas.", ex: "ERD → tables + FK + PK" },
      { term: "Physical Design", ar: "التصميم الفيزيائي", def: "اختيار storage + indexes + partitioning + clustering + capacity + tuning + security + backup configurations لتحقيق performance + reliability.", ex: "Index + filegroup + retention" },

      /* Keys + relationships */
      { term: "Superkey", ar: "مفتاح فائق", def: "Set من attributes يمكن أن تحدد row فريدًا. Superkey ممكن يحتوي attributes زائدة. Candidate key هو superkey minimal.", ex: "(id) + (id,name) both superkeys if id unique" },
      { term: "Surrogate Key", ar: "مفتاح بديل", def: "Artificial key generated for identification بدل natural business key. مثل IDENTITY + UNIQUEIDENTIFIER، وعادة مستقر + simple + no business meaning.", ex: "customers.id IDENTITY PRIMARY KEY" },
      { term: "Natural Key", ar: "مفتاح طبيعي", def: "Key مستخرج من بيانات العمل ولها meaning في العالم الحقيقي. لازم تفحص uniqueness + immutability + future changes.", ex: "email أو national_id أو ISBN" },
      { term: "Composite Key", ar: "مفتاح مركب", def: "Key مكون من أكثر من attribute. Primary key composite أو unique composite، وforeign keys تشاور لكل components.", ex: "order_details(order_id,product_id)" },
      { term: "Simple Key", ar: "مفتاح بسيط", def: "Key مكون من attribute واحد. Primary key من عمود واحد.", ex: "id INT PRIMARY KEY" },
      { term: "ON DELETE CASCADE", ar: "حذف متسلسل", def: "Referential action بيمسح dependent child rows عندما parent referenced key يُحذف. قوي لكن خطر؛ يجب مراجعة scope + audit + triggers + soft delete.", ex: "ON DELETE CASCADE" },
      { term: "ON UPDATE CASCADE", ar: "تحديث متسلسل", def: "Referential action بيحدث child FK values عندما referenced key في parent يتغير. Surrogate keys stable reduce need.", ex: "ON UPDATE CASCADE" },
      { term: "ON DELETE SET NULL", ar: "ضبط NULL عند الحذف", def: "عندما parent key يُحذف، child FK يصبح NULL. يتطلب nullable FK وتقييم business meaning.", ex: "manager_id ON DELETE SET NULL" },
      { term: "Recursive Relationship", ar: "علاقة متكررة", def: "Entity بتشارك علاقة مع instance تانية من نفس type. FK يشاور لنفس table PK. Self Join + recursive CTE للتسلسلات.", ex: "employees.manager_id → employees.id" },
      { term: "1:1 Relationship", ar: "علاقة واحد لواحد", def: "كل instance من جهة ليها على الأكثر match واحدة من الجهة التانية، وtotal/partial participation تختلف. DB implementation غالبًا shared PK أو UNIQUE FK.", ex: "employee ←→ workstation" },
      { term: "1:N Relationship", ar: "علاقة واحد لكثير", def: "instance واحدة من جهة A يمكن أن ترتبط بأكثر من instance في B، لكن كل instance في B ترتبط بواحدة في A. FK usually in N side.", ex: "customer 1 → N orders" },
      { term: "M:N Relationship", ar: "علاقة كثير لكثير", def: "Instances من A وB ممكن كل واحدة تتعدد matches. Relational DBMS بيحلها junction/associative table with FKs to both + composite PK + optional attributes.", ex: "students ←→ courses via enrollments" },
      { term: "Junction Table", ar: "جدول وصل", def: "Table intermediary لتحويل M:N. غالبًا contains FKs to both sides + PK composite + relationship attributes + constraints.", ex: "order_details(order_id,product_id,quantity,unit_price)" },
      { term: "Self Join", ar: "ربط الجدول بنفسه", def: "JOIN جدول بنفسه باستخدام aliases لتمثيل دورين. يُستخدم recursive/self-referencing relationships ومقارنة rows.", ex: "employees e JOIN employees m ON e.manager_id=m.id" },
      { term: "Specialization", ar: "تخصيص", def: "EER process بتقسم superclass entity إلى subclasses أكثر تفصيلًا مع shared attributes + specific attributes + shared identifier.", ex: "Vehicle → Car, Truck" },
      { term: "Generalization", ar: "تعميم", def: "EER process بيجمع subclasses مشتركة في superclass يحمل common attributes + identifier.", ex: "Car + Truck → Vehicle" },
      { term: "Superclass", ar: "كيان أعلى", def: "Entity type بيشارك attributes + key مع subclasses. Instance superclass ممكن تكون member في subclass subject to constraints.", ex: "Person → Employee, Student" },
      { term: "Subclass", ar: "كيان فرعي", def: "Entity type بيرث shared attributes ويضيف specific attributes. Identifier غالبًا inherited from superclass.", ex: "Employee extends Person" },
      { term: "Disjoint Constraint", ar: "قيد منفصل d", def: "Subclass membership mutually exclusive: instance superclass مايمكنش تكون member في أكثر من subclass.", ex: "d: Part-time OR Full-time" },
      { term: "Overlapping Constraint", ar: "قيد متداخل o", def: "Instance superclass ممكن تكون member في أكثر من subclass.", ex: "o: Person can be Employee + Student" },
      { term: "Total Participation", ar: "مشاركة كاملة", def: "كل instance في entity/class يجب أن تكون member في subclass على الأقل أو participate in relationship. يُرسم double line غالبًا.", ex: "كل Order لازم Customer" },
      { term: "Partial Participation", ar: "مشاركة جزئية", def: "Instances ممكن لا تشارك in relationship/subclass.", ex: "Customer ممكن يكون من غير Orders" },
      { term: "Hierarchy", ar: "هرمية", def: "EER structure بتنشئ subclass trees من superclass. في databases hierarchical queries/recursive CTE للـ self-referencing hierarchies.", ex: "CEO → Manager → Employee" },
      { term: "Lattice", ar: "شبكة وراثة", def: "EER structure بتسمح subclass يورث من أكثر من superclass (multiple inheritance-like shared subclass). Conflicts + duplicate attributes لازم تُدار.", ex: "TemporaryEmployee inherits Employee + Consultant paths" },

      /* Normalization */
      { term: "Normalization", ar: "التطبيع", def: "تقسيم/تنظيم tables عشان نقلل redundancy + insertion/update/deletion anomalies + preserve dependencies + data integrity، عادة progressively 1NF → 2NF → 3NF → BCNF... لكن performance + denormalization يُراجع.", ex: "تقسيم repeating data لجدول مستقل + FK" },
      { term: "Denormalization", ar: "إلغاء التطبيع", def: "إضافة redundancy/derived data أو merging tables عمدًا لتحسين read performance/simplicity، مع costs update complexity + inconsistency + storage؛ يتم بعد evidence + controls.", ex: "order_total cached + recomputed carefully" },
      { term: "Functional Dependency", ar: "اعتمادية وظيفية", def: "X → Y يعني لكل value(s) X unique في relation، value(s) Y one unique. Y functionally dependent on X. Full/partial/transitive + trivial + candidate key concepts.", ex: "student_id → student_name" },
      { term: "Full Functional Dependency", ar: "اعتمادية وظيفية كاملة", def: "X → Y ومفيش proper subset من X يحدد Y. Required to test 2NF on composite key.", ex: "(student_id,course_id) → grade full" },
      { term: "Partial Dependency", ar: "اعتمادية جزئية", def: "Y depends on proper subset من composite key X بدل X كله. 2NF يزيلها عن non-key attributes.", ex: "(student_id,course_id) → student_name depends only student_id" },
      { term: "Transitive Dependency", ar: "اعتمادية انتقالية", def: "X → Y + Y → Z nontrivial + Y not superkey/key conditions ⇒ X → Z indirectly. 3NF يزيلها.", ex: "student_id → department_id → department_name" },
      { term: "1NF", ar: "الشكل الطبيعي الأول", def: "Atomic/non-repeating atomic values + each row unique + each column single domain + no repeating groups/arrays; column order/row order not meaningful conceptually. Nested/multivalued attributes must be split.", ex: "Phone1,Phone2 → phones table" },
      { term: "2NF", ar: "الشكل الطبيعي الثاني", def: "1NF + no partial dependencies: every non-key attribute must depend on entire candidate key, not proper subset. Especially composite keys.", ex: "Move student_name from enrollment to students" },
      { term: "3NF", ar: "الشكل الطبيعي الثالث", def: "2NF + no transitive dependencies: every non-key attribute depends on candidate key, not on another non-key. Equivalent checks X→A requires X superkey or A key attribute.", ex: "Move department info to departments" },
      { term: "BCNF", ar: "صيغة Boyce-Codd", def: "Stronger 3NF: for every nontrivial FD X→Y, X must be a superkey. Some 3NF schemas with overlapping candidate keys + dependencies are not BCNF; decomposition checks preservation.", ex: "BCNF checks key determinants" },
      { term: "Insertion Anomaly", ar: "شذوذ الإضافة", def: "ما يمكنش إضافة معلومة ما لم تتوفر معلومات أخرى غير ذات صلة أو required key data.", ex: "لا يمكن إضافة قسم من غير طالب" },
      { term: "Update Anomaly", ar: "شذوذ التعديل", def: "نفس القيمة مخزنة في صفوف كتير وتعديل بعضها يخلي data inconsistent.", ex: "تغيير department_name في صفوف جزئية" },
      { term: "Deletion Anomaly", ar: "شذوذ الحذف", def: "حذف صف يسبب فقدان معلومات أخرى غير مرتبطة.", ex: "حذف آخر طالب يشيل القسم" },
      { term: "Duplication", ar: "تكرار", def: "نسخ نفس القيمة في أكثر من cells/rows/tables. بيزيد storage + inconsistency + update effort، لكن denormalization ممكن تكون مقصودة.", ex: "customer name repeated per order" },
      { term: "Candidate Key Group", ar: "مجموعة مفاتيح مرشحة", def: "كل minimal sets من attributes التي تحدد rows فريدًا في relation. Primary key يختار واحدة؛ الباقي UNIQUE candidate keys.", ex: "id OR email if both unique + minimal" },

      /* Data types */
      { term: "INT", ar: "عدد صحيح", def: "Integer numeric type. SQL Server int range -2,147,483,648..2,147,483,647; BIGINT/SMALLINT/TINYINT other ranges. IDs + counts.", ex: "id INT IDENTITY PRIMARY KEY" },
      { term: "BIGINT", ar: "عدد صحيح كبير", def: "8-byte signed integer for values beyond INT. Larger storage + range; IDs + counters + large totals.", ex: "views BIGINT NOT NULL DEFAULT 0" },
      { term: "SMALLINT", ar: "عدد صحيح صغير", def: "2-byte signed integer range -32,768..32,767. Save space if range guaranteed.", ex: "stock SMALLINT" },
      { term: "TINYINT", ar: "عدد صحيح صغير جدًا", def: "1-byte integer range 0..255 in SQL Server. Small enumerations/status numeric if truly range-bound.", ex: "priority TINYINT CHECK (priority BETWEEN 1 AND 5)" },
      { term: "DECIMAL", ar: "رقم عشري دقيق", def: "Exact numeric DECIMAL(p,s)/NUMERIC(p,s). p total precision, s scale. Money + rates + quantities where binary floating error unacceptable.", ex: "price DECIMAL(10,2)" },
      { term: "FLOAT", ar: "رقم عشري تقريبي", def: "Approximate floating-point numeric. Good scientific approximate calculations; not ideal financial/exact decimal totals.", ex: "measurement FLOAT" },
      { term: "BIT", ar: "قيمة منطقية", def: "SQL Server BIT stores 0/1/NULL; maps boolean true/false. Constraints + defaults.", ex: "is_active BIT NOT NULL DEFAULT 1" },
      { term: "CHAR", ar: "نص ثابت الطول", def: "Fixed-length non-Unicode string padded to n. Good truly fixed codes. CHAR(1) etc.", ex: "country_code CHAR(2)" },
      { term: "VARCHAR", ar: "نص متغير non-Unicode", def: "Variable-length character data up to n; VARCHAR(MAX) large. Encoding/collation depends server/database/column.", ex: "email VARCHAR(255)" },
      { term: "NCHAR", ar: "نص Unicode ثابت الطول", def: "Fixed-length Unicode string. Arabic + international content. n characters + padding.", ex: "NCHAR(2)" },
      { term: "NVARCHAR", ar: "نص Unicode متغير الطول", def: "Variable-length Unicode (UTF-16 in SQL Server); NVARCHAR(MAX). مناسب العربي + emoji + multi-lingual.", ex: "name NVARCHAR(100)" },
      { term: "VARCHAR(MAX)", ar: "نص طويل non-Unicode", def: "Large variable-length non-Unicode value. Some operations + indexing restrictions; prefer size when practical.", ex: "body VARCHAR(MAX)" },
      { term: "NVARCHAR(MAX)", ar: "نص طويل Unicode", def: "Large variable-length Unicode value. Stored in-row/off-row based size; use for large content.", ex: "content NVARCHAR(MAX)" },
      { term: "DATE", ar: "تاريخ", def: "Date-only value, no time + no timezone. SQL Server range 0001-01-01..9999-12-31.", ex: "order_date DATE" },
      { term: "TIME", ar: "وقت", def: "Time-only value with fractional seconds precision; no timezone + no date.", ex: "start_time TIME" },
      { term: "DATETIME", ar: "تاريخ ووقت legacy", def: "SQL Server legacy date/time type with limited precision + range. New work often uses DATETIME2 unless compatibility requires DATETIME.", ex: "created_at DATETIME" },
      { term: "DATETIME2", ar: "تاريخ ووقت دقيق", def: "Modern SQL Server date/time + high fractional precision + wider range; no timezone. Store UTC + convert for display if needed.", ex: "created_at DATETIME2(3)" },
      { term: "DATETIMEOFFSET", ar: "تاريخ ووقت + timezone", def: "Date + time + timezone offset. Useful multi-timezone apps; normalize storage/display policy.", ex: "2025-01-01T10:00:00+02:00" },
      { term: "SMALLDATETIME", ar: "تاريخ ووقت صغير", def: "Legacy SQL Server type minute precision + narrower range. Usually DATETIME2 for new schemas.", ex: "smalldatetime legacy" },
      { term: "ROWVERSION", ar: "إصدار الصف", def: "SQL Server binary version stamp auto-updated on row change; synonym TIMESTAMP. Not date/time. Used optimistic concurrency; expose/application roundtrip version.", ex: "version ROWVERSION" },
      { term: "UNIQUEIDENTIFIER", ar: "معرّف فريد GUID", def: "128-bit GUID. NEWID() random + NEWSEQUENTIALID() sequential-ish. Globally unique but larger + potentially fragmentation; clustering choice matters.", ex: "public_id UNIQUEIDENTIFIER DEFAULT NEWID()" },
      { term: "IDENTITY", ar: "ترقيم تلقائي للعمود", def: "SQL Server auto-generated integer key IDENTITY(seed,increment). Not guaranteed no gaps. OUTPUT inserted.id + SCOPE_IDENTITY. IDENTITY_INSERT special.", ex: "id INT IDENTITY(1,1) PRIMARY KEY" },
      { term: "SEQUENCE", ar: "تسلسل", def: "Standalone SQL Server sequence number generator not tied to table. NEXT VALUE FOR. Can share across tables + control restart + cache + cycle.", ex: "CREATE SEQUENCE dbo.OrderSeq AS INT START WITH 1" },
      { term: "COLLATION", ar: "قواعد الترتيب والمقارنة", def: "Language + case sensitivity + accent sensitivity + kana/width + version + sorting + comparison rules. Can apply server/database/column/expression.", ex: "COLLATE Latin1_General_CI_AS" },
      { term: "UNICODE", ar: "يونيكود", def: "Standard character repertoire + encodings. SQL Server NVARCHAR/NCHAR + app UTF-8; N prefix for Unicode SQL literals.", ex: "N'نص عربي'" },
      { term: "XML", ar: "نوع XML", def: "SQL Server XML type for well-formed XML + querying + modification + schema collections. Distinct from storing XML in NVARCHAR.", ex: "XML + value + query + nodes" },
      { term: "JSON", ar: "JSON", def: "Semi-structured JSON. Traditionally NVARCHAR + JSON_VALUE/JSON_QUERY/OPENJSON/FOR JSON + ISJSON; SQL Server newer versions add native JSON type + functions depending version.", ex: "OPENJSON(@json)" },
      { term: "COMPUTED COLUMN", ar: "عمود محسوب", def: "Column expression derived from other columns. Persisted + indexed conditions possible; deterministic + precision + schema requirements.", ex: "full_name AS first_name + ' ' + last_name" },
      { term: "CHECK CONSTRAINT", ar: "قيد تحقق", def: "Boolean expression rows must satisfy unless UNKNOWN handling applies; CHECK allows UNKNOWN, only FALSE rejects in SQL Server. Named + simple vs complex + disabling + trusted state.", ex: "CHECK (price >= 0)" },
      { term: "FOREIGN KEY CONSTRAINT", ar: "قيد مفتاح خارجي", def: "Referential constraint + referential actions. Referenced key must match PK/UNIQUE. Naming + indexing + cascade cycle restrictions.", ex: "CONSTRAINT FK_orders_customer FOREIGN KEY(customer_id) REFERENCES customers(id)" },
      { term: "UNIQUE CONSTRAINT", ar: "قيد الفريد", def: "No duplicate values in constrained key. NULL handling differs across DBMS; SQL Server allows one NULL in single nullable unique column.", ex: "CONSTRAINT UQ_customers_email UNIQUE(email)" },
      { term: "NOT NULL", ar: "عمود إلزامي", def: "Disallows NULL in column; distinct from empty string/zero. Application + database validation.", ex: "name NVARCHAR(100) NOT NULL" },
      { term: "DEFAULT", ar: "قيمة افتراضية", def: "Value/expression used when INSERT doesn't provide value; doesn't replace explicit NULL; doesn't enforce NOT NULL alone.", ex: "status NVARCHAR(20) DEFAULT N'Pending'" },

      /* SELECT + query */
      { term: "SELECT", ar: "استعلام قراءة", def: "Retrieve projections + source + filters + grouping + ordering + pagination. SELECT list + FROM + WHERE + GROUP BY + HAVING + ORDER BY evaluation ordering.", ex: "SELECT name FROM products WHERE price>100;" },
      { term: "DISTINCT", ar: "إزالة التكرار", def: "Removes duplicate projected rows. Duplicate = all selected column values equal + NULL handling. Semi-join EXISTS can avoid duplicates.", ex: "SELECT DISTINCT city FROM customers;" },
      { term: "TOP", ar: "أول N صف", def: "SQL Server TOP n / PERCENT / WITH TIES. Without ORDER BY, which rows returned isn't deterministic. ORDER BY influences which.", ex: "SELECT TOP 3 name FROM products ORDER BY price DESC;" },
      { term: "OFFSET FETCH", ar: "ترقيم الصفحات", def: "OFFSET n ROWS FETCH NEXT m ROWS ONLY + ORDER BY required. Keyset pagination can outperform large OFFSET.", ex: "ORDER BY id OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY" },
      { term: "WHERE", ar: "فلترة الصفوف", def: "Filters individual rows before grouping. Boolean TRUE passes; FALSE + UNKNOWN don't. Can't reference SELECT aliases or window outputs at same level generally.", ex: "WHERE price > 100 AND is_active=1" },
      { term: "BETWEEN", ar: "بين قيمتين", def: "Inclusive range <code>BETWEEN a AND b</code>. With NULL yields UNKNOWN. Date ranges + type + boundary checks.", ex: "price BETWEEN 50 AND 100" },
      { term: "IN", ar: "ضمن قائمة", def: "Value equals any in list/query. NULL in list + no match can produce UNKNOWN; NOT IN NULL pitfall. Empty list + driver details.", ex: "category_id IN (1,2,3)" },
      { term: "LIKE", ar: "مطابقة نمط", def: "String pattern matching. SQL Server % any sequence + _ one char + [ ] [^] sets. ESCAPE literal wildcard. Case sensitivity + collation + leading wildcard perf.", ex: "name LIKE N'أ%'; name LIKE 'a\\_%' ESCAPE '\\'" },
      { term: "IS NULL", ar: "فحص NULL", def: "Checks absence/unknown value. = NULL doesn't work because result UNKNOWN. IS NOT NULL reverse.", ex: "WHERE description IS NULL" },
      { term: "AND / OR / NOT", ar: "العوامل المنطقية", def: "Three-valued logic TRUE/FALSE/UNKNOWN. AND false dominates + unknown details; OR true dominates; NOT UNKNOWN remains UNKNOWN. Parentheses.", ex: "(a OR b) AND NOT c" },
      { term: "ORDER BY", ar: "الترتيب", def: "Sorts output ASC/DESC per key + collation + NULL ordering DBMS-specific. Multiple keys. Stable/deterministic adds unique tie-breaker. Required OFFSET FETCH + window output ordering if needed.", ex: "ORDER BY price DESC, name ASC, id" },
      { term: "CASE", ar: "تعبير شرطي", def: "Simple CASE equality or searched CASE boolean. Returns value. CASE in SELECT/WHERE/ORDER + aggregate conditional. ELSE optional.", ex: "CASE WHEN stock=0 THEN 'Out' ELSE 'In' END" },
      { term: "IIF", ar: "شرطي مختصر", def: "SQL Server IIF(condition,true_value,false_value), equivalent simple CASE shorthand. NULL condition treated false + type precedence.", ex: "IIF(stock>0,'In','Out')" },
      { term: "COALESCE", ar: "أول قيمة غير NULL", def: "Returns first non-NULL expression. Multiple args. Type precedence + evaluation cautions. SQL Server COALESCE + ISNULL differences.", ex: "COALESCE(phone,email,N'—')" },
      { term: "ISNULL", ar: "استبدال NULL في SQL Server", def: "SQL Server ISNULL(check_expression,replacement_value), returns replacement if check NULL. Two args + type/replacement length semantics. COALESCE more portable.", ex: "ISNULL(description,N'—')" },
      { term: "NULLIF", ar: "تحويل قيمة متساوية لـ NULL", def: "NULLIF(a,b) returns NULL if a=b else a. Cannot distinguish original NULL. Common NULLIF(divisor,0) to avoid division by zero.", ex: "total / NULLIF(quantity,0)" },
      { term: "CAST", ar: "تحويل نوع", def: "CAST(expression AS target_type). Fails on invalid conversion. Explicit type conversion.", ex: "CAST(price AS INT)" },
      { term: "CONVERT", ar: "تحويل نوع SQL Server", def: "SQL Server CONVERT(type,expression[,style]). Date/style + other conversions. TRY_CONVERT returns NULL on failure.", ex: "CONVERT(VARCHAR(10),order_date,120)" },
      { term: "TRY_CAST", ar: "تحويل آمن", def: "SQL Server TRY_CAST returns NULL instead of error on failed conversion. Doesn't hide all type/size restrictions.", ex: "TRY_CAST(@input AS INT)" },
      { term: "TRY_CONVERT", ar: "تحويل آمن SQL Server", def: "SQL Server TRY_CONVERT returns NULL on conversion failure + optional style. Validate semantic ranges separately.", ex: "TRY_CONVERT(INT,@input)" },
      { term: "COUNT", ar: "عدّ", def: "Aggregate. COUNT(*) counts rows; COUNT(column) counts non-NULL; COUNT(DISTINCT column) unique non-NULL. With GROUP BY per group.", ex: "COUNT(DISTINCT customer_id)" },
      { term: "SUM", ar: "مجموع", def: "Aggregate numeric sum of non-NULL values; returns NULL if no non-NULL. COUNT vs SUM + type + overflow + GROUP BY.", ex: "SUM(total)" },
      { term: "AVG", ar: "متوسط", def: "Average of non-NULL numeric values. Return type/precision differs. COUNT denominator non-NULL. Group filtering WHERE vs HAVING.", ex: "AVG(price)" },
      { term: "MIN / MAX", ar: "أصغر / أكبر", def: "Aggregate min/max of non-NULL values. Works orderable types incl strings + dates; returns NULL if no values.", ex: "MIN(price), MAX(order_date)" },
      { term: "GROUP BY", ar: "تجميع", def: "Forms groups by keys. SELECT nonaggregated + HAVING + ORDER need compatibility. NULLs group together conceptually. Window functions after grouping.", ex: "GROUP BY category_id" },
      { term: "HAVING", ar: "فلترة المجموعات", def: "Filters groups after aggregation. WHERE filters rows before. Conditions can use aggregates + grouped keys.", ex: "HAVING COUNT(*) >= 3" },
      { term: "GROUPING SETS", ar: "مجموعات تجميع", def: "SQL Server GROUP BY GROUPING SETS specifies multiple groupings in one query; ROLLUP + CUBE shorthand. GROUPING_ID/GROUPING detect generated totals + NULLs.", ex: "GROUP BY GROUPING SETS ((category_id),(customer_id),())" },
      { term: "ROLLUP", ar: "تجميع هرمي", def: "SQL Server GROUP BY ROLLUP(...) creates subtotals along hierarchy + grand total. NULLs generated + original NULLs; check GROUPING.", ex: "GROUP BY ROLLUP(category_id, product_id)" },
      { term: "CUBE", ar: "تجميع كل التركيبات", def: "GROUP BY CUBE(...) creates groupings for all combinations + grand total. Can grow exponentially.", ex: "GROUP BY CUBE(region,product)" },
      { term: "WINDOW FUNCTION", ar: "دالة نافذة", def: "Computes across related rows while returning per-row results, no collapse. OVER(PARTITION BY … ORDER BY … frame). Applied after grouping; filter in outer query.", ex: "ROW_NUMBER() OVER (ORDER BY price DESC)" },
      { term: "PARTITION BY", ar: "تقسيم النافذة", def: "Divides window rows into independent partitions/groups. Different from GROUP BY because original rows remain.", ex: "PARTITION BY customer_id" },
      { term: "ROW_NUMBER", ar: "رقم صف", def: "Assigns unique sequential integers 1..n per partition according to ORDER BY. Ties need unique tie-breaker for deterministic result.", ex: "ROW_NUMBER() OVER (ORDER BY price DESC)" },
      { term: "RANK", ar: "ترتيب مع فجوات", def: "Same rank for peers + gap after ties. ORDER BY defines peer equality.", ex: "1,2,2,4" },
      { term: "DENSE_RANK", ar: "ترتيب بلا فجوات", def: "Same rank for peers + no gap after ties.", ex: "1,2,2,3" },
      { term: "NTILE", ar: "تقسيم لمجموعات", def: "Distributes ordered rows into n approximately equal buckets; first buckets can receive extra rows.", ex: "NTILE(4) OVER (ORDER BY score DESC)" },
      { term: "LAG", ar: "قيمة الصف السابق", def: "LAG(column[,offset[,default]]) returns value from earlier row in partition according to ORDER BY.", ex: "LAG(total) OVER (ORDER BY order_date)" },
      { term: "LEAD", ar: "قيمة الصف التالي", def: "LEAD(column[,offset[,default]]) returns value from later row.", ex: "LEAD(total) OVER (ORDER BY order_date)" },
      { term: "FIRST_VALUE", ar: "أول قيمة", def: "Returns first value in current frame according to window ORDER BY. Frame + partition matter.", ex: "FIRST_VALUE(total) OVER (ORDER BY order_date)" },
      { term: "LAST_VALUE", ar: "آخر قيمة", def: "Returns last value in current frame, often current row unless frame expanded. To get partition last use UNBOUNDED FOLLOWING + PRECEDING.", ex: "LAST_VALUE(...) OVER (... ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING)" },
      { term: "WINDOW FRAME", ar: "إطار النافذة", def: "ROWS/RANGE/GROUPS BETWEEN UNBOUNDED PRECEDING/CURRENT ROW/n PRECEDING/FOLLOWING/UNBOUNDED FOLLOWING. Determines which peers rows aggregate/value functions see.", ex: "ROWS BETWEEN 3 PRECEDING AND CURRENT ROW" },
      { term: "RUNNING TOTAL", ar: "مجموع تراكمي", def: "Sum over rows from start to current within partition. Window SUM + ORDER BY + frame UNBOUNDED PRECEDING TO CURRENT.", ex: "SUM(amount) OVER (ORDER BY created_at ROWS UNBOUNDED PRECEDING)" },
      { term: "RECURSIVE CTE", ar: "CTE مكرر", def: "CTE anchor + recursive query using CTE itself + UNION ALL. Stop + MAXRECURSION + cycle detection. Hierarchies + graphs + sequence generation.", ex: "OrgTree manager/employee" },
      { term: "PIVOT", ar: "تحويل صفوف لأعمدة", def: "Reshape values into columns. Conditional aggregation portable; PIVOT operator in SQL Server needs aggregate + explicit pivot values. Dynamic pivot requires safe SQL construction.", ex: "FROM source PIVOT (SUM(amount) FOR month IN (jan,feb)) AS p" },
      { term: "UNPIVOT", ar: "تحويل أعمدة لصفوف", def: "Reshape multiple columns into rows value + attribute name. NULL handling + types; JSON/XML + UNION alternatives.", ex: "UNPIVOT(value FOR month IN(jan,feb,mar))" },
      { term: "DERIVED TABLE", ar: "جدول مشتق", def: "Subquery in FROM with alias, scope outer query. Can contain ORDER BY + TOP + window etc under DBMS rules.", ex: "FROM (SELECT … ) AS x" },
      { term: "TABLE EXPRESSION", ar: "تعبير جدولي", def: "CTE + derived table + view + table-valued function + temp table etc. used as table source. Scope + materialization + reuse differences.", ex: "WITH x AS (...) SELECT * FROM x" },
      { term: "CORRELATED SUBQUERY", ar: "استعلام فرعي مترابط", def: "Inner query references outer query columns; conceptually evaluated per outer row though optimizer can rewrite. EXISTS + correlated scalar + anti-joins.", ex: "WHERE o.customer_id=c.id" },
      { term: "EXISTS", ar: "اختبار وجود", def: "TRUE if subquery returns at least one row. Select list values + NULL inside don't matter; SELECT 1 convention. NOT EXISTS anti-join + NULL safety.", ex: "WHERE EXISTS (SELECT 1 FROM orders WHERE customer_id=c.id)" },
      { term: "NOT IN PITFALL", ar: "مشكلة NOT IN مع NULL", def: "If subquery/list includes NULL, NOT IN can produce UNKNOWN + no rows. Use NOT EXISTS or filter NULL + verify semantics.", ex: "WHERE id NOT IN (1,NULL)" },
      { term: "ANTI JOIN", ar: "ربط سلبي", def: "Return left rows without matching right. NOT EXISTS / LEFT JOIN + right key IS NULL (with key NOT NULL) / NOT IN with NULL checks.", ex: "customers without orders" },
      { term: "SEMI JOIN", ar: "ربط موجب", def: "Return left rows if matching right exists without multiplying left duplicates. EXISTS / IN.", ex: "customers with at least one order" },
      { term: "CROSS JOIN", ar: "الربط الكارتيزي", def: "Cartesian product m×n. No ON. Combinations + calendar + generated grids; avoid accidental explosion.", ex: "sizes CROSS JOIN colors" },
      { term: "RIGHT JOIN", ar: "الربط الأيمن", def: "Preserves all rows from right table; matching left values + NULLs for unmatched. Condition placement matters + can rewrite LEFT swapping tables.", ex: "FROM orders RIGHT JOIN customers …" },
      { term: "OUTER JOIN", ar: "ربط خارجي", def: "LEFT/RIGHT/FULL joins preserve unmatched rows + supply NULLs. WHERE filters on preserved vs non-preserved tables can change to inner.", ex: "LEFT + RIGHT + FULL" },
      { term: "CROSS APPLY", ar: "CROSS APPLY", def: "SQL Server apply right correlated table expression per left row; only left rows with nonempty right results. Right can reference left. TVF + STRING_SPLIT + top-n per group.", ex: "CROSS APPLY STRING_SPLIT(tags,',')" },
      { term: "OUTER APPLY", ar: "OUTER APPLY", def: "SQL Server apply + preserve left rows with NULLs when right returns empty. Correlated table expression.", ex: "OUTER APPLY (SELECT TOP 1 …) AS latest" },
      { term: "SARGABLE", ar: "قابل للبحث بالـ Index", def: "Search argument able predicate shape allows index seek. Avoid functions on indexed column + leading wildcard + type/collation conversions. Final verification execution plan.", ex: "order_date >= @d vs YEAR(order_date)=2025" },

      /* CRUD + DDL */
      { term: "CREATE", ar: "إنشاء", def: "DDL create database/schema/table/view/routine/index/constraint. Constraints + types + naming + ownership.", ex: "CREATE TABLE …" },
      { term: "ALTER TABLE", ar: "تعديل بنية جدول", def: "Add/drop/alter columns + constraints + defaults; type + nullability + computed + rename. Existing data must validate + locks + migrations + versioned scripts.", ex: "ALTER TABLE products ADD note NVARCHAR(200);" },
      { term: "DROP", ar: "حذف كائن", def: "Remove object + structure + dependents permissions checks; DROP TABLE deletes table + rows. Transaction in SQL Server + FK + backups.", ex: "DROP TABLE temp_old;" },
      { term: "TRUNCATE TABLE", ar: "تفريغ جدول", def: "Remove all rows + typically reset identity; FK + permissions restrictions; rollback + logging differs DBMS. Not DELETE WHERE.", ex: "TRUNCATE TABLE staging;" },
      { term: "INSERT", ar: "إضافة صفوف", def: "Add rows values/query. Explicit columns recommended. Multi-row + INSERT SELECT + OUTPUT + identity + defaults + NULL + constraints.", ex: "INSERT INTO products(name,price) VALUES (N'X',10);" },
      { term: "UPDATE", ar: "تعديل صفوف", def: "Set columns for matching rows. WHERE safety. UPDATE FROM + JOIN + TOP + OUTPUT + constraints + triggers + concurrency. Preview SELECT + transaction.", ex: "UPDATE products SET price=price*1.1 WHERE id=1;" },
      { term: "DELETE", ar: "حذف صفوف", def: "Remove matching rows. WHERE safety. DELETE FROM + JOIN/TOP + OUTPUT + FK + triggers + transaction + backup + soft delete considerations.", ex: "DELETE FROM products WHERE id=1;" },
      { term: "MERGE", ar: "دمج upsert/sync", def: "Match source + target + condition and execute WHEN MATCHED + NOT MATCHED + NOT MATCHED BY SOURCE. Unique matching key + duplicates + concurrency + careful clauses.", ex: "MERGE target USING source ON … WHEN MATCHED THEN UPDATE …;" },
      { term: "UPSERT", ar: "إضافة أو تعديل", def: "Operation inserts row if absent + updates if key exists. MERGE + DBMS UPSERT syntax + check-then-insert + concurrency + unique key.", ex: "INSERT … ON CONFLICT … in PostgreSQL; MERGE in SQL Server" },
      { term: "SELECT INTO", ar: "إنشاء جدول من query", def: "SQL Server SELECT … INTO new_table creates + populates table from query. Constraints/indexes + identity + source + existing target checks.", ex: "SELECT id,name INTO products_backup FROM products;" },
      { term: "TEMP TABLE", ar: "جدول مؤقت", def: "Session/local/global temporary table. SQL Server #table local + ##table global; scope + transaction + tempdb + permissions.", ex: "CREATE TABLE #staging (id INT);" },
      { term: "TABLE VARIABLE", ar: "متغير جدول", def: "SQL Server @table DECLARE variable. Scope + transaction + statistics + constraints + cardinality differences vs temp table.", ex: "DECLARE @t TABLE(id INT PRIMARY KEY);" },
      { term: "TRIGGER", ar: "مشغّل", def: "Automatic routine on table/view event. DML INSERT/UPDATE/DELETE + DDL. AFTER + INSTEAD OF. inserted/deleted + per statement SQL Server. Hidden side effects + recursion + transactions.", ex: "AFTER UPDATE audit trigger" },
      { term: "INSERTED", ar: "pseudo-table للقيم الجديدة", def: "SQL Server trigger pseudo-table containing inserted new values or updated new values. UPDATE inserted + deleted. Multi-row.", ex: "SELECT * FROM inserted" },
      { term: "DELETED", ar: "pseudo-table للقيم القديمة", def: "SQL Server trigger pseudo-table containing removed old values or updated old values. UPDATE inserted + deleted. Multi-row.", ex: "SELECT * FROM deleted" },
      { term: "AFTER TRIGGER", ar: "مشغّل بعد الحدث", def: "SQL Server DML trigger runs after operation + constraints. Can rollback. DDL AFTER separate.", ex: "ON products AFTER UPDATE" },
      { term: "INSTEAD OF TRIGGER", ar: "مشغّل بدلاً من الحدث", def: "Runs instead of DML operation; can implement custom behavior + updatable views. Must account original operation + constraints + recursion.", ex: "ON view INSTEAD OF INSERT" },
      { term: "MATERIALIZED VIEW", ar: "View مخزن", def: "Stored query result + refresh + indexing. SQL Server called indexed view; created on view + clustered unique index + restrictions.", ex: "CREATE UNIQUE CLUSTERED INDEX … ON v(...)" },
      { term: "SCHEMA BINDING", ar: "ربط المخطط", def: "WITH SCHEMABINDING prevents changes/deletion to referenced schema objects + requires qualified object names + data type stability. Required indexed views + deterministic checks.", ex: "CREATE VIEW … WITH SCHEMABINDING AS …" },
      { term: "WITH CHECK OPTION", ar: "شرط التحقق عند التعديل", def: "On views, rejects inserts/updates that would make rows leave view selection. Doesn't replace base table constraints.", ex: "CREATE VIEW active AS SELECT…WHERE is_active=1 WITH CHECK OPTION" },
      { term: "OUTPUT", ar: "إرجاع الصفوف المتأثرة", def: "SQL Server OUTPUT clause returns inserted/deleted values from DML. OUTPUT INTO audit. UPDATE inserted/deleted; INSERT inserted; DELETE deleted; MERGE.", ex: "OUTPUT inserted.id, deleted.price, inserted.price" },
      { term: "RETURNING", ar: "إرجاع بعد التعديل", def: "Common DBMS syntax to return inserted/updated/deleted values; SQL Server uses OUTPUT instead.", ex: "INSERT … RETURNING id (PostgreSQL)" },
      { term: "SCOPE_IDENTITY", ar: "آخر identity في الـ scope", def: "SQL Server returns last identity generated in current session + scope. OUTPUT inserted.id more targeted + safe.", ex: "SELECT SCOPE_IDENTITY();" },

      /* Functions + procedures */
      { term: "SCALAR FUNCTION", ar: "دالة scalar", def: "Returns one value. Built-in + user-defined. Performance + inlining + null + type + side effects.", ex: "UPPER(name)" },
      { term: "AGGREGATE FUNCTION", ar: "دالة تجميع", def: "Computes across rows/group + returns one per group. Built-in COUNT/SUM/AVG/MIN/MAX + custom aggregate.", ex: "SUM(price) GROUP BY category_id" },
      { term: "TABLE-VALUED FUNCTION", ar: "دالة ترجع جدول", def: "Returns result set. Inline TVF + multi-statement TVF + SQL Server APPLY + FROM + parameters.", ex: "FROM dbo.GetProducts(@CategoryID)" },
      { term: "INLINE TABLE-VALUED FUNCTION", ar: "iTVF", def: "Single RETURN (SELECT …) TVF; simpler + optimizer can inline. WITH SCHEMABINDING + deterministic separate.", ex: "RETURNS TABLE AS RETURN (SELECT …);" },
      { term: "MULTI-STATEMENT TABLE-VALUED FUNCTION", ar: "mTVF", def: "Builds + returns table variable inside BEGIN/END. More overhead + statistics + performance considerations.", ex: "RETURNS @t TABLE(...) BEGIN … RETURN; END" },
      { term: "DETERMINISTIC", ar: "حتمي", def: "Same inputs + relevant context produce same output. Indexed views + checks + optimizer rely. GETDATE + RAND + nondeterministic UDFs contrast.", ex: "UPPER('a') always 'A'" },
      { term: "SIDE EFFECT", ar: "تأثير جانبي", def: "Operation changes external/server/application state beyond return value. Pure read-only functions + separate commands preferred; some DBMS restrict side effects in functions.", ex: "UPDATE inside function" },
      { term: "EXEC", ar: "تنفيذ إجراء", def: "SQL Server EXEC / EXECUTE invokes procedure or dynamic SQL. Named + positional + OUTPUT + return code + result sets. sp_executesql + params.", ex: "EXEC sales.GetProducts @CategoryID=1;" },
      { term: "SP_EXECUTESQL", ar: "تنفيذ SQL مُعلَّم", def: "SQL Server dynamic SQL execution with parameter definitions + bound parameter values. Better than concatenation injection + plan reuse. Identifiers still need allowlists.", ex: "EXEC sp_executesql @sql, N'@id INT', @id=1;" },
      { term: "PROCEDURE PARAMETER", ar: "بارامتر إجراء", def: "Input + output parameter + default + type + name + NULL. INPUT/OUTPUT + OUTPUT keyword at call + RETURN code separate.", ex: "@CategoryID INT, @Count INT OUTPUT" },
      { term: "RETURN CODE", ar: "رمز إرجاع", def: "Integer status returned from Stored Procedure, usually 0 success + nonzero failure. Result sets + output params separate.", ex: "RETURN 0;" },
      { term: "THROW", ar: "رفع خطأ", def: "SQL Server THROW raises error; THROW; inside CATCH rethrows. Requires semicolon before THROW + error number + message + state overloads. RAISERROR legacy.", ex: "THROW 50001,'Invalid order',1;" },
      { term: "RAISERROR", ar: "رفع خطأ legacy", def: "SQL Server error-raising command + severity + state + printf style; THROW simpler modern. Can work inside CATCH + WITH options.", ex: "RAISERROR('msg',16,1);" },
      { term: "TRY CATCH", ar: "معالجة الأخطاء", def: "SQL Server TRY block + CATCH. ERROR_NUMBER/MESSAGE/SEVERITY/STATE/LINE/PROCEDURE + THROW rethrow + transaction rollback + XACT_ABORT + XACT_STATE.", ex: "BEGIN TRY … END TRY BEGIN CATCH … END CATCH" },

      /* Transactions + concurrency + recovery */
      { term: "TRANSACTION", ar: "معاملة", def: "Logical unit of work with boundaries; atomic success COMMIT or failure ROLLBACK; concurrency isolation; consistent before/after.", ex: "BEGIN TRAN; …; COMMIT;" },
      { term: "ACID", ar: "خصائص المعاملات", def: "Atomicity all/nothing; Consistency valid states; Isolation concurrent transactions appear per isolation; Durability committed changes survive failure + recovery.", ex: "Atomicity + Consistency + Isolation + Durability" },
      { term: "ATOMICITY", ar: "الذرية", def: "Transaction operations commit together or none. No partial committed work. Recovery undoes incomplete.", ex: "تحويل بنكي يفشل الخصم أو الإضافة معًا" },
      { term: "CONSISTENCY (ACID)", ar: "الاتساق في ACID", def: "Transaction takes DB from valid state to valid state, preserving constraints + invariants. Application invariants + concurrency considerations.", ex: "accounts total preserved" },
      { term: "ISOLATION", ar: "العزل", def: "Concurrent transactions don't interfere per selected isolation level. Levels READ UNCOMMITTED/COMMITTED + REPEATABLE READ + SERIALIZABLE + SNAPSHOT + tradeoffs.", ex: "SERIALIZABLE" },
      { term: "DURABILITY", ar: "الديمومة", def: "Once COMMIT returns, committed data survives crash + system restart per DBMS guarantees. Transaction log + recovery + storage + replication.", ex: "COMMIT then power loss" },
      { term: "COMMIT", ar: "تثبيت", def: "Makes transaction changes permanent + durable + releases resources per DBMS + applies isolation. COMMIT can fail + error handling.", ex: "COMMIT TRANSACTION;" },
      { term: "ROLLBACK", ar: "تراجع", def: "Undo transaction changes. ROLLBACK full transaction or named savepoint partial. Savepoint syntax differs.", ex: "ROLLBACK TRANSACTION;" },
      { term: "SAVEPOINT", ar: "نقطة حفظ", def: "Named marker inside transaction allows partial rollback without canceling entire transaction. Savepoint names + nesting + DBMS differences.", ex: "SAVE TRANSACTION sp1; ROLLBACK TRANSACTION sp1;" },
      { term: "BEGIN TRANSACTION", ar: "بداية معاملة", def: "Explicitly starts transaction. BEGIN TRAN in SQL Server + nested transaction nuance + matching COMMIT/ROLLBACK + error handling.", ex: "BEGIN TRAN;" },
      { term: "@@TRANCOUNT", ar: "عدد المعاملات النشطة", def: "SQL Server number of active transactions in session. Check inside CATCH before ROLLBACK + nested transactions.", ex: "IF @@TRANCOUNT > 0 ROLLBACK;" },
      { term: "XACT_ABORT", ar: "إلغاء تلقائي عند الخطأ", def: "SQL Server SET XACT_ABORT ON makes runtime errors abort + rollback transaction in many scenarios. TRY/CATCH + rollback still + statement atomicity.", ex: "SET XACT_ABORT ON;" },
      { term: "CONCURRENCY", ar: "التزامن", def: "Multiple transactions/users accessing data simultaneously. Need correctness + performance. Locks + MVCC + isolation + deadlocks + retry + atomic operations.", ex: "two users UPDATE same row" },
      { term: "SERIALIZABILITY", ar: "قابلية التسلسل", def: "Concurrent schedule equivalent to some serial order. SERIALIZABLE + snapshot considerations. Conflict serializable + view serializable + higher isolation.", ex: "Scheduler tests" },
      { term: "LOST UPDATE", ar: "فقدان تحديث", def: "Two read-modify-write transactions overwrite each other; last writer wins losing earlier change. Locks + higher isolation + atomic UPDATE + optimistic version checks.", ex: "A/B read 100 then both write based on stale value" },
      { term: "DIRTY READ", ar: "قراءة غير مثبتة", def: "Reading uncommitted changes another transaction later rolls back. READ UNCOMMITTED allows; higher isolation prevents.", ex: "Read value then other rollback" },
      { term: "NONREPEATABLE READ", ar: "قراءة غير قابلة للتكرار", def: "Same row read twice in transaction returns different committed value because another transaction changed it. REPEATABLE READ/SERIALIZABLE/SNAPSHOT considerations.", ex: "Read row; other commits; read again differs" },
      { term: "UNREPEATABLE READ", ar: "قراءة غير قابلة للتكرار", def: "Synonym in some course materials for nonrepeatable read: committed value changed between reads.", ex: "Repeatable read problem" },
      { term: "PHANTOM", ar: "صف وهمي / Phantom", def: "Same query returns different rows on repetition because another transaction inserts/deletes matching rows. SERIALIZABLE/SNAPSHOT + key-range locking + range checks.", ex: "COUNT changes due new matching insert" },
      { term: "INCORRECT SUMMARY", ar: "ملخص غير صحيح", def: "Aggregation reading while concurrent modifications happen can return summary not matching stable database state. Higher isolation + snapshot + locks + rechecks.", ex: "SUM during concurrent inserts/updates" },
      { term: "LOCKING", ar: "القفل", def: "Synchronization to prevent incompatible concurrent access. Shared + exclusive + binary + lock granularity + duration + intention locks + lock escalation.", ex: "Shared read lock + exclusive write lock" },
      { term: "SHARED LOCK", ar: "قفل مشترك", def: "Allows other shared reads but prevents incompatible exclusive writes until release. Duration depends isolation + hints.", ex: "READ COMMITTED shared read locks" },
      { term: "EXCLUSIVE LOCK", ar: "قفل حصري", def: "Prevents incompatible shared + exclusive access until release. Usually acquired for writes.", ex: "UPDATE row lock" },
      { term: "LOCK GRANULARITY", ar: "مستوى القفل", def: "Resource scope locked: row/page/table/database/key range + schema + extent. Smaller increases concurrency + overhead; larger reduces overhead + concurrency.", ex: "row + page + table + key-range" },
      { term: "TWO-PHASE LOCKING", ar: "القفل ثنائي المرحلة", def: "Protocol growing phase acquires locks + shrinking phase releases; no new locks after first release. Basic 2PL + strict 2PL + rigorous variants. Serializability.", ex: "Expanding → Shrinking" },
      { term: "DEADLOCK", ar: "تعطل", def: "Cycle of transactions each waiting for resources held by another. Detection victim + timeout + retry + consistent ordering + short transactions + indexing.", ex: "A waits B lock; B waits A lock" },
      { term: "TIMESTAMPING", ar: "الترتيب بالـ timestamps", def: "Concurrency control assigning transaction timestamps to order operations + validate read/write timestamps + abort conflicts. Wait-die + wound-wait variants.", ex: "Read/Write timestamps per row" },
      { term: "OPTIMISTIC CONCURRENCY", ar: "تزامن متفائل", def: "Assume no conflict + verify at commit/update + retry. Version column + rowversion + CAS + conflict detection. Lower locks + possible aborts.", ex: "WHERE id=@id AND version=@oldVersion" },
      { term: "PESSIMISTIC CONCURRENCY", ar: "تزامن متشائم", def: "Lock resources before read/modify to prevent conflicts. UPDLOCK + HOLDLOCK + locks + contention.", ex: "SELECT … WITH (UPDLOCK,HOLDLOCK)" },
      { term: "SCHEDULER", ar: "المُجدول", def: "Component ordering concurrent transaction operations + locking + scheduling. Conflict schedule + serializability + recovery + performance.", ex: "Schedule reads/writes order" },
      { term: "RECOVERY", ar: "الاسترجاع", def: "Restore consistent + durable state after crash/failure + rollback incomplete + redo committed + backups + restore + replay log.", ex: "UNDO + REDO + checkpoint" },
      { term: "TRANSACTION LOG", ar: "سجل المعاملات", def: "Durable log of changes + transaction boundaries + before/after images + checkpoints + LSNs. Recovery + atomicity + durability + backup.", ex: "COMMIT + ROLLBACK + REDO + UNDO" },
      { term: "DEFERRED WRITE", ar: "كتابة مؤجلة", def: "Recovery strategy writes changed pages later; recovery may need REDO committed + UNDO incomplete + disk state checks.", ex: "COMMIT log before page write" },
      { term: "WRITE-THROUGH", ar: "كتابة فورية", def: "Changed data written to disk before/on commit vs buffered lazy writes. Recovery requirements + performance.", ex: "No dirty pages after commit" },

      /* Performance + security + project */
      { term: "INDEX", ar: "فهرس", def: "Auxiliary structure speeds lookup + ordering + joins. Clustered + nonclustered + composite + covering + unique + filtered + full-text. Writes + storage + maintenance + statistics.", ex: "CREATE NONCLUSTERED INDEX IX_Products_Price ON products(price);" },
      { term: "CLUSTERED INDEX", ar: "فهرس مجمّع", def: "Physical/logical ordering of table data by key; SQL Server one per table + clustered key + PK choice. Separate clustered from primary key.", ex: "PRIMARY KEY uses clustered unless NONCLUSTERED" },
      { term: "NONCLUSTERED INDEX", ar: "فهرس غير مجمّع", def: "Separate index structure containing key + row locator + included columns. Multiple per table. Selectivity + query + write cost.", ex: "CREATE INDEX … ON products(price) INCLUDE(name);" },
      { term: "COVERING INDEX", ar: "فهرس شامل", def: "Index contains all columns needed by query key + output + filters + joins + ordering, avoiding key lookup.", ex: "INCLUDE(...)" },
      { term: "KEY LOOKUP", ar: "بحث للصف", def: "Plan operation uses nonclustered match then retrieves missing columns from clustered/RID row. Covering index can eliminate.", ex: "Key Lookup + INCLUDE" },
      { term: "SCAN VS SEEK", ar: "Scan مقابل Seek", def: "Scan reads many/all pages/rows; seek navigates key + reads matching range. Context + selectivity + filters + output matter.", ex: "Index Seek + Index Scan" },
      { term: "EXECUTION PLAN", ar: "خطة التنفيذ", def: "DBMS chosen query plan operators + order + cost + actual + estimated. Scan/Seek + joins + sorts + spills + CPU + IO + row estimates + actual.", ex: "SET STATISTICS IO ON; actual plan" },
      { term: "STATISTICS", ar: "إحصاءات", def: "Distribution + density + histograms + row counts used optimizer. Keep updated + sample + auto create/update + stale + inspect.", ex: "UPDATE STATISTICS products;" },
      { term: "FRAGMENTATION", ar: "تشظيّ الفهرس", def: "Index pages/order + free space fragmentation. Reorganize + rebuild + fill factor + page splitting + workload + measure.", ex: "sys.dm_db_index_physical_stats" },
      { term: "GRANT", ar: "منح صلاحية", def: "Allow principal permission on object/schema + scope. Least privilege + roles + ownership + DENY interactions.", ex: "GRANT SELECT ON table TO role;" },
      { term: "DENY", ar: "رفض صلاحية", def: "SQL Server explicit prohibition which takes precedence over GRANT in inheritance chain + scope; distinguish REVOKE removing grant/deny.", ex: "DENY DELETE ON table TO user;" },
      { term: "REVOKE", ar: "سحب صلاحية", def: "Remove previously granted or denied permission entry + cascade depending. REVOKE isn't always DENY.", ex: "REVOKE SELECT ON table FROM user;" },
      { term: "BACKUP", ar: "نسخة احتياطية", def: "Copy database + transaction log for recovery. Full + differential + log + snapshot + verification + offsite + retention + restore testing + RPO/RTO.", ex: "BACKUP DATABASE …" },
      { term: "RESTORE", ar: "استرجاع نسخة احتياطية", def: "Recover database + logs + point-in-time + norecovery/recovery + test + verify + permissions + incident process.", ex: "RESTORE DATABASE …" }
    ]);
  }

  /* ========================= PHP GLOSSARY ========================= */
  const PHP = window.PHP_CONTENT;

  if (PHP) {
    deepen(PHP, "Prepared Statement", "SQL structure sent separately from bound values; value parameters can't replace identifiers/table/column names. Named + positional. bindValue + bindParam + types + NULL + driver + ATTR_EMULATE_PREPARES considerations. Prepared statements prevent value injection but not unsafe dynamic SQL structure.", "SELECT * FROM users WHERE email = :email");
    deepen(PHP, "SQL Injection", "Untrusted input changes SQL structure. Defense prepared + bound values + identifier allowlists + least privilege + error hiding + validation + second-order injection checks. Blind + UNION + error-based + time-based variants.", "' OR 1=1 -- attempted as value stays data");
    deepen(PHP, "XSS", "Cross-site scripting output injection. Stored + reflected + DOM. Context-aware output escaping + CSP + validation + safe rich HTML + not relying only sanitization. htmlspecialchars protects HTML contexts, not JS/CSS/URL automatically.", "htmlspecialchars($s, ENT_QUOTES, 'UTF-8')");
    deepen(PHP, "CSRF", "Cross-site request forgery tricks browser sending authenticated request. Random per-session token + hash_equals + SameSite + reauth for sensitive + POST + origin checks + scope + expiry.", "$token=bin2hex(random_bytes(32));");
    deepen(PHP, "password_hash", "Creates salted password hash using password_hash($password, PASSWORD_DEFAULT); verify password_verify; password_needs_rehash after algorithm/options upgrades. Never MD5/SHA1/plain. Rate limiting.", "password_hash($password, PASSWORD_DEFAULT)");
    deepen(PHP, "Session", "Server-side per-user data keyed by session id; browser usually stores id cookie. Lifecycle + regeneration + fixation + hijacking + expiry + secure cookie + logout + flash + CSRF separate. session_start first output.", "session_start(); $_SESSION['user_id']=$id;");
    deepen(PHP, "MVC", "Separation Model domain/persistence + View escaped output + Controller request/response orchestration. Router + services + repositories + layouts + CSRF + authorization. Not one giant file.", "public/index.php + src + templates");
    deepen(PHP, "PDO", "PHP Database Objects abstraction. Connection + prepared + query + exec + transactions + fetch + errors. PDO::ERRMODE_EXCEPTION + driver + DSN + secrets + charset.", "new PDO($dsn,$user,$pass,$options)");
    deepen(PHP, "Exception", "Throwable exception object + message + code + previous + stack. try/catch/finally + custom + rethrow + don't hide + production logs + user-friendly output + correct type. Error separate.", "try { … } catch (Throwable $e) { … }");
    deepen(PHP, "Composer", "Dependency manager. composer.json + lock + vendor + require + install + update + dump-autoload + PSR-4 + security audit + version constraints.", "composer require vendor/package");
    deepen(PHP, "Foreach", "Iterate arrays + keys + values + insertion order. Foreach by value copy-on-write vs &$value + unset + nested + arrays + traversal; don't mutate carelessly.", "foreach ($a as $k => $v) …");
    deepen(PHP, "Regular Expression", "PCRE patterns + delimiters + anchors + classes + quantifiers + groups + alternation + modifiers + backrefs + callbacks + matching/replacement/splitting + ReDoS + don't use regex as HTML sanitizer.", "/^01[0125][0-9]{8}$/");
    deepen(PHP, "$_FILES", "Uploaded file metadata + tmp_name + name + type + size + error. Don't trust client name/type + check UPLOAD_ERR_OK + size + server-side content + extension allowlist + random destination + permissions + no execution + path traversal + move_uploaded_file.", "$_FILES['avatar']['tmp_name']");
    deepen(PHP, "htmlspecialchars", "Escapes & < > quotes according flags + charset for HTML output. ENT_QUOTES + UTF-8. Contextual output escaping + not SQL injection + not JS/CSS/URL + not rich HTML sanitization.", "htmlspecialchars($s, ENT_QUOTES, 'UTF-8')");

    addGlossary(PHP, [
      /* Runtime + language */
      { term: "PHP CLI", ar: "سطر أوامر PHP", def: "Command-line interface php. php -v + -m + -i + -l + -S + -a + script + args. Separate ini + SAPI + environment from web server.", ex: "php -l app.php; php -S localhost:8000" },
      { term: "php.ini", ar: "إعدادات PHP", def: "Main PHP configuration. display_errors + error_reporting + log_errors + error_log + memory_limit + max_execution_time + upload sizes + extension + timezone + charset + opcache. php_ini_loaded_file.", ex: "php -i | find php.ini" },
      { term: "display_errors", ar: "عرض الأخطاء", def: "Whether PHP errors print in output. Development 1 + E_ALL; production display_errors=0 + log_errors=1 + protected error_log + user-friendly output.", ex: "display_errors=0" },
      { term: "error_reporting", ar: "مستوى الأخطاء", def: "Which error levels are reported/handled. E_ALL recommended + then filter output. error_reporting(E_ALL).", ex: "error_reporting(E_ALL);" },
      { term: "log_errors", ar: "تسجيل الأخطاء", def: "Log PHP errors + exceptions + fatal shutdown errors to error_log or server log. Production + protected + no secrets + rotation.", ex: "log_errors=1" },
      { term: "error_log", ar: "سجل الأخطاء", def: "Function logs message to PHP/system log + optionally file + email not recommended. php.ini error_log destination + permissions + no secrets.", ex: "error_log($e->getMessage());" },
      { term: "phpinfo()", ar: "معلومات بيئة PHP", def: "Prints PHP version + ini + extensions + environment + server. Development diagnostic; not public production due info disclosure + secrets.", ex: "phpinfo(); // development only" },
      { term: "XAMPP", ar: "بيئة XAMPP", def: "Local Apache + PHP + MariaDB/MySQL + Perl stack for Windows. Laragon alternative. Check extension + PHP ini + server document root + logs.", ex: "C:\\xampp\\php\\php.ini" },
      { term: "Laragon", ar: "بيئة Laragon", def: "Local PHP development environment + web server + DB + services + project scaffolding. Configure PHP version + extensions + SSL + hosts.", ex: "laragon/www/project" },
      { term: "Packagist", ar: "سجل حزم Composer", def: "Public package repository for Composer packages. Require version constraints + lock + trust + security + maintenance + source repo.", ex: "composer require monolog/monolog" },
      { term: "PSR-4", ar: "تحميل classes تلقائي PSR-4", def: "Autoloading standard mapping namespace prefix to directory; App\\Model\\User → src/Model/User.php. Composer + case + extension + dump-autoload.", ex: "\"autoload\": {\"psr-4\": {\"App\\\\\":\"src/\"}}" },
      { term: "Namespace", ar: "namespace", def: "Organizes classes/functions/constants + avoids name collisions + PSR-4. namespace first + use + aliases + fully-qualified + relative + global.", ex: "namespace App\\Model;" },
      { term: "use", ar: "استيراد namespace", def: "Imports class/function/constant name + aliases inside namespace. Doesn't itself include/require file; autoloader handles.", ex: "use App\\Service\\Mailer as Mail;" },
      { term: "require_once", ar: "تضمين مرة واحدة إجباري", def: "Require file + skip if already loaded. Fatal if missing. Same for include_once except include warning. __DIR__ reliable path.", ex: "require_once __DIR__.'/vendor/autoload.php';" },
      { term: "include_once", ar: "تضمين مرة واحدة اختياري", def: "Include file + skip if already loaded. Warning + continue if missing unlike require_once fatal.", ex: "include_once 'config.php';" },
      { term: "__DIR__", ar: "مجلد الملف", def: "Magic constant containing directory of current file. __FILE__ + __LINE__ + __FUNCTION__ + __METHOD__ + __CLASS__ + __TRAIT__ + __NAMESPACE__.", ex: "__DIR__.'/config.php'" },
      { term: "Magic Constant", ar: "ثابت سحري", def: "Constants provided by PHP resolved contextually, e.g. __DIR__ __FILE__ __LINE__ __CLASS__ __METHOD__ __FUNCTION__ __NAMESPACE__ __TRAIT__.", ex: "__DIR__" },
      { term: "Scalar Type", ar: "نوع scalar", def: "int + float + string + bool. Nullable + union + strict + coercion. Separate array + object + resource + null + mixed.", ex: "function f(int|string $x): void {}" },
      { term: "Integer", ar: "عدد صحيح", def: "Whole number int. Platform max/min + overflow to float + integer division + bases + separators + numeric string + strict_types.", ex: "$age = 21;" },
      { term: "Float", ar: "عدد عشري", def: "Floating-point number. Approximate binary + precision + NAN + INF + float + numeric string + rounding + money use integer cents/string decimal + extension.", ex: "$price = 49.99;" },
      { term: "String", ar: "نص", def: "Byte string + length. Single + double + heredoc + nowdoc + interpolation + concat + escaping + UTF-8 + mb_* + offsets + immutable value copies.", ex: "$name = 'Ali';" },
      { term: "Boolean", ar: "قيمة منطقية", def: "true + false. Falsy + truthy + conversion + strict comparison + type + filter_var + return + PDO types.", ex: "if ($ok === true) …" },
      { term: "Null", ar: "NULL", def: "Special no-value type. isset + array_key_exists + empty + ?? + ??= + nullable + coalescing + type + NULL vs false + empty string + 0 + missing key.", ex: "$value = null;" },
      { term: "Resource", ar: "Resource", def: "Special hold on external resource in older PHP APIs. Close + release + check type + replacements object wrappers in modern APIs.", ex: "stream + curl + db resources" },
      { term: "Object", ar: "كائن", def: "Instance + properties + methods + class + visibility + identity + references + clone + serialize + __construct + type + stdClass.", ex: "$user = new User();" },
      { term: "Callable", ar: "Callable", def: "Value callable as function. Function name + closure + arrow + [object,method] + [Class,method] + Class::method + first-class callable + call_user_func.", ex: "$fn = strlen(...);" },
      { term: "Iterable", ar: "Iterable", def: "Parameter/return type accepting arrays + Traversable + generators. foreach + yield + array functions only arrays.", ex: "function run(iterable $items) {}" },
      { term: "Mixed", ar: "نوع Mixed", def: "Any type. Weak runtime contract; validate + narrow + doc + match + get_debug_type + return + nullable included in mixed.", ex: "function inspect(mixed $x): void {}" },
      { term: "Void", ar: "Void return", def: "Return type means no return value; return; allowed + return value not + called expression value not.", ex: "function log(string $s): void {}" },
      { term: "Never", ar: "Never return", def: "Return type means function never returns normally; throws + exits + infinite loop. Noreturn + halt + process + type checking.", ex: "function fail(): never { throw new Exception(); }" },
      { term: "Nullable Type", ar: "نوع يقبل NULL", def: "?Type + Type|null. Null + value + type + optional not same missing param + property + return.", ex: "function find(int $id): ?User {}" },
      { term: "Union Type", ar: "نوع Union", def: "Value can satisfy one of several types e.g. int|string. False + null + mixed + duplicates + nullable + narrowing.", ex: "int|string|null" },
      { term: "Intersection Type", ar: "نوع Intersection", def: "Value must satisfy all listed class/interface types e.g. Countable&Iterator. Not scalar; DNF supported in newer PHP.", ex: "Countable&Iterator" },
      { term: "Strict Types", ar: "أنواع صارمة", def: "declare(strict_types=1); first statement per file. Calls from this file scalar args + returns for functions defined here strict; otherwise coercion. Not retroactive global switch + caller/callee nuance.", ex: "declare(strict_types=1);" },
      { term: "Type Juggling", ar: "تحويل الأنواع الضمني", def: "PHP implicit conversion in operations + function args when coercive. Numeric strings + bool + null + arrays + concatenation + arithmetic. Prefer strict + explicit + validation.", ex: "\"5\" + 1 vs \"5\" . 1" },
      { term: "Variable Scope", ar: "نطاق المتغير", def: "Local inside functions + global request scope + superglobals + global + $GLOBALS + static + class scope. Include scope + references + unset.", ex: "function f(){ global $x; }" },
      { term: "Global", ar: "الكلمة global", def: "Inside function, global $x aliases global variable + $GLOBALS['x']. Prefer params + return + DI; not class property.", ex: "global $config;" },
      { term: "Static Variable", ar: "متغير static", def: "Variable inside function retains value between calls. Class static property + method separate. Initialization + recursion + testing + reset.", ex: "static $count=0; $count++;" },
      { term: "Reference", ar: "مرجع", def: "Alias to same value. $b=&$a + function &$param + return refs + foreach &$value + unset + NOT copy. Avoid unless necessary.", ex: "$b =& $a;" },
      { term: "Variadic", ar: "بارامترات متعددة", def: "function f(...$args) collects extra args array. Typed variadic + named + spread + required params + keyed unpacking version checks.", ex: "function sum(int ...$nums): int" },
      { term: "Spread", ar: "Spread", def: "...$array in call expands elements as args; array spread + named + string keys + argument unpacking + version + array union + merge + variadic.", ex: "$fn(...$args); [...$a,...$b];" },
      { term: "Named Arguments", ar: "Arguments مسمّاة", def: "Call paramName: value instead of order. Skip optional + order + unknown + reserved + integer keys + library API stability + not array keys.", ex: "foo(name: 'Ali', id: 1);" },
      { term: "Default Argument", ar: "قيمة افتراضية لبارامتر", def: "Value used when caller omits param. Constant expression + nullable + type + order + named args + explicit NULL differs + default evaluated.", ex: "function f(int $x=0) {}" },
      { term: "Return Type", ar: "نوع الإرجاع", def: "Declared type returned. Scalar + class + nullable + union + void + never + mixed + covariance + strict + LSP + no implicit null.", ex: "function total(): float" },
      { term: "Closure", ar: "Closure", def: "Anonymous function object. use + & + $this + static + callable + binding + recursion + invoke + arrow alternative.", ex: "$fn=function($x)use($n){return $x+$n;};" },
      { term: "Arrow Function", ar: "Arrow function", def: "fn(params) => single expression. Auto-capture by value + concise + no statements + no reference return + $this + static version details.", ex: "$triple=fn($x)=>$x*3;" },
      { term: "First-class Callable", ar: "Callable first-class", def: "Closure creation using callable(...) syntax e.g. strlen(...), $obj->method(...), Class::method(...). PHP 8.1. Arguments omitted at creation + called later.", ex: "$fn=strlen(...);" },
      { term: "Match", ar: "Match expression", def: "PHP 8 expression matching strict === + arms + comma conditions + default + no fallthrough + no break + UnhandledMatchError + return value.", ex: "match($x){1=>'a',2=>'b',default=>'c'}" },
      { term: "Switch", ar: "Switch", def: "Case selection. Loosely compared cases + break + fallthrough + default + no automatic break + block scope considerations. match strict + expression alternative.", ex: "switch($x){case 1:…;break;}" },
      { term: "Break", ar: "Break", def: "Exit current loop/switch + optional numeric depth for nested. Break in match no need.", ex: "break 2;" },
      { term: "Continue", ar: "Continue", def: "Skip rest of current iteration + optional numeric nested depth. Loop condition + increment still apply.", ex: "continue;" },

      /* Strings + arrays */
      { term: "strlen", ar: "طول النص بالـ bytes", def: "Returns byte count not necessarily character count. mb_strlen for Unicode.", ex: "strlen($s); mb_strlen($s,'UTF-8');" },
      { term: "mb_strlen", ar: "طول النص multibyte", def: "Counts characters according encoding. UTF-8 + extension + grapheme clusters separate grapheme_strlen + emoji.", ex: "mb_strlen('طالب','UTF-8');" },
      { term: "substr", ar: "قص جزء من النص", def: "Substring by byte offsets + negative. mb_substr Unicode + boundaries + binary + length.", ex: "substr($s,0,5); mb_substr($s,0,5,'UTF-8');" },
      { term: "strpos", ar: "بحث عن موقع نص", def: "Byte offset or false. Strict checks. stripos case + mb_strpos Unicode + strrpos + str_contains + leading.", ex: "if (strpos($s,'x') !== false) …" },
      { term: "str_contains", ar: "احتواء نص", def: "Whether needle occurs in haystack. Empty needle true. Case + collation + mb + str_starts_with + str_ends_with.", ex: "str_contains($s,'PHP');" },
      { term: "str_replace", ar: "استبدال نص", def: "Replace all occurrences search→replace + arrays + count + case-insensitive str_ireplace + substr_replace + regex preg_replace.", ex: "str_replace('a','b',$s);" },
      { term: "sprintf", ar: "تنسيق نص", def: "Return formatted string. %s + %d + %f + %.2f + padding + width + position + printf + number_format + locale + type.", ex: "sprintf('%s: %.2f',$name,$price);" },
      { term: "number_format", ar: "تنسيق رقم", def: "Thousands separators + decimals + custom separators + rounding + locale considerations + numeric input + not calculation precision.", ex: "number_format($n,2);" },
      { term: "trim", ar: "إزالة المسافات الطرفية", def: "Remove whitespace + custom charlist from both ends. ltrim + rtrim + not inside + Unicode + byte + form empty validation.", ex: "trim($_POST['name'] ?? '');" },
      { term: "Heredoc", ar: "Heredoc", def: "Multi-line string with interpolation. <<<EOT … EOT; + escaping + closing marker + indentation + nowdoc + HTML + JS + SQL safety still output context.", ex: "<<<EOT\nHello $name\nEOT;" },
      { term: "Nowdoc", ar: "Nowdoc", def: "Multi-line raw string no interpolation <<<'EOT'. Use regex + code + JS + CSS + PHP templates + escaping at output.", ex: "<<<'EOT'\n$name raw\nEOT;" },
      { term: "Array Key", ar: "مفتاح المصفوفة", def: "Integer + string keys. Numeric strings + bool/null + float casting + key collisions + order + key_type + value + PHP keyword + array_keys.", ex: "$a[1], $a['name']" },
      { term: "array_key_exists", ar: "وجود المفتاح", def: "Checks key exists even value NULL. isset checks key + non-NULL. empty checks key + falsy. array_key_exists not check nested.", ex: "array_key_exists('x',$a);" },
      { term: "array_keys / array_values", ar: "مفاتيح / قيم", def: "array_keys returns keys + filter + value + strict. array_values reindexes integer keys + reset + array_slice + unset.", ex: "array_values(array_filter($a));" },
      { term: "unset", ar: "حذف المتغير/العنصر", def: "Unset variable + array element + object property where allowed + reference + scope + NULL difference + foreach reference + key existence.", ex: "unset($a['key']);" },
      { term: "in_array", ar: "وجود القيمة", def: "Search value in array. strict=true third param prevents loose coercion. array_search returns key not bool + strict + NULL.", ex: "in_array($x,$a,true);" },
      { term: "array_map", ar: "تحويل العناصر", def: "Apply callback + preserve keys single array + reindex + multiple arrays + keys + null callback + array_column + recursion.", ex: "array_map(fn($x)=>$x*2,$a);" },
      { term: "array_filter", ar: "تصفية العناصر", def: "Keep elements callback returns true. Default removes falsy + preserves keys + ARRAY_FILTER_USE_KEY + USE_BOTH + array_values reindex.", ex: "array_filter($a,fn($x)=>$x>0);" },
      { term: "array_reduce", ar: "تجميع المصفوفة", def: "Iteratively reduce array to single value + carry + initial + type + empty + keys not passed + array_sum + map/filter alternatives.", ex: "array_reduce($a,fn($c,$x)=>$c+$x,0);" },
      { term: "array_merge", ar: "دمج المصفوفات", def: "Merge arrays. Integer keys renumber + string keys later overwrite + order + array_merge_recursive + + array union keeps left + array_splice + append.", ex: "array_merge($a,$b);" },
      { term: "array_column", ar: "استخراج عمود", def: "Extract column value from array of arrays/objects + optional key + key=>value + null + missing + nested + array_map + DB fetch.", ex: "array_column($rows,'name','id');" },
      { term: "array_slice", ar: "قص المصفوفة", def: "Return portion + length + offset + preserve_keys + integer reindex + array_splice mutation + string keys + negative.", ex: "array_slice($a,0,3);" },
      { term: "Sorting Arrays", ar: "ترتيب المصفوفات", def: "sort + rsort + asort + arsort + ksort + krsort + usort + uasort + uksort + natsort + reverse. Keys + values + reindex + locale + in place bool + comparator.", ex: "usort($a,fn($x,$y)=>$x<=>$y);" },
      { term: "implode", ar: "تحويل array لنص", def: "Join array elements string + separator + nested checks + explode reverse + array_to_string. implode(array) one arg legacy considerations.", ex: "implode(',',$a);" },
      { term: "explode", ar: "تحويل نص لـ array", def: "Split string by separator + limit + empty separator error + preg_split regex + trim + filter + UTF-8.", ex: "explode(',',$csv);" },

      /* Web + security */
      { term: "GET", ar: "بيانات GET", def: "Query string parameters. Reads/search/idempotent + no sensitive + URL length + type + trim + escape + URL encode + shared links + history + logs.", ex: "$_GET['q'] ?? ''" },
      { term: "POST", ar: "بيانات POST", def: "Request body fields. State changes + size + content type + validation + CSRF + PRG + not secret logging. Still untrusted.", ex: "$_POST['name'] ?? ''" },
      { term: "REQUEST_METHOD", ar: "طريقة الطلب", def: "$_SERVER['REQUEST_METHOD'] e.g. GET/POST/PUT/DELETE/PATCH/HEAD/OPTIONS. Check + CSRF + route + form.", ex: "if (($_SERVER['REQUEST_METHOD']??'')==='POST')" },
      { term: "$_REQUEST", ar: "بيانات request المجمّعة", def: "Merged GET + POST + cookie per request_order + ini + untrusted. Prefer explicit $_GET/$_POST + source + security + type + validation.", ex: "$_REQUEST['x'] ?? null" },
      { term: "Form", ar: "نموذج HTML", def: "method + action + enctype + name + value + fields + validation + redisplay + PRG + CSRF + accessibility + hidden not trusted + disabled not sent.", ex: "<form method=\"post\">…</form>" },
      { term: "multipart/form-data", ar: "إرسال نموذج + ملفات", def: "HTML form enctype for file upload + mixed fields. POST + $_FILES + $_POST + size + tmp + validation + PHP ini + proxies.", ex: "enctype=\"multipart/form-data\"" },
      { term: "Validation", ar: "تحقق من المدخلات", def: "Check data shape + required + length + type + range + format + allowlist + business + server-side + error messages + redisplay. Client-side UX not security.", ex: "trim + filter_var + mb_strlen + match" },
      { term: "Sanitization", ar: "تنظيف المدخلات", def: "Transform input to acceptable form. Validation checks + output escaping + contextual + prepared + allowlist + rich HTML + not substitute.", ex: "trim + filter + explicit cast + allowlist" },
      { term: "FILTER_VALIDATE_EMAIL", ar: "تحقق بريد", def: "filter_var email format validation. Server + DNS + confirmation + application policy + Unicode + length + disposable + rate + DNS checks separate.", ex: "filter_var($email,FILTER_VALIDATE_EMAIL)" },
      { term: "FILTER_VALIDATE_INT", ar: "تحقق integer", def: "Validate integer + min/max + range + FILTER_NULL_ON_FAILURE + default + 0/false checks + return type + strict app.", ex: "filter_var($x,FILTER_VALIDATE_INT);" },
      { term: "FILTER_VALIDATE_FLOAT", ar: "تحقق float", def: "Validate numeric float + range + thousand + decimal + FILTER_NULL_ON_FAILURE + app numeric + NAN + bounds.", ex: "filter_var($x,FILTER_VALIDATE_FLOAT);" },
      { term: "FILTER_VALIDATE_URL", ar: "تحقق URL", def: "Format validation + scheme + filters + FILTER_VALIDATE_URL + SSRF + open redirect + allowlist + host + DNS + scheme + port + HTTPS.", ex: "filter_var($url,FILTER_VALIDATE_URL);" },
      { term: "Post-Redirect-Get", ar: "PRG", def: "POST mutate + redirect (303) + GET result. Prevents refresh re-submit + duplicate + flash + CSRF + validation redisplay.", ex: "http_response_code(303); header('Location: ...'); exit;" },
      { term: "CSRF Token", ar: "رمز CSRF", def: "Random secret in session + sent hidden/field + header + hash_equals + per-session/form + expiry + regenerate + SameSite + login. Type check + rotate sensitive.", ex: "bin2hex(random_bytes(32));" },
      { term: "hash_equals", ar: "مقارنة آمنة من timing", def: "Timing-safe string equality. known + user strings required + not password hash verify + CSRF + HMAC + type + length handling.", ex: "hash_equals($known,$user);" },
      { term: "random_bytes", ar: "bytes عشوائية آمنة", def: "CSPRNG bytes + random_int + random_bytes. Session/CSRF/password/reset + bin2hex/base64url + not mt_rand + length + exception.", ex: "bin2hex(random_bytes(32));" },
      { term: "Cookie", ar: "كوكي", def: "Small client-stored key/value + expiry + path + domain + secure + httponly + samesite. Can't trust + size + readable unless encrypted + delete matching + first response reading.", ex: "setcookie('theme','dark',[...]);" },
      { term: "Cookie Expiration", ar: "انتهاء الكوكي", def: "expires Unix timestamp; 0 session + future persistent + past delete + lifetime + session cookie params + server session separate.", ex: "expires => time()+3600" },
      { term: "Cookie Path / Domain", ar: "نطاق الكوكي", def: "Scope which URLs/hosts receive cookie. Delete matching path/domain + domain includes subdomains rules + host-only + SameSite + secure.", ex: "path=/ + domain=example.com" },
      { term: "SameSite", ar: "خاصية SameSite", def: "Cookie cross-site sending policy Lax + Strict + None. None requires Secure. CSRF mitigation not complete + schemeful + top-level + method.", ex: "samesite=Lax" },
      { term: "HttpOnly", ar: "HttpOnly", def: "Cookie inaccessible to JavaScript. Protect session id + CSRF separate + XSS doesn't mean safe + server + sensitive + SameSite.", ex: "httponly=true" },
      { term: "Secure Cookie", ar: "كوكي Secure", def: "Cookie sent only secure HTTPS transport. Session + auth + CSRF + production + local exceptions + SameSite=None + Strict-Transport-Security.", ex: "secure=true" },
      { term: "Session ID", ar: "معرّف الجلسة", def: "Random identifier key to server session. Browser stores id not data + strict id + secure + regenerate + expiry + session name + don't URL.", ex: "PHPSESSID" },
      { term: "session_start", ar: "بدء الجلسة", def: "Start/resume session + send session cookie + read server data. First output + headers + session params + session.auto_start + locking + session id + secure.", ex: "session_start();" },
      { term: "session_regenerate_id", ar: "تغيير session id", def: "Generate new id + optionally delete old. On login + privilege + fixation + periodic + logout + session data. true delete old.", ex: "session_regenerate_id(true);" },
      { term: "session_destroy", ar: "إزالة الجلسة", def: "Delete server session data. Logout full + $_SESSION=[] + expire session cookie + session_write_close + CSRF separate + current request + not client cookie by itself.", ex: "session_destroy();" },
      { term: "session_unset", ar: "تفريغ session", def: "Unset all session variables current session while session still active. Not destroy session id/server + session_destroy separate.", ex:"session_unset();" },
      { term: "Session Fixation", ar: "تثبيت الجلسة", def: "Attacker fixes known id + victim logs in. Regenerate id + strict + secure + logout + session.use_strict_mode + no id in URL.", ex: "session_regenerate_id(true);" },
      { term: "Session Hijacking", ar: "اختطاف الجلسة", def: "Steal/reuse session id. HTTPS + secure/httponly/samesite + regenerate + expiry + logout + idle + IP checks cautions + monitoring.", ex: "session id leaked" },
      { term: "Flash Message", ar: "رسالة flash", def: "One-time session message read + removed. Success + error + redirect + escape + session + type + scope + multiple messages + PRG.", ex: "$_SESSION['_flash'][]='Saved';" },
      { term: "Content-Security-Policy", ar: "CSP", def: "HTTP policy restricts scripts + styles + frames + connections + sources. XSS mitigation + nonces + report + test + inline + eval + trusted + base + object.", ex: "script-src 'self'; object-src 'none'" },
      { term: "HTTPS", ar: "HTTPS", def: "Encrypted authenticated HTTP transport. Secure cookies + passwords + CSRF + sessions + APIs + TLS + HSTS + certificate + secrets + production.", ex: "secure=true + SameSite=None requires Secure" },

      /* Database */
      { term: "PDOException", ar: "استثناء PDO", def: "PDO exception + message + code + errorInfo + previous + SQLSTATE + driver + log + don't expose + transaction rollback.", ex: "catch (PDOException $e) …" },
      { term: "PDO::ERRMODE_EXCEPTION", ar: "وضع استثناءات PDO", def: "Set PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION to throw on errors instead of silent/false or warnings. Connection + query + exec + prepare + transaction.", ex: "PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION" },
      { term: "PDO::FETCH_ASSOC", ar: "جلب array مفاتيح الأعمدة", def: "Return associative array keyed column names. FETCH_NUM + FETCH_BOTH + FETCH_OBJ + FETCH_COLUMN + FETCH_KEY_PAIR + FETCH_UNIQUE + FETCH_GROUP + FETCH_CLASS.", ex: "$stmt->fetch(PDO::FETCH_ASSOC);" },
      { term: "PDO::FETCH_OBJ", ar: "جلب object", def: "Return stdClass per row + properties + columns + not class + FETCH_CLASS + mapping + property + NULL.", ex: "$row->name;" },
      { term: "fetch", ar: "جلب صف", def: "Fetch one row or false. Fetch mode + stream + cursor + fetchAll + fetchColumn + fetchObject + iterate + result + consumed.", ex: "$row=$stmt->fetch();" },
      { term: "fetchAll", ar: "جلب كل الصفوف", def: "Return all remaining rows. Memory + limit + streaming + fetch + key + mode + group + class + large result.", ex: "$rows=$stmt->fetchAll();" },
      { term: "fetchColumn", ar: "جلب عمود", def: "Return single column value + column number + false + first/selected + scalar + COUNT + result + NOT bool distinction.", ex: "$count=$stmt->fetchColumn();" },
      { term: "query", ar: "تنفيذ query بلا params", def: "PDO query returns statement or false + SELECT + DML + no user data concatenation + injection + prepared + fetch + result + error.", ex: "$pdo->query('SELECT id FROM users');" },
      { term: "exec", ar: "تنفيذ non-result query", def: "PDO exec returns affected row count or false; no result set + no params + prepared for untrusted + INSERT/UPDATE/DELETE + DDL + driver.", ex: "$pdo->exec('UPDATE …');" },
      { term: "execute", ar: "تنفيذ prepared", def: "Run prepared statement + bound/input array + return bool + exception + values + types + result + fetch + transaction.", ex:"$stmt->execute(['email'=>$email]);" },
      { term: "bindValue", ar: "ربط قيمة", def: "Bind value snapshot + type + named/positional. Can't bind identifiers + value later changes + list + LIKE escape + NULL + PARAM type + driver.", ex: "$stmt->bindValue(':id',$id,PDO::PARAM_INT);" },
      { term: "bindParam", ar: "ربط variable", def: "Bind variable reference + type + evaluated at execute + input/output driver support + length + type + param. value vs reference confusion.", ex: "$stmt->bindParam(':id',$id,PDO::PARAM_INT);" },
      { term: "Named Placeholder", ar: "placeholder مسمّى", def: "PDO :name + execute associative array. Matching + repeated + type + emulation + identifier no + value safety.", ex: "WHERE id=:id + ['id'=>$id]" },
      { term: "Positional Placeholder", ar: "placeholder رقمي", def: "PDO ? + execute numeric list. Order + count + type + no identifier + named mixing restrictions + driver + LIMIT.", ex: "WHERE id=? + execute([$id])" },
      { term: "lastInsertId", ar: "آخر id مضاف", def: "PDO lastInsertId + name + driver + identity + sequence + connection + transaction + output + concurrency + type + check.", ex: "$id=$pdo->lastInsertId();" },
      { term: "rowCount", ar: "عدد الصفوف المتأثرة", def: "Affected rows for DML reliable; SELECT count not portable; UPDATE changed vs matched driver. COUNT(*) + query + verify.", ex:"$n=$stmt->rowCount();" },
      { term: "Transaction (PDO)", ar: "معاملة PDO", def: "beginTransaction + commit + rollBack + inTransaction + atomic + exceptions + check + rollback + DDL + nested + driver + error.", ex: "try{begin…commit;}catch(Throwable){rollBack;}" },
      { term: "Like Wildcard", ar: "wildcards في LIKE", def: "SQL LIKE % + _ + matching. Bind value but escape literal %/_ + ESCAPE + escape separator + wrapping + collation + safe.", ex: "LIKE ? + '%'.$escaped.'%' + ESCAPE '\\'" },
      { term: "Identifier Allowlist", ar: "allowlist للأعمدة", def: "Map user sort + column + table + order input to known safe identifiers + ASC/DESC + field + safe order. Prepared statements bind values not identifiers.", ex: "$cols=['name'=>'name','price'=>'price'];" },
      { term: "ORDER BY Allowlist", ar: "allowlist للترتيب", def: "Whitelist sort column + direction + null + default + map + safe SQL fragment + not direct GET + stable tie + pagination.", ex: "$dir=($_GET['dir']??'')==='desc'?'DESC':'ASC';" },
      { term: "SQL Injection in PHP", ar: "SQL injection في PHP", def: "Untrusted PHP input reaching SQL structure. PDO prepared + bound + allowlist + type + least privilege + no mysql_* + no concat + errors + logs + regex insufficient.", ex: "prepare + execute(['email'=>$email])" },
      { term: "password_needs_rehash", ar: "هل يحتاج rehash", def: "Check verified password hash against current PASSWORD_DEFAULT + options; rehash on login + password_hash + save + migration + don't rehash hash.", ex: "if (password_needs_rehash($hash,PASSWORD_DEFAULT)) …" },
      { term: "Rate Limiting", ar: "تحديد المحاولات", def: "Limit attempts per IP + account + route + time + login + reset + CSRF + lock + safe + Retry-After + abuse + shared storage + no account lock DoS.", ex: "5 attempts per 10 minutes" },
      { term: "Secrets", ar: "الأسرار", def: "DB pass + API key + app secret + tokens + private key + env/vault + permissions + not repo + no logs + rotate + least privilege + production + .env.", ex:"getenv('DB_PASSWORD')" },

      /* Architecture + OOP + quality */
      { term: "Throwable", ar: "واجهة Throwable", def: "Root interface for catchable exception/error. Exception + Error + custom + TypeError + ValueError + UnhandledMatchError + RuntimeException + LogicException + rethrow + previous.", ex: "catch (Throwable $e) …" },
      { term: "TypeError", ar: "خطأ نوع", def: "Thrown when argument/return type incompatible + strict + coercion + call + type + message + code + fix caller + input.", ex: "add('x',1);" },
      { term: "ValueError", ar: "خطأ قيمة", def: "Right type but value invalid for operation + bounds + allowlist + format + range + message + validation + check.", ex: "str_repeat('x',-1);" },
      { term: "Finally", ar: "Finally", def: "Block runs after try/catch + return + throw + cleanup + resource + transaction + lock + unless process termination + return interactions.", ex: "try{…}finally{$stmt=null;}" },
      { term: "Custom Exception", ar: "استثناء مخصص", def: "User exception class extends Exception/RuntimeException + domain + fields + previous + code + message + name + catch + don't overuse.", ex: "class OrderException extends RuntimeException {}" },
      { term: "Throw", ar: "Throw", def: "Raise exception object. throw new X + throw; rethrow + previous + type + caller + handler + no silent + message + secrets.", ex: "throw new InvalidArgumentException('…');" },
      { term: "Error Handler", ar: "معالج أخطاء", def: "set_error_handler intercept eligible PHP errors + severity + file + line + convert ErrorException + not all fatal + restore. Not replace exception handler.", ex: "set_error_handler(...);" },
      { term: "Exception Handler", ar: "معالج استثناءات", def: "set_exception_handler last resort uncaught + log + user + status + no throw + production + restore.", ex: "set_exception_handler(...);" },
      { term: "Register Shutdown", ar: "معالج إنهاء", def: "register_shutdown_function cleanup + inspect error_get_last + fatal + log + output + process + order + not catchable fatal by try/catch.", ex: "register_shutdown_function(...);" },
      { term: "OOP", ar: "البرمجة الكائنية", def: "Classes + objects + properties + methods + encapsulation + inheritance + polymorphism + abstraction + interfaces + traits + namespaces + composition + SOLID + autoload.", ex: "class User { private string $name; }" },
      { term: "Class", ar: "Class", def: "Blueprint type + constants + properties + methods + constructor + visibility + inheritance + static + readonly + enum + object + namespace + PSR-4.", ex: "class User {}" },
      { term: "Constructor", ar: "Constructor", def: "__construct called on new. Params + property promotion + defaults + types + nullable + readonly + inherit parent + destructor separate + factory.", ex: "public function __construct(private int $id){}" },
      { term: "Visibility", ar: "Visibility", def: "public + protected + private. Class + inheritance + namespace + encapsulation + readonly + property + method + asymmetric visibility newer + cloning.", ex: "private string $secret;" },
      { term: "Inheritance", ar: "Inheritance", def: "extends parent class + shared + specific + protected + public + private + override + final + abstract + constructor + LSP + prefer composition + interface + trait.", ex: "class Admin extends User {}" },
      { term: "Interface", ar: "Interface", def: "Contract methods + constants + implements + multiple + signatures + return + types + variance + no body + no properties traditional + polymorphism.", ex: "interface Mailer { public function send(string $to): void; }" },
      { term: "Trait", ar: "Trait", def: "Reuse methods/properties + use in class + conflicts + insteadof + as + abstract + trait composition + not inheritance replacement + no constructor auto.", ex: "class X { use Timestamps; }" },
      { term: "Enum", ar: "Enum", def: "PHP 8.1 pure + backed enum + cases + value + methods + interface + from + tryFrom + match + serialization + type.", ex: "enum Status: string { case Paid='paid'; }" },
      { term: "Router", ar: "Router", def: "Map HTTP method + path + pattern + controller + params + middleware + name + query + fallback + 404 + CSRF + auth + route + dispatch.", ex: "GET /posts/{id} → PostController@show" },
      { term: "Controller", ar: "Controller", def: "Request + validation + call service + response + view + status + redirect + CSRF + auth + not raw SQL + model + layout.", ex: "PostController::show(Request $r,int $id)" },
      { term: "Model", ar: "Model", def: "Domain data + invariants + behavior + persistence separate + repository + ORM + relationship + validation + DTO + value object + match DBMS.", ex: "Post + User + Order" },
      { term: "View", ar: "View", def: "Presentation output + template + escaping + layout + partial + no business + sensitive + CSRF + context + locale + components.", ex: "templates/posts/show.php" },
      { term: "Service", ar: "Service", def: "Reusable application/domain operation + business rules + dependencies injected + transactions + validation + repository + DTO + testing.", ex: "OrderService::place(OrderInput $input)" },
      { term: "Repository", ar: "Repository", def: "Persistence abstraction + PDO/ORM + query + return domain + separation + testing + no view + no framework required + transaction boundary.", ex: "UserRepository::findByEmail(string $email)" },
      { term: "Dependency Injection", ar: "Dependency Injection", def: "Dependencies passed constructor/method + container + testing + loose coupling + service + config + lifecycle + not hide globals.", ex: "__construct(private PDO $pdo){}" },
      { term: "Front Controller", ar: "Front Controller", def: "Single public entry + router + dispatch + bootstrap + error + security + assets separate + app kernel.", ex: "public/index.php" },
      { term: "PHPUnit", ar: "اختبارات PHPUnit", def: "Unit + integration + feature tests. Assertions + data providers + mocks + stubs + fixtures + DB + CSRF + regression + coverage + CI + no checks as fake.", ex: "phpunit" },
      { term: "Static Analysis", ar: "تحليل ساكن", def: "PHPStan + Psalm + PHP_CodeSniffer + PHP-CS-Fixer + type + shape + bug + level + baseline + CI + runtime tests.", ex: "vendor/bin/phpstan analyse" },
      { term: "OPcache", ar: "OPcache", def: "Opcode cache improves PHP performance. Production + reset + symlinks + validate timestamps + JIT separate + memory + preloading + deploy + stats.", ex: "opcache.revalidate_path" },
      { term: "Database Migration", ar: "Migration لقاعدة البيانات", def: "Versioned schema + data change + up + down + transaction + lock + production + backup + test + deploy + reversible + idempotence + seed separate.", ex: "create_users_table migration" },
      { term: "Deployment", ar: "نشر", def: "Ship app + vendor + config + migrations + permissions + caches + logs + secrets + HTTPS + tests + rollback + backup + monitor + document root + production errors.", ex: "public/ document root" }
    ]);
  }
})();
