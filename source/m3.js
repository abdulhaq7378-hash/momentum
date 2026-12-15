/* ============================================================
   MOMENTUM 2026 REDESIGN (m3)
   Coffee-dark theme, phone-first. Home (EV layout), Tasks (travel layout),
   Food (ChocoLuxe layout), Money (finance layout), floating nav with a
   quick-add menu, a slide-to-start focus sheet and the hourglass run screen.
   Everything reads and writes the same state as the rest of the app.
   ============================================================ */
const M3OLD = { home:VIEWS.home, tasks:VIEWS.tasks, fitness:VIEWS.fitness, finance:VIEWS.finance };
const M3 = { played:false, raf:null, t0:0, hero:null, range:'month' };
const M3Q = new URLSearchParams(location.search);
const M3FREEZE = M3Q.has('t') ? parseFloat(M3Q.get('t')) : null;
const M3ASSET = 'assets/';
document.documentElement.classList.add('m3');
if(M3Q.get('colw')&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) document.documentElement.style.setProperty('--colw', (+M3Q.get('colw'))+'px');

/* ---------- icons (1.6 stroke, round) ---------- */
const MI = {
  menu:'<path d="M4 9h16M4 15h10"/>',
  dots:'<circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/>',
  cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/>',
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  tasks:'<path d="m3 7 2 2 4-4"/><path d="m3 17 2 2 4-4"/><path d="M13 6h8M13 12h8M13 18h8"/>',
  food:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  money:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  arr:'<path d="M7 17 17 7M8 7h9v9"/>',
  arrIn:'<path d="M17 7 7 17M16 17H7V8"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  chev:'<path d="m9 6 6 6-6 6"/>', chevL:'<path d="m15 6-6 6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>', up:'<path d="m6 15 6-6 6 6"/>',
  dbl:'<path d="m6 7 5 5-5 5M13 7l5 5-5 5"/>',
  pause:'<path d="M9 5v14M15 5v14"/>', play:'<path d="M7 4.5v15l12-7.5z"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  circleCheck:'<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  drop:'<path d="M12 2.7s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',
  dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',
  hg:'<path d="M6 2h12M6 22h12"/><path d="M7 2v3.5c0 2 1.5 3.3 3.2 4.6L12 11.5l1.8-1.4C15.5 8.8 17 7.5 17 5.5V2"/><path d="M7 22v-3.5c0-2 1.5-3.3 3.2-4.6l1.8-1.4 1.8 1.4c1.7 1.3 3.2 2.6 3.2 4.6V22"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>',
  send:'<path d="M12 19V5M5 12l7-7 7 7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  edit:'<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  scale:'<path d="M5 21h14a1 1 0 0 0 1-1l-1.5-11a2 2 0 0 0-2-1.7h-9a2 2 0 0 0-2 1.7L4 20a1 1 0 0 0 1 1z"/><path d="m12 11 2-2"/>',
  habits:'<path d="M17 2.5 21 6.5 17 10.5"/><path d="M3 11.5v-1a4 4 0 0 1 4-4h14"/><path d="M7 21.5 3 17.5 7 13.5"/><path d="M21 12.5v1a4 4 0 0 1-4 4H3"/>',
  goal:'<path d="M5 21.5V3"/><path d="M5 4h12.5l-2 3.8L18 12H5"/>',
  moon:'<path d="M20.5 14.3A8.2 8.2 0 1 1 9.7 3.5a6.6 6.6 0 0 0 10.8 10.8z"/>',
  bars:'<path d="M4 20V11"/><path d="M10 20V4"/><path d="M16 20v-6"/><path d="M21.5 20h-19"/>',
  gear:'<circle cx="12" cy="12" r="3.1"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  heart:'<path d="M12 20.3 4.2 12.5a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 0 1 6.5 6.5z"/>',
  book:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  cup:'<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/>',
  bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
};
const mi = (n, cls) => `<svg class="mi${cls?' '+cls:''}" viewBox="0 0 24 24">${MI[n]||''}</svg>`;

/* ---------- photos (Unsplash, hotlinked; dark fallback when offline) ---------- */
const PH = {
  desk:'photo-1764096534662-a194a348c4a0', read:'photo-1502979932800-33d311b7ce56', gym:'photo-1672344048213-76b6e77304bd',
  water:'photo-1780220175949-70ca398fa044', sleep:'photo-1552858725-2758b5fb1286', books:'photo-1529589941132-43606325dfb4',
  plate:'photo-1756821753095-64134f5c0c5c', idli:'photo-1632104667384-06f58cb7ad44', chai:'photo-1625033405953-f20401c7d848', dal:'photo-1626266798999-aa2b0c520cc9'
};
const phUrl = (id,w,h) => `https://images.unsplash.com/${id}?w=${w*2}&h=${h*2}&fit=crop&crop=entropy&q=75&fm=jpg`;
const phImg = (key,w,h) => `<img src="${phUrl(PH[key]||PH.plate,w,h)}" alt="" loading="lazy" onerror="this.style.opacity=0">`;
function taskPhoto(t){
  const s=((t&&t.text)||'').toLowerCase(), c=(t&&t.category)||'';
  if(/sleep|bed|lights out|wind down/.test(s)) return 'sleep';
  if(/gym|workout|run|walk|exercise|yoga|sport|swim/.test(s)||/gym|health|fitness|workouts|training/.test(c)) return 'gym';
  if(/read|book|novel/.test(s)) return 'books';
  if(/water|drink/.test(s)) return 'water';
  if(/exam|study|revise|revision|assignment|lecture|class|homework|chapter/.test(s)||/academics|learning/.test(c)) return 'desk';
  if(/work/.test(c)) return 'books';
  return 'read';
}
function foodPhoto(text){ const s=(text||'').toLowerCase();
  if(/idli|idly|dosa|sambar|sambhar|upma|uttapam|vada/.test(s)) return 'idli';
  if(/chai|tea|coffee|milk|lassi/.test(s)) return 'chai';
  if(/dal|rice|roti|chapati|curry|rajma|chole|biryani|paneer|sabzi|khichdi|thali/.test(s)) return 'dal';
  return 'plate'; }

