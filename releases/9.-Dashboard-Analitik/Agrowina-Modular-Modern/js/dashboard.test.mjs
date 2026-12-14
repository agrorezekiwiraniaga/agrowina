import assert from 'node:assert/strict';
import { calculateDashboardMetrics, renderDashboardInsights, installDashboardService } from './dashboard.js';

const snapshot = {
  farms: [{ id: 1, status: 'Pertumbuhan' }, { id: 2, status: 'Siap panen' }],
  followedIds: [2],
  products: [{ id: 1 }],
  offers: [{ id: 1 }],
  requests: [{ id: 2 }, { id: 3 }],
  orders: [{ status: 'Diproses' }, { status: 'Diproses' }, { status: 'Selesai' }],
  interests: [{ id: 1 }]
};
const metrics = calculateDashboardMetrics(snapshot);
assert.equal(metrics.farms, 2);
assert.equal(metrics.followed, 1);
assert.equal(metrics.products, 1);
assert.equal(metrics.publications, 3);
assert.equal(metrics.orders, 3);
assert.equal(metrics.interests, 1);
assert.deepEqual(metrics.orderStatuses, [{ label: 'Diproses', count: 2 }, { label: 'Selesai', count: 1 }]);
assert.match(renderDashboardInsights(snapshot), /Ringkasan operasional/);
assert.match(renderDashboardInsights(snapshot), /width:67%/);
assert.match(renderDashboardInsights({ farms: [{ status: '<img src=x>' }] }), /&lt;img src=x&gt;/);

const events = [];
const host = { html: '', insertAdjacentHTML(position, html) { this.html += html; assert.equal(position, 'beforeend'); } };
const target = {
  home(node) { node.html = '<main>home</main>'; return 'legacy-return'; },
  getDashboardSnapshot: () => snapshot,
  dispatchEvent(event) { events.push(event); },
  CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init.detail; } }
};
const service = installDashboardService(target);
assert.equal(service.installed, true);
assert.equal(target.home(host), 'legacy-return');
assert.match(host.html, /dashboard-insights/);
assert.equal(events[0].type, 'agrowina:dashboard-render');
assert.equal(events[0].detail.orders, 3);
assert.equal(installDashboardService(target), service);
console.log('dashboard tests: 11 assertions passed');
