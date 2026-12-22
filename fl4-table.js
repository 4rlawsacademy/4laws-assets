/* ============================================================
   FL4-TABLE.JS v2.0 — THE ONE TABLE (Mon 12/21/26; the Learn Page bench;
   founder's 'cut' on Fable 5.2)
   THE 4 LAWS BLOCK (last pasted whole into every page that carries it --
   Home, Rapid Fire, Learn, anywhere -- as v1.1 THE SWIPE) now lives here,
   ONE file, the same way super-bucket.js and docb-reminders.js already do.
   A page that wants the table keeps only:
     <div id="fl4-root" class="notranslate" translate="no" data-wg-notranslate="true"></div>
     <script src="https://cdn.jsdelivr.net/gh/4rlawsacademy/4laws-assets@main/fl4-table.js"></script>
   Every future wording or logic fix happens HERE, once -- upload + purge,
   no re-pasting into each page that carries it. No backend, no Main
   deployment, ever (this organ never talks to the house).

   THIS CUT: the founder's platform-wide ruling (12/21/26) -- Law of
   Talent's NEED is SELF-DETERMINATION, not CREATION ("Create is the
   obedience, not the underlying right"). Fixed here, both languages,
   the one place it will ever need fixing again:
     EN: CREATION -> SELF-DETERMINATION
     ES: CREACIÓN -> AUTODETERMINACIÓN
   "Create" / "Crear" (the OBEDIENCE word) is untouched -- it was never
   the problem. On a phone the long word breaks cleanly at its hyphen
   (SELF- / DETERMINATION, AUTO- / DETERMINACIÓN), never mid-word.
   The file may sit above or below its <div> on the page; it waits for
   the page if the <div> is not there yet.

   WAY BACK: the per-page pasted block this replaces was v1.1 THE SWIPE
   (Mon 12/7/26). Before swapping any page over to the two-line stub
   above, save that page's current code block to a file first -- the
   usual way-back rule.
   Cumulative on:
   ---- v1.1 THE SWIPE (Mon 12/7/26, the Rapid Fire bench)
   On a phone the table stays a real table with its headings (THE NEED,
   THE LAW, ENFORCEMENT, OBEDIENCE); the visitor lands on THE NEED, a
   gold arrow flashes, a swipe (or a tap on the arrow) brings THE LAW,
   then ENFORCEMENT, then OBEDIENCE. On a computer nothing changed.
   ---- v1.0 THE CASCADE (Sun 11/29/26)
   One code block pasted on any page. Talent, Respect, Responsibility,
   then Limits in red at the bottom. Tap any row for a bubble. English
   and Spanish built in (small EN | ES switch; follows the language
   picked on ODD Videos).
   ============================================================ */