/* ---------- shared bits ---------- */
const m3greet = () => { const h=new Date().getHours(); return h<12?'Good morning':h<17?'Good afternoon':'Good evening'; };
const m3first = () => (state.profile.name||'').trim().split(' ')[0] || 'there';
function m3minParts(m){ m=Math.round(m||0); if(m<60) return [m,'min']; const h=Math.floor(m/60), r=m%60; return [r?`${h}h ${r}`:`${h}`, r?'min':'h']; }
function m3nextEvent(){
  const tk=todayKey(); const nowMin=new Date().getHours()*60+new Date().getMinutes();
  const evs=(state.assignments||[]).filter(e=>!e.done && e.deadline && e.deadline>=tk).map(e=>{ const tm=e.time?(+e.time.slice(0,2))*60+(+e.time.slice(3,5)):null; return {e,tm}; })
    .filter(x=>!(x.e.deadline===tk && x.tm!=null && x.tm<nowMin-30))
    .sort((a,b)=> a.e.deadline<b.e.deadline?-1:a.e.deadline>b.e.deadline?1:((a.tm??1e4)-(b.tm??1e4)));
  return evs[0]||null;
}
function m3remaining(k){ const ts=(getDay(k).tasks||[]); const rem=ts.filter(t=>!t.done); const timed=rem.filter(t=>t.startMin!=null).sort((a,b)=>a.startMin-b.startMin); const untimed=rem.filter(t=>t.startMin==null); return timed.concat(untimed); }
function m3nav(){
  let n=document.getElementById('m3nav');
  if(!n){ n=document.createElement('div'); n.id='m3nav'; n.className='m3nav'; document.body.appendChild(n); }
  const tabs=[['home','Home','home'],['tasks','Tasks','tasks'],['fitness','Food','food'],['finance','Money','money']];
  const v=ui.view;
  n.innerHTML=`<div class="bar">${tabs.map(([view,label,icn])=>`<button class="it${v===view?' on':''}" data-action="nav" data-view="${view}" aria-label="${label}">${mi(icn)}${v===view?`<span>${label}</span>`:''}</button>`).join('')}</div>
    <button class="add${document.body.classList.contains('m3menu')?' open':''}" data-action="m3plus" aria-label="Quick add">${mi('plus')}</button>`;
  n.classList.toggle('home', v==='home');
}
function m3topbar(title){ return `<div class="m3-top"><button class="cbtn" data-action="m3more" aria-label="Menu">${mi('menu')}</button><b>${esc(title||'')}</b><span style="width:46px"></span></div>`; }

/* ============================================================
   HOME
   ============================================================ */
function m3pickHabit(re, type){ const hs=activeHabits(); return hs.find(h=>(!type||h.type===type) && re.test(h.name||'')) || null; }
VIEWS.home = function(){
  const tk=todayKey(); ui.curDay=tk;
  const tasks=getDay(tk).tasks||[]; const done=tasks.filter(t=>t.done).length;
  const pct=Math.round(dayCompletionPct(tk)*100);
  const [fv,fu]=m3minParts(focusMinutesOn(tk));
  const streak=currentStreak();
  /* tile 4: a count habit (water by preference), tile 5: a check habit (workout by preference) */
  const water = m3pickHabit(/water/i,'count') || activeHabits().find(h=>h.type==='count') || null;
  const move = m3pickHabit(/move|exercise|workout|gym|walk|run|yoga/i,'check') || activeHabits().find(h=>h.type!=='count' && h!==water) || null;
  const t4 = water ? `<div class="tile"><div class="l">${esc((water.name||'Habit').length>14?(water.name||'').slice(0,13)+'…':(water.name||'Habit'))}</div><div class="v">${habitVal(water,tk)}<span class="u">of ${esc(water.target||1)}</span></div>
      <div class="step"><button data-action="habitplus" data-id="${attr(water.id)}" style="color:var(--gold)" aria-label="Add one">${mi('up')}</button><button data-action="habitminus" data-id="${attr(water.id)}" style="color:var(--sage)" aria-label="Remove one">${mi('down')}</button></div></div>`
    : `<button class="tile" data-action="nav" data-view="habits"><div class="l">Habits</div><div class="ti">${mi('habits')}</div><div class="v">${activeHabits().filter(h=>habitDone(h,tk)).length}<span class="u">of ${activeHabits().length} done</span></div></button>`;
  const t5 = move ? `<button class="tile" data-action="habittoggle" data-id="${attr(move.id)}"><div class="l">${esc((move.name||'Habit').length>14?(move.name||'').slice(0,13)+'…':(move.name||'Habit'))}</div><div class="ti" style="right:14px">${mi('dumbbell')}</div><div class="v" style="font-size:20px">${habitDone(move,tk)?'Done':'Not yet'}</div><div class="tog${habitDone(move,tk)?' on':''}"><i></i></div></button>`
    : `<button class="tile" data-action="addhabit"><div class="l">New habit</div><div class="ti">${mi('plus')}</div><div class="v" style="font-size:18px">Add one</div></button>`;
  const ne=m3nextEvent(); const nt=m3remaining(tk)[0];
  let t6;
  if(ne){ const e=ne.e, ty=evType(e.atype); const when=(e.deadline===tk?'Today':dlText(e.deadline))+(e.time?', '+fmtClock(ne.tm):'');
    t6=`<button class="tile photo" data-action="editevent" data-id="${attr(e.id)}" style="background-image:url(${phUrl(PH[/exam|assignment/.test(e.atype)?'desk':'books'],180,80)})"><div class="l">${esc(ty.label)}</div><div class="ti">${mi('arr')}</div><div class="v">${esc((e.title||'Event').length>18?(e.title||'').slice(0,17)+'…':(e.title||'Event'))}<small>${esc(when)}</small></div></button>`; }
  else if(nt){ t6=`<button class="tile photo" data-action="nav" data-view="tasks" style="background-image:url(${phUrl(PH[taskPhoto(nt)],180,80)})"><div class="l">Up next</div><div class="ti">${mi('arr')}</div><div class="v">${esc((nt.text||'Task').length>18?(nt.text||'').slice(0,17)+'…':(nt.text||'Task'))}<small>${nt.startMin!=null?fmtClock(nt.startMin):'Any time today'}</small></div></button>`; }
  else { t6=`<button class="tile" data-action="m3add" data-kind="event"><div class="l">Up next</div><div class="ti">${mi('cal')}</div><div class="v" style="font-size:16px">Nothing planned<small style="display:block;font-size:12px;color:var(--mute);font-weight:500;margin-top:3px">Tap to add an event</small></div></button>`; }

  return `<div class="m3v m3-home" id="m3home">
    <div class="pool"></div>
    <div class="h-top">
      <button class="cbtn" data-action="m3more" aria-label="Menu">${mi('menu')}</button>
      <div class="h-pill"><button data-action="nav" data-view="calendar" aria-label="Calendar">${mi('cal')}</button><b></b><button data-action="nav" data-view="review" aria-label="Reviews">${mi('bars')}</button></div>
    </div>
    <div class="h-num"><div class="n"><canvas id="m3dots" data-v="${pct}"></canvas><span class="pct">%</span></div><div class="lab">of today's plan done</div></div>
    <div class="h-hero"><span id="m3heroSlot"></span></div>
    <div class="tiles">
      <button class="tile" data-action="nav" data-view="tasks"><div class="l">Tasks</div><div class="ti">${mi('tasks')}</div><div class="v">${done}<span class="u">of ${tasks.length} done</span></div></button>
      <div class="tile fz"><div class="l">Focus</div><div class="v">${fv}<span class="u">${fu}</span></div><button class="tgo" data-action="m3focus">${mi('hg')}${state.settings.focus.defaultMin||25}m</button></div>
      <button class="tile" data-action="nav" data-view="habits"><div class="l">Streak</div><div class="ti">${mi('flame')}</div><div class="v">${streak}<span class="u">day${streak===1?'':'s'}</span></div></button>
      ${t4}${t5}${t6}
    </div>
    <div class="m3-navpad"></div>
  </div>`;
};

