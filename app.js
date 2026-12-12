/* مسار — برنامج إدارة طلبات وسواقين لشركة توصيل واحدة
   نسخة تجريبية: كل البيانات وهمية ومحفوظة في متصفح الجهاز فقط. */
(function () {
  'use strict';

  var KEY = 'masar_demo_v1';
  var COMMISSION = 0.15;
  var COMPANY = 'شركة النيل للتوصيل';

  var DRIVERS = [
    { id: 'd1', name: 'أحمد فتحي', phone: '0100 000 0001', vehicle: 'موتوسيكل', plate: '1234 أ ب' },
    { id: 'd2', name: 'محمود عبد الله', phone: '0100 000 0002', vehicle: 'ربع نقل', plate: '4567 ج د' },
    { id: 'd3', name: 'كريم مصطفى', phone: '0100 000 0003', vehicle: 'ملاكي', plate: '7890 هـ و' }
  ];

  var STATUS = {
    'new': { label: 'جديد', cls: 'st-new' },
    assigned: { label: 'اتحدد سواق', cls: 'st-assigned' },
    accepted: { label: 'السواق وافق', cls: 'st-accepted' },
    on_way: { label: 'في الطريق', cls: 'st-way' },
    done: { label: 'اتسلّم', cls: 'st-done' }
  };

  var STEPS = ['اتعمل الطلب', 'اتحدد سواق', 'السواق في الطريق', 'اتسلّم للعميل'];

  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  /* ---------------- seed data ---------------- */
  function at(h, m) {
    var d = new Date();
    d.setHours(h, m, 0, 0);
    return d.toISOString();
  }

  function seed() {
    return {
      version: 1,
      company: COMPANY,
      orders: [
        {
          id: 1024, customer: 'هدى عبد الرحمن', phone: '0100 000 0011',
          from: 'المعادي، شارع 9', to: 'مدينة نصر، عباس العقاد',
          details: 'شنطة هدايا وعلبة ورد', notes: 'الاتصال قبل الوصول',
          price: 85, driverId: 'd1', status: 'done', createdAt: at(9, 20),
          history: [
            { status: 'new', at: at(9, 20) }, { status: 'assigned', at: at(9, 35) },
            { status: 'accepted', at: at(9, 41) }, { status: 'on_way', at: at(10, 5) },
            { status: 'done', at: at(10, 52) }
          ]
        },
        {
          id: 1025, customer: 'مصطفى الشريف', phone: '0100 000 0012',
          from: 'وسط البلد، طلعت حرب', to: 'الزمالك، 26 يوليو',
          details: '٣ كراتين أجهزة', notes: 'الكراتين تقيلة، محتاج مساعدة في التنزيل',
          price: 240, driverId: 'd2', status: 'done', createdAt: at(10, 5),
          history: [
            { status: 'new', at: at(10, 5) }, { status: 'assigned', at: at(10, 18) },
            { status: 'accepted', at: at(10, 24) }, { status: 'on_way', at: at(10, 50) },
            { status: 'done', at: at(12, 10) }
          ]
        },
        {
          id: 1026, customer: 'نورا حسن', phone: '0100 000 0013',
          from: 'المهندسين، جامعة الدول', to: 'الشيخ زايد، هايبر وان',
          details: 'توصيل طلب مطعم، ٤ شنط', notes: '',
          price: 120, driverId: 'd3', status: 'on_way', createdAt: at(11, 40),
          history: [
            { status: 'new', at: at(11, 40) }, { status: 'assigned', at: at(11, 55) },
            { status: 'accepted', at: at(12, 2) }, { status: 'on_way', at: at(12, 20) }
          ]
        },
        {
          id: 1027, customer: 'سامح إبراهيم', phone: '0100 000 0014',
          from: 'شبرا، شارع شبرا', to: 'العبور، الحي الأول',
          details: 'عدد ٢ بطانية', notes: 'العميل بيستلم بعد ٦ المغرب',
          price: 175, driverId: 'd2', status: 'accepted', createdAt: at(12, 15),
          history: [
            { status: 'new', at: at(12, 15) }, { status: 'assigned', at: at(12, 30) },
            { status: 'accepted', at: at(12, 38) }
          ]
        },
        {
          id: 1028, customer: 'ياسمين فؤاد', phone: '0100 000 0015',
          from: 'الدقي، التحرير', to: '٦ أكتوبر، الحصري',
          details: 'مستلزمات مكتبية', notes: '',
          price: 150, driverId: 'd1', status: 'assigned', createdAt: at(13, 30),
          history: [
            { status: 'new', at: at(13, 30) }, { status: 'assigned', at: at(13, 42) }
          ]
        },
        {
          id: 1029, customer: 'عمر خالد', phone: '0100 000 0016',
          from: 'حلوان، كورنيش النيل', to: 'المقطم، الهضبة الوسطى',
          details: 'قطع غيار تكييف', notes: '',
          price: 200, driverId: null, status: 'new', createdAt: at(14, 10),
          history: [{ status: 'new', at: at(14, 10) }]
        },
        {
          id: 1030, customer: 'إيمان صلاح', phone: '0100 000 0017',
          from: 'مصر الجديدة، الحجاز', to: 'مدينة نصر، مصطفى النحاس',
          details: '٢ شنطة سفر', notes: '',
          price: 95, driverId: null, status: 'new', createdAt: at(14, 35),
          history: [{ status: 'new', at: at(14, 35) }]
        }
      ]
    };
  }

  /* ---------------- state ---------------- */
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var d = JSON.parse(raw);
        if (d && d.version === 1 && d.orders && d.orders.length) return d;
      }
    } catch (e) { /* ignore broken storage */ }
    var s = seed();
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    return s;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  var state = load();
  var orderFilter = 'all';

  /* ---------------- helpers ---------------- */
  function money(n) { return Number(n).toLocaleString('en-US') + ' ج.م'; }
  function commissionOf(p) { return Math.round(Number(p) * COMMISSION); }
  function driverById(id) {
    for (var i = 0; i < DRIVERS.length; i++) if (DRIVERS[i].id === id) return DRIVERS[i];
    return null;
  }
  function orderById(id) {
    for (var i = 0; i < state.orders.length; i++) if (String(state.orders[i].id) === String(id)) return state.orders[i];
    return null;
  }
  function lastAt(o) { var h = o.history[o.history.length - 1]; return h ? h.at : o.createdAt; }
  function nextId() {
    var max = 1023;
    for (var i = 0; i < state.orders.length; i++) if (state.orders[i].id > max) max = state.orders[i].id;
    return max + 1;
  }
  function timeStr(iso) {
    var d = new Date(iso), h = d.getHours(), m = d.getMinutes();
    var ap = h < 12 ? 'ص' : 'م';
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return h12 + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
  }
  function dateStr(d) { return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function chip(s) {
    var m = STATUS[s] || STATUS['new'];
    return '<span class="chip ' + m.cls + '">' + m.label + '</span>';
  }
  function todayOrders() { return state.orders.slice(); }
  function driverOrders(id) {
    return state.orders.filter(function (o) { return o.driverId === id; })
      .sort(function (a, b) { return a.id - b.id; });
  }
  function driverStats(id) {
    var list = driverOrders(id), done = list.filter(function (o) { return o.status === 'done'; });
    var cash = done.reduce(function (s, o) { return s + Number(o.price); }, 0);
    var comm = done.reduce(function (s, o) { return s + commissionOf(o.price); }, 0);
    return {
      count: list.length,
      doneCount: done.length,
      open: list.filter(function (o) { return o.status !== 'done'; }).length,
      cash: cash,
      commission: comm,
      keeps: cash - comm
    };
  }
  function totals() {
    var all = state.orders, done = all.filter(function (o) { return o.status === 'done'; });
    var cash = done.reduce(function (s, o) { return s + Number(o.price); }, 0);
    var comm = done.reduce(function (s, o) { return s + commissionOf(o.price); }, 0);
    return { count: all.length, done: done.length, open: all.length - done.length, cash: cash, commission: comm, keeps: cash - comm };
  }

  /* ---------------- shared pieces ---------------- */
  function orderCard(o, opts) {
    opts = opts || {};
    var drv = o.driverId ? driverById(o.driverId) : null;
    var action = '';
    if (!opts.readonly) {
      action = drv
        ? '<button class="btn btn-ghost btn-sm" data-act="assign" data-id="' + o.id + '">تغيير السواق</button>'
        : '<button class="btn btn-primary btn-sm" data-act="assign" data-id="' + o.id + '">تعيين سائق</button>';
    }
    return '<article class="card order" data-act="detail" data-id="' + o.id + '">' +
      '<div class="order-top"><span class="oid">أوردر رقم ' + o.id + '</span>' + chip(o.status) + '</div>' +
      '<div class="cust"><strong>' + esc(o.customer) + '</strong><span class="dot-sep">·</span><span dir="ltr">' + esc(o.phone) + '</span></div>' +
      '<div class="route"><span class="pin"></span><div><div>' + esc(o.from) + '</div><div class="to">← ' + esc(o.to) + '</div></div></div>' +
      (o.details ? '<div class="details">' + esc(o.details) + '</div>' : '') +
      '<div class="order-foot"><span class="price">' + money(o.price) + '</span>' +
      (drv ? '<span class="drv">' + esc(drv.name) + '</span>' : '') + action + '</div>' +
      '</article>';
  }

  /* ---------------- views ---------------- */
  function viewNew() {
    return '<h1 class="screen-title">طلب جديد</h1>' +
      '<p class="screen-sub">اكتب بيانات العميل والمشوار والسعر، والطلب بينزل في الأوردرات على طول.</p>' +
      '<form class="card form" id="orderForm" novalidate>' +
      '<div class="field"><label for="f-name">اسم العميل</label>' +
      '<input id="f-name" name="customer" type="text" placeholder="مثال: هدى عبد الرحمن" autocomplete="off"><div class="err">اكتب اسم العميل</div></div>' +
      '<div class="field"><label for="f-phone">رقم الموبايل</label>' +
      '<input id="f-phone" name="phone" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx" dir="ltr" autocomplete="off"><div class="err">رقم غير صحيح، لازم ١١ رقم ويبدأ بـ 01</div></div>' +
      '<div class="field"><label for="f-from">عنوان الاستلام</label>' +
      '<input id="f-from" name="from" type="text" placeholder="مثال: المعادي، شارع 9" autocomplete="off"><div class="err">اكتب مكان الاستلام</div></div>' +
      '<div class="field"><label for="f-to">عنوان التسليم</label>' +
      '<input id="f-to" name="to" type="text" placeholder="مثال: مدينة نصر، عباس العقاد" autocomplete="off"><div class="err">اكتب مكان التسليم</div></div>' +
      '<div class="field"><label for="f-details">هيوصل إيه؟</label>' +
      '<input id="f-details" name="details" type="text" placeholder="مثال: شنطة هدايا، ٣ كراتين" autocomplete="off"></div>' +
      '<div class="field"><label for="f-notes">ملاحظات <span class="hint">اختياري</span></label>' +
      '<textarea id="f-notes" name="notes" rows="2" placeholder="مثال: الاتصال قبل الوصول"></textarea></div>' +
      '<div class="field"><label for="f-price">السعر اللي العميل بيدفعه <span class="hint">بالجنيه</span></label>' +
      '<input id="f-price" name="price" type="number" inputmode="numeric" min="1" step="1" placeholder="مثال: 150"><div class="err">اكتب سعر صحيح</div></div>' +
      '<div class="form-foot"><span>عمولة الشركة <b>' + Math.round(COMMISSION * 100) + '%</b></span><span id="split">من إجمالي الطلب، والباقي للسواق.</span></div>' +
      '<button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:14px">حفظ الطلب</button>' +
      '</form>';
  }

  function viewOrders() {
    var list = todayOrders().sort(function (a, b) { return b.id - a.id; });
    var t = totals();
    var shown = list.filter(function (o) {
      if (orderFilter === 'all') return true;
      if (orderFilter === 'open') return o.status !== 'done';
      if (orderFilter === 'done') return o.status === 'done';
      return o.status === orderFilter;
    });
    var chips = [
      ['all', 'الكل'], ['open', 'لسه مفتوح'], ['new', 'جديد'], ['done', 'اتسلّم']
    ].map(function (c) {
      return '<button class="fchip' + (orderFilter === c[0] ? ' on' : '') + '" data-act="filter" data-filter="' + c[0] + '">' + c[1] + '</button>';
    }).join('');

    var cards = shown.length
      ? shown.map(function (o) { return orderCard(o); }).join('')
      : '<div class="note">مفيش أوردرات في القسم ده.</div>';

    return '<h1 class="screen-title">الأوردرات</h1>' +
      '<p class="screen-sub">دوس على أي أوردر تحدد له سواق. الشاشات دي موبايل واحد بيوضح يوم الشغل كله، وفي التشغيل الحقيقي كل سواق بيشوف أوردراته على موبايله هو.</p>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + t.count + '</b><span>أوردر النهاردة</span></div>' +
      '<div class="stat"><b>' + t.open + '</b><span>لسه مفتوح</span></div>' +
      '<div class="stat"><b>' + money(t.cash) + '</b><span>تحصيل اتسلّم</span></div>' +
      '</div>' +
      '<div class="filters">' + chips + '</div>' +
      '<div class="list">' + cards + '</div>';
  }

  function viewDrivers() {
    var cards = DRIVERS.map(function (d) {
      var s = driverStats(d.id);
      var busy = s.open > 0;
      return '<article class="card driver" data-act="open-driver" data-id="' + d.id + '">' +
        '<div class="avatar">' + esc(d.name.charAt(0)) + '</div>' +
        '<div class="driver-main"><div class="driver-name">' + esc(d.name) + '</div>' +
        '<div class="driver-meta">' + esc(d.vehicle) + ' · ' + esc(d.plate) + '</div>' +
        '<span class="tagline ' + (busy ? 'tag-busy' : 'tag-free') + '">' + (busy ? 'مشغول · ' + s.open + ' شغال' : 'متاح') + '</span></div>' +
        '<div class="driver-side"><b>' + money(s.keeps) + '</b><span>مستحقاته النهاردة</span></div>' +
        '</article>';
    }).join('');
    return '<h1 class="screen-title">السواق</h1>' +
      '<p class="screen-sub">دوس على السواق تفتح شاشته زي ما بتظهر على موبايله: يقبل، يبدأ، ويسلّم.</p>' +
      '<div class="list">' + cards + '</div>';
  }

  function viewDriver(id) {
    var d = driverById(id);
    if (!d) return '<div class="note">السواق مش موجود.</div>';
    var s = driverStats(id);
    var list = driverOrders(id);
    var cards = list.length ? list.map(function (o) {
      var btn = '';
      if (o.status === 'assigned') btn = '<button class="btn btn-primary btn-block" data-act="advance" data-id="' + o.id + '">قبول الطلب</button>';
      else if (o.status === 'accepted') btn = '<button class="btn btn-primary btn-block" data-act="advance" data-id="' + o.id + '">ابدأ التوصيل</button>';
      else if (o.status === 'on_way') btn = '<button class="btn btn-primary btn-block" data-act="advance" data-id="' + o.id + '">تم التسليم واستلام الكاش</button>';
      else if (o.status === 'done') btn = '<div class="done-stamp">اتسلّم ' + timeStr(lastAt(o)) + ' · اتحصّل ' + money(o.price) + '</div>';
      return '<article class="card order" data-act="detail" data-id="' + o.id + '">' +
        '<div class="order-top"><span class="oid">أوردر رقم ' + o.id + '</span>' + chip(o.status) + '</div>' +
        '<div class="cust"><strong>' + esc(o.customer) + '</strong><span class="dot-sep">·</span><span dir="ltr">' + esc(o.phone) + '</span></div>' +
        '<div class="route"><span class="pin"></span><div><div>' + esc(o.from) + '</div><div class="to">← ' + esc(o.to) + '</div></div></div>' +
        (o.details ? '<div class="details">' + esc(o.details) + '</div>' : '') +
        (o.notes ? '<div class="details">ملاحظة: ' + esc(o.notes) + '</div>' : '') +
        '<div class="order-foot"><span class="price">' + money(o.price) + '</span><span class="drv">كاش عند التسليم</span></div>' +
        btn + '</article>';
    }).join('') : '<div class="note">مفيش أوردرات متعينة للسواق ده النهاردة.</div>';

    return '<a class="back" href="#/drivers">→ رجوع للسواق</a>' +
      '<div class="driver-head"><div class="avatar big">' + esc(d.name.charAt(0)) + '</div>' +
      '<div><h1>' + esc(d.name) + '</h1><p>' + esc(d.vehicle) + ' · ' + esc(d.plate) + ' · <span dir="ltr">' + esc(d.phone) + '</span></p></div></div>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + s.count + '</b><span>أوردر النهاردة</span></div>' +
      '<div class="stat"><b>' + money(s.cash) + '</b><span>كاش اتحصّل</span></div>' +
      '<div class="stat"><b>' + money(s.keeps) + '</b><span>مستحقاته</span></div>' +
      '</div>' +
      '<p class="note">دي شاشة السواق زي ما هتظهر على موبايله في التشغيل الحقيقي. هنا بتفتحها من نفس الموبايل عشان تشوف الخطوات: قبول، بدء، وتسليم.</p>' +
      '<div class="list">' + cards + '</div>';
  }

  function viewTrackList() {
    var cards = state.orders.slice().sort(function (a, b) { return b.id - a.id; }).map(function (o) {
      return '<article class="card driver" data-act="track" data-id="' + o.id + '">' +
        '<div class="avatar">' + esc(o.customer.charAt(0)) + '</div>' +
        '<div class="driver-main"><div class="driver-name">أوردر رقم ' + o.id + ' · ' + esc(o.customer) + '</div>' +
        '<div class="driver-meta">' + esc(o.from) + ' ← ' + esc(o.to) + '</div></div>' +
        '<div class="driver-side">' + chip(o.status) + '</div></article>';
    }).join('');
    return '<h1 class="screen-title">تتبع العميل</h1>' +
      '<p class="screen-sub">اختار أوردر تفتح صفحة العميل اللي هتبعتها له، من غير تسجيل دخول. الصفحة دي بتقرأ بيانات نفس الموبايل، مش بث لحظي من سيرفر.</p>' +
      '<div class="list">' + cards + '</div>';
  }

  function viewTrack(id) {
    var o = orderById(id);
    if (!o) return '<div class="track"><div class="note">الأوردر مش موجود.</div></div>';
    var d = o.driverId ? driverById(o.driverId) : null;
    var idx = { 'new': 0, assigned: 1, accepted: 1, on_way: 2, done: 3 }[o.status];
    var reached = {};
    o.history.forEach(function (h) { reached[h.status] = h.at; });
    var stepTimes = [
      reached['new'] || o.createdAt,
      reached['assigned'] || null,
      reached['on_way'] || null,
      reached['done'] || null
    ];
    var steps = STEPS.map(function (label, i) {
      var cls = i < idx ? 'on' : (i === idx ? 'on current' : '');
      var t = stepTimes[i] ? '<time>' + timeStr(stepTimes[i]) + '</time>' : '';
      return '<li class="' + cls + '">' + label + t + '</li>';
    }).join('');
    var link = location.href.split('#')[0] + '#/track/' + o.id;

    return '<div class="track">' +
      '<div class="card track-card">' +
      '<div class="track-id">أوردر رقم ' + o.id + '</div>' +
      '<div class="track-status">' + (STATUS[o.status] || STATUS['new']).label + '</div>' +
      '<ul class="stepper">' + steps + '</ul>' +
      '</div>' +
      (d ? '<div class="card track-card" style="margin-top:12px">' +
        '<div class="driver" style="padding:0"><div class="avatar">' + esc(d.name.charAt(0)) + '</div>' +
        '<div class="driver-main"><div class="driver-name">' + esc(d.name) + '</div>' +
        '<div class="driver-meta">' + esc(d.vehicle) + ' · ' + esc(d.plate) + '</div></div></div></div>' : '') +
      '<div class="card track-card" style="margin-top:12px">' +
      '<div class="kv"><span>من</span><b>' + esc(o.from) + '</b></div>' +
      '<div class="kv"><span>إلى</span><b>' + esc(o.to) + '</b></div>' +
      (o.details ? '<div class="kv"><span>الشحنة</span><b>' + esc(o.details) + '</b></div>' : '') +
      '<div class="kv"><span>السعر</span><b>' + money(o.price) + '</b></div>' +
      '<div class="kv"><span>الدفع</span><b>كاش عند التسليم</b></div>' +
      '<div class="kv"><span>آخر تحديث</span><b>' + timeStr(lastAt(o)) + '</b></div>' +
      '</div>' +
      '<div class="share-box"><div class="link">' + esc(link) + '</div>' +
      '<button class="btn btn-primary btn-sm btn-block" data-act="copy" data-id="' + o.id + '">انسخ لينك التتبع</button></div>' +
      '<p class="note" style="margin-top:16px">صفحة تجريبية ببيانات وهمية. مفيش عميل حقيقي ومفيش أوردر حقيقي.</p>' +
      '<a class="back" href="#/track">→ رجوع للبرنامج</a>' +
      '</div>';
  }

  function viewDay() {
    var t = totals();
    var rows = DRIVERS.map(function (d) {
      var s = driverStats(d.id);
      return '<article class="card settle">' +
        '<div class="settle-head"><b>' + esc(d.name) + '</b><span>' + esc(d.vehicle) + '</span></div>' +
        '<div class="settle-body">' +
        '<div class="trow"><span>أوردرات اتسلّمت</span><b>' + s.doneCount + '</b></div>' +
        '<div class="trow"><span>كاش اتحصّل من العملاء</span><b>' + money(s.cash) + '</b></div>' +
        '<div class="trow"><span>عمولة الشركة <span dir="ltr">(' + Math.round(COMMISSION * 100) + '%)</span></span><b>' + money(s.commission) + '</b></div>' +
        '<div class="trow total"><span>مستحقات السواق</span><b>' + money(s.keeps) + '</b></div>' +
        '</div></article>';
    }).join('');

    return '<h1 class="screen-title">حساب اليوم</h1>' +
      '<p class="screen-sub">آخر اليوم بتقفل مع كل سواق: كم أوردر، كم كاش معاه، عمولة الشركة، والباقي ليه.</p>' +
      '<div class="day-head"><span class="day-date">' + dateStr(new Date()) + '</span>' +
      '<span class="chip st-done">' + t.done + ' أوردر اتسلّم</span></div>' +
      '<div class="card totals">' +
      '<div class="trow"><span>إجمالي الأوردرات</span><b>' + t.count + '</b></div>' +
      '<div class="trow"><span>أوردرات اتسلّمت</span><b>' + t.done + '</b></div>' +
      '<div class="trow"><span>لسه مفتوح</span><b>' + t.open + '</b></div>' +
      '<div class="trow"><span>كاش اتحصّل</span><b>' + money(t.cash) + '</b></div>' +
      '<div class="trow"><span>عمولة الشركة</span><b>' + money(t.commission) + '</b></div>' +
      '<div class="trow total"><span>مستحقات السواقين</span><b>' + money(t.keeps) + '</b></div>' +
      '</div>' +
      '<div class="section-label">كل سواق لوحده</div>' + rows;
  }

  /* ---------------- sheet ---------------- */
  function openSheet(html) {
    var wrap = document.getElementById('sheetWrap');
    document.getElementById('sheet').innerHTML = '<div class="sheet-grip"></div>' + html;
    wrap.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeSheet() {
    document.getElementById('sheetWrap').hidden = true;
    document.body.style.overflow = '';
  }

  function assignSheet(orderId) {
    var o = orderById(orderId);
    if (!o) return;
    var picks = DRIVERS.map(function (d) {
      var s = driverStats(d.id);
      var chosen = o.driverId === d.id ? ' ✓' : '';
      return '<button class="pick" data-act="pick-driver" data-id="' + o.id + '" data-driver="' + d.id + '">' +
        '<div class="avatar">' + esc(d.name.charAt(0)) + '</div>' +
        '<div class="grow"><div class="driver-name">' + esc(d.name) + chosen + '</div>' +
        '<div class="driver-meta">' + esc(d.vehicle) + ' · ' + (s.open ? s.open + ' شغال' : 'متاح') + '</div></div>' +
        '</button>';
    }).join('');
    openSheet('<h3>تعيين سواق لأوردر رقم ' + o.id + '</h3>' +
      '<p class="sheet-sub">' + esc(o.customer) + ' · ' + esc(o.from) + ' ← ' + esc(o.to) + '</p>' +
      picks +
      '<button class="btn btn-ghost btn-block" data-act="close-sheet" style="margin-top:6px">إلغاء</button>');
  }

  function detailSheet(orderId) {
    var o = orderById(orderId);
    if (!o) return;
    var d = o.driverId ? driverById(o.driverId) : null;
    var hist = o.history.slice().reverse().map(function (h) {
      return '<div class="trow"><span>' + (STATUS[h.status] || {}).label + '</span><b>' + timeStr(h.at) + '</b></div>';
    }).join('');
    openSheet('<h3>أوردر رقم ' + o.id + '</h3>' +
      '<p class="sheet-sub">' + esc(o.customer) + ' · <span dir="ltr">' + esc(o.phone) + '</span></p>' +
      '<div class="kv"><span>من</span><b>' + esc(o.from) + '</b></div>' +
      '<div class="kv"><span>إلى</span><b>' + esc(o.to) + '</b></div>' +
      (o.details ? '<div class="kv"><span>الشحنة</span><b>' + esc(o.details) + '</b></div>' : '') +
      (o.notes ? '<div class="kv"><span>ملاحظات</span><b>' + esc(o.notes) + '</b></div>' : '') +
      '<div class="kv"><span>السعر</span><b>' + money(o.price) + '</b></div>' +
      '<div class="kv"><span>السواق</span><b>' + (d ? esc(d.name) : 'لسه اتحدد') + '</b></div>' +
      '<div class="kv"><span>الحالة</span><b>' + (STATUS[o.status] || {}).label + '</b></div>' +
      '<div class="section-label">سجل الأوردر</div>' + hist +
      '<button class="btn btn-primary btn-block" data-act="track" data-id="' + o.id + '" style="margin-top:14px">صفحة تتبع العميل</button>' +
      '<button class="btn btn-ghost btn-block" data-act="assign" data-id="' + o.id + '" style="margin-top:8px">' + (d ? 'تغيير السواق' : 'تعيين سواق') + '</button>');
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ---------------- router ---------------- */
  function currentRoute() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    if (!parts.length) return { name: 'orders' };
    if (parts[0] === 'driver') return { name: 'driver', id: parts[1] };
    if (parts[0] === 'track') return { name: parts[1] ? 'trackOne' : 'track', id: parts[1] };
    if (parts[0] === 'new' || parts[0] === 'orders' || parts[0] === 'drivers' || parts[0] === 'day') return { name: parts[0] };
    return { name: 'orders' };
  }

  function render() {
    var r = currentRoute();
    var view = document.getElementById('view');
    var html = '';
    if (r.name === 'new') html = viewNew();
    else if (r.name === 'orders') html = viewOrders();
    else if (r.name === 'drivers') html = viewDrivers();
    else if (r.name === 'driver') html = viewDriver(r.id);
    else if (r.name === 'track') html = viewTrackList();
    else if (r.name === 'trackOne') html = viewTrack(r.id);
    else if (r.name === 'day') html = viewDay();
    view.innerHTML = html;

    var tabName = r.name === 'driver' ? 'drivers' : (r.name === 'trackOne' ? '' : r.name);
    var tabs = document.querySelectorAll('#tabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === tabName;
      tabs[i].classList.toggle('active', on);
    }
    document.getElementById('tabbar').hidden = (r.name === 'trackOne');
    document.getElementById('app').style.paddingBottom = (r.name === 'trackOne') ? '24px' : '96px';

    if (r.name === 'new') {
      var price = document.getElementById('f-price');
      if (price) price.addEventListener('input', function () {
        var v = Number(price.value);
        var split = document.getElementById('split');
        if (!split) return;
        if (!v || v <= 0) { split.textContent = 'من إجمالي الطلب، والباقي للسواق.'; return; }
        split.textContent = 'عمولة الشركة ' + money(commissionOf(v)) + ' · للسواق ' + money(v - commissionOf(v));
      });
    }
    if (r.name !== 'trackOne') window.scrollTo(0, 0);
  }

  /* ---------------- actions ---------------- */
  function setStatus(o, status) {
    o.status = status;
    o.history.push({ status: status, at: new Date().toISOString() });
    save();
  }

  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-act]');
    if (!target) return;
    var act = target.getAttribute('data-act');
    var id = target.getAttribute('data-id');

    if (act === 'close-sheet') { closeSheet(); return; }
    if (act === 'filter') {
      orderFilter = target.getAttribute('data-filter');
      render();
      return;
    }
    if (act === 'assign') {
      e.stopPropagation();
      assignSheet(id);
      return;
    }
    if (act === 'pick-driver') {
      var o = orderById(id);
      var did = target.getAttribute('data-driver');
      if (o) {
        o.driverId = did;
        if (o.status === 'new') setStatus(o, 'assigned');
        else { save(); }
        closeSheet();
        toast('اتعين ' + driverById(did).name + ' على أوردر رقم ' + o.id);
        render();
      }
      return;
    }
    if (act === 'detail') {
      detailSheet(id);
      return;
    }
    if (act === 'track') {
      closeSheet();
      location.hash = '#/track/' + id;
      return;
    }
    if (act === 'open-driver') {
      location.hash = '#/driver/' + id;
      return;
    }
    if (act === 'advance') {
      var ord = orderById(id);
      if (!ord) return;
      if (ord.status === 'assigned') { setStatus(ord, 'accepted'); toast('السواق قبل أوردر رقم ' + ord.id); }
      else if (ord.status === 'accepted') { setStatus(ord, 'on_way'); toast('السواق في الطريق لأوردر رقم ' + ord.id); }
      else if (ord.status === 'on_way') { setStatus(ord, 'done'); toast('اتسلّم أوردر رقم ' + ord.id + ' واتحصّل ' + money(ord.price)); }
      render();
      return;
    }
    if (act === 'copy') {
      var link = location.href.split('#')[0] + '#/track/' + id;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(function () {
          toast('اتنسخ لينك التتبع، ابعته للعميل');
        }, function () { window.prompt('انسخ اللينك:', link); });
      } else {
        window.prompt('انسخ اللينك:', link);
      }
      return;
    }
  });

  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'orderForm') return;
    e.preventDefault();
    var f = e.target;
    var data = {
      customer: f.customer.value.trim(),
      phone: f.phone.value.replace(/\s/g, ''),
      from: f.from.value.trim(),
      to: f.to.value.trim(),
      details: f.details.value.trim(),
      notes: f.notes.value.trim(),
      price: Number(f.price.value)
    };
    var ok = true;
    function mark(name, bad) {
      var input = f.querySelector('[name="' + name + '"]');
      var field = input.closest('.field');
      field.classList.toggle('invalid', bad);
      if (bad) ok = false;
    }
    mark('customer', !data.customer);
    mark('phone', !/^01[0125][0-9]{8}$/.test(data.phone));
    mark('from', !data.from);
    mark('to', !data.to);
    mark('price', !(data.price > 0));
    if (!ok) return;

    var o = {
      id: nextId(), customer: data.customer, phone: data.phone, from: data.from, to: data.to,
      details: data.details, notes: data.notes, price: data.price, driverId: null, status: 'new',
      createdAt: new Date().toISOString(),
      history: [{ status: 'new', at: new Date().toISOString() }]
    };
    state.orders.push(o);
    save();
    orderFilter = 'all';
    toast('اتضاف أوردر رقم ' + o.id + ' — دوس تعيين سائق');
    location.hash = '#/orders';
    render();
  });

  window.addEventListener('hashchange', render);
  render();
})();
