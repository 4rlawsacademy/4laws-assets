/* ═══ trust-belt-v1_3.js THE BLACK BELT KEY (the belt bench, Sat 12/12/26, founder's 'cut' 2:37 PM on Fable 5.2; way back: block v125_137 -> trust-belt-v1_2.js). The founder's ruling: the belt ladder is a product now, 4 LAWS BLACK BELT. 'For anyone who has never touched the belt system: it doesn't exist.' So this card is drawn ONLY when the house says the key is held (the reading's open = true: bought, or climbing before the cut, or given by the founder). Anyone else sees nothing, and anything this file remembered on the device is forgotten. A buyer with no belt yet sees the card under the product's own name with the first step. At a level tied to a module (Favorite Day, TODOS, Production Studio) one more button stands under the gold one: 'I prefer my own system or my own way.' One tap, no typing; the belt moves on. Whoever finishes that way reads HONORARY BLACK BELT. Everything else is v1_2: the hero full length between RIGHT NOW and the Trust Score, the name, the ladder, ONE gold button naming the next thing due, the best score, the arrival. Pairs with Main AUDIT 124 (deploy Main first; with an older Main nobody sees the card). Loaded by the PWS Talent block v125_138. ═══ */
(function () {
  if (window.TrustBelt && window.TrustBelt.cut >= 4) return;
  var DEPLOY = 'https://script.google.com/macros/s/AKfycbzHDY-xIM2EEajM7sr2erRrIOXHTH3DJnf6yojbk59_eBNKZcxKlS9p5Q99nKN8j8pa/exec';
  var SHEET = 'https://images.squarespace-cdn.com/content/v1/6759ae4c910c924d2a7bdecd/4bd76b61-ed53-498b-a106-4793adf58dcc/imgg-air-5egkz9v2.png?format=2500w';
  /* the six figures on the sheet, by the center of each, as a percent of the sheet's width */
  var CX = { white: 10.8, yellow: 26.7, orange: 42.5, green: 58.3, blue: 74.2, black: 90 };
  var ORDER = ['white', 'yellow', 'orange', 'green', 'blue', 'black'];
  var RING = { white: '#f2f2f2', yellow: '#ffe01a', orange: '#ffa31f', green: '#3aa655', blue: '#4a8cf5', black: '#2a2a2a' };
  var NAME = { white: ['White', 'Blanco'], yellow: ['Yellow', 'Amarillo'], orange: ['Orange', 'Naranja'], green: ['Green', 'Verde'], blue: ['Blue', 'Azul'], black: ['Black', 'Negro'] };
  var HOW = {
    white:  ['Your Favorite Day is built.', 'Tu Día Favorito está armado.'],
    yellow: ['A week of your Favorite Day, lived.', 'Una semana de tu Día Favorito, vivida.'],
    orange: ['Your todos, solved — not avoided.', 'Tus pendientes, resueltos — no evitados.'],
    green:  ['You made a Window. Something of yours exists.', 'Hiciste una Ventana. Algo tuyo existe.'],
    blue:   ['You passed the blue road: tone, importance, the line.', 'Pasaste el camino azul: el tono, la importancia, la línea.'],
    black:  ['You can name a broken law and enforce it.', 'Sabes nombrar una ley rota y hacerla cumplir.']
  };
  /* the door that comes with each belt, for the one arrow */
  var DOOR = { orange: ['#pwsTodoFab', 'You just earned your TODOS.', 'Acabas de ganarte tus PENDIENTES.'], green: ['a[href="/studio"]', 'You just earned the STUDIO.', 'Acabas de ganarte el ESTUDIO.'], blue: ['a[href="/life"]', 'You just earned LIFE Hall.', 'Acabas de ganarte el Salón LIFE.'] };
  /* a step with no page of its own: where its door is on this site */
  var TARGET = { todos: '/todos', studio: '/studio', life: '/life', trust: '/pws-trust' };
  var KEEP = 'trustbelt-last';
  var OWN = ['I prefer my own system or my own way', 'Prefiero mi propio sistema o mi propia manera'];
  var PRODUCT = ['4 LAWS Black Belt', 'Cinturón Negro de las 4 LEYES'];
  var seat = null, _data = null, _more = false, _busy = false;

  function lang() { try { var r = document.getElementById('pwsRoot'); if (r && r.getAttribute('data-lang')) return r.getAttribute('data-lang') === 'es' ? 'es' : 'en'; return (document.documentElement.lang || '').slice(0, 2) === 'es' ? 'es' : ((window._lang === 'es') ? 'es' : 'en'); } catch (e) { return 'en'; } }
  function T(pair) { return lang() === 'es' ? pair[1] : pair[0]; }
  function key() { try { var s = localStorage.getItem('4laws-session'), m = localStorage.getItem('4laws-member-id'); return (s && m) ? { sessionId: s, requestingMemberId: m } : null; } catch (e) { return null; } }
  function ask(body) {
    var k = key(); if (!k) return Promise.resolve(null);
    body.sessionId = k.sessionId; body.requestingMemberId = k.requestingMemberId; body.lang = lang();
    return fetch(DEPLOY, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); }).then(function (d) { return (d && d.status === 'ok' && d.reading) ? d.reading : null; }).catch(function () { return null; });
  }
  function look(mark) { return ask({ action: 'readerLook', mark: !!mark }); }
  /* the last reading this member's card showed, kept on this device so a refresh opens on the right belt */
  function remember(d) { try { var k = key(); if (!k || !d) return; localStorage.setItem(KEEP, JSON.stringify({ m: k.requestingMemberId, d: { open: d.open === true, ownWay: d.ownWay || '', honorary: !!d.honorary, current: d.current || '', belts: (d.belts || []).map(function (x) { return { id: x.id, held: !!x.held }; }), toward: d.toward || null, step: d.step || null, text: d.text || '', textEn: d.textEn || '', textEs: d.textEs || '', progress: d.progress || null, kind: d.kind || '' } })); } catch (e) {} }
  function recall() { try { var k = key(); if (!k) return null; var o = JSON.parse(localStorage.getItem(KEEP) || 'null'); return (o && o.m === k.requestingMemberId && o.d && o.d.belts && o.d.open === true) ? o.d : null; } catch (e) { return null; } }
  function forget() { try { localStorage.removeItem(KEEP); } catch (e) {} }
  /* a crop of the sheet: one hero, head to feet */
  function hero(belt, w, h) {
    var cx = CX[belt] || CX.white, bw = 15, y0 = 27, y1 = 71, bh = y1 - y0, x0 = cx - bw / 2;
    var px = (x0 / (100 - bw)) * 100, py = (y0 / (100 - bh)) * 100;
    return '<span style="display:block;width:' + w + 'px;height:' + h + 'px;background:url(' + SHEET + ') no-repeat;background-size:' + (10000 / bw) + '% ' + (10000 / bh) + '%;background-position:' + px + '% ' + py + '%;"></span>';
  }
  var css = '#trustBeltSeat{display:flex;align-items:center;gap:28px;margin:0 0 28px;padding:24px 28px;box-sizing:border-box;border:1px solid rgba(200,168,75,0.35);border-left:3px solid #c8a84b;border-radius:6px;background:linear-gradient(180deg,#14100a,#0b0906 70%,#100c07);box-shadow:0 10px 30px rgba(0,0,0,0.45),inset 0 1px 0 rgba(255,233,168,0.12);color:#f0e6cc;font-family:Cormorant Garamond,Georgia,serif;text-align:left;}' +
    '#trustBeltSeat .tb-hero{flex:0 0 auto;width:132px;height:206px;border-radius:14px;background:#fdf8ec;border:4px solid #c8a84b;overflow:hidden;cursor:pointer;padding:0;margin:0;-webkit-appearance:none;appearance:none;box-shadow:0 6px 22px rgba(0,0,0,0.55);transition:transform .25s ease;}' +
    '#trustBeltSeat .tb-hero:hover{transform:translateY(-2px) scale(1.02);}' +
    '#trustBeltSeat .tb-side{flex:1 1 auto;min-width:0;}' +
    '#trustBeltSeat .tb-name{font-family:Cinzel,serif;font-weight:900;font-size:44px;letter-spacing:0.08em;text-transform:uppercase;line-height:1.05;text-shadow:0 0 16px rgba(255,214,120,0.3);}' +
    '#trustBeltSeat .tb-ladder{display:flex;gap:8px;margin-top:16px;}' +
    '#trustBeltSeat .tb-ladder span{flex:1;height:14px;border-radius:7px;border:1px solid rgba(200,168,75,0.4);opacity:0.25;}' +
    '#trustBeltSeat .tb-ladder span.held{opacity:1;box-shadow:0 0 10px rgba(255,214,120,0.35);}' +
    '#trustBeltSeat .tb-btn{display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;min-height:60px;margin-top:20px;padding:10px 18px;font-family:Cinzel,serif;font-size:21px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;text-align:center;text-decoration:none;color:#1a1204 !important;background:linear-gradient(180deg,#ffe9a8,#e2bd5a 55%,#c8a84b);border:1px solid #fff1c4;border-radius:10px;cursor:pointer;-webkit-appearance:none;appearance:none;line-height:1.2;box-shadow:0 0 18px rgba(200,168,75,0.45);transition:transform .15s ease,box-shadow .25s ease;}' +
    '#trustBeltSeat .tb-btn:hover{transform:translateY(-1px);box-shadow:0 0 26px rgba(255,214,120,0.7);}' +
    '#trustBeltSeat .tb-own{display:block;width:100%;box-sizing:border-box;min-height:52px;margin-top:12px;padding:10px 16px;font-family:Cormorant Garamond,Georgia,serif;font-size:21px;font-style:italic;line-height:1.25;text-align:center;color:#ffe9a8;background:transparent;border:1px solid rgba(200,168,75,0.6);border-radius:10px;cursor:pointer;-webkit-appearance:none;appearance:none;transition:background .2s ease;}' +
    '#trustBeltSeat .tb-own:hover{background:rgba(200,168,75,0.14);}' +
    '#trustBeltSeat .tb-own[disabled]{opacity:0.5;cursor:default;}' +
    '#trustBeltSeat .tb-best{margin-top:12px;font-size:22px;line-height:1.3;color:#ffe9a8;}' +
    '#trustBeltSeat .tb-line{margin-top:14px;font-size:22px;font-style:italic;line-height:1.4;color:rgba(240,230,204,0.92);}' +
    '#trustBeltToast{position:fixed;z-index:9402;left:50%;bottom:92px;transform:translateX(-50%);max-width:min(420px,calc(100vw - 32px));padding:14px 20px;border:1px solid #c8a84b;border-radius:12px;background:linear-gradient(180deg,#2a2010,#120e06);color:#ffe9a8;font-family:Cormorant Garamond,Georgia,serif;font-size:21px;text-align:center;box-shadow:0 12px 36px rgba(0,0,0,0.65);animation:tbIn .4s ease;}' +
    '@keyframes tbIn{from{opacity:0;transform:translateX(-50%) translateY(6px)}to{opacity:1;transform:translateX(-50%)}}' +
    '@media (max-width:640px){#trustBeltSeat{gap:16px;padding:16px 14px;}#trustBeltSeat .tb-hero{width:92px;height:144px;border-width:3px;}#trustBeltSeat .tb-name{font-size:26px;}#trustBeltSeat .tb-ladder{gap:5px;margin-top:12px;}#trustBeltSeat .tb-ladder span{height:11px;}#trustBeltSeat .tb-btn{font-size:16px;min-height:54px;margin-top:14px;letter-spacing:0.1em;}#trustBeltSeat .tb-best,#trustBeltSeat .tb-line{font-size:19px;}#trustBeltSeat .tb-own{font-size:18px;min-height:48px;}}';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* his place on the page: right above the Trust Score (which is right under RIGHT NOW) */
  function sit() {
    var score = document.getElementById('pwsTrustScoreCascade'), now = document.getElementById('pwsNowHero');
    if (score && score.parentNode) { if (seat.nextSibling !== score || seat.parentNode !== score.parentNode) score.parentNode.insertBefore(seat, score); return true; }
    if (now && now.parentNode) { if (seat.previousSibling !== now || seat.parentNode !== now.parentNode) now.parentNode.insertBefore(seat, now.nextSibling); return true; }
    return false;
  }
  function build() {
    if (seat) return sit();
    if (!document.getElementById('pwsTrustScoreCascade') && !document.getElementById('pwsNowHero')) return false;
    var st = document.createElement('style'); st.id = 'trustBeltCss'; st.appendChild(document.createTextNode(css)); document.head.appendChild(st);
    seat = document.createElement('div'); seat.id = 'trustBeltSeat'; seat.style.display = 'none';
    /* the old seat in the bar, if an older file drew it on this page, is closed */
    try { var old = document.getElementById('trustBelt'); if (old && old.parentNode) old.parentNode.removeChild(old); var oc = document.getElementById('trustBeltCard'); if (oc && oc.parentNode) oc.parentNode.removeChild(oc); } catch (e) {}
    return sit();
  }
  function current() { return (_data && _data.current) ? _data.current : ''; }
  /* the next thing due for the next belt: the reading's 'toward' (Main AUDIT 123); with an older Main, the reading's own step */
  function due() {
    if (!_data) return null;
    if (_data.toward && _data.toward.step) return _data.toward;
    if (_data.step) return { step: _data.step, text: _data.text, textEn: _data.textEn, textEs: _data.textEs, progress: _data.progress };
    return null;
  }
  function render() {
    if (!seat) return;
    if (!_data || _data.open !== true) { seat.style.display = 'none'; seat.innerHTML = ''; return; }   /* no key: the belt does not exist here */
    var b = current(), fig = b || 'white';   /* a buyer with no belt yet: the card stands under the product's own name */
    var es = lang() === 'es', d = due(), step = d ? d.step : null, pr = d ? d.progress : null;
    var held = {}; (_data.belts || []).forEach(function (x) { if (x.held) held[x.id] = true; });
    var ladder = ORDER.map(function (id) { return '<span class="' + (held[id] ? 'held' : '') + '" style="background:' + RING[id] + '" title="' + esc(T(NAME[id])) + '"></span>'; }).join('');
    var name = !b ? T(PRODUCT) : (es ? ('Cinturón ' + NAME[b][1]) : (NAME[b][0] + ' Belt'));
    if (b === 'black' && _data.honorary) name = es ? 'Cinturón Negro Honorario' : 'Honorary Black Belt';
    var label = step ? ((es ? step.labelEs : step.labelEn) || step.label || '') : '';
    var href = step ? (step.page || TARGET[step.target] || '') : '';
    var btn = '';
    if (step && label && href) btn = '<a class="tb-btn" href="' + esc(href) + '">' + esc(label) + ' &rarr;</a>';
    else if (step && label && (step.target === 'day' || step.target === 'charles') && document.getElementById('pws108Day')) btn = '<button type="button" class="tb-btn" data-tb="day">' + esc(label) + '</button>';
    var best = '';
    if (pr && pr.best !== null && pr.best !== undefined && pr.pass) {
      best = pr.unit === 'level' ? (es ? ('Tu mejor: nivel ' + pr.best + '. Para pasar: nivel ' + pr.pass + '.') : ('Your best: level ' + pr.best + '. To pass: level ' + pr.pass + '.')) : (es ? ('Tu mejor: ' + pr.best + '. Para pasar: ' + pr.pass + '.') : ('Your best: ' + pr.best + '. To pass: ' + pr.pass + '.'));
    }
    var own = _data.ownWay ? ('<button type="button" class="tb-own" data-tb="own"' + (_busy ? ' disabled' : '') + '>' + esc(T(OWN)) + '</button>') : '';
    var said = d ? ((es ? d.textEs : d.textEn) || d.text || '') : '';
    var line = '';
    if (_more || !btn) { var how = b ? esc(T(HOW[b])) : ''; if (how || said) line = '<div class="tb-line">' + how + (how && said ? ' ' : '') + esc(said) + '</div>'; }
    seat.innerHTML = '<button type="button" class="tb-hero" data-tb="hero" style="border-color:' + ((b && RING[b]) || '#c8a84b') + '" aria-label="' + esc(name) + '">' + hero(fig, 124, 198) + '</button>' +
      '<div class="tb-side"><div class="tb-name" style="color:' + (!b ? '#ffe9a8' : (b === 'white' ? '#ffffff' : (b === 'black' ? '#e8e8e8' : RING[b]))) + '">' + esc(name) + '</div>' +
      '<div class="tb-ladder">' + ladder + '</div>' + btn + own + (best ? '<div class="tb-best">' + esc(best) + '</div>' : '') + line + '</div>';
    /* the picture fills its frame at either size */
    try { var fr = seat.querySelector('.tb-hero'), sp = fr.firstChild; sp.style.width = '100%'; sp.style.height = '100%'; } catch (e) {}
    seat.style.display = '';
  }
  function onTap(e) {
    var t = e.target; while (t && t !== seat && !(t.getAttribute && t.getAttribute('data-tb'))) t = t.parentNode;
    if (!t || t === seat) return;
    var what = t.getAttribute('data-tb');
    if (what === 'hero') { _more = !_more; render(); }
    else if (what === 'own') { ownWay(); }
    else if (what === 'day') { try { var dd = document.getElementById('pws108Day'); if (dd) dd.click(); } catch (e2) {} }
  }
  function toast(text) {
    var t = document.getElementById('trustBeltToast'); if (t) t.parentNode.removeChild(t);
    t = document.createElement('div'); t.id = 'trustBeltToast'; t.textContent = text; document.body.appendChild(t);
    setTimeout(function () { try { t.style.transition = 'opacity .8s'; t.style.opacity = '0'; setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 900); } catch (e) {} }, 5200);
  }
  function arrival(newly) {
    /* one warm line for the highest belt that just arrived, and one arrow at its door */
    var top = null; ORDER.forEach(function (id) { if (newly.indexOf(id) !== -1) top = id; }); if (!top) return;
    var es = lang() === 'es';
    toast(es ? ('Acabas de ganarte el cinturón ' + NAME[top][1].toLowerCase() + '.') : ('You just earned your ' + NAME[top][0].toLowerCase() + ' belt.'));
    var d = DOOR[top]; if (!d) return;
    setTimeout(function () { try { if (window.HouseArrows && window.HouseArrows.pointOnce && document.querySelector(d[0])) window.HouseArrows.pointOnce(d[0], d[1], d[2]); } catch (e) {} }, 2600);
  }
  function shut() { _data = null; forget(); render(); }
  function take(d) { if (d && d.belts) { if (d.open !== true) { shut(); return d; } _data = d; remember(d); render(); } return d; }
  function news(d) { try { var newly = ((d && d.open === true && d.belts) || []).filter(function (x) { return x.newly; }).map(function (x) { return x.id; }); if (newly.length) arrival(newly); } catch (e) {} }
  /* 'I prefer my own system or my own way': one tap, the house moves the belt on */
  function ownWay() {
    if (_busy || !_data || !_data.ownWay) return;
    _busy = true; render();
    var k = key(); if (!k) { _busy = false; return; }
    fetch(DEPLOY, { method: 'POST', body: JSON.stringify({ action: 'beltOwnWay', sessionId: k.sessionId, requestingMemberId: k.requestingMemberId, lang: lang(), level: _data.ownWay }) })
      .then(function (r) { return r.json(); })
      .then(function (o) { _busy = false; if (o && o.status === 'ok' && o.reading) { take(o.reading); news(o.reading); } else { render(); toast(lang() === 'es' ? 'Eso no se guardó. Intenta de nuevo.' : 'That was not kept. Try again.'); } })
      .catch(function () { _busy = false; render(); toast(lang() === 'es' ? 'Eso no se guardó. Intenta de nuevo.' : 'That was not kept. Try again.'); });
  }
  var _tries = 0, _watch = false;
  function boot() {
    if (!document.body) { setTimeout(boot, 60); return; }
    if (!key()) return;   /* a stranger sees nothing */
    if (!build()) { if (_tries++ < 80) setTimeout(boot, 250); return; }   /* the page's own boxes come first; wait for them (up to 20 s) */
    seat.addEventListener('click', onTap);
    var last = recall(); if (last) { _data = last; render(); }   /* the belt this member held last time, at once */
    if (!_watch) {
      _watch = true;
      /* keep the seat (the page redraws itself), and follow the EN / ES switch */
      setInterval(function () { try { if (seat && !document.body.contains(seat)) { sit(); render(); } } catch (e) {} }, 2000);
      try { var r = document.getElementById('pwsRoot'); if (r && window.MutationObserver) new MutationObserver(function () { render(); }).observe(r, { attributes: true, attributeFilter: ['data-lang'] }); } catch (e) {}
      /* coming back from a game in another tab, or back to this tab: read again, so the button names what is due now */
      var again = function () { if (document.visibilityState === 'visible') look(false).then(take); };
      document.addEventListener('visibilitychange', again);
      window.addEventListener('pageshow', function (ev) { if (ev && ev.persisted) again(); });
    }
    look(true).then(function (d) {
      if (!d || !d.belts) return;
      take(d);
      news(d);
    });
  }
  window.TrustBelt = { v: '1.3', cut: 4, data: function () { return _data; }, refresh: function () { return look(false).then(take); } };
  boot();
})();
