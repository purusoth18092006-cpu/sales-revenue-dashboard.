/* Sales & Revenue Analysis Dashboard - Pure JS BI Engine */

const SAMPLE_CSV = `Order_ID,Order_Date,Region,Country,Segment,Category,Sub_Category,Product_Name,Customer_Name,Sales_Channel,Quantity,Unit_Price,Discount,Revenue,Cost,Profit
ORD-2024-001,2024-01-12,North America,United States,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Apex Logistics Corp,Direct,4,1850.00,0.05,7030.00,4620.00,2410.00
ORD-2024-002,2024-01-24,Europe,Germany,Mid-Market,Software,Analytics Suite,PulseBI Pro License,RheinTech GmbH,Partner,12,420.00,0.10,4536.00,1440.00,3096.00
ORD-2024-003,2024-02-08,Asia Pacific,Singapore,Consumer,Office Supplies,Ergonomics,AeroChair Mesh Pro,Lian Wei Holdings,Online,8,340.00,0.00,2720.00,1680.00,1040.00
ORD-2024-004,2024-02-19,North America,Canada,Enterprise,Software,Security,ShieldVault Enterprise,Maple Leaf Financial,Direct,15,580.00,0.08,8004.00,2400.00,5604.00
ORD-2024-005,2024-03-05,Europe,United Kingdom,Mid-Market,Technology,Networking,HyperLink Switch 48P,Thames Retail Group,Partner,6,920.00,0.05,5244.00,3360.00,1884.00
ORD-2024-006,2024-03-22,Latin America,Brazil,Consumer,Furniture,Desks,FlexStand Motorized Desk,SulAmerica Comércio,Online,5,640.00,0.00,3200.00,2050.00,1150.00
ORD-2024-007,2024-04-10,North America,United States,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Vertex Health Systems,Direct,6,1850.00,0.05,10545.00,6930.00,3615.00
ORD-2024-008,2024-04-28,Asia Pacific,Japan,Enterprise,Software,Analytics Suite,PulseBI Pro License,Kuroda Electronics,Direct,20,420.00,0.10,7560.00,2400.00,5160.00
ORD-2024-009,2024-05-14,Europe,France,Mid-Market,Furniture,Seating,ErgoLux Executive Chair,Maison Lumière SA,Partner,10,490.00,0.05,4655.00,2900.00,1755.00
ORD-2024-010,2024-06-03,North America,United States,Consumer,Office Supplies,Accessories,DockPro Thunderbolt Hub,Beacon Media LLC,Online,18,195.00,0.00,3510.00,1710.00,1800.00
ORD-2024-011,2024-06-21,Asia Pacific,Australia,Mid-Market,Technology,Displays,UltraView 34 Curved,Pacific Coast Energy,Online,9,780.00,0.05,6669.00,4500.00,2169.00
ORD-2024-012,2024-07-11,Europe,Netherlands,Enterprise,Software,Security,ShieldVault Enterprise,Nordic Maritime BV,Direct,18,580.00,0.10,9396.00,2880.00,6516.00
ORD-2024-013,2024-08-04,North America,United States,Mid-Market,Technology,Networking,HyperLink Switch 48P,Summit Retail Partners,Partner,7,920.00,0.00,6440.00,3920.00,2520.00
ORD-2024-014,2024-08-25,Latin America,Mexico,Mid-Market,Office Supplies,Ergonomics,AeroChair Mesh Pro,Grupo Azteca Tech,Online,11,340.00,0.05,3553.00,2310.00,1243.00
ORD-2024-015,2024-09-16,Europe,Germany,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,RheinTech GmbH,Direct,5,1850.00,0.05,8787.50,5775.00,3012.50
ORD-2024-016,2024-10-09,North America,United States,Enterprise,Software,Analytics Suite,PulseBI Pro License,Apex Logistics Corp,Direct,25,420.00,0.10,9450.00,3000.00,6450.00
ORD-2024-017,2024-10-29,Asia Pacific,India,Mid-Market,Software,Security,ShieldVault Enterprise,Deccan Cloud Labs,Partner,14,580.00,0.08,7470.40,2240.00,5230.40
ORD-2024-018,2024-11-18,North America,United States,Consumer,Technology,Displays,UltraView 34 Curved,Beacon Media LLC,Online,12,780.00,0.05,8892.00,6000.00,2892.00
ORD-2024-019,2024-12-06,Europe,United Kingdom,Enterprise,Software,Analytics Suite,PulseBI Pro License,Thames Retail Group,Direct,22,420.00,0.08,8500.80,2640.00,5860.80
ORD-2024-020,2024-12-20,Asia Pacific,Singapore,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Lian Wei Holdings,Direct,7,1850.00,0.05,12302.50,8085.00,4217.50
ORD-2025-001,2025-01-14,North America,United States,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Vertex Health Systems,Direct,8,1920.00,0.05,14592.00,9240.00,5352.00
ORD-2025-002,2025-01-29,Europe,Germany,Mid-Market,Software,Analytics Suite,PulseBI Pro License,RheinTech GmbH,Partner,18,450.00,0.08,7452.00,2160.00,5292.00
ORD-2025-003,2025-02-11,Asia Pacific,Japan,Enterprise,Software,Security,ShieldVault Enterprise,Kuroda Electronics,Direct,20,610.00,0.10,10980.00,3200.00,7780.00
ORD-2025-004,2025-02-25,North America,Canada,Mid-Market,Furniture,Desks,FlexStand Motorized Desk,Maple Leaf Financial,Online,9,660.00,0.05,5643.00,3690.00,1953.00
ORD-2025-005,2025-03-10,Europe,United Kingdom,Enterprise,Technology,Networking,HyperLink Switch 48P,Thames Retail Group,Direct,10,950.00,0.05,9025.00,5600.00,3425.00
ORD-2025-006,2025-03-27,Asia Pacific,India,Mid-Market,Software,Analytics Suite,PulseBI Pro License,Deccan Cloud Labs,Partner,24,450.00,0.10,9720.00,2880.00,6840.00
ORD-2025-007,2025-04-09,North America,United States,Consumer,Office Supplies,Accessories,DockPro Thunderbolt Hub,Summit Retail Partners,Online,28,210.00,0.00,5880.00,2660.00,3220.00
ORD-2025-008,2025-04-23,Latin America,Brazil,Mid-Market,Technology,Displays,UltraView 34 Curved,SulAmerica Comércio,Partner,11,810.00,0.05,8464.50,5500.00,2964.50
ORD-2025-009,2025-05-15,Europe,France,Enterprise,Software,Security,ShieldVault Enterprise,Maison Lumière SA,Direct,16,610.00,0.05,9272.00,2560.00,6712.00
ORD-2025-010,2025-05-30,North America,United States,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Apex Logistics Corp,Direct,9,1920.00,0.05,16416.00,10395.00,6021.00
ORD-2025-011,2025-06-18,Asia Pacific,Australia,Mid-Market,Furniture,Seating,ErgoLux Executive Chair,Pacific Coast Energy,Online,14,510.00,0.05,6783.00,4060.00,2723.00
ORD-2025-012,2025-07-07,Europe,Netherlands,Enterprise,Software,Analytics Suite,PulseBI Pro License,Nordic Maritime BV,Direct,30,450.00,0.10,12150.00,3600.00,8550.00
ORD-2025-013,2025-07-24,North America,United States,Mid-Market,Technology,Displays,UltraView 34 Curved,Beacon Media LLC,Online,15,810.00,0.05,11542.50,7500.00,4042.50
ORD-2025-014,2025-08-12,Latin America,Mexico,Consumer,Office Supplies,Ergonomics,AeroChair Mesh Pro,Grupo Azteca Tech,Online,16,355.00,0.00,5680.00,3360.00,2320.00
ORD-2025-015,2025-09-04,Europe,Germany,Enterprise,Technology,Networking,HyperLink Switch 48P,RheinTech GmbH,Direct,12,950.00,0.05,10830.00,6720.00,4110.00
ORD-2025-016,2025-09-22,Asia Pacific,Singapore,Enterprise,Software,Security,ShieldVault Enterprise,Lian Wei Holdings,Direct,22,610.00,0.08,12346.40,3520.00,8826.40
ORD-2025-017,2025-10-14,North America,United States,Enterprise,Software,Analytics Suite,PulseBI Pro License,Vertex Health Systems,Direct,35,450.00,0.10,14175.00,4200.00,9975.00
ORD-2025-018,2025-11-03,Europe,United Kingdom,Mid-Market,Furniture,Desks,FlexStand Motorized Desk,Thames Retail Group,Partner,12,660.00,0.05,7524.00,4920.00,2604.00
ORD-2025-019,2025-11-21,Asia Pacific,India,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Deccan Cloud Labs,Direct,8,1920.00,0.05,14592.00,9240.00,5352.00
ORD-2025-020,2025-12-12,North America,United States,Enterprise,Technology,Displays,UltraView 34 Curved,Apex Logistics Corp,Direct,18,810.00,0.08,13413.60,9000.00,4413.60
ORD-2026-001,2026-01-11,North America,United States,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Apex Logistics Corp,Direct,11,1980.00,0.05,20691.00,12705.00,7986.00
ORD-2026-002,2026-01-26,Europe,Germany,Enterprise,Software,Security,ShieldVault Enterprise,RheinTech GmbH,Direct,28,640.00,0.10,16128.00,4480.00,11648.00
ORD-2026-003,2026-02-09,Asia Pacific,Japan,Enterprise,Software,Analytics Suite,PulseBI Pro License,Kuroda Electronics,Direct,36,480.00,0.08,15897.60,4320.00,11577.60
ORD-2026-004,2026-02-24,North America,Canada,Mid-Market,Technology,Networking,HyperLink Switch 48P,Maple Leaf Financial,Partner,11,980.00,0.05,10241.00,6160.00,4081.00
ORD-2026-005,2026-03-14,Europe,United Kingdom,Mid-Market,Technology,Displays,UltraView 34 Curved,Thames Retail Group,Online,16,840.00,0.05,12768.00,8000.00,4768.00
ORD-2026-006,2026-03-29,Asia Pacific,India,Enterprise,Software,Security,ShieldVault Enterprise,Deccan Cloud Labs,Direct,26,640.00,0.08,15308.80,4160.00,11148.80
ORD-2026-007,2026-04-12,North America,United States,Consumer,Office Supplies,Accessories,DockPro Thunderbolt Hub,Beacon Media LLC,Online,34,220.00,0.00,7480.00,3230.00,4250.00
ORD-2026-008,2026-04-28,Latin America,Brazil,Mid-Market,Furniture,Seating,ErgoLux Executive Chair,SulAmerica Comércio,Partner,15,530.00,0.05,7552.50,4350.00,3202.50
ORD-2026-009,2026-05-16,Europe,Netherlands,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Nordic Maritime BV,Direct,9,1980.00,0.05,16929.00,10395.00,6534.00
ORD-2026-010,2026-06-05,North America,United States,Enterprise,Software,Analytics Suite,PulseBI Pro License,Vertex Health Systems,Direct,42,480.00,0.10,18144.00,5040.00,13104.00
ORD-2026-011,2026-06-24,Asia Pacific,Singapore,Mid-Market,Technology,Displays,UltraView 34 Curved,Lian Wei Holdings,Online,19,840.00,0.05,15162.00,9500.00,5662.00
ORD-2026-012,2026-07-13,Europe,France,Mid-Market,Furniture,Desks,FlexStand Motorized Desk,Maison Lumière SA,Partner,14,680.00,0.05,9044.00,5740.00,3304.00
ORD-2026-013,2026-08-03,North America,United States,Mid-Market,Technology,Networking,HyperLink Switch 48P,Summit Retail Partners,Partner,13,980.00,0.05,12103.00,7280.00,4823.00
ORD-2026-014,2026-08-21,Asia Pacific,Australia,Consumer,Office Supplies,Ergonomics,AeroChair Mesh Pro,Pacific Coast Energy,Online,22,365.00,0.00,8030.00,4620.00,3410.00
ORD-2026-015,2026-09-10,Europe,Germany,Enterprise,Software,Analytics Suite,PulseBI Pro License,RheinTech GmbH,Direct,38,480.00,0.10,16416.00,4560.00,11856.00
ORD-2026-016,2026-09-28,North America,United States,Enterprise,Software,Security,ShieldVault Enterprise,Apex Logistics Corp,Direct,30,640.00,0.08,17664.00,4800.00,12864.00
ORD-2026-017,2026-10-15,Latin America,Mexico,Mid-Market,Technology,Displays,UltraView 34 Curved,Grupo Azteca Tech,Online,14,840.00,0.05,11172.00,7000.00,4172.00
ORD-2026-018,2026-11-04,Asia Pacific,India,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Deccan Cloud Labs,Direct,10,1980.00,0.05,18810.00,11550.00,7260.00
ORD-2026-019,2026-11-19,Europe,United Kingdom,Enterprise,Software,Security,ShieldVault Enterprise,Thames Retail Group,Direct,25,640.00,0.05,15200.00,4000.00,11200.00
ORD-2026-020,2026-12-01,North America,United States,Enterprise,Technology,Cloud Hardware,NovaEdge Server X1,Vertex Health Systems,Direct,12,1980.00,0.05,22572.00,13860.00,8712.00`;

