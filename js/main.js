/* Damas – Full Face Makeover landing page logic (vanilla JS). Tracking mirrors the Hollywood Smile page:
   every CTA has an id + data-track; clicks and the successful form submit are pushed to window.dataLayer. */
(function () {
  'use strict';
  var WA_NUMBER = '97165067444';
  /* Before & after cases, in display order. To add one: { before: 'assets/img/case5-before.jpg', after: 'assets/img/case5-after.jpg', tag: 'lips' | 'forehead' | 'jaw' } (portrait crops, 480×800). Cases without both photos are hidden. */
  var CASES = [{ before: 'assets/img/case1-before.jpg', after: 'assets/img/case1-after.jpg', tag: 'lips' }, { before: 'assets/img/case2-before.jpg', after: 'assets/img/case2-after.jpg', tag: 'jaw' }, { before: 'assets/img/case3-before.jpg', after: 'assets/img/case3-after.jpg', tag: 'lips' }, { before: 'assets/img/case4-before.jpg', after: 'assets/img/case4-after.jpg', tag: 'forehead' }];
  var LAYERS = ['relax', 'restore', 'renew'];
  var lang = 'en', openFaq = 0, thanksShown = false;
  var dl = (window.dataLayer = window.dataLayer || []);

  function t() { return window.T[lang]; }
  function get(o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function waHref(m) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(m); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mark(s) { return esc(s).replace(/\[X\]/g, '<span class="ph">[X]</span>'); }
  function track(ev, extra) { var o = { event: ev }; for (var k in extra || {}) o[k] = extra[k]; dl.push(o); }
  function fmt(n) { return Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  function list(id, arr) { document.getElementById(id).innerHTML = arr.map(function (s) { return '<li><span>' + mark(s) + '</span></li>'; }).join(''); }

  function applyPrice() {
    var T = t(), p = window.OFFER && window.OFFER.price, has = typeof p === 'number' && p > 0;
    document.querySelectorAll('.js-price').forEach(function (el) { el.textContent = has ? fmt(p) : T.pricePh; el.classList.toggle('is-placeholder', !has); });
    document.querySelectorAll('.js-instal').forEach(function (el) { el.textContent = has ? T.instalTpl.replace('{x}', fmt(p / 4)) : T.instalGeneric; });
    document.querySelectorAll('.js-pricenote').forEach(function (el) { el.textContent = has ? T.priceNoteTpl.replace('{p}', fmt(p)).replace('{x}', fmt(p / 4)) : T.priceNoteGeneric; });
    document.querySelectorAll('.js-pricetag').forEach(function (el) { el.textContent = has ? T.aed + ' ' + fmt(p) : ''; });
  }

  function applyText() {
    var T = t();
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var v = get(T, el.dataset.i18n); if (v != null) el.textContent = v; });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { var v = get(T, el.dataset.i18nAria); if (v != null) el.setAttribute('aria-label', v); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { var v = get(T, el.dataset.i18nAlt); if (v != null) el.alt = v; });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { var v = get(T, el.dataset.i18nPh); if (v != null) el.placeholder = v; });
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = waHref(T.waMsg); });
    document.title = lang === 'ar' ? 'باقة تجديد الوجه الكامل | مركز داماس الطبي، الشارقة' : 'Full Face Makeover | Damas Medical Center, Sharjah';
  }

  function renderLists() {
    var T = t();
    list('incl-list', T.offer.incl); list('final-points', T.final.points);
    list('safe-before', T.safe.before); list('safe-after', T.safe.after);
    document.getElementById('layers-list').innerHTML = LAYERS.map(function (k) {
      var L = T.layers[k];
      return '<div class="card layer layer--' + k + '"><div class="layer__top"><span class="mk mk--' + k + '"></span><span class="layer__name">' + esc(L.name) + '</span></div>' +
        '<span class="layer__treat">' + esc(L.treat) + '</span><p>' + esc(L.text) + '</p><span class="pill">' + esc(L.time) + '</span></div>';
    }).join('');
    document.getElementById('steps-list').innerHTML = T.steps.items.map(function (s) {
      return '<li class="step"><span class="step__n">' + esc(s.n) + '</span><div class="step__body"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p><span class="pill">' + esc(s.time) + '</span></div></li>';
    }).join('');
    var g = T.gallery;
    var shown = CASES.filter(function (c) { return c.before && c.after; });
    document.querySelector('#results .arrows').hidden = shown.length < 2;
    document.getElementById('ba-track').classList.toggle('is-single', shown.length === 1);
    document.getElementById('ba-track').innerHTML = shown.map(function (c, i) {
      var n = g.case + ' ' + (i + 1);
      function half(src, label, cls) {
        return '<div class="ba__half">' + (src ? '<img src="' + esc(src) + '" alt="' + esc(label + ' – ' + n) + '">' : '<span class="ba__slot">' + esc(g.slot) + '</span>') +
          '<span class="ba__tag' + cls + '">' + esc(label) + '</span></div>';
      }
      return '<figure class="ba"><div class="ba__pair">' + half(c.before, g.before, '') + half(c.after, g.after, ' ba__tag--after') +
        '</div><figcaption><span>' + esc(n) + '</span><span class="pill">' + esc((c.tag && g.tags && g.tags[c.tag]) || g.tag) + '</span></figcaption></figure>';
    }).join('');
    renderFaq();
  }

  function renderFaq() {
    var chevron = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    document.getElementById('faq-list').innerHTML = t().faq.items.map(function (f, i) {
      var open = i === openFaq;
      return '<div class="faq__item' + (open ? ' is-open' : '') + '"><h3 class="faq__q"><button type="button" class="faq__btn" data-i="' + i + '" aria-expanded="' + open + '" aria-controls="faq-a-' + i + '"><span>' + esc(f.q) + '</span>' + chevron + '</button></h3>' +
        '<p class="faq__a" id="faq-a-' + i + '"' + (open ? '' : ' hidden') + '>' + esc(f.a) + '</p></div>';
    }).join('');
  }

  function setLang(next, user) {
    lang = next === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    applyText(); applyPrice(); renderLists(); clearErrors();
    if (window.__fmRefresh) window.__fmRefresh();
    if (thanksShown) showThanks();
    try { localStorage.setItem('damas_lang', lang); } catch (e) { }
    if (user) track('lang_toggle', { language: lang });
  }

  /* Face map legend */
  var fmap = document.getElementById('facemap');
  var legendEl = fmap.querySelector('.legend');
  function showLayer(k) {
    fmap.querySelectorAll('.chip-btn').forEach(function (x) { x.setAttribute('aria-pressed', String(!!k && x.dataset.layer === k)); });
    var info = document.getElementById('layer-info');
    if (k) {
      fmap.dataset.focus = k; var L = t().layers[k];
      document.getElementById('li-treat').textContent = L.treat;
      document.getElementById('li-text').textContent = L.text;
      document.getElementById('li-time').textContent = L.time;
    } else delete fmap.dataset.focus;
    info.hidden = !k; fmap.querySelector('.facemap__hint').hidden = !!k;
  }
  function pickLayer(k, via) {
    legendEl.classList.remove('is-idle');
    var on = fmap.dataset.focus !== k; showLayer(on ? k : null);
    if (on) track('facemap_layer', { layer: k, via: via, language: lang });
  }
  function drawLabelPills() {
    var svg = fmap.querySelector('svg.map--photo'); if (!svg) return;
    svg.querySelectorAll('.lbl-bg').forEach(function (r) { r.remove(); });
    svg.querySelectorAll('text').forEach(function (tx) {
      var bb; try { bb = tx.getBBox(); } catch (e) { return; }
      if (!bb.width) return;
      var px = 14, py = 7, r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      var x = Math.max(4, bb.x - px), w = Math.min(996 - x, bb.width + px * 2);
      r.setAttribute('class', 'lbl-bg'); r.setAttribute('x', x); r.setAttribute('y', bb.y - py);
      r.setAttribute('width', w); r.setAttribute('height', bb.height + py * 2); r.setAttribute('rx', (bb.height + py * 2) / 2);
      tx.parentNode.insertBefore(r, tx);
    });
  }
  window.__fmRefresh = function () { showLayer(fmap.dataset.focus || null); drawLabelPills(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawLabelPills);
  var mq = window.matchMedia('(min-width:760px)');
  (mq.addEventListener ? mq.addEventListener('change', drawLabelPills) : mq.addListener(drawLabelPills));
  drawLabelPills();
  legendEl.addEventListener('click', function (e) { var b = e.target.closest('.chip-btn'); if (b) pickLayer(b.dataset.layer, 'chip'); });
  fmap.querySelector('svg.map').addEventListener('click', function (e) {
    var g = e.target.closest('.z'); if (!g) return;
    var k = ['relax', 'restore', 'renew'].filter(function (x) { return g.classList.contains('z--' + x); })[0];
    if (k) pickLayer(k, 'map');
  });

  /* Form */
  var form = document.getElementById('booking_form'), nameI = document.getElementById('f_name'), phoneI = document.getElementById('f_phone');
  function normalisePhone(v) { var d = String(v).replace(/\D/g, ''); if (d.indexOf('971') === 0) d = d.slice(3); if (d.indexOf('0') === 0) d = d.slice(1); return d; }
  function setErr(id, input, msg) {
    var el = document.getElementById(id); el.textContent = msg || ''; el.hidden = !msg;
    (input.id === 'f_phone' ? input.parentElement : input).classList.toggle('is-invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function clearErrors() { setErr('err_name', nameI, ''); setErr('err_phone', phoneI, ''); }
  phoneI.addEventListener('input', function () { phoneI.value = phoneI.value.replace(/[^\d ]/g, '').slice(0, 12); });

  /* TODO (dev): send the lead to the CRM / backend here. Return a Promise. */
  // function submitLead(lead) { return Promise.resolve(lead); }


  function submitLead(lead) {
    var national = lead.mobile.replace('+971', '');
    var payload = {
      name: lead.full_name,
      phone: national.replace(/^(\d{2})(\d{3})(\d{4})$/, '$1 $2 $3'),
      service: 'Premium Hollywood Smile – AED 1,999'
    };
    return fetch('https://damasmc.com/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (!res.ok) throw new Error('Submit failed: ' + res.status);
      window.location.href = '/damas-full-face-makeover/thankyou.html?name=' + encodeURIComponent(lead.full_name) + '&phone=' + encodeURIComponent(lead.mobile) + '&package=' + encodeURIComponent(lead.package) + '&department=' + encodeURIComponent(lead.department) + '&language=' + encodeURIComponent(lead.language);
      return res;
    });
  }


  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var T = t(), ok = true;
    if (nameI.value.trim().length < 2) { setErr('err_name', nameI, T.form.errName); ok = false; } else setErr('err_name', nameI, '');
    var digits = normalisePhone(phoneI.value);
    if (!/^5[0-9]{8}$/.test(digits)) { setErr('err_phone', phoneI, T.form.errPhone); ok = false; } else setErr('err_phone', phoneI, '');
    if (!ok) { (form.querySelector('[aria-invalid="true"]') || nameI).focus(); return; }
    var lead = { full_name: nameI.value.trim(), mobile: '+971' + digits, department: 'derma', package: 'full_face_makeover', language: lang, page_url: location.href, utm: Object.fromEntries(new URLSearchParams(location.search)) };
    var btn = document.getElementById('form_submit'); btn.disabled = true;
    submitLead(lead).then(function () {
      track('form_submit', { package: 'full_face_makeover', department: 'derma', language: lang }); // fire Meta Pixel "Lead" from this event in GTM
      showThanks();
    }).catch(function () { setErr('err_phone', phoneI, T.form.errSend); }).finally(function () { btn.disabled = false; });
  });
  function showThanks() {
    thanksShown = true;
    var first = nameI.value.trim().split(' ')[0] || '';
    document.getElementById('thanks-title').textContent = t().thanks.title.replace('{name}', first);
    var d = normalisePhone(phoneI.value);
    document.getElementById('thanks-phone').textContent = '+971 ' + d.replace(/^(\d{2})(\d{3})(\d{4})$/, '$1 $2 $3');
    form.hidden = true; document.getElementById('thanks').hidden = false;
  }
  document.getElementById('edit-details').addEventListener('click', function () { thanksShown = false; document.getElementById('thanks').hidden = true; form.hidden = false; nameI.focus(); });

  /* Interactions */
  document.getElementById('lang_toggle').addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar', true); });
  document.getElementById('faq-list').addEventListener('click', function (e) {
    var b = e.target.closest('.faq__btn'); if (!b) return;
    var i = +b.dataset.i; openFaq = openFaq === i ? -1 : i; renderFaq();
    document.querySelector('.faq__btn[data-i="' + i + '"]').focus();
  });
  var trackEl = document.getElementById('ba-track');
  function slide(dir) { trackEl.scrollBy({ left: dir * Math.max(260, trackEl.clientWidth * 0.8) * (lang === 'ar' ? -1 : 1), behavior: 'smooth' }); }
  document.querySelector('.js-next').addEventListener('click', function () { slide(1); });
  document.querySelector('.js-prev').addEventListener('click', function () { slide(-1); });
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el || el.id === 'form_submit' || el.id === 'lang_toggle') return;
    track('cta_click', { cta_id: el.id, cta_name: el.dataset.track, language: lang });
  });
  var bar = document.getElementById('sticky-bar');
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { bar.classList.toggle('is-hidden', en[0].isIntersecting); }, { threshold: 0.12 }).observe(document.getElementById('book'));

  var q = new URLSearchParams(location.search).get('lang'), saved = null;
  try { saved = localStorage.getItem('damas_lang'); } catch (e) { }
  setLang(q || saved || 'en', false);
})();