(function () {
  'use strict';
  function boot() {
  var R = document.getElementById('fl4-root');
  if (!R || R.getAttribute('data-on')) { return; }
  R.setAttribute('data-on', '1');

  /* the styles ride once per page, not once per mount */
  if (!document.getElementById('fl4-style')) {
    var style = document.createElement('style');
    style.id = 'fl4-style';
    style.textContent =
      "@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&display=swap');"
      + "#fl4-root{--blue1:#1e3a5f;--blue2:#2c5f8d;font-family:'Cormorant Garamond',Georgia,serif;line-height:1.35;box-sizing:border-box;padding:10px 12px}"
      + "#fl4-root *{box-sizing:border-box}"
      + "#fl4-root button{font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}"
      + "@keyframes fl4-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}"
      + "#fl4-root .fl{position:relative;margin:0 auto;max-width:1180px;border-radius:18px;padding:clamp(34px,6vw,70px) clamp(16px,4vw,48px);background:linear-gradient(180deg,var(--blue1) 0%,var(--blue2) 100%);box-shadow:0 30px 80px rgba(0,0,0,.6);text-align:center}"
      + "#fl4-root .fl-h{font-family:'Cinzel',serif;font-weight:900;color:#fff;font-size:clamp(46px,9vw,104px);letter-spacing:.06em;margin:0;line-height:1;text-shadow:2px 4px 14px rgba(0,0,0,.45)}"
      + "#fl4-root .fl-sub{font-style:italic;font-weight:600;color:#e8f4f8;font-size:clamp(24px,3.2vw,40px);margin:10px 0 34px}"
      + "#fl4-root .fl-t{width:100%;border-collapse:separate;border-spacing:0;background:rgba(255,255,255,.96);border-radius:12px;overflow:hidden;text-align:left}"
      + "#fl4-root .fl-t th{background:#12263f;color:#fff;font-family:'Cinzel',serif;font-weight:700;font-size:clamp(17px,1.7vw,22px);letter-spacing:.08em;padding:18px 20px}"
      + "#fl4-root .fl-t td{padding:20px;color:var(--blue1);font-size:clamp(21px,1.9vw,26px);font-weight:600;border-top:2px solid #e8f4f8;vertical-align:top}"
      + "#fl4-root .fl-t td.fl-need{font-family:'Cinzel',serif;font-weight:900;letter-spacing:.06em;font-size:clamp(19px,1.8vw,24px)}"
      + "#fl4-root .fl-t td.fl-law{font-family:'Cinzel',serif;font-weight:700;color:var(--blue2);font-size:clamp(20px,1.9vw,25px)}"
      + "#fl4-root .fl-t td b{display:block;font-weight:700;font-size:1.1em}"
      + "#fl4-root .fl-t td i{font-style:italic;font-weight:500;opacity:.85}"
      + "#fl4-root .fl-t tr.fl-row{cursor:pointer}"
      + "#fl4-root .fl-t tr.fl-row:hover td{background:#eef6fb}"
      + "#fl4-root .fl-t tr.fl-lim td{background:linear-gradient(180deg,#8f1524,#6b0f1b);color:#fff;border-top:0;position:relative}"
      + "#fl4-root .fl-t tr.fl-lim:hover td{background:linear-gradient(180deg,#a51a2c,#7a1220)}"
      + "#fl4-root .fl-t tr.fl-lim td.fl-law{color:#ffd76a;text-shadow:0 0 16px rgba(255,200,80,.75)}"
      + "#fl4-root .fl-t tr.fl-lim td.fl-need{color:#fff}"
      + "#fl4-root .fl-t tr.fl-lim td.fl-law:after{content:\" \\25B8\";color:#ffd76a}"
      + "#fl4-root .fl-limwrap{border-radius:12px;animation:fl-glow 2.6s ease-in-out infinite}"
      + "@keyframes fl-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,205,90,0),0 10px 30px rgba(0,0,0,.35)}50%{box-shadow:0 0 34px 4px rgba(255,150,60,.55),0 10px 30px rgba(0,0,0,.35)}}"
      + "#fl4-root .fl-pop{display:none;position:relative;margin:22px auto 0;max-width:900px;background:#fff;color:#141414;border-radius:16px;padding:24px 30px;font-size:clamp(23px,2.4vw,30px);font-weight:600;text-align:left;box-shadow:0 18px 50px rgba(0,0,0,.45)}"
      + "#fl4-root .fl-pop.open{display:block;animation:fl4-in .35s ease}"
      + "#fl4-root .fl-pop.lim{border-left:10px solid #8f1524}"
      + "#fl4-root .fl-pop:before{content:\"\";position:absolute;top:-13px;left:50%;margin-left:-14px;border:14px solid transparent;border-top:0;border-bottom-color:#fff}"
      + "#fl4-root .fl-pop strong{color:#8f1524}"
      + "#fl4-root .fl-say{font-family:'Cinzel',serif;font-weight:700;color:#fff;font-size:clamp(26px,3.6vw,46px);margin:40px auto 0;max-width:980px;line-height:1.2}"
      + "#fl4-root .fl-say em{font-style:normal;color:#ffd76a;text-shadow:0 0 22px rgba(255,200,80,.6)}"
      + "#fl4-root .fl-tap{background:transparent;border:0;border-bottom:2px solid #ffd76a;color:#ffd76a!important;font-style:italic;font-weight:700;font-size:clamp(23px,2.6vw,31px);margin:18px 0 0;padding:4px 2px}"
      + "#fl4-root .fl-limwrap{position:relative}"
      + "#fl4-root .fl-next{display:none;position:absolute;right:8px;top:50%;margin-top:-30px;width:60px;height:60px;border-radius:50%;border:3px solid #fff;background:#ffd76a;color:#12263f;font-family:Georgia,serif;font-size:34px;font-weight:900;line-height:1;padding:0;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.55);z-index:2;animation:fl-flash 1.1s ease-in-out infinite}"
      + "#fl4-root .fl-next.seen{animation:none}"
      + "@keyframes fl-flash{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.86)}}"
      + "@media (prefers-reduced-motion:reduce){#fl4-root .fl-next{animation:none}}"
      + "@media(max-width:760px){#fl4-root .fl-scroll{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;border-radius:12px;scrollbar-width:none}"
      + "#fl4-root .fl-scroll::-webkit-scrollbar{display:none}"
      + "#fl4-root .fl-t{width:328%;table-layout:fixed}"
      + "#fl4-root .fl-t th,#fl4-root .fl-t td{width:25%;scroll-snap-align:start;overflow-wrap:anywhere}"
      + "#fl4-root .fl-t th{font-size:20px;padding:16px 14px}"
      + "#fl4-root .fl-t td{font-size:23px;padding:18px 14px}"
      + "#fl4-root .fl-t td.fl-need{font-size:25px}"
      + "#fl4-root .fl-t td.fl-need.fl-long{font-size:min(22px,5.1vw);letter-spacing:.02em;overflow-wrap:normal}"
      + "#fl4-root .fl-t td.fl-law{font-size:25px}"
      + "#fl4-root .fl-next{display:flex}"
      + "#fl4-root .fl-lang{position:static!important;width:max-content;margin:0 0 14px auto}}"
      + "#fl4-root .fl-lang{position:absolute;top:14px;right:14px;display:flex;border:1px solid rgba(255,255,255,.7);border-radius:6px;overflow:hidden;font-family:'Cinzel',serif;font-weight:700}"
      + "#fl4-root .fl-lang button{background:transparent;border:0;padding:6px 12px;font-size:15px;color:#fff}"
      + "#fl4-root .fl-lang button.on{background:#fff;color:#1e3a5f}";
    document.head.appendChild(style);
  }

  if (R.className.indexOf('notranslate') === -1) { R.className = (R.className ? R.className + ' ' : '') + 'notranslate'; }
  R.setAttribute('translate', 'no');
  R.setAttribute('data-wg-notranslate', 'true');
  R.innerHTML =
      '<section class="fl">'
    + '<div class="fl-lang"><button type="button" id="fl4-en">EN</button><button type="button" id="fl4-es">ES</button></div>'
    + '<h2 class="fl-h" id="fl4-h"></h2>'
    + '<p class="fl-sub" id="fl4-sub"></p>'
    + '<div class="fl-limwrap"><div class="fl-scroll" id="fl4-scroll"><table class="fl-t" id="fl4-t"></table></div><button type="button" class="fl-next" id="fl4-next">&#8594;</button></div>'
    + '<div class="fl-pop" id="fl4-pop"></div>'
    + '<p class="fl-say" id="fl4-say"></p>'
    + '<button type="button" class="fl-tap" id="fl4-tap"></button>'
    + '</section>';

  var T = {
   en:{flH:'THE 4 LAWS',flSub:'The Operating System for Human Connections',
     th:['THE NEED','THE LAW','ENFORCEMENT','OBEDIENCE'],
     rows:[['SELF-DETERMINATION','Law of Talent','Encourage','fan the flame','Create','turn consumption into creation'],
           ['BELONGING','Law of Respect','Exclude / Include','filter toxic, fertilize good','Give Importance','give due importance'],
           ['POSSESSION','Law of Responsibility','Compensate','make things right','Earn','earn what you want'],
           ['SAFETY','Law of Limits','Force','stop violations immediately','Obey','clarify and respect rights']],
     say:'When a need is violated, the law tells you <em>exactly</em> what to do.',
     flTap:'Tap Limits to see why it\u2019s different.',nx:'See the next column',bk:'Back to the first column',
     popLim:'Three of these laws grow on their own. <strong>Limits is where the damage happens.</strong> Every crossing is open or secret. Stop the open one. Expose the secret one.',
     popAll:'Each law protects one fundamental human need. When the need gets violated, the law tells you exactly what to do, and what your loved one needs to restore the trust.'},
   es:{flH:'LAS 4 LEYES',flSub:'El sistema operativo de las conexiones humanas',
     th:['LA NECESIDAD','LA LEY','HACERLA CUMPLIR','OBEDECERLA'],
     rows:[['AUTO\u00ADDETERMINACIÓN','Ley de Talento','Alentar','avivar la llama','Crear','convertir el consumo en creación'],
           ['PERTENENCIA','Ley de Respeto','Excluir / Incluir','filtrar lo tóxico, abonar lo bueno','Dar Importancia','dar la importancia debida'],
           ['POSESIÓN','Ley de Responsabilidad','Compensar','hacer las cosas bien','Ganar','ganarte lo que quieres'],
           ['SEGURIDAD','Ley de Límites','Fuerza','detener las violaciones de inmediato','Obedecer','aclarar y respetar los derechos']],
     say:'Cuando se viola una necesidad, la ley te dice <em>exactamente</em> qué hacer.',
     flTap:'Toca Límites para ver por qué es diferente.',nx:'Ver la siguiente columna',bk:'Volver a la primera columna',
     popLim:'Tres de estas leyes crecen solas. <strong>En Límites es donde ocurre el daño.</strong> Cada cruce es abierto o secreto. Detén el abierto. Expón el secreto.',
     popAll:'Cada ley protege una necesidad humana fundamental. Cuando esa necesidad se viola, la ley te dice exactamente qué hacer, y qué necesita tu ser querido para restaurar la confianza.'}
  };
  function $(id){return document.getElementById(id);}
  var lang='en',popKind='';
  try{var s=localStorage.getItem('ov-lang'); if(s==='es'||s==='en')lang=s;
      else if(/^es/i.test(document.documentElement.lang||'')||/^\/es(\/|$)/.test(location.pathname))lang='es';}catch(e){}
  function paint(){
    var t=T[lang],i,k;
    $('fl4-h').innerHTML=t.flH; $('fl4-sub').innerHTML=t.flSub; $('fl4-say').innerHTML=t.say; $('fl4-tap').innerHTML=t.flTap;
    $('fl4-en').className=lang==='en'?'on':''; $('fl4-es').className=lang==='es'?'on':'';
    var th='<thead><tr>'; for(k=0;k<4;k++)th+='<th>'+t.th[k]+'</th>'; th+='</tr></thead><tbody>';
    for(i=0;i<4;i++){var r=t.rows[i];
      th+='<tr class="fl-row'+(i===3?' fl-lim':'')+'" data-k="'+(i===3?'lim':'all')+'"><td class="fl-need'+(r[0].length>12?' fl-long':'')+'">'+r[0]+'</td><td class="fl-law">'+r[1]+'</td>'+
          '<td data-l="'+t.th[2]+'"><b>'+r[2]+'</b><i>'+r[3]+'</i></td><td data-l="'+t.th[3]+'"><b>'+r[4]+'</b><i>'+r[5]+'</i></td></tr>';}
    $('fl4-t').innerHTML=th+'</tbody>';
    if(popKind)pop(popKind,true);
    mark();
  }
  function pop(kind,keep){
    var p=$('fl4-pop');
    if(!keep&&popKind===kind&&p.className.indexOf('open')>-1){p.className='fl-pop';popKind='';return;}
    popKind=kind; p.innerHTML=T[lang][kind==='lim'?'popLim':'popAll']; p.className='fl-pop open'+(kind==='lim'?' lim':'');
  }
  /* THE SWIPE: the arrow on a phone. A tap brings the next column; at the last column it turns and goes back to THE NEED. */
  function atEnd(){var s=$('fl4-scroll');return s.scrollLeft>=s.scrollWidth-s.clientWidth-6;}
  function mark(){var n=$('fl4-next'),e=atEnd()&&$('fl4-scroll').scrollWidth>$('fl4-scroll').clientWidth+6;n.innerHTML=e?'&#8592;':'&#8594;';n.setAttribute('aria-label',T[lang][e?'bk':'nx']);}
  function go(x){var s=$('fl4-scroll');try{s.scrollTo({left:x,behavior:'smooth'});}catch(e){s.scrollLeft=x;}}
  function step(){var s=$('fl4-scroll'),col=$('fl4-t').offsetWidth/4;$('fl4-next').className='fl-next seen';if(atEnd()){go(0);return;}go((Math.floor((s.scrollLeft+6)/col)+1)*col);}
  function setLang(l){ if(l===lang)return; lang=l; try{localStorage.setItem('ov-lang',l);}catch(e){} paint(); }
  $('fl4-t').addEventListener('click',function(e){var r=e.target.closest?e.target.closest('.fl-row'):null; if(r)pop(r.getAttribute('data-k'));});
  $('fl4-tap').addEventListener('click',function(){pop('lim',true);});
  $('fl4-next').addEventListener('click',step);
  $('fl4-scroll').addEventListener('scroll',function(){if($('fl4-scroll').scrollLeft>6)$('fl4-next').className='fl-next seen';mark();});
  $('fl4-en').addEventListener('click',function(){setLang('en');});
  $('fl4-es').addEventListener('click',function(){setLang('es');});
  paint();
  }
  if (document.getElementById('fl4-root')) { boot(); }
  else if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
})();