/* dot-matrix number + opening timeline */
const DG={0:['01110','10001','10011','10101','11001','10001','01110'],1:['00100','01100','00100','00100','00100','00100','01110'],2:['01110','10001','00001','00010','00100','01000','11111'],3:['11110','00001','00001','01110','00001','00001','11110'],4:['00010','00110','01010','10010','11111','00010','00010'],5:['11111','10000','11110','00001','00001','10001','01110'],6:['01110','10000','10000','11110','10001','10001','01110'],7:['11111','00001','00010','00100','01000','01000','01000'],8:['01110','10001','10001','01110','10001','10001','01110'],9:['01110','10001','10001','01111','00001','00010','01100']};
function m3opening(){ const q=M3Q.get('open'); if(q==='count'||q==='hourglass') return q; return (state.settings.opening==='count')?'count':'hourglass'; }
function m3homeAfter(){
  const home=el('m3home'); if(!home) return;
  /* keep one hero video alive across re-renders so it never restarts mid-loop */
  if(!M3.hero){ const v=document.createElement('video'); v.src=M3ASSET+'hg-real.mp4'; v.poster=M3ASSET+'hg-real.jpg'; v.muted=true; v.loop=true; v.playsInline=true; v.autoplay=true; v.preload='auto'; v.setAttribute('playsinline',''); v.setAttribute('muted',''); M3.hero=v; }
  const slot=el('m3heroSlot'); if(slot) slot.replaceWith(M3.hero);
  if(M3FREEZE===null) M3.hero.play().catch(()=>{});
  const cv=el('m3dots'); const val=String(Math.max(0,Math.min(100,+cv.dataset.v||0)));
  const P=14,RD=5.1,dpr=Math.max(2,devicePixelRatio||1),cols=val.length*6-1,DW=cols*P,DH=7*P;
  cv.width=DW*dpr; cv.height=DH*dpr; cv.style.width=DW+'px'; cv.style.height=DH+'px'; const dx=cv.getContext('2d'); dx.scale(dpr,dpr);
  if(!M3.played){ M3.played=true; M3.t0=performance.now(); }
  const elapsed=(performance.now()-M3.t0)/1000;
  const first = M3FREEZE!==null || elapsed<4.6;   /* a re-render during the opening continues it, it does not restart it */
  const count = m3opening()==='count';
  if(first){ if(count){ const r=home.querySelector('.h-num').getBoundingClientRect(); home.style.setProperty('--pullY', Math.round(innerHeight/2-(r.top+49))+'px'); home.classList.add('cnt'); }
      home.classList.add('go'); m3nav();
      if(elapsed<.1 || M3FREEZE!==null){ document.body.classList.add('m3intro'); if(M3FREEZE===null) setTimeout(()=>document.body.classList.remove('m3intro'),4800); }
    const at=(M3FREEZE!==null?M3FREEZE:elapsed)*1000;
    const anims=document.getAnimations().filter(a=>a.effect&&a.effect.target&&(home.contains(a.effect.target)||a.effect.target.id==='m3nav'));
    anims.forEach(a=>{ try{ if(M3FREEZE!==null) a.pause(); a.currentTime=at; }catch(e){} });
    if(M3FREEZE!==null){ M3.hero.addEventListener('loadeddata',()=>{M3.hero.pause();M3.hero.currentTime=Math.min(M3FREEZE,9);},{once:true}); }
    else if(elapsed<.1){ M3.hero.currentTime=0; }
  } else home.classList.add('still');
  const T=()=> first ? (M3FREEZE!==null?M3FREEZE:(performance.now()-M3.t0)/1000) : 99;
  let rs=7; const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
  const D=[]; [...val].forEach((ch,i)=>DG[ch].forEach((row,r)=>[...row].forEach((b,c)=>D.push({x:(i*6+c)*P+P/2,y:r*P+P/2,on:b==='1',a:2.75+rnd()*.75,ph:rnd()*6.28,col:i*6+c}))));
  const C0=.45,C1=1.85, cval=t=>{ const p=Math.min(1,Math.max(0,(t-C0)/(C1-C0))); return Math.round(+val*(1-Math.pow(1-p,3))); };
  const lit=v=>{ const s=String(v),off=(val.length-s.length)*3,on=new Set(); [...s].forEach((ch,i)=>DG[ch].forEach((row,r)=>[...row].forEach((b,c)=>{ if(b==='1') on.add(r*100+(off+i*6+c)); }))); return on; };
  const dot=(x,y,r,a,blur)=>{ dx.shadowColor='rgba(226,182,112,.85)'; dx.shadowBlur=blur; dx.fillStyle=`rgba(247,236,210,${a})`; dx.beginPath(); dx.arc(x,y,r,0,7); dx.fill(); };
  function drawHourglass(t){
    dx.clearRect(0,0,DW,DH); const base=Math.min(1,Math.max(0,(t-2.65)/.5));
    for(const d of D){
      if(!d.on){ if(base>0){ dx.shadowBlur=0; dx.fillStyle=`rgba(255,255,255,${.028*base})`; dx.beginPath(); dx.arc(d.x,d.y,RD*.82,0,7); dx.fill(); } continue; }
      if(t<d.a) continue; const k=t-d.a;
      if(k<.28){ const f=k/.28; dot(d.x,d.y,RD*(1.35-.35*f),.35+.65*f,18*(1-f)+8); }
      else { const al=.8+.2*Math.sin(t*2.4-d.col*.5+d.ph*.35); dot(d.x,d.y,RD,al,7+5*al); }
    } dx.shadowBlur=0; }
  function drawCount(t){
    dx.clearRect(0,0,DW,DH); const grid=Math.min(1,Math.max(0,(t-.25)/.4));
    const now=lit(cval(t)),prev=lit(cval(t-.09)),land=Math.max(0,1-Math.abs(t-C1-.05)/.25);
    for(let r=0;r<7;r++) for(let c=0;c<cols;c++){ const x=c*P+P/2,y=r*P+P/2,id=r*100+c;
      if(t<C0||(!now.has(id)&&!prev.has(id))){ if(grid>0){ dx.shadowBlur=0; dx.fillStyle=`rgba(255,255,255,${.035*grid})`; dx.beginPath(); dx.arc(x,y,RD*.82,0,7); dx.fill(); } continue; }
      const al=now.has(id)?(t>C1+.3?.8+.2*Math.sin(t*2.4-c*.5):1):.32; dot(x,y,RD*(1+.12*land),al,8+10*land-(now.has(id)?0:4)); }
    dx.shadowBlur=0; }
  const draw = t => (first&&count) ? drawCount(t) : drawHourglass(t);
  cancelAnimationFrame(M3.raf);
  const loop=()=>{ if(!document.body.contains(cv)) return; draw(T()); if(M3FREEZE===null) M3.raf=requestAnimationFrame(loop); };
  loop();
}
afterRender.home = function(){ try{ m3homeAfter(); }catch(e){ console.error('m3 home',e); } };

