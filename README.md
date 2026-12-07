# Sales & Revenue Analysis Dashboard

An interactive **Sales & Revenue Analysis Dashboard** for exploring sales performance, tracking key business KPIs, and generating actionable insights across regions, categories, products, customers, and channels.

## Key Features
- **Multi-Format Data Import:** Upload and analyze data from **CSV / TSV** (`.csv`, `.tsv`), **Excel** (`.xlsx`, `.xls` with multi-sheet support), and **Databases** (`.sqlite`, `.db`, `.sqlite3` with table picker, `.sql` dumps, and `.json`).
- **Smart Column Auto-Mapping:** Automatically detects Date, Revenue, Profit, Cost, Quantity, Product, Category, Region, Segment, Customer, and Sales Channel columns—with manual override support.
- **Executive KPI Tracking:** Total Revenue (with YoY comparison), Total Profit & Profit Margin %, Total Orders, Units Sold, Average Order Value (AOV), and #1 Top Product & Customer.
- **Interactive Charts & Cross-Filtering:**
  - Monthly / Quarterly **Revenue & Profit Trend**
  - **Revenue by Category** Donut Chart
  - **Top-Performing Products** & **Regional Performance** Charts
  - **Channel & Segment Mix** and **Top Customers Leaderboard**
  - Click any chart slice or bar to cross-filter the entire dashboard.
- **Slicers & Data Explorer:** Filter by Fiscal Year, Date Range, Region, Category, Customer Segment, Sales Channel, and Top-N Rank, plus search, sort, and export filtered results to CSV.
- **Automated Business Insights:** Dynamically highlights the leading category, peak sales month, top region, highest-margin category, and top-3 product revenue concentration.

## Project Structure
- `index.html` — Main dashboard interface and import modal
- `styles.css` — Responsive BI layout and styling
- `app.js` — Parsing engine, KPI/YoY calculations, interactive SVG charts, slicers, and insights
- `sample_sales_data.csv` — Sample 60-order multi-year sales dataset (2024–2026)
- `POWER_BI_GUIDE.md` — Step-by-step Power BI Desktop setup & DAX measures guide

## How to Run
1. Clone or download this repository.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox) — the built-in sample dataset loads automatically.
3. Click **Import Data** to upload your own CSV, Excel, or SQLite/SQL/JSON file.

## Expected Learning Outcomes
- Data visualization and executive dashboard design
- KPI tracking (Revenue, Profit Margin %, AOV, YoY Growth, `RANKX` leaderboards)
- Interactive slicing, cross-filtering, and business insight generation