const PALETTE = [
  "#2563eb",
  "#059669",
  "#7c3aed",
  "#d97706",
  "#0891b2",
  "#e11d48",
  "#4f46e5",
  "#65a30d"
];

const SCHEMA_FIELDS = [
  { key: "orderId", label: "Order ID", aliases: ["order_id", "orderid", "id", "invoice", "transaction_id"] },
  { key: "date", label: "Order Date *", aliases: ["order_date", "date", "sale_date", "invoice_date", "created_at", "orderdate"] },
  { key: "revenue", label: "Revenue / Sales *", aliases: ["revenue", "sales", "total_sales", "amount", "total", "gross_sales", "net_sales"] },
  { key: "profit", label: "Profit", aliases: ["profit", "net_profit", "margin", "gross_profit"] },
  { key: "cost", label: "Cost / COGS", aliases: ["cost", "cogs", "total_cost", "expense"] },
  { key: "quantity", label: "Quantity", aliases: ["quantity", "qty", "units", "units_sold", "count"] },
  { key: "product", label: "Product Name *", aliases: ["product_name", "product", "item", "sku", "productname", "service"] },
  { key: "category", label: "Category", aliases: ["category", "product_category", "dept", "department", "line"] },
  { key: "region", label: "Region", aliases: ["region", "territory", "area", "market", "country", "state"] },
  { key: "segment", label: "Customer Segment", aliases: ["segment", "customer_segment", "tier"] },
  { key: "customer", label: "Customer Name", aliases: ["customer_name", "customer", "client", "account", "buyer"] },
  { key: "channel", label: "Sales Channel", aliases: ["sales_channel", "channel", "source", "medium"] }
];

const state = {
  datasetName: "Built-in Sample Dataset",
  rawRecords: [],
  filteredRecords: [],
  activeView: "overview",
  granularity: "month",
  filters: {
    year: "ALL",
    startDate: "",
    endDate: "",
    region: "ALL",
    category: "ALL",
    segment: "ALL",
    channel: "ALL",
    product: "ALL",
    topN: 6
  },
  explorer: {
    search: "",
    sortKey: "date",
    sortDir: "desc",
    page: 1,
    pageSize: 12
  },
  importDraft: {
    fileType: "",
    fileName: "",
    sources: {}, // sheetOrTableName -> array of row objects
    activeSource: "",
    sqliteDb: null
  }
};

