/* ============================================================
   SQL Quest — Mini SQL Engine
   يدعم: SELECT / WHERE / GROUP BY / HAVING / ORDER BY / TOP /
   OFFSET-FETCH / INNER-LEFT-RIGHT-FULL JOIN / INSERT / UPDATE /
   DELETE / TRUNCATE + مجموعة دوال شائعة.
   ============================================================ */
(function () {
  "use strict";

  /* ----------------------------- Schema ----------------------------- */
  const SEED = {
    tables: {
      categories: {
        name: "categories",
        columns: [
          { name: "id", type: "INT", pk: true, identity: true },
          { name: "name", type: "NVARCHAR(50)" }
        ],
        rows: [
          [1, "Electronics"],
          [2, "Home"],
          [3, "Sports"],
          [4, "Books"]
        ]
      },
      products: {
        name: "products",
        columns: [
          { name: "id", type: "INT", pk: true, identity: true },
          { name: "name", type: "NVARCHAR(100)" },
          { name: "category_id", type: "INT" },
          { name: "price", type: "DECIMAL(10,2)" },
          { name: "stock", type: "SMALLINT" },
          { name: "is_active", type: "BIT", default: 1 },
          { name: "description", type: "NVARCHAR(200)" }
        ],
        rows: [
          [1, "Laptop Pro", 1, 1200.0, 15, 1, "16GB RAM, 512GB SSD"],
          [2, "Wireless Mouse", 1, 25.5, 80, 1, "Bluetooth mouse"],
          [3, "Mechanical Keyboard", 1, 95.0, 40, 1, "RGB mechanical keyboard"],
          [4, "Coffee Maker", 2, 80.0, 20, 1, "Easy to use"],
          [5, "Blender", 2, 55.75, 0, 0, "2L blender"],
          [6, "Football", 3, 30.0, 60, 1, "Size 5"],
          [7, "Tennis Racket", 3, 150.0, 12, 1, "Carbon fiber"],
          [8, "SQL Fundamentals", 4, 45.0, 100, 1, "Beginner friendly"],
          [9, "Clean Code", 4, 60.0, 35, 1, null],
          [10, "Gaming Chair", 1, 220.0, 8, 0, "Ergonomic chair"]
        ]
      },
      customers: {
        name: "customers",
        columns: [
          { name: "id", type: "INT", pk: true, identity: true },
          { name: "name", type: "NVARCHAR(100)" },
          { name: "city", type: "NVARCHAR(50)" },
          { name: "phone", type: "VARCHAR(20)" },
          { name: "is_deleted", type: "BIT", default: 0 }
        ],
        rows: [
          [1, "Ali Hassan", "Cairo", "01000000001", 0],
          [2, "Mona Samir", "Alexandria", "01000000002", 0],
          [3, "Omar Khaled", "Giza", "01000000003", 0],
          [4, "Sara Adel", "Cairo", "01000000004", 1],
          [5, "Youssef Nabil", "Mansoura", "01000000005", 0]
        ]
      },
      orders: {
        name: "orders",
        columns: [
          { name: "id", type: "INT", pk: true, identity: true },
          { name: "customer_id", type: "INT" },
          { name: "order_date", type: "DATE" },
          { name: "status", type: "NVARCHAR(20)", default: "Pending" },
          { name: "total", type: "DECIMAL(10,2)", default: 0 }
        ],
        rows: [
          [1, 1, "2025-01-05", "Delivered", 1225.5],
          [2, 1, "2025-02-11", "Delivered", 25.5],
          [3, 2, "2025-02-15", "Shipped", 175.0],
          [4, 3, "2025-03-01", "Pending", 80.0],
          [5, 2, "2025-03-10", "Cancelled", 45.0],
          [6, 1, "2025-04-02", "Delivered", 60.0]
        ]
      },
      order_details: {
        name: "order_details",
        columns: [
          { name: "id", type: "INT", pk: true, identity: true },
          { name: "order_id", type: "INT" },
          { name: "product_id", type: "INT" },
          { name: "quantity", type: "INT", default: 1 },
          { name: "unit_price", type: "DECIMAL(10,2)" }
        ],
        rows: [
          [1, 1, 1, 1, 1200.0],
          [2, 1, 2, 1, 25.5],
          [3, 2, 2, 1, 25.5],
          [4, 3, 7, 1, 150.0],
          [5, 3, 2, 1, 25.0],
          [6, 4, 4, 1, 80.0],
          [7, 5, 8, 1, 45.0],
          [8, 6, 9, 1, 60.0]
        ]
      },
      employees: {
        name: "employees",
        columns: [
          { name: "id", type: "INT", pk: true, identity: true },
          { name: "name", type: "NVARCHAR(100)" },
          { name: "manager_id", type: "INT" },
          { name: "salary", type: "DECIMAL(10,2)" },
          { name: "department", type: "NVARCHAR(50)" },
          { name: "hire_date", type: "DATE" }
        ],
        rows: [
          [1, "Ahmed", null, 9000, "Sales", "2020-03-01"],
          [2, "Laila", 1, 7500, "Sales", "2021-06-15"],
          [3, "Hany", 1, 8000, "IT", "2019-01-10"],
          [4, "Nour", 3, 6500, "IT", "2022-09-01"],
          [5, "Tarek", 1, 12000, "Management", "2018-05-20"]
        ]
      }
    }
  };

  const KEYWORDS = new Set([
    "SELECT", "DISTINCT", "TOP", "FROM", "AS", "INNER", "LEFT", "RIGHT", "FULL",
    "OUTER", "JOIN", "ON", "WHERE", "GROUP", "BY", "HAVING", "ORDER", "ASC",
    "DESC", "OFFSET", "ROWS", "FETCH", "NEXT", "ONLY", "AND", "OR", "NOT", "IN",
    "BETWEEN", "LIKE", "IS", "NULL", "TRUE", "FALSE", "INSERT", "INTO", "VALUES",
    "UPDATE", "SET", "DELETE", "TRUNCATE", "TABLE", "EXISTS"
  ]);

  const AGGREGATES = new Set(["COUNT", "SUM", "AVG", "MIN", "MAX"]);

  class SQLError extends Error {}

  /* ----------------------------- Utils ----------------------------- */
  function cloneSeed() {
    return JSON.parse(JSON.stringify(SEED));
  }

  function fmtDate(d) {
    const pad = (n) => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
      " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }

  function toDate(v) {
    if (v instanceof Date) return v;
    if (v == null) return null;
    const s = String(v).trim();
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/.exec(s);
    let d;
    if (m) d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4] || 0), Number(m[5] || 0), Number(m[6] || 0));
    else d = new Date(s.replace(" ", "T"));
    return isNaN(d.getTime()) ? null : d;
  }

  function truthy(v) {
    return v === true || v === 1 || v === "1";
  }

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    const n = Number(v);
    return isNaN(n) ? null : n;
  }

  function cmpValues(a, b) {
    if (typeof a === "string" && typeof b === "string") {
      return a.toLowerCase().localeCompare(b.toLowerCase());
    }
    if (typeof a === "number" && typeof b === "number") return a - b;
    const na = num(a), nb = num(b);
    if (na !== null && nb !== null) return na - nb;
    return String(a).toLowerCase().localeCompare(String(b).toLowerCase());
  }

  /* ----------------------------- Tokenizer ----------------------------- */
  function tokenize(sql) {
    const tokens = [];
    let i = 0;
    const len = sql.length;
    while (i < len) {
      const c = sql[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === "-" && sql[i + 1] === "-") {
        while (i < len && sql[i] !== "\n") i++;
        continue;
      }
      if (c === "/" && sql[i + 1] === "*") {
        i += 2;
        while (i < len && !(sql[i] === "*" && sql[i + 1] === "/")) i++;
        i += 2;
        continue;
      }
      if (c === "'" || (c === "N" && sql[i + 1] === "'")) {
        const isN = c === "N";
        if (isN) i++;
        i++; // opening quote
        let value = "";
        while (i < len) {
          if (sql[i] === "'" && sql[i + 1] === "'") { value += "'"; i += 2; continue; }
          if (sql[i] === "'") { i++; break; }
          value += sql[i++];
        }
        tokens.push({ type: "str", value });
        continue;
      }
      if (c === "[") {
        i++;
        let value = "";
        while (i < len && sql[i] !== "]") value += sql[i++];
        i++;
        tokens.push({ type: "ident", value });
        continue;
      }
      if (c === '"') {
        i++;
        let value = "";
        while (i < len && sql[i] !== '"') value += sql[i++];
        i++;
        tokens.push({ type: "ident", value });
        continue;
      }
      if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(sql[i + 1] || ""))) {
        let value = "";
        while (i < len && /[0-9.]/.test(sql[i])) value += sql[i++];
        tokens.push({ type: "num", value: Number(value) });
        continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        let value = "";
        while (i < len && /[A-Za-z0-9_$]/.test(sql[i])) value += sql[i++];
        const up = value.toUpperCase();
        tokens.push({ type: KEYWORDS.has(up) ? "kw" : "ident", value: KEYWORDS.has(up) ? up : value });
        continue;
      }
      const two = sql.slice(i, i + 2);
      if ([">=", "<=", "<>", "!="].includes(two)) { tokens.push({ type: "op", value: two }); i += 2; continue; }
      if ("(),.;*+-/%=<>".includes(c)) {
        tokens.push({ type: "op", value: c });
        i++;
        continue;
      }
      throw new SQLError("حرف غير متوقع في الاستعلام: " + c);
    }
    tokens.push({ type: "eof" });
    return tokens;
  }

  /* ----------------------------- Parser ----------------------------- */
  class Parser {
    constructor(tokens) { this.tokens = tokens; this.pos = 0; }
    peek(offset) { return this.tokens[this.pos + (offset || 0)]; }
    next() { return this.tokens[this.pos++]; }
    isKw(v, offset) { const t = this.peek(offset); return t.type === "kw" && t.value === v; }
    isOp(v, offset) { const t = this.peek(offset); return t.type === "op" && t.value === v; }
    matchKw(v) { if (this.isKw(v)) { this.pos++; return true; } return false; }
    matchOp(v) { if (this.isOp(v)) { this.pos++; return true; } return false; }
    expectKw(v) {
      if (!this.matchKw(v)) throw new SQLError("متوقع " + v + " بدل " + (this.peek().value || "نهاية الاستعلام"));
    }
    expectOp(v) {
      if (!this.matchOp(v)) throw new SQLError("متوقع " + v + " بدل " + (this.peek().value || "نهاية الاستعلام"));
    }
    expectIdent(what) {
      const t = this.peek();
      if (t.type !== "ident") throw new SQLError("متوقع " + (what || "اسم") + " بدل " + (t.value || "نهاية الاستعلام"));
      this.pos++;
      return t.value;
    }
    number() {
      const t = this.peek();
      if (t.type !== "num") throw new SQLError("متوقع رقم بدل " + (t.value || "نهاية الاستعلام"));
      this.pos++;
      return t.value;
    }
    done() { return this.peek().type === "eof"; }

    /* ----- statements ----- */
    parseStatement() {
      if (this.isKw("SELECT")) return this.parseSelect();
      if (this.isKw("INSERT")) return this.parseInsert();
      if (this.isKw("UPDATE")) return this.parseUpdate();
      if (this.isKw("DELETE")) return this.parseDelete();
      if (this.isKw("TRUNCATE")) return this.parseTruncate();
      if (this.isKw("CREATE")) throw new SQLError("CREATE غير مدعوم في المختبر — جرّب SELECT/INSERT/UPDATE/DELETE على جداول الديمو.");
      throw new SQLError("الأمر غير معروف. المختبر بيدعم SELECT وINSERT وUPDATE وDELETE وTRUNCATE.");
    }

    parseSelect() {
      this.expectKw("SELECT");
      const q = { type: "select", distinct: false, top: null, columns: [], from: null, joins: [], where: null, groupBy: [], having: null, orderBy: [], offset: null, fetch: null };
      q.distinct = this.matchKw("DISTINCT");
      if (this.matchKw("TOP")) {
        if (this.matchOp("(")) { q.top = this.number(); this.expectOp(")"); }
        else q.top = this.number();
      }
      do {
        if (this.matchOp("*")) { q.columns.push({ star: true, table: null }); continue; }
        if (this.peek().type === "ident" && this.isOp(".", 1) && this.isOp("*", 2)) {
          const table = this.expectIdent();
          this.expectOp(".");
          this.expectOp("*");
          q.columns.push({ star: true, table });
          continue;
        }
        const expr = this.parseExpr();
        let alias = null;
        if (this.matchKw("AS")) alias = this.expectIdent("اسم مستعار");
        else if (this.peek().type === "ident") alias = this.next().value;
        q.columns.push({ expr, alias, star: false });
      } while (this.matchOp(","));

      if (this.matchKw("FROM")) {
        q.from = this.parseTableRef();
        while (this.isKw("INNER") || this.isKw("LEFT") || this.isKw("RIGHT") || this.isKw("FULL") || this.isKw("JOIN")) {
          let kind = "INNER";
          if (this.isKw("INNER")) { this.next(); kind = "INNER"; }
          else if (this.isKw("LEFT")) { this.next(); kind = "LEFT"; }
          else if (this.isKw("RIGHT")) { this.next(); kind = "RIGHT"; }
          else if (this.isKw("FULL")) { this.next(); kind = "FULL"; }
          this.matchKw("OUTER");
          this.expectKw("JOIN");
          const ref = this.parseTableRef();
          this.expectKw("ON");
          const on = this.parseExpr();
          q.joins.push({ kind, ref, on });
        }
      }
      if (this.matchKw("WHERE")) q.where = this.parseExpr();
      if (this.matchKw("GROUP")) {
        this.expectKw("BY");
        q.groupBy = this.parseExprList();
      }
      if (this.matchKw("HAVING")) q.having = this.parseExpr();
      if (this.matchKw("ORDER")) {
        this.expectKw("BY");
        do {
          const expr = this.parseExpr();
          let dir = "ASC";
          if (this.matchKw("DESC")) dir = "DESC";
          else this.matchKw("ASC");
          q.orderBy.push({ expr, dir });
        } while (this.matchOp(","));
      }
      if (this.matchKw("OFFSET")) {
        q.offset = this.number();
        this.expectKw("ROWS");
        if (this.matchKw("FETCH")) {
          this.expectKw("NEXT");
          q.fetch = this.number();
          this.expectKw("ROWS");
          this.expectKw("ONLY");
        }
      }
      this.matchOp(";");
      if (!this.done()) throw new SQLError("جزء غير مفهوم بعد الاستعلام: " + this.peek().value);
      return q;
    }

    parseExprList() {
      const list = [];
      do { list.push(this.parseExpr()); } while (this.matchOp(","));
      return list;
    }

    parseTableRef() {
      const name = this.expectIdent("اسم جدول");
      let alias = null;
      if (this.matchKw("AS")) alias = this.expectIdent("اسم مستعار");
      else if (this.peek().type === "ident") alias = this.next().value;
      return { name, alias: alias || name };
    }

    /* ----- expressions ----- */
    parseExpr() { return this.parseOr(); }
    parseOr() {
      let left = this.parseAnd();
      while (this.matchKw("OR")) left = { t: "bin", op: "OR", l: left, r: this.parseAnd() };
      return left;
    }
    parseAnd() {
      let left = this.parseNot();
      while (this.matchKw("AND")) left = { t: "bin", op: "AND", l: left, r: this.parseNot() };
      return left;
    }
    parseNot() {
      if (this.matchKw("NOT")) return { t: "un", op: "NOT", e: this.parseNot() };
      return this.parseComparison();
    }
    parseComparison() {
      let left = this.parseAdditive();
      const t = this.peek();
      if (t.type === "op" && ["=", "<>", "!=", "<", ">", "<=", ">="].includes(t.value)) {
        this.next();
        const op = t.value === "!=" ? "<>" : t.value;
        return { t: "bin", op, l: left, r: this.parseAdditive() };
      }
      let neg = false;
      if (this.isKw("NOT") && (this.isKw("IN", 1) || this.isKw("LIKE", 1) || this.isKw("BETWEEN", 1))) {
        this.next(); neg = true;
      }
      if (this.matchKw("IN")) {
        this.expectOp("(");
        const list = this.parseExprList();
        this.expectOp(")");
        return { t: "in", e: left, list, not: neg };
      }
      if (this.matchKw("BETWEEN")) {
        const low = this.parseAdditive();
        this.expectKw("AND");
        const high = this.parseAdditive();
        return { t: "between", e: left, low, high, not: neg };
      }
      if (this.matchKw("LIKE")) {
        return { t: "like", e: left, pattern: this.parseAdditive(), not: neg };
      }
      if (this.matchKw("IS")) {
        const not = this.matchKw("NOT");
        this.expectKw("NULL");
        return { t: "isnull", e: left, not };
      }
      return left;
    }
    parseAdditive() {
      let left = this.parseMultiplicative();
      while (this.isOp("+") || this.isOp("-")) {
        const op = this.next().value;
        left = { t: "bin", op, l: left, r: this.parseMultiplicative() };
      }
      return left;
    }
    parseMultiplicative() {
      let left = this.parseUnary();
      while (this.isOp("*") || this.isOp("/") || this.isOp("%")) {
        const op = this.next().value;
        left = { t: "bin", op, l: left, r: this.parseUnary() };
      }
      return left;
    }
    parseUnary() {
      if (this.matchOp("-")) return { t: "un", op: "-", e: this.parseUnary() };
      if (this.matchOp("+")) return this.parseUnary();
      return this.parsePrimary();
    }
    parsePrimary() {
      const t = this.peek();
      if (t.type === "num") { this.next(); return { t: "num", v: t.value }; }
      if (t.type === "str") { this.next(); return { t: "str", v: t.value }; }
      if (this.matchKw("NULL")) return { t: "null" };
      if (this.matchKw("TRUE")) return { t: "bool", v: true };
      if (this.matchKw("FALSE")) return { t: "bool", v: false };
      if (this.matchOp("(")) {
        const e = this.parseExpr();
        this.expectOp(")");
        return e;
      }
      const keywordFunction = t.type === "kw" && ["LEFT", "RIGHT", "FULL"].includes(t.value) && this.isOp("(", 1);
      if (t.type === "ident" || keywordFunction) {
        this.next();
        if (this.matchOp("(")) {
          let distinct = false;
          if (this.matchKw("DISTINCT")) distinct = true;
          let arg = null;
          if (this.matchOp("*")) { arg = { t: "star" }; this.expectOp(")"); }
          else {
            let args = [];
            if (!this.isOp(")")) args = this.parseExprList();
            this.expectOp(")");
            arg = args.length === 1 ? args[0] : { t: "args", list: args };
          }
          const name = t.value.toUpperCase();
          if (AGGREGATES.has(name)) return { t: "agg", fn: name, arg, distinct };
          return { t: "func", name, arg };
        }
        if (this.matchOp(".")) {
          const col = this.expectIdent("اسم عمود");
          return { t: "col", table: t.value, name: col };
        }
        return { t: "col", table: null, name: t.value };
      }
      throw new SQLError("تعبير غير مفهوم قرب: " + (t.value || "نهاية الاستعلام"));
    }

    /* ----- DML ----- */
    parseInsert() {
      this.expectKw("INSERT");
      this.expectKw("INTO");
      const table = this.expectIdent("اسم جدول");
      let cols = null;
      if (this.matchOp("(")) {
        cols = [];
        do { cols.push(this.expectIdent("اسم عمود")); } while (this.matchOp(","));
        this.expectOp(")");
      }
      this.expectKw("VALUES");
      const rows = [];
      do {
        this.expectOp("(");
        let vals = [];
        if (!this.isOp(")")) vals = this.parseExprList();
        this.expectOp(")");
        rows.push(vals);
      } while (this.matchOp(","));
      this.matchOp(";");
      if (!this.done()) throw new SQLError("جزء غير مفهوم في INSERT: " + this.peek().value);
      return { type: "insert", table, cols, rows };
    }
    parseUpdate() {
      this.expectKw("UPDATE");
      const table = this.expectIdent("اسم جدول");
      this.expectKw("SET");
      const sets = [];
      do {
        const col = this.expectIdent("اسم عمود");
        let op = "=";
        if (["+", "-", "*", "/"].includes(this.peek().value) && this.isOp("=", 1)) {
          op = this.next().value + "=";
          this.next();
        } else {
          this.expectOp("=");
        }
        sets.push({ col, op, expr: this.parseExpr() });
      } while (this.matchOp(","));
      let where = null;
      if (this.matchKw("WHERE")) where = this.parseExpr();
      this.matchOp(";");
      if (!this.done()) throw new SQLError("جزء غير مفهوم في UPDATE: " + this.peek().value);
      return { type: "update", table, sets, where };
    }
    parseDelete() {
      this.expectKw("DELETE");
      if (this.matchKw("FROM")) {
        const table = this.expectIdent("اسم جدول");
        let where = null;
        if (this.matchKw("WHERE")) where = this.parseExpr();
        this.matchOp(";");
        if (!this.done()) throw new SQLError("جزء غير مفهوم في DELETE: " + this.peek().value);
        return { type: "delete", table, where };
      }
      throw new SQLError("صيغة DELETE غير مدعومة. استخدم DELETE FROM table WHERE ...");
    }
    parseTruncate() {
      this.expectKw("TRUNCATE");
      this.expectKw("TABLE");
      const table = this.expectIdent("اسم جدول");
      this.matchOp(";");
      if (!this.done()) throw new SQLError("جزء غير مفهوم في TRUNCATE");
      return { type: "truncate", table };
    }
  }

  /* ----------------------------- Evaluator ----------------------------- */
  function containsAgg(node) {
    if (!node) return false;
    if (node.t === "agg") return true;
    if (node.t === "bin") return containsAgg(node.l) || containsAgg(node.r);
    if (node.t === "un") return containsAgg(node.e);
    if (node.t === "in") return containsAgg(node.e) || node.list.some(containsAgg);
    if (node.t === "between") return containsAgg(node.e) || containsAgg(node.low) || containsAgg(node.high);
    if (node.t === "like") return containsAgg(node.e) || containsAgg(node.pattern);
    if (node.t === "isnull") return containsAgg(node.e);
    if (node.t === "func") return containsAgg(node.arg);
    if (node.t === "args") return node.list.some(containsAgg);
    return false;
  }

  function exprKey(node) {
    return JSON.stringify(node);
  }

  function makeError(msg) { return new SQLError(msg); }

  function evalExpr(node, env) {
    switch (node.t) {
      case "num": return node.v;
      case "str": return node.v;
      case "null": return null;
      case "bool": return node.v;
      case "star": throw makeError("النجمة * مسموحة فقط في COUNT(*) أو قائمة SELECT.");
      case "col": return getCol(env.row, node.name, node.table);
      case "args": throw makeError("قائمة قيم غير متوقعة هنا.");
      case "agg": return evalAgg(node, env);
      case "func": return evalFunc(node, env);
      case "un": {
        if (node.op === "NOT") {
          const v = evalExpr(node.e, env);
          return v === null ? null : !truthy(v);
        }
        const v = num(evalExpr(node.e, env));
        return v === null ? null : -v;
      }
      case "bin": {
        if (node.op === "AND" || node.op === "OR") {
          const l = evalExpr(node.l, env);
          const r = evalExpr(node.r, env);
          if (node.op === "AND") {
            if (truthy(l) && truthy(r)) return true;
            if (l === false || r === false) return false;
            return null;
          }
          if (truthy(l) || truthy(r)) return true;
          if (l === false && r === false) return false;
          return null;
        }
        const l = evalExpr(node.l, env);
        const r = evalExpr(node.r, env);
        if (l === null || r === null) return null;
        if (["=", "<>", "<", ">", "<=", ">="].includes(node.op)) {
          const c = cmpValues(l, r);
          switch (node.op) {
            case "=": return c === 0;
            case "<>": return c !== 0;
            case "<": return c < 0;
            case ">": return c > 0;
            case "<=": return c <= 0;
            case ">=": return c >= 0;
          }
        }
        if (node.op === "+") {
          if (typeof l === "string" || typeof r === "string") return String(l) + String(r);
          return (num(l) || 0) + (num(r) || 0);
        }
        const a = num(l), b = num(r);
        if (a === null || b === null) return null;
        if (node.op === "-") return a - b;
        if (node.op === "*") return a * b;
        if (node.op === "/") {
          if (b === 0) throw makeError("القسمة على صفر غير مسموحة.");
          return a / b;
        }
        if (node.op === "%") {
          if (b === 0) throw makeError("القسمة على صفر غير مسموحة.");
          return a % b;
        }
        return null;
      }
      case "in": {
        const v = evalExpr(node.e, env);
        if (v === null) return null;
        let sawNull = false;
        for (const item of node.list) {
          const iv = evalExpr(item, env);
          if (iv === null) { sawNull = true; continue; }
          if (cmpValues(v, iv) === 0) return !node.not;
        }
        if (sawNull) return null;
        return node.not;
      }
      case "between": {
        const v = evalExpr(node.e, env);
        const lo = evalExpr(node.low, env);
        const hi = evalExpr(node.high, env);
        if (v === null || lo === null || hi === null) return null;
        const inside = cmpValues(v, lo) >= 0 && cmpValues(v, hi) <= 0;
        return node.not ? !inside : inside;
      }
      case "like": {
        const v = evalExpr(node.e, env);
        const p = evalExpr(node.pattern, env);
        if (v === null || p === null) return null;
        const rx = new RegExp("^" + String(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".") + "$", "i");
        const ok = rx.test(String(v));
        return node.not ? !ok : ok;
      }
      case "isnull": {
        const v = evalExpr(node.e, env);
        return node.not ? v !== null : v === null;
      }
      default:
        throw makeError("تعبير غير مدعوم.");
    }
  }

  function getCol(row, name, table) {
    if (!row) return null;
    if (table) {
      const key = (table + "." + name).toLowerCase();
      if (key in row) return row[key];
      throw makeError("العمود " + table + "." + name + " غير موجود.");
    }
    const suffix = "." + name.toLowerCase();
    let found = null;
    let count = 0;
    for (const k of Object.keys(row)) {
      if (k.startsWith("__")) continue;
      if (k === name.toLowerCase() || k.endsWith(suffix)) {
        found = row[k];
        count++;
      }
    }
    if (count === 0) throw makeError("العمود " + name + " غير موجود في الجداول المحددة.");
    if (count > 1) throw makeError("العمود " + name + " موجود في أكثر من جدول — حدده باسم الجدول أو الـ alias.");
    return found;
  }

  function evalAgg(node, env) {
    if (!env.groupRows) throw makeError("دالة التجميع " + node.fn + " مسموحة فقط في استعلام به تجميع.");
    const rows = env.groupRows;
    if (node.fn === "COUNT") {
      if (node.arg && node.arg.t === "star") return rows.length;
      const vals = rows.map((r) => evalExpr(node.arg, { row: r })).filter((v) => v !== null);
      const uniq = node.distinct ? Array.from(new Set(vals.map((v) => JSON.stringify(v)))).map(JSON.parse) : vals;
      return uniq.length;
    }
    const vals = rows.map((r) => evalExpr(node.arg, { row: r })).filter((v) => v !== null);
    if (vals.length === 0) return null;
    if (node.fn === "SUM") return vals.reduce((a, b) => a + (num(b) || 0), 0);
    if (node.fn === "AVG") {
      const ns = vals.map(num).filter((v) => v !== null);
      if (ns.length === 0) return null;
      return ns.reduce((a, b) => a + b, 0) / ns.length;
    }
    if (node.fn === "MIN") return vals.reduce((a, b) => (cmpValues(b, a) < 0 ? b : a));
    if (node.fn === "MAX") return vals.reduce((a, b) => (cmpValues(b, a) > 0 ? b : a));
    throw makeError("دالة تجميع غير معروفة: " + node.fn);
  }

  function evalFunc(node, env) {
    const name = node.name;
    const arg = node.arg;
    const val = () => evalExpr(arg, env);
    const valAt = (i) => evalExpr(arg.list[i], env);
    const partAt = (i) => {
      const n = arg.list[i];
      if (n && n.t === "col") return n.name.toUpperCase();
      return String(evalExpr(n, env)).toUpperCase();
    };
    switch (name) {
      case "GETDATE":
      case "SYSDATETIME":
      case "CURRENT_TIMESTAMP":
        return fmtDate(new Date());
      case "UPPER": { const v = val(); return v === null ? null : String(v).toUpperCase(); }
      case "LOWER": { const v = val(); return v === null ? null : String(v).toLowerCase(); }
      case "LEN": { const v = val(); return v === null ? null : String(v).length; }
      case "TRIM": { const v = val(); return v === null ? null : String(v).trim(); }
      case "LTRIM": { const v = val(); return v === null ? null : String(v).replace(/^\s+/, ""); }
      case "RTRIM": { const v = val(); return v === null ? null : String(v).replace(/\s+$/, ""); }
      case "LEFT": { const v = valAt(0), n = valAt(1); return v === null ? null : String(v).slice(0, Number(n)); }
      case "RIGHT": { const v = valAt(0), n = valAt(1); return v === null ? null : String(v).slice(-Number(n)); }
      case "SUBSTRING": {
        const v = valAt(0), start = Number(valAt(1)), n = Number(valAt(2));
        return v === null ? null : String(v).substr(start - 1, n);
      }
      case "REPLACE": { const v = valAt(0), a = valAt(1), b = valAt(2); return v === null ? null : String(v).split(String(a)).join(String(b)); }
      case "CONCAT": {
        if (arg && arg.t === "args") return arg.list.map((a) => { const v = evalExpr(a, env); return v === null ? "" : String(v); }).join("");
        return val() === null ? "" : String(val());
      }
      case "ABS": { const v = num(val()); return v === null ? null : Math.abs(v); }
      case "ROUND": { const v = num(valAt(0)), d = Number(valAt(1) || 0); return v === null ? null : Number(v.toFixed(d)); }
      case "YEAR": { const d = toDate(val()); return d ? d.getFullYear() : null; }
      case "MONTH": { const d = toDate(val()); return d ? d.getMonth() + 1 : null; }
      case "DAY": { const d = toDate(val()); return d ? d.getDate() : null; }
      case "DATEDIFF": {
        const unit = partAt(0);
        const a = toDate(valAt(1)), b = toDate(valAt(2));
        if (!a || !b) return null;
        const ms = b - a;
        if (unit === "YEAR" || unit === "YY" || unit === "YYYY") return b.getFullYear() - a.getFullYear();
        if (unit === "MONTH" || unit === "MM" || unit === "M") return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
        if (unit === "DAY" || unit === "DD" || unit === "D") return Math.floor(ms / 86400000);
        if (unit === "HOUR" || unit === "HH") return Math.floor(ms / 3600000);
        if (unit === "MINUTE" || unit === "MI" || unit === "N") return Math.floor(ms / 60000);
        if (unit === "SECOND" || unit === "SS" || unit === "S") return Math.floor(ms / 1000);
        return null;
      }
      case "DATEADD": {
        const unit = partAt(0);
        const n = Number(valAt(1));
        const d = toDate(valAt(2));
        if (!d) return null;
        const r = new Date(d.getTime());
        if (unit === "YEAR" || unit === "YY" || unit === "YYYY") r.setFullYear(r.getFullYear() + n);
        else if (unit === "MONTH" || unit === "MM" || unit === "M") r.setMonth(r.getMonth() + n);
        else if (unit === "DAY" || unit === "DD" || unit === "D") r.setDate(r.getDate() + n);
        else if (unit === "HOUR" || unit === "HH") r.setHours(r.getHours() + n);
        else if (unit === "MINUTE" || unit === "MI" || unit === "N") r.setMinutes(r.getMinutes() + n);
        else return null;
        const out = fmtDate(r);
        return out.endsWith(" 00:00:00") ? out.slice(0, 10) : out;
      }
      case "EOMONTH": {
        const d = toDate(val()); if (!d) return null;
        const r = new Date(d.getFullYear(), d.getMonth() + 1, 0);
        return fmtDate(r).slice(0, 10);
      }
      case "FORMAT": {
        const d = toDate(valAt(0));
        const f = String(valAt(1) || "yyyy-MM-dd");
        if (!d) return null;
        const pad = (x) => String(x).padStart(2, "0");
        return f.replace(/yyyy/g, d.getFullYear()).replace(/MM/g, pad(d.getMonth() + 1))
          .replace(/dd/g, pad(d.getDate())).replace(/HH/g, pad(d.getHours()))
          .replace(/mm/g, pad(d.getMinutes())).replace(/ss/g, pad(d.getSeconds()));
      }
      default:
        throw makeError("الدالة " + name + " غير مدعومة في المختبر. جرّب UPPER/LOWER/LEN/LEFT/RIGHT/SUBSTRING/REPLACE/TRIM/CONCAT/ABS/ROUND/YEAR/MONTH/DAY/GETDATE/DATEADD/DATEDIFF/FORMAT/EOMONTH.");
    }
  }

  /* ----------------------------- Table access ----------------------------- */
  function getTable(db, name) {
    const key = Object.keys(db.tables).find((k) => k.toLowerCase() === String(name).toLowerCase());
    if (!key) throw makeError("الجدول " + name + " غير موجود. الجداول المتاحة: " + Object.keys(db.tables).join(", "));
    return db.tables[key];
  }

  function colIndex(table, colName) {
    const i = table.columns.findIndex((c) => c.name.toLowerCase() === String(colName).toLowerCase());
    if (i === -1) throw makeError("العمود " + colName + " غير موجود في جدول " + table.name);
    return i;
  }

  function makeRows(table, alias) {
    return table.rows.map((r) => {
      const o = {};
      table.columns.forEach((c, i) => { o[(alias + "." + c.name).toLowerCase()] = r[i]; });
      return o;
    });
  }

  function nullRow(table, alias) {
    const o = {};
    table.columns.forEach((c) => { o[(alias + "." + c.name).toLowerCase()] = null; });
    return o;
  }

  function buildSource(db, q) {
    const baseTable = getTable(db, q.from.name);
    let rows = makeRows(baseTable, q.from.alias);
    const sources = [{ table: baseTable, alias: q.from.alias }];

    for (const join of q.joins) {
      const rightTable = getTable(db, join.ref.name);
      const rightRows = makeRows(rightTable, join.ref.alias);
      const rightNulls = nullRow(rightTable, join.ref.alias);
      const leftNulls = {};
      sources.forEach((s) => { Object.assign(leftNulls, nullRow(s.table, s.alias)); });
      const combined = [];
      const matchedLeft = new Set();
      const matchedRight = new Set();
      rows.forEach((l, li) => {
        rightRows.forEach((r, ri) => {
          const combo = Object.assign({}, l, r);
          let ok = false;
          try { ok = truthy(evalExpr(join.on, { row: combo })); } catch (e) { throw e; }
          if (ok) {
            combined.push(combo);
            matchedLeft.add(li);
            matchedRight.add(ri);
          }
        });
      });
      if (join.kind === "LEFT" || join.kind === "FULL") {
        rows.forEach((l, li) => {
          if (!matchedLeft.has(li)) combined.push(Object.assign({}, l, rightNulls));
        });
      }
      if (join.kind === "RIGHT" || join.kind === "FULL") {
        rightRows.forEach((r, ri) => {
          if (!matchedRight.has(ri)) combined.push(Object.assign({}, leftNulls, r));
        });
      }
      rows = combined;
      sources.push({ table: rightTable, alias: join.ref.alias });
    }
    return { rows, sources };
  }

  function sourceColumns(sources) {
    const cols = [];
    const used = new Set();
    for (const s of sources) {
      for (const c of s.table.columns) {
        let label = c.name;
        if (used.has(label.toLowerCase())) label = s.alias + "." + c.name;
        used.add(label.toLowerCase());
        cols.push({ label, key: (s.alias + "." + c.name).toLowerCase(), table: s.table.name, col: c.name });
      }
    }
    return cols;
  }

  function filterRows(rows, expr) {
    if (!expr) return rows;
    return rows.filter((row) => {
      const v = evalExpr(expr, { row });
      return v === true || v === 1;
    });
  }

  function labelFor(item) {
    if (item.alias) return item.alias;
    if (item.expr.t === "col") return item.expr.name;
    if (item.expr.t === "agg") {
      return item.expr.fn + "(" + (item.expr.arg && item.expr.arg.t === "star" ? "*" : (item.expr.arg && item.expr.arg.name) || "value") + ")";
    }
    if (item.expr.t === "func") return item.expr.name + "(...)";
    return "expression";
  }

  function executeSelect(db, q) {
    const source = q.from ? buildSource(db, q) : { rows: [{}], sources: [] };
    if (q.where && !q.from) throw makeError("WHERE محتاج FROM وجدول.");
    const rows = filterRows(source.rows, q.where);
    const sourceCols = sourceColumns(source.sources);
    if (!q.from && q.columns.some((c) => c.star)) throw makeError("SELECT * محتاج FROM وجدول.");

    const hasAgg = q.columns.some((c) => !c.star && containsAgg(c.expr)) ||
      containsAgg(q.having) || q.orderBy.some((o) => containsAgg(o.expr));
    const grouped = q.groupBy.length > 0 || hasAgg;

    if (q.groupBy.length === 0 && hasAgg) {
      // aggregate over all rows; non-aggregate columns are invalid unless constants
      for (const c of q.columns) {
        if (!c.star && !containsAgg(c.expr) && c.expr.t !== "num" && c.expr.t !== "str" && c.expr.t !== "null") {
          throw makeError("في استعلام تجميع من غير GROUP BY، كل الأعمدة لازم تكون داخل دالة تجميع.");
        }
      }
    }

    let groups = null;
    if (q.groupBy.length > 0) {
      const map = new Map();
      for (const row of rows) {
        const key = JSON.stringify(q.groupBy.map((g) => evalExpr(g, { row })));
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(row);
      }
      groups = Array.from(map.values());
      // validate non-aggregate select expressions belong to GROUP BY
      const groupKeys = new Set(q.groupBy.map(exprKey));
      for (const c of q.columns) {
        if (c.star) throw makeError("SELECT * غير مسموح مع GROUP BY — حدد الأعمدة.");
        if (!containsAgg(c.expr) && c.expr.t !== "num" && c.expr.t !== "str" && c.expr.t !== "null" && !groupKeys.has(exprKey(c.expr))) {
          throw makeError("العمود/التعبير " + labelFor(c) + " لازم يكون في GROUP BY أو داخل دالة تجميع.");
        }
      }
      if (q.having) { /* validated during eval */ }
      groups = groups.filter((g) => {
        if (!q.having) return true;
        const v = evalExpr(q.having, { row: g[0] || null, groupRows: g });
        return truthy(v);
      });
    }

    function colValue(col, row) {
      return row[(col.key)];
    }

    const records = [];
    if (q.groupBy.length > 0) {
      for (const g of groups) {
        const env = { row: g[0] || null, groupRows: g };
        const values = [];
        for (const c of q.columns) {
          if (c.star) throw makeError("SELECT * غير مسموح مع GROUP BY.");
          values.push(evalExpr(c.expr, env));
        }
        records.push({ values, row: g[0] || null, groupRows: g, aliases: aliasMap(q.columns, values) });
      }
    } else if (hasAgg) {
      const env = { row: rows[0] || null, groupRows: rows };
      const values = q.columns.map((c) => {
        if (c.star) throw makeError("SELECT * غير مسموح في استعلام تجميع.");
        return evalExpr(c.expr, env);
      });
      records.push({ values, row: rows[0] || null, groupRows: rows, aliases: aliasMap(q.columns, values) });
    } else {
      for (const row of rows) {
        const env = { row };
        const values = [];
        for (const c of q.columns) {
          if (c.star) {
            const allowed = c.table ? sourceCols.filter((sc) => sc.table.toLowerCase() === c.table.toLowerCase() || (c.table && sc.key.startsWith(c.table.toLowerCase() + "."))) : sourceCols;
            if (!allowed.length) throw makeError("لا يوجد جدول/alias بالاسم " + c.table);
            allowed.forEach((sc) => { values.push(colValue(sc, row)); });
          } else {
            values.push(evalExpr(c.expr, env));
          }
        }
        records.push({ values, row, groupRows: null, aliases: aliasMap(q.columns, values) });
      }
    }

    // columns list
    let columns = [];
    for (const c of q.columns) {
      if (c.star) {
        const allowed = c.table ? sourceCols.filter((sc) => sc.table.toLowerCase() === c.table.toLowerCase() || sc.key.startsWith(c.table.toLowerCase() + ".")) : sourceCols;
        allowed.forEach((sc) => columns.push(sc.label));
      } else columns.push(labelFor(c));
    }
    // resolve duplicate labels
    const seen = {};
    columns = columns.map((c) => {
      const low = c.toLowerCase();
      seen[low] = (seen[low] || 0) + 1;
      return seen[low] > 1 ? c + "_" + seen[low] : c;
    });

    // DISTINCT
    let out = records;
    if (q.distinct) {
      const seenKeys = new Set();
      out = out.filter((r) => {
        const k = JSON.stringify(r.values);
        if (seenKeys.has(k)) return false;
        seenKeys.add(k);
        return true;
      });
    }

    // ORDER BY
    if (q.orderBy.length) {
      out = out.slice().sort((ra, rb) => {
        for (const term of q.orderBy) {
          let va, vb;
          const useAlias = term.expr.t === "col" && !term.expr.table && ra.aliases &&
            Object.prototype.hasOwnProperty.call(ra.aliases, term.expr.name.toLowerCase());
          if (useAlias) {
            va = ra.aliases[term.expr.name.toLowerCase()];
            vb = rb.aliases[term.expr.name.toLowerCase()];
          } else {
            va = evalExpr(term.expr, { row: ra.row, groupRows: ra.groupRows });
            vb = evalExpr(term.expr, { row: rb.row, groupRows: rb.groupRows });
          }
          let c = 0;
          if (va === null && vb === null) c = 0;
          else if (va === null) c = -1;
          else if (vb === null) c = 1;
          else c = cmpValues(va, vb);
          if (c !== 0) return term.dir === "DESC" ? -c : c;
        }
        return 0;
      });
    }

    // OFFSET / FETCH / TOP
    if (q.offset !== null) {
      out = out.slice(q.offset);
      if (q.fetch !== null) out = out.slice(0, q.fetch);
    }
    if (q.top !== null) out = out.slice(0, q.top);

    const resultRows = out.map((r) => r.values.map((v) => {
      if (v instanceof Date) return fmtDate(v);
      if (typeof v === "number") {
        if (!Number.isFinite(v)) return null;
        return Math.round(v * 1e6) / 1e6;
      }
      return v === undefined ? null : v;
    }));

    return { type: "select", columns, rows: resultRows, message: resultRows.length + " صف" };
  }

  function aliasMap(cols, values) {
    const map = {};
    let idx = 0;
    for (const c of cols) {
      if (c.star) { idx += 0; continue; }
      if (c.alias) map[c.alias.toLowerCase()] = values[idx];
      if (c.expr && c.expr.t === "col") map[c.expr.name.toLowerCase()] = values[idx];
      idx++;
    }
    return map;
  }

  /* ----------------------------- DML ----------------------------- */
  function executeInsert(db, q) {
    const table = getTable(db, q.table);
    const colNames = q.cols || table.columns.map((c) => c.name);
    const indexes = colNames.map((c) => colIndex(table, c));
    let inserted = 0;
    for (const vals of q.rows) {
      if (vals.length !== indexes.length) {
        throw makeError("عدد القيم (" + vals.length + ") لا يساوي عدد الأعمدة (" + indexes.length + ").");
      }
      const row = table.columns.map((c) => {
        if (c.identity) return null;
        if (c.default !== undefined) return c.default;
        return null;
      });
      // fill provided
      vals.forEach((expr, i) => {
        row[indexes[i]] = evalExpr(expr, { row: {} });
      });
      // identity
      const idIdx = table.columns.findIndex((c) => c.identity);
      if (idIdx !== -1) {
        let max = 0;
        for (const r of table.rows) if (typeof r[idIdx] === "number" && r[idIdx] > max) max = r[idIdx];
        row[idIdx] = max + 1;
      }
      table.rows.push(row);
      inserted++;
    }
    return { type: "dml", message: "تمت إضافة " + inserted + " صف إلى " + table.name + ".", affected: inserted };
  }

  function executeUpdate(db, q) {
    const table = getTable(db, q.table);
    const sets = q.sets.map((s) => ({ idx: colIndex(table, s.col), op: s.op, expr: s.expr, name: s.col }));
    let count = 0;
    for (const row of table.rows) {
      const obj = {};
      table.columns.forEach((c, i) => { obj[(table.name + "." + c.name).toLowerCase()] = row[i]; });
      if (q.where) {
        const v = evalExpr(q.where, { row: obj });
        if (!truthy(v)) continue;
      }
      for (const s of sets) {
        const current = row[s.idx];
        const val = evalExpr(s.expr, { row: obj });
        if (s.op === "=") row[s.idx] = val;
        else if (s.op === "+=") row[s.idx] = (num(current) || 0) + (num(val) || 0);
        else if (s.op === "-=") row[s.idx] = (num(current) || 0) - (num(val) || 0);
        else if (s.op === "*=") row[s.idx] = (num(current) || 0) * (num(val) || 0);
        else if (s.op === "/=") row[s.idx] = (num(current) || 0) / (num(val) || 1);
        obj[(table.name + "." + table.columns[s.idx].name).toLowerCase()] = row[s.idx];
      }
      count++;
    }
    return { type: "dml", message: "تم تعديل " + count + " صف في " + table.name + ".", affected: count };
  }

  function executeDelete(db, q) {
    const table = getTable(db, q.table);
    let count = 0;
    table.rows = table.rows.filter((r) => {
      if (!q.where) { count++; return false; }
      const obj = {};
      table.columns.forEach((c, i) => { obj[(table.name + "." + c.name).toLowerCase()] = r[i]; });
      const keep = !truthy(evalExpr(q.where, { row: obj }));
      if (!keep) count++;
      return keep;
    });
    return { type: "dml", message: "تم حذف " + count + " صف من " + table.name + ".", affected: count };
  }

  function executeTruncate(db, q) {
    const table = getTable(db, q.table);
    const n = table.rows.length;
    table.rows = [];
    return { type: "dml", message: "تم تفريغ " + table.name + " (" + n + " صف).", affected: n };
  }

  /* ----------------------------- Public ----------------------------- */
  function splitStatements(sql) {
    const out = [];
    let cur = "";
    let quote = false;
    for (let i = 0; i < sql.length; i++) {
      const c = sql[i];
      if (c === "'") {
        if (quote && sql[i + 1] === "'") { cur += "''"; i++; continue; }
        quote = !quote;
        cur += c;
        continue;
      }
      if (!quote && c === "-" && sql[i + 1] === "-") {
        while (i < sql.length && sql[i] !== "\n") i++;
        cur += "\n";
        continue;
      }
      if (!quote && c === ";") { out.push(cur); cur = ""; continue; }
      cur += c;
    }
    out.push(cur);
    return out.map((s) => s.trim()).filter((s) => s.length && !/^GO$/i.test(s));
  }

  function executeStatement(db, sql) {
    const tokens = tokenize(sql);
    const parser = new Parser(tokens);
    const q = parser.parseStatement();
    if (q.type === "select") return executeSelect(db, q);
    if (q.type === "insert") return executeInsert(db, q);
    if (q.type === "update") return executeUpdate(db, q);
    if (q.type === "delete") return executeDelete(db, q);
    if (q.type === "truncate") return executeTruncate(db, q);
    throw makeError("أمر غير مدعوم.");
  }

  function createDB() {
    const db = cloneSeed();
    return {
      db,
      reset() { const fresh = cloneSeed(); db.tables = fresh.tables; },
      run(sql) {
        const statements = splitStatements(String(sql || ""));
        if (!statements.length) throw new SQLError("اكتب استعلام الأول 🙂");
        let last = null;
        const messages = [];
        for (const st of statements) {
          const res = executeStatement(db, st);
          if (res.type === "select") last = res;
          else messages.push(res.message);
        }
        if (last) {
          if (messages.length) last.messages = messages;
          return last;
        }
        return { type: "dml", columns: [], rows: [], message: messages.join(" "), affected: null };
      }
    };
  }

  window.SQLDemo = {
    createDB,
    SEED,
    getSchema(db) {
      const out = [];
      const tables = (db && db.db && db.db.tables) || SEED.tables;
      for (const key of Object.keys(SEED.tables)) {
        const t = tables[key];
        out.push({ name: t.name, columns: t.columns, count: t.rows.length });
      }
      return out;
    }
  };
})();