/* ============================================================
   TASKS
   ============================================================ */
VIEWS.tasks = function(){
  const k=ui.curDay, tk=todayKey();
  const rel = k===tk?'Today':(k===keyOf(addDays(new Date(),-1))?'Yesterday':(k===keyOf(addDays(new Date(),1))?'Tomorrow':fmtShortK(k)));
  const all=getDay(k).tasks||[]; const rem=m3remaining(k); const doneT=all.filter(t=>t.done);
  const hs=activeHabits().slice(0,5);
  const stories=`<button class="st" data-action="addhabit"><span class="ring new">${mi('plus')}</span><span class="nm">New</span></button>`+hs.map(h=>{ const dn=habitDone(h,tk);
      const act=h.type==='count'&&!dn?'habitplus':'habittoggle'; const sub=h.type==='count'?`${habitVal(h,tk)}/${h.target||1}`:'';
      return `<button class="st" data-action="${act}" data-id="${attr(h.id)}"><span class="ring${dn?' done':''}"><span class="in">${emojiIcon(h.emoji,'check')}</span>${sub?`<em>${esc(sub)}</em>`:''}</span><span class="nm">${esc((h.name||'').split(' ')[0])}</span></button>`; }).join('');
  const big=rem[0]; const rest=rem.slice(1);
  const catName=t=>CAT(t.category).short||CAT(t.category).label||'';
  const bigCard = big ? `<div class="bigc">${phImg(taskPhoto(big),350,230)}
      <div class="tl">${mi('clock')}${big.startMin!=null?fmtClock(big.startMin):'Any time'}</div>
      <button class="cbtn frost tr" data-action="taskedit" data-id="${attr(big.id)}" aria-label="Edit">${mi('arr')}</button>
      <div class="bt"><div><h4>${esc(big.text)}</h4><p>${esc(catName(big))}${taskMinutes(big)?', '+fmtMin(taskMinutes(big)):''}</p>
        <div class="prog"><div class="seg">${all.map(t=>`<i class="${t.done?'on':''}"></i>`).slice(0,8).join('')}</div>${doneT.length} of ${all.length} done</div></div>
        <div class="acts"><button class="ok" data-action="toggle" data-id="${attr(big.id)}" aria-label="Mark done">${mi('check')}</button></div></div></div>`
    : `<div class="bigc empty">${phImg('read',350,230)}<div class="bt"><div><h4>${all.length?'All done for '+rel.toLowerCase():'Nothing planned yet'}</h4><p>${all.length?'Good work. Plan the next one or rest.':'Add a task or tell Momentum your plan.'}</p></div>
        <div class="acts"><button class="ok" data-action="newtask" aria-label="Add task">${mi('plus')}</button></div></div></div>`;
  const row=t=>`<div class="lr${t.done?' done':''}"><button class="icir" data-action="toggle" data-id="${attr(t.id)}" style="--c:${CAT(t.category).color}" aria-label="Toggle">${t.done?mi('check'):'<i></i>'}</button>
      <button class="tx" data-action="taskedit" data-id="${attr(t.id)}"><b>${esc(t.text)}</b><small>${esc(catName(t))}${taskMinutes(t)?', '+fmtMin(taskMinutes(t)):''}</small></button>
      <div class="rt">${t.startMin!=null?fmtClock(t.startMin).replace(/ (AM|PM)/,'<small>$1</small>').toLowerCase():''}</div></div>`;
  const tomorrow=keyOf(addDays(new Date(),1));
  return `<div class="m3v m3-tasks">
    <div class="t-head"><button class="av" data-action="m3more" aria-label="Menu">${esc((state.profile.name||'M').trim()[0].toUpperCase())}</button>
      <div class="g"><small>${m3greet()}</small><b>${esc(m3first())}</b></div>
      <button class="cbtn" data-action="nav" data-view="calendar" aria-label="Calendar">${mi('cal')}${m3nextEvent()?'<i class="dotb"></i>':''}</button></div>
    <div class="stories">${stories}</div>
    <button class="ask" data-action="planday" data-date="${k}"><span class="ph">Tell Momentum your plan for ${k===tk?'today':rel.toLowerCase()}</span><span class="mic">${mi('mic')}</span><span class="go2">${mi('send')}</span></button>
    <div class="chips"><button class="chip" data-action="newtask">Add task</button><button class="chip" data-action="planday" data-date="${tomorrow}">Plan tomorrow</button><button class="chip" data-action="carryover">Carry over unfinished</button></div>
    <div class="shead"><h3>Up next</h3><div class="flt"><button data-action="day" data-dir="-1" aria-label="Previous day">${mi('chevL')}</button><span>${esc(rel)}</span><button data-action="day" data-dir="1" aria-label="Next day">${mi('chev')}</button></div></div>
    ${bigCard}
    <div class="list">${rest.map(row).join('')}${doneT.map(row).join('')}</div>
    <div class="m3-note"><label>One win or lesson today</label><input class="inp" id="noteArea" value="${esc(getDay(k).note||'')}" placeholder="What went well?"></div>
    <div class="m3-navpad"></div>
  </div>`;
};
afterRender.tasks = function(){ const note=el('noteArea'); if(note){ let tm; note.addEventListener('input',()=>{ clearTimeout(tm); tm=setTimeout(()=>{ ensureDay(ui.curDay).note=note.value; save(); },350); }); } };

/* ============================================================
   FOOD (Health & nutrition)
   ============================================================ */
