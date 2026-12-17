/* ============================================================
   DOCB-REMINDERS.JS v2.15 — THE SHARE SHEET, MENDED FROM HERE (Wed 12/16/26;
   the founder: the Share engine is pasted into about twenty pages' own
   Settings; "I have to go through the entire website and replace all the
   code injection files... like 20 places?"). No. Every page that carries
   the Share engine already seats this organ, so the organ mends the old
   engine (v2.1) where it stands, on every page at once:
   1. CLOSE and the language button no longer sit on top of each other on
      the Share sheet (two small style lines, for members and visitors).
   2. PICK SOMEONE FROM MY PEOPLE is left off the Share sheet when the
      member has no people saved.
   A page that already holds engine v2.2 is left alone -- it does both itself.
   No backend change, no page paste. Way back: v2.14 on GitHub.
   Cumulative on:
   DOCB-REMINDERS.JS v2.14 — THE PICKER ON TOP (Tue 12/15/26; the founder,
   sharing a page: "I click Pick Someone From My People and nothing happens.
   It's totally dead... It wasn't dead, but it was invisible. When I closed
   the share window, there was the Who?").
   1. THE PICKER ON TOP. The WHO? picker stood at layer 9500; the Share
      sheet that calls it stands at 2147483000, so the picker opened
      underneath it. The picker now stands above every sheet in the house,
      and the organ's small toast above the picker.
   2. HOW MANY PEOPLE. A new public hand, DocBReminders.peopleCount(cb),
      tells a page how many people the member has (house book + the dropped
      address book), so a page can leave the MY PEOPLE door off when there
      is no one behind it.
   No backend change, no Main deployment. Way back: v2.13 on GitHub.
   Cumulative on:
   DOCB-REMINDERS.JS v2.13 — THE STILL FORM (the Twilio bench, Sun 10/11/26
   night; the founder set a reminder for 7:15 and the list said 8:12; again,
   and it said 8:18 -- each time exactly one hour after he pressed Save).
   1. THE STILL FORM. Every 45 seconds the organ fetched the list and rebuilt
      the whole drawer, the open form included: whatever was typed was wiped
      and the time box went back to "an hour from now", under the member's
      hands. The timed sweep no longer redraws the drawer while a form in it
      is open (+ New reminder, + New meeting, a meeting's reschedule). The
      badge and the Veil still update; the list catches up when the form
      closes.
   2. THE CLOCK, EVERY DOOR. v2.12 wrote the time out for reminders only.
      The meeting form and a meeting's reschedule handed the house the same
      bare number and were refused the same way ("Couldn't create the
      meeting -- check your connection"). post_() now writes any remindAt or
      startAt out before it leaves.
   No backend change, no Main deployment. Way back: v2.12 on GitHub.
   Cumulative on:
   DOCB-REMINDERS.JS v2.12 — THE CLOCK THE HOUSE CAN READ (the Twilio bench,
   Sun 10/11/26; the founder, testing reminder texts: "Couldn't save the
   reminder" from the + New reminder form, every time). The form handed the
   house its time as a bare number; the house (PWS.gs handlePWSReminderAdd)
   reads a time only when it is written out, and refused it as unreadable.
   Reminders set by talking to Doc B were never affected. One line in add()
   now writes the number out before it leaves. No backend change, no Main
   deployment. Nothing else moved. Way back: v2.11 on GitHub.
   Cumulative on:
   DOCB-REMINDERS.JS v2.11 — THE NEW PERSON (Bench 46, Mon 10/5/26; the
   founder, in a todo's CONTACTS: "I expected a button that is visible that
   says + Contact and a form pops out. Or better yet, have the Reach My
   People contact form to fill out, so it adds it to that list"). The WHO?
   picker -- the one door every page opens: the wall's Reach My People, the
   rooms' CONTACTS, the Encore, Meetings -- now opens with a BIG GOLD
   "+ NEW PERSON" button at the very top, before the search. Tap it: name,
   phone, email; ADD files the person to the house book and, when a page
   was asking "who?", hands them straight to the page. When a search finds
   no one, the same button appears with the typed name already in it.
   (A v2.10 of this hand was cut 9/26 but never reached GitHub; this is it
   again, on the live v2.10.1.) Nothing else moved.
   Cumulative on:
   DOCB-REMINDERS.JS v2.10.1 — THE ONE PERSON (Bench 43, Mon 9/28/26; v2.10.1: the gate's
   catch -- a different phone or email on both cards is disqualifying, so two people who share
   a name are never folded; the six-Sarahs case is unchanged, none of them carried a phone twice)
   the founder, looking at six Sarah Dolvens in the picker: "each time I
   enter information, it creates a new contact, and there's no way to
   delete them. That's not right." Cumulative on v2.9 below. Way back:
   v2.9 on GitHub.)
   1. ONE PERSON, ONE CARD. The house book now recognizes a person by
      phone, by email, or by kin-name (backslashes from vCard imports
      stripped; "Esq.", "Jr.", "PA-C" and single-letter initials set
      aside; first and last name compared) — so "Sarah Dolven\, Esq",
      "Sarah E. Dolven" and "Sarah E. Dolven, Esq." are one Sarah. Every
      fill and every enrichment lands on that one card; the fullest name
      stands. The picker pools by the same rule.
   2. A CARD YOU CAN FIX AND REMOVE. Each row in the picker has a pencil
      (edit name, phone, email, note — the address rides in the note) and
      an X (removed from the house: hidden from every list, kept in the
      house row's own "hidden" list so a window's copy can't resurrect it).
   3. MERGE THE DOUBLES. One button at the head of the picker folds every
      set of matching cards into one, keeping every filled field, and
      says how many became how many.
   4. The note (address, organization, role) now shows on the row.
   ============================================================ */
/* ============================================================
   DOCB-REMINDERS.JS v2.9 — THE FAVORITE DAY BRIDGE (Bench 41, Fri 9/25/26;
   the founder: an appointment can ask to "appear on My Favorite Day, but
   only that day... a reminder that the appointment is there and an easy
   bridge to the Keeper"). On the PWS station page (/pws) the organ reads
   the Appointment Keeper's row ('__appointment_keeper__', written by
   /appointment-keeper v3.0) and, when TODAY has an appointment marked
   onFavoriteDay, stands one slim line at the top of the page --
   📅 2 today · Esther's class 7 PM · OPEN THE KEEPER → -- that opens the
   Keeper on today. Not an activity: earns nothing, blocks nothing, shown
   only on that day. Clinical appointments show their pseudonym only. The
   organ reads the row it already fetches for the house book; no new call.
   Pages also seat the organ with ?v=20260925 to fetch this cut. v2.8
   stands below.
   ============================================================
   DOCB-REMINDERS.JS v2.8 — THE PEOPLE HAND (Bench 41, Sun 9/13/26; the
   founder: "put the contacts into GitHub... then I can access it from
   anywhere"). The picker leaves /todos and lives HERE, in the organ every
   page seats: one hand, DocBReminders.pickPerson(cb), opens a big centered
   sheet -- WHO? -- that searches the house book AND the member's dropped
   address book together (the compact book /todos keeps on the device under
   '4laws-book-drop_<memberId>'; the organ reads it, never writes it);
   matches stand big with phone and email; ＋ hands the person back to the
   page that asked (a room's Contacts, a Window, a form) and files them in
   the house book too. DocBReminders.openBook() opens the same sheet to
   browse and ＋ into the house with no page waiting. The Meetings form's
   FROM THIS HOUSE now opens this sheet as well (the in-drawer list stays
   for the drawer). One picker, every page. v2.7 stands below.
   ============================================================
   DOCB-REMINDERS.JS v2.7 — THE HOUSE BOOK (Bench 41, Sat 9/12/26; the
   founder: "instead of entering contacts manually, why can't they have
   access to my contacts on my device?... I want this badly... the
   difference between a Ford and a Cadillac for the butler work").
   ONE BOOK FOR THE WHOLE HOUSE: every contact the Butler ever seated in
   any room (read from every window's config through pwsGetEquipAll,
   read-only) plus everyone picked from the phone, merged by name into one
   library. The book's own additions and enrichments live on ONE reserved
   equip row, '__house_book__' (the same trick /todos uses for its
   checklist: a key no real activity can ever be named), saved through
   pwsSaveEquip -- so a pick on the phone is on the Mac at the next load.
   No backend change.
   FROM MY PHONE (in the Meetings form): the browser's Contact Picker
   (Safari on iPhone, Chrome on Android) opens the phone's own contacts;
   the member taps people; name, phone and email land in the guests AND in
   the book. Where no picker exists (the Mac) the button says so honestly
   and points to the .vcf road. Never the whole address book -- only who
   was chosen, each time.
   FROM THIS HOUSE (every device): the book as a picker -- a search box,
   one tap per person into the guests; a person missing a number or an
   email shows the gap, and ✎ opens a small card (phone, email, link) --
   fill it, save, and the book is richer from then on.
   HONEST LINE (gate's catch, 9/12): the picker is Android's alone -- every
   iPhone browser is WebKit -- so the fallback names the iPhone road exactly.
   Public hands for the pages: DocBReminders.pickFromPhone(cb),
   DocBReminders.houseBook(cb), DocBReminders.addToHouse(contact).
   v2.6 stands below.
   ============================================================
   DOCB-REMINDERS.JS v2.6 — THE KEYED DRAWER (Bench 41, Sat 9/12/26; the
   founder, testing the Arsenal's doors from the LIFE Hall: Meetings
   "took me to PWS talent, in other words to my working page, which is
   nothing"). The wall's doors carry keys now; this organ rides ten pages,
   so the reader lives HERE once and every page learns it at once:
     <page>#weapon=reminders  -> the drawer opens with + NEW REMINDER open
     <page>#weapon=meetings   -> the drawer opens with + NEW MEETING open
   The key is stripped from the address after landing (a reload does not
   re-open). Other keys (timer, sign, form...) belong to the page's own
   brain and are left untouched. Nothing else moved; v2.5 stands below.
   Fleet law: pages that seat this organ bump ?v= on its line to fetch it.
   ============================================================
   DOCB-REMINDERS.JS v2.5 — A MESSAGE YOU LEFT FOR SOMEONE (9/5/26, the
   founder: "we're one step away... cut"). Meetings: a reminder with a
   guest list, a door, and an owner -- carved with his rulings:
   - a guest bows out alone, no reason asked ("it's their group, not ours");
   - the owner (whoever made it, on whatever page) alone holds Cancel
     and Reschedule;
   - the choices unfold, they do not crowd (tap a meeting, its options
     open; nothing stacked on its face).
   In the panel: "+ NEW MEETING" (title, time, once/daily/weekly, a Zoom
   or other link, guests one per line as "Name, phone"), a MEETINGS
   section above the personal reminders. In the Veil: a meeting rises on
   every guest's device at once with Join -> (the door), Later, and
   Can't make it for guests. Guest identity is PHONE -- the one identity
   the house already trusts; a phone that belongs to a member puts the
   meeting in their own Veil, an outsider's phone goes to the Twilio
   queue (PWS.gs Build 32). Recurrence: the client computes the next
   occurrence; a happening-now meeting counts on the badge for an hour.
   Honest limits, named: meeting "seen" is per page-load only (a live
   meeting re-rises on reload within its hour); resolving "everyone
   present here" into guests is the next cut (needs the room's member
   roster); the Companion's mediation hook and the Armory key call
   DocBReminders.createMeeting() when they are built. Two independent
   fetches -- a meetings failure never blanks the reminders.
   v2.4.1's crown stands below.
   ============================================================
   DOCB-REMINDERS.JS v2.4.1 — THE HONEST FORM (external gate catch, 9/5/26):
   the new "+ NEW REMINDER" form confirmed success even when every save
   failed -- it counted successes and never failures, the exact bug the
   AI road already had cured in /todos v64.11. Cured, not argued: the
   form now mirrors harvest()'s own branching -- success only when
   something truly saved, an honest failure line otherwise, and on total
   failure the form stays open with the member's words still in it.
   The rest of v2.4 stands below.
   ============================================================
   DOCB-REMINDERS.JS v2.4 — FROM ANYWHERE (9/5/26, the founder: "I want to
   set reminders from anywhere the idea comes to mind, not just when
   working todos" -- and until now only /todos's own room knew the trick).
   Two roads, both in this one file so every page inherits them on purge:
   1. "+ NEW REMINDER" inside the panel -- message, a time picker, and an
      optional chain (every N minutes × count). Deterministic, no Doc B
      needed, so it works even on pages with no chat at all (/studio,
      /atelier, /doc-b-ai). Room label = the page title.
   2. THE VOICE ROAD, portable: promptClause() (THE KEPT WORD with the
      member's live clock -- the exact words /todos field-proved) and
      harvest(reply, room) (every REMINDER_SET line parsed, series-aware,
      seated, honestly toasted, stripped from the reply). Any Doc B room
      adds one guarded line to its prompt and one to its landing. Wired
      this cut into /pws-trust's coaches, /talent-1's coaches, /studio-
      create's Doc B, /ai-companion's session, and /pws's tool-room
      overlay + header co-pilot. The organ carries its own small toast
      so no room has to lend one. v2.3's crown stands below.
   ============================================================
   DOCB-REMINDERS.JS v2.3 — THE MID-RIGHT TAB & THE SERIES (9/5/26, the
   founder's first live field test of v2.2). Three cures:
   1. THE MID-RIGHT TAB -- the LIFE companion chip (life-companion.js,
      left:12px bottom:88px) and this organ's drawer (bottom:72px left:16px)
      both claimed the same corner; the founder's screenshot showed the
      LVL chip sitting on top of his reminder list. Every corner on this
      fleet is already spoken for -- LIFE bottom-left, the TODOS/TRUST
      pills bottom-center, Winston's badge and Find-ME on the right -- so
      the badge is now a tab on the mid-right EDGE, and the drawer opens
      as a centered panel under the Veil, where nothing else lives.
      The drawer gained its own × close.
   2. THE SERIES -- reminders born as a chain (every 5 minutes until the
      call is made) carry a shared seriesId. The drawer folds a chain
      into ONE line with a ×N tag; the badge counts a chain once; Done on
      any sibling flips the whole chain locally and pulls its queued
      siblings out of the Veil -- the server (PWS.gs Build 31.2) cascades
      the same way. Founder's ruling: "calls should stop once I click done."
   3. add() carries seriesId through to the backend.
   v2.2's crown stands below, unchanged in substance.
   ============================================================
   DOCB-REMINDERS.JS v2.2 — THE CLOSED DOOR (external gate catch, 9/4/26):
   the four backend handlers this organ talks to had no authentication at
   all -- v2.0/v2.1 never sent a sessionId because nothing asked for one.
   Now every request carries the session, injected once inside post_()
   so it can never be forgotten at a call site, matching the backend's
   own new pwsAuth_ gate on all four reminder actions (PWS.gs Build 31.1
   THE CLOSED DOOR). Reads the same shared '4laws-session' key every
   other page on this fleet already relies on for login state.
   v2.1's crown stands below, unchanged in substance.
   ============================================================
   DOCB-REMINDERS.JS v2.1 — THE ALARM CLOCK CHIP (9/4/26): the founder's
   own naming ruling, so Timer and Reminders never get confused for the
   same tool again -- Timer wears a stopwatch, Reminders wears the alarm
   clock. One addition: open() lets a room's own Accessories tile open
   this same drawer, not only the corner badge (see /todos v64.13's new
   REMINDERS chip). renderDrawer() guarded against a missing shell, in
   case open() is ever called before boot() found a member key to work
   with. v2.0's crown stands below, unchanged in substance.
   ============================================================
   DOCB-REMINDERS.JS v2.0 — THE CROSS-DEVICE WORD
   (Bench 34, 9/4/26, founder's field wound: v1.1 lived only in the
   browser that set it -- "why do I have to go to each device and set
   a separate reminder?" This platform is aiming to be a sellable
   product, not a personal device habit. Cure: the same Veil/scroll/
   quiet-completion design, now reading and writing a real backend
   store (MemberReminders sheet, Build 31 THE CROSS-DEVICE WORD in
   PWS.gs/Code.gs) instead of localStorage. Nothing about how this
   LOOKS or FEELS changed -- only where the words actually live.

   Member identity: reads the same shared localStorage key every
   sibling organ on this fleet already relies on ('4laws-member-id').
   If that key is missing, this organ renders nothing at all -- never
   breaks a page, same law v1.x always kept.

   BREAKING CHANGE from v1.1, deliberate and documented: add() now
   returns a Promise (it must ask the server), not an id synchronously.
   The one caller on the fleet today (/todos THE KEPT WORD) is updated
   in the same cut as this file -- see /todos v64.12.

   ADOPTION (unchanged, one line per page):
   <script src="https://cdn.jsdelivr.net/gh/4rlawsacademy/4laws-assets@main/docb-reminders.js"></script>

   Public API:
     DocBReminders.add({ msg, remindAt, room }) -> Promise<id|null>
     DocBReminders.refresh() -- force a re-check against the server now
   ============================================================ */
