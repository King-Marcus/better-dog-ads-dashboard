const D = window.BDS_DASHBOARD_DATA;

const icons = {
  overview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
  actions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  funnel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m3 3 7 8v6l4 2v-8l7-8Z"/></svg>',
  products: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>',
  placement: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/></svg>',
  bidopt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 17h4l4-10 4 10h6"/><path d="M17 7h4v4"/><path d="m14 10 7-7"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m12 12 9-9M16 8l3 3M19 5l2 2"/></svg>',
  log: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11 4.93"/><path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L13 19.07"/></svg>'
};

let actionFilter = "ALL";
let campaignFilter = "ALL";
let searchTab = "top";
let targetTab = "top";
let sbTab = "top";
let h10Product = null;
let overviewPeriod = "today";
let sectionPeriods = { campaigns: "last7", products: "last7", placement: "last7", search: "last7", targets: "last7", sb: "last7" };
let bidOptWindow = "24h";
let changeLogDateFilter = "ALL";
let daypartingDayFilter = "ALL";

function $(id) {
  return document.getElementById(id);
}

function money(v) {
  if (v === null || v === undefined) return "--";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v);
}

function num(v) {
  if (v === null || v === undefined) return "--";
  return new Intl.NumberFormat("en-US").format(v);
}

function pct(v) {
  if (v === null || v === undefined) return "--";
  return `${Number(v).toFixed(1)}%`;
}

function deltaPct(current, previous) {
  if (previous === null || previous === undefined || previous === 0) return null;
  return (Number(current || 0) - Number(previous)) / Number(previous) * 100;
}

function signedPct(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "--";
  const sign = value >= 0 ? "+" : "";
  return `${sign}${Number(value).toFixed(1)}%`;
}

function roas(v) {
  if (v === null || v === undefined) return "--";
  return `${Number(v).toFixed(2)}x`;
}

function toneAcos(v) {
  if (v === null || v === undefined) return "neutral";
  if (v <= 25) return "good";
  if (v <= 45) return "watch";
  return "alert";
}

function toneRoas(v) {
  if (v === null || v === undefined) return "neutral";
  if (v >= 3) return "good";
  if (v >= 2) return "watch";
  return "alert";
}

function badge(text, tone = "neutral") {
  return `<span class="badge ${tone}">${text}</span>`;
}

function dash(value) {
  return value === null || value === undefined || value === "" ? "--" : value;
}

function bidMoney(value) {
  if (value === null || value === undefined || value === "") return "--";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value));
}

function actionTone(action) {
  if (["decrease", "pause", "negate"].includes(action)) return "alert";
  if (["increase", "harvest"].includes(action)) return "watch";
  return "neutral";
}

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

