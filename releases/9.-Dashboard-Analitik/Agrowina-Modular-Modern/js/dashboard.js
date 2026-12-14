// Dashboard analytics: perhitungan murni + adapter UI untuk home legacy.
const safeCount = (value) => Array.isArray(value) ? value.length : 0;

export function calculateDashboardMetrics(snapshot = {}) {
  const farms = Array.isArray(snapshot.farms) ? snapshot.farms : [];
  const followed = Array.isArray(snapshot.followedIds) ? snapshot.followedIds : [];
  const orders = Array.isArray(snapshot.orders) ? snapshot.orders : [];
  const statuses = new Map();
  for (const order of orders) {
    const key = String(order?.status || "Status belum diatur");
    statuses.set(key, (statuses.get(key) || 0) + 1);
  }
  const farmStages = new Map();
  for (const farm of farms) {
    const key = String(farm?.status || "Status belum diatur");
    farmStages.set(key, (farmStages.get(key) || 0) + 1);
  }
  return Object.freeze({
    farms: farms.length,
    followed: farms.filter((farm) => followed.includes(farm?.id)).length,
    products: safeCount(snapshot.products),
    publications: safeCount(snapshot.offers) + safeCount(snapshot.requests),
    orders: orders.length,
    interests: safeCount(snapshot.interests),
    orderStatuses: [...statuses].map(([label, count]) => ({ label, count })),
    farmStages: [...farmStages].map(([label, count]) => ({ label, count }))
  });
}

const escapeText = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function renderBreakdown(title, entries, total) {
  if (!entries.length) return `<div class="dashboard-empty">Belum ada data.</div>`;
  return `<div class="dashboard-breakdown"><h3>${title}</h3>${entries.map(({ label, count }) => {
    const width = total ? Math.round((count / total) * 100) : 0;
    return `<div class="dashboard-breakdown-row"><div><span>${escapeText(label)}</span><b>${count}</b></div><div class="dashboard-track"><i style="width:${width}%"></i></div></div>`;
  }).join("")}</div>`;
}

export function renderDashboardInsights(snapshot) {
  const metrics = calculateDashboardMetrics(snapshot);
  return `<section class="dashboard-insights" aria-label="Analitik ringkas dashboard">
    <div class="dashboard-insights-heading"><div><span class="home-eyebrow">OVERVIEW</span><h2>Ringkasan operasional</h2><p>Ikhtisar data yang tercatat pada prototype saat ini.</p></div></div>
    <div class="dashboard-metric-grid">
      <article><span>Kebun dipantau</span><b>${metrics.followed}</b><small>dari ${metrics.farms} kebun</small></article>
      <article><span>Publikasi pasar</span><b>${metrics.publications}</b><small>penawaran dan permintaan</small></article>
      <article><span>Pesanan tercatat</span><b>${metrics.orders}</b><small>data pesanan prototype</small></article>
      <article><span>Minat hasil panen</span><b>${metrics.interests}</b><small>catatan minat tersimpan</small></article>
    </div>
    <div class="dashboard-breakdown-grid">
      ${renderBreakdown("Status kebun", metrics.farmStages, metrics.farms)}
      ${renderBreakdown("Status pesanan", metrics.orderStatuses, metrics.orders)}
    </div>
  </section>`;
}

export function installDashboardService(target = window) {
  if (target.AgrowinaDashboard?.installed) return target.AgrowinaDashboard;
  const original = target.home;
  if (typeof original !== "function" || typeof target.getDashboardSnapshot !== "function") {
    const service = Object.freeze({ installed: false, missing: Object.freeze([
      ...(typeof original !== "function" ? ["home"] : []),
      ...(typeof target.getDashboardSnapshot !== "function" ? ["getDashboardSnapshot"] : [])
    ]) });
    target.AgrowinaDashboard = service;
    return service;
  }
  target.home = function (...args) {
    const result = original.apply(this, args);
    const host = args[0];
    if (host && typeof host.insertAdjacentHTML === "function") {
      host.insertAdjacentHTML("beforeend", renderDashboardInsights(target.getDashboardSnapshot()));
    }
    const metrics = calculateDashboardMetrics(target.getDashboardSnapshot());
    if (typeof target.dispatchEvent === "function" && typeof target.CustomEvent === "function") {
      target.dispatchEvent(new target.CustomEvent("agrowina:dashboard-render", { detail: metrics }));
    }
    return result;
  };
  const service = Object.freeze({ installed: true, wrapped: "home" });
  target.AgrowinaDashboard = service;
  return service;
}