VIEWS.fitness = function(){
  const on=!!(state.settings.fitness&&state.settings.fitness.enabled);
  const head=`<div class="f-head"><button class="cbtn frost" data-action="m3more" aria-label="Menu">${mi('menu')}</button><div class="wmk">momentum</div><button class="cbtn frost" data-action="logfood" aria-label="Log food">${mi('plus')}</button></div>`;
  if(!on) return `<div class="m3v m3-food"><div class="f-hero">${phImg('plate',390,290)}${head}<div class="f-sum"><div class="k">Food and health</div><div class="num" style="font-size:34px">Track what you eat</div></div></div>
    <div class="m3-card" style="margin:18px 20px"><p class="m3-p">Log meals in plain words, like “2 roti, dal, rice”. Momentum estimates calories and protein from a built-in list of 260+ Indian and everyday foods, and works out your daily needs from your height, weight and age.</p><button class="m3-btn" data-action="enablefitness">${mi('heart')} Turn on food tracking</button></div><div class="m3-navpad"></div></div>`;
  const f=fit(), tk=todayKey(), w=curWeight(), b=bmiVal(), tdee=tdeeVal(), plan=fitPlan();
  const items=arr(f.food).filter(x=>x.date===tk);
  const intake=items.reduce((a,x)=>a+(+x.cal||0),0);
  const P=items.reduce((a,x)=>a+(+x.p||0),0), Cc=items.reduce((a,x)=>a+(+x.c||0),0), Fa=items.reduce((a,x)=>a+(+x.f||0),0);
  let target=tdee||2000; if(plan&&plan.dir!=='maintain'&&plan.dailyKcal!=null&&tdee){ target=Math.max(1200, plan.dir==='lose'?tdee-plan.dailyKcal:tdee+plan.dailyKcal); }
  target=Math.round(target);
  const left=target-intake; const segOn=Math.min(15,Math.round(intake/target*15));
  const pT=Math.round(w?w*0.9:60), cT=Math.round(target*.5/4), fT=Math.round(target*.3/9);
  const mac=(l,v,t,u)=>`<div class="mac"><div class="l">${l}</div><div class="v">${Math.round(v)}<span class="u">${t?`of ${t} ${u}`:u}</span></div><div class="bar"><i style="width:${Math.min(100,t?v/t*100:0)}%"></i></div></div>`;
  const burned=burnOn(tk);
  const cards = items.length ? items.map(x=>`<div class="pc"><div class="ph">${phImg(foodPhoto(x.text),144,124)}<button class="pl" data-action="delfood" data-id="${attr(x.id)}" aria-label="Remove">${mi('x')}</button></div><div class="nm">${esc((x.text||'Meal').length>22?(x.text||'').slice(0,21)+'…':(x.text||'Meal'))}</div><div class="ds">${esc(x.meal||'Meal')}</div><div class="kc">${Math.round(x.cal||0)}<span class="u">kcal</span></div></div>`).join('') : '';
  const addCard = `<button class="pc add" data-action="logfood"><div class="ph">${mi('plus')}</div><div class="nm">Log a meal</div><div class="ds">Type it in plain words</div></button>`;
  const pLeft=Math.max(0,pT-P);
  const ticket = pLeft>0 ? `<div class="ticket"><div class="tm"><div class="l">Protein goal</div><div class="t">Add paneer, dal, eggs<br>or chicken to your next meal</div></div><div class="ts"><span>${pLeft} g left</span></div></div>`
    : `<div class="ticket"><div class="tm"><div class="l">Protein goal</div><div class="t">You hit ${pT} g today.<br>Nicely done.</div></div><div class="ts"><span>Goal met</span></div></div>`;
  const wl=arr(f.weightLog).slice().sort((a,c)=>a.date<c.date?-1:1);
  const trend = wl.length>=2 ? (()=>{ const d=wl[wl.length-1].kg-wl[0].kg; return (d>0?'+':'')+d.toFixed(1)+' kg overall'; })() : 'Log to see a trend';
  return `<div class="m3v m3-food">
    <div class="f-hero">${phImg('plate',390,290)}${head}
      <div class="f-sum"><div class="k">Eaten today</div>
        <div class="big"><div class="num">${intake.toLocaleString('en-IN')}<span class="u">kcal</span></div><div class="tag">${left>=0?left.toLocaleString('en-IN')+' left':(-left).toLocaleString('en-IN')+' over'}</div></div>
        <div class="seg">${Array.from({length:15},(_,i)=>`<i class="${i<segOn?'on':''}"></i>`).join('')}</div></div></div>
    <div class="macros">${mac('Protein',P,pT,'g')}${mac('Carbs',Cc,cT,'g')}${mac('Fat',Fa,fT,'g')}</div>
    <div class="shead" style="margin:22px 0 12px"><h3>Today's plate</h3><button class="more" data-action="logfood">Log meal ${mi('arr')}</button></div>
    <div class="cards">${cards}${addCard}</div>
    ${ticket}
    <div class="io two" style="margin-top:18px">
      <button data-action="logweight"><div class="l">Weight</div><div class="v">${w!=null?w:'—'}<span class="u">kg</span></div><small>${esc(trend)}</small><span class="ci line">${mi('scale')}</span></button>
      <button data-action="logburn"><div class="l">Burned today</div><div class="v">${Math.round(burned)}<span class="u">kcal</span></div><small>Tap to log a workout</small><span class="ci sage">${mi('bolt')}</span></button>
      <button data-action="fitprofile"><div class="l">BMI</div><div class="v">${b!=null?b.toFixed(1):'—'}</div><small>${b!=null?esc(bmiCat(b)):'Add height and weight'}</small><span class="ci line">${mi('heart')}</span></button>
      <button data-action="fitprofile"><div class="l">Daily target</div><div class="v">${target.toLocaleString('en-IN')}<span class="u">kcal</span></div><small>${f.targetWeight?'Goal '+f.targetWeight+' kg':'Set a goal weight'}</small><span class="ci line">${mi('goal')}</span></button>
    </div>
    <div class="m3-navpad"></div>
  </div>`;
};
afterRender.fitness = null;

/* ============================================================
   MONEY
   ============================================================ */
const M3COL=['#d49a5e','#9e683b','#929661','#cfd6ad','#5a4938','#b9a37a','#7d7a52','#e2c79a'];
function m3moneyRange(){ const {y,m}=ui.monthRef; const r=M3.range;
  if(r==='week'){ const base=(y===new Date().getFullYear()&&m===new Date().getMonth())?new Date():new Date(y,m,1); const a=startOfWeek(base); return {a,b:addDays(a,6),title:'This week',label:'this week'}; }
  if(r==='year') return {a:new Date(y,0,1),b:new Date(y,11,31),title:String(y),label:'in '+y};
  return {a:new Date(y,m,1),b:new Date(y,m+1,0),title:MON[m],label:'this month'}; }