function parseIsoDate(value) {
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function addMonths(date, months) {
  const next = new Date(date);
  const originalDay = next.getDate();
  next.setMonth(next.getMonth() + months, 1);
  const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
  next.setDate(Math.min(originalDay, lastDay));
  return next;
}

function dateLabel(value) {
  return parseIsoDate(value).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function dateRange(start, end) {
  const output = [];
  let cursor = parseIsoDate(start);
  const stop = parseIsoDate(end);
  while (cursor <= stop) {
    output.push(isoDate(cursor));
    cursor = addDays(cursor, 1);
  }
  return output;
}

function weekStartFriday(date) {
  const day = date.getDay();
  const diff = (day - 5 + 7) % 7;
  return addDays(date, -diff);
}

function latestOverviewDate() {
  const rows = D.overviewDaily || [];
  return rows.map(r => r.date).sort().pop() || D.meta.snapshotDate;
}

function overviewAnchorDate() {
  const snapshot = D.meta.snapshotDate || latestOverviewDate();
  const hasSnapshotRow = (D.overviewDaily || []).some(row => row.date === snapshot);
  return hasSnapshotRow ? snapshot : latestOverviewDate();
}

function overviewRange() {
  const anchorIso = overviewAnchorDate();
  const snapshot = parseIsoDate(anchorIso);
  if (overviewPeriod === "today") {
    return { start: anchorIso, end: anchorIso, label: `Yesterday · ${dateLabel(anchorIso)}` };
  }
  if (overviewPeriod === "week") {
    const start = isoDate(weekStartFriday(snapshot));
    const end = anchorIso;
    return { start, end, label: `This Week · ${dateLabel(start)} to ${dateLabel(end)}` };
  }
  const monthStart = new Date(snapshot.getFullYear(), snapshot.getMonth(), 1);
  const start = isoDate(monthStart);
  const end = anchorIso;
  return { start, end, label: `This Month · ${dateLabel(start)} to ${dateLabel(end)}` };
}

function previousOverviewRange(range) {
  const start = parseIsoDate(range.start);
  const end = parseIsoDate(range.end);
  if (overviewPeriod === "week") {
    return { start: isoDate(addDays(start, -7)), end: isoDate(addDays(end, -7)) };
  }
  if (overviewPeriod === "month") {
    return { start: isoDate(addMonths(start, -1)), end: isoDate(addMonths(end, -1)) };
  }
  return { start: isoDate(addDays(start, -1)), end: isoDate(addDays(end, -1)) };
}

function yesterdayIso() {
  return isoDate(addDays(parseIsoDate(D.meta.snapshotDate || latestOverviewDate()), -1));
}

function periodRange(period) {
  const end = yesterdayIso();
  const start = isoDate(addDays(parseIsoDate(end), -6));
  return { start, end, label: `Last 7 Days · ${dateLabel(start)} to ${dateLabel(end)}` };
}

function rowsForPeriod(rows, period, labelId) {
  const range = periodRange(period);
  if (labelId && $(labelId)) $(labelId).textContent = range.label;
  return (rows || []).filter(row => row.date >= range.start && row.date <= range.end);
}

function emptyBucket(labelKey, labelValue) {
  return { [labelKey]: labelValue, spend: 0, sales: 0, orders: 0, clicks: 0, impressions: 0, acos: null, roas: null };
}

function finalizeMetric(row) {
  row.spend = Number(row.spend.toFixed(2));
  row.sales = Number(row.sales.toFixed(2));
  row.orders = Math.round(row.orders);
  row.clicks = Math.round(row.clicks);
  row.impressions = Math.round(row.impressions);
  row.acos = row.sales ? row.spend / row.sales * 100 : null;
  row.roas = row.spend ? row.sales / row.spend : null;
  return row;
}

function addMetric(target, source) {
  target.spend += Number(source.spend || 0);
  target.sales += Number(source.sales || 0);
  target.orders += Number(source.orders || 0);
  target.clicks += Number(source.clicks || 0);
  target.impressions += Number(source.impressions || 0);
}

function aggregateMetricRows(rows, keyFn, baseFn) {
  const grouped = new Map();
  rows.forEach(row => {
    const key = keyFn(row);
    if (!grouped.has(key)) grouped.set(key, { ...baseFn(row), spend: 0, sales: 0, orders: 0, clicks: 0, impressions: 0 });
    addMetric(grouped.get(key), row);
  });
  return Array.from(grouped.values()).map(finalizeMetric).sort((a, b) => b.spend - a.spend);
}

function classifyPerformanceRows(rows) {
  return {
    top: rows.filter(r => (r.orders || 0) > 0).sort((a, b) => b.sales - a.sales),
    wasted: rows.filter(r => (r.spend || 0) > 0 && !(r.orders || 0)).sort((a, b) => b.spend - a.spend),
    harvest: rows.filter(r => (r.orders || 0) >= 3).sort((a, b) => b.orders - a.orders || b.sales - a.sales),
  };
}

function campaignsForCurrentPeriod() {
  return aggregateMetricRows(
    rowsForPeriod(D.sectionRows?.campaigns || [], sectionPeriods.campaigns, "campaignPeriodLabel"),
    row => row.id || row.name,
    row => ({ id: row.id, name: row.name, type: row.type, status: row.status, stage: row.stage })
  );
}

function productsForCurrentPeriod() {
  const byAsin = aggregateMetricRows(
    rowsForPeriod(D.sectionRows?.products || [], sectionPeriods.products, "productPeriodLabel"),
    row => row.asin,
    row => ({ asin: row.asin, sku: row.sku, name: row.name, role: row.role })
  );
  const existing = new Map(byAsin.map(row => [row.asin, row]));
  (D.products || []).forEach(product => {
    if (!existing.has(product.asin)) existing.set(product.asin, { ...product, spend: 0, sales: 0, orders: 0, clicks: 0, impressions: 0, acos: null, roas: null });
  });
  return Array.from(existing.values()).sort((a, b) => b.spend - a.spend);
}

function placementForCurrentPeriod() {
  return aggregateMetricRows(
    rowsForPeriod(D.sectionRows?.placement || [], sectionPeriods.placement, "placementPeriodLabel"),
    row => row.placement,
    row => ({ placement: row.placement })
  );
}

function searchForCurrentPeriod() {
  const rows = aggregateMetricRows(
    rowsForPeriod(D.sectionRows?.searchTerms || [], sectionPeriods.search, "searchPeriodLabel"),
    row => `${row.term}|${row.campaign}|${row.match}`,
    row => ({ term: row.term, campaign: row.campaign, match: row.match, target: row.target })
  );
  rows.forEach(row => {
    row.action = row.orders >= 3 ? "Harvest candidate" : row.spend > 0 && row.orders === 0 ? "Negative candidate" : "Monitor";
  });
  return classifyPerformanceRows(rows);
}

function targetsForCurrentPeriod() {
  const rows = aggregateMetricRows(
    rowsForPeriod(D.sectionRows?.targets || [], sectionPeriods.targets, "targetPeriodLabel"),
    row => `${row.entityId}|${row.campaign}`,
    row => ({ target: row.target, campaign: row.campaign, match: row.match, entityId: row.entityId })
  );
  return classifyPerformanceRows(rows);
}

function sbForCurrentPeriod() {
  const rows = aggregateMetricRows(
    rowsForPeriod(D.sectionRows?.sponsoredBrands || [], sectionPeriods.sb, "sbPeriodLabel"),
    row => row.id || row.name,
    row => ({ id: row.id, name: row.name, ntbSales: 0, ntbPurchases: 0, videoCompletes: 0 })
  );
  const rawRows = rowsForPeriod(D.sectionRows?.sponsoredBrands || [], sectionPeriods.sb);
  rows.forEach(row => {
    const related = rawRows.filter(raw => (raw.id || raw.name) === (row.id || row.name));
    row.ntbSales = related.reduce((sum, raw) => sum + Number(raw.ntbSales || 0), 0);
    row.ntbPurchases = related.reduce((sum, raw) => sum + Number(raw.ntbPurchases || 0), 0);
    row.videoCompletes = related.reduce((sum, raw) => sum + Number(raw.videoCompletes || 0), 0);
    row.ntbPct = row.sales ? row.ntbSales / row.sales * 100 : 0;
  });
  return classifyPerformanceRows(rows);
}

function currentOverviewSummary() {
  const range = overviewRange();
  const rows = (D.overviewDaily || []).filter(row => row.date >= range.start && row.date <= range.end);
  const summary = finalizeMetric(rows.reduce((acc, row) => {
    addMetric(acc, row);
    return acc;
  }, { spend: 0, sales: 0, orders: 0, clicks: 0, impressions: 0 }));
  summary.ctr = summary.impressions ? summary.clicks / summary.impressions * 100 : 0;
  summary.cvr = summary.clicks ? summary.orders / summary.clicks * 100 : 0;

  const byType = new Map(["SP", "SB", "SD"].map(type => [type, emptyBucket("type", type)]));
  const funnel = new Map(["BoFU", "MoFU", "ToFU", "Other"].map(stage => [stage, emptyBucket("stage", stage)]));
  rows.forEach(row => {
    (row.byType || []).forEach(item => addMetric(byType.get(item.type) || byType.set(item.type, emptyBucket("type", item.type)).get(item.type), item));
    (row.funnel || []).forEach(item => addMetric(funnel.get(item.stage) || funnel.set(item.stage, emptyBucket("stage", item.stage)).get(item.stage), item));
  });
  summary.byType = Array.from(byType.values()).map(finalizeMetric);
  summary.funnel = Array.from(funnel.values()).map(finalizeMetric);

  const dayMap = new Map(rows.map(row => [row.date, row]));
  const dates = dateRange(range.start, range.end);
  summary.trend = {
    labels: dates.map(date => date.slice(5)),
    spend: dates.map(date => Number((dayMap.get(date)?.spend || 0).toFixed(2))),
    sales: dates.map(date => Number((dayMap.get(date)?.sales || 0).toFixed(2))),
  };
  summary.periodLabel = range.label;
  const previousRange = previousOverviewRange(range);
  const prevStart = previousRange.start;
  const prevEnd = previousRange.end;
  const prevRows = (D.overviewDaily || []).filter(row => row.date >= prevStart && row.date <= prevEnd);
  const previous = finalizeMetric(prevRows.reduce((acc, row) => {
    addMetric(acc, row);
    return acc;
  }, { spend: 0, sales: 0, orders: 0, clicks: 0, impressions: 0 }));
  previous.ctr = previous.impressions ? previous.clicks / previous.impressions * 100 : 0;
  previous.cvr = previous.clicks ? previous.orders / previous.clicks * 100 : 0;
  summary.comparison = {
    label: `${dateLabel(prevStart)} to ${dateLabel(prevEnd)}`,
    spend: deltaPct(summary.spend, previous.spend),
    sales: deltaPct(summary.sales, previous.sales),
    acos: deltaPct(summary.acos, previous.acos),
    roas: deltaPct(summary.roas, previous.roas),
  };
  const accountSales = accountSalesForCurrentRange(range);
  if (accountSales) {
    summary.accountSales = accountSales;
    summary.accountSalesSource = D.accountSales?.source || "Seller Central Sales Snapshot";
  }
  return summary;
}

function accountSalesForCurrentRange(range) {
  const period = (D.accountSales?.periods || []).find(item => item.start === range.start && item.end === range.end);
  if (!period) return null;
  return {
    label: period.label || range.label,
    totalOrderItems: Number(period.totalOrderItems || 0),
    unitsOrdered: Number(period.unitsOrdered || 0),
    orderedProductSales: Number(period.orderedProductSales || 0),
    avgUnitsPerOrderItem: Number(period.avgUnitsPerOrderItem || 0),
    avgSalesPerOrderItem: Number(period.avgSalesPerOrderItem || 0),
    verifiedAt: period.verifiedAt || null,
  };
}

function setIcons() {
  document.querySelectorAll("[data-icon]").forEach(el => {
    el.innerHTML = icons[el.dataset.icon] || "";
  });
}

function renderMeta() {
  document.querySelector("[data-client]").textContent = D.meta.client;
  const dateText = D.meta.stale
    ? `Current data ${D.meta.latestReportDate || D.meta.snapshotDate || "--"} | Expected ${D.meta.expectedReportDate || "--"}`
    : D.meta.snapshotDate;
  document.querySelector("[data-subtitle]").textContent = `${D.meta.marketplace} ${D.meta.marketplaceId} | Ads profile ${D.meta.adsProfileId} | ${dateText}`;
  document.querySelector("[data-period]").textContent = D.meta.periodLabel;
  document.querySelector("[data-pull-status]").textContent = D.meta.pullStatus;
  document.querySelector("[data-write-status]").textContent = D.meta.writeStatus;
}

function renderKpis() {
  const s = currentOverviewSummary();
  $("overviewPeriodLabel").textContent = D.meta.stale
    ? `STALE · current ${D.meta.latestReportDate || s.periodLabel} · expected ${D.meta.expectedReportDate || "--"}`
    : s.periodLabel;
  const account = s.accountSales;
  const accountRoas = account && s.spend ? account.orderedProductSales / s.spend : s.roas;
  const accountAcos = account && account.orderedProductSales ? s.spend / account.orderedProductSales * 100 : s.acos;
  const items = account ? [
    ["Ad Spend", money(s.spend), `${num(s.clicks)} ad clicks | ${pct(s.ctr)} CTR`, s.comparison.spend === null ? "neutral" : s.comparison.spend >= 0 ? "watch" : "neutral"],
    ["Ordered Product Sales", money(account.orderedProductSales), `${num(account.totalOrderItems)} order items | ${num(account.unitsOrdered)} units`, "good"],
    ["Avg Sales / Order Item", money(account.avgSalesPerOrderItem), `${account.avgUnitsPerOrderItem.toFixed(2)} avg units/order item`, "neutral"],
    ["Account ROAS", roas(accountRoas), `${pct(accountAcos)} ad spend / OPS`, toneRoas(accountRoas)]
  ] : [
    ["Spend", money(s.spend), `${num(s.clicks)} clicks | ${signedPct(s.comparison.spend)} vs prior`, s.comparison.spend === null ? "neutral" : s.comparison.spend >= 0 ? "watch" : "neutral"],
    ["Ad Sales", money(s.sales), `${num(s.orders)} orders | ${signedPct(s.comparison.sales)} vs prior`, s.comparison.sales === null ? "neutral" : s.comparison.sales >= 0 ? "good" : "watch"],
    ["ACOS", pct(s.acos), `${signedPct(s.comparison.acos)} vs prior | Target <=45%`, toneAcos(s.acos)],
    ["ROAS", roas(s.roas), `${signedPct(s.comparison.roas)} vs prior | ${pct(s.ctr)} CTR`, toneRoas(s.roas)]
  ];
  $("kpiGrid").innerHTML = items.map(([label, value, sub, tone]) => `
    <article class="kpi-card ${tone}">
      <p class="kpi-label">${label}</p>
      <p class="kpi-value">${value}</p>
      <p class="kpi-sub">${sub}</p>
    </article>
  `).join("");

  $("typeCards").innerHTML = s.byType.map(row => {
    const r = row.spend ? row.sales / row.spend : 0;
    return `<article class="type-card ${toneRoas(r)}">
      <p class="type-label">${row.type}</p>
      <p class="type-value">${money(row.spend)}</p>
      <p class="type-sub">${money(row.sales)} sales | ${roas(r)}</p>
    </article>`;
  }).join("");
}

function renderFunnelCards() {
  const rows = campaignsForCurrentPeriod();
  const byStage = aggregateMetricRows(rows, row => row.stage || "Other", row => ({ stage: row.stage || "Other" }));
  $("funnelCards").innerHTML = ["BoFU", "MoFU", "ToFU", "Other"].map(stage => byStage.find(row => row.stage === stage) || emptyBucket("stage", stage)).map(row => {
    const r = row.spend ? row.sales / row.spend : 0;
    const a = row.sales ? row.spend / row.sales * 100 : null;
    return `<article class="type-card ${toneAcos(a)}">
      <p class="type-label">${row.stage}</p>
      <p class="type-value">${money(row.spend)}</p>
      <p class="type-sub">${money(row.sales)} sales | ${roas(r)} | ${row.orders} orders</p>
    </article>`;
  }).join("");
}

function renderActions() {
  let rows = D.actionItems;
  if (actionFilter !== "ALL") {
    rows = rows.filter(a => a.tier === actionFilter || a.section === actionFilter);
  }
  $("actionCount").textContent = `${rows.length} item${rows.length === 1 ? "" : "s"}`;
  $("actionList").innerHTML = rows.map(a => `
    <article class="action-card" data-search="${Object.values(a).join(" ").toLowerCase()}">
      <div class="action-tier ${a.tier === "NEXT" ? "next" : ""}">${a.tier}</div>
      <div>
        <h3>${a.detail}</h3>
        <div class="action-meta">
          ${badge(a.section, "neutral")}
          ${badge(a.type, a.tier === "NOW" ? "alert" : "watch")}
          ${badge(a.status, "good")}
        </div>
        <p>${a.metric}</p>
        <p><strong>Why:</strong> ${a.why}</p>
        <p><strong>Outcome:</strong> ${a.outcome}</p>
      </div>
    </article>
  `).join("");
}

function renderCampaigns() {
  let rows = campaignsForCurrentPeriod();
  if (campaignFilter !== "ALL") {
    rows = rows.filter(c => c.stage === campaignFilter || c.type === campaignFilter);
  }
  $("campaignRows").innerHTML = rows.map(c => `
    <tr data-search="${Object.values(c).join(" ").toLowerCase()}">
      <td><strong>${c.name}</strong><div class="muted">${c.status}</div></td>
      <td>${badge(c.type, c.type === "SP" ? "neutral" : "watch")}</td>
      <td>${badge(c.stage, c.stage === "BoFU" ? "good" : c.stage === "MoFU" ? "watch" : "neutral")}</td>
      <td>${money(c.spend)}</td>
      <td>${money(c.sales)}</td>
      <td>${num(c.orders)}</td>
      <td>${badge(pct(c.acos), toneAcos(c.acos))}</td>
      <td>${badge(roas(c.roas), toneRoas(c.roas))}</td>
    </tr>
  `).join("");
}

function renderProducts() {
  const rows = productsForCurrentPeriod();
  $("productRows").innerHTML = rows.map(p => `
    <tr data-search="${Object.values(p).join(" ").toLowerCase()}">
      <td><strong>${p.name}</strong><div class="muted">${p.role}</div></td>
      <td>${p.asin}</td>
      <td>${p.sku}</td>
      <td>${money(p.spend)}</td>
      <td>${money(p.sales)}</td>
      <td>${num(p.orders)}</td>
      <td>${badge(pct(p.acos), toneAcos(p.acos))}</td>
      <td>${badge(roas(p.roas), toneRoas(p.roas))}</td>
    </tr>
  `).join("");
}

function renderPlacement() {
  const rows = placementForCurrentPeriod();
  $("placementRows").innerHTML = rows.map(p => `
    <tr>
      <td><strong>${p.placement}</strong></td>
      <td>${money(p.spend)}</td>
      <td>${money(p.sales)}</td>
      <td>${num(p.orders)}</td>
      <td>${badge(pct(p.acos), toneAcos(p.acos))}</td>
      <td>${badge(roas(p.roas), toneRoas(p.roas))}</td>
    </tr>
  `).join("");
}

function renderSearchTerms() {
  const rows = searchForCurrentPeriod()[searchTab] || [];
  $("searchRows").innerHTML = rows.map(r => `
    <tr data-search="${Object.values(r).join(" ").toLowerCase()}">
      <td><strong>${r.term}</strong></td>
      <td>${r.campaign}</td>
      <td>${badge(r.match, "neutral")}</td>
      <td>${money(r.spend)}</td>
      <td>${money(r.sales)}</td>
      <td>${num(r.orders)}</td>
      <td>${badge(pct(r.acos), toneAcos(r.acos))}</td>
      <td>${r.action}</td>
    </tr>
  `).join("");
}

function renderTargets() {
  const rows = targetsForCurrentPeriod()[targetTab] || [];
  $("targetRows").innerHTML = rows.map(r => `
    <tr data-search="${Object.values(r).join(" ").toLowerCase()}">
      <td><strong>${r.target || "--"}</strong></td>
      <td>${r.campaign || "--"}</td>
      <td>${badge(r.match || "Target", "neutral")}</td>
      <td>${money(r.spend)}</td>
      <td>${money(r.sales)}</td>
      <td>${num(r.orders)}</td>
      <td>${badge(pct(r.acos), toneAcos(r.acos))}</td>
      <td>${badge(roas(r.roas), toneRoas(r.roas))}</td>
    </tr>
  `).join("");
}

function renderPurchasedProducts() {
  const rows = D.purchasedProducts || [];
  $("purchasedRows").innerHTML = rows.map(r => `
    <tr data-search="${Object.values(r).join(" ").toLowerCase()}">
      <td><strong>${r.purchasedAsin || "--"}</strong></td>
      <td>${r.advertisedAsins || r.advertisedAsin || "--"}</td>
      <td>${money(r.sales)}</td>
      <td>${num(r.orders)}</td>
    </tr>
  `).join("");
}

function renderSB() {
  const grouped = sbForCurrentPeriod();
  const rows = grouped[sbTab] || [];
  const allRows = [...grouped.top, ...grouped.wasted].filter((row, idx, arr) => arr.findIndex(item => (item.id || item.name) === (row.id || row.name)) === idx);
  const spend = allRows.reduce((a, r) => a + r.spend, 0);
  const sales = allRows.reduce((a, r) => a + r.sales, 0);
  const ntb = allRows.reduce((a, r) => a + (r.ntbSales || 0), 0);
  const completes = allRows.reduce((a, r) => a + (r.videoCompletes || 0), 0);
  $("sbKpis").innerHTML = [
    ["SB Spend", money(spend), "Sponsored Brands", "neutral"],
    ["SB Sales", money(sales), `${roas(sales / spend)} ROAS`, toneRoas(sales / spend)],
    ["NTB Sales", money(ntb), `${pct(ntb / sales * 100)} of SB sales`, "good"],
    ["Completions", num(completes), "Video completions", "watch"]
  ].map(([label, value, sub, tone]) => `
    <article class="kpi-card ${tone}"><p class="kpi-label">${label}</p><p class="kpi-value">${value}</p><p class="kpi-sub">${sub}</p></article>
  `).join("");
  $("sbRows").innerHTML = rows.map(r => `
    <tr>
      <td><strong>${r.name}</strong></td>
      <td>${money(r.spend)}</td>
      <td>${money(r.sales)}</td>
      <td>${num(r.orders)}</td>
      <td>${money(r.ntbSales || 0)}</td>
      <td>${pct(r.ntbPct || 0)}</td>
      <td>${num(r.videoCompletes || 0)}</td>
      <td>${badge(roas(r.roas), toneRoas(r.roas))}</td>
    </tr>
  `).join("");
  $("videoIdeas").innerHTML = (D.videoIdeas || []).map(idea => `
    <article class="idea-card" data-search="${esc(Object.values(idea).join(" ").toLowerCase())}">
      <h3>${esc(idea.title)}</h3>
      <p><strong>Angle:</strong> ${esc(idea.angle)}</p>
      <p><strong>Prompt:</strong> ${esc(idea.prompt)}</p>
      <p><strong>Data why:</strong> ${esc(idea.dataWhy)}</p>
      <p><strong>Estimated outcome:</strong> ${esc(idea.estimatedOutcome)}</p>
    </article>
  `).join("");
}

function renderDayparting() {
  const best = Math.max(...D.summary.dayparting.map(d => d.roas));
  const worst = Math.min(...D.summary.dayparting.map(d => d.roas));
  $("dowRows").innerHTML = D.summary.dayparting.map(d => {
    const readout = d.roas === best ? "Best day" : d.roas === worst ? "Weakest day" : d.roas >= 2.5 ? "Hold" : "Monitor";
    return `<tr>
      <td><strong>${d.day}</strong></td>
      <td>${money(d.spend)}</td>
      <td>${money(d.sales)}</td>
      <td>${badge(roas(d.roas), toneRoas(d.roas))}</td>
      <td>${readout}</td>
    </tr>`;
  }).join("");
  $("hourSuggestions").innerHTML = (D.daypartingHourly?.suggestions || []).map(item => `
    <article class="type-card watch">
      <p class="type-label">${esc(item.type)}</p>
      <p class="type-value">${esc(item.detail)}</p>
      <p class="type-sub">${esc(item.impact)}</p>
    </article>
  `).join("");
  const hours = (D.daypartingHourly?.hours || []).filter(row => daypartingDayFilter === "ALL" || row.day === daypartingDayFilter);
  $("hourRows").innerHTML = hours.length ? `<table class="compact-table"><thead><tr><th>Day</th><th>Hour</th><th>Spend</th><th>Sales</th><th>ROAS</th><th>Suggestion</th></tr></thead><tbody>${hours.map(row => `<tr><td>${esc(row.day)}</td><td>${esc(row.hour)}</td><td>${money(row.spend)}</td><td>${money(row.sales)}</td><td>${roas(row.roas)}</td><td>${esc(row.suggestion)}</td></tr>`).join("")}</tbody></table>` : `<div class="empty-state">No hourly rows for ${esc(daypartingDayFilter === "ALL" ? "the selected view" : daypartingDayFilter)}.</div>`;
  const results = (D.daypartingHourly?.results || []).filter(row => daypartingDayFilter === "ALL" || row.day === daypartingDayFilter);
  $("hourResultRows").innerHTML = results.length ? `
    <div class="subhead-row"><h4>Approved Change Results</h4><span class="muted">Compared against saved pre-change observation</span></div>
    <table class="compact-table"><thead><tr><th>Day</th><th>Hour</th><th>Change</th><th>Baseline</th><th>Latest</th><th>Delta</th><th>Status</th><th>Result</th></tr></thead><tbody>${results.map(row => `
      <tr>
        <td><strong>${esc(row.day)}</strong></td>
        <td>${esc(row.hour)}</td>
        <td>${esc(row.action || "--")}<br><span class="muted">${esc(row.multiplier || "")}</span></td>
        <td>${money(row.baselineSpend)} spend<br><span class="muted">${money(row.baselineSales)} sales | ${num(row.baselineOrders)} orders | ${roas(row.baselineRoas)}</span></td>
        <td>${money(row.latestSpend)} spend<br><span class="muted">${money(row.latestSales)} sales | ${num(row.latestOrders)} orders | ${roas(row.latestRoas)}</span></td>
        <td>${money(row.spendDelta)} spend<br><span class="muted">${money(row.salesDelta)} sales | ${num(row.ordersDelta)} orders</span></td>
        <td>${esc(row.executionStatus || "--")}<br><span class="muted">Rollback: ${esc(row.rollbackStatus || "--")}</span></td>
        <td>${badge(row.result || "Monitor", row.result?.startsWith("Improving") ? "good" : row.result?.startsWith("Still waste") ? "bad" : "neutral")}</td>
      </tr>
    `).join("")}</tbody></table>
  ` : `<div class="empty-state">No approved dayparting change results for ${esc(daypartingDayFilter === "ALL" ? "the selected view" : daypartingDayFilter)}.</div>`;
}

function renderH10() {
  const products = Object.keys(D.h10);
  if (!h10Product) h10Product = products[0];
  $("h10Products").innerHTML = products.map(product => `
    <button class="h10-button ${product === h10Product ? "active" : ""}" data-product="${product}">
      <strong>${product}</strong><br><span class="muted">${D.h10[product].length} keywords</span>
    </button>
  `).join("");
  const rows = D.h10[h10Product] || [];
  $("h10Rows").innerHTML = rows.map((k, i) => `
    <tr data-search="${Object.values(k).join(" ").toLowerCase()}">
      <td>${i + 1}</td>
      <td><strong>${k.kw}</strong></td>
      <td title="${esc(k.svSource || "")}">${num(k.sv)}${k.svSource ? `<br><span class="muted">${esc(k.svSource)}</span>` : ""}</td>
      <td title="${esc(k.rankSource || "")}">${esc(k.rank || "--")}${k.rankSource ? `<br><span class="muted">${esc(k.rankSource)}</span>` : ""}</td>
      <td title="${esc(k.spSource || "")}">${esc(k.sp || "--")}${k.spSource ? `<br><span class="muted">${esc(k.spSource)}</span>` : ""}</td>
      <td title="${esc(k.bidSource || "")}">${esc(k.bidLabel || (k.bid ? bidMoney(k.bid) : "--"))}${k.bidSource ? `<br><span class="muted">${esc(k.bidSource)}</span>` : ""}</td>
      <td>${esc(k.campaignUse || k.campaign || "--")}</td>
      <td>${esc(k.rankGoal || "Top 5")}</td>
      <td>${badge(k.tags || "Monitor", "neutral")}</td>
    </tr>
  `).join("");
  document.querySelectorAll(".h10-button").forEach(btn => {
    btn.addEventListener("click", () => {
      h10Product = btn.dataset.product;
      renderH10();
    });
  });
}

function renderCannibalization() {
  const data = D.cannibalization || { summary: {}, groups: [] };
  const groups = data.groups || [];
  $("cannibalCards").innerHTML = [
    ["Intent Clusters", num(data.summary?.clusters || groups.length), "Search terms grouped by shopper intent", "neutral"],
    ["Risk Groups", num(data.summary?.riskGroups || groups.filter(g => g.risk !== "Low").length), "Multiple campaigns on same intent", "watch"],
    ["Negative Candidates", num(data.summary?.negativeCandidates || groups.reduce((sum, g) => sum + (g.negativeExactTargets || []).length, 0)), "Approval required before writes", "alert"],
    ["Hero ASINs", num(data.summary?.heroAsins || new Set(groups.map(g => g.heroAsin).filter(Boolean)).size), "Designated intent owners", "good"]
  ].map(([label, value, sub, tone]) => `
    <article class="kpi-card ${tone}"><p class="kpi-label">${label}</p><p class="kpi-value">${value}</p><p class="kpi-sub">${sub}</p></article>
  `).join("");

  $("cannibalGroups").innerHTML = groups.map((group, index) => `
    <details class="change-group" ${index < 4 ? "open" : ""} data-search="${esc(JSON.stringify(group).toLowerCase())}">
      <summary>
        <span>
          <strong>${esc(group.intent || "--")}</strong>
          <small>Hero ASIN ${esc(group.heroAsin || "--")} · ${esc(group.strategy || "Single intent owner")}</small>
        </span>
        <span class="summary-meta">
          ${badge(esc(group.risk || "Monitor"), group.risk === "High" ? "alert" : group.risk === "Medium" ? "watch" : "good")}
          ${badge(`${(group.campaigns || []).length} campaign${(group.campaigns || []).length === 1 ? "" : "s"}`, "neutral")}
          ${badge(`${(group.negativeExactTargets || []).length} negative candidate${(group.negativeExactTargets || []).length === 1 ? "" : "s"}`, "watch")}
        </span>
      </summary>
      <div class="details-body">
        <div class="metric-strip">
          <span>Spend <strong>${money(group.spend || 0)}</strong></span>
          <span>Sales <strong>${money(group.sales || 0)}</strong></span>
          <span>Orders <strong>${num(group.orders || 0)}</strong></span>
          <span>ROAS <strong>${roas(group.roas || 0)}</strong></span>
        </div>
        <table class="compact-table">
          <thead><tr><th>Campaign</th><th>Match</th><th>Spend</th><th>Sales</th><th>Orders</th><th>Boundary</th></tr></thead>
          <tbody>${(group.campaigns || []).map(row => `
            <tr>
              <td>${esc(row.campaign || "--")}</td>
              <td>${esc(row.match || "--")}</td>
              <td>${money(row.spend || 0)}</td>
              <td>${money(row.sales || 0)}</td>
              <td>${num(row.orders || 0)}</td>
              <td>${esc(row.boundary || "Monitor")}</td>
            </tr>
          `).join("")}</tbody>
        </table>
        <p class="muted"><strong>Negative exact targets:</strong> ${esc((group.negativeExactTargets || []).join(", ") || "None yet")}</p>
      </div>
    </details>
  `).join("") || `<div class="empty-state">No cannibalization risk groups are available yet.</div>`;

  $("cannibalRows").innerHTML = groups.map(group => `
    <tr data-search="${esc(JSON.stringify(group).toLowerCase())}">
      <td><strong>${esc(group.intent || "--")}</strong><div class="muted">${esc(group.coreTerms || "")}</div></td>
      <td>${esc(group.heroAsin || "--")}</td>
      <td>${num((group.campaigns || []).length)}</td>
      <td>${money(group.spend || 0)}</td>
      <td>${money(group.sales || 0)}</td>
      <td>${num(group.orders || 0)}</td>
      <td>${esc(group.boundaryAction || "Assign Hero ASIN, then approve negatives")}</td>
    </tr>
  `).join("");
}

function renderChangeLog() {
  let groups = D.changeLogGroups || [];
  const today = D.meta.snapshotDate;
  const reviewDate = isoDate(addDays(parseIsoDate(today), -7));
  if (changeLogDateFilter && !["ALL", "REVIEW7"].includes(changeLogDateFilter)) groups = groups.filter(group => group.date === changeLogDateFilter);
  if (changeLogDateFilter === "REVIEW7") groups = groups.filter(group => group.date === reviewDate);
  if ($("changeLogPeriodLabel")) {
    const label = changeLogDateFilter === "REVIEW7" ? `Changes from ${dateLabel(reviewDate)}`
      : changeLogDateFilter && !["ALL", ""].includes(changeLogDateFilter) ? `Changes from ${dateLabel(changeLogDateFilter)}`
      : `${groups.length} group${groups.length === 1 ? "" : "s"}`;
    $("changeLogPeriodLabel").textContent = label;
  }
  const groupEl = $("changeGroups");
  if (groupEl) {
    groupEl.innerHTML = groups.map((group, index) => `
      <details class="change-group" ${index < 3 ? "open" : ""} data-search="${esc(JSON.stringify(group).toLowerCase())}">
        <summary>
          <span>
            <strong>${esc(group.date || "--")} · ${esc(group.type || "Change")}</strong>
            <small>${esc(group.entity || "--")}</small>
          </span>
          <span class="summary-meta">
            ${badge(`${group.rows.length} change${group.rows.length === 1 ? "" : "s"}`, "neutral")}
            ${badge(esc(group.result || "Logged"), group.result && group.result.toLowerCase().includes("executed") ? "good" : "watch")}
          </span>
        </summary>
        <div class="details-body">
          <table class="compact-table">
            <thead><tr><th>Detail</th><th>Why</th><th>Money Impact</th><th>By</th><th>Review</th></tr></thead>
            <tbody>${group.rows.map(row => `
              <tr>
                <td>${esc(row.detail)}</td>
                <td>${esc(row.why)}</td>
                <td>${esc(row.moneyImpact)}</td>
                <td>${esc(row.by)}</td>
                <td>${esc(row.reviewBy)}</td>
              </tr>
            `).join("")}</tbody>
          </table>
        </div>
      </details>
    `).join("");
  }
  $("changeRows").innerHTML = groups.flatMap(group => group.rows || []).map(r => `
    <tr>
      <td>${r.date}</td>
      <td>${badge(r.type, "neutral")}</td>
      <td><strong>${r.entity}</strong></td>
      <td>${r.detail}</td>
      <td>${r.result}</td>
      <td>${r.by}</td>
    </tr>
  `).join("");
}

function renderChangeLogDateOptions() {
  const select = $("changeLogDateSelect");
  if (!select) return;
  const selected = select.value;
  const dates = [...new Set((D.changeLogGroups || []).map(group => group.date).filter(Boolean))].sort().reverse();
  select.innerHTML = `<option value="">Daily Filter</option>${dates.map(date => `<option value="${esc(date)}">${esc(dateLabel(date))}</option>`).join("")}`;
  select.value = dates.includes(selected) ? selected : "";
}

function bidRows(items) {
  if (!items.length) {
    return `<div class="empty-state">No bid changes in this group.</div>`;
  }
  return `<table class="compact-table bid-table">
    <thead><tr><th>#</th><th>Action</th><th>Target</th><th>Campaign</th><th>Bid Before</th><th>Bid After</th><th>Spend</th><th>Sales</th><th>ROAS</th><th>CPC</th><th>CTR</th><th>Why</th></tr></thead>
    <tbody>${items.map(item => `
      <tr data-search="${esc(Object.values(item).join(" ").toLowerCase())}">
        <td>${dash(item.itemId)}</td>
        <td>${badge(esc(item.action), actionTone(item.action))}</td>
        <td><strong>${esc(item.target)}</strong><div class="muted">${esc(item.match)} · ${esc(item.entityId)}</div></td>
        <td>${esc(item.campaign)}<div class="muted">${esc(item.adGroup)}</div></td>
        <td>${bidMoney(item.bidBefore)}</td>
        <td>${bidMoney(item.bidAfter)}</td>
        <td>${money(item.spend)}</td>
        <td>${money(item.sales)}</td>
        <td>${badge(roas(item.roas), toneRoas(item.roas))}</td>
        <td>${bidMoney(item.cpc)}</td>
        <td>${pct(item.ctr)}</td>
        <td>${esc(item.rationale)}</td>
      </tr>
    `).join("")}</tbody>
  </table>`;
}

function renderBidOptimization() {
  const data = D.bidOptimization || { summary: {}, queues: [], executions: [] };
  const queues = (data.queues || []).filter(group => {
    if (bidOptWindow === "24h") return false;
    return String(group.windowLabel || "").toLowerCase() === bidOptWindow;
  });
  const executions = (data.executions || []).filter(group => bidOptWindow === "24h" || !bidOptWindow);
  const summary = {
    pendingGroups: queues.length,
    pendingRecommendations: queues.reduce((sum, group) => sum + (group.recommendations || []).length, 0),
    executedGroups: executions.length,
    reviewsDue24h: executions.length,
  };
  $("bidOptCards").innerHTML = [
    ["Pending Groups", num(summary.pendingGroups || 0), "14d and 30d queues", "watch"],
    ["Pending Changes", num(summary.pendingRecommendations || 0), "Approval required", "alert"],
    ["Executed Groups", num(summary.executedGroups || 0), "Grouped in change log", "good"],
    ["24h Reviews", num(summary.reviewsDue24h || 0), "Email-style follow-ups", "neutral"]
  ].map(([label, value, sub, tone]) => `
    <article class="kpi-card ${tone}"><p class="kpi-label">${label}</p><p class="kpi-value">${value}</p><p class="kpi-sub">${sub}</p></article>
  `).join("");

  $("bidOptGroups").innerHTML = queues.map((group, index) => `
    <details class="change-group" ${index < 2 ? "open" : ""} data-search="${esc(JSON.stringify(group).toLowerCase())}">
      <summary>
        <span>
          <strong>${esc(group.runDate || "--")} · ${esc(group.windowLabel || "default")} lookback</strong>
          <small>${esc(group.writeGuard || "Approval required before execution.")}</small>
        </span>
        <span class="summary-meta">
          ${badge(`${(group.recommendations || []).length} proposed`, "watch")}
          <a class="mini-link" href="${esc(group.pendingHref)}">pending file</a>
          <a class="mini-link" href="${esc(group.approvalTemplateHref)}">approval template</a>
        </span>
      </summary>
      <div class="details-body">
        <div class="metric-strip">
          <span>Increases <strong>${num(group.summary?.increases || 0)}</strong></span>
          <span>Decreases <strong>${num(group.summary?.decreases || 0)}</strong></span>
          <span>Pauses <strong>${num(group.summary?.pauses || 0)}</strong></span>
          <span>Negations <strong>${num(group.summary?.negations || 0)}</strong></span>
          <span>Harvests <strong>${num(group.summary?.harvests || 0)}</strong></span>
        </div>
        ${bidRows(group.recommendations || [])}
      </div>
    </details>
  `).join("") || `<div class="empty-state">No pending bid optimization queue has been generated yet.</div>`;

  $("bidExecutionGroups").innerHTML = executions.map((group, index) => `
    <details class="change-group" ${index === 0 ? "open" : ""} data-search="${esc(JSON.stringify(group).toLowerCase())}">
      <summary>
        <span>
          <strong>${esc(group.groupId || "Executed bid group")}</strong>
          <small>Executed ${esc(group.executedAt || "--")} · 24h review ${esc(group.reviewDueAt || "--")}</small>
        </span>
        <span class="summary-meta">
          ${badge(`${group.count || 0} change${group.count === 1 ? "" : "s"}`, "good")}
          ${badge(esc(group.status || "Executed"), "good")}
          <a class="mini-link" href="${esc(group.href)}">executed file</a>
        </span>
      </summary>
      <div class="details-body">${bidRows(group.changes || [])}</div>
    </details>
  `).join("") || `<div class="empty-state">No executed bid changes logged yet.</div>`;
}

function renderSources() {
  $("sourceLinks").innerHTML = D.links.map(link => `
    <a class="source-card" href="${link.href}">
      <span>${link.label}</span>
      <span data-icon="link">${icons.link}</span>
    </a>
  `).join("");
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[ch]);
}

function setChart(id, html) {
  const el = $(id);
  if (el) el.innerHTML = html;
}

function legend(items) {
  return `<div class="chart-legend">${items.map(item => `
    <span><i style="background:${item.color}"></i>${esc(item.label)}</span>
  `).join("")}</div>`;
}

function svgLineChart(labels, datasets) {
  const width = 960;
  const height = 260;
  const pad = { l: 52, r: 22, t: 24, b: 38 };
  const gw = width - pad.l - pad.r;
  const gh = height - pad.t - pad.b;
  if (!labels.length) return `<div class="empty-state">No report rows are available for this selected period.</div>`;
  const max = Math.max(...datasets.flatMap(d => d.values), 1) * 1.12;
  if (labels.length <= 1) {
    const barGroupW = Math.min(260, gw * .42);
    const barW = Math.max(38, barGroupW / Math.max(datasets.length * 2, 2));
    const startX = pad.l + (gw - barGroupW) / 2;
    return `
      ${legend(datasets)}
      <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img">
        <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${pad.t + gh}" class="axis"/>
        <line x1="${pad.l}" y1="${pad.t + gh}" x2="${pad.l + gw}" y2="${pad.t + gh}" class="axis"/>
        ${datasets.map((ds, i) => {
          const value = ds.values[0] || 0;
          const h = Math.max(4, (value / max) * gh);
          const x = startX + i * barW * 1.7;
          const y = pad.t + gh - h;
          return `<g>
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${ds.color}"/>
            <text x="${(x + barW / 2).toFixed(1)}" y="${Math.max(14, y - 8).toFixed(1)}" text-anchor="middle" class="chart-value">${esc(money(value))}</text>
          </g>`;
        }).join("")}
        <text x="${pad.l + gw / 2}" y="${height - 12}" text-anchor="middle" class="chart-label">${esc(labels[0] || "Current")}</text>
      </svg>`;
  }
  const points = (values) => values.map((v, i) => {
    const x = pad.l + (i / Math.max(values.length - 1, 1)) * gw;
    const y = pad.t + gh - (v / max) * gh;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const labelStep = Math.ceil(labels.length / 6);
  return `
    ${legend(datasets)}
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img">
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${pad.t + gh}" class="axis"/>
      <line x1="${pad.l}" y1="${pad.t + gh}" x2="${pad.l + gw}" y2="${pad.t + gh}" class="axis"/>
      ${datasets.map(ds => `<polyline points="${points(ds.values)}" fill="none" stroke="${ds.color}" stroke-width="3" vector-effect="non-scaling-stroke"/>`).join("")}
      ${datasets.map(ds => ds.values.map((value, i) => {
        const x = pad.l + (i / Math.max(ds.values.length - 1, 1)) * gw;
        const y = pad.t + gh - (value / max) * gh;
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${ds.color}"/>`;
      }).join("")).join("")}
      ${labels.map((label, i) => i % labelStep === 0 || i === labels.length - 1 ? `<text x="${pad.l + (i / Math.max(labels.length - 1, 1)) * gw}" y="${height - 12}" text-anchor="middle" class="chart-label">${esc(label)}</text>` : "").join("")}
    </svg>`;
}

function svgBarChart(labels, datasets, showLegend = true) {
  if (!labels.length) return `<div class="empty-state">No report rows are available for this selected period.</div>`;
  const width = 960;
  const height = 260;
  const pad = { l: 52, r: 22, t: 24, b: 46 };
  const gw = width - pad.l - pad.r;
  const gh = height - pad.t - pad.b;
  const max = Math.max(...datasets.flatMap(d => d.values), 1) * 1.18;
  const group = gw / labels.length;
  const barW = Math.max(10, group / (datasets.length + 1.6));
  return `
    ${showLegend ? legend(datasets) : ""}
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img">
      <line x1="${pad.l}" y1="${pad.t}" x2="${pad.l}" y2="${pad.t + gh}" class="axis"/>
      <line x1="${pad.l}" y1="${pad.t + gh}" x2="${pad.l + gw}" y2="${pad.t + gh}" class="axis"/>
      ${labels.map((label, i) => datasets.map((ds, j) => {
        const v = ds.values[i] || 0;
        const h = (v / max) * gh;
        const x = pad.l + i * group + (j + .55) * barW;
        const y = pad.t + gh - h;
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(barW * .82).toFixed(1)}" height="${h.toFixed(1)}" fill="${ds.color}"/>`;
      }).join("")).join("")}
      ${labels.map((label, i) => `<text x="${pad.l + i * group + group / 2}" y="${height - 14}" text-anchor="middle" class="chart-label">${esc(String(label).slice(0, 13))}</text>`).join("")}
    </svg>`;
}

function htmlHorizontalBars(labels, values, colors, formatter = money) {
  const max = Math.max(...values, 1);
  return `<div class="bar-list">${labels.map((label, i) => {
    const value = values[i] || 0;
    const width = Math.max(1, value / max * 100);
    return `<div class="bar-row">
      <div class="bar-label">${esc(label)}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${width}%;background:${colors[i] || "#4bd38b"}"></div></div>
      <div class="bar-value">${formatter(value)}</div>
    </div>`;
  }).join("")}</div>`;
}

function htmlDonut(labels, values, colors) {
  const total = values.reduce((a, b) => a + b, 0) || 1;
  let running = 0;
  const gradient = values.map((value, i) => {
    const start = running / total * 100;
    running += value;
    const end = running / total * 100;
    return `${colors[i]} ${start.toFixed(2)}% ${end.toFixed(2)}%`;
  }).join(", ");
  return `<div class="donut-wrap">
    <div class="donut" style="background:conic-gradient(${gradient})"></div>
    <div class="donut-legend">${labels.map((label, i) => `
      <div><i style="background:${colors[i]}"></i><span>${esc(label)}</span><strong>${Math.round(values[i] / total * 100)}%</strong></div>
    `).join("")}</div>
  </div>`;
}

function renderCharts() {
  const overview = currentOverviewSummary();
  const products = productsForCurrentPeriod();
  const placements = placementForCurrentPeriod();
  const sbRows = [...sbForCurrentPeriod().top, ...sbForCurrentPeriod().wasted].filter((row, idx, arr) => arr.findIndex(item => (item.id || item.name) === (row.id || row.name)) === idx);
  setChart("chartTrend", svgLineChart(overview.trend.labels, [
    { label: "Spend", values: overview.trend.spend, color: "#e49b54" },
    { label: "Sales", values: overview.trend.sales, color: "#4bd38b" }
  ]));
  setChart("chartTypeSpend", htmlDonut(overview.byType.map(r => r.type), overview.byType.map(r => r.spend), ["#4bd38b", "#63c7d8", "#e49b54"]));
  setChart("chartFunnel", htmlDonut(overview.funnel.map(r => r.stage), overview.funnel.map(r => r.spend), ["#4bd38b", "#e1c15b", "#63c7d8", "#8da098"]));
  setChart("chartAsinSpend", htmlHorizontalBars(products.map(p => p.name), products.map(p => p.spend), products.map(p => toneRoas(p.roas) === "good" ? "#4bd38b" : toneRoas(p.roas) === "watch" ? "#e1c15b" : "#ef6f66"), money));
  setChart("chartAsinRoas", htmlHorizontalBars(products.map(p => p.name), products.map(p => p.roas || 0), products.map(p => toneRoas(p.roas) === "good" ? "#4bd38b" : toneRoas(p.roas) === "watch" ? "#e1c15b" : "#ef6f66"), roas));
  setChart("chartPlacementSpend", svgBarChart(placements.map(p => p.placement), [{ label: "Spend", values: placements.map(p => p.spend), color: "#63c7d8" }], false));
  setChart("chartPlacementRoas", svgBarChart(placements.map(p => p.placement), [{ label: "ROAS", values: placements.map(p => p.roas || 0), color: "#4bd38b" }], false));
  setChart("chartSbSpend", htmlHorizontalBars(sbRows.map(r => r.name), sbRows.map(r => r.spend), sbRows.map(() => "#e49b54"), money));
  setChart("chartNtb", htmlHorizontalBars(sbRows.map(r => r.name), sbRows.map(r => r.ntbPct || 0), sbRows.map(() => "#63c7d8"), pct));
  setChart("chartDow", svgBarChart(D.summary.dayparting.map(d => d.day), [
    { label: "Spend", values: D.summary.dayparting.map(d => d.spend), color: "#e49b54" },
    { label: "Sales", values: D.summary.dayparting.map(d => d.sales), color: "#4bd38b" }
  ]));
  setChart("chartDowRoas", svgBarChart(D.summary.dayparting.map(d => d.day), [{ label: "ROAS", values: D.summary.dayparting.map(d => d.roas), color: "#63c7d8" }], false));
}

function wireNav() {
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
      btn.classList.add("active");
      $(`section-${btn.dataset.section}`).classList.add("active");
      renderCharts();
    });
  });
}

function wireFilters() {
  document.querySelectorAll("#overviewFilters .tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#overviewFilters .tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      overviewPeriod = btn.dataset.period;
      renderKpis();
      renderCharts();
    });
  });
  document.querySelectorAll("#actionFilters .filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#actionFilters .filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      actionFilter = btn.dataset.filter;
      renderActions();
    });
  });
  document.querySelectorAll("#campaignFilters .filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#campaignFilters .filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      campaignFilter = btn.dataset.filter;
      renderCampaigns();
    });
  });
  [
    ["#campaignPeriodFilters", "campaigns", () => { renderFunnelCards(); renderCampaigns(); renderCharts(); }],
    ["#productPeriodFilters", "products", () => { renderProducts(); renderCharts(); }],
    ["#placementPeriodFilters", "placement", () => { renderPlacement(); renderCharts(); }],
    ["#searchPeriodFilters", "search", () => { renderSearchTerms(); }],
    ["#targetPeriodFilters", "targets", () => { renderTargets(); }],
    ["#sbPeriodFilters", "sb", () => { renderSB(); renderCharts(); }],
  ].forEach(([selector, key, render]) => {
    document.querySelectorAll(`${selector} .filter`).forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(`${selector} .filter`).forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        sectionPeriods[key] = btn.dataset.period;
        render();
      });
    });
  });
  $("daypartingDayFilter")?.addEventListener("change", (event) => {
    daypartingDayFilter = event.target.value;
    renderDayparting();
  });
  document.querySelectorAll("#searchTabs .tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#searchTabs .tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      searchTab = btn.dataset.tab;
      renderSearchTerms();
    });
  });
  document.querySelectorAll("#targetTabs .tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#targetTabs .tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      targetTab = btn.dataset.tab;
      renderTargets();
    });
  });
  document.querySelectorAll("#sbTabs .tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#sbTabs .tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      sbTab = btn.dataset.tab;
      renderSB();
      renderCharts();
    });
  });
  document.querySelectorAll("#bidOptFilters .filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#bidOptFilters .filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      bidOptWindow = btn.dataset.window;
      renderBidOptimization();
    });
  });
  document.querySelectorAll("#changeLogFilters .filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#changeLogFilters .filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      changeLogDateFilter = btn.dataset.date;
      if ($("changeLogDateSelect")) $("changeLogDateSelect").value = "";
      renderChangeLog();
    });
  });
  if ($("changeLogDateSelect")) {
    $("changeLogDateSelect").addEventListener("change", event => {
      document.querySelectorAll("#changeLogFilters .filter").forEach(b => b.classList.remove("active"));
      changeLogDateFilter = event.target.value || "ALL";
      if (!event.target.value) document.querySelector('#changeLogFilters .filter[data-date="ALL"]')?.classList.add("active");
      renderChangeLog();
    });
  }
}

function wireSearch() {
  $("globalSearch").addEventListener("input", event => {
    const q = event.target.value.trim().toLowerCase();
    document.querySelectorAll("[data-search]").forEach(row => {
      row.style.display = !q || row.dataset.search.includes(q) ? "" : "none";
    });
  });
}

function renderAll() {
  setIcons();
  renderMeta();
  renderKpis();
  renderFunnelCards();
  renderActions();
  renderCampaigns();
  renderProducts();
  renderPlacement();
  renderSearchTerms();
  renderTargets();
  renderPurchasedProducts();
  renderSB();
  renderDayparting();
  renderH10();
  renderCannibalization();
  renderBidOptimization();
  renderChangeLogDateOptions();
  renderChangeLog();
  renderSources();
  renderCharts();
}

document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  wireNav();
  wireFilters();
  wireSearch();
  window.addEventListener("resize", () => renderCharts());
});