(function () {
  'use strict';
  if (window.DocBReminders) { return; }

  var POST_URL = 'https://script.google.com/macros/s/AKfycbzHDY-xIM2EEajM7sr2erRrIOXHTH3DJnf6yojbk59_eBNKZcxKlS9p5Q99nKN8j8pa/exec';
  var MEMBER_KEY = '4laws-member-id';
  var SESSION_KEY = '4laws-session'; /* v2.2: the backend's four reminder handlers now require this, matching every other sensitive PWS.gs endpoint's pwsAuth_ gate */
  var SEEN_THIS_LOAD = {}; /* v1.0's own rule, unchanged: a reminder queues into the Veil once per page-load */
  var cache = []; /* last list fetched from the server -- render reads this, never the network directly */
  var listInFlight = false;

  function memberId() {
    try { return localStorage.getItem(MEMBER_KEY) || ''; } catch (e) { return ''; }
  }
  function sessionId_() {
    try { return localStorage.getItem(SESSION_KEY) || ''; } catch (e) { return ''; }
  }
  function lang() {
    try {
      if (document.body && document.body.className.indexOf('lang-es') !== -1) { return 'es'; }
      return (localStorage.getItem('4laws-lang') === 'es') ? 'es' : 'en';
    } catch (e) { return 'en'; }
  }
  function T(o) { return o[lang()] || o.en; }
  function nowMs() { return (new Date()).getTime(); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* v2.13: the house reads a time only when it is written out. Any bare number of milliseconds
     (the reminder form, the meeting form, a meeting's reschedule) is written out here, once, for every door. */
  function clockWords_(v) {
    if (v === undefined || v === null || v === '') { return v; }
    if (typeof v === 'number' || /^\d{11,}$/.test(String(v))) { var dC = new Date(Number(v)); if (!isNaN(dC.getTime())) { return dC.toISOString(); } }
    return v;
  }
  /* v2.13 THE STILL FORM: is the member in the middle of filling a form in the drawer? */
  function fillingForm_() { return !!(formOpen || mtgFormOpen || reschedMtg); }
  function post_(body) {
    if (body) { if (body.remindAt !== undefined) { body.remindAt = clockWords_(body.remindAt); } if (body.startAt !== undefined) { body.startAt = clockWords_(body.startAt); } }
    body.sessionId = sessionId_(); /* v2.2: every action on this backend is now auth-gated; inject once here so no call site can forget it */
    return fetch(POST_URL, {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'text/plain;charset=utf-8' } /* matches the fleet's existing no-preflight POST convention */
    }).then(function (r) { return r.json(); });
  }

  /* ---------------- public: add / list / mark ---------------- */
  function add(o) {
    var mid = memberId();
    if (!mid || !o || !o.msg || !o.remindAt) { return Promise.resolve(null); }
    /* v2.12 THE CLOCK THE HOUSE CAN READ: the house reads a time only when it is written out (ISO words).
       The + New reminder form hands a bare number (milliseconds); the house could not read it and
       refused every save from the form. One translation here covers every caller. */
    var when = o.remindAt;
    if (typeof when === 'number' || /^\d{11,}$/.test(String(when))) { var dW = new Date(Number(when)); if (!isNaN(dW.getTime())) { when = dW.toISOString(); } }
    return post_({ action: 'pwsReminderAdd', requestingMemberId: mid, message: String(o.msg).substring(0, 400), remindAt: when, room: o.room || '', seriesId: o.seriesId || '' })
      .then(function (d) {
        if (!d || !d.success) { return null; }
        refresh(); /* the new one should appear in the scroll right away, not wait for the next poll */
        return d.id;
      })
      ['catch'](function () { return null; });
  }
  function markSeen_(id) {
    var mid = memberId(); if (!mid) { return; }
    post_({ action: 'pwsReminderMarkSeen', requestingMemberId: mid, id: id })['catch'](function () {});
  }
  function markDone_(id) {
    var mid = memberId(); if (!mid) { return; }
    /* optimistic local flip so the UI feels instant; refresh() true-ups against the server right after.
       v2.3 THE SERIES: done takes its still-pending siblings with it (founder's ruling) -- server cascades too. */
    var sid = '';
    for (var i = 0; i < cache.length; i++) { if (cache[i].id === id) { cache[i].done = true; cache[i].seen = true; sid = cache[i].seriesId || ''; } }
    if (sid) {
      for (var j = 0; j < cache.length; j++) {
        if (cache[j].seriesId === sid && !cache[j].done) { cache[j].done = true; cache[j].seen = true; }
      }
      for (var k = veilQ.length - 1; k >= 0; k--) { if (veilQ[k].seriesId === sid) { veilQ.splice(k, 1); } } /* a queued sibling never speaks */
    }
    post_({ action: 'pwsReminderMarkDone', requestingMemberId: mid, id: id })
      .then(function () { refresh(); })
      ['catch'](function () {});
  }

  /* ---------------- v2.4: the organ carries the voice road for every room ---------------- */
  function toast_(msg) {
    try {
      var t = document.getElementById('drToast');
      if (!t) { t = document.createElement('div'); t.id = 'drToast'; document.body.appendChild(t); }
      t.textContent = msg; t.className = 'on';
      clearTimeout(t._tm); t._tm = setTimeout(function () { t.className = ''; }, 3600);
    } catch (e) {}
  }
  function promptClause() {
    /* THE KEPT WORD, portable: any room appends this to its systemPrompt. Carries the
       member's real clock so Doc B computes true timestamps. Same words /todos proved. */
    return ' THE KEPT WORD: RIGHT NOW, the member\u2019s exact clock time is ' + (new Date()).toString() + '. '
      + 'When the member asks to be reminded, prompted, or nudged about something at a real future moment \u2014 later today, tomorrow, or any time you must compute from what they said (\u2018in 20 minutes\u2019, \u2018at 2:15\u2019, \u2018tomorrow morning\u2019) \u2014 '
      + 'compute the true timestamp from the clock time just given, then END your reply with one REMINDER_SET line PER MOMENT, each on its own line, nothing after them: REMINDER_SET {"remindAt":"<ISO 8601 with their own timezone offset>","message":"<the plain thing to tell them>","series":<number>}. '
      + 'THE SERIES: when the member wants the same nudge repeated (\u2018every 5 minutes from 12:00 to 12:30\u2019, \u2018every day at 9\u2019), emit one line per moment and give all of them the SAME "series" number (1 for the first chain, 2 for a second unrelated chain); a single stand-alone reminder omits "series". Marking any one of a series done silences the rest \u2014 the house handles that. Cap a series at 12 lines; for \u2018every day\u2019 set the next 7 days. '
      + 'ONLY PROMISE WHAT YOU EMIT: never say you will remind them at times you did not write a line for. Confirm warmly in your own words BEFORE the lines, never as a list of steps, never telling the member to set anything themselves. If no real time can be worked out from what they said, ask ONE clarifying question instead of guessing. '
      + 'NEVER emit these lines for a same-session countdown (checking something in a few minutes while still here) \u2014 that is a Timer, not a reminder. ';
  }
  function harvest(reply, room) {
    /* Parses every REMINDER_SET line out of a Doc B reply, seats them (series-aware),
       toasts the honest count, and returns the reply with the lines stripped. Safe on
       any string; returns it untouched when there is nothing to harvest. */
    reply = (reply == null) ? '' : String(reply);
    var lines = [], re = /REMINDER_SET\s*(\{[\s\S]*?\})/g, m;
    while ((m = re.exec(reply)) !== null) { lines.push(m[1]); }
    if (!lines.length) { return reply; }
    var clean = reply.replace(/REMINDER_SET\s*\{[\s\S]*?\}/g, '').replace(/\s+$/, '');
    var seriesMap = {}, ok = 0, bad = 0, first = null, pending = lines.length;
    function finish() {
      if (--pending > 0) { return; }
      var es = (lang() === 'es');
      if (ok && !bad) { toast_('\u23F0 ' + (ok > 1 ? (es ? ok + ' recordatorios puestos, el primero ' : ok + ' reminders set, first at ') : (es ? 'Recordatorio puesto para ' : 'Reminder set for ')) + (first ? (new Date(first)).toLocaleString() : '')); }
      else if (ok && bad) { toast_('\u23F0 ' + ok + (es ? ' puestos; ' : ' set; ') + bad + (es ? ' no se pudieron fijar.' : ' couldn\u2019t be pinned down.')); }
      else { toast_(es ? 'No pude fijar la hora del recordatorio. Intenta de nuevo con una hora clara.' : 'Couldn\u2019t pin down that time for the reminder. Try again with a clearer time.'); }
    }
    for (var i = 0; i < lines.length; i++) {
      try {
        var o = JSON.parse(lines[i]);
        if (!o || !o.remindAt || !o.message) { bad++; finish(); continue; }
        var sid = '';
        if (o.series !== undefined && o.series !== null && o.series !== '') {
          var sk = String(o.series);
          if (!seriesMap[sk]) { seriesMap[sk] = 'ser_' + nowMs().toString(36) + '_' + sk.replace(/[^a-z0-9]/gi, '').substring(0, 8); }
          sid = seriesMap[sk];
        }
        if (!first || (new Date(o.remindAt)).getTime() < (new Date(first)).getTime()) { first = o.remindAt; }
        add({ msg: String(o.message).substring(0, 400), remindAt: o.remindAt, room: room || '', seriesId: sid })
          .then(function (id) { if (id) { ok++; } else { bad++; } finish(); });
      } catch (e) { bad++; finish(); }
    }
    return clean;
  }

  /* ---------------- v2.5 A MESSAGE YOU LEFT FOR SOMEONE: meetings ---------------- */
  var meetings = [];          /* last list from the server */
  var openMtg = '';           /* which meeting's choices are unfolded in the panel */
  var reschedMtg = '';        /* which meeting has its reschedule picker open */
  var mtgFormOpen = false;
  function mtgNext_(m) {
    /* next occurrence: the start itself, or -- for daily/weekly -- the first occurrence no older than an hour */
    var t = (new Date(m.startAt)).getTime();
    if (isNaN(t)) { return NaN; }
    var period = (m.recurrence === 'daily') ? 86400000 : (m.recurrence === 'weekly') ? 604800000 : 0;
    if (!period) { return t; }
    var floor = nowMs() - 3600000;
    while (t < floor) { t += period; }
    return t;
  }
  function mtgLive_(m) { return m && m.status !== 'cancelled' && m.myStatus !== 'out'; }
  function mtgGuestLine_(m) {
    var names = [], outs = 0;
    for (var i = 0; i < (m.guests || []).length; i++) { var g = m.guests[i]; if (g.status === 'out') { outs++; } else { names.push(g.name || g.phone || '?'); } }
    var line = names.join(', ');
    if (outs) { line += (line ? ' \u00b7 ' : '') + outs + ' ' + T({ en: 'out', es: 'fuera' }); }
    return line;
  }
  function mtgCreate_(o) {
    var mid = memberId(); if (!mid) { return Promise.resolve(null); }
    return post_({ action: 'pwsMeetingCreate', requestingMemberId: mid, title: o.title, startAt: o.startAt, recurrence: o.recurrence || '', link: o.link || '', room: o.room || '', guests: o.guests || [] })
      .then(function (d) { if (d && d.success) { refresh(); return d.id; } return null; })['catch'](function () { return null; });
  }
  function mtgAct_(action, extra) {
    var mid = memberId(); if (!mid) { return Promise.resolve(false); }
    var body = { action: action, requestingMemberId: mid };
    for (var k in extra) { if (extra.hasOwnProperty(k)) { body[k] = extra[k]; } }
    return post_(body).then(function (d) { refresh(); return !!(d && d.success); })['catch'](function () { return false; });
  }
  /* ---------------- v2.7 THE HOUSE BOOK ---------------- */
  var HOUSE_KEY = '__house_book__';
  /* ---------------- v2.9 THE FAVORITE DAY BRIDGE ---------------- */
  var keeperRow = null;
  function kIso_(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function kFrom_(s) { var p = String(s).split('-'); return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10)); }
  function kOccurs_(a, s) {
    if (!a || !a.date) { return false; }
    if (a.date === s) { return true; }
    if (!a.repeat || s < a.date) { return false; }
    var d0 = kFrom_(a.date), d1 = kFrom_(s), days = Math.round((d1 - d0) / 86400000);
    if (a.repeat === 'weekly') { return days % 7 === 0; }
    if (a.repeat === 'biweekly') { return days % 14 === 0; }
    if (a.repeat === 'monthly') { return d1.getDate() === d0.getDate(); }
    if (a.repeat === 'yearly') { return d1.getDate() === d0.getDate() && d1.getMonth() === d0.getMonth(); }
    return false;
  }
  function kHm_(t) { if (!t) { return ''; } var p = t.split(':'), h = parseInt(p[0], 10), m = parseInt(p[1], 10), ap = h >= 12 ? 'PM' : 'AM'; h = h % 12; if (h === 0) { h = 12; } return h + (m ? ':' + ('0' + m).slice(-2) : '') + ' ' + ap; }
  function keeperStrip_() {
    try {
      if (!/^\/pws\/?$/i.test(window.location.pathname || '')) { return; }
      if (!keeperRow || !keeperRow.apts || !keeperRow.apts.length) { return; }
      if (document.getElementById('drKeeperStrip')) { return; }
      var tod = kIso_(new Date()), list = [];
      for (var i = 0; i < keeperRow.apts.length; i++) { var a = keeperRow.apts[i]; if (a && a.onFavoriteDay && kOccurs_(a, tod)) { list.push(a); } }
      if (!list.length) { return; }
      list.sort(function (x, y) { return String(x.start || '') < String(y.start || '') ? -1 : 1; });
      var es = (lang() === 'es'), words = [];
      for (var j = 0; j < Math.min(list.length, 3); j++) { var b = list[j]; words.push((b.kind === 'clinical' ? (b.showsAs || (es ? 'cita' : 'appointment')) : (b.title || '')) + (b.start ? ' ' + kHm_(b.start) : '')); }
      var strip = document.createElement('div'); strip.id = 'drKeeperStrip';
      strip.style.cssText = 'position:relative;z-index:40;margin:0 0 10px;padding:10px 14px;background:linear-gradient(90deg,rgba(200,168,75,.18),rgba(200,168,75,.06));border:1px solid rgba(200,168,75,.5);border-radius:10px;font-family:"Cormorant Garamond",Georgia,serif;font-size:19px;color:#f0e6cc;display:flex;align-items:center;gap:10px;flex-wrap:wrap;';
      strip.innerHTML = '<span style="font-size:22px;">\uD83D\uDCC5</span><span style="flex:1;min-width:160px;"><b style="font-family:Cinzel,serif;font-size:12px;letter-spacing:.14em;color:#c8a84b;">' + (es ? 'HOY' : 'TODAY') + ' \u00b7 ' + list.length + '</b> &nbsp;' + esc(words.join(' \u00b7 ')) + (list.length > 3 ? ' \u2026' : '') + '</span><a href="/appointment-keeper#open&day=' + tod + '" style="font-family:Cinzel,serif;font-size:12px;letter-spacing:.12em;color:#14100c;background:#c8a84b;border-radius:999px;padding:9px 14px;text-decoration:none;white-space:nowrap;">' + (es ? 'ABRIR EL KEEPER \u2192' : 'OPEN THE KEEPER \u2192') + '</a>';
      var host = document.getElementById('pwsRoot') || document.querySelector('#pws-talent, .pws-root, main') || document.body;
      host.insertBefore(strip, host.firstChild);
    } catch (e) {}
  }
  var bookAll = [], bookOwn = [], bookLoaded = false, bookBusy = false, bookOpen = false, bookEdit = '', bookQ = '';
  function bookKey_(n) { return String(n || '').toLowerCase().replace(/[^a-z0-9\u00e0-\u00ff ]+/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
  /* v2.10 THE ONE PERSON: recognize a person by phone, by email, or by kin-name */
  function bookClean_(n) { return String(n || '').replace(/\\/g, '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
  var BOOK_SUFFIX = { esq: 1, esquire: 1, jr: 1, sr: 1, ii: 1, iii: 1, iv: 1, phd: 1, md: 1, dds: 1, do: 1, rn: 1, np: 1, lcsw: 1, licsw: 1, pac: 1, chd: 1, llp: 1, llc: 1, inc: 1, pc: 1, cpa: 1, dr: 1, mr: 1, mrs: 1, ms: 1, mx: 1, atty: 1, attorney: 1 };
  function bookKin_(n) {
    var toks = bookKey_(bookClean_(n)).split(' '), out = [];
    for (var i = 0; i < toks.length; i++) { var t = toks[i]; if (!t || t.length === 1 || BOOK_SUFFIX[t]) continue; out.push(t); }
    if (!out.length) return '';
    return out.length === 1 ? out[0] : out[0] + ' ' + out[out.length - 1];
  }
  function bookDigits_(p) { var t = String(p || '').toLowerCase().replace(/(,|;|\bext\.?|\bextension|\bx)\s*\.?\s*\d*.*$/, ''); var d = t.replace(/[^0-9]/g, ''); if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1); return d.length > 10 ? d.slice(0, 10) : d; }
  function bookSame_(a, b) {
    if (!a || !b) return false;
    var pa = bookDigits_(a.phone), pb = bookDigits_(b.phone);
    if (pa && pb && pa.length >= 7 && pa === pb) return true;
    var ea = String(a.email || '').toLowerCase().replace(/\s+/g, ''), eb = String(b.email || '').toLowerCase().replace(/\s+/g, '');
    if (ea && eb && ea === eb) return true;
    /* v2.10.1 (the gate): a different phone, or a different email, on BOTH sides means two people,
       whatever the name says -- two John Smiths with two phones are never folded */
    if (pa && pb && pa.length >= 7 && pb.length >= 7 && pa !== pb) return false;
    if (ea && eb && ea !== eb) return false;
    var ka = bookKin_(a.name), kb = bookKin_(b.name);
    return !!(ka && kb && ka === kb);
  }
  function bookFuller_(a, b) { a = bookClean_(a); b = bookClean_(b); if (!a) return b; if (!b) return a; return b.length > a.length ? b : a; }
  var bookHidden = [];
  function bookIsHidden_(c) { for (var i = 0; i < bookHidden.length; i++) { if (bookSame_(bookHidden[i], c)) return true; } return false; }
  function bookFill_(list, c) {
    /* merge by name: fill gaps, never wipe */
    if (!c || !c.name) { return list; }
    for (var i = 0; i < list.length; i++) {
      var e = list[i]; if (!e || !bookSame_(e, c)) { continue; }   /* v2.10: kin, phone or email */
      if (c.phone && !e.phone) { e.phone = c.phone; }
      if (c.email && !e.email) { e.email = c.email; }
      if (c.extraLink && !e.extraLink) { e.extraLink = c.extraLink; }
      if (c.note && (!e.note || String(e.note).indexOf(String(c.note)) === -1)) { e.note = (e.note ? e.note + ' \u00b7 ' : '') + c.note; }
      e.name = bookFuller_(e.name, c.name);
      return list;
    }
    list.push({ name: bookClean_(c.name).substring(0, 80), phone: c.phone || '', email: c.email || '', extraLink: c.extraLink || '', note: c.note || '' });
    return list;
  }
  function bookLoad_(cb) {
    var mid = memberId(); if (!mid) { if (cb) { cb([]); } return; }
    if (bookLoaded) { if (cb) { cb(bookAll); } return; }
    if (bookBusy) { setTimeout(function () { bookLoad_(cb); }, 300); return; }
    bookBusy = true;
    post_({ action: 'pwsGetEquipAll', requestingMemberId: mid })
      .then(function (d) {
        bookBusy = false;
        var maps = [], k;
        if (d && d.legacy) { maps.push(d.legacy); }
        if (d && d.data) { maps.push(d.data); }
        try { keeperRow = (d && d.data && d.data['__appointment_keeper__']) || (d && d.legacy && d.legacy['__appointment_keeper__']) || null; } catch (eK) { keeperRow = null; }
        var all = [], own = [];
        for (var m = 0; m < maps.length; m++) {
          for (k in maps[m]) {
            if (!Object.prototype.hasOwnProperty.call(maps[m], k)) { continue; }
            var cfg = maps[m][k]; if (!cfg || !cfg.contacts || !cfg.contacts.length) { continue; }
            if (k === HOUSE_KEY) { own = cfg.contacts.slice(); bookHidden = (cfg.hidden && cfg.hidden.length) ? cfg.hidden.slice() : []; continue; }
            for (var c = 0; c < cfg.contacts.length; c++) { bookFill_(all, cfg.contacts[c]); }
          }
        }
        /* the book's own row is applied LAST so the member's enrichments win */
        for (var o = 0; o < own.length; o++) { var oc = own[o]; if (!oc || !oc.name) { continue; } var hit = false;
          for (var a = 0; a < all.length; a++) { if (bookSame_(all[a], oc)) { hit = true; all[a].name = bookFuller_(all[a].name, oc.name); if (oc.phone) { all[a].phone = oc.phone; } if (oc.email) { all[a].email = oc.email; } if (oc.extraLink) { all[a].extraLink = oc.extraLink; } if (oc.note) { all[a].note = oc.note; } } }
          if (!hit) { all.push({ name: oc.name, phone: oc.phone || '', email: oc.email || '', extraLink: oc.extraLink || '', note: oc.note || '' }); } }
        /* v2.10: the hidden stay hidden, whichever window still holds a copy */
        all = all.filter(function (c) { return !bookIsHidden_(c); });
        all.sort(function (x, y) { return bookKey_(x.name) < bookKey_(y.name) ? -1 : 1; });
        bookAll = all; bookOwn = own; bookLoaded = true;
        if (cb) { cb(bookAll); }
      })
      ['catch'](function () { bookBusy = false; if (cb) { cb(bookAll); } });
  }
  function bookSave_() {
    var mid = memberId(); if (!mid) { return Promise.resolve(false); }
    return post_({ action: 'pwsSaveEquip', requestingMemberId: mid, activityName: HOUSE_KEY, config: { contacts: bookOwn, hidden: bookHidden, houseBook: true, updatedAt: nowMs() } })
      .then(function (d) { return !!(d && (d.status === 'ok' || d.success)); })['catch'](function () { return false; });
  }
  function bookAdd_(c, silent) {
    if (!c || !c.name) { return; }
    bookFill_(bookAll, c); bookFill_(bookOwn, c);
    /* an enrichment overwrites the own row's copy so the newest words stand */
    for (var i = 0; i < bookOwn.length; i++) { if (bookSame_(bookOwn[i], c)) { if (c.phone) { bookOwn[i].phone = c.phone; } if (c.email) { bookOwn[i].email = c.email; } if (c.extraLink) { bookOwn[i].extraLink = c.extraLink; } if (c.note) { bookOwn[i].note = c.note; } if (c.name) { bookOwn[i].name = bookFuller_(bookOwn[i].name, c.name); } } }
    for (var j = 0; j < bookAll.length; j++) { if (bookSame_(bookAll[j], c)) { if (c.phone) { bookAll[j].phone = c.phone; } if (c.email) { bookAll[j].email = c.email; } if (c.extraLink) { bookAll[j].extraLink = c.extraLink; } if (c.note) { bookAll[j].note = c.note; } if (c.name) { bookAll[j].name = bookFuller_(bookAll[j].name, c.name); } } }
    bookSave_().then(function (ok) { if (!ok && !silent) { toast_(T({ en: 'Couldn\u2019t reach the house book \u2014 kept on this device for now.', es: 'No alcanc\u00e9 el libro de la casa \u2014 guardado en este dispositivo por ahora.' })); } });
  }
  function phonePick_(cb) {
    var es = (lang() === 'es');
    var nav = window.navigator;
    if (!(nav && nav.contacts && nav.contacts.select)) {
      toast_(es ? 'Este dispositivo no tiene selector de contactos (solo Android). En iPhone: Contactos \u2192 Compartir \u2192 Guardar en Archivos, y suelta la tarjeta en la boca + de /todos.' : 'No contact picker on this device (Android only). On iPhone: Contacts \u2192 Share \u2192 Save to Files, then drop the card into the + mouth on /todos.');
      if (cb) { cb([]); } return;
    }
    nav.contacts.select(['name', 'tel', 'email'], { multiple: true }).then(function (picked) {
      var out = [];
      for (var i = 0; i < (picked || []).length; i++) {
        var p = picked[i] || {};
        var c = { name: (p.name && p.name[0]) ? String(p.name[0]) : '', phone: (p.tel && p.tel[0]) ? String(p.tel[0]) : '', email: (p.email && p.email[0]) ? String(p.email[0]) : '' };
        if (!c.name && !c.phone) { continue; }
        if (!c.name) { c.name = c.phone; }
        out.push(c); bookAdd_(c, true);
      }
      if (out.length) { toast_(es ? out.length + ' en el libro de la casa.' : out.length + ' filed in the house book.'); }
      if (cb) { cb(out); }
    })['catch'](function () { if (cb) { cb([]); } });
  }
  function guestsAppend_(list) {
    var g = document.getElementById('drMGuests'); if (!g) { return; }
    var lines = String(g.value || '').replace(/\s+$/, '');
    for (var i = 0; i < list.length; i++) {
      var c = list[i]; if (!c || !c.name) { continue; }
      var line = c.name + (c.phone ? ', ' + c.phone : '');
      if (lines.indexOf(line) !== -1) { continue; }
      lines = lines ? (lines + '\n' + line) : line;
    }
    g.value = lines;
  }
  function bookHtml_() {
    var es = (lang() === 'es');
    var h = '<div class="drBk" id="drBk">'
      + '<input class="drIn" id="drBkQ" placeholder="' + (es ? 'Buscar\u2026' : 'Search\u2026') + '" value="' + esc(bookQ) + '" oninput="window.DocBReminders._bookQ(this.value)">';
    if (!bookLoaded) { h += '<div class="drBkEmpty">' + (es ? 'Leyendo el libro de la casa\u2026' : 'Reading the house book\u2026') + '</div>'; return h + '</div>'; }
    var q = bookKey_(bookQ), n = 0;
    for (var i = 0; i < bookAll.length; i++) {
      var c = bookAll[i]; if (!c || !c.name) { continue; }
      if (q && bookKey_(c.name + ' ' + (c.phone || '') + ' ' + (c.email || '')).indexOf(q) === -1) { continue; }
      n++; var k = bookKey_(c.name);
      if (bookEdit === k) {
        h += '<div class="drBkEdit"><div class="drBkName">' + esc(c.name) + '</div>'
          + '<input class="drIn" id="drBkP" placeholder="' + (es ? 'Tel\u00e9fono' : 'Phone') + '" value="' + esc(c.phone || '') + '">'
          + '<input class="drIn" id="drBkE" placeholder="Email" value="' + esc(c.email || '') + '">'
          + '<input class="drIn" id="drBkL" placeholder="' + (es ? 'Enlace (opcional)' : 'Link (optional)') + '" value="' + esc(c.extraLink || '') + '">'
          + '<div class="drFRow"><button class="drBtn" onclick="window.DocBReminders._bookSave(\'' + esc(k) + '\')">' + (es ? 'Guardar' : 'Save') + '</button>'
          + '<button class="drGhost" onclick="window.DocBReminders._bookEdit(\'\')">' + (es ? 'Cancelar' : 'Cancel') + '</button></div></div>';
        continue;
      }
      var gap = (!c.phone && !c.email) ? (es ? 'SIN DATOS' : 'NO NUMBER') : (!c.phone ? (es ? 'SIN TEL\u00c9FONO' : 'NO PHONE') : '');
      h += '<div class="drBkIt"><div class="drBkName" onclick="window.DocBReminders._bookPick(\'' + esc(k) + '\')">' + esc(c.name) + '<small>' + esc([c.phone, c.email].filter(function (x) { return !!x; }).join(' \u00b7 ')) + '</small></div>'
        + (gap ? '<span class="drBkGap">' + gap + '</span>' : '')
        + '<button class="drBkPen" title="' + (es ? 'Completar' : 'Fill in') + '" onclick="window.DocBReminders._bookEdit(\'' + esc(k) + '\')">\u270e</button></div>';
      if (n >= 60) { break; }
    }
    if (!n) { h += '<div class="drBkEmpty">' + (es ? 'El libro est\u00e1 vac\u00edo por ahora \u2014 el Mayordomo lo llena a medida que trabajas.' : 'The book is empty for now \u2014 the Butler fills it as you work.') + '</div>'; }
    return h + '</div>';
  }
  function bookFind_(k) { for (var i = 0; i < bookAll.length; i++) { if (bookKey_(bookAll[i].name) === k) { return bookAll[i]; } } return null; }

  /* ---------------- v2.8 THE PEOPLE HAND ---------------- */
  var _pplCb = null, _pplQ = '', _pplPool = null, _pplIn = {}, _pplNew = false;   /* v2.11: the new-person form open? */
  function pplDropped_() {
    try { var r = localStorage.getItem('4laws-book-drop_' + memberId()); var b = r ? (JSON.parse(r) || []) : []; var out = []; for (var i = 0; i < b.length; i++) { if (b[i] && b[i].n) out.push({ name: b[i].n, phone: b[i].p || '', email: b[i].e || '' }); } return out; } catch (e) { return []; }
  }
  function pplPool_(cb) {
    if (_pplPool) { cb(_pplPool); return; }
    bookLoad_(function (house) {
      var pool = [], seen = {};
      function add(c, inHouse) {
        if (!c || !c.name || bookIsHidden_(c)) return; var k = bookKey_(c.name); if (!k) return;
        for (var p = 0; p < pool.length; p++) { if (bookSame_(pool[p], c)) { var e = pool[p]; if (c.phone && !e.phone) e.phone = c.phone; if (c.email && !e.email) e.email = c.email; if (c.note && !e.note) e.note = c.note; e.name = bookFuller_(e.name, c.name); if (inHouse) { _pplIn[bookKey_(e.name)] = 1; _pplIn[k] = 1; } return; } }
        if (inHouse) _pplIn[k] = 1; pool.push({ name: bookClean_(c.name), phone: c.phone || '', email: c.email || '', note: c.note || '' });
      }
      for (var i = 0; i < (house || []).length; i++) add(house[i], true);
      var d = pplDropped_(); for (var j = 0; j < d.length; j++) add(d[j], false);
      pool.sort(function (x, y) { return bookKey_(x.name) < bookKey_(y.name) ? -1 : 1; });
      _pplPool = pool; cb(pool);
    });
  }
  function pplShell_() {
    var el = document.getElementById('drPeople'); if (el) return el;
    el = document.createElement('div'); el.id = 'drPeople';
    el.innerHTML = '<div class="drPPanel"><div class="drPHead"><div class="drPCmd" id="drPCmd"></div><button class="drPClose" data-ppl="close">\u00d7</button></div><div class="drPBody" id="drPBody"></div></div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (ev) {
      if (ev.target === el) { pplClose_(); return; }
      var t = ev.target; while (t && t !== el && !(t.getAttribute && t.getAttribute('data-ppl'))) t = t.parentNode;
      if (!t || t === el) return;
      var a = t.getAttribute('data-ppl');
      if (a === 'close') { pplClose_(); return; }
      /* v2.11 THE NEW PERSON */
      if (a === 'new') { _pplNew = true; pplRender_(); return; }
      if (a === 'newcancel') { _pplNew = false; pplRender_(); return; }
      if (a === 'newadd') {
        var nm = document.getElementById('drPNn'), ph = document.getElementById('drPNp'), em = document.getElementById('drPNe');
        var c2 = { name: nm ? String(nm.value || '').replace(/^\s+|\s+$/g, '') : '', phone: ph ? String(ph.value || '').replace(/^\s+|\s+$/g, '') : '', email: em ? String(em.value || '').replace(/^\s+|\s+$/g, '') : '' };
        if (!c2.name) { toast_(T({ en: 'Give the person a name.', es: 'Ponle nombre a la persona.' })); if (nm) nm.focus(); return; }
        bookAdd_(c2, false); _pplIn[bookKey_(c2.name)] = 1; _pplPool = null; _pplNew = false; _pplQ = '';
        toast_(T({ en: '\u2713 ' + c2.name + ' \u2014 in the house.', es: '\u2713 ' + c2.name + ' \u2014 en la casa.' }));
        if (_pplCb) { var f2 = _pplCb; pplClose_(); f2(c2); } else { pplRender_(); }
        return;
      }
      if (a === 'edit') { _pplEdit = parseInt(t.getAttribute('data-i'), 10); pplRender_(); return; }
      if (a === 'cancel') { _pplEdit = -1; pplRender_(); return; }
      if (a === 'save') {
        var si = parseInt(t.getAttribute('data-i'), 10);
        pplPool_(function (pool) {
          var c = pool[si]; if (!c) return;
          var nn = document.getElementById('drPFn'), np = document.getElementById('drPFp'), ne = document.getElementById('drPFe'), no = document.getElementById('drPFo');
          var fixed = { name: bookClean_(nn ? nn.value : c.name) || c.name, phone: np ? np.value.replace(/^\s+|\s+$/g, '') : c.phone, email: ne ? ne.value.replace(/^\s+|\s+$/g, '') : c.email, note: no ? no.value.replace(/^\s+|\s+$/g, '') : (c.note || '') };
          if (!bookSame_(fixed, c)) { bookHidden.push({ name: c.name, phone: c.phone, email: c.email }); }
          c.name = fixed.name; c.phone = fixed.phone; c.email = fixed.email; c.note = fixed.note;
          bookAdd_(fixed, true); _pplEdit = -1; _pplPool = null; pplRender_();
          toast_(T({ en: '\u2713 ' + fixed.name, es: '\u2713 ' + fixed.name }));
        });
        return;
      }
      if (a === 'drop') {
        var di = parseInt(t.getAttribute('data-i'), 10);
        pplPool_(function (pool) {
          var c = pool[di]; if (!c) return;
          var es2 = (lang() === 'es');
          if (!window.confirm((es2 ? 'Quitar a ' : 'Remove ') + c.name + (es2 ? ' de tu gente?' : ' from your people?'))) return;
          bookHidden.push({ name: c.name, phone: c.phone, email: c.email });
          bookOwn = bookOwn.filter(function (x) { return !bookSame_(x, c); }); bookAll = bookAll.filter(function (x) { return !bookSame_(x, c); });
          bookSave_(); _pplPool = null; pplRender_();
          toast_(T({ en: '\u00d7 ' + c.name, es: '\u00d7 ' + c.name }));
        });
        return;
      }
      if (a === 'merge') {
        pplPool_(function (pool) {
          /* the pool is already folded by kin; write every folded person into the house row so it holds */
          var before = 0; try { before = (bookAll.length || 0) + pplDropped_().length; } catch (eB) {}
          for (var mi = 0; mi < pool.length; mi++) { bookFill_(bookOwn, pool[mi]); }
          bookAll = []; for (var mj = 0; mj < pool.length; mj++) { bookFill_(bookAll, pool[mj]); }
          bookSave_(); _pplPool = null; pplRender_();
          var es3 = (lang() === 'es');
          toast_(T({ en: '\u2942 ' + Math.max(before, pool.length) + ' \u2192 ' + pool.length + ' people', es: '\u2942 ' + Math.max(before, pool.length) + ' \u2192 ' + pool.length + ' personas' }));
        });
        return;
      }
      if (a === 'add') { var i = parseInt(t.getAttribute('data-i'), 10); pplPool_(function (pool) { var c = pool[i]; if (!c) return; bookAdd_(c, true); _pplIn[bookKey_(c.name)] = 1; t.className = 'drPAdd in'; t.textContent = '\u2713'; toast_(T({ en: '\u2713 ' + c.name, es: '\u2713 ' + c.name })); if (_pplCb) { var f = _pplCb; pplClose_(); f(c); } }); return; }
    });
    el.addEventListener('input', function (ev) { if (ev.target && ev.target.id === 'drPQ') { _pplQ = ev.target.value; pplRender_(); } });
    return el;
  }
  function pplRender_() {
    var body = document.getElementById('drPBody'); if (!body) return;
    var es = (lang() === 'es'), q = bookKey_(_pplQ);
    pplPool_(function (pool) {
      var h = '', n = 0;
      /* v2.11: the big door first -- a new person -- then the search */
      if (_pplNew) {
        h += '<div class="drPNew"><div class="drPNote">' + (es ? 'Una persona nueva.' : 'A new person.') + '</div>'
          + '<input class="drIn" id="drPNn" maxlength="80" placeholder="' + (es ? 'Nombre' : 'Name') + '" value="' + esc(_pplQ) + '">'
          + '<input class="drIn" id="drPNp" maxlength="40" placeholder="' + (es ? 'Tel\u00e9fono' : 'Phone') + '">'
          + '<input class="drIn" id="drPNe" maxlength="160" type="email" placeholder="' + (es ? 'Correo' : 'Email') + '">'
          + '<div class="drFRow"><button class="drBtn" data-ppl="newadd">' + (es ? '\u2713 AGREGAR' : '\u2713 ADD') + '</button><button class="drGhost" data-ppl="newcancel">' + (es ? 'Cancelar' : 'Cancel') + '</button></div></div>';
        body.innerHTML = h; var nn = document.getElementById('drPNn'); if (nn) { try { nn.focus(); } catch (eF) {} } return;
      }
      h += '<button class="drBtn drPNewBtn" data-ppl="new">\uFF0B ' + (es ? 'PERSONA NUEVA' : 'NEW PERSON') + '</button>';
      h += '<input class="drPQ" id="drPQ" type="text" autocomplete="off" autocapitalize="off" placeholder="' + (es ? 'O escribe un nombre para buscar\u2026' : 'Or type a name to search\u2026') + '" value="' + esc(_pplQ) + '">';
      if (!pool.length) { h += '<div class="drPNote">' + (es ? 'A\u00fan no hay nadie en la casa. Suelta tu libreta (.vcf) en la puerta + de /todos.' : 'No one in the house yet. Drop your address book (.vcf) at the + door on /todos.') + '</div>'; }
      else if (!q) { h += '<div class="drPNote">' + (es ? pool.length + ' personas \u00b7 escribe para buscar.' : pool.length + ' people \u00b7 type to search.') + ' <button class="drPMerge" data-ppl="merge">' + (es ? '\u2942 UNIR LOS DOBLES' : '\u2942 MERGE THE DOUBLES') + '</button></div>'; }
      else {
        for (var i = 0; i < pool.length && n < 40; i++) { var c = pool[i]; if (bookKey_(c.name + ' ' + c.phone + ' ' + c.email).indexOf(q) === -1) continue; n++; var inH = !!_pplIn[bookKey_(c.name)];
          if (_pplEdit === i) { h += '<div class="drPRow drPEditRow"><div class="drPNm"><input class="drPF" id="drPFn" value="' + esc(c.name) + '" placeholder="' + (es ? 'Nombre' : 'Name') + '"><input class="drPF" id="drPFp" value="' + esc(c.phone) + '" placeholder="' + (es ? 'Tel\u00e9fono' : 'Phone') + '"><input class="drPF" id="drPFe" value="' + esc(c.email) + '" placeholder="Email"><input class="drPF" id="drPFo" value="' + esc(c.note || '') + '" placeholder="' + (es ? 'Direcci\u00f3n, oficina, cargo' : 'Address, office, role') + '"></div><button class="drPAdd" data-ppl="save" data-i="' + i + '">\u2713</button><button class="drPX" data-ppl="cancel">\u00d7</button></div>'; continue; }
          h += '<div class="drPRow"><div class="drPNm">' + esc(c.name) + (c.phone || c.email || c.note ? '<small>' + esc([c.phone, c.email, c.note].filter(function (x) { return !!x; }).join(' \u00b7 ')) + '</small>' : '') + '</div><button class="drPX" data-ppl="edit" data-i="' + i + '" title="' + (es ? 'Corregir' : 'Fix') + '">\u270E</button><button class="drPX" data-ppl="drop" data-i="' + i + '" title="' + (es ? 'Quitar' : 'Remove') + '">\u00d7</button><button class="drPAdd' + (inH && !_pplCb ? ' in' : '') + '" data-ppl="add" data-i="' + i + '">' + (inH && !_pplCb ? '\u2713' : '\uFF0B') + '</button></div>'; }
        if (!n) h += '<div class="drPNote">' + (es ? 'Nadie con ese nombre.' : 'No one by that name.') + ' <button class="drGhost" data-ppl="new" style="margin-left:6px;">\uFF0B ' + (es ? 'AGREGAR A ' : 'ADD ') + esc(_pplQ.toUpperCase()) + '</button></div>';
      }
      var keep = document.activeElement && document.activeElement.id === 'drPQ', pos = keep ? document.activeElement.selectionStart : null;
      body.innerHTML = h;
      var qq = document.getElementById('drPQ'); if (qq && (keep || !_pplQ)) { try { qq.focus(); if (pos !== null) qq.setSelectionRange(pos, pos); } catch (e) {} }
    });
  }
  var _pplEdit = -1;
  function pplOpen_(cb, cmd) {
    _pplCb = cb || null; _pplNew = false; _pplQ = ''; _pplPool = null; _pplIn = {}; _pplEdit = -1;
    var el = pplShell_(); var es = (lang() === 'es');
    document.getElementById('drPCmd').textContent = cmd || (cb ? (es ? '\u00bfQui\u00e9n?' : 'Who?') : (es ? 'Tu gente.' : 'Your people.'));
    el.className = 'on'; pplRender_();
  }
  function pplClose_() { var el = document.getElementById('drPeople'); if (el) el.className = ''; _pplCb = null; _pplNew = false; }

  function mtgFormHtml_() {
    var es = (lang() === 'es');
    var def = new Date(nowMs() + 24 * 3600000); def.setMinutes(0, 0, 0);
    return '<div class="drForm" id="drMForm">'
      + '<input id="drMTitle" class="drIn" maxlength="200" placeholder="' + (es ? 'Reuni\u00f3n\u2026' : 'Meeting\u2026') + '">'
      + '<div class="drFRow"><input id="drMAt" class="drIn" type="datetime-local" value="' + localInputValue_(def) + '">'
      + '<select id="drMRep" class="drIn drSel"><option value="">' + (es ? 'Una vez' : 'Once') + '</option><option value="daily">' + (es ? 'Cada d\u00eda' : 'Every day') + '</option><option value="weekly">' + (es ? 'Cada semana' : 'Every week') + '</option></select></div>'
      + '<input id="drMLink" class="drIn" maxlength="400" placeholder="' + (es ? 'Enlace de Zoom u otro (opcional)' : 'Zoom or other link (optional)') + '">'
      + '<textarea id="drMGuests" class="drIn" rows="3" placeholder="' + (es ? 'Invitados \u2014 uno por l\u00ednea: Nombre, tel\u00e9fono' : 'Guests \u2014 one per line: Name, phone') + '"></textarea>'
      + '<div class="drBkRow"><button class="drGhost" onclick="window.DocBReminders._fromPhone()">\ud83d\udcc7 ' + (es ? 'DE MI TEL\u00c9FONO' : 'FROM MY PHONE') + '</button>'
      + '<button class="drGhost" onclick="window.DocBReminders._pickGuest()">\ud83c\udfe0 ' + (es ? 'DE ESTA CASA' : 'FROM THIS HOUSE') + '</button></div>'
      + (bookOpen ? bookHtml_() : '')
      + '<div class="drFRow"><button class="drBtn" onclick="window.DocBReminders._submitMeeting()">' + (es ? '\ud83d\udcc5 Crear' : '\ud83d\udcc5 Create') + '</button>'
      + '<button class="drGhost" onclick="window.DocBReminders._toggleMeetingForm()">' + (es ? 'Cancelar' : 'Cancel') + '</button></div>'
      + '</div>';
  }
  function submitMeeting_() {
    var es = (lang() === 'es');
    var tEl = document.getElementById('drMTitle'), aEl = document.getElementById('drMAt'), rEl = document.getElementById('drMRep'), lEl = document.getElementById('drMLink'), gEl = document.getElementById('drMGuests');
    if (!tEl || !aEl) { return; }
    var title = String(tEl.value || '').replace(/^\s+|\s+$/g, '');
    var at = new Date(aEl.value);
    if (!title) { toast_(es ? 'Ponle nombre a la reuni\u00f3n.' : 'Give the meeting a name.'); return; }
    if (isNaN(at.getTime())) { toast_(es ? 'Elige una hora v\u00e1lida.' : 'Pick a valid time.'); return; }
    var guests = [], lines = String(gEl ? gEl.value : '').split(/\n+/);
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i].replace(/^\s+|\s+$/g, ''); if (!ln) { continue; }
      var parts = ln.split(/\s*,\s*/);
      var name = parts[0] || '', phone = '';
      for (var j = 1; j < parts.length; j++) { if (/\d{7,}/.test(parts[j].replace(/\D/g, ''))) { phone = parts[j]; } }
      if (!phone && /\d{7,}/.test(name.replace(/\D/g, ''))) { phone = name; name = ''; }
      guests.push({ name: name, phone: phone });
    }
    mtgCreate_({ title: title, startAt: at.getTime(), recurrence: rEl ? rEl.value : '', link: lEl ? String(lEl.value || '').replace(/^\s+|\s+$/g, '') : '', room: (document.title || '').substring(0, 80), guests: guests })
      .then(function (id) {
        if (id) { toast_('\ud83d\udcc5 ' + (es ? 'Reuni\u00f3n creada: ' : 'Meeting set: ') + at.toLocaleString()); mtgFormOpen = false; renderDrawer(); }
        else { toast_(es ? 'No se pudo crear la reuni\u00f3n \u2014 revisa la conexi\u00f3n e intenta de nuevo.' : 'Couldn\u2019t create the meeting \u2014 check your connection and try again.'); }
      });
  }
  function mtgItemHtml_(m) {
    var es = (lang() === 'es');
    var next = mtgNext_(m), when = isNaN(next) ? '' : new Date(next).toLocaleString();
    var open = (openMtg === m.id);
    var who = m.isOwner ? T({ en: 'You host', es: 'T\u00fa convocas' }) : ((es ? 'Convoca ' : 'Hosted by ') + esc(m.ownerName || '?'));
    var h = '<div class="drItem' + (m.status === 'cancelled' || m.myStatus === 'out' ? ' drDone' : '') + '" id="drMt_' + m.id + '">'
      + '<p class="drIMsg" style="cursor:pointer;" onclick="window.DocBReminders._unfold(\'' + m.id + '\')">\ud83d\udcc5 ' + esc(m.title) + (m.recurrence ? '<span class="drSeries">' + (m.recurrence === 'daily' ? T({ en: 'DAILY', es: 'DIARIO' }) : T({ en: 'WEEKLY', es: 'SEMANAL' })) + '</span>' : '') + '</p>'
      + '<p class="drIWhen">' + when + ' \u00b7 ' + who + (m.status === 'cancelled' ? ' \u00b7 ' + T({ en: 'cancelled', es: 'cancelada' }) : '') + (m.myStatus === 'out' ? ' \u00b7 ' + T({ en: 'you bowed out', es: 'te retiraste' }) : '') + '</p>';
    if (open) { /* the choices unfold; they do not crowd */
      var gl = mtgGuestLine_(m);
      if (gl) { h += '<p class="drIWhen">' + esc(gl) + '</p>'; }
      h += '<div class="drFRow" style="margin-top:6px;">';
      if (m.link && m.status !== 'cancelled') { h += '<a class="drIBtn" href="' + esc(m.link) + '" target="_blank" rel="noopener">' + T({ en: 'Join \u2192', es: 'Entrar \u2192' }) + '</a>'; }
      if (m.isOwner && m.status !== 'cancelled') {
        h += '<button class="drIBtn" onclick="window.DocBReminders._resched(\'' + m.id + '\')">' + T({ en: 'Reschedule', es: 'Reprogramar' }) + '</button>'
          + '<button class="drIBtn" onclick="window.DocBReminders._cancelMtg(\'' + m.id + '\')">' + T({ en: 'Cancel meeting', es: 'Cancelar reuni\u00f3n' }) + '</button>';
      } else if (!m.isOwner && m.myStatus === 'invited' && m.status !== 'cancelled') {
        h += '<button class="drIBtn" onclick="window.DocBReminders._bowOut(\'' + m.id + '\')">' + T({ en: 'Can\u2019t make it', es: 'No podr\u00e9 ir' }) + '</button>';
      }
      h += '</div>';
      if (reschedMtg === m.id) {
        var cur = isNaN(next) ? new Date() : new Date(next);
        h += '<div class="drFRow" style="margin-top:8px;"><input id="drRs_' + m.id + '" class="drIn" type="datetime-local" value="' + localInputValue_(cur) + '">'
          + '<button class="drBtn" onclick="window.DocBReminders._reschedSave(\'' + m.id + '\')">' + T({ en: 'Save', es: 'Guardar' }) + '</button></div>';
      }
    }
    return h + '</div>';
  }

  /* ---------------- v2.4: "+ New reminder" -- from anywhere, no Doc B needed ---------------- */
  function pad2_(n) { return (n < 10 ? '0' : '') + n; }
  function localInputValue_(d) {
    return d.getFullYear() + '-' + pad2_(d.getMonth() + 1) + '-' + pad2_(d.getDate()) + 'T' + pad2_(d.getHours()) + ':' + pad2_(d.getMinutes());
  }
  function formHtml_() {
    var es = (lang() === 'es');
    var def = new Date(nowMs() + 60 * 60 * 1000); def.setSeconds(0, 0);
    return '<div class="drForm" id="drForm">'
      + '<input id="drFMsg" class="drIn" maxlength="400" placeholder="' + (es ? 'Recu\u00e9rdame\u2026' : 'Remind me to\u2026') + '">'
      + '<div class="drFRow"><input id="drFAt" class="drIn" type="datetime-local" value="' + localInputValue_(def) + '">'
      + '<select id="drFRep" class="drIn drSel"><option value="0">' + (es ? 'Una vez' : 'Once') + '</option><option value="5">' + (es ? 'Cada 5 min' : 'Every 5 min') + '</option><option value="10">' + (es ? 'Cada 10 min' : 'Every 10 min') + '</option><option value="15">' + (es ? 'Cada 15 min' : 'Every 15 min') + '</option><option value="60">' + (es ? 'Cada hora' : 'Every hour') + '</option><option value="1440">' + (es ? 'Cada d\u00eda' : 'Every day') + '</option></select>'
      + '<select id="drFCnt" class="drIn drSel"><option value="3">\u00d73</option><option value="5">\u00d75</option><option value="7" selected>\u00d77</option><option value="12">\u00d712</option></select></div>'
      + '<div class="drFRow"><button class="drBtn" onclick="window.DocBReminders._submitForm()">' + (es ? '\u23F0 Guardar' : '\u23F0 Save') + '</button>'
      + '<button class="drGhost" onclick="window.DocBReminders._toggleForm()">' + (es ? 'Cancelar' : 'Cancel') + '</button></div>'
      + '</div>';
  }
  var formOpen = false;
  function submitForm_() {
    var msgEl = document.getElementById('drFMsg'), atEl = document.getElementById('drFAt'), repEl = document.getElementById('drFRep'), cntEl = document.getElementById('drFCnt');
    if (!msgEl || !atEl) { return; }
    var msg = String(msgEl.value || '').replace(/^\s+|\s+$/g, '');
    var at = new Date(atEl.value);
    var es = (lang() === 'es');
    if (!msg) { toast_(es ? 'Escribe qu\u00e9 recordarte.' : 'Write what to remind you of.'); return; }
    if (isNaN(at.getTime())) { toast_(es ? 'Elige una hora v\u00e1lida.' : 'Pick a valid time.'); return; }
    var every = parseInt(repEl ? repEl.value : '0', 10) || 0;
    var count = every ? (parseInt(cntEl ? cntEl.value : '1', 10) || 1) : 1;
    var sid = every ? ('ser_' + nowMs().toString(36) + '_form') : '';
    var okN = 0, badN = 0, pending = count;
    function fin() {
      /* v2.4.1: external gate catch -- the form's toast confirmed success even when every add()
         failed. Same branching harvest() already uses: success only when something truly saved. */
      if (--pending > 0) { return; }
      if (okN && !badN) {
        toast_('\u23F0 ' + (okN > 1 ? okN + (es ? ' recordatorios puestos, el primero ' : ' reminders set, first at ') : (es ? 'Recordatorio puesto para ' : 'Reminder set for ')) + at.toLocaleString());
        formOpen = false; renderDrawer();
      } else if (okN && badN) {
        toast_('\u23F0 ' + okN + (es ? ' puestos; ' : ' set; ') + badN + (es ? ' no se pudieron guardar.' : ' couldn\u2019t be saved.'));
        formOpen = false; renderDrawer();
      } else {
        toast_(es ? 'No se pudo guardar el recordatorio \u2014 revisa la conexi\u00f3n e intenta de nuevo.' : 'Couldn\u2019t save the reminder \u2014 check your connection and try again.');
        /* the form stays open with the words still in it; nothing typed is lost */
      }
    }
    for (var i = 0; i < count; i++) {
      add({ msg: msg, remindAt: at.getTime() + i * every * 60000, room: (document.title || '').substring(0, 80), seriesId: sid })
        .then(function (id) { if (id) { okN++; } else { badN++; } fin(); });
    }
  }

  /* ---------------- styles (unchanged from v1.1) ---------------- */
  function css() {
    if (document.getElementById('drCss')) { return; }
    var s = document.createElement('style'); s.id = 'drCss';
    s.textContent = ''
      + '#drFab{position:fixed;right:0;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);z-index:2200000;background:#0a0d12;border:2px solid #c8a84b;border-right:none;color:#ffd75e;border-radius:999px 0 0 999px;min-height:48px;padding:0 14px 0 16px;font-size:14px;font-family:Cinzel,serif;letter-spacing:.08em;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;cursor:pointer;box-shadow:0 4px 18px rgba(0,0,0,.6);}' /* v2.3: mid-right tab -- every corner on this fleet is already spoken for (LIFE chip bottom-left, the pills bottom-center, Winston/Find-ME on the right) */
      + '#drFab.drQuiet{opacity:.55;}'
      + '#drVeil{position:fixed;left:50%;top:18px;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:2400000;width:340px;max-width:92vw;background:rgba(6,8,12,.97);border:2px solid #c8a84b;border-radius:14px;padding:16px 18px;box-shadow:0 10px 34px rgba(0,0,0,.75);font-family:\'Cormorant Garamond\',Georgia,serif;display:none;}'
      + '#drVeil.on{display:block;}'
      + '.drKick{font-family:Cinzel,serif;font-size:11px;letter-spacing:.2em;color:#c8a84b;margin:0 0 6px;}'
      + '.drMsg{font-size:19px;line-height:1.4;color:#f0e6cc;margin:0 0 4px;}'
      + '.drRoom{font-size:13px;color:rgba(240,230,204,.55);margin:0 0 12px;font-style:italic;}'
      + '.drRow{display:-webkit-flex;display:flex;gap:10px;}'
      + '.drBtn{background:#c8a84b;color:#040608;border:none;border-radius:999px;font-family:Cinzel,serif;font-size:13px;letter-spacing:.08em;padding:10px 16px;min-height:44px;cursor:pointer;}'
      + '.drGhost{background:none;border:1px solid rgba(200,168,75,.4);color:#c8a84b;border-radius:999px;font-family:Cinzel,serif;font-size:12px;letter-spacing:.08em;padding:10px 14px;min-height:44px;cursor:pointer;}'
      + '#drDrawer{position:fixed;left:50%;top:70px;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:2200001;width:360px;max-width:92vw;max-height:70vh;overflow:auto;background:rgba(6,8,12,.97);border:2px solid #c8a84b;border-radius:14px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.8);font-family:\'Cormorant Garamond\',Georgia,serif;display:none;}' /* v2.3: centered panel, nothing else on the fleet lives top-center */
      + '#drDrawer .drClose{position:absolute;top:8px;right:10px;background:none;border:none;color:rgba(200,168,75,.6);font-size:20px;line-height:1;cursor:pointer;padding:4px;}'
      + '.drSeries{display:inline-block;margin-left:6px;font-family:Cinzel,serif;font-size:10px;letter-spacing:.1em;color:#c8a84b;border:1px solid rgba(200,168,75,.4);border-radius:6px;padding:1px 6px;vertical-align:middle;}'
      + '#drDrawer.on{display:block;}'
      + '.drTitle{font-family:Cinzel,serif;font-size:12px;letter-spacing:.16em;color:#c8a84b;margin:0 0 10px;}'
      + '.drItem{border-top:1px solid rgba(200,168,75,.2);padding:10px 0;}'
      + '.drItem:first-child{border-top:none;}'
      + '.drItem.drDone .drIMsg{color:rgba(240,230,204,.45);text-decoration:line-through;}'
      + '.drIMsg{font-size:16px;color:#f0e6cc;margin:0 0 3px;}'
      + '.drIWhen{font-size:12px;color:rgba(200,168,75,.7);}'
      + '.drIBtn{margin-top:6px;background:none;border:1px solid rgba(200,168,75,.45);color:#c8a84b;border-radius:8px;font-family:Cinzel,serif;font-size:11px;letter-spacing:.08em;padding:6px 10px;cursor:pointer;}'
      + '.drForm{margin:8px 0 12px;padding:10px;border:1px dashed rgba(200,168,75,.45);border-radius:10px;}'
      + '.drIn{width:100%;box-sizing:border-box;background:#0a0d12;border:1px solid rgba(200,168,75,.45);border-radius:8px;color:#f0e6cc;font-family:\'Cormorant Garamond\',Georgia,serif;font-size:16px;padding:8px 10px;margin-bottom:8px;}'
      + '.drSel{width:auto;}'
      + '.drFRow{display:-webkit-flex;display:flex;gap:8px;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-align-items:center;align-items:center;}'
      + '.drNew{display:inline-block;margin:0 0 10px;background:none;border:1px solid rgba(200,168,75,.5);color:#c8a84b;border-radius:999px;font-family:Cinzel,serif;font-size:12px;letter-spacing:.1em;padding:8px 14px;cursor:pointer;}'
      + '#drToast{position:fixed;left:50%;bottom:24px;-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:2147483640;background:#14100a;border:1px solid #c8a84b;color:#f0e6cc;border-radius:10px;padding:10px 16px;font-family:\'Cormorant Garamond\',Georgia,serif;font-size:16px;max-width:92vw;box-shadow:0 6px 24px rgba(0,0,0,.7);opacity:0;pointer-events:none;-webkit-transition:opacity .25s;transition:opacity .25s;}'
      + '#drToast.on{opacity:1;}'
      + '.drGlow{-webkit-animation:drPulse 900ms ease-out;animation:drPulse 900ms ease-out;}'
      + '.drBkRow{display:flex;gap:8px;margin:6px 0 8px;flex-wrap:wrap;}'
      + '.drBk{margin:4px 0 10px;padding:8px;border:1px solid rgba(200,168,75,.35);border-radius:10px;background:rgba(240,230,204,.03);max-height:300px;overflow-y:auto;-webkit-overflow-scrolling:touch;}'
      + '.drBkIt{display:flex;align-items:center;gap:8px;padding:8px 6px;border-bottom:1px solid rgba(200,168,75,.15);}'
      + '.drBkName{flex:1;min-width:0;font-family:\'Cormorant Garamond\',Georgia,serif;font-size:20px;color:#f0e6cc;cursor:pointer;line-height:1.2;}'
      + '.drBkName small{display:block;font-size:14px;color:rgba(240,230,204,.55);}'
      + '.drBkGap{font-family:Cinzel,serif;font-size:10px;letter-spacing:.1em;color:#e0a86a;border:1px solid rgba(224,168,106,.5);border-radius:999px;padding:2px 7px;white-space:nowrap;}'
      + '.drBkPen{background:none;border:1px solid rgba(200,168,75,.45);color:#c8a84b;border-radius:8px;font-size:14px;padding:6px 9px;cursor:pointer;min-height:36px;}'
      + '.drBkEdit{padding:6px 6px 10px;border-bottom:1px solid rgba(200,168,75,.15);}'
      + '.drBkEdit .drIn{margin:4px 0;font-size:16px;padding:8px 10px;}'
      + '#drPeople{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483600;background:rgba(4,6,8,.86);display:none;align-items:center;justify-content:center;padding:16px 10px 96px;box-sizing:border-box;}'
      + '#drPeople.on{display:flex;}'
      + '.drPPanel{width:100%;max-width:720px;max-height:100%;display:flex;flex-direction:column;background:linear-gradient(180deg,#100c07 0%,#070809 100%);border:1px solid rgba(200,168,75,.55);border-radius:18px;box-shadow:0 18px 60px rgba(0,0,0,.7),0 0 30px rgba(200,168,75,.12);}'
      + '.drPHead{display:flex;align-items:center;gap:12px;padding:16px 18px 10px;}'
      + '.drPCmd{flex:1;min-width:0;font-family:Cinzel,serif;font-size:26px;letter-spacing:.08em;color:#ffd75e;text-shadow:0 0 16px rgba(200,168,75,.35);}'
      + '.drPClose{font-size:26px;line-height:1;color:#c8a84b;background:transparent;border:none;cursor:pointer;padding:4px 8px;}'
      + '.drPBody{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:6px 18px 22px;}'
      + '.drPQ{width:100%;box-sizing:border-box;font-family:\'Cormorant Garamond\',Georgia,serif;font-size:26px;padding:12px 14px;background:rgba(240,230,204,.05);border:1.5px solid rgba(200,168,75,.5);border-radius:12px;color:#f0e6cc;margin:0 0 12px;}'
      + '.drPRow{display:flex;align-items:center;gap:10px;padding:10px 6px;border-bottom:1px solid rgba(200,168,75,.15);}'
      + '.drPNm{flex:1;min-width:0;font-family:\'Cormorant Garamond\',Georgia,serif;font-size:24px;line-height:1.2;color:#f0e6cc;} .drPNm small{display:block;font-size:16px;color:rgba(240,230,204,.55);}'
      + '.drPAdd{flex:0 0 auto;min-width:52px;min-height:46px;font-family:Cinzel,serif;font-size:22px;color:#040608;background:#c8a84b;border:none;border-radius:10px;cursor:pointer;} .drPAdd.in{background:transparent;color:#ffd75e;border:1px solid rgba(255,215,94,.6);}'
      + '.drPNewBtn{display:block;width:100%;box-sizing:border-box;font-size:15px;letter-spacing:.14em;padding:14px 16px;min-height:52px;margin:0 0 10px;} .drPNew{margin:6px 0 12px;} .drPNew .drIn{margin:4px 0;font-size:18px;padding:10px 12px;} .drPNew .drFRow{margin-top:8px;}'
      + '.drPNote{font-family:\'Cormorant Garamond\',Georgia,serif;font-style:italic;font-size:17px;color:rgba(240,230,204,.55);margin:4px 0 10px;}'
      + '.drPX{flex:0 0 auto;min-width:44px;min-height:44px;font-size:22px;color:#c8a84b;background:transparent;border:1px solid rgba(200,168,75,.45);border-radius:10px;cursor:pointer;}'
      + '.drPF{display:block;width:100%;box-sizing:border-box;margin:3px 0;padding:8px 10px;font-family:\'Cormorant Garamond\',Georgia,serif;font-size:19px;color:#f0e6cc;background:rgba(0,0,0,.35);border:1px solid rgba(200,168,75,.45);border-radius:8px;}'
      + '.drPMerge{margin-left:10px;padding:6px 12px;font-family:Cinzel,serif;font-style:normal;font-size:12px;letter-spacing:.14em;color:#c8a84b;background:transparent;border:1px solid rgba(200,168,75,.5);border-radius:999px;cursor:pointer;}'
      + '.drBkEmpty{font-family:\'Cormorant Garamond\',Georgia,serif;font-style:italic;font-size:16px;color:rgba(240,230,204,.55);padding:8px 6px;}'
      + '@-webkit-keyframes drPulse{0%{box-shadow:0 0 0 0 rgba(200,168,75,.55);}100%{box-shadow:0 0 0 14px rgba(200,168,75,0);}}'
      + '@keyframes drPulse{0%{box-shadow:0 0 0 0 rgba(200,168,75,.55);}100%{box-shadow:0 0 0 14px rgba(200,168,75,0);}}';
    document.head.appendChild(s);
  }

  /* ---------------- the Veil (unchanged behavior) ---------------- */
  var veilQ = [];
  var veilTimer = null;
  function queueVeil(item) { veilQ.push(item); showNextVeil(); }
  function showNextVeil() {
    var v = document.getElementById('drVeil');
    if (!veilQ.length) { v.className = ''; return; }
    if (v.className === 'on') { return; }
    var item = veilQ[0];
    if (item._meeting) { /* v2.5: a meeting rising on everyone's device at once */
      var mm = item._meeting;
      v.innerHTML = '<button aria-label="Close" onclick="window.DocBReminders._later(\'' + item.id + '\')" style="position:absolute;top:8px;right:10px;background:none;border:none;color:rgba(200,168,75,.6);font-size:20px;line-height:1;cursor:pointer;padding:4px;">\u00d7</button>'
        + '<p class="drKick">' + (mm.isOwner ? T({ en: 'YOUR MEETING', es: 'TU REUNI\u00d3N' }) : (esc(mm.ownerName || '') + ' \u00b7 ' + T({ en: 'A MEETING', es: 'UNA REUNI\u00d3N' }))) + '</p>'
        + '<p class="drMsg">\ud83d\udcc5 ' + esc(mm.title) + '</p>'
        + '<p class="drRoom">' + new Date(mtgNext_(mm)).toLocaleString() + (mtgGuestLine_(mm) ? ' \u00b7 ' + esc(mtgGuestLine_(mm)) : '') + '</p>'
        + '<div class="drRow">'
        + (mm.link ? '<a class="drBtn" href="' + esc(mm.link) + '" target="_blank" rel="noopener" onclick="window.DocBReminders._later(\'' + item.id + '\')">' + T({ en: 'Join \u2192', es: 'Entrar \u2192' }) + '</a>' : '')
        + '<button class="drGhost" onclick="window.DocBReminders._later(\'' + item.id + '\')">' + T({ en: 'Later', es: 'Despu\u00e9s' }) + '</button>'
        + ((!mm.isOwner && mm.myStatus === 'invited') ? '<button class="drGhost" onclick="window.DocBReminders._bowOut(\'' + mm.id + '\');window.DocBReminders._later(\'' + item.id + '\')">' + T({ en: 'Can\u2019t make it', es: 'No podr\u00e9 ir' }) + '</button>' : '')
        + '</div>';
      v.className = 'on';
      if (veilTimer) { clearTimeout(veilTimer); }
      veilTimer = setTimeout(function () { advanceVeil(item.id); }, 20000); /* a meeting lingers a little longer than a note */
      return;
    }
    v.innerHTML = '<button aria-label="Close" onclick="window.DocBReminders._later(\'' + item.id + '\')" style="position:absolute;top:8px;right:10px;background:none;border:none;color:rgba(200,168,75,.6);font-size:20px;line-height:1;cursor:pointer;padding:4px;">\u00d7</button>'
      + '<p class="drKick">' + T({ en: 'A MESSAGE YOU LEFT YOURSELF', es: 'UN MENSAJE QUE TE DEJASTE' }) + '</p>'
      + '<p class="drMsg">' + esc(item.message) + '</p>'
      + (item.room ? '<p class="drRoom">' + esc(item.room) + '</p>' : '')
      + '<div class="drRow">'
      + '<button class="drBtn" onclick="window.DocBReminders._done(\'' + item.id + '\')">' + T({ en: '\u2713 Done', es: '\u2713 Hecho' }) + '</button>'
      + '<button class="drGhost" onclick="window.DocBReminders._later(\'' + item.id + '\')">' + T({ en: 'Later', es: 'Despu\u00e9s' }) + '</button>'
      + '</div>';
    v.className = 'on';
    if (veilTimer) { clearTimeout(veilTimer); }
    veilTimer = setTimeout(function () { advanceVeil(item.id); }, 12000);
  }
  function advanceVeil(id) {
    for (var i = 0; i < veilQ.length; i++) { if (veilQ[i].id === id) { veilQ.splice(i, 1); break; } }
    document.getElementById('drVeil').className = '';
    if (veilTimer) { clearTimeout(veilTimer); veilTimer = null; }
    setTimeout(showNextVeil, 250);
  }

  /* ---------------- the drawer (reads the server-synced cache) ---------------- */
  var drawerOpen = false;
  function toggleDrawer() { drawerOpen = !drawerOpen; renderDrawer(); }
  function renderDrawer() {
    var d = document.getElementById('drDrawer');
    if (!d) { return; } /* v2.1: open() can now be called by a room's own tile before this organ has anything to show -- never throw */
    if (!drawerOpen) { d.className = ''; return; }
    /* v2.3 THE SERIES: a chain of every-5-minute nudges is ONE thing to the member, not seven rows --
       show the earliest still-pending sibling as the face of the series (or the first, once all are done). */
    var seen = {}, folded = [];
    var sorted = cache.slice().sort(function (a, b) { return (new Date(a.remindAt)).getTime() - (new Date(b.remindAt)).getTime(); });
    for (var f = 0; f < sorted.length; f++) {
      var it0 = sorted[f], key = it0.seriesId || ('solo_' + it0.id);
      if (!seen[key]) { seen[key] = { item: it0, count: 0, pending: 0 }; folded.push(seen[key]); }
      seen[key].count++;
      if (!it0.done) { seen[key].pending++; if (seen[key].item.done) { seen[key].item = it0; } }
    }
    var list = [];
    for (var g = 0; g < folded.length; g++) { var e = folded[g].item; e._count = folded[g].count; e._pending = folded[g].pending; list.push(e); }
    list.sort(function (a, b) { return (new Date(b.remindAt)).getTime() - (new Date(a.remindAt)).getTime(); });
    var h = '<button class="drClose" aria-label="Close" onclick="window.DocBReminders._close()">\u00d7</button>'
      + '<p class="drTitle">' + T({ en: 'YOUR REMINDERS \u2014 nothing here is ever lost, on any device', es: 'TUS RECORDATORIOS \u2014 nada aqu\u00ed se pierde, en ning\u00fan dispositivo' }) + '</p>';
    /* v2.5: meetings first -- the family's table sits above the personal list */
    var live = [], past = [];
    for (var mi = 0; mi < meetings.length; mi++) { (mtgLive_(meetings[mi]) ? live : past).push(meetings[mi]); }
    live.sort(function (a, b) { return mtgNext_(a) - mtgNext_(b); });
    h += mtgFormOpen ? mtgFormHtml_() : '<button class="drNew" onclick="window.DocBReminders._toggleMeetingForm()">\uff0b ' + T({ en: 'NEW MEETING', es: 'NUEVA REUNI\u00d3N' }) + '</button> ';
    if (live.length || past.length) {
      h += '<p class="drTitle" style="margin-top:8px;">' + T({ en: 'MEETINGS', es: 'REUNIONES' }) + '</p>';
      for (var li = 0; li < live.length; li++) { h += mtgItemHtml_(live[li]); }
      for (var pi = 0; pi < past.length && pi < 5; pi++) { h += mtgItemHtml_(past[pi]); }
      h += '<p class="drTitle" style="margin-top:12px;">' + T({ en: 'REMINDERS', es: 'RECORDATORIOS' }) + '</p>';
    }
    h += formOpen ? formHtml_() : '<button class="drNew" onclick="window.DocBReminders._toggleForm()">\uff0b ' + T({ en: 'NEW REMINDER', es: 'NUEVO RECORDATORIO' }) + '</button>'; /* v2.4: from anywhere, no Doc B needed */
    if (!list.length) { h += '<p class="drIMsg" style="opacity:.6;">' + T({ en: 'Nothing waiting yet.', es: 'A\u00fan no hay nada esperando.' }) + '</p>'; }
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var when = new Date(it.remindAt).toLocaleString();
      var seriesTag = (it._count > 1) ? '<span class="drSeries">\u00d7' + it._count + (it._pending ? ' \u00b7 ' + it._pending + ' ' + T({ en: 'left', es: 'faltan' }) : '') + '</span>' : '';
      h += '<div class="drItem' + (it.done ? ' drDone' : '') + '" id="drIt_' + it.id + '">'
        + '<p class="drIMsg">' + esc(it.message) + seriesTag + '</p>'
        + '<p class="drIWhen">' + when + (it.room ? ' \u00b7 ' + esc(it.room) : '') + '</p>'
        + (it.done ? '' : '<button class="drIBtn" onclick="window.DocBReminders._done(\'' + it.id + '\')">' + T({ en: '\u2713 Mark done', es: '\u2713 Marcar hecho' }) + '</button>')
        + '</div>';
    }
    d.innerHTML = h;
    d.className = 'on';
  }
  function renderFab() {
    var fab = document.getElementById('drFab');
    var due = 0, dueSeries = {};
    for (var i = 0; i < cache.length; i++) {
      var c = cache[i];
      if (c.done || (new Date(c.remindAt)).getTime() > nowMs()) { continue; }
      var k = c.seriesId || ('solo_' + c.id);
      if (!dueSeries[k]) { dueSeries[k] = true; due++; } /* v2.3: a series is one thing waiting, not seven */
    }
    for (var mi = 0; mi < meetings.length; mi++) { var mx = meetings[mi]; var nx = mtgNext_(mx); if (mtgLive_(mx) && !isNaN(nx) && nx <= nowMs() && nx > nowMs() - 3600000) { due++; } } /* v2.5: a meeting that is happening now counts */
    if (!fab) {
      fab = document.createElement('button'); fab.id = 'drFab';
      fab.setAttribute('aria-label', 'Reminders');
      fab.onclick = toggleDrawer;
      document.body.appendChild(fab);
    }
    fab.className = due ? '' : 'drQuiet';
    fab.textContent = '\ud83d\udcec ' + T({ en: 'REMINDERS', es: 'RECORDATORIOS' }) + (due ? (' \u00b7 ' + due) : '');
  }

  /* ---------------- the sweep -- now a server fetch, not a localStorage read ---------------- */
  function refresh() {
    var mid = memberId();
    if (!mid || listInFlight) { return; }
    listInFlight = true;
    post_({ action: 'pwsReminderList', requestingMemberId: mid })
      .then(function (d) {
        listInFlight = false;
        if (!d || !d.success || !d.reminders) { return; }
        cache = d.reminders;
        var t = nowMs();
        for (var i = 0; i < cache.length; i++) {
          var it = cache[i];
          if (!it.done && (new Date(it.remindAt)).getTime() <= t && !it.seen && !SEEN_THIS_LOAD[it.id]) {
            SEEN_THIS_LOAD[it.id] = true;
            markSeen_(it.id); /* server-synced: another device won't re-pop this one either */
            it.seen = true;
            queueVeil(it);
          }
        }
        renderFab();
        if (drawerOpen && !fillingForm_()) { renderDrawer(); } /* v2.13: the 45-second sweep used to rebuild the drawer under the member's hands -- words gone, time back to an hour from now */
      })
      ['catch'](function () { listInFlight = false; });
    /* v2.5: the meetings ride a second, independent fetch -- a failure here never blanks the reminders */
    post_({ action: 'pwsMeetingList', requestingMemberId: mid })
      .then(function (d) {
        if (!d || !d.success || !d.meetings) { return; }
        meetings = d.meetings;
        var t = nowMs();
        for (var i = 0; i < meetings.length; i++) {
          var m = meetings[i]; if (!mtgLive_(m)) { continue; }
          var nx = mtgNext_(m); if (isNaN(nx) || nx > t) { continue; }
          var occ = m.id + '@' + nx;
          if (SEEN_THIS_LOAD[occ]) { continue; }
          SEEN_THIS_LOAD[occ] = true;
          queueVeil({ id: occ, _meeting: m });
        }
        renderFab();
        if (drawerOpen && !fillingForm_()) { renderDrawer(); } /* v2.13: the 45-second sweep used to rebuild the drawer under the member's hands -- words gone, time back to an hour from now */
      })
      ['catch'](function () {});
  }
  function buildShell() {
    if (document.getElementById('drVeil')) { return; }
    var v = document.createElement('div'); v.id = 'drVeil';
    document.body.appendChild(v);
    var d = document.createElement('div'); d.id = 'drDrawer';
    document.body.appendChild(d);
  }

  function glow(id) {
    var el = document.getElementById('drIt_' + id);
    if (el) { el.className += ' drGlow'; setTimeout(function () { el.className = el.className.replace(' drGlow', ''); }, 950); }
  }

  function boot() {
    if (!memberId()) { return; } /* no member key on this page yet -- render nothing, break nothing, matches every organ before it */
    css(); buildShell(); renderFab();
    refresh();
    /* v2.6 THE KEYED DRAWER: a weapon key on the address opens the right form */
    try {
      var kh = String(window.location.hash || ''), km = kh.match(/weapon=(reminders|meetings)/i);
      if (km) {
        var key = km[1].toLowerCase();
        formOpen = (key === 'reminders'); mtgFormOpen = (key === 'meetings'); drawerOpen = true;
        renderDrawer();
        try { window.history.replaceState({}, '', window.location.pathname + window.location.search); } catch (eH) {}
        setTimeout(function () { try { var d = document.getElementById('drDrawer'); if (d && d.scrollIntoView) { d.scrollIntoView({ block: 'start' }); } } catch (eS) {} }, 200);
      }
    } catch (eK) {}
    setInterval(refresh, 45000); /* a touch gentler than v1.x's 30s, now that each tick is a real network call */
    try {
      document.addEventListener('visibilitychange', function () { if (!document.hidden) { refresh(); } });
      window.addEventListener('focus', refresh);
    } catch (e) {}
  }

  window.DocBReminders = {
    add: add,
    refresh: refresh,
    open: function () { drawerOpen = true; renderDrawer(); },
    openReminder: function () { drawerOpen = true; formOpen = true; mtgFormOpen = false; renderDrawer(); },   /* v2.6: a page may land the member on the form */
    /* v2.7 THE HOUSE BOOK */
    pickFromPhone: phonePick_,
    /* v2.8 THE PEOPLE HAND */
    pickPerson: function (cb, cmd) { pplOpen_(cb, cmd); },
    openBook: function () { pplOpen_(null); },
    /* v2.14: how many people stand behind the MY PEOPLE door (house book + dropped address book) */
    peopleCount: function (cb) { try { pplPool_(function (pool) { if (cb) { cb((pool || []).length); } }); } catch (eP) { if (cb) { cb(0); } } },
    _pickGuest: function () { pplOpen_(function (c) { guestsAppend_([c]); }, (lang() === 'es') ? '\u00bfA qui\u00e9n invitas?' : 'Who is invited?'); },
    houseBook: function (cb) { bookLoad_(cb); },
    addToHouse: function (c) { bookAdd_(c, true); },
    _fromPhone: function () { phonePick_(function (list) { if (list.length) { guestsAppend_(list); if (bookOpen) { renderDrawer(); } } }); },
    _toggleBook: function () { bookOpen = !bookOpen; renderDrawer(); if (bookOpen && !bookLoaded) { bookLoad_(function () { renderDrawer(); }); } },
    _bookQ: function (v) { bookQ = String(v || ''); var box = document.getElementById('drBk'); if (!box) { return; } var wrap = document.createElement('div'); wrap.innerHTML = bookHtml_(); box.parentNode.replaceChild(wrap.firstChild, box); var q = document.getElementById('drBkQ'); if (q) { q.focus(); try { q.setSelectionRange(q.value.length, q.value.length); } catch (eS) {} } },
    _bookPick: function (k) { var c = bookFind_(k); if (c) { guestsAppend_([c]); toast_(T({ en: '\u2713 ' + c.name, es: '\u2713 ' + c.name })); } },
    _bookEdit: function (k) { bookEdit = k || ''; renderDrawer(); },
    _bookSave: function (k) {
      var c = bookFind_(k); if (!c) { bookEdit = ''; renderDrawer(); return; }
      var p = document.getElementById('drBkP'), e = document.getElementById('drBkE'), l = document.getElementById('drBkL');
      bookAdd_({ name: c.name, phone: p ? String(p.value || '').replace(/^\s+|\s+$/g, '') : '', email: e ? String(e.value || '').replace(/^\s+|\s+$/g, '') : '', extraLink: l ? String(l.value || '').replace(/^\s+|\s+$/g, '') : '' });
      bookEdit = ''; renderDrawer(); toast_(T({ en: '\u2713 ' + c.name + ' \u2014 filled in.', es: '\u2713 ' + c.name + ' \u2014 completado.' }));
    },
    openMeeting: function () { drawerOpen = true; mtgFormOpen = true; formOpen = false; renderDrawer(); },
    promptClause: promptClause, /* v2.4: rooms append this to their systemPrompt */
    harvest: harvest,           /* v2.4: rooms pass Doc B's reply through this */
    _close: function () { drawerOpen = false; formOpen = false; renderDrawer(); },
    _toggleForm: function () { formOpen = !formOpen; renderDrawer(); },
    _submitForm: submitForm_,
    createMeeting: mtgCreate_, /* v2.5: rooms (mediation, an activity with the Armory key) may call this directly */
    _toggleMeetingForm: function () { mtgFormOpen = !mtgFormOpen; renderDrawer(); },
    _submitMeeting: submitMeeting_,
    _unfold: function (id) { openMtg = (openMtg === id) ? '' : id; reschedMtg = ''; renderDrawer(); },
    _resched: function (id) { reschedMtg = (reschedMtg === id) ? '' : id; renderDrawer(); },
    _reschedSave: function (id) {
      var el = document.getElementById('drRs_' + id); var at = el ? new Date(el.value) : null;
      if (!at || isNaN(at.getTime())) { toast_(T({ en: 'Pick a valid time.', es: 'Elige una hora v\u00e1lida.' })); return; }
      mtgAct_('pwsMeetingReschedule', { id: id, startAt: at.getTime() }).then(function (ok) { toast_(ok ? T({ en: '\ud83d\udcc5 Rescheduled.', es: '\ud83d\udcc5 Reprogramada.' }) : T({ en: 'Couldn\u2019t reschedule.', es: 'No se pudo reprogramar.' })); reschedMtg = ''; });
    },
    _cancelMtg: function (id) { mtgAct_('pwsMeetingCancel', { id: id }).then(function (ok) { toast_(ok ? T({ en: 'Meeting cancelled.', es: 'Reuni\u00f3n cancelada.' }) : T({ en: 'Couldn\u2019t cancel.', es: 'No se pudo cancelar.' })); }); },
    _bowOut: function (id) { mtgAct_('pwsMeetingBowOut', { id: id }).then(function (ok) { toast_(ok ? T({ en: 'You\u2019re out \u2014 no reason needed.', es: 'Te retiraste \u2014 sin explicaciones.' }) : T({ en: 'Couldn\u2019t bow out.', es: 'No se pudo retirar.' })); }); }, /* v2.1: lets a room's own Accessories tile open the same drawer the corner badge does */
    _done: function (id) { markDone_(id); advanceVeil(id); glow(id); renderDrawer(); },
    _later: function (id) { advanceVeil(id); }
  };

  /* ---------------- v2.15 THE SHARE SHEET, MENDED FROM HERE ---------------- */
  var shareN_ = null, shareHost_ = null;
  function shareCss_() {
    try {
      if (document.getElementById('drShareCss')) { return; }
      var s = document.createElement('style'); s.id = 'drShareCss';
      /* only the old engine's shape: CLOSE as a loose first child, before the top row */
      s.textContent = '#gfShareIn > .gf-x{top:26px;right:18px;}#gfShareIn > .gf-x ~ .gf-top{padding-right:100px;}';
      (document.head || document.documentElement).appendChild(s);
    } catch (e) {}
  }
  function shareFix_() {
    try {
      var host = shareHost_; if (!host || !memberId()) { return; }
      if (host.querySelector('.gf-top-r')) { return; }   /* engine v2.2 does this itself */
      var b = host.querySelector('[data-g="people"]'); if (!b || b.style.display === 'none') { return; }
      var line = b.nextElementSibling;
      function show(on) { b.style.display = on ? '' : 'none'; if (line) { line.style.display = on ? '' : 'none'; } }
      if (shareN_ !== null) { if (!shareN_) { show(false); } return; }
      show(false);
      pplPool_(function (pool) { shareN_ = (pool || []).length; if (shareN_ > 0 && b.parentNode) { show(true); } });
    } catch (e) {}
  }
  function shareWatch_(tries) {
    try {
      var host = document.getElementById('gfShareIn');
      if (!host) { if ((tries || 0) < 8) { setTimeout(function () { shareWatch_((tries || 0) + 1); }, 500); } return; }
      if (shareHost_ === host) { return; }
      shareHost_ = host;
      new MutationObserver(shareFix_).observe(host, { childList: true });
      shareFix_();
    } catch (e) {}
  }

  function bootBridge_() { try { if (/^\/pws\/?$/i.test(window.location.pathname || '')) { setTimeout(function () { bookLoad_(function () { keeperStrip_(); }); }, 1500); } } catch (e) {} }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { boot(); bootBridge_(); shareCss_(); shareWatch_(0); });
  } else {
    boot(); bootBridge_(); shareCss_(); shareWatch_(0);
  }
})();
