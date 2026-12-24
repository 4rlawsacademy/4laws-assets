/* ═══ house-scroll-v1_12.js GROW, CRECER (the marketing bench, Thu 12/24/26, founder's 'CUT' on Fable 5.2; way back: house-scroll-v1_10.js, the bar the pages were still loading, and house-scroll-v1_11.js, both still on the shelf). One change to v1_11: the gold oval reads CRECER when the house language is Spanish (it read GROW in both languages); GROW in English as before. The founder confirmed both Spanish words the same day: PROTEGER for the PROTECT door, CRECER for the oval. Nothing else moved. The four pages cut with this file (to-dos, Want-To, Trust, Studio) now load it by this exact name; any other page still loading v1_10 keeps the old TODOS / PWS bar until its own line is changed. Before this: ═══ */
/* ═══ house-scroll-v1_11.js GROW AND PROTECT (Sat 12/19/26; way back: house-scroll-v1_10.js, still on the shelf). The founder's step-language for his treasure journey (find it → grow it → protect it) now shows on the red bar itself. His own ruling: "I wouldn't put anymore on the top bar. Just change todos to Protect and the PWS Logo to Grow." (1) The TODOS door now reads PROTECT / PROTEGER. (2) The gold oval that used to say PWS now reads GROW (both the visible letters and its aria-label). Nothing else on the bar moved — SELF, STUDIO, FAMILY, TRUST, FUN stay exactly as they were, and the oval still links to the same page (/pws). The Spanish word for the oval has no toggle in this file (PWS never had one either — it was one hardcoded word); PROTEGER for the door is this bench's own guess, not yet confirmed by the founder. Before this: ═══ */
/* ═══ house-scroll-v1_10.js AI ON, AI OFF (Bench 60, Thu 11/26/26; way back: house-scroll-v1_8.js, still on the shelf). The founder's first look at v1_9 on the LIFE Hall: the chip hung out past the right end of the bar, and its words (DOC B / NO AI) did not say what it does. (1) The chip now reads AI ON (lit) and AI OFF (dim); in Spanish IA ON / IA OFF. (2) The bar measures the chip along with its doors, so the chip always sits inside the bar; on a phone it takes its own short line under the doors. (3) A visitor who is not signed in sees no chip (it could do nothing for them). Nothing else moved. Before this: ═══ */
/* ═══ house-scroll-v1_9.js THE AI TOGGLE (Bench 60, the product-revision bench, Wed 11/25/26; way back: house-scroll-v1_8.js, still on the shelf). AUDIT 99 THE SWITCH gave every member an aiOff flag and refused Doc B for anyone who turned him off; this cut gives every member the button to flip that flag from the bar. A small chip — DOC B (gold, lit) when on, NO AI / SIN IA (dimmed) when off — sits at the far right end of the crimson bar on every page that carries this script. Tap: the house is asked to flip the flag (aiSwitch), the chip changes immediately, localStorage is updated, and a 'houseAiChange' event fires so any chat on the page can grey or ungreyitself without a reload. The chip reads localStorage first (instant, no flash), then confirms with the house on load (academyStatus) so it is always in sync with the backend. Scales with --hsk like every other element. Nothing else moved. Before this: v1_8 THE BAR THAT FITS (LIFE bench, Sun 11/15/26; way back: house-scroll-v1_7.js). ═══ */
(function () {
  'use strict';
  if (window.HouseScroll && window.HouseScroll.v) return;

  var MAIN = 'https://script.google.com/macros/s/AKfycbzHDY-xIM2EEajM7sr2erRrIOXHTH3DJnf6yojbk59_eBNKZcxKlS9p5Q99nKN8j8pa/exec';
  var LOGO = 'https://images.squarespace-cdn.com/content/v1/6759ae4c910c924d2a7bdecd/a2eea043-07f6-47c0-8b79-85b1f4b886da/4LAWS+logo+print.jpg?format=500w';
  var ALWAYS = { home: 1, todos: 1, trust: 1 };
  var DOORS = [
    { k: 'life',   href: '/life',           en: 'SELF',   es: 'YO',        side: 'l', notEn: 'Not yet. Sit with Charles first; the game opens after.',            notEs: 'Todavía no. Siéntate primero con Charles; el juego se abre después.' },
    { k: 'todos',  href: '/todos',          en: 'PROTECT', es: 'PROTEGER', side: 'l', notEn: '', notEs: '' },
    { k: 'studio', href: '/studio',         en: 'STUDIO', es: 'ESTUDIO',   side: 'l', notEn: 'Not yet. Choose your talent project with your coach and this one opens.', notEs: 'Todavía no. Escoge tu proyecto de talento con tu coach y esta se abre.' },
    { k: 'home',   href: '/pws',            en: 'MY DAY', es: 'MI DÍA', side: 'c', notEn: '', notEs: '' },
    { k: 'family', href: '/family-atelier', en: 'FAMILY', es: 'FAMILIA',   side: 'r', notEn: 'Not yet. Live a few days in your own day; then the family comes in.',     notEs: 'Todavía no. Vive unos días en tu propio día; después entra la familia.' },
    { k: 'trust',  href: '/pws-trust',      en: 'TRUST',  es: 'CONFIANZA', side: 'r', notEn: '', notEs: '' },
    { k: 'fun',    href: '/music',          en: 'FUN',    es: 'DIVERSIÓN', side: 'r', notEn: 'Not yet. Finish one day and the Entertainment Center opens.',       notEs: 'Todavía no. Termina un día y se abre el Centro de Entretenimiento.' }
  ];
  var CSS = '' +
    '#hsScroll{--hsk:1;font-family:Cinzel,"Cormorant Garamond",Georgia,serif;position:relative;z-index:900;width:100vw;left:0;box-sizing:border-box;margin:0;padding:0;background:linear-gradient(180deg,#7a0f16 0%,#5a0a10 55%,#3d060b 100%);border-top:1px solid rgba(226,194,112,0.75);border-bottom:1px solid rgba(226,194,112,0.75);box-shadow:0 8px 26px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,236,180,0.18), inset 0 -1px 0 rgba(0,0,0,0.35);}' +
    '#hsScroll:before,#hsScroll:after{content:"";position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(226,194,112,0.7) 12%,rgba(226,194,112,0.7) 88%,transparent);pointer-events:none;}' +
    '#hsScroll:before{top:3px;}#hsScroll:after{bottom:3px;}' +
    'html,body{overflow-x:hidden;}' +
    '#hsScroll .hs-row{display:flex;align-items:center;justify-content:center;gap:0;max-width:1500px;margin:0 auto;padding:8px 10px;}' +
    '#hsScroll .hs-side{display:flex;flex:1 1 0;align-items:center;justify-content:space-evenly;gap:0;min-width:0;}' +
    '#hsScroll .hs-side.hs-r{justify-content:space-evenly;}' +
    '#hsScroll a.hs-door{position:relative;display:inline-block;text-decoration:none;color:rgba(240,214,150,0.88);font-size:calc(22px*var(--hsk));font-weight:700;letter-spacing:0.26em;text-transform:uppercase;padding:calc(18px*var(--hsk)) calc(14px*var(--hsk)) calc(16px*var(--hsk));white-space:nowrap;transition:color .25s,opacity .25s;}' +
    '#hsScroll a.hs-door:hover{color:#ffe9a8;}' +
    '#hsScroll a.hs-door.on{color:#fff6dc;text-shadow:0 0 14px rgba(255,224,150,0.75);}' +
    '#hsScroll a.hs-door.on:after{content:"";position:absolute;left:10px;right:10px;bottom:8px;height:3px;background:linear-gradient(90deg,transparent,#e2c270,transparent);box-shadow:0 0 8px rgba(255,214,120,0.6);}' +
    '#hsScroll a.hs-door.dim{color:rgba(240,214,150,0.32);cursor:pointer;}' +
    '#hsScroll a.hs-door.dim:hover{color:rgba(240,214,150,0.5);}' +
    '#hsScroll a.hs-door .hs-lamp{display:none;}' +
    '#hsScroll a.hs-door.dim .hs-lamp{display:inline-block;width:7px;height:7px;border-radius:50%;border:1px solid rgba(226,194,112,0.5);margin-left:7px;vertical-align:middle;background:transparent;}' +
    '#hsScroll .hs-mid{flex:0 0 auto;display:flex;align-items:center;justify-content:center;padding:0 calc(30px*var(--hsk));}' +
    '#hsScroll a.hs-home{display:flex;align-items:center;justify-content:center;width:calc(170px*var(--hsk));height:calc(68px*var(--hsk));border:none;background:transparent;text-decoration:none;filter:drop-shadow(0 0 10px rgba(255,214,120,0.35));transition:filter .25s;}' +
    '#hsScroll a.hs-home svg{width:100%;height:100%;display:block;}' +
    '#hsScroll a.hs-home.on{filter:drop-shadow(0 0 16px rgba(255,214,120,0.8));}' +
    '#hsScroll a.hs-home:hover{filter:drop-shadow(0 0 16px rgba(255,214,120,0.8));}' +
    '#hsScroll .hs-line{flex:0 0 calc(70px*var(--hsk));height:2px;background:linear-gradient(90deg,transparent,rgba(226,194,112,0.75));margin-right:-6px;}' +
    '#hsScroll .hs-line.hs-after{background:linear-gradient(90deg,rgba(226,194,112,0.75),transparent);margin-right:0;margin-left:-6px;}' +
    '#hsScroll .hs-say{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:8px;max-width:min(92vw,520px);background:#2a0407;border:1px solid rgba(226,194,112,0.7);color:#efe2bf;font-family:"Cormorant Garamond",Georgia,serif;font-size:19px;line-height:1.35;padding:12px 18px;border-radius:6px;box-shadow:0 10px 30px rgba(0,0,0,0.6);z-index:901;text-align:center;display:none;}' +
    '#hsScroll .hs-say.show{display:block;}' +
    '#hsScroll .hs-fold{display:none;}' +
    '#pwsBuckleRoot{display:none !important;}' +
    '#hsScroll.hs-tight .hs-line{display:none;}' +
    '#hsScroll.hs-narrow .hs-row{flex-wrap:wrap;padding:4px 0 6px;max-width:none;}' +
    '#hsScroll.hs-narrow .hs-side,#hsScroll.hs-narrow .hs-side.hs-r{flex:1 1 100%;display:flex;justify-content:space-evenly;gap:0;padding:0 6px;}' +
    '#hsScroll.hs-narrow .hs-side.hs-l{order:0;}#hsScroll.hs-narrow .hs-mid{order:1;}#hsScroll.hs-narrow .hs-side.hs-r{order:2;}' +
    '#hsScroll.hs-narrow a.hs-door{font-size:calc(18px*var(--hsk));letter-spacing:0.16em;padding:11px 2px 9px;flex:0 0 auto;}' +
    '#hsScroll.hs-narrow a.hs-door.on:after{left:0;right:0;bottom:5px;}' +
    '#hsScroll.hs-narrow .hs-mid{flex:1 1 100%;justify-content:center;padding:2px 0;}' +
    '#hsScroll.hs-narrow .hs-line{display:block;flex:0 0 56px;}' +
    '#hsScroll.hs-narrow a.hs-home{width:140px;height:56px;}' +
    /* ── AI toggle chip ── */
    '#hsScroll .hs-ai{display:flex;align-items:center;flex:0 0 auto;margin-left:calc(10px*var(--hsk));padding-left:calc(10px*var(--hsk));border-left:1px solid rgba(226,194,112,0.25);}' +
    '#hsScroll .hs-ai-btn{font-family:Cinzel,"Cormorant Garamond",Georgia,serif;font-size:calc(15px*var(--hsk));font-weight:700;letter-spacing:0.2em;text-transform:uppercase;background:none;border:1px solid rgba(226,194,112,0.45);border-radius:3px;padding:calc(5px*var(--hsk)) calc(8px*var(--hsk));cursor:pointer;white-space:nowrap;transition:color .2s,border-color .2s,opacity .2s;line-height:1;}' +
    '#hsScroll .hs-ai-btn.ai-on{color:rgba(240,214,150,0.88);border-color:rgba(226,194,112,0.6);}' +
    '#hsScroll .hs-ai-btn.ai-on:hover{color:#ffe9a8;border-color:rgba(226,194,112,0.9);}' +
    '#hsScroll .hs-ai-btn.ai-off{color:rgba(240,214,150,0.32);border-color:rgba(226,194,112,0.2);}' +
    '#hsScroll .hs-ai-btn.ai-off:hover{color:rgba(240,214,150,0.55);border-color:rgba(226,194,112,0.45);}' +
    '#hsScroll.hs-narrow .hs-side.hs-r{flex-wrap:wrap;}' +
    '#hsScroll.hs-narrow .hs-ai{flex:0 0 100%;margin-top:4px;margin-left:0;padding-left:0;border-left:none;border-top:1px solid rgba(226,194,112,0.2);width:100%;justify-content:center;padding-top:4px;order:3;}' +
    '#hsScroll.hs-narrow .hs-ai-btn{font-size:calc(12px*var(--hsk));}';

  function lang() { try { var l = localStorage.getItem('4laws-lang'); return l === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } }
  function creds() { var o = {}; try { o.memberId = localStorage.getItem('4laws-member-id') || ''; o.session = localStorage.getItem('4laws-session') || ''; } catch (e) {} return o; }
  function here() { var p = (location.pathname || '/').replace(/\/+$/, '') || '/'; return p.toLowerCase(); }
  function isHere(d) {
    var p = here();
    if (d.k === 'home') return p === '/pws' || p.indexOf('/pws-talent') === 0;
    if (d.k === 'fun') return /^\/(music|games|social|sports|movies|feed|entertainment)/.test(p);
    if (d.k === 'family') return p.indexOf('/family') === 0;
    if (d.k === 'trust') return p === '/pws-trust' || p.indexOf('/trust') === 0;
    if (d.k === 'studio') return p === '/studio' || p.indexOf('/production-studio') === 0 || p.indexOf('/lectern') === 0 || p.indexOf('/watch') === 0;
    return p === d.href || p.indexOf(d.href + '/') === 0;
  }

  /* ── doors: what is lit. null = unknown = fail open (all lit) ── */
  var _doors = null;
  function readCache() { try { var j = JSON.parse(localStorage.getItem('4laws-doors') || 'null'); if (j && j.doors && j.at && (Date.now() - j.at) < 86400000) return j.doors; } catch (e) {} return null; }
  function writeCache(doors) { try { localStorage.setItem('4laws-doors', JSON.stringify({ doors: doors, at: Date.now() })); } catch (e) {} }
  function lit(k) { if (ALWAYS[k]) return true; if (!_doors) return true; return _doors.indexOf(k) >= 0; }
  function fetchDoors() {
    var c = creds(); if (!c.memberId || !c.session) return;
    var ctl = ('AbortController' in window) ? new AbortController() : null; if (ctl) setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 12000);
    fetch(MAIN, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'doorsRead', memberId: c.memberId, sessionId: c.session }), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var d = j && (j.data || j);
        if (d && Object.prototype.toString.call(d.doors) === '[object Array]') { _doors = d.doors.map(String); writeCache(_doors); paint(); }
      })
      .catch(function () { /* Main does not know doors yet, or the road is slow: stay open */ });
  }

  /* ── AI toggle ── */
  var _aiOff = false;   /* default: Doc B is on */
  var _aiChip = null;
  var _aibusy = false;

  function aiReadCache() { try { return localStorage.getItem('4laws-ai-off') === '1'; } catch (e) { return false; } }
  function aiWriteCache(off) { try { localStorage.setItem('4laws-ai-off', off ? '1' : '0'); } catch (e) {} }

  function aiPaintChip() {
    if (!_aiChip) return;
    var L = lang();
    if (_aiOff) {
      _aiChip.textContent = L === 'es' ? 'IA OFF' : 'AI OFF';
      _aiChip.className = 'hs-ai-btn ai-off';
      _aiChip.title = L === 'es' ? 'La IA está apagada. Toca para encenderla.' : 'AI is off. Tap to turn it on.';
    } else {
      _aiChip.textContent = L === 'es' ? 'IA ON' : 'AI ON';
      _aiChip.className = 'hs-ai-btn ai-on';
      _aiChip.title = L === 'es' ? 'La IA está encendida. Toca para apagarla.' : 'AI is on. Tap to turn it off.';
    }
  }

  function aiFireEvent() {
    try { window.dispatchEvent(new CustomEvent('houseAiChange', { detail: { aiOff: _aiOff } })); } catch (e) {}
  }

  function aiToggle() {
    if (_aibusy) return;
    var c = creds(); if (!c.memberId || !c.session) return;
    _aibusy = true;
    var want = !_aiOff;
    _aiOff = want; aiWriteCache(want); aiPaintChip(); aiFireEvent();   /* optimistic */
    var ctl = ('AbortController' in window) ? new AbortController() : null; if (ctl) setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 14000);
    fetch(MAIN, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'aiSwitch', sessionId: c.session, requestingMemberId: c.memberId, off: want }),
      signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var d = j && (j.data || j);
        if (d && typeof d.aiOff !== 'undefined') {
          _aiOff = !!d.aiOff; aiWriteCache(_aiOff); aiPaintChip(); aiFireEvent();
        }
      })
      .catch(function () { /* optimistic already applied; leave as-is */ })
      .then(function () { _aibusy = false; });
  }

  function fetchAiStatus() {
    /* confirm aiOff against the live backend on page load; updates the chip quietly if localStorage was stale */
    var c = creds(); if (!c.memberId || !c.session) return;
    var ctl = ('AbortController' in window) ? new AbortController() : null; if (ctl) setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 12000);
    fetch(MAIN, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'academyStatus', sessionId: c.session, requestingMemberId: c.memberId }),
      signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var d = j && (j.data || j);
        if (d && typeof d.aiOff !== 'undefined') {
          var live = !!d.aiOff;
          if (live !== _aiOff) { _aiOff = live; aiWriteCache(live); aiPaintChip(); aiFireEvent(); }
        }
      })
      .catch(function () {});
  }

  /* ── draw ── */
  var root, say;
  function build() {
    var L = lang();
    var st = document.createElement('style'); st.id = 'hsScrollCss'; st.textContent = CSS; document.head.appendChild(st);
    root = document.createElement('nav'); root.id = 'hsScroll'; root.setAttribute('aria-label', '4 LAWS Academy');
    var row = document.createElement('div'); row.className = 'hs-row';
    var left = document.createElement('div'); left.className = 'hs-side hs-l';
    var right = document.createElement('div'); right.className = 'hs-side hs-r';
    var mid = document.createElement('div'); mid.className = 'hs-mid';
    var l1 = document.createElement('span'); l1.className = 'hs-line';
    var l2 = document.createElement('span'); l2.className = 'hs-line hs-after';
    var home = DOORS.filter(function (d) { return d.k === 'home'; })[0];
    var hm = document.createElement('a'); hm.className = 'hs-home'; hm.href = home.href; hm.title = L === 'es' ? 'Mi Día · casa' : 'My Day · home'; hm.setAttribute('data-door', 'home');
    hm.innerHTML = '<svg viewBox="0 0 140 56" xmlns="http://www.w3.org/2000/svg" aria-label="' + (L === 'es' ? 'Crecer' : 'Grow') + '">' +
      '<ellipse cx="70" cy="28" rx="67" ry="25" fill="#040608" stroke="#c8a84b" stroke-width="2"/>' +
      '<ellipse cx="70" cy="28" rx="60" ry="18" fill="none" stroke="rgba(200,168,75,0.28)" stroke-width="0.75"/>' +
      '<circle cx="11" cy="16" r="2.5" fill="rgba(200,168,75,0.6)"/><circle cx="129" cy="16" r="2.5" fill="rgba(200,168,75,0.6)"/>' +
      '<circle cx="11" cy="40" r="2.5" fill="rgba(200,168,75,0.6)"/><circle cx="129" cy="40" r="2.5" fill="rgba(200,168,75,0.6)"/>' +
      '<polygon points="70,2 73,7 70,12 67,7" fill="rgba(200,168,75,0.7)"/>' +
      '<text x="70" y="34" text-anchor="middle" font-family="Cinzel,serif" font-size="18" font-weight="900" fill="#f0e6cc" letter-spacing="3">' + (L === 'es' ? 'CRECER' : 'GROW') + '</text></svg>';
    mid.appendChild(l1); mid.appendChild(hm); mid.appendChild(l2);
    DOORS.forEach(function (d) {
      if (d.k === 'home') return;
      var a = document.createElement('a'); a.className = 'hs-door'; a.href = d.href; a.setAttribute('data-door', d.k);
      a.textContent = L === 'es' ? d.es : d.en;
      var lamp = document.createElement('span'); lamp.className = 'hs-lamp'; a.appendChild(lamp);
      a.addEventListener('click', function (ev) {
        if (a.classList.contains('dim')) { ev.preventDefault(); speakNot(d); }
      });
      (d.side === 'l' ? left : right).appendChild(a);
    });

    /* ── AI chip ── */
    var aiWrap = document.createElement('div'); aiWrap.className = 'hs-ai';
    _aiChip = document.createElement('button'); _aiChip.type = 'button';
    aiPaintChip();
    _aiChip.addEventListener('click', aiToggle);
    var c0 = creds(); if (!c0.memberId || !c0.session) aiWrap.style.display = 'none';   /* v1.10: no chip for a visitor */
    aiWrap.appendChild(_aiChip);
    right.appendChild(aiWrap);

    row.appendChild(left); row.appendChild(mid); row.appendChild(right);
    root.appendChild(row);
    say = document.createElement('div'); say.className = 'hs-say'; root.appendChild(say);
    paint();
  }
  /* the band runs edge to edge whatever box it was born in: measure where the wrapper put it and slide it to the screen's left edge */
  /* the band wears the page's own width: it finds the page column right under it (the first sizable block that
     follows the scroll) and takes that block's left edge and width -- a crown on the page, not a bar across the sky.
     If no column is found (a bare page), it runs edge to edge. */
  function column() {
    var n = root.nextElementSibling, tries = 0;
    while (n && tries < 8) {
      if (n.nodeType === 1 && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE' && n.tagName !== 'LINK') {
        var r = n.getBoundingClientRect();
        if (r.width >= 300 && r.height >= 60) return r;
      }
      n = n.nextElementSibling; tries++;
    }
    var p = root.parentNode; if (p && p.nodeType === 1 && p !== document.body) { var pr = p.getBoundingClientRect(); if (pr.width >= 300) return pr; }
    return null;
  }
  function align() {
    if (!root) return;
    root.style.left = '0px'; root.style.width = '100vw';
    var mine = root.getBoundingClientRect().left;
    var c = column();
    if (c) { root.style.left = (c.left - mine) + 'px'; root.style.width = Math.round(c.width) + 'px'; }
    else if (Math.abs(mine) > 0.5) root.style.left = (-mine) + 'px';
    fit();
  }
  /* v1.8 THE BAR THAT FITS: the letters fit the bar. Everything in the wide row scales with one number (--hsk),
     so one measure at full size tells how much to shrink. Each side keeps the same width, so PWS stays dead center. */
  var MINK = 0.72;
  function sumW(side, chip) { var t = 0, a = side.querySelectorAll('a.hs-door'); for (var i = 0; i < a.length; i++) t += a[i].getBoundingClientRect().width; if (chip) { var c = side.querySelector('.hs-ai'); if (c) { var cw = c.getBoundingClientRect().width; if (cw) t += cw + 12; } } return t; }
  function fit() {
    if (!root) return;
    try {
      var left = root.querySelector('.hs-l'), right = root.querySelector('.hs-r'), mid = root.querySelector('.hs-mid');
      root.classList.remove('hs-narrow'); root.classList.remove('hs-tight'); root.style.setProperty('--hsk', '1');
      var W = root.getBoundingClientRect().width; if (!W) return;
      if (W > 1500) W = 1500;
      var side = Math.max(sumW(left), sumW(right, true));
      if (!side) return;
      var narrow = W <= 700;
      if (!narrow) {
        var need = 2 * side + mid.getBoundingClientRect().width + 24;
        if (need > W) {
          root.classList.add('hs-tight');
          side = Math.max(sumW(left), sumW(right, true));
          need = 2 * side + mid.getBoundingClientRect().width + 24;
          if (need > W) { var k = (W - 24) / (need - 24) * 0.985; if (k < MINK) narrow = true; else root.style.setProperty('--hsk', k.toFixed(3)); }
        }
      }
      if (narrow) {
        root.classList.remove('hs-tight'); root.classList.add('hs-narrow'); root.style.setProperty('--hsk', '1');
        var row = Math.max(sumW(left), sumW(right)) + 12 + 24;
        if (row > W) root.style.setProperty('--hsk', Math.max(0.5, (W - 36) / (row - 36) * 0.985).toFixed(3));
      }
    } catch (e) {}
  }
  function paint() {
    if (!root) return;
    var any = false;
    DOORS.forEach(function (d) {
      var a = root.querySelector('[data-door="' + d.k + '"]'); if (!a) return;
      var on = isHere(d); if (on) any = true;
      a.classList.toggle('on', on);
      if (d.k !== 'home') a.classList.toggle('dim', !lit(d.k));
    });
    if (!any) { /* a page off the map (Arrival, a weapon): nothing lit, the logo still glows as home */ }
  }
  var _sayT = null;
  function speakNot(d) {
    var L = lang(); var t = L === 'es' ? d.notEs : d.notEn; if (!t) return;
    say.textContent = t; say.classList.add('show');
    clearTimeout(_sayT); _sayT = setTimeout(function () { say.classList.remove('show'); }, 5200);
    try { if (window.CharlesVoice && window.CharlesVoice.say) window.CharlesVoice.say(t); } catch (e) {}
  }

  /* ── the page's own PWS buckle line goes: the scroll carries it now. Found by shape, not by id (the live page may name it
        differently than the shell on file): any oval with the word PWS drawn in it, outside the scroll, and the whole line it sits on. ── */
  function sweepBuckle() {
    try {
      var hit = false;
      var known = document.querySelectorAll('#pwsBuckleRoot, .pws-buckle-link');
      for (var i = 0; i < known.length; i++) { var k = known[i]; if (root && root.contains(k)) continue; var box = k.id === 'pwsBuckleRoot' ? k : (k.parentNode || k); box.style.setProperty('display', 'none', 'important'); hit = true; }
      var texts = document.querySelectorAll('svg text');
      for (var j = 0; j < texts.length; j++) {
        var t = texts[j]; if (root && root.contains(t)) continue;
        if ((t.textContent || '').trim() !== 'PWS') continue;
        var svg = t.ownerSVGElement || t.closest('svg'); if (!svg) continue;
        var line = svg.closest('a') || svg; var box2 = line.parentNode && line.parentNode !== document.body ? line.parentNode : line;
        /* only a small ornament line, never a big section */
        var r = box2.getBoundingClientRect(); if (r.height > 140) box2 = line;
        box2.style.setProperty('display', 'none', 'important'); hit = true;
      }
      return hit;
    } catch (e) { return false; }
  }
  /* ── mount: before its own tag when the tag is in the body; else at the top of the body ── */
  function mount() {
    var cs = document.currentScript;
    _aiOff = aiReadCache();   /* read localStorage before build() so the chip is right on first paint */
    build();
    if (cs && cs.parentNode && cs.parentNode !== document.head && document.body && document.body.contains(cs)) { cs.parentNode.insertBefore(root, cs); }
    else if (document.body) { document.body.insertBefore(root, document.body.firstChild); }
    else { document.addEventListener('DOMContentLoaded', function () { document.body.insertBefore(root, document.body.firstChild); }); }
    _doors = readCache(); paint(); fetchDoors();
    fetchAiStatus();   /* confirm aiOff against the live backend */
    align(); setTimeout(align, 60); setTimeout(align, 400); setTimeout(align, 1200); setTimeout(align, 3000);
    sweepBuckle(); [200, 600, 1500, 3000, 6000].forEach(function (ms) { setTimeout(sweepBuckle, ms); });
    document.addEventListener('DOMContentLoaded', sweepBuckle); window.addEventListener('load', sweepBuckle);
    window.addEventListener('resize', align);
    window.addEventListener('load', align);
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { align(); }); } catch (e) {}
  }
  if (document.currentScript && document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);

  window.HouseScroll = {
    v: 1, cut: '1.12',
    doors: function () { return _doors ? _doors.slice() : null; },
    relight: function () { paint(); align(); },
    earn: function (k) {
      k = String(k || ''); if (!k) return;
      if (!_doors) _doors = [];
      if (_doors.indexOf(k) < 0) _doors.push(k);
      writeCache(_doors); paint();
      var c = creds(); if (!c.memberId || !c.session) return;
      try { fetch(MAIN, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'doorsEarn', memberId: c.memberId, sessionId: c.session, door: k }) }).catch(function () {}); } catch (e) {}
    },
    aiOff: function () { return _aiOff; }
  };
})();