const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatCurrency(num, compact = false) {
  const val = Number(num) || 0;
  if (compact && Math.abs(val) >= 1_000_000) {
    return "$" + (val / 1_000_000).toFixed(2) + "M";
  }
  if (compact && Math.abs(val) >= 10_000) {
    return "$" + (val / 1_000).toFixed(1) + "K";
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: val % 1 === 0 ? 0 : 2
  }).format(val);
}

function formatInt(num) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Number(num) || 0);
}

function parseNumber(val) {
  if (typeof val === "number") return Number.isFinite(val) ? val : 0;
  if (val == null) return 0;
  const cleaned = String(val).replace(/[$,%\s,]/g, "").trim();
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function normalizeDate(raw) {
  if (raw == null || raw === "") return "";
  // Handle Excel serial date numbers
  if (typeof raw === "number" && raw > 20000 && raw < 80000) {
    const utcDays = Math.floor(raw - 25569);
    const d = new Date(utcDays * 86400 * 1000);
    return d.toISOString().slice(0, 10);
  }
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  const s = String(raw).trim();
  const isoMatch = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2].padStart(2, "0")}-${isoMatch[3].padStart(2, "0")}`;
  }
  const parsed = new Date(s);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return "";
}

/* ---------- Parsers (CSV, JSON, SQL, Excel, SQLite) ---------- */

function detectDelimiter(headerLine) {
  const candidates = [",", ";", "\t"];
  let best = ",";
  let bestCount = -1;
  for (const delim of candidates) {
    const count = headerLine.split(delim).length;
    if (count > bestCount) {
      bestCount = count;
      best = delim;
    }
  }
  return best;
}

function parseDelimitedText(text) {
  const clean = text.replace(/^\uFEFF/, "").trim();
  if (!clean) return [];
  const firstLine = clean.split(/\r?\n/)[0] || "";
  const delim = detectDelimiter(firstLine);

  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delim) {
      row.push(field.trim());
      field = "";
    } else if (ch === "\r" || ch === "\n") {
      if (ch === "\r" && next === "\n") i++;
      row.push(field.trim());
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  row.push(field.trim());
  if (row.some((cell) => cell !== "")) rows.push(row);

  if (rows.length < 2) return [];
  const headers = rows[0].map((h, idx) => h || `Column_${idx + 1}`);
  return rows.slice(1).map((vals) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = vals[idx] ?? "";
    });
    return obj;
  });
}

function parseSqlInserts(sqlText) {
  const tables = {};
  const insertRegex = /INSERT\s+INTO\s+[`"\[]?([\w.]+)[`"\]]?\s*(?:\(([^)]+)\))?\s*VALUES\s*([\s\S]*?);/gi;
  let match;
  while ((match = insertRegex.exec(sqlText)) !== null) {
    const tableName = match[1];
    const cols = match[2]
      ? match[2].split(",").map((c) => c.replace(/[`"\[\]\s]/g, ""))
      : null;
    const valuesBlock = match[3];
    const tupleRegex = /\(([^)]+)\)/g;
    let tMatch;
    if (!tables[tableName]) tables[tableName] = [];
    while ((tMatch = tupleRegex.exec(valuesBlock)) !== null) {
      // Split tuple values while respecting single-quoted strings
      const vals = [];
      let cur = "";
      let inSq = false;
      const body = tMatch[1];
      for (let i = 0; i < body.length; i++) {
        const c = body[i];
        if (c === "'" && body[i - 1] !== "\\") {
          inSq = !inSq;
        } else if (c === "," && !inSq) {
          vals.push(cur.trim().replace(/^'|'$/g, ""));
          cur = "";
        } else {
          cur += c;
        }
      }
      vals.push(cur.trim().replace(/^'|'$/g, ""));
      const obj = {};
      vals.forEach((v, idx) => {
        const key = cols && cols[idx] ? cols[idx] : `col_${idx + 1}`;
        obj[key] = v === "NULL" ? "" : v;
      });
      if (Object.keys(obj).length) tables[tableName].push(obj);
    }
  }
  return tables;
}

/* ---------- Mapping & Normalization ---------- */

function autoDetectMapping(headers) {
  const normalized = headers.map((h) => ({
    raw: h,
    norm: h.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")
  }));
  const mapping = {};
  for (const field of SCHEMA_FIELDS) {
    let matched = "";
    for (const alias of field.aliases) {
      const exact = normalized.find((h) => h.norm === alias);
      if (exact) {
        matched = exact.raw;
        break;
      }
    }
    if (!matched) {
      const partial = normalized.find((h) =>
        field.aliases.some((alias) => h.norm.includes(alias))
      );
      if (partial) matched = partial.raw;
    }
    mapping[field.key] = matched;
  }
  return mapping;
}

function normalizeRows(rows, mapping) {
  const result = [];
  rows.forEach((r, index) => {
    const date = normalizeDate(mapping.date ? r[mapping.date] : "");
    const revenue = parseNumber(mapping.revenue ? r[mapping.revenue] : 0);
    const hasCost = Boolean(mapping.cost && r[mapping.cost] !== undefined && r[mapping.cost] !== "");
    const hasProfit = Boolean(mapping.profit && r[mapping.profit] !== undefined && r[mapping.profit] !== "");

    let cost = hasCost ? parseNumber(r[mapping.cost]) : 0;
    let profit = hasProfit ? parseNumber(r[mapping.profit]) : 0;
    if (hasProfit && !hasCost) cost = Math.max(0, revenue - profit);
    if (hasCost && !hasProfit) profit = revenue - cost;

    const qty = mapping.quantity ? Math.max(1, parseNumber(r[mapping.quantity])) : 1;
    const product = (mapping.product ? String(r[mapping.product] || "").trim() : "") || "Unspecified Product";
    const category = (mapping.category ? String(r[mapping.category] || "").trim() : "") || "General";
    const region = (mapping.region ? String(r[mapping.region] || "").trim() : "") || "Global";
    const segment = (mapping.segment ? String(r[mapping.segment] || "").trim() : "") || "Standard";
    const customer = (mapping.customer ? String(r[mapping.customer] || "").trim() : "") || "Walk-in / Unknown";
    const channel = (mapping.channel ? String(r[mapping.channel] || "").trim() : "") || "Direct";
    const orderId = (mapping.orderId ? String(r[mapping.orderId] || "").trim() : "") || `ROW-${index + 1}`;

    if (!date && revenue === 0) return;

    result.push({
      orderId,
      date: date || "2026-01-01",
      year: (date || "2026-01-01").slice(0, 4),
      month: (date || "2026-01-01").slice(0, 7),
      quarter: `${(date || "2026-01-01").slice(0, 4)}-Q${Math.ceil(Number((date || "2026-01-01").slice(5, 7)) / 3)}`,
      region,
      segment,
      category,
      product,
      customer,
      channel,
      quantity: qty,
      revenue,
      cost,
      profit
    });
  });
  return result;
}

/* ---------- Slicers & Filtering ---------- */

function uniqueSorted(records, field) {
  return [...new Set(records.map((r) => r[field]).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );
}

function populateSlicerOptions() {
  const recs = state.rawRecords;
  const years = uniqueSorted(recs, "year");
  const yearPills = $("yearPills");
  yearPills.innerHTML = "";
  ["ALL", ...years].forEach((yr) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn" + (state.filters.year === yr ? " active" : "");
    btn.textContent = yr === "ALL" ? "All" : yr;
    btn.addEventListener("click", () => {
      state.filters.year = yr;
      applyFiltersAndRender();
    });
    yearPills.appendChild(btn);
  });

  const fillSelect = (id, values, allLabel, selectedVal) => {
    const sel = $(id);
    sel.innerHTML = `<option value="ALL">${allLabel}</option>`;
    values.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = v;
      sel.appendChild(opt);
    });
    sel.value = values.includes(selectedVal) ? selectedVal : "ALL";
  };

  fillSelect("regionFilter", uniqueSorted(recs, "region"), "All Regions", state.filters.region);
  fillSelect("categoryFilter", uniqueSorted(recs, "category"), "All Categories", state.filters.category);
  fillSelect("segmentFilter", uniqueSorted(recs, "segment"), "All Segments", state.filters.segment);
  fillSelect("channelFilter", uniqueSorted(recs, "channel"), "All Channels", state.filters.channel);

  const dates = recs.map((r) => r.date).filter(Boolean).sort();
  if (dates.length) {
    $("startDateInput").min = dates[0];
    $("startDateInput").max = dates[dates.length - 1];
    $("endDateInput").min = dates[0];
    $("endDateInput").max = dates[dates.length - 1];
    if (!state.filters.startDate) state.filters.startDate = dates[0];
    if (!state.filters.endDate) state.filters.endDate = dates[dates.length - 1];
    $("startDateInput").value = state.filters.startDate;
    $("endDateInput").value = state.filters.endDate;
  }
}

function applyFiltersAndRender() {
  const f = state.filters;
  state.filteredRecords = state.rawRecords.filter((r) => {
    if (f.year !== "ALL" && r.year !== f.year) return false;
    if (f.startDate && r.date < f.startDate) return false;
    if (f.endDate && r.date > f.endDate) return false;
    if (f.region !== "ALL" && r.region !== f.region) return false;
    if (f.category !== "ALL" && r.category !== f.category) return false;
    if (f.segment !== "ALL" && r.segment !== f.segment) return false;
    if (f.channel !== "ALL" && r.channel !== f.channel) return false;
    if (f.product !== "ALL" && r.product !== f.product) return false;
    return true;
  });

  state.explorer.page = 1;
  syncSlicerControls();
  renderActiveFilterChips();
  renderKPIs();
  renderInsights();
  renderAllCharts();
  renderRankingsView();
  renderExplorerTable();
}

function syncSlicerControls() {
  document.querySelectorAll("#yearPills .pill-btn").forEach((btn) => {
    const val = btn.textContent === "All" ? "ALL" : btn.textContent;
    btn.classList.toggle("active", val === state.filters.year);
  });
  $("regionFilter").value = state.filters.region;
  $("categoryFilter").value = state.filters.category;
  $("segmentFilter").value = state.filters.segment;
  $("channelFilter").value = state.filters.channel;
  $("topNValue").textContent = `Top ${state.filters.topN}`;
}

function renderActiveFilterChips() {
  const bar = $("activeFiltersBar");
  const chips = [];
  const f = state.filters;
  if (f.year !== "ALL") chips.push({ key: "year", label: `Year: ${f.year}` });
  if (f.region !== "ALL") chips.push({ key: "region", label: `Region: ${f.region}` });
  if (f.category !== "ALL") chips.push({ key: "category", label: `Category: ${f.category}` });
  if (f.segment !== "ALL") chips.push({ key: "segment", label: `Segment: ${f.segment}` });
  if (f.channel !== "ALL") chips.push({ key: "channel", label: `Channel: ${f.channel}` });
  if (f.product !== "ALL") chips.push({ key: "product", label: `Product: ${f.product}` });

  if (!chips.length) {
    bar.classList.add("hidden");
    bar.innerHTML = "";
    return;
  }
  bar.classList.remove("hidden");
  bar.innerHTML = chips
    .map(
      (c) =>
        `<span class="filter-chip">${escapeHtml(c.label)} <button type="button" data-clear="${c.key}" aria-label="Remove filter">&times;</button></span>`
    )
    .join("");
  bar.querySelectorAll("button[data-clear]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filters[btn.dataset.clear] = "ALL";
      applyFiltersAndRender();
    });
  });
}

function resetFilters() {
  const dates = state.rawRecords.map((r) => r.date).filter(Boolean).sort();
  state.filters = {
    year: "ALL",
    startDate: dates[0] || "",
    endDate: dates[dates.length - 1] || "",
    region: "ALL",
    category: "ALL",
    segment: "ALL",
    channel: "ALL",
    product: "ALL",
    topN: state.filters.topN
  };
  $("startDateInput").value = state.filters.startDate;
  $("endDateInput").value = state.filters.endDate;
  applyFiltersAndRender();
}

/* ---------- Aggregations & KPIs ---------- */

function groupBySum(records, key) {
  const map = new Map();
  for (const r of records) {
    const k = r[key] || "Other";
    const cur = map.get(k) || { key: k, revenue: 0, profit: 0, cost: 0, quantity: 0, orders: 0 };
    cur.revenue += r.revenue;
    cur.profit += r.profit;
    cur.cost += r.cost;
    cur.quantity += r.quantity;
    cur.orders += 1;
    map.set(k, cur);
  }
  return [...map.values()];
}

function computeYoYDelta() {
  const f = state.filters;
  if (f.year !== "ALL") {
    const prevYear = String(Number(f.year) - 1);
    const prevRecs = state.rawRecords.filter(
      (r) =>
        r.year === prevYear &&
        (f.region === "ALL" || r.region === f.region) &&
        (f.category === "ALL" || r.category === f.category) &&
        (f.segment === "ALL" || r.segment === f.segment) &&
        (f.channel === "ALL" || r.channel === f.channel) &&
        (f.product === "ALL" || r.product === f.product)
    );
    const prevRev = prevRecs.reduce((s, r) => s + r.revenue, 0);
    const curRev = state.filteredRecords.reduce((s, r) => s + r.revenue, 0);
    if (prevRev > 0) {
      return { pct: ((curRev - prevRev) / prevRev) * 100, label: `vs ${prevYear}` };
    }
    return null;
  }
  // Compare latest year in filtered records vs prior year
  const byYear = groupBySum(state.filteredRecords, "year").sort((a, b) => a.key.localeCompare(b.key));
  if (byYear.length >= 2) {
    const prev = byYear[byYear.length - 2];
    const curr = byYear[byYear.length - 1];
    if (prev.revenue > 0) {
      return {
        pct: ((curr.revenue - prev.revenue) / prev.revenue) * 100,
        label: `${curr.key} vs ${prev.key}`
      };
    }
  }
  return null;
}

function renderKPIs() {
  const recs = state.filteredRecords;
  const totalRev = recs.reduce((s, r) => s + r.revenue, 0);
  const totalProfit = recs.reduce((s, r) => s + r.profit, 0);
  const totalUnits = recs.reduce((s, r) => s + r.quantity, 0);
  const orderCount = new Set(recs.map((r) => r.orderId)).size;
  const marginPct = totalRev > 0 ? (totalProfit / totalRev) * 100 : 0;
  const aov = orderCount > 0 ? totalRev / orderCount : 0;

  $("kpiRevenue").textContent = formatCurrency(totalRev);
  $("kpiProfit").textContent = formatCurrency(totalProfit);
  $("kpiOrders").textContent = formatInt(orderCount);
  $("kpiUnitsSub").textContent = `${formatInt(totalUnits)} total units sold`;
  $("kpiAovBadge").textContent = `AOV ${formatCurrency(aov, true)}`;

  const marginEl = $("kpiMarginBadge");
  marginEl.textContent = `${marginPct.toFixed(1)}% margin`;
  marginEl.className = `delta-pill ${marginPct >= 25 ? "positive" : marginPct > 0 ? "neutral" : "negative"}`;

  const delta = computeYoYDelta();
  const deltaEl = $("kpiRevenueDelta");
  if (delta) {
    const sign = delta.pct >= 0 ? "+" : "";
    deltaEl.textContent = `${sign}${delta.pct.toFixed(1)}% ${delta.label}`;
    deltaEl.className = `delta-pill ${delta.pct >= 0 ? "positive" : "negative"}`;
  } else {
    deltaEl.textContent = `${recs.length} rows`;
    deltaEl.className = "delta-pill neutral";
  }

  const topProd = groupBySum(recs, "product").sort((a, b) => b.revenue - a.revenue)[0];
  const topCust = groupBySum(recs, "customer").sort((a, b) => b.revenue - a.revenue)[0];
  $("kpiTopProduct").textContent = topProd ? topProd.key : "--";
  $("kpiTopCustomerSub").textContent = topCust
    ? `Top customer: ${topCust.key} (${formatCurrency(topCust.revenue, true)})`
    : "Top customer: --";
}

function renderInsights() {
  const recs = state.filteredRecords;
  const container = $("insightsList");
  if (!recs.length) {
    container.innerHTML = `<span class="insight-item">No records match the current filters. Try clearing one or more slicers.</span>`;
    return;
  }

  const totalRev = recs.reduce((s, r) => s + r.revenue, 0);
  const byMonth = groupBySum(recs, "month").sort((a, b) => b.revenue - a.revenue);
  const byCat = groupBySum(recs, "category").sort((a, b) => b.revenue - a.revenue);
  const byProd = groupBySum(recs, "product").sort((a, b) => b.revenue - a.revenue);
  const byRegion = groupBySum(recs, "region").sort((a, b) => b.revenue - a.revenue);

  const bestMonth = byMonth[0];
  const topCat = byCat[0];
  const top3Share =
    totalRev > 0
      ? (byProd.slice(0, 3).reduce((s, p) => s + p.revenue, 0) / totalRev) * 100
      : 0;
  const bestMarginCat = [...byCat].sort(
    (a, b) => (b.revenue ? b.profit / b.revenue : 0) - (a.revenue ? a.profit / a.revenue : 0)
  )[0];

  const items = [];
  if (topCat && totalRev > 0) {
    items.push(
      `<span class="insight-item"><strong>Leading Category:</strong> ${escapeHtml(topCat.key)} drives ${((topCat.revenue / totalRev) * 100).toFixed(1)}% of total revenue.</span>`
    );
  }
  if (bestMonth) {
    items.push(
      `<span class="insight-item"><strong>Peak Month:</strong> ${bestMonth.key} reached ${formatCurrency(bestMonth.revenue, true)}.</span>`
    );
  }
  if (byRegion[0] && totalRev > 0) {
    items.push(
      `<span class="insight-item"><strong>Top Region:</strong> ${escapeHtml(byRegion[0].key)} (${formatCurrency(byRegion[0].revenue, true)}).</span>`
    );
  }
  if (bestMarginCat && bestMarginCat.revenue > 0) {
    items.push(
      `<span class="insight-item"><strong>Highest Margin:</strong> ${escapeHtml(bestMarginCat.key)} at ${((bestMarginCat.profit / bestMarginCat.revenue) * 100).toFixed(1)}% profit margin; top 3 products account for ${top3Share.toFixed(0)}% of revenue.</span>`
    );
  }

  container.innerHTML = items.join("");
}

/* ---------- Tooltip Helper ---------- */

function showTooltip(event, title, lines) {
  const tip = $("chartTooltip");
  tip.innerHTML = `<strong>${escapeHtml(title)}</strong>${lines.map((l) => `<div>${escapeHtml(l)}</div>`).join("")}`;
  tip.classList.remove("hidden");
  const pad = 14;
  let left = event.clientX + pad;
  let top = event.clientY + pad;
  if (left + 240 > window.innerWidth) left = event.clientX - 240;
  if (top + 110 > window.innerHeight) top = event.clientY - 100;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function hideTooltip() {
  $("chartTooltip").classList.add("hidden");
}

/* ---------- Pure SVG Charts ---------- */

function renderAllCharts() {
  renderTrendChart();
  renderCategoryDonut();
  renderTopProductsChart();
  renderRegionChart();
  renderChannelSegmentChart();
}

function renderTrendChart() {
  const el = $("trendChart");
  const key = state.granularity === "quarter" ? "quarter" : "month";
  const series = groupBySum(state.filteredRecords, key).sort((a, b) => a.key.localeCompare(b.key));
  if (!series.length) {
    el.innerHTML = `<div class="chart-empty">No trend data for current filter selection.</div>`;
    return;
  }

  const W = 680;
  const H = 290;
  const pad = { top: 22, right: 24, bottom: 44, left: 66 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const maxVal = Math.max(...series.map((d) => Math.max(d.revenue, d.profit)), 1) * 1.12;
  const xAt = (i) =>
    series.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (series.length - 1)) * plotW;
  const yAt = (v) => pad.top + plotH - (v / maxVal) * plotH;

  const revPts = series.map((d, i) => [xAt(i), yAt(d.revenue)]);
  const profPts = series.map((d, i) => [xAt(i), yAt(d.profit)]);

  const linePath = (pts) => pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const areaPath =
    linePath(revPts) +
    ` L${revPts[revPts.length - 1][0].toFixed(1)},${(pad.top + plotH).toFixed(1)} L${revPts[0][0].toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;

  let gridLines = "";
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal / 4) * i;
    const y = yAt(val);
    gridLines += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3,3"/>`;
    gridLines += `<text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${formatCurrency(val, true)}</text>`;
  }

  const labelStep = Math.max(1, Math.ceil(series.length / 8));
  let xLabels = "";
  series.forEach((d, i) => {
    if (i % labelStep === 0 || i === series.length - 1) {
      xLabels += `<text x="${xAt(i)}" y="${H - 16}" text-anchor="middle" font-size="11" fill="#64748b">${escapeHtml(d.key)}</text>`;
    }
  });

  const circles = series
    .map((d, i) => {
      const rx = xAt(i);
      const ry = yAt(d.revenue);
      const py = yAt(d.profit);
      return `
        <circle cx="${rx}" cy="${ry}" r="4.5" fill="#2563eb" stroke="#fff" stroke-width="1.5" class="trend-dot" data-idx="${i}" />
        <circle cx="${rx}" cy="${py}" r="4" fill="#059669" stroke="#fff" stroke-width="1.5" class="trend-dot" data-idx="${i}" />
      `;
    })
    .join("");

  el.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2563eb" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#2563eb" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaPath}" fill="url(#revGrad)" />
      <path d="${linePath(revPts)}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round" />
      <path d="${linePath(profPts)}" fill="none" stroke="#059669" stroke-width="2.2" stroke-dasharray="5,3" />
      ${circles}
      ${xLabels}
      <g transform="translate(${pad.left}, 10)">
        <rect width="10" height="10" rx="2" fill="#2563eb"></rect>
        <text x="15" y="9" font-size="11" fill="#334155" font-weight="600">Revenue</text>
        <rect x="85" width="10" height="10" rx="2" fill="#059669"></rect>
        <text x="100" y="9" font-size="11" fill="#334155" font-weight="600">Profit</text>
      </g>
    </svg>
  `;

  el.querySelectorAll(".trend-dot").forEach((dot) => {
    const d = series[Number(dot.dataset.idx)];
    const margin = d.revenue > 0 ? ((d.profit / d.revenue) * 100).toFixed(1) : "0.0";
    dot.addEventListener("mousemove", (e) =>
      showTooltip(e, d.key, [
        `Revenue: ${formatCurrency(d.revenue)}`,
        `Profit: ${formatCurrency(d.profit)} (${margin}%)`,
        `Orders: ${d.orders}`
      ])
    );
    dot.addEventListener("mouseleave", hideTooltip);
  });
}

function renderCategoryDonut() {
  const el = $("categoryDonutChart");
  const cats = groupBySum(state.filteredRecords, "category").sort((a, b) => b.revenue - a.revenue);
  const total = cats.reduce((s, c) => s + c.revenue, 0);
  if (!cats.length || total <= 0) {
    el.innerHTML = `<div class="chart-empty">No category data available.</div>`;
    return;
  }

  const size = 186;
  const cx = size / 2;
  const cy = size / 2;
  const r = 68;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const segments = cats
    .map((c, i) => {
      const frac = c.revenue / total;
      const len = frac * circ;
      const color = PALETTE[i % PALETTE.length];
      const seg = `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="26"
          stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          transform="rotate(-90 ${cx} ${cy})"
          class="svg-clickable donut-seg" data-cat="${escapeHtml(c.key)}" />
      `;
      offset += len;
      return seg;
    })
    .join("");

  const legend = cats
    .map((c, i) => {
      const pct = ((c.revenue / total) * 100).toFixed(1);
      const selected = state.filters.category === c.key ? " selected" : "";
      return `
        <div class="legend-item${selected}" data-cat="${escapeHtml(c.key)}">
          <span class="legend-left">
            <span class="legend-dot" style="background:${PALETTE[i % PALETTE.length]}"></span>
            <span class="legend-name">${escapeHtml(c.key)}</span>
          </span>
          <span class="legend-val">${pct}%</span>
        </div>
      `;
    })
    .join("");

  el.innerHTML = `
    <div class="donut-layout">
      <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
        ${segments}
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="11" fill="#64748b">Total</text>
        <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">${formatCurrency(total, true)}</text>
      </svg>
      <div class="donut-legend">${legend}</div>
    </div>
  `;

  const toggleCat = (cat) => {
    state.filters.category = state.filters.category === cat ? "ALL" : cat;
    applyFiltersAndRender();
  };

  el.querySelectorAll(".donut-seg").forEach((seg, idx) => {
    const c = cats[idx];
    seg.addEventListener("mousemove", (e) =>
      showTooltip(e, c.key, [
        `Revenue: ${formatCurrency(c.revenue)}`,
        `Share: ${((c.revenue / total) * 100).toFixed(1)}%`,
        `Profit: ${formatCurrency(c.profit)}`
      ])
    );
    seg.addEventListener("mouseleave", hideTooltip);
    seg.addEventListener("click", () => toggleCat(c.key));
  });

  el.querySelectorAll(".legend-item").forEach((item) => {
    item.addEventListener("click", () => toggleCat(item.dataset.cat));
  });
}

function renderHorizontalBars(containerId, rows, { color, onClickKey, activeValue }) {
  const el = $(containerId);
  if (!rows.length) {
    el.innerHTML = `<div class="chart-empty">No data available for this chart.</div>`;
    return;
  }

  const W = 540;
  const barH = 30;
  const gap = 12;
  const pad = { top: 8, right: 86, bottom: 12, left: 162 };
  const H = pad.top + pad.bottom + rows.length * (barH + gap);
  const plotW = W - pad.left - pad.right;
  const maxRev = Math.max(...rows.map((r) => r.revenue), 1);

  const bars = rows
    .map((r, i) => {
      const y = pad.top + i * (barH + gap);
      const revW = Math.max(4, (r.revenue / maxRev) * plotW);
      const profW = Math.max(0, (r.profit / maxRev) * plotW);
      const label = r.key.length > 22 ? r.key.slice(0, 20) + "…" : r.key;
      const isSelected = activeValue && activeValue === r.key;
      const barFill = isSelected ? "#1d4ed8" : color;

      return `
        <g class="svg-clickable hbar-row" data-idx="${i}">
          <text x="${pad.left - 10}" y="${y + barH / 2 + 4}" text-anchor="end" font-size="12" font-weight="${isSelected ? "700" : "500"}" fill="#334155">${escapeHtml(label)}</text>
          <rect x="${pad.left}" y="${y}" width="${plotW}" height="${barH}" rx="6" fill="#f1f5f9" />
          <rect x="${pad.left}" y="${y}" width="${revW}" height="${barH}" rx="6" fill="${barFill}" fill-opacity="0.88" />
          <rect x="${pad.left}" y="${y + barH - 7}" width="${profW}" height="7" rx="3" fill="#059669" />
          <text x="${pad.left + revW + 8}" y="${y + barH / 2 + 4}" font-size="11.5" font-weight="700" fill="#0f172a">${formatCurrency(r.revenue, true)}</text>
        </g>
      `;
    })
    .join("");

  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="xMidYMin meet">${bars}</svg>`;

  el.querySelectorAll(".hbar-row").forEach((g) => {
    const r = rows[Number(g.dataset.idx)];
    const margin = r.revenue > 0 ? ((r.profit / r.revenue) * 100).toFixed(1) : "0.0";
    g.addEventListener("mousemove", (e) =>
      showTooltip(e, r.key, [
        `Revenue: ${formatCurrency(r.revenue)}`,
        `Profit: ${formatCurrency(r.profit)} (${margin}%)`,
        `Units: ${formatInt(r.quantity)} | Orders: ${r.orders}`
      ])
    );
    g.addEventListener("mouseleave", hideTooltip);
    if (onClickKey) {
      g.addEventListener("click", () => {
        state.filters[onClickKey] = state.filters[onClickKey] === r.key ? "ALL" : r.key;
        applyFiltersAndRender();
      });
    }
  });
}

function renderTopProductsChart() {
  const prods = groupBySum(state.filteredRecords, "product")
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, state.filters.topN);
  renderHorizontalBars("topProductsChart", prods, {
    color: "#2563eb",
    onClickKey: "product",
    activeValue: state.filters.product
  });
}

function renderRegionChart() {
  const regs = groupBySum(state.filteredRecords, "region").sort((a, b) => b.revenue - a.revenue);
  renderHorizontalBars("regionChart", regs, {
    color: "#4f46e5",
    onClickKey: "region",
    activeValue: state.filters.region
  });
}

function renderChannelSegmentChart() {
  const el = $("channelSegmentChart");
  const channels = groupBySum(state.filteredRecords, "channel").sort((a, b) => b.revenue - a.revenue);
  const segments = groupBySum(state.filteredRecords, "segment").sort((a, b) => b.revenue - a.revenue);
  const combined = [
    ...channels.map((c) => ({ ...c, group: "Channel" })),
    ...segments.map((s) => ({ ...s, group: "Segment" }))
  ];
  if (!combined.length) {
    el.innerHTML = `<div class="chart-empty">No channel or segment data available.</div>`;
    return;
  }

  const maxRev = Math.max(...combined.map((r) => r.revenue), 1);
  const W = 520;
  const rowH = 26;
  const gap = 10;
  const pad = { top: 10, right: 80, bottom: 10, left: 150 };
  const H = pad.top + pad.bottom + combined.length * (rowH + gap);
  const plotW = W - pad.left - pad.right;

  const bars = combined
    .map((r, i) => {
      const y = pad.top + i * (rowH + gap);
      const w = Math.max(4, (r.revenue / maxRev) * plotW);
      const color = r.group === "Channel" ? "#0891b2" : "#7c3aed";
      return `
        <g class="svg-clickable cs-row" data-idx="${i}">
          <text x="${pad.left - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" font-size="11.5" fill="#334155">${escapeHtml(r.group)}: ${escapeHtml(r.key)}</text>
          <rect x="${pad.left}" y="${y}" width="${plotW}" height="${rowH}" rx="5" fill="#f1f5f9" />
          <rect x="${pad.left}" y="${y}" width="${w}" height="${rowH}" rx="5" fill="${color}" />
          <text x="${pad.left + w + 8}" y="${y + rowH / 2 + 4}" font-size="11" font-weight="700" fill="#0f172a">${formatCurrency(r.revenue, true)}</text>
        </g>
      `;
    })
    .join("");

  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="xMidYMin meet">${bars}</svg>`;
  el.querySelectorAll(".cs-row").forEach((g) => {
    const r = combined[Number(g.dataset.idx)];
    g.addEventListener("mousemove", (e) =>
      showTooltip(e, `${r.group}: ${r.key}`, [
        `Revenue: ${formatCurrency(r.revenue)}`,
        `Profit: ${formatCurrency(r.profit)}`,
        `Orders: ${r.orders}`
      ])
    );
    g.addEventListener("mouseleave", hideTooltip);
    g.addEventListener("click", () => {
      const filterKey = r.group === "Channel" ? "channel" : "segment";
      state.filters[filterKey] = state.filters[filterKey] === r.key ? "ALL" : r.key;
      applyFiltersAndRender();
    });
  });
}

/* ---------- Rankings & Explorer Tables ---------- */

function renderRankingsView() {
  const totalRev = state.filteredRecords.reduce((s, r) => s + r.revenue, 0);
  const custs = groupBySum(state.filteredRecords, "customer")
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, state.filters.topN);

  const custWrap = $("topCustomersTable");
  if (!custs.length) {
    custWrap.innerHTML = `<div class="chart-empty">No customer records available.</div>`;
  } else {
    const maxCustRev = custs[0].revenue || 1;
    custWrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr><th>Rank</th><th>Customer</th><th class="num">Orders</th><th class="num">Revenue</th><th>Share</th></tr>
        </thead>
        <tbody>
          ${custs
            .map((c, idx) => {
              const share = totalRev > 0 ? (c.revenue / totalRev) * 100 : 0;
              const barPct = (c.revenue / maxCustRev) * 100;
              return `
                <tr>
                  <td><span class="rank-badge ${idx < 3 ? "top3" : ""}">${idx + 1}</span></td>
                  <td>${escapeHtml(c.key)}</td>
                  <td class="num">${c.orders}</td>
                  <td class="num"><strong>${formatCurrency(c.revenue)}</strong></td>
                  <td>
                    <span class="progress-bar-bg"><span class="progress-bar-fill" style="width:${barPct.toFixed(0)}%"></span></span>
                    <span style="margin-left:6px;font-size:0.75rem;color:#64748b">${share.toFixed(1)}%</span>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }

  const prods = groupBySum(state.filteredRecords, "product").sort((a, b) => b.revenue - a.revenue);
  const matrixWrap = $("productMatrixTable");
  if (!prods.length) {
    matrixWrap.innerHTML = `<div class="chart-empty">No product data available.</div>`;
    return;
  }
  matrixWrap.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>Rank</th><th>Product</th><th class="num">Units</th><th class="num">Orders</th>
          <th class="num">Revenue</th><th class="num">Cost</th><th class="num">Profit</th><th class="num">Margin %</th>
        </tr>
      </thead>
      <tbody>
        ${prods
          .map((p, idx) => {
            const margin = p.revenue > 0 ? (p.profit / p.revenue) * 100 : 0;
            return `
              <tr>
                <td><span class="rank-badge ${idx < 3 ? "top3" : ""}">${idx + 1}</span></td>
                <td><strong>${escapeHtml(p.key)}</strong></td>
                <td class="num">${formatInt(p.quantity)}</td>
                <td class="num">${formatInt(p.orders)}</td>
                <td class="num">${formatCurrency(p.revenue)}</td>
                <td class="num">${formatCurrency(p.cost)}</td>
                <td class="num">${formatCurrency(p.profit)}</td>
                <td class="num"><span class="delta-pill ${margin >= 30 ? "positive" : "neutral"}">${margin.toFixed(1)}%</span></td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}

function renderExplorerTable() {
  const q = state.explorer.search.trim().toLowerCase();
  let rows = state.filteredRecords;
  if (q) {
    rows = rows.filter((r) =>
      [r.orderId, r.date, r.region, r.category, r.product, r.customer, r.segment, r.channel]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }

  const { sortKey, sortDir, page, pageSize } = state.explorer;
  rows = [...rows].sort((a, b) => {
    const va = a[sortKey];
    const vb = b[sortKey];
    const cmp = typeof va === "number" && typeof vb === "number" ? va - vb : String(va).localeCompare(String(vb));
    return sortDir === "asc" ? cmp : -cmp;
  });

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  state.explorer.page = safePage;
  const pageRows = rows.slice((safePage - 1) * pageSize, safePage * pageSize);

  $("explorerCount").textContent = `Showing ${rows.length} matching records`;
  $("pageInfo").textContent = `Page ${safePage} of ${totalPages}`;
  $("prevPageBtn").disabled = safePage <= 1;
  $("nextPageBtn").disabled = safePage >= totalPages;

  const cols = [
    { key: "orderId", label: "Order ID" },
    { key: "date", label: "Date" },
    { key: "region", label: "Region" },
    { key: "category", label: "Category" },
    { key: "product", label: "Product" },
    { key: "customer", label: "Customer" },
    { key: "channel", label: "Channel" },
    { key: "quantity", label: "Qty", num: true },
    { key: "revenue", label: "Revenue", num: true },
    { key: "profit", label: "Profit", num: true }
  ];

  const wrap = $("dataTableWrap");
  if (!pageRows.length) {
    wrap.innerHTML = `<div class="chart-empty">No matching transactions found.</div>`;
    return;
  }

  wrap.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          ${cols
            .map((c) => {
              const arrow = sortKey === c.key ? (sortDir === "asc" ? " ▲" : " ▼") : "";
              return `<th class="${c.num ? "num" : ""}" data-sort="${c.key}">${c.label}${arrow}</th>`;
            })
            .join("")}
        </tr>
      </thead>
      <tbody>
        ${pageRows
          .map(
            (r) => `
          <tr>
            <td>${escapeHtml(r.orderId)}</td>
            <td>${escapeHtml(r.date)}</td>
            <td>${escapeHtml(r.region)}</td>
            <td>${escapeHtml(r.category)}</td>
            <td>${escapeHtml(r.product)}</td>
            <td>${escapeHtml(r.customer)}</td>
            <td>${escapeHtml(r.channel)}</td>
            <td class="num">${formatInt(r.quantity)}</td>
            <td class="num"><strong>${formatCurrency(r.revenue)}</strong></td>
            <td class="num">${formatCurrency(r.profit)}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll("th[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const k = th.dataset.sort;
      if (state.explorer.sortKey === k) {
        state.explorer.sortDir = state.explorer.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.explorer.sortKey = k;
        state.explorer.sortDir = "desc";
      }
      renderExplorerTable();
    });
  });
}