VIEWS.finance = function(){
  const {a,b,title,label}=m3moneyRange();
  const income=sumIncome(a,b), spent=sumExpense(a,b), saved=income-spent;
  const {o,total}=expenseByCatRange(a,b);
  const cats=EXP_CATS.map(([c,,l],i)=>[l,o[c]||0,M3COL[i%M3COL.length]]).filter(x=>x[1]>0).sort((x,z)=>z[1]-x[1]);
  const R=90,Cf=2*Math.PI*R,gap=7; let off=0, arcs=`<circle cx="106" cy="106" r="${R}" fill="none" stroke="rgba(255,255,255,.05)" stroke-width="18"/>`;
  if(total>0) cats.forEach(([,v,col])=>{ const len=v/total*Cf; const dash=cats.length===1?Cf:Math.max(len-gap-18,1); arcs+=`<circle cx="106" cy="106" r="${R}" fill="none" stroke="${col}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${dash} ${Cf}" stroke-dashoffset="${-(off+(cats.length===1?0:gap/2+9))}" transform="rotate(-90 106 106)"/>`; off+=len; });
  const budget=+((state.settings.finance||{}).monthlyBudget)||0;
  const note = M3.range==='month' && budget>0 ? (spent<=budget?`${money(budget-spent)} under budget`:`${money(spent-budget)} over budget`) : (M3.range==='month'?'Tap to set a budget':`${state.expenses.filter(e=>e.date>=keyOf(a)&&e.date<=keyOf(b)).length} purchases`);
  const split=n=>{ const s=money(n); const c=curr(); return s.startsWith(c)?`<span class="cur">${esc(c)}</span>${s.slice(c.length)}`:esc(s); };
  const tx=[...state.income.map(e=>({...e,kind:'in'})),...state.expenses.map(e=>({...e,kind:'out'}))].filter(e=>e.date>=keyOf(a)&&e.date<=keyOf(b)).sort((x,z)=>x.date<z.date?1:x.date>z.date?-1:0).slice(0,12);
  const icFor=t=> t.kind==='in'?'arrIn':({food:'cup',transport:'bus',bills:'book',shopping:'bag',health:'heart',education:'book',entertainment:'bolt'})[t.category]||'money';
  const nm=t=> t.kind==='in'?(t.source||'Income'):((t.note&&t.note.length<28)?t.note:((EXP_CATS.find(e=>e[0]===t.category)||[])[2]||'Expense'));
  const sub=t=>{ const d=t.date===todayKey()?'Today':t.date===keyOf(addDays(new Date(),-1))?'Yesterday':fmtShortK(t.date); return d+', '+(t.kind==='in'?'income':((EXP_CATS.find(e=>e[0]===t.category)||[])[2]||'expense')); };
  const isThis=(ui.monthRef.y===new Date().getFullYear()&&ui.monthRef.m===new Date().getMonth());
  return `<div class="m3v m3-money">
    <div class="m-head"><button class="cbtn" data-action="m3more" aria-label="Menu">${mi('menu')}</button>
      <div class="mt"><button data-action="month" data-dir="-1" aria-label="Previous">${mi('chevL')}</button><b>${esc(title)}</b><button data-action="month" data-dir="1" ${isThis?'disabled':''} aria-label="Next">${mi('chev')}</button></div>
      <button class="cbtn" data-action="setbudget" aria-label="Budget">${mi('goal')}</button></div>
    <div class="sgm">${['week','month','year'].map(r=>`<button class="${M3.range===r?'on':''}" data-action="m3range" data-r="${r}">${r[0].toUpperCase()+r.slice(1)}</button>`).join('')}</div>
    <button class="donut" data-action="setbudget"><svg width="212" height="212" viewBox="0 0 212 212">${arcs}</svg>
      <div class="c"><small>Spent ${esc(label)}</small><b>${split(spent)}</b><em>${esc(note)}</em></div></button>
    <div class="legend">${cats.slice(0,6).map(([l,v,col])=>`<div><i style="background:${col}"></i>${esc(l)}<span>${esc(money(v))}</span></div>`).join('')||'<div class="emptyl">No spending logged yet</div>'}</div>
    <div class="io">
      <button data-action="addincome"><div class="l">Income</div><div class="v">${split(income)}</div><span class="ci sage">${mi('arrIn')}</span></button>
      <button data-action="addexpense"><div class="l">${saved>=0?'Saved':'Overspent'}</div><div class="v">${split(Math.abs(saved))}</div><span class="ci line">${mi('arr')}</span></button>
    </div>
    <div class="shead" style="margin:22px 0 4px"><h3>Recent</h3><button class="more" data-action="addexpense">Add expense ${mi('arr')}</button></div>
    <div class="list">${tx.length?tx.map(t=>`<div class="lr"><span class="icir">${mi(icFor(t))}</span><div class="tx"><b>${esc(nm(t))}</b><small>${esc(sub(t))}</small></div><div class="rt ${t.kind}">${t.kind==='in'?'+':''}${split(t.amount)}</div><button class="del" data-action="deltx" data-kind="${t.kind}" data-id="${attr(t.id)}" aria-label="Delete">${mi('trash')}</button></div>`).join(''):`<div class="emptyl" style="padding:18px 0">Nothing here yet. Use + to add an expense.</div>`}</div>
    <div class="m3-navpad"></div>
  </div>`;
};

/* ============================================================
   + MENU, FOCUS SHEET, MORE MENU
   ============================================================ */
function m3closeLayers(){ document.body.classList.remove('m3menu'); ['m3qa','m3scrim','m3sheet','m3fscrim'].forEach(id=>{ const x=el(id); if(x) x.remove(); }); m3nav(); }
function m3openMenu(){
  if(document.body.classList.contains('m3menu')){ m3closeLayers(); return; }
  m3closeLayers(); document.body.classList.add('m3menu');
  const row=(kind,icn,b,s)=>`<button class="r" data-action="m3add" data-kind="${kind}"><span class="k">${mi(icn)}</span><div><b>${b}</b><small>${s}</small></div></button>`;
  document.body.insertAdjacentHTML('beforeend',`<div class="m3scrim" id="m3scrim" data-action="m3close"></div>
    <div class="m3qa" id="m3qa">${row('event','cal','Add event','Classes, exams, plans')}${row('expense','money','Add expense','Cash, UPI or card')}${row('meal','food','Log meal','Calories and macros')}${row('task','circleCheck','Add task',"To today's plan")}
      <button class="r f" data-action="m3focus"><span class="k">${mi('hg')}</span><div><b>Focus session</b><small>Hourglass timer</small></div><span class="go3">${mi('arr')}</span></button></div>`);
  m3nav(); requestAnimationFrame(()=>{ const q=el('m3qa'); if(q) q.classList.add('show'); const s=el('m3scrim'); if(s) s.classList.add('show'); });
}
function m3add(kind){ m3closeLayers();
  if(kind==='event') openEventModal(null, todayKey(), 'event');
  else if(kind==='expense') openExpenseModal();
  else if(kind==='meal'){ if(!(state.settings.fitness&&state.settings.fitness.enabled)){ state.settings.fitness=state.settings.fitness||{}; state.settings.fitness.enabled=true; save(); } openFoodModal(); }
  else if(kind==='task'){ ui.curDay=todayKey(); openTaskModal(null); }
}
let m3focusMin=null;
function m3openFocus(){
  m3closeLayers(); if(F.active){ expandFocus(); return; }
  if(m3focusMin==null) m3focusMin=state.settings.focus.defaultMin||25;
  const tk=todayKey(); const opts=m3remaining(tk); const todayMin=focusMinutesOn(tk);
  const durs=[15,25,45,60]; if(!durs.includes(m3focusMin)) m3focusMin=25;
  document.body.insertAdjacentHTML('beforeend',`<div class="m3fscrim" id="m3fscrim" data-action="m3close"></div>
  <div class="m3sheet" id="m3sheet">
    <div class="hd"></div>
    <div class="tl"><div><h4>Focus session</h4><div class="s2">${todayMin?fmtMin(todayMin)+' focused today':'Your first session today'}</div></div><button class="x" data-action="m3close" aria-label="Close">${mi('x')}</button></div>
    <div class="dur">${durs.map(d=>`<button class="${d===m3focusMin?'on':''}" data-action="m3dur" data-min="${d}">${d}<small>min</small></button>`).join('')}</div>
    <label class="wk"><span class="k">${mi('circleCheck')}</span><div><small>Working on</small><select id="m3work"><option value="">Just focus</option>${opts.map((t,i)=>`<option value="${attr(t.id)}"${i===0?' selected':''}>${esc(t.text)}</option>`).join('')}</select></div><span class="ch">${mi('down')}</span></label>
    <div class="sl" id="m3sl"><div class="fill"></div><div class="txt">Slide to start focus</div><span class="chv">${mi('dbl')}</span><div class="kn">${mi('hg')}</div></div>
    <div class="hint">Leaving the app during a session counts as an interruption.</div>
  </div>`);
  requestAnimationFrame(()=>{ el('m3sheet').classList.add('show'); el('m3fscrim').classList.add('show'); });
  const sl=el('m3sl'), kn=sl.querySelector('.kn'), fill=sl.querySelector('.fill'), txt=sl.querySelector('.txt');
  const setK=x=>{ const mx=sl.clientWidth-70; x=Math.max(0,Math.min(mx,x)); kn.style.transform=`translateX(${x}px)`; fill.style.width=(70+x)+'px'; txt.style.opacity=Math.max(0,1-x/mx*1.6); return x/mx; };
  let sx=null,p=0;
  kn.addEventListener('pointerdown',e=>{ sx=e.clientX; sl.classList.remove('back'); try{kn.setPointerCapture(e.pointerId);}catch(_){} });
  kn.addEventListener('pointermove',e=>{ if(sx===null) return; p=setK(e.clientX-sx); });
  const up=e=>{ if(sx===null) return; if(e&&e.type==='pointerup') p=setK(e.clientX-sx); sx=null;
    if(p>.9){ setK(1e4); setTimeout(m3startFocus,200); } else { sl.classList.add('back'); setK(0); } p=0; };
  kn.addEventListener('pointerup',up); kn.addEventListener('pointercancel',up);
  if(M3Q.get('ui')==='slide') setTimeout(()=>setK((sl.clientWidth-70)*.62),400);
}
function m3startFocus(){
  const sel=el('m3work'); const id=sel?sel.value:''; const t=id?(getDay(todayKey()).tasks||[]).find(x=>x.id===id):null;
  m3closeLayers();
  startFocus({min:m3focusMin||25, type:'other', label:t?t.text:'Focus', taskId:id||'', ambient:state.settings.focus.ambient||'none'});
}
openMoreMenu = function(){
  const items=[['habits','Habits','habits'],['calendar','Calendar','cal'],['focus','Focus history','hg'],['goals','Goals','goal']];
  if(!faithHidden()) items.push(['faith', faithCfg().nav, 'moon']);
  items.push(['review','Reviews','bars'],['settings','Settings','gear']);
  openModal(`<div class="m3more"><div class="hd"></div><h3>Everything else</h3><div class="grid">${items.map(([v,label,icn])=>`<button class="${ui.view===v?'on':''}" data-action="gonav" data-view="${attr(v)}"><span>${mi(icn)}</span>${esc(label)}</button>`).join('')}</div></div>`);
  const ovs=document.querySelectorAll('.overlay'), ov=ovs[ovs.length-1]; if(ov) ov.classList.add('m3sheet-ov');
};

