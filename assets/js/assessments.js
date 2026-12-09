/* ============================================================
   SQL Quest — Projects + checkpoints for every unit/stage
   ============================================================ */
(function () {
  "use strict";

  const UNIT_PASS_PCT = 85;

  const projects = [
    {
      id: "u1",
      title: "مشروع المرحلة: تصميم متجر إلكتروني",
      brief: "صمّم الكيانات الأساسية لمتجر إلكتروني بسيط. اكتب أسماء الجداول، الأعمدة، المفاتيح، ونوع العلاقات بينها.",
      starter: `customers(id, name, email, city)
orders(id, customer_id, order_date, total)
products(id, name, price, stock, category_id)
categories(id, name)
order_details(id, order_id, product_id, quantity, unit_price)

customers 1:N orders
orders M:N products عبر order_details
products 1:N order_details
categories 1:N products

Primary Key: id في كل جدول
Foreign Key: customer_id, product_id, order_id, category_id`,
      requirements: [
        "جداول customers و orders و products و order_details",
        "جدول categories",
        "علاقة 1:N",
        "علاقة M:N وجدول وصل order_details",
        "Primary Key و Foreign Key"
      ],
      mode: "keywords",
      checks: [
        { label: "جدول العملاء customers", patterns: ["\\bcustomers\\b", "عملاء"] },
        { label: "جدول الأوردرات orders", patterns: ["\\borders\\b", "أوردرات", "طلبات"] },
        { label: "جدول المنتجات products", patterns: ["\\bproducts\\b", "منتجات"] },
        { label: "جدول التفاصيل order_details", patterns: ["\\border_details\\b", "تفاصيل"] },
        { label: "جدول الأقسام categories", patterns: ["\\bcategories\\b", "أقسام", "categories"] },
        { label: "علاقة 1:1 أو 1:N", patterns: ["1\\s*:\\s*N", "1:N", "1-N", "واحد إلى كتير", "واحد إلى أكثر", "1:1", "1-1"] },
        { label: "علاقة M:N", patterns: ["M\\s*:\\s*N", "M:N", "M-N", "كتير إلى كتير", "أكثر إلى أكثر", "متعدد إلى متعدد"] },
        { label: "Primary Key", patterns: ["primary\\s*key", "PK", "مفتاح أساسي"] },
        { label: "Foreign Key", patterns: ["foreign\\s*key", "FK", "مفتاح خارجي"] }
      ]
    },
    {
      id: "u2",
      title: "مشروع المرحلة: ERD وتحويل العلاقات",
      brief: "ارسم ERD لنظام مكتبة أو متجر. حدد الكيانات، الخصائص، Candidate Key، Primary Key، Foreign Key، وحوّل 1:1 و1:N وM:N.",
      starter: `الكيانات: customers, orders, products, order_details, categories
الخصائص: id, name, email, price, quantity, order_date
Candidate Key: email
Composite Key: (order_id, product_id)
Primary Key / Foreign Key

customers 1:N orders
orders M:N products through order_details
M:N → اضافة جدول وصل + FK للطرفين
1:N → FK في جانب N
1:1 → FK unique أو shared PK
Referential Integrity`,
      requirements: [
        "ERD مع الكيانات والخصائص",
        "Candidate Key و Primary Key",
        "Foreign Key",
        "1:1 و1:N وM:N",
        "تحويل M:N بجدول وصل",
        "Composite Key"
      ],
      mode: "keywords",
      checks: [
        { label: "ERD", patterns: ["\\bERD\\b", "Entity Relationship", "مخطط كيانات"] },
        { label: "الكيانات Entities", patterns: ["entit", "كيانات", "جداول"] },
        { label: "الخصائص Attributes", patterns: ["attribute", "خصائص", "حقول", "أعمدة"] },
        { label: "Candidate Key", patterns: ["candidate\\s*key", "مفتاح مرشح", "Candidate"] },
        { label: "Composite Key", patterns: ["composite\\s*key", "مفتاح مركب", "\\(order_id,\\s*product_id\\)", "order_id.*product_id"] },
        { label: "Primary Key", patterns: ["primary\\s*key", "\\bPK\\b", "مفتاح أساسي"] },
        { label: "Foreign Key", patterns: ["foreign\\s*key", "\\bFK\\b", "مفتاح خارجي"] },
        { label: "علاقة 1:1", patterns: ["1\\s*:\\s*1", "1-1", "واحد إلى واحد"] },
        { label: "علاقة 1:N", patterns: ["1\\s*:\\s*N", "1-N", "واحد إلى كتير", "واحد إلى أكثر"] },
        { label: "علاقة M:N", patterns: ["M\\s*:\\s*N", "M-N", "كتير إلى كتير", "أكثر إلى أكثر", "متعدد إلى متعدد"] },
        { label: "تحويل M:N بجدول وصل", patterns: ["junction", "جدول وصل", "جدول ربط", "order_details", "bridge", "associative"] }
      ]
    },
    {
      id: "u3",
      title: "مشروع المرحلة: اختيار أنواع البيانات",
      brief: "صمّم أعمدة لجدول customers و orders و products واختر أنواع SQL Server المناسبة بدل الأنواع الغالطة.",
      starter: `customers.id INT
customers.name NVARCHAR(100)
customers.email NVARCHAR(255)
customers.phone VARCHAR(20)
customers.is_deleted BIT

orders.id INT
orders.order_date DATE
orders.total DECIMAL(10,2)
orders.status NVARCHAR(30)

products.id INT
products.name NVARCHAR(100)
products.price DECIMAL(10,2)
products.stock SMALLINT
products.description NVARCHAR(500)`,
      requirements: [
        "INT للمعرفات",
        "DECIMAL للأسعار والمبالغ",
        "NVARCHAR للنصوص",
        "DATE أو DATETIME2 للتواريخ",
        "BIT للقيم true/false",
        "لا تستخدم FLOAT للأسعار"
      ],
      mode: "keywords",
      checks: [
        { label: "INT", patterns: ["\\bINT\\b", "BIGINT", "SMALLINT", "TINYINT"] },
        { label: "DECIMAL", patterns: ["DECIMAL\\s*\\(\\s*10\\s*,\\s*2\\s*\\)", "DECIMAL", "NUMERIC"] },
        { label: "NVARCHAR", patterns: ["NVARCHAR", "NVARCHAR\\(\\d+\\)", "NVARCHAR\\(MAX\\)"] },
        { label: "DATE/DATETIME2", patterns: ["\\bDATE\\b", "DATETIME2", "SMALLDATETIME", "DATETIME"] },
        { label: "BIT", patterns: ["\\bBIT\\b"] },
        { label: "تجنب FLOAT للأسعار", patterns: ["DECIMAL", "NUMERIC"], reject: ["price\\s+FLOAT", "price.*FLOAT", "FLOAT\\s+price"] },
        { label: "VARCHAR/Phone", patterns: ["VARCHAR\\(20\\)", "VARCHAR\\(15\\)", "NVARCHAR\\(20\\)", "phone", "موبايل"] }
      ]
    },
    {
      id: "u4",
      title: "مشروع المرحلة: CRUD و DDL على products",
      brief: "اكتب سكربت SQL Server ينشئ جدول products، يضيف سجل، يعدّل price لسجل محدد، يحذف بشرط، ويغيّر الهيكل بـ ALTER TABLE.",
      starter: `CREATE TABLE products (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock SMALLINT DEFAULT 0
);

INSERT INTO products (name, price, stock)
VALUES (N'Laptop Pro', 1200, 15);

UPDATE products
SET price = price * 1.1
WHERE id = 1;

DELETE FROM products
WHERE id = 1;

ALTER TABLE products
ADD description NVARCHAR(200);`,
      requirements: [
        "CREATE TABLE",
        "INSERT INTO",
        "UPDATE ... SET price ... WHERE",
        "DELETE FROM ... WHERE",
        "ALTER TABLE",
        "الشرط WHERE لحماية التعديل والحذف"
      ],
      mode: "pattern",
      checks: [
        { label: "CREATE TABLE products", patterns: ["CREATE\\s+TABLE\\s+products"] },
        { label: "INSERT INTO products", patterns: ["INSERT\\s+INTO\\s+products"] },
        { label: "VALUES", patterns: ["\\bVALUES\\b"] },
        { label: "UPDATE products SET price + WHERE", patterns: ["UPDATE\\s+products[\\s\\S]*?SET[\\s\\S]*?price[\\s\\S]*?WHERE"] },
        { label: "DELETE FROM products + WHERE", patterns: ["DELETE\\s+FROM\\s+products[\\s\\S]*?WHERE"] },
        { label: "ALTER TABLE", patterns: ["ALTER\\s+TABLE\\s+products"] }
      ]
    },
    {
      id: "u5",
      title: "مشروع المرحلة: استعلام المنتجات النشطة",
      brief: "اكتب query يعرض name و price من products للمنتجات النشطة is_active = 1 والسعر أكبر من 100، ويرتب السعر تنازليًا.",
      starter: "SELECT name, price\nFROM products\nWHERE is_active = 1 AND price > 100\nORDER BY price DESC;",
      requirements: [
        "اختيار name و price",
        "FROM products",
        "WHERE is_active = 1",
        "price > 100",
        "ORDER BY price DESC",
        "النتيجة نفس المطلوب"
      ],
      mode: "sql",
      expectedQuery: "SELECT name, price FROM products WHERE price > 100 AND is_active = 1 ORDER BY price DESC;",
      checks: []
    },
    {
      id: "u6",
      title: "مشروع المرحلة: تقرير JOIN للأوردرات",
      brief: "اكتب query يعرض customer_name و order_id و product_name و quantity، ويربط customers + orders + order_details + products، ويرتب بـ order_id ثم product_name.",
      starter: `SELECT c.name AS customer_name,
       o.id AS order_id,
       p.name AS product_name,
       od.quantity AS quantity
FROM customers AS c
INNER JOIN orders AS o ON o.customer_id = c.id
INNER JOIN order_details AS od ON od.order_id = o.id
INNER JOIN products AS p ON p.id = od.product_id
ORDER BY o.id, p.name;`,
      requirements: [
        "JOIN جدولين أو أكثر",
        "ON شرط ربط صحيح",
        "Aliases",
        "الأعمدة المطلوبة",
        "ORDER BY",
        "النتيجة نفس المطلوب"
      ],
      mode: "sql",
      expectedQuery: `SELECT c.name AS customer_name, o.id AS order_id, p.name AS product_name, od.quantity AS quantity FROM orders o JOIN customers c ON c.id=o.customer_id JOIN order_details od ON od.order_id=o.id JOIN products p ON p.id=od.product_id ORDER BY o.id, p.name;`,
      checks: []
    },
    {
      id: "u7",
      title: "مشروع المرحلة: دوال، Stored Procedure، Set Operators",
      brief: "سلّم تقريرًا متكاملًا: Stored Procedure يستقبل @CategoryID، query يستخدم دوال، CTE، و UNION + INTERSECT + EXCEPT على مجموعات نتائج.",
      starter: `CREATE PROCEDURE GetCategoryReport
    @CategoryID INT
AS
BEGIN
    WITH ActiveProducts AS (
        SELECT id, name, price
        FROM products
        WHERE category_id = @CategoryID
    )
    SELECT name FROM ActiveProducts
    UNION
    SELECT name FROM products WHERE price > 100;

    SELECT UPPER(name) AS name_upper, LEN(name) AS name_len
    FROM products;

    SELECT id FROM products
    INTERSECT
    SELECT product_id FROM order_details;

    SELECT id FROM products
    EXCEPT
    SELECT product_id FROM order_details;
END;

EXEC GetCategoryReport @CategoryID = 1;`,
      requirements: [
        "CREATE PROCEDURE + EXEC",
        "Parameter @CategoryID",
        "Scalar / Table Functions",
        "UNION أو UNION ALL",
        "INTERSECT",
        "EXCEPT",
        "CTE أو Derived Table"
      ],
      mode: "keywords",
      checks: [
        { label: "Stored Procedure", patterns: ["CREATE\\s+PROCEDURE", "CREATE\\s+OR\\s+ALTER\\s+PROCEDURE", "Stored\\s*Procedure"] },
        { label: "EXEC", patterns: ["\\bEXEC\\b", "\\bEXECUTE\\b"] },
        { label: "Parameter @CategoryID", patterns: ["@CategoryID"] },
        { label: "Functions", patterns: ["UPPER\\s*\\(", "LOWER\\s*\\(", "LEN\\s*\\(", "DATEADD\\s*\\(", "DATEDIFF\\s*\\(", "GETDATE\\s*\\(", "SUBSTRING\\s*\\(", "ROUND\\s*\\(", "COUNT\\s*\\(", "SUM\\s*\\("] },
        { label: "UNION / UNION ALL", patterns: ["\\bUNION\\s+ALL\\b", "\\bUNION\\b"] },
        { label: "INTERSECT", patterns: ["\\bINTERSECT\\b"] },
        { label: "EXCEPT", patterns: ["\\bEXCEPT\\b"] },
        { label: "CTE / Derived Table", patterns: ["\\bWITH\\b[\\s\\S]*?\\bAS\\s*\\(", "CTE", "Derived", "\\bFROM\\s*\\([\\s\\S]*?SELECT"] }
      ]
    },
    {
      id: "u8",
      title: "المشروع النهائي: Soft Delete + مراجعة",
      brief: "في مشروع المتجر، طبّق Soft Delete على customers عند الحذف، وعدّل القراءة لتعرض العملاء غير المحذوفين، واعمل query نهائية تعرض بيانات العملاء.",
      starter: `ALTER TABLE customers ADD is_deleted BIT NOT NULL DEFAULT 0;

-- بدل DELETE FROM customers WHERE id = 4;
UPDATE customers
SET is_deleted = 1
WHERE id = 4;

-- لو عايز ترجع العميل:
UPDATE customers
SET is_deleted = 0
WHERE id = 4;

SELECT id, name, city
FROM customers
WHERE is_deleted = 0
ORDER BY id;`,
      requirements: [
        "Soft Delete بعمود is_deleted",
        "UPDATE بدل DELETE نهائي",
        "فلترة is_deleted = 0",
        "Restore أو إعادة الظهور",
        "Query نهائية صحيحة"
      ],
      mode: "keywords",
      checks: [
        { label: "Soft Delete بعمود is_deleted", patterns: ["is_deleted", "IsDeleted"] },
        { label: "UPDATE بدل DELETE نهائي", patterns: ["UPDATE\\s+customers[\\s\\S]*?SET[\\s\\S]*?is_deleted\\s*=\\s*1[\\s\\S]*?WHERE", "soft\\s*delete", "Soft Delete"] },
        { label: "فلترة العملاء غير المحذوفين", patterns: ["is_deleted\\s*=\\s*0", "is_deleted\\s*<>\\s*1", "is_deleted\\s*!=\\s*1"] },
        { label: "Restore أو إعادة الظهور", patterns: ["SET\\s+is_deleted\\s*=\\s*0", "restore", "إعادة"] },
        { label: "Query نهائية", patterns: ["SELECT[\\s\\S]*?FROM\\s+customers", "SELECT"] },
        { label: "ORDER BY", patterns: ["ORDER\\s+BY"] }
      ]
    }
  ];

  window.UNIT_ASSESSMENTS = {
    passPct: UNIT_PASS_PCT,
    projects: projects,
    forUnit(unitId) {
      return projects.find(function (p) { return p.id === unitId; }) || null;
    }
  };
})();