/* ---------- Import Modal (CSV, Excel, SQLite/SQL/JSON) ---------- */

function setImportStatus(msg, isError = false) {
  const el = $("importStatus");
  el.textContent = msg;
  el.className = `import-status${isError ? " error" : ""}`;
  el.classList.remove("hidden");
}

function renderMappingUI(headers) {
  const autoMap = autoDetectMapping(headers);
  const grid = $("mappingGrid");
  grid.innerHTML = SCHEMA_FIELDS.map((f) => {
    const opts = [`<option value="">-- Not Mapped --</option>`]
      .concat(
        headers.map(
          (h) => `<option value="${escapeHtml(h)}" ${autoMap[f.key] === h ? "selected" : ""}>${escapeHtml(h)}</option>`
        )
      )
      .join("");
    return `
      <div class="mapping-item">
        <label for="map-${f.key}">${escapeHtml(f.label)}</label>
        <select id="map-${f.key}" data-field="${f.key}">${opts}</select>
      </div>
    `;
  }).join("");
}

function populateImportPreview(sources, labelText) {
  state.importDraft.sources = sources;
  const names = Object.keys(sources);
  if (!names.length) {
    setImportStatus("No rows or tables were found in the selected file.", true);
    $("confirmImportBtn").disabled = true;
    return;
  }

  state.importDraft.activeSource = names[0];
  const sel = $("sourceSelect");
  sel.innerHTML = names.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)} (${sources[n].length} rows)</option>`).join("");
  $("sourceSelectLabel").textContent = labelText;
  $("sheetOrTableRow").classList.toggle("hidden", names.length <= 1 && labelText === "Source:");

  const firstRows = sources[names[0]] || [];
  if (!firstRows.length) {
    setImportStatus("The selected sheet/table has no data rows.", true);
    $("confirmImportBtn").disabled = true;
    return;
  }

  $("importStepConfig").classList.remove("hidden");
  renderMappingUI(Object.keys(firstRows[0]));
  setImportStatus(`Ready to import ${firstRows.length} rows from "${names[0]}".`);
  $("confirmImportBtn").disabled = false;
}

async function handleSelectedFile(file) {
  if (!file) return;
  const ext = file.name.split(".").pop().toLowerCase();
  state.importDraft.fileName = file.name;
  $("importStatus").classList.add("hidden");
  $("confirmImportBtn").disabled = true;

  try {
    if (["csv", "tsv", "txt"].includes(ext)) {
      const text = await file.text();
      const rows = parseDelimitedText(text);
      populateImportPreview({ [file.name]: rows }, "Source:");
    } else if (ext === "json") {
      const parsed = JSON.parse(await file.text());
      const rows = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.data)
        ? parsed.data
        : Array.isArray(parsed.rows)
        ? parsed.rows
        : [];
      populateImportPreview({ [file.name]: rows }, "Source:");
    } else if (ext === "sql") {
      const tables = parseSqlInserts(await file.text());
      populateImportPreview(tables, "SQL Table:");
    } else if (["xlsx", "xls"].includes(ext)) {
      if (typeof XLSX === "undefined") {
        setImportStatus("Excel parser (SheetJS) requires an internet connection on first load. Please export your sheet as CSV or open while online.", true);
        return;
      }
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: "array" });
      const sources = {};
      wb.SheetNames.forEach((name) => {
        sources[name] = XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: "" });
      });
      populateImportPreview(sources, "Excel Sheet:");
    } else if (["db", "sqlite", "sqlite3"].includes(ext)) {
      if (typeof initSqlJs === "undefined") {
        setImportStatus("SQLite browser engine (sql.js) requires an internet connection. Alternatively export your query as .csv, .sql, or .json.", true);
        return;
      }
      const SQL = await initSqlJs({
        locateFile: (f) => `https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/${f}`
      });
      const db = new SQL.Database(new Uint8Array(await file.arrayBuffer()));
      const tblRes = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';");
      const sources = {};
      if (tblRes.length) {
        tblRes[0].values.forEach(([tbl]) => {
          const res = db.exec(`SELECT * FROM "${tbl.replace(/"/g, '""')}"`);
          if (res.length) {
            const cols = res[0].columns;
            sources[tbl] = res[0].values.map((vals) => {
              const obj = {};
              cols.forEach((c, i) => (obj[c] = vals[i]));
              return obj;
            });
          } else {
            sources[tbl] = [];
          }
        });
      }
      populateImportPreview(sources, "SQLite Table:");
    } else {
      setImportStatus(`Unsupported file extension ".${ext}". Use CSV, Excel (.xlsx/.xls), SQLite (.db/.sqlite), SQL, or JSON.`, true);
    }
  } catch (err) {
    setImportStatus(`Failed to parse file: ${err.message}`, true);
  }
}

