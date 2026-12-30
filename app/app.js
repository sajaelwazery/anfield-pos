/* Anfield POS — Interactive demo (PWA) */
(function () {
  'use strict';

  var STORAGE_KEY = 'anfield-pos-demo-v1';
  var APP_VERSION = '1.0.0';
  var PRODUCT_IMAGES = './products/';

  // ---------------------------------------------------------------- icons
  var ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.4 11.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15v-4M12 15V8M17 15v-6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87 1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    xcircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><path d="M16 14h2"/>',
    credit: '<path d="M4 5h16v14H4z"/><path d="M4 10h16M8 15h4"/>',
    alert: '<path d="M12 9v4m0 4h.01M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20.4h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    boxplus: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8M9 10.5h6"/>',
    restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    share: '<path d="M12 16V4m0 0 4 4m-4-4L8 8"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    more: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    back: '<path d="M19 12H5m7-7-7 7 7 7"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-9h.01"/>',
    bag: '<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    money: '<path d="M6 3h12M6 21h12M8 3c0 5 8 5 8 9s-8 5-8 9M16 3c0 5-8 5-8 9s8 5 8 9"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>'
  };

  function ic(name, cls) {
    var p = ICONS[name] || '';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"' + (cls ? ' class="' + cls + '"' : '') + '>' + p + '</svg>';
  }

  // ---------------------------------------------------------------- helpers
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v === null || v === undefined ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function round2(n) { return Math.round((Number(n) || 0) * 100) / 100; }
  function fmtNum(n) {
    var v = round2(n);
    return v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function fmtInt(n) { return Number(n || 0).toLocaleString('en-US'); }
  function cur() { return (state.data && state.data.settings.currency) || 'ج.م'; }
  function money(n) { return fmtNum(n) + ' ' + esc(cur()); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function startOfDay(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function fmtDate(ts) { var d = new Date(ts); return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function fmtTime(ts) { var d = new Date(ts); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
  function fmtDateTime(ts) { return fmtDate(ts) + ' — ' + fmtTime(ts); }
  var WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  function weekdayShort(ts) { return WEEKDAYS[new Date(ts).getDay()]; }
  function uid(prefix) { return prefix + '-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e6).toString(36); }
  function payLabel(m) { return m === 'cash' ? 'نقدي' : m === 'card' ? 'بطاقة' : m === 'wallet' ? 'محفظة إلكترونية' : m === 'credit' ? 'آجل' : m; }
  function payIcon(m) { return m === 'cash' ? 'cash' : m === 'card' ? 'card' : m === 'wallet' ? 'wallet' : 'credit'; }

  // ---------------------------------------------------------------- data / storage
  var SEED_STOCK = [24, 60, 15, 9, 7, 18, 12, 35, 48, 25, null, 6, 80, 0, 31, 8, 10, 4, 14, 27, 3, 10, 8, 8, 19, 3, 50, 25, 7, 0, 11, null];

  function seedProducts() {
    var list = Array.isArray(window.ANFIELD_PRODUCTS) ? window.ANFIELD_PRODUCTS : [];
    return list.map(function (p, i) {
      var service = p.category === 'خدمات';
      return {
        id: p.id, name: p.name, sku: p.sku, unit: p.unit, barcode: p.barcode, brand: p.brand,
        category: p.category, cost: Number(p.cost) || 0, price: Number(p.price) || 0,
        min: Number(p.min) || 0, img: p.img || '', service: service,
        stock: service ? null : (SEED_STOCK[i] === undefined || SEED_STOCK[i] === null ? 20 : SEED_STOCK[i])
      };
    });
  }

  function buildInvoice(no, ts, specs, payMethod, customer, discountType, discountValue, cashReceived, products) {
    var items = specs.map(function (sp) {
      var p = products[sp[0]];
      return { id: p.id, name: p.name, sku: p.sku, unit: p.unit, img: p.img || '', price: p.price, cost: p.cost, qty: sp[1] };
    });
    var subtotal = round2(items.reduce(function (s, it) { return s + it.price * it.qty; }, 0));
    var discount = 0;
    if (discountType === 'percent') discount = round2(subtotal * (Number(discountValue) || 0) / 100);
    else if (discountType === 'amount') discount = round2(Number(discountValue) || 0);
    discount = Math.max(0, Math.min(subtotal, discount));
    var total = round2(subtotal - discount);
    var cost = round2(items.reduce(function (s, it) { return s + it.cost * it.qty; }, 0));
    var cash = payMethod === 'cash' ? round2(cashReceived) : total;
    return {
      id: 'inv-seed-' + no, number: 'INV-' + String(no).padStart(6, '0'), createdAt: ts,
      items: items, subtotal: subtotal, discount: discount, discountType: discountType || 'amount', discountValue: Number(discountValue) || 0,
      total: total, cost: cost, profit: round2(total - cost),
      payMethod: payMethod, cashReceived: cash, change: payMethod === 'cash' ? round2(cash - total) : 0,
      customerId: customer ? customer.id : '', customerName: customer ? customer.name : '',
      notes: '', status: 'completed', cancelledAt: null
    };
  }

  function createSeed() {
    var products = seedProducts();
    var now = Date.now();
    var ds = startOfDay(now);
    var customers = [
      { id: 'cus-0001', name: 'أحمد محمود', phone: '01001234567', balance: 0, points: 0, createdAt: ds - 86400000 * 40 },
      { id: 'cus-0002', name: 'منى عبد الله', phone: '01122334455', balance: 0, points: 0, createdAt: ds - 86400000 * 33 },
      { id: 'cus-0003', name: 'خالد حسن', phone: '01233445566', balance: 0, points: 0, createdAt: ds - 86400000 * 21 },
      { id: 'cus-0004', name: 'سارة علي', phone: '01555667788', balance: 0, points: 0, createdAt: ds - 86400000 * 9 }
    ];
    var t1 = ds + Math.floor((now - ds) * 0.35);
    var t2 = ds + Math.floor((now - ds) * 0.85);
    if (t2 < t1 + 60000) t2 = Math.min(now, t1 + 60000);
    var y1 = ds - 86400000 + 13 * 3600000;
    var y2 = ds - 86400000 + 17 * 3600000;
    var old1 = ds - 86400000 * 3 + 12 * 3600000;
    var old2 = ds - 86400000 * 5 + 16 * 3600000;
    var c1 = customers[0], c2 = customers[1], c4 = customers[3];
    var invoices = [
      buildInvoice(1330, t2, [[21, 1], [20, 1]], 'card', c1, 'amount', 50, 0, products),
      buildInvoice(1329, t1, [[0, 2], [11, 1], [12, 2], [14, 1]], 'cash', null, 'amount', 0, 600, products),
      buildInvoice(1328, y2, [[18, 2], [17, 1], [19, 2]], 'credit', c2, 'amount', 0, 0, products),
      buildInvoice(1327, y1, [[5, 1], [22, 2], [8, 1]], 'cash', c4, 'amount', 0, 600, products),
      buildInvoice(1326, old1, [[25, 1], [26, 2], [27, 2], [28, 1]], 'wallet', null, 'amount', 0, 0, products),
      buildInvoice(1325, old2, [[1, 2], [2, 3], [15, 2], [16, 1]], 'cash', null, 'amount', 0, 500, products)
    ];
    invoices.forEach(function (inv) {
      if (!inv.customerId) { return; }
      var cu = customers.filter(function (c) { return c.id === inv.customerId; })[0];
      if (!cu) { return; }
      cu.points += Math.floor(inv.total / 10);
      if (inv.payMethod === 'credit') cu.balance = round2(cu.balance + inv.total);
    });
    return {
      version: 1,
      settings: { storeName: 'متجر أنفيلد', storeSub: 'فرع التجربة التفاعلية', currency: 'ج.م', theme: 'dark', direction: 'rtl', voice: true, nextInvoiceNo: 1331 },
      products: products,
      customers: customers,
      invoices: invoices
    };
  }

  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeed();
      var d = JSON.parse(raw);
      if (!d || !Array.isArray(d.products) || !Array.isArray(d.invoices) || !Array.isArray(d.customers) || !d.settings) return createSeed();
      var def = { storeName: 'متجر أنفيلد', storeSub: 'فرع التجربة التفاعلية', currency: 'ج.م', theme: 'dark', direction: 'rtl', voice: true, nextInvoiceNo: 1001 };
      Object.keys(def).forEach(function (k) { if (d.settings[k] === undefined) d.settings[k] = def[k]; });
      if (!d.settings.nextInvoiceNo || d.settings.nextInvoiceNo < 1) d.settings.nextInvoiceNo = 1001;
      return d;
    } catch (e) {
      return createSeed();
    }
  }

  var saveFailed = false;
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
      saveFailed = false;
    } catch (e) {
      if (!saveFailed) { saveFailed = true; toast('تعذّر حفظ البيانات في المتصفح (المساحة ممتلئة)', 'warn'); }
    }
  }

  // ---------------------------------------------------------------- state
  var state = {
    data: null,
    route: 'dashboard',
    posQuery: '',
    posCategory: 'all',
    invQuery: '',
    invCategory: 'all',
    invoicesQuery: '',
    invoicesFilter: 'all',
    reportRange: '7d',
    cart: { items: [], customerId: '', discountType: 'percent', discountValue: '', payMethod: 'cash', cashReceived: '', notes: '' },
    deferredPrompt: null,
    isStandalone: false
  };

  var ROUTES = ['dashboard', 'pos', 'inventory', 'invoices', 'customers', 'reports', 'settings'];
  var PAGE_META = {
    dashboard: { title: 'لوحة التحكم', eyebrow: 'نظرة عامة' },
    pos: { title: 'نقطة البيع', eyebrow: 'البيع السريع' },
    inventory: { title: 'المخزون', eyebrow: 'إدارة الأصناف' },
    invoices: { title: 'الفواتير', eyebrow: 'سجل المبيعات' },
    customers: { title: 'العملاء', eyebrow: 'الحسابات والولاء' },
    reports: { title: 'التقارير', eyebrow: 'التحليلات' },
    settings: { title: 'الإعدادات', eyebrow: 'التخصيص والبيانات' }
  };

  // ---------------------------------------------------------------- toast / modal
  var toastTimer = null;
  function toast(msg, type) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'app-toast show' + (type ? ' ' + type : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = 'app-toast' + (type ? ' ' + type : ''); }, 2600);
  }

  function openModal(html) {
    var root = $('#modalRoot');
    root.innerHTML = html;
    document.body.classList.add('modal-open');
    setTimeout(function () {
      var f = root.querySelector('[data-autofocus]') || root.querySelector('input:not([type=hidden]), select, textarea');
      if (f && window.innerWidth > 760) { try { f.focus(); if (f.select && f.tagName === 'INPUT' && f.type !== 'number') f.select(); } catch (e) {} }
    }, 30);
  }
  function closeModal() {
    var root = $('#modalRoot');
    if (root) root.innerHTML = '';
    document.body.classList.remove('modal-open');
  }
  function modalShell(opts) {
    return '<div class="modal-backdrop" data-modal-backdrop="1"><div class="modal ' + (opts.cls || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title) + '">' +
      '<div class="modal-head"><div><h3>' + esc(opts.title) + '</h3>' + (opts.subtitle ? '<p>' + esc(opts.subtitle) + '</p>' : '') + '</div>' +
      '<button class="modal-close" type="button" data-action="close-modal" aria-label="إغلاق">×</button></div>' +
      (opts.body || '') + (opts.foot ? '<div class="modal-foot">' + opts.foot + '</div>' : '') + '</div></div>';
  }
  function confirmModal(o) {
    var foot = '<button class="btn btn-ghost btn-sm" type="button" data-action="close-modal">إلغاء</button>' +
      '<button class="btn ' + (o.danger ? 'btn-danger' : 'btn-gold') + ' btn-sm" type="button" data-action="' + o.action + '"' + (o.id ? ' data-id="' + esc(o.id) + '"' : '') + '>' + esc(o.btn || 'تأكيد') + '</button>';
    openModal(modalShell({ title: o.title, subtitle: o.subtitle || '', cls: 'modal-sm', body: '<div class="modal-body"><p style="font-size:12.5px;line-height:1.9;color:var(--mu);margin:0">' + esc(o.text) + '</p></div>', foot: foot }));
  }

  // ---------------------------------------------------------------- cart / products logic
  function prodById(id) {
    var l = state.data.products;
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  function prodImg(p) { return p && p.img ? PRODUCT_IMAGES + encodeURIComponent(p.img) + '.webp' : ''; }
  function prodThumb(p, cls) {
    if (p && p.img) return '<span class="' + (cls || 'list-thumb') + '"><img src="' + esc(prodImg(p)) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'"></span>';
    var ch = (p && p.name ? p.name.trim().charAt(0) : '؟');
    return '<span class="' + (cls || 'list-thumb') + '"><span class="prod-ph" style="font-size:14px">' + esc(ch) + '</span></span>';
  }
  function stockState(p) {
    if (p.service) return { cls: 'svc', label: 'خدمة', card: 'خدمة' };
    var s = Number(p.stock) || 0;
    if (s <= 0) return { cls: 'out', label: 'نفدت', card: 'نفدت' };
    if (s <= Number(p.min || 0)) return { cls: 'low', label: 'منخفض', card: 'منخفض · ' + s };
    return { cls: 'ok', label: 'متوفر', card: 'متوفر · ' + s };
  }
  function stockBadge(p) {
    var st = stockState(p);
    var text = st.cls === 'ok' ? 'متوفر (' + p.stock + ')' : st.cls === 'low' ? 'منخفض (' + p.stock + ')' : st.cls === 'out' ? 'نفدت الكمية' : 'خدمة';
    return '<span class="status-badge ' + st.cls + '">' + esc(text) + '</span>';
  }
  function lowStockList() {
    return state.data.products.filter(function (p) { return !p.service && (Number(p.stock) || 0) <= Number(p.min || 0); });
  }
  function cartQty(id) {
    var its = state.cart.items;
    for (var i = 0; i < its.length; i++) if (its[i].id === id) return its[i].qty;
    return 0;
  }
  function cartCount() { return state.cart.items.reduce(function (s, it) { return s + it.qty; }, 0); }
  function cartTotals() {
    var sub = 0, cost = 0;
    state.cart.items.forEach(function (it) {
      sub += it.price * it.qty;
      cost += it.cost * it.qty;
    });
    sub = round2(sub); cost = round2(cost);
    var raw = parseFloat(state.cart.discountValue) || 0;
    var disc = 0;
    if (state.cart.discountType === 'percent') disc = sub * Math.max(0, Math.min(100, raw)) / 100;
    else if (state.cart.discountType === 'amount') disc = Math.max(0, raw);
    disc = round2(Math.max(0, Math.min(sub, disc)));
    var total = round2(sub - disc);
    var cash = parseFloat(state.cart.cashReceived);
    var change = state.cart.payMethod === 'cash' && !isNaN(cash) ? round2(cash - total) : 0;
    return { sub: sub, discount: disc, total: total, cost: cost, profit: round2(total - cost), change: change, count: cartCount() };
  }

  function addToCart(id) {
    var p = prodById(id);
    if (!p) return;
    var st = stockState(p);
    if (!p.service && st.cls === 'out') { toast('هذا الصنف نفدت كميته من المخزون', 'warn'); return; }
    var its = state.cart.items, found = null;
    for (var i = 0; i < its.length; i++) if (its[i].id === id) { found = its[i]; break; }
    var nextQty = (found ? found.qty : 0) + 1;
    if (!p.service && nextQty > (Number(p.stock) || 0)) { toast('الكمية المتاحة من «' + p.name + '» هي ' + p.stock + ' فقط', 'warn'); return; }
    if (found) found.qty = nextQty;
    else its.push({ id: p.id, name: p.name, sku: p.sku, unit: p.unit, img: p.img || '', price: p.price, cost: p.cost, qty: 1, service: !!p.service });
    syncCart();
  }
  function changeQty(id, delta) {
    var its = state.cart.items;
    for (var i = 0; i < its.length; i++) {
      if (its[i].id === id) {
        var p = prodById(id);
        var max = p && !p.service ? (Number(p.stock) || 0) : Infinity;
        var q = its[i].qty + delta;
        if (q <= 0) { its.splice(i, 1); }
        else if (q > max) { toast('الكمية المتاحة ' + max + ' فقط', 'warn'); return; }
        else its[i].qty = q;
        break;
      }
    }
    syncCart();
  }
  function removeFromCart(id) {
    state.cart.items = state.cart.items.filter(function (it) { return it.id !== id; });
    syncCart();
  }
  function clearCartAll() {
    state.cart = { items: [], customerId: '', discountType: 'percent', discountValue: '', payMethod: 'cash', cashReceived: '', notes: '' };
    syncCart();
  }

  function showCartError(msg) {
    var el = $('#cartError');
    if (!el) { toast(msg, 'warn'); return; }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showCartError._t);
    showCartError._t = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  function checkout() {
    if (!state.cart.items.length) { showCartError('السلة فارغة — أضف أصنافاً أولاً'); return null; }
    var t = cartTotals();
    var pm = state.cart.payMethod;
    var cust = state.cart.customerId ? state.data.customers.filter(function (c) { return c.id === state.cart.customerId; })[0] : null;
    if (pm === 'credit' && !cust) { showCartError('اختر عميلاً أولاً لإتمام البيع الآجل'); return null; }
    if (pm === 'cash') {
      var cash = parseFloat(state.cart.cashReceived);
      if (isNaN(cash) || cash < 0) { showCartError('أدخل المبلغ المستلم من العميل'); return null; }
      if (cash + 0.001 < t.total) { showCartError('المبلغ المستلم أقل من الإجمالي المطلوب (' + fmtNum(t.total) + ' ' + cur() + ')'); return null; }
    }
    // stock re-check
    for (var i = 0; i < state.cart.items.length; i++) {
      var cIt = state.cart.items[i], p = prodById(cIt.id);
      if (!p) { showCartError('أحد الأصناف لم يعد متاحاً — احذفه من السلة'); return null; }
      if (!p.service && cIt.qty > (Number(p.stock) || 0)) { showCartError('الكمية المطلوبة من «' + p.name + '» أكبر من المخزون المتاح'); return null; }
    }
    var now = Date.now();
    var no = state.data.settings.nextInvoiceNo;
    var items = state.cart.items.map(function (it) {
      var p = prodById(it.id);
      return { id: p.id, name: p.name, sku: p.sku, unit: p.unit, img: p.img || '', price: p.price, cost: p.cost, qty: it.qty, service: !!p.service };
    });
    var total = t.total;
    var cashReceived = pm === 'cash' ? round2(parseFloat(state.cart.cashReceived)) : total;
    var inv = {
      id: uid('inv'), number: 'INV-' + String(no).padStart(6, '0'), createdAt: now, items: items,
      subtotal: t.sub, discount: t.discount, discountType: state.cart.discountType, discountValue: parseFloat(state.cart.discountValue) || 0,
      total: total, cost: t.cost, profit: t.profit, payMethod: pm, cashReceived: cashReceived,
      change: pm === 'cash' ? round2(cashReceived - total) : 0,
      customerId: cust ? cust.id : '', customerName: cust ? cust.name : '', notes: (state.cart.notes || '').trim(),
      status: 'completed', cancelledAt: null
    };
    // apply stock
    inv.items.forEach(function (it) {
      var p = prodById(it.id);
      if (p && !p.service) p.stock = Math.max(0, (Number(p.stock) || 0) - it.qty);
    });
    // apply customer
    if (cust) {
      cust.points = (Number(cust.points) || 0) + Math.floor(total / 10);
      if (pm === 'credit') cust.balance = round2((Number(cust.balance) || 0) + total);
    }
    state.data.invoices.unshift(inv);
    state.data.settings.nextInvoiceNo = no + 1;
    save();
    state.cart = { items: [], customerId: '', discountType: 'percent', discountValue: '', payMethod: 'cash', cashReceived: '', notes: '' };
    closeCart();
    syncCart();
    updateNav();
    speakSale(total);
    toast('تمت عملية البيع بنجاح — ' + inv.number, 'ok');
    openReceipt(inv.id);
    return inv;
  }

  function cancelInvoice(id) {
    var inv = state.data.invoices.filter(function (x) { return x.id === id; })[0];
    if (!inv || inv.status === 'cancelled') return;
    inv.status = 'cancelled';
    inv.cancelledAt = Date.now();
    inv.items.forEach(function (it) {
      var p = prodById(it.id);
      if (p && !p.service) p.stock = (Number(p.stock) || 0) + it.qty;
    });
    if (inv.customerId) {
      var c = state.data.customers.filter(function (x) { return x.id === inv.customerId; })[0];
      if (c) {
        c.points = Math.max(0, (Number(c.points) || 0) - Math.floor(inv.total / 10));
        if (inv.payMethod === 'credit') c.balance = round2(Math.max(0, (Number(c.balance) || 0) - inv.total));
      }
    }
    save();
    closeModal();
    render();
    toast('تم إلغاء الفاتورة ' + inv.number + ' وإرجاع الكميات للمخزون', 'ok');
  }

  function speakSale(total) {
    if (!state.data.settings.voice) return;
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      var msg = 'تمت عملية البيع بنجاح. الإجمالي ' + Math.round(total) + ' جنيه.';
      var u = new SpeechSynthesisUtterance(msg);
      u.lang = 'ar-EG';
      u.rate = 1;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  // ---------------------------------------------------------------- analytics
  function completedInvoices() {
    return state.data.invoices.filter(function (i) { return i.status === 'completed'; });
  }
  function rangeStart(range) {
    var now = Date.now(), ds = startOfDay(now);
    if (range === 'today') return ds;
    if (range === '7d') return ds - 86400000 * 6;
    if (range === '30d') return ds - 86400000 * 29;
    return 0;
  }
  function aggregate(invs) {
    var a = { revenue: 0, cost: 0, profit: 0, discounts: 0, count: invs.length, items: 0 };
    invs.forEach(function (i) {
      a.revenue += i.total; a.cost += i.cost || 0; a.profit += (i.profit !== undefined ? i.profit : i.total - (i.cost || 0)); a.discounts += i.discount || 0;
      (i.items || []).forEach(function (it) { a.items += it.qty; });
    });
    a.revenue = round2(a.revenue); a.cost = round2(a.cost); a.profit = round2(a.profit); a.discounts = round2(a.discounts);
    a.avg = a.count ? round2(a.revenue / a.count) : 0;
    return a;
  }
  function salesByDay(days) {
    var out = [], now = Date.now(), ds = startOfDay(now);
    var map = {};
    completedInvoices().forEach(function (inv) {
      var k = dayKey(inv.createdAt);
      map[k] = (map[k] || 0) + inv.total;
    });
    for (var i = days - 1; i >= 0; i--) {
      var ts = ds - 86400000 * i;
      out.push({ ts: ts, value: round2(map[dayKey(ts)] || 0), isToday: i === 0, label: i === 0 ? 'اليوم' : weekdayShort(ts) });
    }
    return out;
  }
  function payBreakdown(invs) {
    var methods = ['cash', 'card', 'wallet', 'credit'];
    var sums = { cash: 0, card: 0, wallet: 0, credit: 0 }, counts = { cash: 0, card: 0, wallet: 0, credit: 0 };
    invs.forEach(function (i) { if (sums[i.payMethod] === undefined) { sums[i.payMethod] = 0; counts[i.payMethod] = 0; } sums[i.payMethod] += i.total; counts[i.payMethod]++; });
    var total = invs.reduce(function (s, i) { return s + i.total; }, 0);
    return methods.map(function (m) {
      return { method: m, label: payLabel(m), value: round2(sums[m] || 0), count: counts[m] || 0, pct: total > 0 ? Math.round((sums[m] || 0) / total * 100) : 0 };
    });
  }
  function topProducts(invs, limit) {
    var map = {};
    invs.forEach(function (inv) {
      (inv.items || []).forEach(function (it) {
        if (!map[it.id]) map[it.id] = { id: it.id, name: it.name, img: it.img || '', qty: 0, revenue: 0, profit: 0 };
        map[it.id].qty += it.qty; map[it.id].revenue += it.price * it.qty; map[it.id].profit += (it.price - (it.cost || 0)) * it.qty;
      });
    });
    return Object.keys(map).map(function (k) { var x = map[k]; x.revenue = round2(x.revenue); x.profit = round2(x.profit); return x; })
      .sort(function (a, b) { return b.revenue - a.revenue; }).slice(0, limit || 5);
  }
  function categoryBreakdown(invs) {
    var map = {}, total = 0;
    invs.forEach(function (inv) {
      (inv.items || []).forEach(function (it) {
        var p = prodById(it.id);
        var cat = p ? p.category : 'أخرى';
        map[cat] = (map[cat] || 0) + it.price * it.qty;
        total += it.price * it.qty;
      });
    });
    return Object.keys(map).map(function (c) { return { category: c, value: round2(map[c]), pct: total > 0 ? Math.round(map[c] / total * 100) : 0 }; })
      .sort(function (a, b) { return b.value - a.value; });
  }
  function customerStats(cid) {
    var list = completedInvoices().filter(function (i) { return i.customerId === cid; });
    var spent = list.reduce(function (s, i) { return s + i.total; }, 0);
    return { count: list.length, spent: round2(spent) };
  }

  // ---------------------------------------------------------------- appearance / install
  function applyAppearance() {
    var s = state.data.settings;
    var html = document.documentElement;
    html.setAttribute('dir', s.direction === 'ltr' ? 'ltr' : 'rtl');
    html.setAttribute('data-theme', s.theme === 'light' ? 'light' : 'dark');
    html.setAttribute('lang', 'ar');
    var dl = $('#dirLabel'); if (dl) dl.textContent = s.direction === 'ltr' ? 'LTR' : 'RTL';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', s.theme === 'light' ? '#f4f0e8' : '#0a0b0d');
  }
  function toggleTheme() {
    state.data.settings.theme = state.data.settings.theme === 'light' ? 'dark' : 'light';
    save(); applyAppearance(); render();
  }
  function toggleDirection() {
    state.data.settings.direction = state.data.settings.direction === 'ltr' ? 'rtl' : 'ltr';
    save(); applyAppearance(); render();
  }
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function refreshInstallUI() {
    var standalone = isStandalone();
    state.isStandalone = standalone;
    var btn = $('#installBtn');
    if (btn) {
      btn.classList.toggle('hidden', standalone);
    }
    var st = $('#installStatus');
    if (st) {
      st.textContent = standalone ? 'التطبيق مثبّت ويعمل الآن كتطبيق مستقل ✓' : (state.deferredPrompt ? 'التثبيت الفوري متاح على هذا المتصفح' : 'يمكن تثبيت التطبيق من قائمة المتصفح أو من زر التثبيت');
    }
  }
  function triggerInstall() {
    if (isStandalone()) { toast('التطبيق مثبّت بالفعل على جهازك', 'ok'); return; }
    if (state.deferredPrompt) {
      var ev = state.deferredPrompt;
      state.deferredPrompt = null;
      try {
        var pr = ev.prompt();
        if (pr && pr.catch) pr.catch(function () { showInstallHelp(); });
      } catch (err) {
        showInstallHelp();
        return;
      }
      if (ev.userChoice && ev.userChoice.then) {
        ev.userChoice.then(function (choice) {
          if (choice && choice.outcome === 'accepted') toast('تم قبول التثبيت — استمتع بالتطبيق', 'ok');
          refreshInstallUI();
        }).catch(function () {});
      }
      return;
    }
    showInstallHelp();
  }
  function showInstallHelp() {
    var ua = navigator.userAgent || '';
    var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var isAndroid = /Android/i.test(ua);
    var body;
    if (isIOS) {
      body = '<ol class="install-steps">' +
        '<li><span class="n">1</span><span>افتح التجربة في متصفح <b>Safari</b> على الآيفون أو الآيباد.</span></li>' +
        '<li><span class="n">2</span><span>اضغط زر المشاركة <b>Share</b> ' + ic('share') + ' في شريط Safari.</span></li>' +
        '<li><span class="n">3</span><span>اختر <b>«إضافة إلى الشاشة الرئيسية»</b> ثم اضغط <b>«إضافة»</b>.</span></li>' +
        '<li><span class="n">4</span><span>سيظهر تطبيق Anfield POS بأيقونته على شاشتك الرئيسية ويعمل دون إنترنت.</span></li>' +
        '</ol>';
    } else if (isAndroid) {
      body = '<ol class="install-steps">' +
        '<li><span class="n">1</span><span>من متصفح <b>Chrome</b> اضغط قائمة النقاط الثلاث <b>⋮</b> أعلى الشاشة.</span></li>' +
        '<li><span class="n">2</span><span>اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</span></li>' +
        '<li><span class="n">3</span><span>اضغط <b>«تثبيت»</b> — ستظهر أيقونة Anfield POS مع بقية تطبيقاتك.</span></li>' +
        '<li><span class="n">4</span><span>افتح التطبيق من الشاشة الرئيسية ليعمل بملء الشاشة ودون إنترنت.</span></li>' +
        '</ol>';
    } else {
      body = '<ol class="install-steps">' +
        '<li><span class="n">1</span><span>في <b>Chrome</b> أو <b>Edge</b> على الكمبيوتر: انظر إلى شريط العنوان واضغط أيقونة <b>التثبيت</b> (شاشة صغيرة مع سهم) أو من قائمة المتصفح <b>⋮</b>.</span></li>' +
        '<li><span class="n">2</span><span>اختر <b>«تثبيت Anfield POS»</b> / <b>Install app</b> ثم اضغط <b>«تثبيت»</b>.</span></li>' +
        '<li><span class="n">3</span><span>سيفتح التطبيق في نافذة مستقلة، ويمكنك تثبيته في قائمة ابدأ أو شريط المهام.</span></li>' +
        '<li><span class="n">4</span><span>أو اضغط <span class="btn btn-gold btn-sm" style="pointer-events:none">تثبيت الآن</span> إن كان الخيار متاحاً في متصفحك.</span></li>' +
        '</ol>';
    }
    var foot = '<button class="btn btn-ghost btn-sm" type="button" data-action="close-modal">لاحقاً</button>' +
      '<button class="btn btn-gold btn-sm" type="button" data-action="install-now">' + ic('download') + ' تثبيت الآن</button>';
    openModal(modalShell({ title: 'تثبيت التطبيق على جهازك', subtitle: 'تجربة Anfield POS تعمل كتطبيق (PWA) يعمل دون إنترنت', body: '<div class="modal-body">' + body + '<div class="smart-note" style="margin-top:14px;background:var(--ok-soft);border:1px solid rgba(79,192,141,.24);border-radius:12px;padding:10px 12px;display:flex;gap:9px;font-size:11.5px;line-height:1.8;color:var(--mu)"><span>' + 'ملاحظة: إن لم يظهر خيار التثبيت فالمتصفح لا يدعمه حالياً — يمكنك استخدام التطبيق مباشرة من المتصفح، أو تجربة مثبّت Windows الكامل من صفحة الموقع.' + '</span></div></div>', foot: foot }));
  }

  function buildPrintHTML(inv) {
    var s = state.data.settings;
    var rows = inv.items.map(function (it) {
      return '<tr><td>' + esc(it.name) + '<span style="display:block;font-size:9px;color:#555">' + esc(it.sku || '') + '</span></td><td class="num">' + it.qty + '</td><td class="num">' + fmtNum(it.price) + '</td><td class="num">' + fmtNum(it.price * it.qty) + '</td></tr>';
    }).join('');
    return '<div class="p-head"><b>' + esc(s.storeName) + '</b><span>' + esc(s.storeSub || '') + '</span></div>' +
      (inv.status === 'cancelled' ? '<div class="p-cancel">فاتورة ملغاة</div>' : '') +
      '<div class="p-meta"><div><span>رقم الفاتورة</span><b>' + esc(inv.number) + '</b></div><div><span>التاريخ</span><b>' + esc(fmtDateTime(inv.createdAt)) + '</b></div>' +
      '<div><span>العميل</span><b>' + esc(inv.customerName || 'عميل نقدي') + '</b></div><div><span>طريقة الدفع</span><b>' + esc(payLabel(inv.payMethod)) + '</b></div></div>' +
      '<table><thead><tr><th>الصنف</th><th class="num">الكمية</th><th class="num">السعر</th><th class="num">الإجمالي</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="p-totals"><div><span>المجموع</span><b>' + fmtNum(inv.subtotal) + ' ' + esc(s.currency) + '</b></div>' +
      (inv.discount > 0 ? '<div><span>الخصم</span><b>- ' + fmtNum(inv.discount) + ' ' + esc(s.currency) + '</b></div>' : '') +
      '<div class="grand"><span>الإجمالي المطلوب</span><b>' + fmtNum(inv.total) + ' ' + esc(s.currency) + '</b></div>' +
      (inv.payMethod === 'cash' ? '<div><span>المستلم</span><b>' + fmtNum(inv.cashReceived) + ' ' + esc(s.currency) + '</b></div><div><span>الباقي</span><b>' + fmtNum(inv.change) + ' ' + esc(s.currency) + '</b></div>' : '') +
      '</div><div class="p-foot">شكراً لتعاملكم معنا — ' + esc(s.storeName) + '<br>نسخة تجريبية من Anfield POS</div>';
  }
  function printInvoice(id) {
    var inv = state.data.invoices.filter(function (x) { return x.id === id; })[0];
    if (!inv) return;
    var pa = $('#printArea');
    pa.innerHTML = buildPrintHTML(inv);
    try { window.print(); } catch (e) { toast('تعذّر فتح نافذة الطباعة', 'warn'); }
  }

  // ---------------------------------------------------------------- shared view pieces
  function kpiCard(icon, color, label, value, hint) {
    return '<div class="kpi"><div class="kpi-top"><span class="kpi-label">' + esc(label) + '</span><span class="kpi-ico c-' + color + '">' + ic(icon) + '</span></div>' +
      '<div class="kpi-val num">' + value + '</div>' + (hint ? '<div class="kpi-hint">' + hint + '</div>' : '') + '</div>';
  }
  function barChartHTML(days) {
    var max = 0;
    days.forEach(function (d) { if (d.value > max) max = d.value; });
    var cols = days.map(function (d) {
      var px = max > 0 && d.value > 0 ? Math.max(8, Math.round(d.value / max * 128)) : 4;
      return '<div class="bar-col' + (d.isToday ? ' today' : '') + '" title="' + esc(d.label + ': ' + fmtNum(d.value) + ' ' + cur()) + '">' +
        '<span class="bar-val">' + (d.value > 0 ? fmtNum(d.value) : '') + '</span>' +
        '<div class="bar-wrap"><div class="bar' + (d.isToday ? ' today' : '') + '" style="height:' + px + 'px' + (d.value > 0 ? '' : ';opacity:.35') + '"></div></div>' +
        '<span class="bar-label">' + esc(d.label) + '</span></div>';
    }).join('');
    return '<div class="bar-chart">' + cols + '</div>';
  }
  function payListHTML(invs) {
    var rows = payBreakdown(invs);
    var any = rows.some(function (r) { return r.value > 0; });
    if (!any) return '<div class="empty-state" style="padding:22px 10px"><b>لا توجد مدفوعات بعد</b><p>ستظهر توزيعة طرق الدفع هنا بعد أول عملية بيع.</p></div>';
    return '<div class="pay-list">' + rows.map(function (r) {
      var cls = r.method === 'cash' ? '' : r.method === 'card' ? ' blue' : r.method === 'wallet' ? ' ok' : ' red';
      return '<div class="pay-row"><div class="pay-info"><span>' + ic(payIcon(r.method)) + ' ' + esc(r.label) + ' <small style="color:var(--dim)">(' + r.count + ')</small></span><b>' + money(r.value) + ' · ' + r.pct + '%</b></div>' +
        '<div class="progress' + cls + '"><i style="width:' + Math.max(2, r.pct) + '%"></i></div></div>';
    }).join('') + '</div>';
  }
  function topListHTML(items, emptyText) {
    if (!items.length) return '<div class="empty-state" style="padding:22px 10px"><b>لا توجد مبيعات بعد</b><p>' + esc(emptyText || 'ابدأ عملية بيع من نقطة البيع لتظهر الأصناف الأكثر مبيعاً.') + '</p></div>';
    return '<div class="list">' + items.map(function (it, i) {
      var p = prodById(it.id) || { id: it.id, name: it.name, img: it.img };
      return '<div class="list-row"><span class="top-rank">' + (i + 1) + '</span>' + prodThumb(p, 'list-thumb sm') +
        '<div class="list-main"><b>' + esc(it.name) + '</b><span>' + fmtInt(it.qty) + ' وحدة مباعة</span></div>' +
        '<div class="list-side"><b>' + fmtNum(it.revenue) + ' ' + esc(cur()) + '</b><span>الربح ' + fmtNum(it.profit) + '</span></div></div>';
    }).join('') + '</div>';
  }
  function invoiceStatusPill(inv) {
    return inv.status === 'cancelled' ? '<span class="status-badge out">ملغاة</span>' : '<span class="status-badge ok">مكتملة</span>';
  }
  function invoiceRowHTML(inv) {
    var payCls = inv.payMethod === 'cash' ? 'gold' : inv.payMethod === 'card' ? 'blue' : inv.payMethod === 'wallet' ? 'ok' : 'warn';
    return '<tr class="clickable" data-action="view-invoice" data-id="' + esc(inv.id) + '">' +
      '<td><b class="num" style="font-weight:600;font-size:11.5px">' + esc(inv.number) + '</b></td>' +
      '<td><span style="white-space:nowrap;font-size:11.5px">' + esc(fmtDate(inv.createdAt)) + ' <small style="color:var(--dim)">' + esc(fmtTime(inv.createdAt)) + '</small></span></td>' +
      '<td><span class="hide-sm" style="font-size:11.5px">' + esc(inv.customerName || 'عميل نقدي') + '</span><span class="only-mobile" style="font-size:11.5px">' + esc(inv.customerName || 'عميل نقدي') + '</span></td>' +
      '<td><span class="pill ' + payCls + '">' + esc(payLabel(inv.payMethod)) + '</span></td>' +
      '<td>' + invoiceStatusPill(inv) + '</td>' +
      '<td class="num" style="font-weight:700;color:' + (inv.status === 'cancelled' ? 'var(--dim)' : 'var(--gold2)') + ';text-decoration:' + (inv.status === 'cancelled' ? 'line-through' : 'none') + '">' + fmtNum(inv.total) + ' ' + esc(cur()) + '</td>' +
      '</tr>';
  }

  // ---------------------------------------------------------------- dashboard
  function viewDashboard() {
    var now = Date.now(), ds = startOfDay(now);
    var comp = completedInvoices();
    var today = comp.filter(function (i) { return i.createdAt >= ds; });
    var yesterday = comp.filter(function (i) { return i.createdAt >= ds - 86400000 && i.createdAt < ds; });
    var tAgg = aggregate(today), yAgg = aggregate(yesterday);
    var diffPct = yAgg.revenue > 0 ? Math.round((tAgg.revenue - yAgg.revenue) / yAgg.revenue * 100) : (tAgg.revenue > 0 ? 100 : 0);
    var diffHtml = yAgg.revenue > 0 || tAgg.revenue > 0
      ? '<b class="' + (diffPct < 0 ? 'down' : '') + '">' + (diffPct > 0 ? '▲ +' : diffPct < 0 ? '▼ ' : '') + diffPct + '%</b> مقارنة بالأمس'
      : 'لا مبيعات بالأمس للمقارنة';
    var low = lowStockList();
    var outCount = low.filter(function (p) { return !p.service && (Number(p.stock) || 0) <= 0; }).length;
    var margin = tAgg.revenue > 0 ? Math.round(tAgg.profit / tAgg.revenue * 100) : 0;
    var days = salesByDay(7);
    var last7 = comp.filter(function (i) { return i.createdAt >= ds - 86400000 * 6; });
    var top = topProducts(last7, 5);
    var recent = state.data.invoices.slice().sort(function (a, b) { return b.createdAt - a.createdAt; }).slice(0, 5);
    var html = '' +
      '<div class="page-intro"><div><h2>أهلاً بك في ' + esc(state.data.settings.storeName) + '</h2><p>ملخص سريع لأداء متجرك اليوم — ' + esc(WEEKDAYS[new Date(now).getDay()]) + ' ' + esc(fmtDate(now)) + '</p></div>' +
      '<div class="page-actions"><button class="btn btn-ghost btn-sm" type="button" data-route="reports">' + ic('chart') + ' التقارير</button><button class="btn btn-gold btn-sm" type="button" data-route="pos">' + ic('cart') + ' نقطة البيع</button></div></div>' +
      '<div class="kpi-grid">' +
      kpiCard('money', 'gold', 'مبيعات اليوم', fmtNum(tAgg.revenue) + ' <small style="font-size:11px;font-weight:500;color:var(--mu)">' + esc(cur()) + '</small>', diffHtml) +
      kpiCard('receipt', 'blue', 'فواتير اليوم', fmtInt(tAgg.count), 'متوسط الفاتورة ' + fmtNum(tAgg.avg) + ' ' + esc(cur())) +
      kpiCard('trend', 'ok', 'أرباح اليوم', fmtNum(tAgg.profit) + ' <small style="font-size:11px;font-weight:500;color:var(--mu)">' + esc(cur()) + '</small>', 'هامش الربح ' + margin + '% من المبيعات') +
      kpiCard('alert', low.length ? 'warn' : 'ok', 'تنبيهات المخزون', fmtInt(low.length), outCount ? 'منها <b class="down">' + outCount + '</b> صنف نفدت كميته' : 'جميع الأصناف بمستويات جيدة') +
      '</div>' +
      '<div class="dash-grid">' +
      '<div class="card pad"><div class="card-head"><div><h3>مبيعات آخر 7 أيام</h3><p>إجمالي المبيعات المكتملة يومياً</p></div><span class="pill gold">' + fmtNum(days.reduce(function (s, d) { return s + d.value; }, 0)) + ' ' + esc(cur()) + '</span></div>' + barChartHTML(days) + '</div>' +
      '<div class="card pad"><div class="card-head"><div><h3>طرق الدفع اليوم</h3><p>توزيعة تحصيلات اليوم</p></div><span class="pill muted">' + fmtInt(today.length) + ' فاتورة</span></div>' + payListHTML(today) + '</div>' +
      '</div>' +
      '<div class="dash-grid equal">' +
      '<div class="card pad"><div class="card-head"><div><h3>الأكثر مبيعاً</h3><p>خلال آخر 7 أيام</p></div><button class="link-btn" type="button" data-route="reports">التفاصيل</button></div>' + topListHTML(top) + '</div>' +
      '<div class="card pad"><div class="card-head"><div><h3>أحدث الفواتير</h3><p>آخر 5 عمليات بيع</p></div><button class="link-btn" type="button" data-route="invoices">كل الفواتير</button></div>' +
      (recent.length ? '<div class="list">' + recent.map(function (inv) {
        return '<button class="list-row" type="button" data-action="view-invoice" data-id="' + esc(inv.id) + '">' +
          '<span class="list-thumb sm" style="color:var(--gold2)">' + ic('receipt') + '</span>' +
          '<div class="list-main"><b class="num" style="text-align:start">' + esc(inv.number) + '</b><span>' + esc(inv.customerName || 'عميل نقدي') + ' · ' + esc(fmtTime(inv.createdAt)) + ' · ' + esc(payLabel(inv.payMethod)) + '</span></div>' +
          '<div class="list-side"><b>' + fmtNum(inv.total) + ' ' + esc(cur()) + '</b><span>' + (inv.status === 'cancelled' ? 'ملغاة' : 'مكتملة') + '</span></div></button>';
      }).join('') + '</div>' : '<div class="empty-state" style="padding:24px 10px"><b>لا توجد فواتير بعد</b><p>ابدأ أول عملية بيع من نقطة البيع.</p></div>') +
      '</div></div>' +
      (low.length ? '<div class="card pad section-gap"><div class="card-head"><div><h3>أصناف تحتاج انتباهك</h3><p>أصناف وصلت إلى الحد الأدنى أو نفدت من المخزون</p></div><button class="link-btn" type="button" data-route="inventory">إدارة المخزون</button></div>' +
        '<div class="low-grid">' + low.map(function (p) {
          var out = (Number(p.stock) || 0) <= 0;
          return '<span class="low-chip' + (out ? ' out' : '') + '">' + esc(p.name) + ' <b>' + (out ? 'نفدت' : p.stock + ' / ' + p.min) + '</b></span>';
        }).join('') + '</div></div>' : '');
    return html;
  }

  // ---------------------------------------------------------------- POS
  function viewPos() {
    var cats = [];
    state.data.products.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
    var chips = '<button class="chip' + (state.posCategory === 'all' ? ' active' : '') + '" type="button" data-action="pos-category" data-cat="all">الكل</button>' +
      cats.map(function (c) { return '<button class="chip' + (state.posCategory === c ? ' active' : '') + '" type="button" data-action="pos-category" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
    var custOpts = '<option value="">عميل نقدي (بدون حساب)</option>' + state.data.customers.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (state.cart.customerId === c.id ? ' selected' : '') + '>' + esc(c.name) + (c.balance > 0 ? ' — عليه ' + fmtNum(c.balance) + ' ' + esc(cur()) : '') + '</option>';
    }).join('');
    var payBtns = [['cash', 'نقدي', 'cash'], ['card', 'بطاقة', 'card'], ['wallet', 'محفظة', 'wallet'], ['credit', 'آجل', 'credit']].map(function (m) {
      return '<button class="pay-btn' + (state.cart.payMethod === m[0] ? ' active' : '') + '" type="button" data-action="pay-method" data-method="' + m[0] + '">' + ic(m[2]) + '<span>' + m[1] + '</span></button>';
    }).join('');
    return '' +
      '<div class="pos-layout">' +
      '<section class="card pos-browser">' +
      '<div class="pos-search' + (state.posQuery ? ' has-value' : '') + '" id="posSearchWrap">' + ic('search') +
      '<input id="posSearch" type="search" autocomplete="off" placeholder="ابحث بالاسم أو SKU أو الباركود…" value="' + esc(state.posQuery) + '" aria-label="بحث عن صنف">' +
      '<button class="clear-search" type="button" data-action="clear-search" aria-label="مسح البحث">×</button></div>' +
      '<div class="chips" id="posChips">' + chips + '</div>' +
      '<div class="pos-meta"><span id="posCount"></span><span>اضغط على الصنف لإضافته إلى السلة</span></div>' +
      '<div class="pos-grid" id="posGrid"></div>' +
      '</section>' +
      '<aside class="cart-panel card" id="cartPanel" aria-label="سلة البيع">' +
      '<div class="cart-head"><h3>' + ic('cart') + ' سلة البيع <span id="cartCountPill">0</span></h3>' +
      '<div class="cart-head-right"><button class="link-btn muted" type="button" data-action="clear-cart">تفريغ السلة</button>' +
      '<button class="icon-btn sm cart-close" type="button" data-action="close-cart" aria-label="إغلاق السلة">×</button></div></div>' +
      '<div class="cart-items" id="cartItems"></div>' +
      '<div class="cart-foot">' +
      '<div class="cart-field"><label for="cartCustomer">العميل</label><select id="cartCustomer" data-cart-field="customerId">' + custOpts + '</select><div class="cart-hint" id="cartCustHint"></div></div>' +
      '<div class="cart-field"><label>طريقة الدفع</label><div class="pay-methods" id="payMethods">' + payBtns + '</div></div>' +
      '<div class="cart-row2">' +
      '<div class="cart-field"><label for="cartDiscountType">نوع الخصم</label><select id="cartDiscountType" data-cart-field="discountType">' +
      '<option value="percent"' + (state.cart.discountType === 'percent' ? ' selected' : '') + '>نسبة %</option>' +
      '<option value="amount"' + (state.cart.discountType === 'amount' ? ' selected' : '') + '>مبلغ ثابت</option></select></div>' +
      '<div class="cart-field"><label for="cartDiscountValue">قيمة الخصم</label><input id="cartDiscountValue" data-cart-field="discountValue" type="number" min="0" step="0.5" inputmode="decimal" placeholder="0" value="' + esc(state.cart.discountValue) + '"></div>' +
      '</div>' +
      '<div class="cart-field' + (state.cart.payMethod === 'cash' ? '' : ' hidden') + '" id="cashField"><label for="cartCash">المبلغ المستلم من العميل</label><input id="cartCash" data-cart-field="cashReceived" type="number" min="0" step="1" inputmode="decimal" placeholder="0.00" value="' + esc(state.cart.cashReceived) + '"></div>' +
      '<div id="cartTotals"></div>' +
      '<div class="cart-error" id="cartError" role="alert"></div>' +
      '<button class="btn btn-gold btn-lg btn-block" type="button" data-action="checkout" id="checkoutBtn">' + ic('check') + ' إتمام البيع وطباعة الفاتورة</button>' +
      '<div class="cart-hint" style="text-align:center">الفاتورة تُحفظ محلياً في متصفحك — بدون إنترنت</div>' +
      '</div></aside>' +
      '</div>';
  }

  function cartThumb(it) {
    var p = { name: it.name, img: it.img };
    return prodThumb(p, 'ci-thumb');
  }
  function cartItemsHTML() {
    if (!state.cart.items.length) {
      return '<div class="cart-empty">' + ic('cart') + '<b style="color:var(--tx);font-size:13px">السلة فارغة</b><span>اضغط على أي صنف من القائمة لإضافته إلى الفاتورة</span></div>';
    }
    return state.cart.items.map(function (it) {
      return '<div class="cart-item">' + cartThumb(it) +
        '<div class="ci-info"><div class="ci-name">' + esc(it.name) + '</div><div class="ci-price">' + fmtNum(it.price) + ' × ' + it.qty + ' = ' + fmtNum(it.price * it.qty) + '</div></div>' +
        '<div class="qty-ctrl"><button class="qty-btn" type="button" data-action="qty-dec" data-id="' + esc(it.id) + '" aria-label="تقليل">−</button><b>' + it.qty + '</b><button class="qty-btn" type="button" data-action="qty-inc" data-id="' + esc(it.id) + '" aria-label="زيادة">+</button></div>' +
        '<div class="ci-side"><b class="ci-total">' + fmtNum(it.price * it.qty) + '</b><button class="ci-remove" type="button" data-action="remove-item" data-id="' + esc(it.id) + '" aria-label="حذف الصنف">' + ic('trash') + '</button></div></div>';
    }).join('');
  }
  function cartTotalsHTML(t) {
    var pm = state.cart.payMethod;
    var h = '<div class="totals">' +
      '<div class="trow"><span>عدد القطع</span><b>' + fmtInt(t.count) + '</b></div>' +
      '<div class="trow"><span>المجموع الفرعي</span><b>' + fmtNum(t.sub) + ' ' + esc(cur()) + '</b></div>';
    if (t.discount > 0) h += '<div class="trow" style="color:var(--ok)"><span>الخصم المطبّق</span><b style="color:var(--ok)">- ' + fmtNum(t.discount) + ' ' + esc(cur()) + '</b></div>';
    h += '<div class="grand"><span>الإجمالي المطلوب</span><b>' + fmtNum(t.total) + ' ' + esc(cur()) + '</b></div>';
    if (pm === 'cash' && state.cart.cashReceived !== '' && !isNaN(parseFloat(state.cart.cashReceived))) {
      var cash = parseFloat(state.cart.cashReceived);
      if (cash >= t.total) h += '<div class="change"><span>الباقي للعميل</span><b>' + fmtNum(cash - t.total) + ' ' + esc(cur()) + '</b></div>';
      else if (t.count > 0) h += '<div class="change" style="color:var(--red)"><span>المبلغ المتبقي</span><b style="color:var(--red)">' + fmtNum(t.total - cash) + ' ' + esc(cur()) + '</b></div>';
    }
    h += '</div>';
    return h;
  }
  function syncCart() {
    var count = cartCount();
    var t = cartTotals();
    var items = $('#cartItems');
    if (items) {
      items.innerHTML = cartItemsHTML();
      $('#cartCountPill').textContent = fmtInt(count);
      $('#cartTotals').innerHTML = cartTotalsHTML(t);
      var pm = state.cart.payMethod;
      $$('#payMethods .pay-btn').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-method') === pm); });
      var cf = $('#cashField'); if (cf) cf.classList.toggle('hidden', pm !== 'cash');
      var sel = $('#cartCustomer'); if (sel && sel.value !== (state.cart.customerId || '')) sel.value = state.cart.customerId || '';
      var dt = $('#cartDiscountType'); if (dt) dt.value = state.cart.discountType;
      var hint = $('#cartCustHint');
      if (hint) {
        var c = state.cart.customerId ? state.data.customers.filter(function (x) { return x.id === state.cart.customerId; })[0] : null;
        hint.textContent = c ? ('رصيد آجل: ' + fmtNum(c.balance) + ' ' + cur() + ' · نقاط الولاء: ' + fmtInt(c.points)) : 'اختر عميلاً لتسجيل الفاتورة في حسابه وإضافة نقاط ولاء.';
      }
    }
    $$('[data-cart-qty]').forEach(function (el) {
      var q = cartQty(el.getAttribute('data-cart-qty'));
      el.style.display = q > 0 ? 'flex' : 'none';
      el.textContent = q;
    });
    var fab = $('#cartFab');
    if (fab) {
      $('#fabCount').textContent = count;
      $('#fabTotal').textContent = fmtNum(t.total) + ' ' + cur();
      var open = document.body.classList.contains('cart-open');
      fab.classList.toggle('show', state.route === 'pos' && count > 0 && !open);
    }
    updateNavBadges();
  }
  function openCart() {
    if (state.route !== 'pos') return;
    document.body.classList.add('cart-open');
    var p = $('#cartPanel'); if (p) p.classList.add('open');
    var b = $('#cartBackdrop'); if (b) b.classList.add('open');
    var fab = $('#cartFab'); if (fab) fab.classList.remove('show');
  }
  function closeCart() {
    document.body.classList.remove('cart-open');
    var p = $('#cartPanel'); if (p) p.classList.remove('open');
    var b = $('#cartBackdrop'); if (b) b.classList.remove('open');
    var fab = $('#cartFab');
    if (fab) fab.classList.toggle('show', state.route === 'pos' && cartCount() > 0);
  }
  function renderPosGrid() {
    var grid = $('#posGrid');
    if (!grid) return;
    var q = (state.posQuery || '').trim().toLowerCase();
    var cat = state.posCategory;
    var list = state.data.products.filter(function (p) {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      return [p.name, p.sku, p.barcode, p.brand, p.category].join(' ').toLowerCase().indexOf(q) >= 0;
    });
    var countEl = $('#posCount');
    if (countEl) countEl.textContent = 'عرض ' + fmtInt(list.length) + ' من ' + fmtInt(state.data.products.length) + ' صنف';
    if (!list.length) {
      grid.innerHTML = '<div class="pos-empty"><b>لا توجد نتائج مطابقة</b>جرّب كلمة بحث أخرى أو اختر تصنيفاً مختلفاً.</div>';
      return;
    }
    grid.innerHTML = list.map(function (p) {
      var st = stockState(p);
      var disabled = !p.service && (Number(p.stock) || 0) <= 0;
      var qty = cartQty(p.id);
      var imgHtml = p.img ? '<img class="prod-img" src="' + esc(prodImg(p)) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' : '<span class="prod-ph">' + esc(p.name.charAt(0)) + '</span>';
      return '<button type="button" class="prod-card' + (disabled ? ' disabled' : '') + '" data-action="add-to-cart" data-id="' + esc(p.id) + '" aria-label="' + esc(p.name) + '">' +
        '<div class="prod-img-wrap">' + imgHtml +
        '<span class="prod-stock' + (st.cls === 'ok' ? '' : ' ' + st.cls) + '">' + esc(st.card) + '</span>' +
        '<span class="prod-cart-count" data-cart-qty="' + esc(p.id) + '" style="display:' + (qty > 0 ? 'flex' : 'none') + '">' + qty + '</span></div>' +
        '<div class="prod-info"><div class="prod-name">' + esc(p.name) + '</div>' +
        '<div class="prod-sku">' + esc(p.sku) + ' · ' + esc(p.brand || p.category) + '</div>' +
        '<div class="prod-price-row"><span class="prod-price">' + fmtNum(p.price) + ' ' + esc(cur()) + '</span><span class="prod-add">' + ic('plus') + '</span></div></div></button>';
    }).join('');
  }

  // ---------------------------------------------------------------- inventory
  function viewInventory() {
    var all = state.data.products;
    var low = all.filter(function (p) { return !p.service && (Number(p.stock) || 0) > 0 && (Number(p.stock) || 0) <= Number(p.min || 0); }).length;
    var out = all.filter(function (p) { return !p.service && (Number(p.stock) || 0) <= 0; }).length;
    var value = all.reduce(function (s, p) { return s + (p.service ? 0 : (Number(p.stock) || 0) * (Number(p.cost) || 0)); }, 0);
    var cats = [];
    all.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
    var opts = '<option value="all">كل التصنيفات</option>' + cats.map(function (c) { return '<option value="' + esc(c) + '"' + (state.invCategory === c ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('');
    return '<div class="page-intro"><div><h2>إدارة المخزون</h2><p>' + fmtInt(all.length) + ' صنفاً مسجلاً — تابع الكميات والأسعار وحدود إعادة الطلب.</p></div>' +
      '<div class="page-actions"><button class="btn btn-gold btn-sm" type="button" data-action="new-product">' + ic('plus') + ' إضافة صنف جديد</button></div></div>' +
      '<div class="mini-stats">' +
      '<div class="mini-stat"><span>إجمالي الأصناف</span><b>' + fmtInt(all.length) + '</b></div>' +
      '<div class="mini-stat"><span>أصناف منخفضة</span><b style="color:var(--warn)">' + fmtInt(low) + '</b></div>' +
      '<div class="mini-stat"><span>أصناف نفدت</span><b style="color:var(--red)">' + fmtInt(out) + '</b></div>' +
      '<div class="mini-stat"><span>قيمة المخزون (تكلفة)</span><b>' + fmtNum(value) + ' <small>' + esc(cur()) + '</small></b></div></div>' +
      '<div class="card">' +
      '<div class="toolbar"><div class="search-inline">' + ic('search') + '<input id="invSearch" type="search" autocomplete="off" placeholder="ابحث بالاسم أو SKU أو الباركود…" value="' + esc(state.invQuery) + '" aria-label="بحث في المخزون"></div>' +
      '<select id="invCategory" class="filter-select" aria-label="تصفية التصنيف">' + opts + '</select>' +
      '<span class="pill muted" id="invCount" style="margin-inline-start:auto"></span></div>' +
      '<div class="table-wrap"><table class="data"><thead><tr><th>الصنف</th><th>التصنيف</th><th>سعر البيع</th><th class="hide-sm">التكلفة</th><th>المخزون</th><th>الحالة</th><th style="text-align:end">إجراءات</th></tr></thead><tbody id="invTbody"></tbody></table></div>' +
      '</div>';
  }
  function renderInventoryTable() {
    var tb = $('#invTbody');
    if (!tb) return;
    var q = (state.invQuery || '').trim().toLowerCase();
    var cat = state.invCategory;
    var list = state.data.products.filter(function (p) {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      return [p.name, p.sku, p.barcode, p.brand, p.category].join(' ').toLowerCase().indexOf(q) >= 0;
    });
    var ce = $('#invCount'); if (ce) ce.textContent = fmtInt(list.length) + ' صنف';
    if (!list.length) {
      tb.innerHTML = '<tr><td colspan="7"><div class="empty-state"><div class="es-ico">' + ic('box') + '</div><b>لا توجد أصناف مطابقة</b><p>جرّب تعديل البحث أو التصنيف، أو أضف صنفاً جديداً.</p></div></td></tr>';
      return;
    }
    tb.innerHTML = list.map(function (p) {
      return '<tr>' +
        '<td><div class="prod-cell">' + prodThumb(p, 'list-thumb sm') + '<div><b>' + esc(p.name) + '</b><span>' + esc(p.sku) + (p.brand ? ' · ' + esc(p.brand) : '') + '</span></div></div></td>' +
        '<td><span class="pill muted">' + esc(p.category) + '</span></td>' +
        '<td class="num" style="font-weight:600;color:var(--gold2)">' + fmtNum(p.price) + ' ' + esc(cur()) + '</td>' +
        '<td class="num hide-sm" style="color:var(--mu)">' + fmtNum(p.cost) + '</td>' +
        '<td class="num">' + (p.service ? '<span style="color:var(--mu)">∞</span>' : fmtInt(p.stock)) + '</td>' +
        '<td>' + stockBadge(p) + '</td>' +
        '<td><div class="row-actions">' +
        '<button class="mini-icon" type="button" data-action="edit-product" data-id="' + esc(p.id) + '" title="تعديل الصنف" aria-label="تعديل">' + ic('edit') + '</button>' +
        '<button class="mini-icon" type="button" data-action="delete-product" data-id="' + esc(p.id) + '" title="حذف الصنف" aria-label="حذف">' + ic('trash') + '</button>' +
        '</div></td></tr>';
    }).join('');
  }

  // ---------------------------------------------------------------- invoices
  function viewInvoices() {
    var all = state.data.invoices;
    var comp = all.filter(function (i) { return i.status === 'completed'; });
    var canc = all.filter(function (i) { return i.status === 'cancelled'; });
    var agg = aggregate(comp);
    var filters = [['all', 'الكل'], ['completed', 'مكتملة'], ['cancelled', 'ملغاة']].map(function (f) {
      return '<button class="chip' + (state.invoicesFilter === f[0] ? ' active' : '') + '" type="button" data-action="invoices-filter" data-filter="' + f[0] + '">' + f[1] + '</button>';
    }).join('');
    return '<div class="page-intro"><div><h2>سجل الفواتير</h2><p>اضغط على أي فاتورة لعرض تفاصيلها أو طباعتها أو إلغائها.</p></div>' +
      '<div class="page-actions"><button class="btn btn-gold btn-sm" type="button" data-route="pos">' + ic('plus') + ' فاتورة جديدة</button></div></div>' +
      '<div class="mini-stats">' +
      '<div class="mini-stat"><span>إجمالي المبيعات</span><b>' + fmtNum(agg.revenue) + ' <small>' + esc(cur()) + '</small></b></div>' +
      '<div class="mini-stat"><span>الفواتير المكتملة</span><b>' + fmtInt(comp.length) + '</b></div>' +
      '<div class="mini-stat"><span>فواتير ملغاة</span><b style="color:var(--red)">' + fmtInt(canc.length) + '</b></div>' +
      '<div class="mini-stat"><span>متوسط الفاتورة</span><b>' + fmtNum(agg.avg) + ' <small>' + esc(cur()) + '</small></b></div></div>' +
      '<div class="card">' +
      '<div class="toolbar"><div class="search-inline">' + ic('search') + '<input id="invoiceSearch" type="search" autocomplete="off" placeholder="ابحث برقم الفاتورة أو اسم العميل…" value="' + esc(state.invoicesQuery) + '" aria-label="بحث في الفواتير"></div>' +
      '<div class="chips" id="invoiceFilters" style="flex:initial">' + filters + '</div></div>' +
      '<div class="table-wrap"><table class="data"><thead><tr><th>رقم الفاتورة</th><th>التاريخ</th><th>العميل</th><th>الدفع</th><th>الحالة</th><th class="num" style="text-align:end">الإجمالي</th></tr></thead><tbody id="invoiceTbody"></tbody></table></div>' +
      '</div>';
  }
  function renderInvoicesTable() {
    var tb = $('#invoiceTbody');
    if (!tb) return;
    var q = (state.invoicesQuery || '').trim().toLowerCase();
    var f = state.invoicesFilter;
    var list = state.data.invoices.slice().sort(function (a, b) { return b.createdAt - a.createdAt; }).filter(function (inv) {
      if (f === 'completed' && inv.status !== 'completed') return false;
      if (f === 'cancelled' && inv.status !== 'cancelled') return false;
      if (!q) return true;
      return (inv.number + ' ' + (inv.customerName || 'عميل نقدي') + ' ' + payLabel(inv.payMethod)).toLowerCase().indexOf(q) >= 0;
    });
    if (!list.length) {
      tb.innerHTML = '<tr><td colspan="6"><div class="empty-state"><div class="es-ico">' + ic('receipt') + '</div><b>لا توجد فواتير مطابقة</b><p>ابدأ عملية بيع جديدة من نقطة البيع أو غيّر عوامل التصفية.</p></div></td></tr>';
      return;
    }
    tb.innerHTML = list.map(invoiceRowHTML).join('');
  }
  function openReceipt(id) {
    var inv = state.data.invoices.filter(function (x) { return x.id === id; })[0];
    if (!inv) return;
    var s = state.data.settings;
    var rows = inv.items.map(function (it) {
      return '<tr><td><div class="rname">' + esc(it.name) + '</div><span class="rsub">' + esc(it.sku || '') + '</span></td>' +
        '<td class="num">' + it.qty + '</td><td class="num">' + fmtNum(it.price) + '</td><td class="num" style="font-weight:600">' + fmtNum(it.price * it.qty) + '</td></tr>';
    }).join('');
    var body = '<div class="modal-body" style="padding:0"><div class="receipt">' +
      (inv.status === 'cancelled' ? '<div class="receipt-status show">فاتورة ملغاة</div>' : '') +
      '<div class="receipt-head"><div class="receipt-logo"><img src="./icons/mark-128.png" alt=""></div><b>' + esc(s.storeName) + '</b><span>' + esc(s.storeSub || '') + '</span>' +
      '<div class="receipt-no">' + esc(inv.number) + '</div></div>' +
      '<div class="receipt-meta">' +
      '<div><span>التاريخ</span><b>' + esc(fmtDate(inv.createdAt)) + '</b></div>' +
      '<div><span>الوقت</span><b>' + esc(fmtTime(inv.createdAt)) + '</b></div>' +
      '<div><span>العميل</span><b>' + esc(inv.customerName || 'عميل نقدي') + '</b></div>' +
      '<div><span>طريقة الدفع</span><b>' + esc(payLabel(inv.payMethod)) + '</b></div></div>' +
      '<table class="receipt-table"><thead><tr><th>الصنف</th><th class="num">كمية</th><th class="num">سعر</th><th class="num">إجمالي</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="receipt-totals">' +
      '<div class="rt"><span>المجموع الفرعي</span><b>' + fmtNum(inv.subtotal) + ' ' + esc(s.currency) + '</b></div>' +
      (inv.discount > 0 ? '<div class="rt" style="color:var(--ok)"><span>الخصم</span><b style="color:var(--ok)">- ' + fmtNum(inv.discount) + ' ' + esc(s.currency) + '</b></div>' : '') +
      '<div class="rt grand"><span>الإجمالي</span><b>' + fmtNum(inv.total) + ' ' + esc(s.currency) + '</b></div>' +
      (inv.payMethod === 'cash' ? '<div class="rt"><span>المبلغ المستلم</span><b>' + fmtNum(inv.cashReceived) + ' ' + esc(s.currency) + '</b></div><div class="rt change"><span>الباقي للعميل</span><b>' + fmtNum(inv.change) + ' ' + esc(s.currency) + '</b></div>' : '') +
      (inv.payMethod === 'credit' ? '<div class="rt"><span>البيع الآجل</span><b>مضاف إلى حساب العميل</b></div>' : '') +
      '</div>' +
      (inv.notes ? '<div style="font-size:10.5px;color:var(--mu);line-height:1.8;margin-bottom:10px;background:rgba(255,255,255,.03);border-radius:9px;padding:7px 10px"><b style="color:var(--tx)">ملاحظات:</b> ' + esc(inv.notes) + '</div>' : '') +
      '<div class="receipt-foot">شكراً لتعاملكم معنا — ' + esc(s.storeName) + '<br>نسخة تجريبية من Anfield POS · الفاتورة محفوظة محلياً في متصفحك</div>' +
      '</div></div>';
    var foot = (inv.status === 'completed' ? '<button class="btn btn-danger btn-sm left" type="button" data-action="cancel-invoice" data-id="' + esc(inv.id) + '">' + ic('xcircle') + ' إلغاء الفاتورة</button>' : '') +
      '<button class="btn btn-ghost btn-sm" type="button" data-action="close-modal">إغلاق</button>' +
      '<button class="btn btn-gold btn-sm" type="button" data-action="print-invoice" data-id="' + esc(inv.id) + '">' + ic('printer') + ' طباعة</button>';
    openModal(modalShell({ title: 'فاتورة بيع', subtitle: inv.number + ' · ' + fmtDateTime(inv.createdAt), cls: 'modal-receipt', body: body, foot: foot }));
  }

  // ---------------------------------------------------------------- customers
  function viewCustomers() {
    var cs = state.data.customers;
    var due = cs.reduce(function (s, c) { return s + (Number(c.balance) || 0); }, 0);
    var pts = cs.reduce(function (s, c) { return s + (Number(c.points) || 0); }, 0);
    var withDue = cs.filter(function (c) { return (Number(c.balance) || 0) > 0; }).length;
    var cards = cs.length ? cs.map(function (c) {
      var st = customerStats(c.id);
      return '<div class="card cust-card">' +
        '<div class="cust-top"><span class="cust-avatar">' + esc((c.name || '؟').trim().charAt(0)) + '</span>' +
        '<div class="cust-name"><b>' + esc(c.name) + '</b><span>' + esc(c.phone || 'بدون رقم هاتف') + '</span></div>' +
        '<span class="pill ' + ((Number(c.balance) || 0) > 0 ? 'warn' : 'ok') + '">' + ((Number(c.balance) || 0) > 0 ? 'عليه آجل' : 'الحساب مسدد') + '</span></div>' +
        '<div class="cust-stats">' +
        '<div class="cust-stat"><span>إجمالي المشتريات</span><b>' + fmtNum(st.spent) + ' ' + esc(cur()) + '</b></div>' +
        '<div class="cust-stat"><span>عدد الفواتير</span><b>' + fmtInt(st.count) + '</b></div>' +
        '<div class="cust-stat"><span>الرصيد الآجل</span><b class="' + ((Number(c.balance) || 0) > 0 ? 'warn' : 'ok') + '">' + fmtNum(c.balance) + ' ' + esc(cur()) + '</b></div>' +
        '<div class="cust-stat"><span>نقاط الولاء</span><b style="color:var(--gold2)">' + fmtInt(c.points) + '</b></div></div>' +
        '<div class="cust-actions">' +
        ((Number(c.balance) || 0) > 0 ? '<button class="btn btn-soft btn-sm" type="button" data-action="collect-customer" data-id="' + esc(c.id) + '">' + ic('money') + ' تحصيل دفعة</button>' : '<span style="font-size:10.5px;color:var(--dim)">لا توجد مبالغ مستحقة</span>') +
        '<div class="row-actions"><button class="mini-icon" type="button" data-action="edit-customer" data-id="' + esc(c.id) + '" title="تعديل العميل" aria-label="تعديل">' + ic('edit') + '</button>' +
        '<button class="mini-icon" type="button" data-action="delete-customer" data-id="' + esc(c.id) + '" title="حذف العميل" aria-label="حذف">' + ic('trash') + '</button></div>' +
        '</div></div>';
    }).join('') : '';
    return '<div class="page-intro"><div><h2>العملاء والحسابات</h2><p>سجل العملاء، تابع الأرصدة الآجلة ونقاط الولاء، وسجّل المدفوعات.</p></div>' +
      '<div class="page-actions"><button class="btn btn-gold btn-sm" type="button" data-action="new-customer">' + ic('plus') + ' إضافة عميل جديد</button></div></div>' +
      '<div class="mini-stats">' +
      '<div class="mini-stat"><span>عدد العملاء</span><b>' + fmtInt(cs.length) + '</b></div>' +
      '<div class="mini-stat"><span>إجمالي المديونيات (آجل)</span><b style="color:' + (due > 0 ? 'var(--warn)' : 'var(--ok)') + '">' + fmtNum(due) + ' <small>' + esc(cur()) + '</small></b></div>' +
      '<div class="mini-stat"><span>عملاء عليهم أرصدة</span><b>' + fmtInt(withDue) + '</b></div>' +
      '<div class="mini-stat"><span>إجمالي نقاط الولاء</span><b style="color:var(--gold2)">' + fmtInt(pts) + '</b></div></div>' +
      (cs.length ? '<div class="customers-grid">' + cards + '</div>' :
        '<div class="card pad"><div class="empty-state"><div class="es-ico">' + ic('users') + '</div><b>لا يوجد عملاء بعد</b><p>أضف أول عميل لتسجيل فواتيره الآجلة ونقاط الولاء.</p><button class="btn btn-gold btn-sm" style="margin-top:12px" type="button" data-action="new-customer">' + ic('plus') + ' إضافة عميل</button></div></div>');
  }
  function openCustomerForm(id) {
    var c = id ? state.data.customers.filter(function (x) { return x.id === id; })[0] : null;
    var isEdit = !!c;
    if (isEdit) {
      var st = customerStats(c.id);
      c = { id: c.id, name: c.name, phone: c.phone, balance: c.balance, points: c.points, _count: st.count };
    }
    var body = '<div class="modal-body"><div class="form-grid">' +
      '<div class="field full"><label for="cfName">اسم العميل *</label><input id="cfName" type="text" maxlength="80" placeholder="مثال: أحمد محمود" value="' + esc(c ? c.name : '') + '" data-autofocus></div>' +
      '<div class="field"><label for="cfPhone">رقم الهاتف</label><input id="cfPhone" type="tel" inputmode="tel" maxlength="24" placeholder="01xxxxxxxxx" value="' + esc(c ? c.phone : '') + '"></div>' +
      '<div class="field"><label for="cfBalance">' + (isEdit ? 'الرصيد الآجل الحالي' : 'رصيد افتتاحي آجل') + '</label><input id="cfBalance" type="number" step="0.01" inputmode="decimal" placeholder="0.00" value="' + esc(c ? c.balance : '0') + '"></div>' +
      '<div class="field"><label for="cfPoints">نقاط الولاء</label><input id="cfPoints" type="number" min="0" step="1" inputmode="numeric" placeholder="0" value="' + esc(c ? c.points : '0') + '"></div>' +
      (isEdit ? '<div class="field" style="align-self:end"><small>عدد الفواتير المكتملة: ' + fmtInt(c._count) + '</small></div>' : '') +
      '</div><div class="form-error" id="formError"></div></div>';
    var foot = '<button class="btn btn-ghost btn-sm" type="button" data-action="close-modal">إلغاء</button>' +
      '<button class="btn btn-gold btn-sm" type="button" data-action="save-customer" data-id="' + esc(isEdit ? c.id : '') + '">' + ic('check') + ' ' + (isEdit ? 'حفظ التعديلات' : 'إضافة العميل') + '</button>';
    openModal(modalShell({ title: isEdit ? 'تعديل بيانات العميل' : 'إضافة عميل جديد', subtitle: isEdit ? 'يمكنك تعديل بيانات العميل ورصيده ونقاطه' : 'أضف بيانات العميل ليتمكن الكاشير من اختياره في الفواتير', body: body, foot: foot }));
  }
  function saveCustomer(id) {
    var name = ($('#cfName') ? $('#cfName').value : '').trim();
    var phone = ($('#cfPhone') ? $('#cfPhone').value : '').trim();
    var bal = parseFloat($('#cfBalance') ? $('#cfBalance').value : '0');
    var pts = parseInt($('#cfPoints') ? $('#cfPoints').value : '0', 10);
    var err = $('#formError');
    if (!name) { if (err) { err.textContent = 'اسم العميل مطلوب'; err.classList.add('show'); } return; }
    bal = isNaN(bal) ? 0 : round2(Math.max(0, bal));
    pts = isNaN(pts) ? 0 : Math.max(0, pts);
    if (id) {
      var c = state.data.customers.filter(function (x) { return x.id === id; })[0];
      if (!c) return;
      c.name = name; c.phone = phone; c.balance = bal; c.points = pts;
      save(); closeModal(); render(); toast('تم تحديث بيانات العميل', 'ok');
    } else {
      state.data.customers.push({ id: uid('cus'), name: name, phone: phone, balance: bal, points: pts, createdAt: Date.now() });
      save(); closeModal(); render(); toast('تمت إضافة العميل بنجاح', 'ok');
    }
  }
  function openCollectForm(id) {
    var c = state.data.customers.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    if ((Number(c.balance) || 0) <= 0) { toast('لا توجد مبالغ مستحقة على هذا العميل', 'ok'); return; }
    var body = '<div class="modal-body">' +
      '<div style="display:flex;align-items:center;gap:11px;background:var(--bg2);border:1px solid var(--line);border-radius:13px;padding:11px 13px;margin-bottom:14px">' +
      '<span class="cust-avatar">' + esc(c.name.trim().charAt(0)) + '</span><div style="flex:1;min-width:0"><b style="display:block;font-size:13px">' + esc(c.name) + '</b><span style="font-size:11px;color:var(--mu)">الرصيد الآجل الحالي: <b style="color:var(--warn)">' + fmtNum(c.balance) + ' ' + esc(cur()) + '</b></span></div></div>' +
      '<div class="field"><label for="colAmount">المبلغ المحصّل *</label><input id="colAmount" type="number" min="0.01" step="0.01" inputmode="decimal" value="' + esc(c.balance) + '" data-autofocus></div>' +
      '<div style="display:flex;gap:7px;margin-top:9px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" type="button" data-action="collect-full" data-id="' + esc(c.id) + '">المبلغ كامل (' + fmtNum(c.balance) + ')</button><button class="btn btn-ghost btn-sm" type="button" data-action="collect-half" data-id="' + esc(c.id) + '">النصف</button></div>' +
      '<div class="form-error" id="formError"></div></div>';
    var foot = '<button class="btn btn-ghost btn-sm" type="button" data-action="close-modal">إلغاء</button>' +
      '<button class="btn btn-gold btn-sm" type="button" data-action="confirm-collect" data-id="' + esc(c.id) + '">' + ic('money') + ' تسجيل التحصيل</button>';
    openModal(modalShell({ title: 'تحصيل دفعة من العميل', subtitle: 'سيتم خصم المبلغ من الرصيد الآجل للعميل', cls: 'modal-sm', body: body, foot: foot }));
  }
  function collectPayment(id) {
    var c = state.data.customers.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    var amt = parseFloat($('#colAmount') ? $('#colAmount').value : '');
    var err = $('#formError');
    if (isNaN(amt) || amt <= 0) { if (err) { err.textContent = 'أدخل مبلغاً صحيحاً أكبر من صفر'; err.classList.add('show'); } return; }
    amt = round2(amt);
    var bal = round2(Number(c.balance) || 0);
    if (amt > bal) { if (err) { err.textContent = 'المبلغ أكبر من الرصيد المستحق (' + fmtNum(bal) + ' ' + cur() + ')'; err.classList.add('show'); } return; }
    c.balance = round2(bal - amt);
    save(); closeModal(); render(); toast('تم تحصيل ' + fmtNum(amt) + ' ' + cur() + ' من ' + c.name, 'ok');
  }

  // ---------------------------------------------------------------- reports
  function topCustomers(invs, limit) {
    var map = {};
    invs.forEach(function (inv) {
      if (!inv.customerId) return;
      if (!map[inv.customerId]) map[inv.customerId] = { id: inv.customerId, name: inv.customerName || 'عميل', count: 0, total: 0 };
      map[inv.customerId].count++; map[inv.customerId].total += inv.total;
    });
    return Object.keys(map).map(function (k) { map[k].total = round2(map[k].total); return map[k]; }).sort(function (a, b) { return b.total - a.total; }).slice(0, limit || 5);
  }
  function viewReports() {
    var range = state.reportRange;
    var from = rangeStart(range);
    var all = state.data.invoices.slice().sort(function (a, b) { return b.createdAt - a.createdAt; });
    var inRange = all.filter(function (i) { return i.createdAt >= from; });
    var invs = inRange.filter(function (i) { return i.status === 'completed'; });
    var canc = inRange.filter(function (i) { return i.status === 'cancelled'; });
    var a = aggregate(invs);
    var margin = a.revenue > 0 ? Math.round(a.profit / a.revenue * 100) : 0;
    var top = topProducts(invs, 8);
    var cats = categoryBreakdown(invs);
    var tc = topCustomers(invs, 5);
    var ranges = [['today', 'اليوم'], ['7d', 'آخر 7 أيام'], ['30d', 'آخر 30 يوماً'], ['all', 'كل الفترات']].map(function (r) {
      return '<button class="chip' + (range === r[0] ? ' active' : '') + '" type="button" data-action="report-range" data-range="' + r[0] + '">' + r[1] + '</button>';
    }).join('');
    var catsHtml = cats.length ? '<div class="cat-list">' + cats.map(function (c, i) {
      var cl = i === 0 ? '' : i === 1 ? ' blue' : i === 2 ? ' ok' : ' red';
      return '<div class="cat-row"><div class="pay-info"><span>' + esc(c.category) + '</span><b>' + money(c.value) + ' · ' + c.pct + '%</b></div><div class="progress' + cl + '"><i style="width:' + Math.max(3, c.pct) + '%"></i></div></div>';
    }).join('') + '</div>' : '<div class="empty-state" style="padding:22px 10px"><b>لا توجد مبيعات في هذه الفترة</b><p>اختر فترة أخرى أو نفّذ عملية بيع جديدة.</p></div>';
    var tcHtml = tc.length ? '<div class="list">' + tc.map(function (c, i) {
      return '<div class="list-row"><span class="top-rank">' + (i + 1) + '</span><span class="cust-avatar" style="width:34px;height:34px;border-radius:10px;font-size:12px">' + esc(c.name.trim().charAt(0)) + '</span>' +
        '<div class="list-main"><b>' + esc(c.name) + '</b><span>' + fmtInt(c.count) + ' فاتورة مكتملة</span></div>' +
        '<div class="list-side"><b>' + fmtNum(c.total) + ' ' + esc(cur()) + '</b><span>إجمالي المشتريات</span></div></div>';
    }).join('') + '</div>' : '<div class="empty-state" style="padding:22px 10px"><b>لا توجد مشتريات مسجلة لعملاء</b><p>عند اختيار عميل في الفواتير سيظهر ترتيبه هنا.</p></div>';
    return '<div class="page-intro"><div><h2>التقارير والتحليلات</h2><p>راقب المبيعات والأرباح والأصناف الأكثر تحقيقاً للإيراد خلال الفترة المحددة.</p></div></div>' +
      '<div class="chips" id="reportChips" style="padding:0 0 12px">' + ranges + '</div>' +
      '<div class="kpi-grid">' +
      kpiCard('money', 'gold', 'إجمالي المبيعات', fmtNum(a.revenue) + ' <small style="font-size:11px;font-weight:500;color:var(--mu)">' + esc(cur()) + '</small>', fmtInt(a.count) + ' فاتورة مكتملة · خصومات ' + fmtNum(a.discounts)) +
      kpiCard('trend', 'ok', 'صافي الأرباح', fmtNum(a.profit) + ' <small style="font-size:11px;font-weight:500;color:var(--mu)">' + esc(cur()) + '</small>', 'هامش الربح ' + margin + '% من المبيعات') +
      kpiCard('receipt', 'blue', 'عدد الفواتير', fmtInt(a.count), canc.length ? '<b class="down">' + fmtInt(canc.length) + '</b> فاتورة ملغاة في الفترة' : 'لا توجد فواتير ملغاة في الفترة') +
      kpiCard('bag', 'warn', 'متوسط الفاتورة', fmtNum(a.avg) + ' <small style="font-size:11px;font-weight:500;color:var(--mu)">' + esc(cur()) + '</small>', fmtInt(a.items) + ' قطعة مباعة') +
      '</div>' +
      '<div class="report-grid">' +
      '<div class="card pad"><div class="card-head"><div><h3>المبيعات حسب التصنيف</h3><p>مساهمة كل تصنيف في الإيراد</p></div><span class="pill gold">' + fmtInt(cats.length) + ' تصنيف</span></div>' + catsHtml + '</div>' +
      '<div class="card pad"><div class="card-head"><div><h3>توزيعة طرق الدفع</h3><p>حسب قيمة الفواتير المكتملة</p></div></div>' + payListHTML(invs) + '</div>' +
      '</div>' +
      '<div class="report-grid">' +
      '<div class="card pad"><div class="card-head"><div><h3>الأصناف الأكثر مبيعاً</h3><p>مرتبة حسب قيمة المبيعات</p></div><span class="pill muted">أعلى ' + fmtInt(top.length) + '</span></div>' + topListHTML(top) + '</div>' +
      '<div class="card pad"><div class="card-head"><div><h3>أفضل العملاء</h3><p>أعلى العملاء شراءً خلال الفترة</p></div></div>' + tcHtml + '</div>' +
      '</div>';
  }

  // ---------------------------------------------------------------- settings
  function viewSettings() {
    var s = state.data.settings;
    var bytes = 0;
    try { bytes = (localStorage.getItem(STORAGE_KEY) || '').length; } catch (e) {}
    var swOn = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
    var themeSeg = [['dark', 'داكن'], ['light', 'فاتح']].map(function (t) {
      return '<button class="seg-btn' + (s.theme === t[0] ? ' active' : '') + '" type="button" data-action="set-theme" data-value="' + t[0] + '">' + t[1] + '</button>';
    }).join('');
    var dirSeg = [['rtl', 'عربي RTL'], ['ltr', 'إنجليزي LTR']].map(function (t) {
      return '<button class="seg-btn' + (s.direction === t[0] ? ' active' : '') + '" type="button" data-action="set-direction" data-value="' + t[0] + '">' + t[1] + '</button>';
    }).join('');
    return '<div class="page-intro"><div><h2>إعدادات التجربة</h2><p>خصّص هوية متجرك ومظهر التطبيق، وأدر بياناتك المحفوظة على جهازك.</p></div></div>' +
      '<div class="settings-grid">' +
      '<div class="card setting-card"><h3>' + ic('bag') + ' بيانات المنشأة</h3><p>تظهر هذه البيانات على الفواتير المطبوعة وفي واجهة التطبيق.</p>' +
      '<div class="form-grid">' +
      '<div class="field full"><label for="setStoreName">اسم المنشأة</label><input id="setStoreName" type="text" maxlength="60" value="' + esc(s.storeName) + '"></div>' +
      '<div class="field"><label for="setStoreSub">وصف فرعي (فرع / نشاط)</label><input id="setStoreSub" type="text" maxlength="60" value="' + esc(s.storeSub || '') + '"></div>' +
      '<div class="field"><label for="setCurrency">رمز العملة</label><input id="setCurrency" type="text" maxlength="8" value="' + esc(s.currency) + '"></div>' +
      '</div>' +
      '<div style="margin-top:12px"><button class="btn btn-gold btn-sm" type="button" data-action="save-settings">' + ic('check') + ' حفظ بيانات المنشأة</button></div>' +
      '</div>' +
      '<div class="card setting-card"><h3>' + ic('settings') + ' المظهر والأصوات</h3><p>بدّل بين الوضع الداكن والفاتح، واتجاه الواجهة، والتنبيه الصوتي عند إتمام البيع.</p>' +
      '<div class="setting-row"><div class="sr-label"><b>وضع العرض</b><span>الوضع الداكن هو الافتراضي بهوية Anfield</span></div><div class="segmented" id="themeSeg">' + themeSeg + '</div></div>' +
      '<div class="setting-row"><div class="sr-label"><b>اتجاه الواجهة</b><span>يعمل التبديل فوراً على كل الشاشات</span></div><div class="segmented" id="dirSeg">' + dirSeg + '</div></div>' +
      '<div class="setting-row"><div class="sr-label"><b>التنبيه الصوتي عند البيع</b><span>ينطق رسالة نجاح بالعربية بعد إتمام الفاتورة</span></div><button class="switch' + (s.voice ? ' on' : '') + '" id="voiceSwitch" type="button" role="switch" aria-checked="' + (s.voice ? 'true' : 'false') + '" aria-label="تشغيل أو إيقاف التنبيه الصوتي" data-action="toggle-voice"></button></div>' +
      '</div>' +
      '<div class="card setting-card"><h3>' + ic('download') + ' تثبيت التطبيق (PWA)</h3><p>ثبّت التجربة كتطبيق مستقل على الكمبيوتر أو الموبايل لتعمل بملء الشاشة ودون إنترنت.</p>' +
      '<div class="setting-row"><div class="sr-label"><b>حالة التثبيت</b><span id="installStatus">' + (state.isStandalone ? 'التطبيق مثبّت ويعمل الآن كتطبيق مستقل ✓' : (state.deferredPrompt ? 'التثبيت الفوري متاح على هذا المتصفح' : 'يمكن تثبيت التطبيق من قائمة المتصفح أو من زر التثبيت')) + '</span></div>' +
      '<button class="btn btn-gold btn-sm" type="button" data-action="install">' + ic('download') + ' تثبيت التطبيق</button></div>' +
      '<div class="setting-row"><div class="sr-label"><b>العمل دون إنترنت</b><span>التخزين المؤقت (Service Worker) يحفظ التطبيق للعمل دون اتصال بعد أول زيارة</span></div><span class="status-badge ' + (swOn ? 'ok' : 'muted') + '">' + (swOn ? 'مفعّل' : 'يُجهّز…') + '</span></div>' +
      '</div>' +
      '<div class="card setting-card"><h3>' + ic('archive') + ' البيانات والنسخ الاحتياطي</h3><p>جميع بيانات التجربة محفوظة في التخزين المحلي لمتصفحك فقط (localStorage) ولا تُرسل لأي خادم.</p>' +
      '<div class="setting-row"><div class="sr-label"><b>حجم البيانات المحفوظة</b><span>' + fmtInt(state.data.products.length) + ' صنف · ' + fmtInt(state.data.invoices.length) + ' فاتورة · ' + fmtInt(state.data.customers.length) + ' عميل</span></div><span class="pill muted">' + (bytes / 1024).toFixed(1) + ' كيلوبايت</span></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:13px"><button class="btn btn-ghost btn-sm" type="button" data-action="export-data">' + ic('download') + ' تنزيل نسخة احتياطية JSON</button>' +
      '<button class="btn btn-danger btn-sm" type="button" data-action="reset-data">' + ic('restore') + ' إعادة تعيين البيانات التجريبية</button></div>' +
      '</div>' +
      '<div class="card setting-card" style="grid-column:1/-1"><h3>' + ic('info') + ' عن هذه النسخة</h3>' +
      '<div class="about-lines">' +
      '<div><span>التطبيق</span><b>Anfield POS — نسخة التجربة التفاعلية (PWA)</b></div>' +
      '<div><span>الإصدار</span><b>v' + APP_VERSION + '</b></div>' +
      '<div><span>نوع البيانات</span><b>بيانات تجريبية محلية — لا تتصل بأي خادم</b></div>' +
      '<div><span>مفتاح التخزين</span><code>' + STORAGE_KEY + '</code></div>' +
      '<div><span>النسخة المكتبية الكاملة</span><b><a href="../index.html#download" style="color:var(--gold2);text-decoration:underline;text-underline-offset:3px">تحميل مثبّت Windows</a></b></div>' +
      '</div></div>' +
      '</div>';
  }

  // ---------------------------------------------------------------- product form / delete
  function sanitizeCart() {
    state.cart.items = state.cart.items.filter(function (it) {
      var p = prodById(it.id);
      if (!p) return false;
      if (!p.service) {
        var max = Number(p.stock) || 0;
        if (max <= 0) return false;
        if (it.qty > max) it.qty = max;
      }
      it.name = p.name; it.price = p.price; it.cost = p.cost; it.sku = p.sku; it.unit = p.unit; it.img = p.img || ''; it.service = !!p.service;
      return it.qty > 0;
    });
  }
  function openProductForm(id) {
    var p = id ? prodById(id) : null;
    var isEdit = !!p;
    var cats = [];
    state.data.products.forEach(function (x) { if (cats.indexOf(x.category) < 0) cats.push(x.category); });
    ['أغذية ومشروبات', 'مستلزمات مكتبية', 'منظفات وعناية', 'أخرى', 'خدمات'].forEach(function (c) { if (cats.indexOf(c) < 0) cats.push(c); });
    var v = p || { name: '', sku: '', barcode: '', category: cats[0] || 'أخرى', brand: '', unit: 'قطعة', price: '', cost: '', stock: '0', min: '5', service: false };
    var body = '<div class="modal-body"><div class="form-grid">' +
      '<div class="field full"><label for="pfName">اسم الصنف *</label><input id="pfName" type="text" maxlength="100" placeholder="مثال: قهوة عربية فاخرة 250 جم" value="' + esc(v.name) + '" data-autofocus></div>' +
      '<div class="field"><label for="pfSku">رمز الصنف (SKU)</label><input id="pfSku" type="text" maxlength="30" placeholder="يُولَّد تلقائياً" value="' + esc(v.sku) + '"></div>' +
      '<div class="field"><label for="pfBarcode">الباركود</label><input id="pfBarcode" type="text" maxlength="30" inputmode="numeric" placeholder="اختياري" value="' + esc(v.barcode || '') + '"></div>' +
      '<div class="field"><label for="pfCategory">التصنيف</label><input id="pfCategory" type="text" list="pfCatList" maxlength="40" placeholder="اختر أو اكتب تصنيفاً" value="' + esc(v.category) + '"><datalist id="pfCatList">' + cats.map(function (c) { return '<option value="' + esc(c) + '"></option>'; }).join('') + '</datalist></div>' +
      '<div class="field"><label for="pfBrand">العلامة التجارية / الماركة</label><input id="pfBrand" type="text" maxlength="40" placeholder="اختياري" value="' + esc(v.brand || '') + '"></div>' +
      '<div class="field"><label for="pfUnit">الوحدة</label><input id="pfUnit" type="text" maxlength="20" placeholder="قطعة" value="' + esc(v.unit || 'قطعة') + '"></div>' +
      '<div class="field"><label for="pfPrice">سعر البيع *</label><input id="pfPrice" type="number" min="0" step="0.01" inputmode="decimal" placeholder="0.00" value="' + esc(v.price) + '"></div>' +
      '<div class="field"><label for="pfCost">سعر التكلفة</label><input id="pfCost" type="number" min="0" step="0.01" inputmode="decimal" placeholder="0.00" value="' + esc(v.cost) + '"></div>' +
      '<div class="field"><label for="pfStock">' + (isEdit ? 'الكمية المتاحة' : 'الكمية الافتتاحية') + '</label><input id="pfStock" type="number" min="0" step="1" inputmode="numeric" placeholder="0" value="' + esc(v.service ? '0' : v.stock) + '"></div>' +
      '<div class="field"><label for="pfMin">الحد الأدنى للتنبيه</label><input id="pfMin" type="number" min="0" step="1" inputmode="numeric" placeholder="0" value="' + esc(v.min) + '"></div>' +
      '<div class="field full"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:12px;color:var(--tx)"><input id="pfService" type="checkbox" style="width:16px;height:16px;accent-color:#c99c58"' + (v.service ? ' checked' : '') + '> صنف خدمي (بدون تتبع مخزون — مثل خدمات التغليف والطباعة)</label></div>' +
      '</div><div class="form-error" id="formError"></div></div>';
    var foot = '<button class="btn btn-ghost btn-sm" type="button" data-action="close-modal">إلغاء</button>' +
      '<button class="btn btn-gold btn-sm" type="button" data-action="save-product" data-id="' + esc(isEdit ? p.id : '') + '">' + ic('check') + ' ' + (isEdit ? 'حفظ التعديلات' : 'إضافة الصنف') + '</button>';
    openModal(modalShell({ title: isEdit ? 'تعديل الصنف' : 'إضافة صنف جديد', subtitle: isEdit ? 'سيتم تحديث بيانات الصنف في نقطة البيع والمخزون' : 'أضف صنفاً جديداً إلى كتالوج المنتجات', body: body, foot: foot }));
  }
  function saveProduct(id) {
    function val(fid) { var el = document.getElementById(fid); return el ? el.value : ''; }
    var name = val('pfName').trim();
    var price = parseFloat(val('pfPrice'));
    var cost = parseFloat(val('pfCost'));
    var service = !!(document.getElementById('pfService') && document.getElementById('pfService').checked);
    var stock = parseInt(val('pfStock'), 10);
    var min = parseInt(val('pfMin'), 10);
    var err = document.getElementById('formError');
    function fail(msg) { if (err) { err.textContent = msg; err.classList.add('show'); } toast(msg, 'warn'); }
    if (!name) { fail('اسم الصنف مطلوب'); return; }
    if (isNaN(price) || price < 0) { fail('أدخل سعر بيع صحيحاً (0 أو أكثر)'); return; }
    if (isNaN(cost) || cost < 0) cost = 0;
    if (isNaN(stock) || stock < 0) stock = 0;
    if (isNaN(min) || min < 0) min = 0;
    var sku = val('pfSku').trim() || ('PRD-' + String(Math.floor(1000 + Math.random() * 9000)));
    var data = {
      name: name, sku: sku, barcode: val('pfBarcode').trim(), category: val('pfCategory').trim() || 'أخرى',
      brand: val('pfBrand').trim(), unit: val('pfUnit').trim() || 'قطعة',
      price: round2(price), cost: round2(cost), min: service ? 0 : min, service: service,
      stock: service ? null : stock
    };
    if (id) {
      var p = prodById(id);
      if (!p) return;
      Object.keys(data).forEach(function (k) { p[k] = data[k]; });
      sanitizeCart();
      save(); closeModal(); if (state.route === 'pos') syncCart(); render();
      toast('تم تحديث الصنف بنجاح', 'ok');
    } else {
      var np = { id: uid('prd'), img: '', createdAt: Date.now() };
      Object.keys(data).forEach(function (k) { np[k] = data[k]; });
      state.data.products.push(np);
      save(); closeModal(); render();
      toast('تمت إضافة الصنف إلى المخزون', 'ok');
    }
  }
  function deleteProduct(id) {
    var p = prodById(id);
    if (!p) return;
    state.data.products = state.data.products.filter(function (x) { return x.id !== id; });
    state.cart.items = state.cart.items.filter(function (it) { return it.id !== id; });
    save(); closeModal(); render(); toast('تم حذف الصنف من المخزون', 'ok');
  }

  // ---------------------------------------------------------------- navigation / shell
  var NAV = [
    { route: 'dashboard', label: 'لوحة التحكم', icon: 'dashboard' },
    { route: 'pos', label: 'نقطة البيع', icon: 'cart' },
    { route: 'inventory', label: 'المخزون', icon: 'box' },
    { route: 'invoices', label: 'الفواتير', icon: 'receipt' },
    { route: 'customers', label: 'العملاء', icon: 'users' },
    { route: 'reports', label: 'التقارير', icon: 'chart' },
    { route: 'settings', label: 'الإعدادات', icon: 'settings' }
  ];
  function buildNav() {
    var side = $('#sideNav');
    if (side) {
      side.innerHTML = NAV.map(function (n) {
        var badge = n.route === 'pos' ? '<span class="nav-badge gold" data-badge="cart" style="display:none">0</span>' :
          n.route === 'inventory' ? '<span class="nav-badge" data-badge="low" style="display:none">0</span>' : '';
        return '<button class="nav-item" type="button" data-route="' + n.route + '" data-nav="' + n.route + '"><span class="nav-ico">' + ic(n.icon) + '</span><span>' + n.label + '</span>' + badge + '</button>';
      }).join('');
    }
    var bottom = $('#bottomNav');
    if (bottom) {
      var items = [NAV[0], NAV[1], NAV[3], NAV[2]];
      bottom.innerHTML = items.map(function (n) {
        return '<button class="bn-item" type="button" data-route="' + n.route + '" data-nav="' + n.route + '"><span class="bn-ico">' + ic(n.icon) + '</span><span>' + n.label + '</span></button>';
      }).join('') +
        '<button class="bn-item" type="button" data-action="open-more" id="bnMore"><span class="bn-ico">' + ic('more') + '</span><span>المزيد</span></button>';
    }
    var more = $('#moreGrid');
    if (more) {
      more.innerHTML = [NAV[4], NAV[5], NAV[6]].map(function (n) {
        return '<button class="more-item" type="button" data-route="' + n.route + '">' + ic(n.icon) + '<span>' + n.label + '</span></button>';
      }).join('') +
        '<button class="more-item" type="button" data-action="install">' + ic('download') + '<span>تثبيت التطبيق</span></button>' +
        '<a class="more-item" href="../index.html">' + ic('back') + '<span>صفحة الموقع</span></a>';
    }
  }
  function updateNavBadges() {
    var cnt = cartCount();
    $$('[data-badge="cart"]').forEach(function (el) { el.textContent = cnt; el.style.display = cnt > 0 ? 'inline-block' : 'none'; });
    var low = lowStockList().length;
    $$('[data-badge="low"]').forEach(function (el) { el.textContent = low; el.style.display = low > 0 ? 'inline-block' : 'none'; });
  }
  function updateNav() {
    $$('#sideNav [data-nav]').forEach(function (el) { el.classList.toggle('active', el.getAttribute('data-nav') === state.route); });
    $$('#bottomNav [data-nav]').forEach(function (el) { el.classList.toggle('active', el.getAttribute('data-nav') === state.route); });
    var moreActive = ['customers', 'reports', 'settings'].indexOf(state.route) >= 0;
    var bm = $('#bnMore'); if (bm) bm.classList.toggle('active', moreActive);
    var meta = PAGE_META[state.route] || PAGE_META.dashboard;
    var pt = $('#pageTitle'); if (pt) pt.textContent = meta.title;
    var pe = $('#pageEyebrow'); if (pe) pe.textContent = meta.eyebrow + ' · Anfield POS';
    document.title = meta.title + ' — Anfield POS (تجربة تفاعلية)';
    var sn = $('#sideStoreName'); if (sn) sn.textContent = state.data.settings.storeName;
    var sa = $('#storeAvatar'); if (sa) sa.textContent = (state.data.settings.storeName || 'م').trim().charAt(0);
    updateNavBadges();
  }
  function openSidebar() {
    document.body.classList.add('side-open');
    var s = $('#sidebar'); if (s) s.classList.add('open');
    var b = $('#sidebarBackdrop'); if (b) b.classList.add('open');
  }
  function closeSidebar() {
    document.body.classList.remove('side-open');
    var s = $('#sidebar'); if (s) s.classList.remove('open');
    var b = $('#sidebarBackdrop'); if (b) b.classList.remove('open');
  }
  function openMore() {
    document.body.classList.add('sheet-open');
    var s = $('#moreSheet'); if (s) s.classList.add('open');
    var b = $('#moreBackdrop'); if (b) b.classList.add('open');
  }
  function closeMore() {
    document.body.classList.remove('sheet-open');
    var s = $('#moreSheet'); if (s) s.classList.remove('open');
    var b = $('#moreBackdrop'); if (b) b.classList.remove('open');
  }
  function render() {
    var view = $('#view');
    if (!view) return;
    var html = '';
    switch (state.route) {
      case 'pos': html = viewPos(); break;
      case 'inventory': html = viewInventory(); break;
      case 'invoices': html = viewInvoices(); break;
      case 'customers': html = viewCustomers(); break;
      case 'reports': html = viewReports(); break;
      case 'settings': html = viewSettings(); break;
      default: html = viewDashboard();
    }
    view.innerHTML = html;
    document.body.setAttribute('data-route', state.route);
    updateNav();
    if (state.route === 'pos') { renderPosGrid(); syncCart(); }
    if (state.route === 'inventory') renderInventoryTable();
    if (state.route === 'invoices') renderInvoicesTable();
    refreshInstallUI();
  }
  function routeFromLocation() {
    var q = '';
    try { q = new URLSearchParams(location.search).get('route') || ''; } catch (e) {}
    var h = (location.hash || '').replace(/^#\/?/, '');
    var r = h || q || 'dashboard';
    return ROUTES.indexOf(r) >= 0 ? r : 'dashboard';
  }
  function go(route) {
    if (ROUTES.indexOf(route) < 0) route = 'dashboard';
    closeSidebar(); closeMore(); closeCart();
    if (state.route !== route) {
      state.route = route;
      try { history.pushState({ route: route }, '', '#/' + route); } catch (e) { try { location.hash = '#/' + route; } catch (e2) {} }
      render();
      window.scrollTo(0, 0);
    } else if (state.route === route) {
      render();
    }
  }

  // ---------------------------------------------------------------- clock / network / sw
  function startClock() {
    function tick() {
      var d = new Date();
      var t = $('#clockTime'), dt = $('#clockDate');
      if (t) t.textContent = pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
      if (dt) {
        try {
          dt.textContent = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
        } catch (e) {
          dt.textContent = fmtDate(d.getTime());
        }
      }
    }
    tick();
    setInterval(tick, 1000);
  }
  function updateNet() {
    var pill = $('#netPill');
    if (!pill) return;
    var on = navigator.onLine !== false;
    pill.classList.toggle('off', !on);
    var lab = pill.querySelector('span');
    if (lab) lab.textContent = on ? 'متصل' : 'دون إنترنت';
    pill.title = on ? 'متصل بالإنترنت' : 'يعمل دون إنترنت — البيانات محفوظة محلياً';
  }
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').then(function () {
        if (state.route === 'settings') { setTimeout(function () { if (state.route === 'settings') render(); }, 800); }
      }).catch(function () {});
    });
  }
  function exportData() {
    try {
      var blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var d = new Date();
      a.href = url;
      a.download = 'anfield-pos-demo-backup-' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast('تم تجهيز النسخة الاحتياطية وتنزيلها', 'ok');
    } catch (e) { toast('تعذّر إنشاء النسخة الاحتياطية', 'warn'); }
  }
  function saveSettingsForm() {
    var name = ($('#setStoreName') ? $('#setStoreName').value : '').trim();
    var sub = ($('#setStoreSub') ? $('#setStoreSub').value : '').trim();
    var currency = ($('#setCurrency') ? $('#setCurrency').value : '').trim() || 'ج.م';
    if (!name) { toast('اسم المنشأة مطلوب', 'warn'); if ($('#setStoreName')) $('#setStoreName').focus(); return; }
    state.data.settings.storeName = name;
    state.data.settings.storeSub = sub;
    state.data.settings.currency = currency;
    save(); render(); toast('تم حفظ بيانات المنشأة', 'ok');
  }
  function resetDemoData() {
    state.data = createSeed();
    state.cart = { items: [], customerId: '', discountType: 'percent', discountValue: '', payMethod: 'cash', cashReceived: '', notes: '' };
    state.posQuery = ''; state.posCategory = 'all'; state.invQuery = ''; state.invCategory = 'all';
    state.invoicesQuery = ''; state.invoicesFilter = 'all'; state.reportRange = '7d';
    save(); applyAppearance(); closeModal(); render(); toast('تمت إعادة تعيين البيانات التجريبية', 'ok');
  }

  // ---------------------------------------------------------------- events
  function updateCartTotalsOnly() {
    var el = $('#cartTotals');
    if (el) el.innerHTML = cartTotalsHTML(cartTotals());
  }
  function handleAction(t) {
    var a = t.getAttribute('data-action');
    var id = t.getAttribute('data-id') || '';
    var p;
    switch (a) {
      case 'close-modal': closeModal(); break;
      case 'open-sidebar': openSidebar(); break;
      case 'close-sidebar': closeSidebar(); break;
      case 'open-more': openMore(); break;
      case 'close-more': closeMore(); break;
      case 'toggle-theme': toggleTheme(); break;
      case 'toggle-direction': toggleDirection(); break;
      case 'install': triggerInstall(); break;
      case 'install-now':
        if (state.deferredPrompt) { closeModal(); triggerInstall(); }
        else { closeModal(); toast('اختر «تثبيت التطبيق» من قائمة المتصفح', 'warn'); }
        break;
      case 'add-to-cart': addToCart(id); break;
      case 'qty-inc': changeQty(id, 1); break;
      case 'qty-dec': changeQty(id, -1); break;
      case 'remove-item': removeFromCart(id); break;
      case 'clear-cart':
        if (state.cart.items.length) confirmModal({ title: 'تفريغ سلة البيع؟', text: 'سيتم حذف جميع الأصناف من السلة الحالية دون حفظ الفاتورة.', action: 'confirm-clear-cart', btn: 'نعم، تفريغ السلة', danger: true });
        break;
      case 'confirm-clear-cart': state.cart.items = []; closeModal(); syncCart(); toast('تم تفريغ السلة'); break;
      case 'checkout': checkout(); break;
      case 'open-cart': openCart(); break;
      case 'close-cart': closeCart(); break;
      case 'pay-method': state.cart.payMethod = t.getAttribute('data-method') || 'cash'; syncCart(); break;
      case 'pos-category':
        state.posCategory = t.getAttribute('data-cat') || 'all';
        $$('#posChips .chip').forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-cat') === state.posCategory); });
        renderPosGrid();
        break;
      case 'clear-search':
        state.posQuery = '';
        var si = $('#posSearch'); if (si) { si.value = ''; si.focus(); }
        var sw = $('#posSearchWrap'); if (sw) sw.classList.remove('has-value');
        renderPosGrid();
        break;
      case 'view-invoice': openReceipt(id); break;
      case 'print-invoice': printInvoice(id); break;
      case 'cancel-invoice':
        p = state.data.invoices.filter(function (x) { return x.id === id; })[0];
        if (!p) break;
        confirmModal({ title: 'إلغاء الفاتورة ' + p.number + '؟', text: 'سيتم تسجيل الفاتورة كملغاة، وإرجاع جميع الكميات إلى المخزون' + (p.payMethod === 'credit' ? '، وخصم قيمة الفاتورة من رصيد العميل الآجل' : '') + '. لا يمكن التراجع عن هذا الإجراء.', action: 'confirm-cancel-invoice', id: id, btn: 'نعم، إلغاء الفاتورة', danger: true });
        break;
      case 'confirm-cancel-invoice': cancelInvoice(id); break;
      case 'invoices-filter':
        state.invoicesFilter = t.getAttribute('data-filter') || 'all';
        $$('#invoiceFilters .chip').forEach(function (c) { c.classList.toggle('active', c.getAttribute('data-filter') === state.invoicesFilter); });
        renderInvoicesTable();
        break;
      case 'report-range': state.reportRange = t.getAttribute('data-range') || '7d'; render(); break;
      case 'new-product': openProductForm(''); break;
      case 'edit-product': openProductForm(id); break;
      case 'save-product': saveProduct(id || null); break;
      case 'delete-product':
        p = prodById(id);
        if (p) confirmModal({ title: 'حذف الصنف من المخزون؟', text: 'سيتم حذف «' + p.name + '» نهائياً من قائمة الأصناف. الفواتير السابقة لن تتأثر.', action: 'confirm-delete-product', id: id, btn: 'نعم، حذف الصنف', danger: true });
        break;
      case 'confirm-delete-product': deleteProduct(id); break;
      case 'new-customer': openCustomerForm(''); break;
      case 'edit-customer': openCustomerForm(id); break;
      case 'save-customer': saveCustomer(id || null); break;
      case 'delete-customer':
        var cu = state.data.customers.filter(function (x) { return x.id === id; })[0];
        if (cu) confirmModal({ title: 'حذف العميل؟', text: 'سيتم حذف «' + cu.name + '» من قائمة العملاء.' + ((Number(cu.balance) || 0) > 0 ? ' تنبيه: عليه رصيد آجل قدره ' + fmtNum(cu.balance) + ' ' + cur() + '.' : ''), action: 'confirm-delete-customer', id: id, btn: 'نعم، حذف العميل', danger: true });
        break;
      case 'confirm-delete-customer':
        state.data.customers = state.data.customers.filter(function (x) { return x.id !== id; });
        if (state.cart.customerId === id) state.cart.customerId = '';
        save(); closeModal(); render(); toast('تم حذف العميل', 'ok');
        break;
      case 'collect-customer': openCollectForm(id); break;
      case 'collect-full':
      case 'collect-half':
        var cc = state.data.customers.filter(function (x) { return x.id === id; })[0];
        var inp = $('#colAmount');
        if (cc && inp) inp.value = a === 'collect-full' ? round2(cc.balance) : round2((Number(cc.balance) || 0) / 2);
        break;
      case 'confirm-collect': collectPayment(id); break;
      case 'save-settings': saveSettingsForm(); break;
      case 'toggle-voice':
        state.data.settings.voice = !state.data.settings.voice;
        save(); render(); toast(state.data.settings.voice ? 'تم تشغيل التنبيه الصوتي' : 'تم إيقاف التنبيه الصوتي');
        break;
      case 'set-theme':
        state.data.settings.theme = t.getAttribute('data-value') === 'light' ? 'light' : 'dark';
        save(); applyAppearance(); render();
        break;
      case 'set-direction':
        state.data.settings.direction = t.getAttribute('data-value') === 'ltr' ? 'ltr' : 'rtl';
        save(); applyAppearance(); render();
        break;
      case 'export-data': exportData(); break;
      case 'reset-data':
        confirmModal({ title: 'إعادة تعيين البيانات التجريبية؟', text: 'سيتم حذف جميع التعديلات والفواتير والأصناف والعملاء الحاليين واستبدالها بالبيانات التجريبية الأصلية. يُنصح بتنزيل نسخة احتياطية أولاً.', action: 'confirm-reset', btn: 'نعم، إعادة التعيين', danger: true });
        break;
      case 'confirm-reset': resetDemoData(); break;
      default: break;
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-action]') : null;
      if (t) { handleAction(t); return; }
      var r = e.target.closest ? e.target.closest('[data-route]') : null;
      if (r) { go(r.getAttribute('data-route')); return; }
      if (e.target && e.target.getAttribute && e.target.getAttribute('data-modal-backdrop')) closeModal();
      var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (link) e.preventDefault();
    });
    document.addEventListener('input', function (e) {
      var el = e.target;
      if (!el || !el.id && !el.getAttribute) return;
      if (el.id === 'posSearch') {
        state.posQuery = el.value;
        var w = $('#posSearchWrap'); if (w) w.classList.toggle('has-value', !!el.value);
        renderPosGrid();
      } else if (el.id === 'invSearch') {
        state.invQuery = el.value; renderInventoryTable();
      } else if (el.id === 'invoiceSearch') {
        state.invoicesQuery = el.value; renderInvoicesTable();
      } else if (el.getAttribute && el.getAttribute('data-cart-field')) {
        var f = el.getAttribute('data-cart-field');
        if (f === 'discountValue') { state.cart.discountValue = el.value; updateCartTotalsOnly(); }
        else if (f === 'cashReceived') { state.cart.cashReceived = el.value; updateCartTotalsOnly(); }
      }
    });
    document.addEventListener('change', function (e) {
      var el = e.target;
      if (!el || !el.id && !el.getAttribute) return;
      if (el.id === 'invCategory') { state.invCategory = el.value; renderInventoryTable(); }
      else if (el.getAttribute && el.getAttribute('data-cart-field')) {
        var f = el.getAttribute('data-cart-field');
        if (f === 'customerId') state.cart.customerId = el.value;
        else if (f === 'discountType') state.cart.discountType = el.value;
        else if (f === 'discountValue') state.cart.discountValue = el.value;
        else if (f === 'cashReceived') state.cart.cashReceived = el.value;
        syncCart();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var mr = $('#modalRoot');
        if (mr && mr.innerHTML) { closeModal(); return; }
        if (document.body.classList.contains('sheet-open')) { closeMore(); return; }
        if (document.body.classList.contains('side-open')) { closeSidebar(); return; }
        if (document.body.classList.contains('cart-open')) { closeCart(); }
      }
      if (e.key === 'Enter' && e.target && e.target.id === 'posSearch') {
        e.preventDefault();
        var first = $('#posGrid .prod-card:not(.disabled)');
        if (first) addToCart(first.getAttribute('data-id'));
      }
    });
    window.addEventListener('popstate', function () {
      state.route = routeFromLocation();
      closeSidebar(); closeMore(); closeCart();
      render();
    });
    window.addEventListener('online', updateNet);
    window.addEventListener('offline', updateNet);
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      state.deferredPrompt = e;
      refreshInstallUI();
    });
    window.addEventListener('appinstalled', function () {
      state.deferredPrompt = null;
      refreshInstallUI();
      toast('تم تثبيت التطبيق بنجاح على جهازك', 'ok');
      if (state.route === 'settings') render();
    });
    if (window.matchMedia) {
      try {
        var mq = window.matchMedia('(display-mode: standalone)');
        if (mq.addEventListener) mq.addEventListener('change', refreshInstallUI);
      } catch (err) {}
    }
  }

  function init() {
    state.data = loadData();
    applyAppearance();
    buildNav();
    state.route = routeFromLocation();
    try { history.replaceState({ route: state.route }, '', '#/' + state.route); } catch (e) {}
    bindEvents();
    render();
    save();
    startClock();
    updateNet();
    registerSW();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