/* ---------- focus run screen (hourglass) ---------- */
const _m3renderFocus = renderFocusOverlay;
renderFocusOverlay = function(){
  const ov=el('focusOverlay'); if(!ov) return;
  ov.classList.add('m3run');
  if(F.min){ return _m3renderFocus(); }
  ov.innerHTML=`<div class="rt"><small>${F.mode==='break'?'Break':'Focus'}</small><b>${esc(F.label)}</b></div>
    <div class="hg"><video src="${M3ASSET}hg-real.mp4" poster="${M3ASSET}hg-real.jpg" muted loop playsinline ${F.paused?'':'autoplay'}></video></div>
    <div class="clk" id="foTime">00:00</div>
    <div class="of" id="m3of">of ${Math.round(F.total/60)} min${F.mode==='focus'?` <span id="m3int">${F.interruptions?', '+F.interruptions+' interruption'+(F.interruptions===1?'':'s'):''}</span>`:''}</div>
    <div class="pb"><i id="m3bar"></i></div>
    <div class="rb"><button class="cbtn" data-action="${F.paused?'fresume':'fpause'}" id="foPause" aria-label="${F.paused?'Resume':'Pause'}">${mi(F.paused?'play':'pause')}</button>
      <div class="hold" id="m3hold"><i></i><span>${F.mode==='break'?'Hold to end break':'Hold to end'}</span></div></div>
    <div class="fo-warn">You left the zone. That counts as interruption #${F.interruptions}.</div>`;
  const v=ov.querySelector('video'); if(v&&!F.paused){ v.play().catch(()=>{}); }
  const hold=el('m3hold'), hb=hold.querySelector('i'); let ht=null;
  hold.addEventListener('pointerdown',()=>{ hb.style.transition='width 1.2s linear'; hb.style.width='100%'; ht=setTimeout(m3endFocus,1200); });
  const rel=()=>{ clearTimeout(ht); hb.style.transition='width .3s'; hb.style.width='0'; };
  hold.addEventListener('pointerup',rel); hold.addEventListener('pointerleave',rel); hold.addEventListener('pointercancel',rel);
  updateFocusUI();
};
function m3endFocus(){ /* hold-to-end is already deliberate: no extra confirm */
  if(!F.active) return; const elapsed=F.total-F.remaining; const fm=Math.round(elapsed/60);
  if(F.mode==='focus' && fm>=1){ logFocusSession(false, fm); save(); }
  cleanupFocus(); closeFocusOverlay(); render(); toast(F.mode==='focus'?(fm>=1?fmtMin(fm)+' focused':'Session ended'):'Break ended');
}
const _m3updateFocus = updateFocusUI;
updateFocusUI = function(){ _m3updateFocus();
  const bar=el('m3bar'); if(bar){ const p=F.total?(F.total-F.remaining)/F.total:0; bar.style.width=(3+97*p)+'%'; }
  const it=el('m3int'); if(it) it.textContent=F.interruptions?', '+F.interruptions+' interruption'+(F.interruptions===1?'':'s'):'';
};