function confirmImport() {
  const srcName = state.importDraft.activeSource;
  const rawRows = state.importDraft.sources[srcName] || [];
  const mapping = {};
  document.querySelectorAll("#mappingGrid select[data-field]").forEach((sel) => {
    mapping[sel.dataset.field] = sel.value;
  });

  if (!mapping.revenue) {
    setImportStatus("Please map a Revenue / Sales column before importing.", true);
    return;
  }

  const normalized = normalizeRows(rawRows, mapping);
  if (!normalized.length) {
    setImportStatus("No valid sales records could be extracted with the selected mapping.", true);
    return;
  }

  loadDataset(normalized, `${state.importDraft.fileName} (${srcName})`);
  closeImportModal();
}

function openImportModal() {
  $("importModal").classList.remove("hidden");
}

function closeImportModal() {
  $("importModal").classList.add("hidden");
}

/* ---------- Dataset Loading & CSV Export ---------- */

function loadDataset(records, name) {
  state.datasetName = name;
  state.rawRecords = records;
  const orderCount = new Set(records.map((r) => r.orderId)).size;
  $("datasetBadge").textContent = `Loaded: ${name} (${formatInt(orderCount)} orders / ${formatInt(records.length)} rows)`;
  state.filters.startDate = "";
  state.filters.endDate = "";
  populateSlicerOptions();
  resetFilters();
}

function loadBuiltInSample() {
  const parsed = parseDelimitedText(SAMPLE_CSV);
  const mapping = autoDetectMapping(Object.keys(parsed[0]));
  const normalized = normalizeRows(parsed, mapping);
  loadDataset(normalized, "Built-in Sample Dataset");
}

function exportFilteredCsv() {
  const rows = state.filteredRecords;
  if (!rows.length) return;
  const headers = ["Order_ID", "Order_Date", "Region", "Segment", "Category", "Product_Name", "Customer_Name", "Sales_Channel", "Quantity", "Revenue", "Cost", "Profit"];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [headers.join(",")].concat(
    rows.map((r) =>
      [r.orderId, r.date, r.region, r.segment, r.category, r.product, r.customer, r.channel, r.quantity, r.revenue.toFixed(2), r.cost.toFixed(2), r.profit.toFixed(2)]
        .map(esc)
        .join(",")
    )
  );
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "filtered_sales_revenue.csv";
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------- Event Wiring ---------- */

function initEventListeners() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeView = btn.dataset.view;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".view-section").forEach((s) => s.classList.toggle("active", s.id === `view-${state.activeView}`));
    });
  });

  document.querySelectorAll(".seg-btn[data-granularity]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.granularity = btn.dataset.granularity;
      document.querySelectorAll(".seg-btn[data-granularity]").forEach((b) => b.classList.toggle("active", b === btn));
      renderTrendChart();
    });
  });

  ["regionFilter", "categoryFilter", "segmentFilter", "channelFilter"].forEach((id) => {
    const key = id.replace("Filter", "");
    $(id).addEventListener("change", (e) => {
      state.filters[key] = e.target.value;
      applyFiltersAndRender();
    });
  });

  $("startDateInput").addEventListener("change", (e) => {
    state.filters.startDate = e.target.value;
    applyFiltersAndRender();
  });

  $("endDateInput").addEventListener("change", (e) => {
    state.filters.endDate = e.target.value;
    applyFiltersAndRender();
  });

  $("topNRange").addEventListener("input", (e) => {
    state.filters.topN = Number(e.target.value);
    $("topNValue").textContent = `Top ${state.filters.topN}`;
    renderTopProductsChart();
    renderRankingsView();
  });

  $("clearFiltersBtn").addEventListener("click", resetFilters);
  $("resetSampleBtn").addEventListener("click", loadBuiltInSample);
  $("exportCsvBtn").addEventListener("click", exportFilteredCsv);

  $("tableSearchInput").addEventListener("input", (e) => {
    state.explorer.search = e.target.value;
    state.explorer.page = 1;
    renderExplorerTable();
  });

  $("prevPageBtn").addEventListener("click", () => {
    if (state.explorer.page > 1) {
      state.explorer.page--;
      renderExplorerTable();
    }
  });

  $("nextPageBtn").addEventListener("click", () => {
    state.explorer.page++;
    renderExplorerTable();
  });

  // Import modal interactions
  $("openImportBtn").addEventListener("click", openImportModal);
  $("closeImportModal").addEventListener("click", closeImportModal);
  $("cancelImportBtn").addEventListener("click", closeImportModal);
  $("browseFileBtn").addEventListener("click", () => {
    $("fileInput").value = "";
    $("fileInput").click();
  });
  $("fileInput").addEventListener("change", (e) => handleSelectedFile(e.target.files[0]));
  $("confirmImportBtn").addEventListener("click", confirmImport);

  $("sourceSelect").addEventListener("change", (e) => {
    const name = e.target.value;
    state.importDraft.activeSource = name;
    const rows = state.importDraft.sources[name] || [];
    if (rows.length) {
      renderMappingUI(Object.keys(rows[0]));
      setImportStatus(`Ready to import ${rows.length} rows from "${name}".`);
      $("confirmImportBtn").disabled = false;
    } else {
      setImportStatus(`"${name}" contains 0 rows.`, true);
      $("confirmImportBtn").disabled = true;
    }
  });

  const dz = $("dropZone");
  dz.addEventListener("dragover", (e) => {
    e.preventDefault();
    dz.classList.add("dragover");
  });
  dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
  dz.addEventListener("drop", (e) => {
    e.preventDefault();
    dz.classList.remove("dragover");
    if (e.dataTransfer.files.length) handleSelectedFile(e.dataTransfer.files[0]);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
  loadBuiltInSample();
});