/* ---------- actions ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-action]'); if(!t) return;
  switch(t.dataset.action){
    case 'm3plus': m3openMenu(); break;
    case 'm3close': m3closeLayers(); break;
    case 'm3add': m3add(t.dataset.kind); break;
    case 'm3focus': m3openFocus(); break;
    case 'm3more': m3closeLayers(); openMoreMenu(); break;
    case 'm3dur': m3focusMin=+t.dataset.min; document.querySelectorAll('#m3sheet .dur button').forEach(b=>b.classList.toggle('on',b===t)); break;
    case 'm3range': M3.range=t.dataset.r; render(); break;
    case 'm3opening': state.settings.opening=t.dataset.v; save(); M3.played=false; go('home'); break;
  }
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape') m3closeLayers(); });

/* ---------- render wrapper: dark coffee theme always, nav, extra top bar on older screens ---------- */
applyTheme = function(){ document.documentElement.setAttribute('data-theme','dark'); };
applyGlow = function(){ document.documentElement.removeAttribute('data-glow'); };
const _m3render = render;
render = function(){
  if(M3.hero && M3.hero.parentNode) M3.hero.remove();
  _m3render();
  const v=document.querySelector('#app-content > .view');
  if(v && !v.querySelector('.m3v')){ v.classList.add('m3old'); v.insertAdjacentHTML('afterbegin', `<div class="m3-oldtop"><button class="cbtn" data-action="m3more" aria-label="Menu">${mi('menu')}</button><button class="cbtn" data-action="nav" data-view="home" aria-label="Home">${mi('home')}</button></div>`); }
  m3nav();
};
/* Settings: opening animation choice */
const _m3settings = VIEWS.settings;
VIEWS.settings = function(){ const o=m3opening();
  return `<div class="card" style="margin-bottom:16px"><div class="card-head"><h3>Opening animation</h3><span class="card-sub">plays when the app opens</span></div>
    <div class="segmented"><button class="${o==='hourglass'?'active':''}" data-action="m3opening" data-v="hourglass">Hourglass</button><button class="${o==='count'?'active':''}" data-action="m3opening" data-v="count">Count-up</button></div></div>` + _m3settings(); };

/* the app opens on Home, like a phone app */
if(!M3Q.get('view')) ui.view='home'; else ui.view=M3Q.get('view');

/* local demo data for screenshots: http://localhost/...?demo=1 only */
function m3demo(){ if(M3Q.get('demo') && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)){ try{
  const tk=todayKey(), y=keyOf(addDays(new Date(),-1)); const id=()=>genId();
  state.profile.name='Abdul Haq'; state.profile.onboarded=true; dbSettled=true;
  state.settings.fitness=state.settings.fitness||{}; state.settings.fitness.enabled=true;
  state.settings.finance={currency:'₹',monthlyBudget:23000};
  const d=ensureDay(tk); d.tasks=[
    {id:id(),text:'Physics revision, chapter 4',category:'academics',done:true,startMin:420,estMin:90},
    {id:id(),text:'Gym, push day',category:'gym',done:true,startMin:540,estMin:60},
    {id:id(),text:'Lab report draft',category:'academics',done:true,estMin:45},
    {id:id(),text:'Call home',category:'personal',done:true},
    {id:id(),text:'Reply to club emails',category:'work',done:true,estMin:20},
    {id:id(),text:'Maths problem set 6',category:'academics',done:false,startMin:1140,estMin:60},
    {id:id(),text:'Read 20 pages',category:'personal',done:false,startMin:1290,estMin:30},
    {id:id(),text:'Lights out',category:'personal',done:false,startMin:1380}];
  for(let i=1;i<=12;i++){ const k=keyOf(addDays(new Date(),-i)); const dd=ensureDay(k); if(!dd.tasks.length) dd.tasks=[{id:id(),text:'Study block',category:'academics',done:true}]; }
  if(!state.habits.length) state.habits.push({id:'hw',name:'Drink water',emoji:ic('drop'),type:'count',target:8,unit:'glasses',perWeek:7},{id:'hm',name:'Workout',emoji:ic('dumbbell'),type:'check',perWeek:5},{id:'hr',name:'Read',emoji:ic('bookOpen'),type:'check',perWeek:7},{id:'hs',name:'Sleep by 11',emoji:ic('moon'),type:'check',perWeek:7});
  state.habitLog[tk]={hw:6,hm:1,hr:1};
  state.focusSessions=[{id:id(),date:tk,type:'study',label:'Physics',plannedMin:90,focusedMin:100,completed:true,interruptions:1},{id:id(),date:tk,type:'study',label:'Lab',plannedMin:60,focusedMin:60,completed:true,interruptions:0}];
  state.assignments=[{id:id(),title:'Physics exam',atype:'exam',deadline:keyOf(addDays(new Date(),1)),time:'14:15',done:false},{id:id(),title:'Chemistry assignment',atype:'assignment',deadline:keyOf(addDays(new Date(),4)),time:'',done:false}];
  const f=fit(); f.sex='male'; f.age=20; f.heightCm=176; f.activity='moderate'; f.targetWeight=70; f.weightLog=[{id:id(),date:keyOf(addDays(new Date(),-20)),kg:74.2},{id:id(),date:tk,kg:72.6}];
  f.food=[{id:id(),date:tk,meal:'Breakfast',text:'Idli sambar',cal:320,p:10,c:58,f:5},{id:id(),date:tk,meal:'Snacks',text:'Masala chai',cal:110,p:3,c:16,f:4},{id:id(),date:tk,meal:'Lunch',text:'Dal rice, curd',cal:610,p:22,c:96,f:14},{id:id(),date:tk,meal:'Snacks',text:'2 boiled eggs',cal:156,p:13,c:1,f:11}];
  f.burn=[{id:id(),date:tk,text:'Gym',cal:280}];
  const mk=(off,amt,cat,note)=>({id:id(),date:keyOf(addDays(new Date(),-off)),amount:amt,category:cat,note});
  state.expenses=[mk(0,60,'food','Chai and samosa'),mk(1,450,'education','Physics guide'),mk(2,1200,'transport','Metro card'),mk(3,3600,'bills','Hostel mess'),mk(4,2100,'food','Groceries'),mk(5,1850,'shopping','Shoes'),mk(6,2200,'food','Dinner out'),mk(7,950,'entertainment','Movie'),mk(8,1600,'health','Medicines'),mk(9,2060,'food','Canteen week')].filter(e=>e.date.slice(0,7)===tk.slice(0,7));
  state.income=[{id:id(),date:keyOf(new Date(new Date().getFullYear(),new Date().getMonth(),1)),amount:42000,source:'Allowance',note:''}];
}catch(e){ console.error('demo',e); } } }

/* safety net: a new screen that throws on unusual saved data falls back to the previous screen */
['home','tasks','fitness','finance'].forEach(v=>{ const nu=VIEWS[v], old=M3OLD[v]; VIEWS[v]=function(){ try{ return nu(); }catch(e){ console.error('m3 '+v, e); return old?old():''; } }; });
/* ---------------- boot ---------------- */
try{ const s=JSON.parse(sessionStorage.getItem('mui')||'null'); if(s&&s.curDay) ui.curDay=s.curDay; }catch(e){}
m3demo();
render();
initSync();   // load durable state, then subscribe for cross-device sync
setTimeout(()=>{ if(!dbSettled){ dbSettled=true; render(); } }, 11000);
/* screenshot states, localhost only: ?ui=menu|focus|slide|run */
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){ const u=M3Q.get('ui');
  if(u==='menu') m3openMenu(); if(u==='focus'||u==='slide') m3openFocus();
  if(u==='run'){ const t=m3remaining(todayKey())[0]; startFocus({min:25,type:'other',label:t?t.text:'Focus',taskId:'',ambient:'none'}); F.endAt=Date.now()+(24*60+12)*1000; } }
document.addEventListener('visibilitychange', ()=>{ if(document.hidden) flushDbNow(); });
window.addEventListener('pagehide', flushDbNow);
