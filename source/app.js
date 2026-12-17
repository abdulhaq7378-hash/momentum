/* ============================================================
   MOMENTUM — "Better Me" personal dashboard
   Vanilla JS, single state object, localStorage persistence.
   Sections: Dashboard · Tasks · Habits · Focus · Goals · Gym ·
             Academics · Reviews · Calendar · Settings
   ============================================================ */
'use strict';

/* ---------------- constants ---------------- */
const LS_KEY = 'momentum.app';
const LS_OLD = 'momentum.v1';

/* ---------------- inline SVG icon system (no emoji) ---------------- */
const ICONS = {
  dot:'<circle cx="12" cy="12" r="4"/>',
  home:'<path d="M3 10.6 12 3l9 7.6"/><path d="M5.5 9.5V21h13V9.5"/>',
  check:'<polyline points="4 12.5 9 17.5 20 6"/>',
  checkCircle:'<circle cx="12" cy="12" r="8.5"/><polyline points="8 12 11 15 16 8.5"/>',
  repeat:'<path d="M17 3l3.5 3.5L17 10"/><path d="M4 11v-.5A4 4 0 0 1 8 6.5h12.5"/><path d="M7 21l-3.5-3.5L7 14"/><path d="M20 13v.5a4 4 0 0 1-4 4H3.5"/>',
  target:'<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  crescent:'<path d="M20.5 14.3A8.2 8.2 0 1 1 9.7 3.5a6.6 6.6 0 0 0 10.8 10.8z"/>',
  flag:'<path d="M5 21.5V3"/><path d="M5 4h12.5l-2 3.8L18 12H5"/>',
  dumbbell:'<path d="M3.5 9v6M6.5 6.5v11M17.5 6.5v11M20.5 9v6M6.5 12h11"/>',
  book:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v14H6.5A1.5 1.5 0 0 0 5 18.5z"/><path d="M5 18.5A1.5 1.5 0 0 1 6.5 17H19v4H6.5A1.5 1.5 0 0 1 5 19.5z"/>',
  bookOpen:'<path d="M12 6.5C10.5 5 8 4.5 4 4.7V18c4-.2 6.5.3 8 1.8 1.5-1.5 4-2 8-1.8V4.7c-4-.2-6.5.3-8 1.8z"/><path d="M12 6.5V19.8"/>',
  bars:'<path d="M6 20v-6M12 20V7M18 20v-9"/><path d="M3.5 20h17"/>',
  trend:'<path d="M4 15l5-5 3.5 3.5L20 6"/><path d="M15.5 6H20v4.5"/>',
  calendar:'<rect x="3.4" y="5" width="17.2" height="15.4" rx="2.2"/><path d="M3.4 9.6h17.2M8 3v3.6M16 3v3.6"/>',
  clock:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3 1.9"/>',
  bolt:'<path d="M13 3 5 13.2h5.2L9.5 21 18 10.5h-5.4z"/>',
  flame:'<path d="M12 3c.6 3 3.6 3.9 3.6 7.6a3.6 3.6 0 0 1-7.2 0c0-1.5.7-2.4 1.2-3 .2 1 .9 1.6 1.6 1.6 1.1 0 1.4-1.2.8-2.6C11.2 6.4 12 4.6 12 3z"/>',
  briefcase:'<rect x="3.2" y="7.2" width="17.6" height="12.6" rx="2.2"/><path d="M8.4 7.2V5.6a2 2 0 0 1 2-2h3.2a2 2 0 0 1 2 2v1.6M3.2 12.4h17.6"/>',
  spark:'<path d="M9.6 17h4.8M10.4 20h3.2"/><path d="M12 3a5.5 5.5 0 0 0-3.2 10c.6.5 1 1.2 1 2h4.4c0-.8.4-1.5 1-2A5.5 5.5 0 0 0 12 3z"/>',
  mic:'<rect x="9.2" y="3" width="5.6" height="10.6" rx="2.8"/><path d="M6 11.2a6 6 0 0 0 12 0M12 17.5V21"/>',
  plus:'<path d="M12 5.5v13M5.5 12h13"/>',
  edit:'<path d="M14.5 4.5l5 5M4 20l1-4.2L16 4.8l3.2 3.2L8.2 19z"/>',
  trash:'<path d="M4.5 7h15M9 7V5.2a1.2 1.2 0 0 1 1.2-1.2h3.6A1.2 1.2 0 0 1 15 5.2V7M6.5 7l1 12.5h9L17.5 7"/>',
  drop:'<path d="M12 3.2S18 9.5 18 13.6a6 6 0 0 1-12 0C6 9.5 12 3.2 12 3.2z"/>',
  moon:'<path d="M20.5 14.3A8.2 8.2 0 1 1 9.7 3.5a6.6 6.6 0 0 0 10.8 10.8z"/>',
  star:'<path d="M12 3.2l2.6 5.5 6 .5-4.5 4 1.4 5.9L12 16.9 6.5 19.1l1.4-5.9-4.5-4 6-.5z"/>',
  award:'<circle cx="12" cy="9" r="5.2"/><path d="M8.5 13.2 7 21l5-2.8L17 21l-1.5-7.8"/>',
  alert:'<path d="M12 3.6 21 19H3z"/><path d="M12 10v4.2M12 17h.01"/>',
  shield:'<path d="M12 3.2l7.2 3v5.6c0 4.3-3 7.4-7.2 9.2-4.2-1.8-7.2-4.9-7.2-9.2V6.2z"/>',
  list:'<path d="M8.5 6h11.5M8.5 12h11.5M8.5 18h11.5M4 6h.01M4 12h.01M4 18h.01"/>',
  fileText:'<path d="M6.5 3h7l4.5 4.5V21h-11.5z"/><path d="M13.5 3v4.5h4.5M9.5 13h6M9.5 16.5h6"/>',
  fileEdit:'<path d="M13 3H6.5v18h11V9z"/><path d="M13 3v6h6"/><path d="M9.5 15.5l3-.8 4.2-4.2-2.2-2.2-4.2 4.2z"/>',
  download:'<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5.5 20h13"/>',
  upload:'<path d="M12 20V9M7.5 13.5 12 9l4.5 4.5M5.5 4h13"/>',
  cloud:'<path d="M7 18.5a4 4 0 0 1-.2-8A5.2 5.2 0 0 1 17 9.6a3.6 3.6 0 0 1-.6 8.9z"/>',
  pin:'<path d="M12 21.5S19 14.8 19 9.2a7 7 0 0 0-14 0c0 5.6 7 12.3 7 12.3z"/><circle cx="12" cy="9" r="2.5"/>',
  gauge:'<path d="M4 16a8 8 0 0 1 16 0"/><path d="M12 16l4-4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4 12H1.8M22.2 12H20M5.4 5.4 7 7M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6"/>',
  sparkles:'<path d="M12 4l1.6 3.9L17.5 9.5 13.6 11 12 15l-1.6-4L6.5 9.5l3.9-1.6z"/><path d="M18 15l.7 1.7L20.5 17.5 18.8 18.2 18 20l-.7-1.8L15.5 17.5l1.8-.8z"/>',
  arrowUp:'<path d="M12 19V5M6 11l6-6 6 6"/>',
  chevronR:'<path d="M9 5l7 7-7 7"/>',
  play:'<path d="M7 4.6v14.8L19 12z"/>',
  pause:'<path d="M8.5 4.5v15M15.5 4.5v15"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="2.2"/>',
  undo:'<path d="M9 7 4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 0 10"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  coin:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6v8.8M9.6 10.2h3.4a1.9 1.9 0 0 1 0 3.6H9.6"/>',
  leaf:'<path d="M5 19c0-8 6-13 14-13 0 8-6 13-14 13z"/><path d="M5 19c3-4 6-6 10-8"/>',
  gear:'<circle cx="12" cy="12" r="3.1"/><path d="M19.5 12a7.5 7.5 0 0 0-.13-1.35l2-1.55-2-3.46-2.35.95a7.5 7.5 0 0 0-2.34-1.36L14.3 2h-4l-.38 2.87a7.5 7.5 0 0 0-2.34 1.36L5.23 5.28l-2 3.46 2 1.55A7.6 7.6 0 0 0 5.1 12c0 .46.05.91.13 1.35l-2 1.55 2 3.46 2.35-.95a7.5 7.5 0 0 0 2.34 1.36L10.3 22h4l.38-2.87a7.5 7.5 0 0 0 2.34-1.36l2.35.95 2-3.46-2-1.55c.08-.44.13-.89.13-1.71z"/>',
  cross:'<path d="M12 3.4v17.2M7.6 8.6h8.8"/>',
  lotus:'<path d="M12 21c-3.6 0-6.6-2.1-6.6-5.6 2.3 0 4.1 1 5.1 2.7"/><path d="M12 21c3.6 0 6.6-2.1 6.6-5.6-2.3 0-4.1 1-5.1 2.7"/><path d="M12 21c-2.1 0-3.7-2.4-3.7-5.3 0-2.8 1.6-4.9 3.7-6.4 2.1 1.5 3.7 3.6 3.7 6.4 0 2.9-1.6 5.3-3.7 5.3z"/>',
  starD:'<path d="M12 3l7 12H5zM12 21 5 9h14z"/>',
  hands:'<path d="M12 21c-3.6-2-6-5-6-9V7.5a1.5 1.5 0 0 1 3 0V11m0-3.5a1.5 1.5 0 0 1 3 0V11m0-2a1.5 1.5 0 0 1 3 0v3c0 4-2.4 7-6 9"/>',
  heart:'<path d="M12 20.3 4.2 12.5a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 0 1 6.5 6.5z"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6M17.5 20a5.5 5.5 0 0 0-3-4.9"/>',
};
/* one distinct icon per common area id (so Personal ≠ Health, etc.) */
const AREA_ICON = { work:'briefcase', personal:'star', health:'heart', learning:'spark', academics:'book', fitness:'dumbbell', training:'dumbbell', business:'trend', home:'home', finance:'coin' };
function ic(name, extra){ const p=ICONS[name]||ICONS.dot; return '<svg class="i'+(extra?' '+extra:'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }

const CATS = {
  gym:       {label:'Gym & Fitness', short:'Gym',      emoji:ic('dumbbell'),  color:'var(--c-gym)'},
  academics: {label:'Academics',     short:'Study',    emoji:ic('book'),      color:'var(--c-study)'},
  personal:  {label:'Personal',      short:'Personal', emoji:ic('spark'),     color:'var(--c-personal)'},
  work:      {label:'Work',          short:'Work',     emoji:ic('briefcase'), color:'var(--c-work)'},
  general:   {label:'General',       short:'General',  emoji:ic('check'),     color:'var(--c-general)'},
};
const CAT_ORDER = ['gym','academics','personal','work','general'];
/* safe category lookup — orphan tasks (e.g. from a deleted custom area) fall back to General */
function CAT(c){ return CATS[c] || CATS.general; }
/* ---- Life areas (configurable + custom) ----
   Areas drive the "Life areas" nav section and extend the task-category system.
   Built-in kinds (gym/academics/finance) keep their dedicated views; custom areas
   get a generic tracking page. CATS/CAT_ORDER are (re)derived from the areas config. */
const AREA_ICONS=['star','dumbbell','book','coin','briefcase','spark','trend','target','leaf','bolt','flame','award','list','calendar','sun','drop','mic','crescent'];
const AREA_COLORS=['#e8734a','#4a90d6','#8b6ff0','#2fae82','#e0a02a','#0f9aa6','#e0512e','#d6699b'];
function areas(){ return arr(state.settings && state.settings.areas); }
function areaById(id){ return areas().find(a=>a.id===id); }
function areaName(kind, fallback){ const a=areas().find(x=>x.kind===kind); return a?a.name:(fallback||kind); }
function enabledAreas(){ return areas().filter(a=>a.enabled!==false); }
function syncAreas(){
  const list=areas();
  // clear previously-registered custom cats (base cats gym/academics/personal/work/general persist)
  Object.keys(CATS).forEach(k=>{ if(CATS[k]&&CATS[k]._custom) delete CATS[k]; });
  list.forEach(a=>{
    if(a.kind==='finance') return;                 // finance is a module, not a task category
    if(CATS[a.id] && !CATS[a.id]._custom){          // an existing base cat: restyle it in place from the area
      CATS[a.id].label=a.name; CATS[a.id].short=a.name; CATS[a.id].emoji=ic(a.icon||'star'); if(a.color) CATS[a.id].color=a.color;
    } else {                                         // a user-created area: register a fresh category
      CATS[a.id]={label:a.name, short:a.name, emoji:ic(a.icon||'star'), color:a.color||'var(--accent)', _custom:true};
    }
  });
  // task-category order = enabled non-finance areas, in the user's order, + General as the fallback bucket
  const order=[];
  list.forEach(a=>{ if(a.kind!=='finance' && a.enabled!==false && CATS[a.id]) order.push(a.id); });
  if(!order.includes('general')) order.push('general');
  CAT_ORDER.length=0; order.forEach(c=>CAT_ORDER.push(c));
}
const PRIO = {high:{l:'High',c:'var(--prio-high)'}, med:{l:'Med',c:'var(--prio-med)'}, low:{l:'Low',c:'var(--prio-low)'}};
const DIFF = {easy:'Easy', med:'Medium', hard:'Hard'};
const MOODS = ['😞','😐','🙂','😎','🔥'];

const SUGGESTS = {
  gym:['Gym session','Cardio 20 min','Stretch','10k steps'],
  academics:['Study 1 hour','Revise notes','Lecture','Assignment'],
  personal:['Read 20 min','Meditate','Journal','Sleep by 11'],
  work:['Deep work block','Emails','Plan project'],
  general:['Drink 2L water','Tidy room','Plan tomorrow'],
};
const QUOTES = [
  "Small steps every day add up to big change.",
  "Discipline is choosing what you want most over what you want now.",
  "You don't have to be extreme, just consistent.",
  "The person you'll be in December is built by today.",
  "Show up, especially on the days you don't feel like it.",
  "Consistency compounds.",
  "One percent better every day.",
  "Win the morning, win the day.",
  "Motivation gets you started; consistency keeps you going.",
  "Your future self is watching you right now.",
];
const FOCUS_QUOTES = [
  "Stay here. This is where growth happens.",
  "One task. Full attention.",
  "The work is the reward.",
  "Distraction is the enemy of your goals.",
  "Deep work now, freedom later.",
];
const LEVEL_TITLES = ['Rookie','Starter','Grinder','Consistent','Disciplined','Focused','Locked In','Relentless','Elite','Unstoppable','Legendary'];

const DEFAULT_STATE = {
  version:2,
  profile:{name:'', startDate:'2026-09-01', onboarded:false, religion:'islam', role:''},
  settings:{
    theme:'dark',
    weights:{tasks:25, big3:20, habits:15, gym:10, study:20, focus:10},
    focus:{defaultMin:45, breakMin:5, ambient:'none', strict:true, focusTarget:90},
    notify:false,
    prayerNotify:false,
    targets:{gymPerWeek:4, studyHrsPerDay:2, dailyTasks:5},
    finance:{currency:'₹', monthlyBudget:0},
    fitness:{enabled:false},
    areas:[
      {id:'work',     name:'Work',     icon:'briefcase', color:'#4a90d6', kind:'custom',  enabled:true},
      {id:'personal', name:'Personal', icon:'star',      color:'#8b6ff0', kind:'custom',  enabled:true},
      {id:'health',   name:'Health',   icon:'heart',     color:'#3aab77', kind:'custom',  enabled:true},
      {id:'learning', name:'Learning', icon:'spark',     color:'#e0a02a', kind:'custom',  enabled:true},
      {id:'finance',  name:'Finances', icon:'coin',      color:'#e8734a', kind:'finance', enabled:true},
    ],
    location:{lat:13.3525, lng:74.7925, city:'Manipal, India', method:'Karachi', asr:'standard', autoTz:true, tz:5.5},
    blockSites:['instagram.com','web.whatsapp.com','reddit.com','discord.com','x.com','twitter.com','facebook.com','tiktok.com','twitch.tv','netflix.com'],
    blockApps:['Discord','Steam','EpicGamesLauncher','WhatsApp'],
    allowSites:['lms.manipal.edu','youtube.com','docs.google.com','wikipedia.org'],
  },
  bigGoals:[],
  decemberMe:{vision:'', targets:[]},
  habits:[],
  habitLog:{},
  days:{},
  focusSessions:[],
  workouts:[],
  subjects:[],
  assignments:[],
  studyLog:[],
  timeLog:[],
  expenses:[],
  income:[],
  faithPractices:[],
  fitness:{ sex:'', age:null, heightCm:null, activity:'moderate', targetWeight:null, targetDate:'', weightLog:[], food:[], burn:[] },
};

/* ---------------- state ---------------- */
let state = load();
syncAreas();
let storageOK = true;

function readEmbedded(){ try{ const el=document.getElementById('MST'); if(!el) return null; const p=JSON.parse(el.textContent||'null'); if(p && p.__mst) return p; }catch(e){} return null; }
function load(){
  try{
    const embedded = readEmbedded();     // synced state from the published artifact (cloud / other devices)
    const winName  = readWinName();      // survives THIS tab's reloads even when sandbox wipes localStorage
    let local=null;
    try{ const raw=localStorage.getItem(LS_KEY); if(raw) local=JSON.parse(raw); }catch(e){}
    if(!local){ try{ const old=localStorage.getItem(LS_OLD); if(old) local=migrateV1(JSON.parse(old)); }catch(e){} }
    // newest of the three wins (window.name & localStorage carry this device's in-progress edits; embedded carries cross-device)
    let chosen=null;
    [embedded, local, winName].forEach(c=>{ if(c && (!chosen || (c._savedAt||0) > (chosen._savedAt||0))) chosen=c; });
    if(!chosen) return structuredClone(DEFAULT_STATE);
    return mergeState(chosen);
  }catch(e){ console.warn('load failed', e); return structuredClone(DEFAULT_STATE); }
}
function mergeState(p){
  const d = structuredClone(DEFAULT_STATE);
  const m = {
    ...d, ...p,
    profile:{...d.profile, ...(p.profile||{}), religion:((p.profile||{}).religion)||'islam'},
    settings:{...d.settings, ...(p.settings||{}),
      weights:{...d.settings.weights, ...((p.settings||{}).weights||{})},
      focus:{...d.settings.focus, ...((p.settings||{}).focus||{})},
      targets:{...d.settings.targets, ...((p.settings||{}).targets||{})},
      location:{...d.settings.location, ...((p.settings||{}).location||{})},
      finance:{...d.settings.finance, ...((p.settings||{}).finance||{})},
      fitness:{...d.settings.fitness, ...((p.settings||{}).fitness||{})},
      areas:(p.settings&&arr(p.settings.areas).length)?arr(p.settings.areas):d.settings.areas,
      blockSites:(p.settings&&p.settings.blockSites)||d.settings.blockSites,
      blockApps:(p.settings&&p.settings.blockApps)||d.settings.blockApps,
      allowSites:(p.settings&&p.settings.allowSites)||d.settings.allowSites,
    },
    bigGoals:arr(p.bigGoals), decemberMe:{vision:(p.decemberMe&&p.decemberMe.vision)||'', targets:arr(p.decemberMe&&p.decemberMe.targets)},
    habits:arr(p.habits), habitLog:p.habitLog||{},
    days:p.days||{}, focusSessions:arr(p.focusSessions), workouts:arr(p.workouts),
    subjects:arr(p.subjects), assignments:arr(p.assignments), studyLog:arr(p.studyLog), timeLog:arr(p.timeLog), expenses:arr(p.expenses), income:arr(p.income), faithPractices:arr(p.faithPractices),
    fitness:{...d.fitness, ...(p.fitness||{}), weightLog:arr(p.fitness&&p.fitness.weightLog), food:arr(p.fitness&&p.fitness.food), burn:arr(p.fitness&&p.fitness.burn)},
    __mst:true, _savedAt:p._savedAt||0,
  };
  return m;
}
function migrateV1(o){
  const p = structuredClone(DEFAULT_STATE);
  if(o.profile){ p.profile.name=o.profile.name==='Momentum'?'':(o.profile.name||''); p.profile.startDate=o.profile.startDate||p.profile.startDate; }
  if(o.days) p.days=o.days;
  if(o.settings&&o.settings.theme) p.settings.theme=o.settings.theme;
  if(o.goals){ p.settings.targets.gymPerWeek=o.goals.gym||4; p.settings.targets.dailyTasks=o.goals.dailyTarget||5; }
  return p;
}
function arr(x){ return Array.isArray(x)?x:[]; }  // function decl (hoisted) — load() runs before this line, so it must NOT be a const (TDZ) or load() throws and silently wipes saved state
// save() is INSTANT and NEVER reloads the page. It updates a best-effort local cache
// (window.name + localStorage — the artifact sandbox can drop these on a hard refresh, so
// they are NOT the source of truth) and then silently persists to the `db` capability — a
// durable, server-side store that survives refresh/close and syncs across your devices
// WITHOUT ever reloading the frame. No publish-to-save = no onboarding loop and no data loss.
function save(){ state.__mst=true; state._savedAt=Date.now(); const j=JSON.stringify(state);
  try{ window.name = 'MST'+j; }catch(e){}
  try{ localStorage.setItem(LS_KEY, j); storageOK=true; }catch(e){ storageOK=false; }
  scheduleDbSave(); }
function readWinName(){ try{ if(window.name && window.name.slice(0,3)==='MST'){ const p=JSON.parse(window.name.slice(3)); if(p&&p.__mst) return p; } }catch(e){} return null; }

/* ---------------- durable sync via the `db` capability ----------------
   db writes are SILENT (never reload the frame) and SERVER-SIDE (they survive a hard refresh,
   app close, and sync across devices via onSnapshot). This REPLACES the old approach that
   republished the whole artifact just to save — that reloaded the iframe, which (with the
   sandbox wiping localStorage/window.name on reload) is what caused the onboarding loop and
   lost progress. The whole state object lives in ONE db document; last-writer-wins. */
let CAP={downloads:null};                 // kept only for the Export-backup button
let DB=null, DBDOC=null, dbSettled=false;
let syncState='local';
let _dbTimer=null, _dbWriting=false, _dbPending=false;
const DB_PATH='app/state';

/* ---------------- desktop link (off unless this browser has been linked) ----------------
   A small helper on the same computer keeps one copy of the state that the desktop wallpaper also reads
   and ticks. Open the app once with ?desktop=1 to link this browser, ?desktop=0 to unlink it.
   Nothing leaves the computer. The helper refuses a save made from an old copy, and then both sides are merged. */
const DESK_KEY='momentum.desk', DESK_BASE='momentum.desk.base';
const DESK={url:'http://127.0.0.1:47831/momentum?rev=', rev:'', base:null};
try{ const q=new URLSearchParams(location.search).get('desktop'); if(q==='1') localStorage.setItem(DESK_KEY,'1'); if(q==='0'){ localStorage.removeItem(DESK_KEY); localStorage.removeItem(DESK_BASE); } }catch(e){}
function deskOn(){ try{ return localStorage.getItem(DESK_KEY)==='1'; }catch(e){ return false; } }
const _same=(a,b)=>a===b || JSON.stringify(a)===JSON.stringify(b);
const _plain=x=>!!x && typeof x==='object' && !Array.isArray(x);
const _itemKey=x=>_plain(x) ? (x.id||x.title||x.name||x.text) : null;
/* three-way merge: b = the copy both started from, l = this app, r = the desktop. mine = which side wins a real clash */
function merge3(b,l,r,mine){
  if(_same(l,r)) return l; if(_same(l,b)) return r; if(_same(r,b)) return l;
  if(_plain(l)&&_plain(r)){ const o={}, bb=_plain(b)?b:{}; new Set([...Object.keys(l),...Object.keys(r)]).forEach(k=>{ const v=merge3(bb[k],l[k],r[k],mine); if(v!==undefined) o[k]=v; }); return o; }
  if(Array.isArray(l)&&Array.isArray(r)){
    const map=a=>{ const m=new Map(); for(const x of a){ const k=_itemKey(x); if(!k||m.has(k)) return null; m.set(k,x); } return m; };
    const ml=map(l), mr=map(r), mb=map(Array.isArray(b)?b:[])||new Map();
    if(ml&&mr){ const out=[]; new Set([...ml.keys(),...mr.keys()]).forEach(k=>{ const v=merge3(mb.get(k),ml.get(k),mr.get(k),mine); if(v!==undefined) out.push(v); }); return out; }
  }
  return mine?l:r;
}
async function deskCall(rev, body, ms=4000){
  const c=new AbortController(), t=setTimeout(()=>c.abort(),ms);
  try{ const r=await fetch(DESK.url+rev, {method:body?'POST':'GET', body, cache:'no-store', signal:c.signal}); if(!r.ok) throw new Error('desktop '+r.status); return await r.text(); }
  finally{ clearTimeout(t); }
}
function deskTake(rev, remote){          // bring the desktop's copy into this app, keeping unsaved changes made here
  const out=merge3(DESK.base||{}, JSON.parse(JSON.stringify(state)), remote, (state._savedAt||0)>=(remote._savedAt||0));
  out._savedAt=Math.max(state._savedAt||0, remote._savedAt||0)+1;
  state=mergeState(out); DESK.rev=rev; deskKeep(remote);
  const ob=document.getElementById('obOverlay'); if(ob && state.profile.onboarded) ob.remove();
  const strip=o=>({...o,_savedAt:0,_ui:0}); return !_same(strip(out), strip(remote));   // true = the desktop still needs our changes
}
function deskKeep(base){                 // the state and the copy it was merged with are always stored together
  DESK.base=base; const j=JSON.stringify(state);
  try{ window.name='MST'+j; }catch(e){}
  try{ localStorage.setItem(LS_KEY,j); localStorage.setItem(DESK_BASE,JSON.stringify(base)); }catch(e){}
}
function deskDoc(){
  try{ DESK.base=JSON.parse(localStorage.getItem(DESK_BASE)||'null'); }catch(e){}
  const split=t=>{ const i=t.indexOf('\n'); return [t.slice(0,i), t.slice(i+1)]; };
  const pull=async ms=>{
    const t=await deskCall(DESK.rev,null,ms);
    if(t==='same') return 'same'; if(t==='empty'){ DESK.rev='0'; return 'empty'; }
    if(DESK.rev && (_dbPending||_dbWriting)) return 'busy';       // the save on its way will meet this copy and merge
    const [rev,json]=split(t); return deskTake(rev, JSON.parse(json)) ? 'ours' : 'theirs';
  };
  return {
    async get(){ const r=await pull(60000); return {exists:r!=='empty', data:()=>state}; },   // long wait: the browser may be asking for permission
    async set(doc){
      if(!DESK.rev) await pull();
      for(let i=0;i<5;i++){
        const sent=JSON.parse(JSON.stringify(i?state:doc)); sent.__mst=true; const t=await deskCall(DESK.rev||'0', JSON.stringify(sent)), [word,rest]=split(t);
        if(word==='saved'){ DESK.rev=rest; deskKeep(sent); return; }
        const [rev,json]=split(rest); if(json) deskTake(rev, JSON.parse(json)); else DESK.rev=rev; render();
      }
      throw new Error('desktop busy');
    },
    onSnapshot(){
      let on=false;
      const tick=async()=>{ if(on||document.hidden) return; on=true;
        try{ const r=await pull(); if(r==='theirs'||r==='ours') render(); if(r==='ours'||r==='empty'||(_dbPending&&!_dbWriting)) { _dbPending=true; flushDbSave(); } else if(syncState==='offline'){ syncState='synced'; updateSyncBadge(); } }
        catch(e){ if(syncState!=='offline'){ syncState='offline'; updateSyncBadge(); } }
        on=false; };
      setInterval(tick,2000); document.addEventListener('visibilitychange',tick); window.addEventListener('focus',tick);
    }
  };
}

async function initSync(){
  try{ if(window.claude && claude.use){
    DB = await claude.use('db');
    try{ CAP.downloads = await claude.use('downloads'); }catch(e){}
  } }catch(e){ DB=null; }
  if(DB){ try{ DBDOC=DB.doc(DB_PATH); }catch(e){ DB=null; DBDOC=null; } }
  else if(deskOn()) DBDOC=deskDoc();
  if(DBDOC){
    try{
      const snap=await DBDOC.get();
      if(snap && snap.exists){
        // Preserve an unsynced local state on startup, but otherwise converge on
        // the document that the server says is current.
        const adopted=adoptRemote(snap.data(), true);
        syncState='synced';
        if(!adopted && state._savedAt){ _dbPending=true; flushDbSave(); }
      }
      else { syncState='synced'; _dbPending=true; flushDbSave(); }   // first run: seed the store from current state
    }catch(e){ syncState='offline'; }
    // live cross-device updates (and confirmation of our own writes)
    try{ DBDOC.onSnapshot(snap=>{
      if(!snap || !snap.exists) return;
      if(snap.metadata && snap.metadata.hasPendingWrites) return;    // ignore the echo of our own in-flight write
      // Do not clobber an edit that is waiting to be written. Once that edit is
      // settled, the next server snapshot is authoritative for every device.
      if(!_dbPending && !_dbWriting) adoptRemote(snap.data());
    }, ()=>{ syncState='offline'; updateSyncBadge(); }); }catch(e){}
  } else { syncState='local'; }
  dbSettled=true;
  updateSyncBadge();
  render();                                // db has now been checked — onboarding may show only if genuinely new
}

// On initial load, preserve a newer unsynced local cache. After that, accept the
// server's current document so devices cannot diverge because of clock skew.
function adoptRemote(remote, preserveNewerLocal=false){
  try{
    if(!remote || !remote.__mst) return;
    if(preserveNewerLocal && state._savedAt && (remote._savedAt||0) <= state._savedAt) return false;
    state = mergeState(remote);
    const ob=document.getElementById('obOverlay'); if(ob && state.profile.onboarded) ob.remove();
    syncState='synced';
    render();
    return true;
  }catch(e){ return false; }
}

// debounced SILENT write to db — coalesces a burst of taps into one write; never reloads
function scheduleDbSave(){
  syncState = DBDOC ? 'pending' : 'local'; updateSyncBadge();
  if(!DBDOC) return;
  _dbPending=true; clearTimeout(_dbTimer); _dbTimer=setTimeout(flushDbSave, 700);
}
async function flushDbSave(){
  if(!DBDOC || !_dbPending || _dbWriting) return;
  _dbWriting=true; _dbPending=false; syncState='saving'; updateSyncBadge();
  try{ state._ui={view:ui.view, curDay:ui.curDay}; await DBDOC.set(JSON.parse(JSON.stringify(state))); syncState='synced'; }
  catch(e){ const c=String((e&&e.code)||''); syncState=/not_granted|revoked|disabled|removed/i.test(c)?'viewonly':'offline'; if(!/viewonly/.test(syncState)) _dbPending=true; }
  _dbWriting=false; updateSyncBadge();
  if(_dbPending && DBDOC){ clearTimeout(_dbTimer); _dbTimer=setTimeout(flushDbSave, 700); }   // coalesce edits made during the write
}
function flushDbNow(){ if(_dbPending && DBDOC && !_dbWriting){ clearTimeout(_dbTimer); flushDbSave(); } }
function syncNow(){ if(!DBDOC){ toast('Saved on this device — cloud unavailable'); return; } toast('Syncing…'); _dbPending=true; flushDbSave(); }
function updateSyncBadge(){ const el=document.getElementById('syncBadge'); if(!el) return;
  const map={synced:['Synced to your account','var(--good)'],saving:['Saving…','var(--warn)'],pending:['Saving…','var(--warn)'],local:['Saved on this device','var(--muted)'],offline:['Saved here · cloud unavailable','var(--warn)'],viewonly:['View only','var(--muted)']};
  if(!DB && DBDOC){ map.synced[0]='Linked to your desktop'; map.offline[0]='Saved here, desktop not reachable'; }
  const m=map[syncState]||map.local; el.innerHTML=`<span class="dot" style="background:${m[1]};box-shadow:0 0 8px ${m[1]}"></span> ${m[0]}`;
}
function genId(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,7); }

/* ---------------- date helpers ---------------- */
const pad = n => String(n).padStart(2,'0');
const keyOf = d => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const fromKey = k => { const [y,m,dd]=k.split('-').map(Number); return new Date(y,m-1,dd); };
const todayKey = () => keyOf(new Date());
function addDays(d,n){ const x=new Date(d); x.setDate(x.getDate()+n); x.setHours(0,0,0,0); return x; }
function startOfWeek(d){ const x=new Date(d); const off=(x.getDay()+6)%7; x.setDate(x.getDate()-off); x.setHours(0,0,0,0); return x; }
const DOW=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function fmtLong(k){ const d=fromKey(k); return DOW[(d.getDay()+6)%7]+', '+MON[d.getMonth()]+' '+d.getDate(); }
function fmtShortK(k){ const d=fromKey(k); return MONS[d.getMonth()]+' '+d.getDate(); }
const isFuture = k => fromKey(k) > new Date(new Date().setHours(0,0,0,0));
const isToday = k => k===todayKey();
function fmtMin(m){ m=Math.round(m||0); if(m<60) return m+'m'; const h=Math.floor(m/60); const r=m%60; return r?`${h}h ${r}m`:`${h}h`; }
function fmtCal(n){ return Math.round(+n||0).toLocaleString()+' kcal'; }
function daysBetween(k1,k2){ return Math.round((fromKey(k2)-fromKey(k1))/86400000); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
const attr = esc;
/* Render an item's badge safely. `v` may be (a) a raw ic() SVG string (seeded data),
   (b) a real emoji/char a user typed, or (c) empty. Never HTML-escape an SVG — that
   prints literal <svg…> text. Returns raw HTML ready to drop into a template. */
function isSvgStr(v){ return typeof v==='string' && v.trim().slice(0,4)==='<svg'; }
function emojiIcon(v, fbName){ if(isSvgStr(v)) return v; if(v && String(v).trim()) return esc(v); return ic(fbName||'dot'); }
/* Value for a maxlength-2 emoji <input>: show a user-typed char, never a raw SVG. */
function emojiInputVal(v){ return isSvgStr(v)? '' : esc(v||''); }
function journeyDay(){ const s=fromKey(state.profile.startDate); const n=new Date(); n.setHours(0,0,0,0); if(n<s) return 0; return Math.floor((n-s)/86400000)+1; }
function effStart(){ const t=new Date(); t.setHours(0,0,0,0); let e=fromKey(state.profile.startDate); if(e>t) e=t; const fk=Object.keys(state.days).sort()[0]; if(fk && fromKey(fk)<e) e=fromKey(fk); return e; }

/* ---------------- day access ---------------- */
function getDay(k){ return state.days[k] || {tasks:[],big3:[],note:''}; }
function ensureDay(k){ if(!state.days[k]) state.days[k]={tasks:[],big3:[],note:''}; if(!state.days[k].big3) state.days[k].big3=[]; if(!state.days[k].tasks) state.days[k].tasks=[]; return state.days[k]; }

function dayStats(k){
  const day=getDay(k);
  const byCat={}; CAT_ORDER.forEach(c=>byCat[c]={planned:0,completed:0});
  let planned=0, completed=0;
  (day.tasks||[]).forEach(t=>{ planned++; if(byCat[t.category]) byCat[t.category].planned++; if(t.done){ completed++; if(byCat[t.category]) byCat[t.category].completed++; } });
  return {planned, completed, missed:planned-completed, pct:planned?completed/planned:0, byCat, note:day.note||'', tasks:day.tasks||[], big3:day.big3||[]};
}
const gymDay = k => { const b=dayStats(k).byCat.gym; return (b&&b.completed>0) || state.workouts.some(w=>w.date===k); };
const studyDayFlag = k => { const b=dayStats(k).byCat.academics; return (b&&b.completed>0) || studyMinutesOn(k)>0; };
const productiveDay = k => dayStats(k).completed>0 || focusMinutesOn(k)>0 || (state.workouts.some(w=>w.date===k));

/* ---------------- focus / study time ---------------- */
function focusMinutesOn(k){ return state.focusSessions.filter(s=>s.date===k).reduce((a,s)=>a+(s.focusedMin||0),0); }
function focusMinutesRange(a,b){ let m=0; for(let d=new Date(a); d<=b; d=addDays(d,1)) m+=focusMinutesOn(keyOf(d)); return m; }
function studyMinutesOn(k){
  let m = state.focusSessions.filter(s=>s.date===k && (s.type==='study'||s.type==='assignment')).reduce((a,s)=>a+(s.focusedMin||0),0);
  m += state.studyLog.filter(s=>s.date===k).reduce((a,s)=>a+(s.minutes||0),0);
  return m;
}
function studyMinutesRange(a,b){ let m=0; for(let d=new Date(a); d<=b; d=addDays(d,1)) m+=studyMinutesOn(keyOf(d)); return m; }

/* ---------------- streaks ---------------- */
function currentStreak(){
  let d=new Date(); d.setHours(0,0,0,0);
  if(!productiveDay(keyOf(d))) d=addDays(d,-1);
  let s=0; while(productiveDay(keyOf(d))){ s++; d=addDays(d,-1); } return s;
}
function longestStreakOf(pred){
  // scan from journey start (or first data) to today
  const start = fromKey(state.profile.startDate);
  const firstK = Object.keys(state.days).sort()[0];
  let from = start; if(firstK && fromKey(firstK)<from) from=fromKey(firstK);
  const today=new Date(); today.setHours(0,0,0,0);
  let best=0,cur=0;
  for(let d=new Date(from); d<=today; d=addDays(d,1)){ if(pred(keyOf(d))){ cur++; best=Math.max(best,cur);} else cur=0; }
  return best;
}
const longestStreak = () => longestStreakOf(productiveDay);

/* ---------------- habits ---------------- */
function habitDue(h,k){ // is this habit expected today?
  if(h.freq==='weekly') return true; // weekly-target habits: count any day
  return true; // daily
}
function habitVal(h,k){ const l=state.habitLog[k]; return l? (l[h.id]||0) : 0; }
function habitDone(h,k){
  const v=habitVal(h,k);
  if(h.type==='count') return v>= (h.target||1);
  return !!v;
}
function habitStreak(h){
  let d=new Date(); d.setHours(0,0,0,0);
  if(!habitDone(h,keyOf(d))) d=addDays(d,-1);
  let s=0; while(habitDone(h,keyOf(d))){ s++; d=addDays(d,-1); } return s;
}
function habitWeekCount(h, weekStart){ let c=0; for(let i=0;i<7;i++){ if(habitDone(h,keyOf(addDays(weekStart,i)))) c++; } return c; }
function habitMonthConsistency(h, y, m){
  const days=new Date(y,m+1,0).getDate(); let done=0, elapsed=0;
  for(let d=1; d<=days; d++){ const k=keyOf(new Date(y,m,d)); if(isFuture(k)) continue; elapsed++; if(habitDone(h,k)) done++; }
  return elapsed? done/elapsed : 0;
}
function activeHabits(){ return state.habits.filter(h=>!h.archived); }

/* ---------------- productivity score ---------------- */
function scoreBreakdown(k){
  const s=dayStats(k);
  const w=state.settings.weights, tg=state.settings.targets;
  const ws=startOfWeek(fromKey(k));
  const comps=[];
  // tasks: completed / max(planned, target) — never rewards undone tasks or 1-task gaming
  const tTarget=Math.max(1, tg.dailyTasks||5);
  const tasksC = s.planned? s.completed/Math.max(s.planned, tTarget) : 0;
  comps.push({key:'tasks', label:'Tasks', c:Math.min(1,tasksC), w:w.tasks, detail:`${s.completed}/${s.planned||0} done`, active:true});
  // big3
  const b3=s.big3.filter(Boolean); if(b3.length){ const dn=b3.filter(x=>x.done).length; comps.push({key:'big3',label:'Big 3',c:dn/b3.length,w:w.big3,detail:`${dn}/${b3.length}`,active:true}); }
  // habits
  const hs=activeHabits(); if(hs.length){ const dn=hs.filter(h=>habitDone(h,k)).length; comps.push({key:'habits',label:'Habits',c:dn/hs.length,w:w.habits,detail:`${dn}/${hs.length}`,active:true}); }
  // focus (universal — a deep-work timer, no lifestyle assumption)
  const fm=focusMinutesOn(k); const fTarget=state.settings.focus.focusTarget||90;
  if(fm>0 || w.focus) comps.push({key:'focus',label:'Focus',c:Math.min(1, fm/Math.max(25,fTarget)),w:w.focus,detail:fmtMin(fm),active:true});

  const totalW = comps.reduce((a,c)=>a+c.w,0)||1;
  const score = Math.round( comps.reduce((a,c)=>a+c.w*c.c,0)/totalW*100 );
  return {score, comps, totalW};
}
const dayScore = k => scoreBreakdown(k).score;

/* ---------------- XP / level ---------------- */
function computeXP(){
  let xp=0;
  for(const k in state.days){ const s=dayStats(k); xp += s.completed*10; if(s.planned>0 && s.pct===1) xp+=40; const b3=s.big3.filter(Boolean); if(b3.length===3 && b3.every(x=>x.done)) xp+=40; }
  const keys=Object.keys(state.days);
  keys.forEach(k=>{ if(gymDay(k)) xp+=15; });
  xp += state.focusSessions.reduce((a,s)=>a+Math.round((s.focusedMin||0)* (s.completed?1:0.5)),0);
  // habit completions
  for(const k in state.habitLog){ activeHabits().forEach(h=>{ if(habitDone(h,k)) xp+=5; }); }
  xp += Math.round(studyMinutesRange(fromKey(state.profile.startDate), new Date())/30)*5;
  return xp;
}
function levelInfo(){
  const xp=computeXP();
  const lvl=Math.floor(Math.sqrt(xp/60))+1;
  const cur=60*(lvl-1)*(lvl-1), next=60*lvl*lvl;
  return {xp,lvl,title:LEVEL_TITLES[Math.min(lvl-1,LEVEL_TITLES.length-1)],cur,next,pct:Math.min(1,(xp-cur)/(next-cur||1))};
}

/* ---------------- deadlines ---------------- */
function upcomingDeadlines(limit){
  const items=[];
  // task deadlines
  Object.keys(state.days).forEach(k=>{ (state.days[k].tasks||[]).forEach(t=>{ if(t.deadline && !t.done) items.push({title:t.text, deadline:t.deadline, kind:'task', cat:t.category}); }); });
  // assignments/exams
  state.assignments.forEach(a=>{ if(!a.done && a.deadline){ const subj=state.subjects.find(s=>s.id===a.subjectId); items.push({title:a.title, deadline:a.deadline, kind:a.atype, cat:'academics', subj:subj?subj.name:''}); } });
  // dedup by title+deadline
  const seen=new Set(); const out=[];
  items.sort((a,b)=>a.deadline<b.deadline?-1:1).forEach(it=>{ const id=it.title+it.deadline; if(!seen.has(id)){ seen.add(id); out.push(it);} });
  return limit? out.slice(0,limit): out;
}
function dlColor(days){ return days<0?'var(--bad)':days<=1?'var(--bad)':days<=4?'var(--warn)':'var(--good)'; }
/* calendar event / deadline types — each its own colour + icon (Google-Calendar style) */
const EVENT_TYPES = {
  exam:      {label:'Exam',       icon:'fileText',  color:'#e0512e'},
  assignment:{label:'Assignment', icon:'fileEdit',  color:'#4a90d6'},
  meeting:   {label:'Meeting',    icon:'users',     color:'#8b6ff0'},
  project:   {label:'Project',    icon:'briefcase', color:'#e0b200'},
  deadline:  {label:'Deadline',   icon:'flag',      color:'#e8734a'},
  event:     {label:'Event',      icon:'calendar',  color:'#3aab77'},
};
function evType(t){ return EVENT_TYPES[t] || EVENT_TYPES.event; }
function dlText(deadline){ const d=daysBetween(todayKey(), deadline); if(d<0) return `${-d}d overdue`; if(d===0) return 'Today'; if(d===1) return 'Tomorrow'; return `${d} days`; }

/* ---------------- range stats ---------------- */
function rangeStats(a,b){
  let planned=0,completed=0,active=0,gym=0,study=0,perfect=0,scoreSum=0,scoreDays=0,focusMin=0,studyMin=0,interruptions=0,fsessions=0;
  for(let d=new Date(a); d<=b; d=addDays(d,1)){
    const k=keyOf(d), s=dayStats(k);
    planned+=s.planned; completed+=s.completed;
    if(productiveDay(k)) active++;
    if(gymDay(k)) gym++;
    if(studyDayFlag(k)) study++;
    if(s.planned>0 && s.pct===1) perfect++;
    focusMin+=focusMinutesOn(k); studyMin+=studyMinutesOn(k);
    if(s.planned>0 || focusMinutesOn(k)>0){ scoreSum+=dayScore(k); scoreDays++; }
  }
  state.focusSessions.forEach(fs=>{ if(fs.date>=keyOf(a)&&fs.date<=keyOf(b)){ interruptions+=fs.interruptions||0; fsessions++; } });
  return {planned,completed,missed:planned-completed,pct:planned?completed/planned:0,active,gym,study,perfect,
    avgScore:scoreDays?Math.round(scoreSum/scoreDays):0, focusMin, studyMin, interruptions, fsessions};
}

/* ============================================================
   PRAYER TIMES (local astronomical calc — PrayTimes method)
   Public-domain algorithm, no network needed.
   ============================================================ */
const PRAYER_METHODS = {
  MWL:{name:'Muslim World League', fajr:18, isha:17},
  ISNA:{name:'ISNA (North America)', fajr:15, isha:15},
  Egypt:{name:'Egyptian Authority', fajr:19.5, isha:17.5},
  Makkah:{name:'Umm al-Qura, Makkah', fajr:18.5, isha:90, ishaMin:true},
  Karachi:{name:'Karachi (Univ. Islamic Sciences)', fajr:18, isha:18},
  Tehran:{name:'Tehran', fajr:17.7, isha:14},
  Dubai:{name:'Dubai', fajr:18.2, isha:18.2},
};
const PRAYERS = [['fajr','Fajr'],['dhuhr','Dhuhr'],['asr','Asr'],['maghrib','Maghrib'],['isha','Isha']];

/* ---------------- faith / reflection (religion-aware; always respectful, never scored) ----------------
   Islam keeps the dedicated astronomical prayer-times + Quran engine. Every other faith gets an
   editable "daily practices" module seeded from a respectful preset the user fully controls. */
const FAITH_CONFIG = {
  islam:        { special:true,  nav:'Prayers & Quran', title:'Faith & Routine',        icon:'crescent' },
  hinduism:     { nav:'Puja & Practice',      title:'Puja & Practice',        icon:'lotus', lede:'Your daily practice, tracked with care.',
    practices:[{name:'Morning Puja',time:'06:30'},{name:'Evening Aarti / Diya',time:'18:30'},{name:'Meditation / Dhyana',time:''},{name:'Scripture reading (Gita)',time:''}] },
  christianity: { nav:'Prayer & Scripture',   title:'Prayer & Scripture',     icon:'cross', lede:'Your daily walk, tracked with care.',
    practices:[{name:'Morning Prayer',time:'07:00'},{name:'Scripture / Devotional',time:''},{name:'Evening Prayer / Examen',time:'21:00'},{name:'Gratitude',time:''}] },
  sikhism:      { nav:'Nitnem & Simran',      title:'Nitnem & Simran',        icon:'hands', lede:'Your daily discipline, tracked with care.',
    practices:[{name:'Nitnem (morning Banis)',time:'05:30'},{name:'Simran / Naam Japna',time:''},{name:'Rehras Sahib (evening)',time:'18:30'},{name:'Kirtan / Scripture',time:''}] },
  buddhism:     { nav:'Meditation & Dharma',  title:'Meditation & Dharma',    icon:'lotus', lede:'Your daily practice, tracked with care.',
    practices:[{name:'Morning Meditation',time:'06:30'},{name:'Mindfulness through the day',time:''},{name:'Evening Meditation',time:'20:30'},{name:'Dharma reading',time:''}] },
  judaism:      { nav:'Prayer & Torah',       title:'Prayer & Torah',         icon:'starD', lede:'Your daily practice, tracked with care.',
    practices:[{name:'Shacharit (morning)',time:'07:00'},{name:'Mincha (afternoon)',time:'15:00'},{name:'Maariv (evening)',time:'20:00'},{name:'Torah study',time:''}] },
  other:        { nav:'Faith & Practice',     title:'Faith & Practice',       icon:'sun',   lede:'Your daily practice, tracked with care.',
    practices:[{name:'Morning practice',time:''},{name:'Reflection',time:''},{name:'Evening practice',time:''}] },
  secular:      { nav:'Mindfulness',          title:'Mindfulness & Reflection', icon:'leaf', lede:'A calm daily reset — tracked with care, never scored.',
    practices:[{name:'Meditation',time:''},{name:'Gratitude — 3 good things',time:''},{name:'Journaling / Reflection',time:''}] },
  none:         { hidden:true,   nav:'Reflection', title:'Reflection', icon:'leaf' },
};
const RELIGIONS = [
  ['islam','Islam — prayers & Quran'],
  ['hinduism','Hinduism — puja & practice'],
  ['christianity','Christianity — prayer & scripture'],
  ['sikhism','Sikhism — Nitnem & Simran'],
  ['buddhism','Buddhism — meditation & dharma'],
  ['judaism','Judaism — prayer & Torah'],
  ['other','Other faith — my own practices'],
  ['secular','Secular — mindfulness & gratitude'],
  ['none','Prefer not to say / hide this'],
];
function religionOptions(sel){ return RELIGIONS.map(([v,l])=>`<option value="${v}" ${v===sel?'selected':''}>${l}</option>`).join(''); }

/* ---- Role / profession presets: shape starting categories, goals & fitness on first run ---- */
const ROLE_GROUPS = [
  ['Studying', [['student','Student']]],
  ['Healthcare', [['doctor','Doctor'],['surgeon','Surgeon'],['nurse','Nurse'],['dentist','Dentist'],['pharmacist','Pharmacist'],['therapist','Therapist / Physio']]],
  ['Engineering & Tech', [['engineer','Engineer'],['developer','Software developer'],['architect','Architect'],['analyst','Data / Analyst']]],
  ['Business & Office', [['entrepreneur','Entrepreneur / Business owner'],['manager','Manager'],['accountant','Accountant'],['sales','Sales & Marketing'],['lawyer','Lawyer'],['consultant','Consultant'],['freelancer','Freelancer']]],
  ['Education', [['teacher','Teacher / Professor']]],
  ['Field & Service', [['pilot','Pilot'],['contractor','Contractor'],['chef','Chef'],['driver','Driver'],['staff','Working staff / Retail']]],
  ['Active', [['athlete','Athlete / Sportsperson'],['coach','Fitness coach']]],
  ['Home & Life', [['homemaker','Homemaker'],['retired','Retired']]],
  ['Other', [['other','Something else']]],
];
const ROLE_ARCHE = { student:'student', doctor:'healthcare',surgeon:'healthcare',nurse:'healthcare',dentist:'healthcare',pharmacist:'healthcare',therapist:'healthcare',
  engineer:'tech',developer:'tech',architect:'tech',analyst:'tech',
  entrepreneur:'business',manager:'business',accountant:'business',sales:'business',lawyer:'business',consultant:'business',freelancer:'business',
  teacher:'educator', pilot:'field',contractor:'field',chef:'field',driver:'field',staff:'field',
  athlete:'athlete',coach:'athlete', homemaker:'home',retired:'home', other:'other' };
const ROLE_ARCHETYPES = {
  student:   {fitness:true,  areas:[['academics','Academics','book'],['fitness','Workouts','dumbbell'],['learning','Learning','bookOpen'],['personal','Personal','spark']], goals:[['Do well this term','academics','tasks',100],['Build a workout habit','fitness','focus_hrs',40]]},
  healthcare:{fitness:true,  areas:[['work','Clinical work','spark'],['learning','Learning & CME','book'],['fitness','Health & Fitness','dumbbell'],['personal','Personal','leaf']], goals:[['Stay on top of shifts','work','tasks',120],['Keep myself healthy','fitness','focus_hrs',40]]},
  tech:      {fitness:true,  areas:[['work','Projects','briefcase'],['learning','Skills & Learning','book'],['fitness','Workouts','dumbbell'],['personal','Personal','spark']], goals:[['Ship key projects','work','tasks',100],['Learn a new skill','learning','focus_hrs',60]]},
  business:  {fitness:false, areas:[['business','Business','trend'],['work','Work','briefcase'],['learning','Learning','book'],['personal','Personal','spark']], goals:[['Grow the business','business','tasks',120],['Weekly deep work','work','focus_hrs',80]]},
  educator:  {fitness:false, areas:[['work','Teaching','book'],['learning','Prep & Learning','bookOpen'],['health','Health','spark'],['personal','Personal','leaf']], goals:[['Plan great lessons','work','tasks',100]]},
  field:     {fitness:false, areas:[['work','Work','briefcase'],['learning','Learning','book'],['health','Health','spark'],['personal','Personal','leaf']], goals:[['Stay consistent at work','work','tasks',100]]},
  athlete:   {fitness:true,  areas:[['training','Training','dumbbell'],['health','Nutrition & Recovery','spark'],['learning','Skill work','target'],['personal','Personal','leaf']], goals:[['Hit training targets','training','focus_hrs',80]]},
  home:      {fitness:false, areas:[['home','Home','star'],['health','Health','spark'],['personal','Personal','leaf'],['learning','Learning','book']], goals:[['A calmer daily routine','personal','focus_hrs',40]]},
  other:     {fitness:false, areas:[['work','Work','briefcase'],['personal','Personal','spark'],['health','Health','leaf'],['learning','Learning','book']], goals:[['Build a daily routine','personal','focus_hrs',60]]},
};
function roleOptions(sel){ return ROLE_GROUPS.map(([g,items])=>`<optgroup label="${g}">${items.map(([v,l])=>`<option value="${v}" ${v===sel?'selected':''}>${l}</option>`).join('')}</optgroup>`).join(''); }
function roleLabel(role){ for(const [,items] of ROLE_GROUPS){ const f=items.find(i=>i[0]===role); if(f) return f[1]; } return ''; }
function applyRolePreset(role){
  const arche = ROLE_ARCHETYPES[ROLE_ARCHE[role]||'other'] || ROLE_ARCHETYPES.other;
  const areas = arche.areas.map((a,i)=>({id:a[0], name:a[1], icon:AREA_ICON[a[0]]||a[2], color:AREA_COLORS[i%AREA_COLORS.length], kind:'custom', enabled:true}));
  areas.push({id:'finance', name:'Finances', icon:'coin', color:'#e8734a', kind:'finance', enabled:true});   // finance always
  state.settings.areas = areas;
  state.settings.fitness = state.settings.fitness||{}; state.settings.fitness.enabled = !!arche.fitness;
  state.bigGoals = arche.goals.map(g=>({id:genId(), title:g[0], emoji:ic('flag'), area:g[1], metric:g[2]||null, target:g[3]||null, deadline:'', milestones:[], createdAt:Date.now()}));
  syncAreas();
}
function religion(){ return (state.profile && state.profile.religion) || 'islam'; }
function faithCfg(){ return FAITH_CONFIG[religion()] || FAITH_CONFIG.islam; }
function isIslam(){ return religion()==='islam'; }
function faithHidden(){ return religion()==='none'; }
/* seed the editable practice list for a non-Islam faith (only if empty, so user edits are never lost) */
function seedFaithPractices(rel, force){
  const cfg=FAITH_CONFIG[rel]||{}; if(!cfg.practices) return;
  if(force) state.faithPractices=[];
  if(arr(state.faithPractices).length) return;
  state.faithPractices=cfg.practices.map(p=>({id:genId(), name:p.name, time:p.time||'', note:'', createdAt:Date.now()}));
}
function activePractices(){ return arr(state.faithPractices); }
function practicesDoneOn(k){ const pr=(getDay(k).practices)||{}; return activePractices().filter(p=>pr[p.id]).length; }
function practiceStats(a,b){ let done=0,possible=0; const list=activePractices(); const n=list.length;
  for(let d=new Date(a); d<=b; d=addDays(d,1)){ const k=keyOf(d); if(isFuture(k)) continue; possible+=n; const pr=(getDay(k).practices)||{}; done+=list.filter(p=>pr[p.id]).length; }
  return {done, possible, pct: possible?done/possible:0};
}
function practiceStreak(){ // consecutive days with at least one practice done, ending today/yesterday
  let d=new Date(); d.setHours(0,0,0,0); if(practicesDoneOn(keyOf(d))===0) d=addDays(d,-1);
  let s=0; while(practicesDoneOn(keyOf(d))>0){ s++; d=addDays(d,-1); } return s;
}
const _dtr=d=>d*Math.PI/180, _rtd=r=>r*180/Math.PI;
const _sin=d=>Math.sin(_dtr(d)), _cos=d=>Math.cos(_dtr(d)), _tan=d=>Math.tan(_dtr(d));
const _asin=x=>_rtd(Math.asin(x)), _acos=x=>_rtd(Math.acos(x)), _atan2=(y,x)=>_rtd(Math.atan2(y,x)), _acot=x=>_rtd(Math.atan2(1,x));
const _fixh=a=>{a=a-24*Math.floor(a/24);return a<0?a+24:a;};
const _fixa=a=>{a=a-360*Math.floor(a/360);return a<0?a+360:a;};
function _julian(y,m,d){ if(m<=2){y-=1;m+=12;} const A=Math.floor(y/100), B=2-A+Math.floor(A/4); return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5; }
function _sunPos(jd){ const D=jd-2451545.0; const g=_fixa(357.529+0.98560028*D), q=_fixa(280.459+0.98564736*D); const L=_fixa(q+1.915*_sin(g)+0.020*_sin(2*g)); const e=23.439-0.00000036*D; const RA=_atan2(_cos(e)*_sin(L),_cos(L))/15; const eqt=q/15-_fixh(RA); const decl=_asin(_sin(e)*_sin(L)); return [decl,eqt]; }
function _midDay(jd,t){ return _fixh(12-_sunPos(jd+t)[1]); }
function _angleTime(jd,t,angle,lat,ccw){ const decl=_sunPos(jd+t)[0]; const noon=_midDay(jd,t); let x=(-_sin(angle)-_sin(decl)*_sin(lat))/(_cos(decl)*_cos(lat)); if(x>1)x=1; if(x<-1)x=-1; const t2=_acos(x)/15; return noon+(ccw?-t2:t2); }
function _asrTime(jd,t,factor,lat){ const decl=_sunPos(jd+t)[0]; const angle=-_acot(factor+_tan(Math.abs(lat-decl))); return _angleTime(jd,t,angle,lat,false); }
function prayerTimesFor(dateObj){
  const loc=state.settings.location; const lat=+loc.lat, lng=+loc.lng;
  const tz = loc.autoTz===false ? (+loc.tz||0) : (-dateObj.getTimezoneOffset()/60);
  const m=PRAYER_METHODS[loc.method]||PRAYER_METHODS.Karachi;
  const asrFactor = loc.asr==='hanafi'?2:1;
  const jd=_julian(dateObj.getFullYear(),dateObj.getMonth()+1,dateObj.getDate()) - lng/(15*24);
  let t={fajr:5/24,sunrise:6/24,dhuhr:12/24,asr:13/24,sunset:18/24,isha:18/24};
  let last;
  for(let i=0;i<3;i++){
    last={ fajr:_angleTime(jd,t.fajr,m.fajr,lat,true), sunrise:_angleTime(jd,t.sunrise,0.833,lat,true), dhuhr:_midDay(jd,t.dhuhr),
      asr:_asrTime(jd,t.asr,asrFactor,lat), sunset:_angleTime(jd,t.sunset,0.833,lat,false), isha: m.ishaMin?18:_angleTime(jd,t.isha,m.isha,lat,false) };
    t={fajr:last.fajr/24,sunrise:last.sunrise/24,dhuhr:last.dhuhr/24,asr:last.asr/24,sunset:last.sunset/24,isha:last.isha/24};
  }
  const adj=h=>h+tz-lng/15;
  const r={ fajr:_fixh(adj(last.fajr)), sunrise:_fixh(adj(last.sunrise)), dhuhr:_fixh(adj(last.dhuhr)+1/60), asr:_fixh(adj(last.asr)), maghrib:_fixh(adj(last.sunset)+1/60) };
  r.isha = m.ishaMin ? _fixh(r.maghrib + m.isha/60) : _fixh(adj(last.isha));
  return r;
}
function fmtTime(h){ let hh=Math.floor(_fixh(h)); let mm=Math.round((_fixh(h)-hh)*60); if(mm===60){mm=0;hh=(hh+1)%24;} const ap=hh<12?'AM':'PM'; let h12=hh%12; if(h12===0)h12=12; return `${h12}:${pad(mm)} ${ap}`; }
function nextPrayer(){
  const now=new Date(); const nowH=now.getHours()+now.getMinutes()/60;
  const t=prayerTimesFor(now);
  for(const [id,label] of PRAYERS){ if(t[id]>nowH) return {id,label,time:t[id],today:true}; }
  const tmr=prayerTimesFor(addDays(now,1)); return {id:'fajr',label:'Fajr',time:tmr.fajr,today:false};
}

/* ---------------- faith stats (respectful — no XP/points) ---------------- */
function prayersDoneOn(k){ const p=(getDay(k).prayers)||{}; return PRAYERS.filter(([id])=>p[id]).length; }
function faithStats(a,b){
  let done=0, possible=0, quran=0, quranPossible=0, kahfDone=0, kahfPossible=0;
  const today=new Date(); today.setHours(0,0,0,0);
  for(let d=new Date(a); d<=b; d=addDays(d,1)){ if(d>today) continue; const k=keyOf(d);
    done+=prayersDoneOn(k); possible+=5; quranPossible++;
    if(getDay(k).dailyQuran&&getDay(k).dailyQuran.done) quran++;
    if(d.getDay()===5){ kahfPossible++; if(getDay(k).alKahf) kahfDone++; }
  }
  return {done, possible, pct: possible?done/possible:0, quran, quranPossible, kahfDone, kahfPossible};
}
function kahfStreak(){ // consecutive Fridays completed (ending most recent past Friday)
  let d=new Date(); d.setHours(0,0,0,0); const off=(d.getDay()-5+7)%7; d=addDays(d,-off); // most recent Friday (today if Fri)
  let s=0; while(getDay(keyOf(d)).alKahf){ s++; d=addDays(d,-7); } return s;
}

/* ---------------- time tracking + expenses ---------------- */
const TIME_CATS=[['academics',ic('book'),'Academics','var(--c-study)'],['fitness',ic('dumbbell'),'Fitness','var(--c-gym)'],['personal',ic('spark'),'Personal dev','var(--c-personal)'],['work',ic('briefcase'),'Work','var(--c-work)'],['entertainment',ic('star'),'Entertainment','var(--warn)'],['social',ic('mic'),'Social media','var(--bad)'],['other',ic('clock'),'Other','var(--muted)']];
function timeByCatOn(k){ const o={}; TIME_CATS.forEach(([c])=>o[c]=0); state.timeLog.filter(t=>t.date===k).forEach(t=>{ o[t.category]=(o[t.category]||0)+(t.minutes||0); }); return o; }
function timeByCatRange(a,b){ const o={}; TIME_CATS.forEach(([c])=>o[c]=0); state.timeLog.forEach(t=>{ if(t.date>=keyOf(a)&&t.date<=keyOf(b)) o[t.category]=(o[t.category]||0)+(t.minutes||0); }); return o; }
const EXP_CATS=[['food',ic('coin'),'Food'],['transport',ic('pin'),'Transport'],['bills',ic('fileText'),'Bills'],['shopping',ic('list'),'Shopping'],['health',ic('spark'),'Health'],['education',ic('book'),'Education'],['entertainment',ic('star'),'Entertainment'],['other',ic('gauge'),'Other']];
function expenseByCatRange(a,b){ const o={}; EXP_CATS.forEach(([c])=>o[c]=0); let total=0; state.expenses.forEach(e=>{ if(e.date>=keyOf(a)&&e.date<=keyOf(b)){ o[e.category]=(o[e.category]||0)+(+e.amount||0); total+=(+e.amount||0); } }); return {o,total}; }

/* ---------------- UI state + router ---------------- */
const ui = {
  view:'home',
  curDay: todayKey(),
  addCat:'general',
  calRef:(()=>{ const d=new Date(); return {y:d.getFullYear(), m:d.getMonth()}; })(),
  calMode:'month',
  weekStart: keyOf(startOfWeek(new Date())),
  reviewMode:'week',
  monthRef:(()=>{ const d=new Date(); return {y:d.getFullYear(), m:d.getMonth()}; })(),
  fsel:{ min: 45, ambient:'none', type:'study' },
};
const el = id => document.getElementById(id);
const app = el('app-content');

function setActiveNav(){ document.querySelectorAll('#nav button, #mnav button').forEach(b=>b.classList.toggle('active', b.dataset.view===ui.view)); }
function applyTheme(){ const th=(state.settings.theme==='dark')?'dark':'light'; document.documentElement.setAttribute('data-theme', th);
  const icon = th==='dark' ? ic('sun') : ic('moon'); const a=el('themeToggle'), b=el('themeToggleFloat'); if(a) a.innerHTML=icon; if(b) b.innerHTML=icon; }
// how much of what you set out to do today is actually done (tasks + Big 3 + habits) — 0..1
function dayCompletionPct(k){
  const s=dayStats(k); const parts=[];
  if(s.planned>0) parts.push(s.completed/s.planned);
  const b3=(s.big3||[]).filter(Boolean); if(b3.length) parts.push(b3.filter(x=>x.done).length/b3.length);
  const hs=activeHabits(); if(hs.length) parts.push(hs.filter(h=>habitDone(h,k)).length/hs.length);
  if(!parts.length) return 0;
  return parts.reduce((a,b)=>a+b,0)/parts.length;
}
// REWARD: completing your day warms the whole UI toward gold. Finish everything → radiant (tier 3).
function applyGlow(){ try{ const p=dayCompletionPct(todayKey()); const g = p>=0.999?3 : p>=0.66?2 : p>=0.34?1 : 0; document.documentElement.setAttribute('data-glow', g); }catch(e){} }
const _FAITH_SHORT={islam:'Faith',hinduism:'Puja',christianity:'Prayer',sikhism:'Nitnem',buddhism:'Meditate',judaism:'Prayer',other:'Faith',secular:'Reflect',none:'Reflect'};
function areaView(a){ return a.kind==='finance' ? 'finance' : ('area:'+a.id); }
function applyAreaNav(){ try{
  const list=enabledAreas().filter(a=>a.kind==='finance');  // only Finances gets its own nav item; categories live inside Tasks/Habits/Goals
  const side=document.getElementById('lifeAreasNav');
  if(side) side.innerHTML=list.map(a=>`<button data-action="nav" data-view="${attr(areaView(a))}"><span class="ico">${ic(a.icon||'star')}</span> ${esc(a.name)}</button>`).join('');
  const m=document.getElementById('lifeAreasMnav');
  if(m) m.innerHTML=list.map(a=>`<button data-action="nav" data-view="${attr(areaView(a))}"><span class="ico">${ic(a.icon||'star')}</span>${esc(a.name.length>7?a.name.slice(0,6)+'…':a.name)}</button>`).join('');
}catch(e){} }
function applyFitnessNav(){ try{ const on=!!(state.settings.fitness&&state.settings.fitness.enabled); const a=el('fitnessNav'), b=el('fitnessNavM'); if(a) a.style.display=on?'':'none'; if(b) b.style.display=on?'':'none'; }catch(e){} }
function applyFaithNav(){ try{
  const cfg=faithCfg(), hidden=faithHidden(), short=_FAITH_SHORT[religion()]||'Faith';
  document.querySelectorAll('#nav [data-view="faith"]').forEach(b=>{ b.style.display=hidden?'none':''; b.innerHTML=`<span class="ico">${ic(cfg.icon)}</span> ${esc(cfg.nav)}`; const prev=b.previousElementSibling; if(prev&&prev.classList.contains('navlabel')) prev.style.display=hidden?'none':''; });
  document.querySelectorAll('#mnav [data-view="faith"]').forEach(b=>{ b.style.display=hidden?'none':''; b.innerHTML=`<span class="ico">${ic(cfg.icon)}</span>${esc(short)}`; });
}catch(e){} }

const VIEWS = {}; // filled below

function render(){
  syncAreas();
  applyTheme();
  applyGlow();
  applyFaithNav();
  applyFitnessNav();
  applyAreaNav();
  setActiveNav();
  el('brandName').textContent = state.profile.name ? state.profile.name.split(' ')[0]+"'s Momentum" : 'Momentum';
  const li=levelInfo();
  el('levelWidget').innerHTML = `<div class="level">
     <div class="lv-top"><span class="lv-badge">LV ${li.lvl}</span><span class="lv-title">${li.title}</span></div>
     <div class="lv-bar"><i style="width:${(li.pct*100).toFixed(0)}%"></i></div>
     <div class="lv-xp">${li.xp-li.cur} / ${li.next-li.cur} XP</div></div>`;
  updateSyncBadge();
  if(ui.view==='dashboard') ui.view='home';   // Dashboard merged into Home
  let fn = VIEWS[ui.view];
  if(!fn && typeof ui.view==='string' && ui.view.indexOf('area:')===0){ const aid=ui.view.slice(5); fn=()=>genericAreaView(aid); }
  if(!fn) fn = VIEWS.dashboard;
  app.innerHTML = `<div class="view">${fn()}</div>`;
  if(afterRender[ui.view]) afterRender[ui.view]();
  // only show onboarding once durable (db) state has been checked — prevents the Welcome
  // screen flashing before a saved profile loads back in
  if(!state.profile.onboarded && dbSettled) openOnboarding();
  try{ sessionStorage.setItem('mui', JSON.stringify({view:ui.view, curDay:ui.curDay})); }catch(e){}
}
const afterRender = {};
function go(v){ ui.view=v; render(); window.scrollTo(0,0); }

/* ============================================================
   CHARTS (hand-built SVG)
   ============================================================ */
function lastNKeys(n, end){ const base=end?fromKey(end):new Date(); const arr=[]; for(let i=n-1;i>=0;i--) arr.push(keyOf(addDays(base,-i))); return arr; }
const heatColor = pct => pct<=0?'var(--surface-2)':pct<0.25?'rgba(34,176,127,.22)':pct<0.5?'rgba(34,176,127,.42)':pct<0.75?'rgba(34,176,127,.64)':pct<1?'rgba(34,176,127,.84)':'linear-gradient(135deg,#22b07f,#2fce88)';

let _uid=0; const uid=()=>'x'+(++_uid);
function smoothPath(pts){ // Catmull-Rom → cubic bezier for a natural curve
  if(!pts.length) return ''; if(pts.length<3) return 'M '+pts.map(p=>`${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ');
  let d=`M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for(let i=0;i<pts.length-1;i++){ const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    const c1x=p1.x+(p2.x-p0.x)/6,c1y=p1.y+(p2.y-p0.y)/6,c2x=p2.x-(p3.x-p1.x)/6,c2y=p2.y-(p3.y-p1.y)/6;
    d+=` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`; }
  return d;
}
function barGradDefs(colors){ return colors.map((c,i)=>`<linearGradient id="bg${i}_${_uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".26"/></linearGradient>`).join(''); }

function plannedVsCompletedChart(n){
  const gid=uid();
  const data=lastNKeys(n).map(k=>({k,...dayStats(k)}));
  const maxP=Math.max(4,...data.map(d=>d.planned));
  const W=680,H=220,padL=26,padB=26,padT=14,padR=8, plotW=W-padL-padR, plotH=H-padT-padB;
  const slot=plotW/data.length, bw=Math.min(15,slot*0.44), rx=bw/2, y=v=>padT+plotH-(v/maxP)*plotH;
  let g='',bars='',labels='';
  for(let i=0;i<=maxP;i+=Math.ceil(maxP/4)){ const gy=y(i); g+=`<line x1="${padL}" y1="${gy}" x2="${W-padR}" y2="${gy}" stroke="var(--grid)" stroke-width="1" stroke-dasharray="2 6"/><text class="axislab" x="${padL-8}" y="${gy+3}" text-anchor="end">${i}</text>`; }
  data.forEach((d,i)=>{ const cx=padL+slot*i+slot/2, x=cx-bw/2, base=padT+plotH;
    bars+=`<rect x="${x}" y="${padT}" width="${bw}" height="${plotH}" rx="${rx}" fill="var(--surface-3)" opacity=".6"/>`;
    if(d.planned>0){ bars+=`<rect x="${x}" y="${y(d.planned)}" width="${bw}" height="${Math.max(bw,base-y(d.planned))}" rx="${rx}" fill="var(--surface-4)"/>`;
      if(d.completed>0) bars+=`<rect x="${x}" y="${base-Math.max(bw,base-y(d.completed))}" width="${bw}" height="${Math.max(bw,base-y(d.completed))}" rx="${rx}" fill="url(#${isToday(d.k)?'pc2':'pc1'}_${gid})"/>`; }
    const dd=fromKey(d.k); if(i%Math.ceil(n/9)===0||i===data.length-1) labels+=`<text class="axislab" x="${cx}" y="${H-8}" text-anchor="middle">${dd.getDate()}/${dd.getMonth()+1}</text>`;
    bars+=`<rect class="hover-col" x="${padL+slot*i}" y="${padT}" width="${slot}" height="${plotH}" rx="5" data-tip="${esc(`<div class='th'>${fmtLong(d.k)}</div><div class='tr'><span>Planned</span><b>${d.planned}</b></div><div class='tr'><span>Completed</span><b>${d.completed}</b></div><div class='tr'><span>Rate</span><b>${Math.round(d.pct*100)}%</b></div>`)}"/>`; });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="pc1_${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".3"/></linearGradient><linearGradient id="pc2_${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent-2)"/><stop offset="1" stop-color="var(--accent-2)" stop-opacity=".3"/></linearGradient></defs>${g}${bars}${labels}</svg>`;
}
function lineChart(n, valueFn, fmt, opts){ // valueFn(k)->0..1 ; fmt for tooltip
  opts=opts||{}; const gid=uid();
  const data=lastNKeys(n).map(k=>({k,v:valueFn(k)}));
  const W=680,H=200,padL=30,padB=24,padT=14,padR=12, plotW=W-padL-padR, plotH=H-padT-padB;
  const x=i=>padL+plotW*(data.length===1?0:i/(data.length-1)), y=v=>padT+plotH-(v*plotH);
  let g=''; [0,.5,1].forEach(gg=>{ const gy=y(gg); g+=`<line x1="${padL}" y1="${gy}" x2="${W-padR}" y2="${gy}" stroke="var(--grid)" stroke-width="1" stroke-dasharray="2 5"/><text class="axislab" x="${padL-8}" y="${gy+3}" text-anchor="end">${opts.pct?(gg*100|0)+'%':''}</text>`; });
  const pts=data.map((d,i)=>({x:x(i),y:y(Math.min(1,d.v)),d,i}));
  const line=smoothPath(pts);
  const area=line+` L ${pts[pts.length-1].x.toFixed(1)} ${padT+plotH} L ${pts[0].x.toFixed(1)} ${padT+plotH} Z`;
  const last=pts[pts.length-1];
  let labels='',hover=''; const slot=plotW/data.length;
  pts.forEach((p,i)=>{ if(i%Math.ceil(n/8)===0||i===pts.length-1){ const dd=fromKey(p.d.k); labels+=`<text class="axislab" x="${p.x}" y="${H-8}" text-anchor="middle">${dd.getDate()}/${dd.getMonth()+1}</text>`; }
    hover+=`<rect class="hover-col" x="${p.x-slot/2}" y="${padT}" width="${slot}" height="${plotH}" data-tip="${esc(`<div class='th'>${fmtLong(p.d.k)}</div><div class='tr'><span>${opts.name||'Value'}</span><b>${fmt(p.d.v)}</b></div>`)}"/>`; });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="ag_${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".32"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient><filter id="gl_${gid}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${g}<path d="${area}" fill="url(#ag_${gid})"/><path d="${line}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="4" fill="var(--accent)" stroke="var(--surface)" stroke-width="2.5" filter="url(#gl_${gid})"/>${hover}${labels}</svg>`;
}
function barsChart(items, opts){ // items:[{label,val,max,tip,strong,sub,color}]
  opts=opts||{}; const gid=uid(); const W=680,H=200,padL=32,padB=opts.sub?32:24,padT=20,padR=8, plotW=W-padL-padR, plotH=H-padT-padB;
  const max=Math.max(1,...items.map(i=>i.max||i.val)); const slot=plotW/Math.max(1,items.length), bw=Math.min(15,slot*0.42), y=v=>padT+plotH-(v/max)*plotH;
  const cols=[...new Set(items.map(it=>it.strong?'var(--accent-2)':(it.color||'var(--accent)')))];
  const defs=cols.map((c,i)=>`<linearGradient id="b${i}_${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".45"/></linearGradient>`).join('');
  let g=''; for(let s=0;s<=2;s++){ const gv=max*s/2, gy=y(gv); g+=`<line x1="${padL}" y1="${gy}" x2="${W-padR}" y2="${gy}" stroke="var(--grid)" stroke-width="1" stroke-dasharray="2 6"/><text class="axislab" x="${padL-8}" y="${gy+3}" text-anchor="end">${opts.fmt?opts.fmt(gv):Math.round(gv)}</text>`; }
  let bars='',labels='';
  items.forEach((it,i)=>{ const cx=padL+slot*i+slot/2, x=cx-bw/2, base=padT+plotH, yv=y(it.val); const col=it.strong?'var(--accent-2)':(it.color||'var(--accent)'); const ci=cols.indexOf(col);
    bars+=`<rect x="${x}" y="${padT}" width="${bw}" height="${plotH}" rx="${bw/2}" fill="var(--surface-3)"/>`;
    if(it.val>0){ const h=Math.max(bw, base-yv); bars+=`<rect x="${x}" y="${base-h}" width="${bw}" height="${h}" rx="${bw/2}" fill="url(#b${ci}_${gid})"/>`; }
    if(it.val>0&&opts.showVal!==false) bars+=`<text class="axislab" x="${cx}" y="${Math.min(yv,base-bw)-8}" text-anchor="middle" style="fill:var(--text-2);font-weight:700">${opts.valFmt?opts.valFmt(it.val):it.val}</text>`;
    labels+=`<text class="axislab" x="${cx}" y="${H-(opts.sub?16:8)}" text-anchor="middle">${it.label}</text>`;
    if(it.sub) labels+=`<text class="axislab" x="${cx}" y="${H-4}" text-anchor="middle" style="font-size:9px">${it.sub}</text>`;
    if(it.tip) bars+=`<rect class="hover-col" x="${padL+slot*i}" y="${padT}" width="${slot}" height="${plotH}" rx="5" data-tip="${esc(it.tip)}"/>`; });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>${g}${bars}${labels}</svg>`;
}
function ringSVG(pct, size, label, sub){
  size=size||168; const gid=uid(); const R=(size/2)-13, C=2*Math.PI*R, off=C*(1-Math.min(1,pct));
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><defs><linearGradient id="rg_${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent-strong)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient><filter id="rgl_${gid}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <circle class="rc-track" cx="${size/2}" cy="${size/2}" r="${R}" fill="none" stroke-width="12"/>
    <circle class="rc-fill" cx="${size/2}" cy="${size/2}" r="${R}" fill="none" stroke-width="12" stroke="url(#rg_${gid})" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" filter="url(#rgl_${gid})"/></svg>
    <div class="center"><div class="pct" style="font-size:${size*0.23}px">${label}</div><div class="lab">${sub||''}</div></div></div>`;
}
// semicircle gauge (like the reference "performance" meters)
function gaugeSVG(pct, big, sub){
  pct=Math.min(1,Math.max(0,pct||0)); const gid=uid();
  const W=220,H=136,sw=16,cx=W/2,cy=120,R=cx-sw/2-6;
  const pt=deg=>{ const a=deg*Math.PI/180; return [(cx+R*Math.cos(a)).toFixed(1),(cy-R*Math.sin(a)).toFixed(1)]; };
  const [lx,ly]=pt(180),[rx,ry]=pt(0),[ex,ey]=pt(180-180*pct);
  return `<div style="position:relative;width:${W}px;max-width:100%;margin:0 auto">
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;overflow:visible"><defs><linearGradient id="ga_${gid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--accent-strong)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient></defs>
    <path d="M ${lx} ${ly} A ${R} ${R} 0 0 1 ${rx} ${ry}" fill="none" stroke="var(--surface-3)" stroke-width="${sw}" stroke-linecap="round"/>
    ${pct>0.003?`<path d="M ${lx} ${ly} A ${R} ${R} 0 0 1 ${ex} ${ey}" fill="none" stroke="url(#ga_${gid})" stroke-width="${sw}" stroke-linecap="round"/>`:''}</svg>
    <div style="position:absolute;left:0;right:0;bottom:8px;text-align:center"><div class="mono" style="font-size:30px;font-weight:800;letter-spacing:-.02em">${big}</div><div style="font-size:11.5px;color:var(--muted)">${sub||''}</div></div></div>`;
}
// radial tick meter (like the "86% of goals" reference)
function tickRing(pct, big, sub){
  pct=Math.min(1,Math.max(0,pct||0)); const W=210,cx=W/2,cy=W/2,R=90,n=64,start=130,span=280;
  let ticks=''; for(let i=0;i<n;i++){ const frac=i/(n-1); const deg=start+span*frac; const a=deg*Math.PI/180;
    const x1=cx+R*Math.cos(a),y1=cy+R*Math.sin(a),x2=cx+(R-14)*Math.cos(a),y2=cy+(R-14)*Math.sin(a); const on=frac<=pct;
    ticks+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${on?'var(--accent)':'var(--surface-4)'}" stroke-width="2.6" stroke-linecap="round"/>`; }
  return `<div style="position:relative;width:${W}px;max-width:100%;margin:0 auto"><svg viewBox="0 0 ${W} ${W}" style="width:100%">${ticks}</svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 22%"><div class="mono" style="font-size:34px;font-weight:800;letter-spacing:-.02em">${big}</div><div style="font-size:11px;color:var(--muted);margin-top:2px;line-height:1.35">${sub||''}</div></div></div>`;
}

/* ============================================================
   VIEW: DASHBOARD
   ============================================================ */
function taskMinutes(t){ if(t.startMin!=null && t.endMin!=null && t.endMin>t.startMin) return t.endMin-t.startMin; return t.estMin||0; }
/* ============================================================
   VIEW: HOME — clean, today-only, "what do I need to do today?"
   ============================================================ */
VIEWS.home = function(){
  const tk=todayKey(); ui.curDay=tk;                 // Home always acts on today
  const tasks=(getDay(tk).tasks||[]);
  const done=tasks.filter(t=>t.done), remaining=tasks.filter(t=>!t.done);
  const pct=tasks.length? done.length/tasks.length : 0;
  const timed=remaining.filter(t=>t.startMin!=null).sort((a,b)=>a.startMin-b.startMin);
  const next=timed[0]||remaining[0]||null;
  const streak=currentStreak();
  const hour=new Date().getHours(); const greet=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';
  const nm=state.profile.name?', '+esc(state.profile.name.split(' ')[0]):'';
  const status = !tasks.length ? 'Plan your day' : (remaining.length ? `On track · ${remaining.length} left` : 'All done — nice work');
  const nextCard = next ? `<div class="up-next">
      <div class="un-time">${next.startMin!=null?fmtClock(next.startMin):'Anytime'}</div>
      <div class="un-body"><div class="un-title">${esc(next.text)}</div><div class="un-sub"><span class="catdot" style="background:${CAT(next.category).color}"></span> ${esc(CAT(next.category).short)}${taskMinutes(next)?' · '+fmtMin(taskMinutes(next)):''}</div></div>
      <button class="check" data-action="toggle" data-id="${attr(next.id)}"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></button>
    </div>` : `<div class="empty" style="padding:14px"><div>Nothing coming up. Enjoy the breather.</div></div>`;
  const list = tasks.length ? tasks.slice(0,6).map(taskRow).join('')+(tasks.length>6?`<button class="btn small" data-action="nav" data-view="tasks" style="margin-top:8px">View all ${tasks.length} tasks</button>`:'') : `<div class="empty" style="padding:18px"><div>Nothing planned yet — tap ＋ to add your first task.</div></div>`;
  return `
  <div class="page-head"><div><h2>${greet}${nm}</h2><div class="lede">${fmtLong(tk)}</div></div>
    <div style="display:flex;gap:8px;align-items:center">
      <button class="iconbtn" data-action="nav" data-view="review" title="Review & daily score" aria-label="Review">${ic('bars')}</button>
      <span class="chip accent" title="Current streak">${ic('flame')} ${streak}</span>
    </div></div>

  <div class="home-hero card">
    <div class="hh-ring">${ringSVG(pct, 150, done.length+'/'+(tasks.length||0), 'done today')}</div>
    <div class="hh-side">
      <div class="lab">Today</div>
      <div class="hh-status">${status}</div>
      <button class="btn primary block" data-action="quickfocus" style="margin-top:12px">${ic('play')} Start a focus session</button>
    </div>
  </div>

  <div class="card" style="margin-top:14px"><div class="card-head"><h3>Today's tasks</h3><button class="btn small" data-action="nav" data-view="tasks">All</button></div>${list}</div>

  <div style="margin-top:14px">${miniCalendar()}</div>

  <button class="fab" data-action="newtask" aria-label="Add task" title="Add task">${ic('plus')}</button>
  `;
};

VIEWS.dashboard = function(){
  const tk=todayKey(), s=dayStats(tk), sb=scoreBreakdown(tk);
  const streak=currentStreak();
  const ws=startOfWeek(new Date());
  const wk=rangeStats(ws, new Date());
  const hs=activeHabits();
  const habitsDone=hs.filter(h=>habitDone(h,tk)).length;
  const quote=QUOTES[journeyDay()%QUOTES.length]||QUOTES[0];
  const hour=new Date().getHours();
  const greet=hour<12?'Good morning':hour<18?'Good afternoon':'Good evening';
  const dls=upcomingDeadlines(4);
  const big3=(getDay(tk).big3||[]).filter(Boolean);

  // "don't break twice" nudge
  let nudge='';
  const yk=keyOf(addDays(new Date(),-1));
  if(!productiveDay(yk) && productiveDay(keyOf(addDays(new Date(),-2)))) nudge=`<div class="banner warn"><span class="bi">${ic('dumbbell')}</span><div>You missed yesterday. <b>Don't miss twice.</b> One task right now keeps you in the game.</div></div>`;
  else if(streak>=3) nudge=`<div class="banner good"><span class="bi"></span><div><b>${streak}-day streak.</b> Keep it alive — momentum is on your side.</div></div>`;

  return `
  <div class="page-head">
    <div><h2>Overview</h2>
    <div class="lede">${fmtLong(tk)} · “${quote}”</div></div>
    <div style="display:flex;gap:8px;align-items:center"><button class="btn small" data-action="planday" data-date="${tk}">${ic('mic')} Plan my day</button><span class="chip accent">Day ${Math.max(journeyDay(),0)}</span></div>
  </div>
  ${nudge}

  ${faithBlock(tk)}

  <div class="grid g4" style="margin-top:16px">
    <div class="stat hero" data-action="scoreinfo" style="cursor:pointer"><div class="k">${ic('bolt')} Daily score <span style="margin-left:auto;opacity:.6">ⓘ</span></div><div class="v">${sb.score}<small>/100</small></div><div class="foot">Tap for breakdown</div></div>
    <div class="stat"><div class="k"><span class="flame">${ic('flame')}</span> Streak</div><div class="v">${streak}<small> d</small></div><div class="foot">Longest ${longestStreak()} d</div></div>
    <div class="stat"><div class="k">${ic('check')} Tasks today</div><div class="v">${s.completed}<small>/${s.planned}</small></div><div class="foot">${Math.round(s.pct*100)}% complete</div></div>
    <div class="stat"><div class="k">${ic('target')} Focus today</div><div class="v">${fmtMin(focusMinutesOn(tk))}</div><div class="foot">${state.focusSessions.filter(f=>f.date===tk).length} session(s)</div></div>
  </div>

  <div class="grid g2" style="margin-top:16px">
    <div class="card">
      <div class="card-head"><h3>Today's Big 3</h3><button class="btn small" data-action="editbig3">${big3.length?'Edit':'Set priorities'}</button></div>
      ${big3.length? `<div class="big3">${big3.map((b,i)=>`<div class="big3-item ${b.done?'done':''}"><span class="num">${i+1}</span><span class="b3tx">${esc(b.text)}</span><button class="check ${b.done?'':''}" data-action="big3toggle" data-i="${i}"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></button></div>`).join('')}</div>`
        : `<div class="big3-empty" data-action="editbig3">${ic('plus')}Choose your 3 most important tasks for today</div>`}
    </div>
    <div class="card">
      <div class="card-head"><h3>Upcoming deadlines</h3><button class="btn small" data-action="nav" data-view="calendar">Calendar</button></div>
      ${dls.length? dls.map(d=>{ const days=daysBetween(todayKey(),d.deadline); return `<div class="dl"><span class="lp" style="background:${dlColor(days)}"></span><span class="dtx">${esc(d.title)} ${d.subj?`<span class="tag">${esc(d.subj)}</span>`:''}</span><span class="dwhen" style="color:${dlColor(days)}">${dlText(d.deadline)}</span></div>`; }).join('')
        : `<div class="empty" style="padding:18px"><div>No deadlines set. Add a deadline when you create a task.</div></div>`}
    </div>
  </div>

  <div class="grid g2" style="margin-top:16px">
    <div class="card">
      <div class="card-head"><h3>Habits today</h3><button class="btn small" data-action="nav" data-view="habits">Manage</button></div>
      ${hs.length? `<div class="meter" style="margin-top:0"><div class="mrow"><span class="lab">Completed</span><span class="val">${habitsDone}/${hs.length}</span></div><div class="track"><i style="width:${hs.length?habitsDone/hs.length*100:0}%;background:var(--accent)"></i></div></div>
        <div style="margin-top:12px">${hs.slice(0,5).map(h=>`<div class="hb" style="padding:8px 11px;margin-bottom:6px"><span class="he">${emojiIcon(h.emoji,'check')}</span><div class="hinfo"><div class="hname" style="font-size:13px">${esc(h.name)}</div></div><span class="hstreak">${ic('flame')}${habitStreak(h)}</span><button class="check ${habitDone(h,tk)?'done':''}" data-action="habittoggle" data-id="${attr(h.id)}"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></button></div>`).join('')}</div>`
        : `<div class="empty" style="padding:18px"><div>No habits yet. Build your daily routine.</div><button class="btn small primary" data-action="nav" data-view="habits" style="margin-top:10px">Add habits</button></div>`}
    </div>
    <div class="card"><div class="card-head"><h3>Goals progress</h3><button class="btn small" data-action="nav" data-view="goals">All</button></div>${goalsGlance()}</div>
  </div>

  ${(()=>{ const mo0=new Date(new Date().getFullYear(),new Date().getMonth(),1); const inc=sumIncome(mo0,new Date()), exp=sumExpense(mo0,new Date()); const budget=(state.settings.finance&&state.settings.finance.monthlyBudget)||0;
    return `<div class="card" style="margin-top:16px"><div class="card-head"><h3>This month · money</h3><button class="btn small" data-action="nav" data-view="finance">Details</button></div>
      <div class="grid g3" style="gap:11px">${mini(ic('coin'),'Earned',money(inc))}${mini(ic('coin'),'Spent',money(exp))}${mini(ic('bolt'),'Net',money(inc-exp))}</div>
      ${budget>0?`<div class="meter" style="margin-top:12px"><div class="mrow"><span class="lab">Budget used</span><span class="val">${money(exp)} / ${money(budget)}</span></div><div class="track"><i style="width:${Math.min(100,budget?exp/budget*100:0)}%;background:${exp>budget?'var(--bad)':'var(--accent)'}"></i></div></div>`:`<div class="desc" style="margin-top:10px;color:var(--muted)">Set a monthly budget in Finances to track spending.</div>`}
    </div>`; })()}

  <details class="dsec" style="margin-top:16px"><summary>Trends &amp; analytics</summary>
    <div class="card" style="margin-top:12px">
      <div class="card-head"><h3>Tasks planned vs completed</h3><span class="card-sub">Last 14 days</span></div>
      <div class="chart-wrap">${plannedVsCompletedChart(14)}</div>
      <div class="legend"><span><i style="background:var(--surface-3)"></i> Planned</span><span><i style="background:var(--accent)"></i> Completed</span></div>
    </div>
    <div class="card" style="margin-top:12px"><div class="card-head"><h3>Daily score trend</h3><span class="card-sub">Last 30 days</span></div><div class="chart-wrap">${lineChart(30, k=>dayScore(k)/100, v=>Math.round(v*100), {pct:true,name:'Score'})}</div></div>
  </details>`;
};
function mini(emoji,label,val){ return `<div class="stat soft"><div class="k">${emoji} ${label}</div><div class="v" style="font-size:23px">${val}</div></div>`; }
function goalsGlance(){
  if(!state.bigGoals.length) return `<div class="empty" style="padding:18px"><div>No long-term goals yet.</div><button class="btn small primary" data-action="nav" data-view="goals" style="margin-top:10px">Set your December goals</button></div>`;
  return state.bigGoals.slice(0,4).map(g=>{ const p=goalProgress(g); return `<div class="meter" style="margin-top:0;margin-bottom:14px"><div class="mrow"><span class="lab">${emojiIcon(g.emoji,'flag')} ${esc(g.title)}</span><span class="val">${Math.round(p*100)}%</span></div><div class="track"><i style="width:${p*100}%;background:var(--accent)"></i></div></div>`; }).join('');
}

/* ============================================================
   FAITH — prayers, Surah Al-Kahf, daily Quran (respectful, no XP)
   ============================================================ */
function faithBlock(k){
  if(faithHidden()) return '';
  if(!isIslam()) return practiceBlock(k);
  const p=(getDay(k).prayers)||{}, done=PRAYERS.filter(([id])=>p[id]).length;
  const t=prayerTimesFor(fromKey(k)); const isFri=fromKey(k).getDay()===5; const dq=getDay(k).dailyQuran||{}; const np=nextPrayer();
  const st=faithStats(effStart(), new Date());
  const rows=PRAYERS.map(([id,label])=>`<button class="prayer ${p[id]?'done':''} ${isToday(k)&&np.today&&np.id===id?'next':''}" data-action="prayer" data-id="${id}" data-k="${k}">
     <span class="pchk">${p[id]?'✓':''}</span><span class="pname">${label}</span><span class="ptime">${fmtTime(t[id])}</span></button>`).join('');
  return `<div class="card faith">
    <div class="card-head"><h3>Daily Prayers</h3><span class="faith-next">${isToday(k)?`Next · <b>${np.label} · ${fmtTime(np.time)}</b>`:fmtLong(k)}</span></div>
    <div class="prayers">${rows}</div>
    <div class="faith-foot"><span><b>${done}/5</b> completed today</span><span><b>${Math.round(st.pct*100)}%</b> consistency</span></div>
    <div class="quran">
      <button class="qrow ${dq.done?'done':''}" data-action="dailyquran" data-k="${k}"><span class="pchk">${dq.done?'✓':''}</span><div class="qinfo"><div class="qname">${ic('bookOpen')} Daily Quran Recitation</div><div class="qsub">After Fajr (~${fmtTime(t.fajr)}) · optional${dq.done&&dq.minutes?` · ${fmtMin(dq.minutes)}`:''}${dq.done&&dq.portion?` · ${esc(dq.portion)}`:''}</div></div><span class="qopt">optional</span></button>
      ${isFri?`<button class="qrow kahf ${getDay(k).alKahf?'done':''}" data-action="alkahf" data-k="${k}"><span class="pchk">${getDay(k).alKahf?'✓':''}</span><div class="qinfo"><div class="qname">${ic('bookOpen')} Surah Al-Kahf</div><div class="qsub">Friday goal${kahfStreak()>0?` · ${kahfStreak()} Friday streak`:''}</div></div><span class="qopt friday">Friday</span></button>`:''}
    </div>
  </div>`;
}
/* Non-Islam faith / reflection card — editable daily practices, never scored. */
function practiceBlock(k){
  const cfg=faithCfg(); const list=activePractices(); const pr=(getDay(k).practices)||{};
  const done=list.filter(p=>pr[p.id]).length; const st=practiceStats(effStart(), new Date());
  const rows=list.length ? list.map(p=>`<button class="prayer ${pr[p.id]?'done':''}" data-action="practice" data-id="${attr(p.id)}" data-k="${k}">
     <span class="pchk">${pr[p.id]?'✓':''}</span><span class="pname">${esc(p.name)}</span><span class="ptime">${p.time?esc(p.time):''}</span></button>`).join('')
    : `<div class="empty" style="padding:16px"><div>No practices yet.</div><button class="btn small primary" data-action="addpractice" style="margin-top:8px">${ic('plus')} Add a practice</button></div>`;
  return `<div class="card faith">
    <div class="card-head"><h3>${esc(cfg.title||'Daily Practice')}</h3><span class="faith-next">${isToday(k)?'Today':fmtLong(k)}</span></div>
    <div class="prayers">${rows}</div>
    ${list.length?`<div class="faith-foot"><span><b>${done}/${list.length}</b> completed today</span><span><b>${Math.round(st.pct*100)}%</b> consistency</span></div>`:''}
  </div>`;
}
VIEWS.faith = function(){
  if(faithHidden()) return faithHiddenView();
  if(!isIslam()) return practiceView();
  const tk=todayKey(); const t=prayerTimesFor(new Date()); const np=nextPrayer();
  const st=faithStats(effStart(), new Date());
  const loc=state.settings.location;
  // prayer grid last 7 days (fits phone width, no side-scroll)
  const gd=lastNKeys(7);
  const gridHead=gd.map(k=>`<th>${fromKey(k).getDate()}</th>`).join('');
  const gridRows=PRAYERS.map(([id,label])=>`<tr><td class="hn">${label}</td>${gd.map(k=>{ const on=((getDay(k).prayers)||{})[id]; return `<td><span class="hc ${on?'on':''} ${isToday(k)?'today':''}" data-action="prayer" data-id="${id}" data-k="${k}"></span></td>`; }).join('')}</tr>`).join('');
  // Al-Kahf recent fridays
  const fridays=[]; let d=new Date(); d.setHours(0,0,0,0); const off=(d.getDay()-5+7)%7; d=addDays(d,-off); for(let i=0;i<8;i++){ fridays.push(keyOf(d)); d=addDays(d,-7); }
  const kahfCells=fridays.map(k=>`<button class="kahf-fri ${getDay(k).alKahf?'done':''} ${isFuture(k)?'future':''}" data-action="alkahf" data-k="${k}"><span>${fmtShortK(k)}</span><span class="pchk">${getDay(k).alKahf?'✓':'○'}</span></button>`).join('');
  const kahfMonth=faithStats(new Date(new Date().getFullYear(),new Date().getMonth(),1), new Date());

  return `
  <div class="page-head"><div><h2>Faith & Routine</h2><div class="lede">Tracked with care. Never gamified.</div></div>
    <span class="chip" style="background:var(--faith-soft);color:var(--faith)">Next · ${np.label} ${fmtTime(np.time)}</span></div>

  ${faithBlock(tk)}

  <div class="grid g2" style="margin-top:16px">
    <div class="card"><div class="card-head"><h3>Today's prayer times</h3><span class="card-sub">${esc(loc.city||'')} · ${(PRAYER_METHODS[loc.method]||{}).name||loc.method}</span></div>
      <div class="ptimes">
        ${[['fajr','Fajr'],['sunrise','Sunrise'],['dhuhr','Dhuhr'],['asr','Asr'],['maghrib','Maghrib'],['isha','Isha']].map(([id,l])=>`<div class="ptime-row ${id==='sunrise'?'muted':''}"><span>${l}</span><b>${fmtTime(t[id])}</b></div>`).join('')}
      </div>
      <button class="btn small" data-action="nav" data-view="settings" style="margin-top:12px">Change location / method</button>
    </div>
    <div class="card"><div class="card-head"><h3>Surah Al-Kahf</h3><span class="card-sub">Every Friday</span></div>
      <div class="kahf-grid">${kahfCells}</div>
      <div class="faith-foot" style="margin-top:12px"><span><b>${kahfMonth.kahfDone}/${kahfMonth.kahfPossible||0}</b> Fridays this month</span><span><b>${kahfStreak()}</b> streak</span></div>
    </div>
  </div>

  <div class="grid g2" style="margin-top:16px">
    <div class="card"><div class="card-head"><h3>Prayer consistency</h3><span class="card-sub">Last 7 days · tap to fill</span></div>
      <div class="hgrid"><table><thead><tr><th></th>${gridHead}</tr></thead><tbody>${gridRows}</tbody></table></div>
    </div>
    <div class="card"><div class="card-head"><h3>Daily Quran</h3><span class="card-sub">Optional</span></div>
      <div class="grid g2" style="gap:11px">
        ${mini(ic('calendar'),'This week', faithStats(startOfWeek(new Date()),new Date()).quran+'/7')}
        ${mini(ic('calendar'),'This month', kahfMonth.quran+' days')}
      </div>
      <button class="btn small" data-action="quranlog" style="margin-top:12px">${ic('plus')}Log today's recitation</button>
      <p style="color:var(--muted);font-size:12px;margin-top:12px">Daily Quran is optional — skipping it never counts against your day.</p>
    </div>
  </div>`;
};

/* Non-Islam faith / reflection view — editable practices, consistency grid, manage list. */
function practiceView(){
  const cfg=faithCfg(); const tk=todayKey(); const list=activePractices();
  const gd=lastNKeys(14); const gridHead=gd.map(k=>`<th>${fromKey(k).getDate()}</th>`).join('');
  const gridRows=list.length ? list.map(p=>`<tr><td class="hn">${esc(p.name)}</td>${gd.map(k=>{ const on=((getDay(k).practices)||{})[p.id]; return `<td><span class="hc ${on?'on':''} ${isToday(k)?'today':''}" data-action="practice" data-id="${attr(p.id)}" data-k="${k}"></span></td>`; }).join('')}</tr>`).join('')
    : `<tr><td colspan="15" style="padding:14px;color:var(--muted)">Add a practice to start tracking.</td></tr>`;
  const wk=practiceStats(startOfWeek(new Date()), new Date());
  const manageRows=list.map(p=>`<div class="hb" style="padding:9px 12px;margin-bottom:6px"><span class="he">${ic('leaf')}</span><div class="hinfo"><div class="hname" style="font-size:13px">${esc(p.name)}</div>${p.time?`<div class="hsub"><span>${esc(p.time)}</span></div>`:''}</div><button class="iconbtn" data-action="editpractice" data-id="${attr(p.id)}" style="width:30px;height:30px">${ic('edit')}</button></div>`).join('');
  return `
  <div class="page-head"><div><h2>${esc(cfg.title||'Faith & Reflection')}</h2><div class="lede">${esc(cfg.lede||'Tracked with care. Never gamified.')}</div></div>
    <span class="chip" style="background:var(--faith-soft);color:var(--faith)">${practiceStreak()}-day streak</span></div>

  ${practiceBlock(tk)}

  <div class="grid g2" style="margin-top:16px">
    <div class="card"><div class="card-head"><h3>Consistency</h3><span class="card-sub">Last 14 days · tap to fill</span></div>
      <div class="hgrid"><table><thead><tr><th></th>${gridHead}</tr></thead><tbody>${gridRows}</tbody></table></div>
      <div class="faith-foot" style="margin-top:12px"><span><b>${wk.done}/${wk.possible||0}</b> this week</span><span><b>${Math.round(practiceStats(effStart(),new Date()).pct*100)}%</b> overall</span></div>
    </div>
    <div class="card"><div class="card-head"><h3>Your practices</h3><button class="btn small" data-action="addpractice">${ic('plus')} Add</button></div>
      ${manageRows||'<div class="empty" style="padding:16px"><div>No practices yet — add your daily rituals.</div></div>'}
      <p style="color:var(--muted);font-size:12px;margin-top:12px">Fully yours to edit. These are never scored — skipping never counts against your day.</p>
    </div>
  </div>`;
}
function faithHiddenView(){
  return `
  <div class="page-head"><div><h2>Reflection</h2><div class="lede">This section is turned off.</div></div></div>
  <div class="card"><div class="empty" style="padding:26px">
    <div class="t">Faith / reflection is hidden</div>
    <div>You chose to hide this section during setup. You can turn on a faith or a secular mindfulness module any time.</div>
    <button class="btn primary" data-action="nav" data-view="settings" style="margin-top:14px">Open Settings</button>
  </div></div>`;
}

/* Generic tracking page for a custom life area (tasks + habits + goals + activity). */
function genericAreaView(id){
  const a=areaById(id);
  if(!a){ return `<div class="page-head"><div><h2>Area</h2></div></div><div class="card"><div class="empty" style="padding:24px"><div class="t">Area not found</div><div>It may have been removed or hidden.</div><button class="btn primary" data-action="nav" data-view="dashboard" style="margin-top:12px">Back to dashboard</button></div></div>`; }
  const tk=todayKey(); const cat=id;
  const dayT=(getDay(tk).tasks||[]).filter(t=>t.category===cat);
  const doneToday=dayT.filter(t=>t.done).length;
  let wkDone=0; { const ws=startOfWeek(new Date()); for(let i=0;i<7;i++){ const k=keyOf(addDays(ws,i)); wkDone+=(getDay(k).tasks||[]).filter(t=>t.category===cat&&t.done).length; } }
  const hbs=state.habits.filter(h=>h.area===cat);
  const gls=state.bigGoals.filter(g=>g.area===cat);
  const chart=barsChart(lastNKeys(14).map(k=>{ const done=(getDay(k).tasks||[]).filter(t=>t.category===cat&&t.done).length; return {label:fromKey(k).getDate()+'', val:done, tip:`<div class='th'>${fmtLong(k)}</div><div class='tr'><span>Done</span><b>${done}</b></div>`, strong:isToday(k)}; }), {valFmt:v=>v});
  const hbRows = hbs.length ? hbs.map(h=>`<div class="hb" style="padding:9px 12px;margin-bottom:6px"><span class="he">${emojiIcon(h.emoji,'check')}</span><div class="hinfo"><div class="hname" style="font-size:13px">${esc(h.name)}</div></div><span class="hstreak">${ic('flame')} ${habitStreak(h)}</span><button class="check ${habitDone(h,tk)?'done':''}" data-action="habittoggle" data-id="${attr(h.id)}"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></button></div>`).join('') : `<div class="empty" style="padding:14px"><div>No habits here yet.</div></div>`;
  const glRows = gls.length ? gls.map(goalCard).join('') : `<div class="empty" style="padding:14px"><div>No goals here yet.</div></div>`;
  const taskRows = dayT.length ? dayT.map(taskRow).join('') : `<div class="empty" style="padding:14px"><div>No tasks today.</div></div>`;
  return `
  <div class="page-head"><div><h2>${ic(a.icon||'star')} ${esc(a.name)}</h2><div class="lede">Everything in your ${esc(a.name)} area — tasks, habits and goals.</div></div>
    <div class="addbar" style="gap:8px"><button class="btn small primary" data-action="areatask" data-cat="${attr(cat)}">${ic('plus')} Task</button><button class="btn small" data-action="addhabit" data-area="${attr(cat)}">${ic('plus')} Habit</button><button class="btn small" data-action="addgoal" data-area="${attr(cat)}">${ic('plus')} Goal</button></div></div>

  <div class="grid g4" style="margin-bottom:16px">
    <div class="stat"><div class="k">${ic('check')} Today</div><div class="v">${doneToday}/${dayT.length}</div><div class="foot">tasks done</div></div>
    <div class="stat"><div class="k">${ic('calendar')} This week</div><div class="v">${wkDone}</div><div class="foot">tasks done</div></div>
    <div class="stat"><div class="k">${ic('repeat')} Habits</div><div class="v">${hbs.length}</div><div class="foot">in this area</div></div>
    <div class="stat"><div class="k">${ic('flag')} Goals</div><div class="v">${gls.length}</div><div class="foot">in this area</div></div>
  </div>

  <div class="grid g2">
    <div class="card"><div class="card-head"><h3>Today's tasks</h3><button class="btn small" data-action="areatask" data-cat="${attr(cat)}">${ic('plus')} Add</button></div>${taskRows}</div>
    <div class="card"><div class="card-head"><h3>Habits</h3><button class="btn small" data-action="addhabit" data-area="${attr(cat)}">${ic('plus')} Add</button></div>${hbRows}</div>
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Goals</h3><button class="btn small" data-action="addgoal" data-area="${attr(cat)}">${ic('plus')} Add</button></div>${glRows}</div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Activity</h3><span class="card-sub">Last 14 days · tasks completed</span></div><div class="chart-wrap">${chart}</div></div>
  `;
}

/* ============================================================
   VIEW: TASKS
   ============================================================ */
VIEWS.tasks = function(){
  const k=ui.curDay, s=dayStats(k);
  const rel = k===todayKey()?'Today':(k===keyOf(addDays(new Date(),-1))?'Yesterday':(k===keyOf(addDays(new Date(),1))?'Tomorrow':''));
  const groups = CAT_ORDER.map(c=>{ const ts=s.tasks.filter(t=>t.category===c); if(!ts.length) return ''; const cs=s.byCat[c];
    return `<div class="catgroup"><div class="catgroup-head"><span>${CATS[c].emoji} ${CATS[c].label}</span><span class="cnt">${cs.completed}/${cs.planned}</span></div>${ts.map(taskRow).join('')}</div>`; }).join('');
  return `
  <div class="page-head">
    <div><h2>Tasks</h2><div class="lede">Add fast, or tap ${ic('mic')} Speak your plan. Tap to complete.</div></div>
    <div class="addbar" style="gap:8px">
      <button class="btn small primary" data-action="planday" data-date="${k}">${ic('mic')} Speak your plan</button>
      <button class="iconbtn" data-action="day" data-dir="-1">‹</button>
      <div class="chip">${rel?rel+' · ':''}${fmtShortK(k)}</div>
      <button class="iconbtn" data-action="day" data-dir="1">›</button>
      ${k!==todayKey()?`<button class="btn small" data-action="today-jump">Today</button>`:''}
    </div>
  </div>

  <div class="card">
    <div class="segmented" id="catSeg" style="margin-bottom:11px">${CAT_ORDER.map(c=>`<button data-action="pickcat" data-cat="${c}" class="${ui.addCat===c?'active':''}">${CATS[c].emoji} ${CATS[c].short}</button>`).join('')}</div>
    <div class="addbar">
      <input class="inp" id="taskInput" placeholder="Add a ${esc(CAT(ui.addCat).short.toLowerCase())} task and press Enter…" autocomplete="off">
      <button class="btn" data-action="addtask-detail">${ic('plus')}Details</button>
      <button class="btn primary" data-action="addtask">Add</button>
    </div>
    <div class="suggests" style="margin-top:11px">${(SUGGESTS[ui.addCat]||[]).map(t=>`<button class="suggest" data-action="suggest" data-text="${esc(t)}">${t}</button>`).join('')}</div>
    <div style="display:flex;gap:9px;margin-top:12px;flex-wrap:wrap">
      <button class="btn small" data-action="carryover">${ic('undo')} Carry over unfinished</button>
      <span class="chip" style="margin-left:auto">${s.completed}/${s.planned} done · ${Math.round(s.pct*100)}%</span>
    </div>
  </div>

  <div class="card" style="margin-top:16px">
    ${s.planned? groups : `<div class="empty"><div class="big">${ic('star')}</div><div class="t">No tasks for this day</div><div>Add your first one above — keep it quick.</div></div>`}
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head"><h3>End of day</h3><span class="card-sub">optional · 15 seconds</span></div>
    <div class="form-row" style="align-items:stretch">
      <label class="fld" style="flex:0 0 118px;margin-bottom:0"><span>${ic('moon')} Hours slept</span><input class="inp" type="number" step="0.5" min="0" max="16" id="sleepHrs" value="${esc(getDay(k).sleep&&getDay(k).sleep.hrs?getDay(k).sleep.hrs:'')}" placeholder="7.5"></label>
      <label class="fld" style="margin-bottom:0"><span>One win or lesson</span><input class="inp" id="noteArea" value="${esc(getDay(k).note||'')}" placeholder="What went well today?"></label>
    </div>
  </div>`;
};
function taskRow(t){
  const meta=[];
  if(t.priority&&t.priority!=='low') meta.push(`<span class="tag prio-${t.priority}">${PRIO[t.priority].l}</span>`);
  if(t.difficulty) meta.push(`<span class="tag diff">${DIFF[t.difficulty]}</span>`);
  if(t.startMin!=null) meta.push(`<span class="tag">${ic('clock')} ${fmtClock(t.startMin)}${t.endMin!=null?'–'+fmtClock(t.endMin):''}</span>`);
  if(t.estMin) meta.push(`<span class="tag">${ic('clock')} ${fmtMin(t.estMin)}</span>`);
  if(t.recurring) meta.push(`<span class="tag">${ic('repeat')}</span>`);
  if(t.deadline){ const dd=daysBetween(todayKey(),t.deadline); meta.push(`<span class="tag due ${dd<=1?'over':dd<=4?'soon':''}">${ic('calendar')} ${dlText(t.deadline)}</span>`); }
  const goal=t.goalId&&state.bigGoals.find(g=>g.id===t.goalId); if(goal) meta.push(`<span class="tag">${ic('award')} ${esc(goal.title)}</span>`);
  return `<div class="task ${t.done?'done':''}" data-id="${attr(t.id)}">
    <button class="check" data-action="toggle" data-id="${attr(t.id)}"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></button>
    <span class="catdot" style="background:${CAT(t.category).color}"></span>
    <span class="tx">${esc(t.text)}${meta.length?`<span class="meta">${meta.join('')}</span>`:''}</span>
    <span class="row-act"><button data-action="taskedit" data-id="${attr(t.id)}" title="Edit">${ic('edit')}</button><button class="del" data-action="deltask" data-id="${attr(t.id)}" title="Delete">${ic('trash')}</button></span>
  </div>`;
}
afterRender.tasks = function(){
  const i=el('taskInput'); if(i){ i.focus(); i.addEventListener('keydown',e=>{ if(e.key==='Enter') addTask(); }); }
  const note=el('noteArea'); if(note){ let tm; note.addEventListener('input',()=>{ clearTimeout(tm); tm=setTimeout(()=>{ ensureDay(ui.curDay).note=note.value; save(); },350); }); }
  const sh=el('sleepHrs'); if(sh){ sh.addEventListener('change',()=>{ const d=ensureDay(ui.curDay); d.sleep=d.sleep||{}; d.sleep.hrs=parseFloat(sh.value)||null; save(); }); }
};

/* ============================================================
   VIEW: HABITS
   ============================================================ */
VIEWS.habits = function(){
  const hs=activeHabits(); const tk=todayKey(); const ws=startOfWeek(new Date());
  const {y,m}=ui.calRef;
  const rows = hs.map(h=>{
    const done=habitDone(h,tk), streak=habitStreak(h), wc=habitWeekCount(h,ws), cons=Math.round(habitMonthConsistency(h,y,m)*100);
    const weekDots = DOW.map((d,i)=>{ const on=habitDone(h,keyOf(addDays(ws,i))); return `<i class="${on?'on':''}">${d[0]}</i>`; }).join('');
    const ctrl = h.type==='count'
      ? `<div class="hb-count"><button data-action="habitminus" data-id="${attr(h.id)}">−</button><span class="qty">${habitVal(h,tk)}/${esc(h.target)} ${esc(h.unit||'')}</span><button data-action="habitplus" data-id="${attr(h.id)}">${ic('plus')}</button></div>`
      : `<button class="check ${done?'done':''}" data-action="habittoggle" data-id="${attr(h.id)}"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></button>`;
    return `<div class="hb ${done?'done':''}">
      <span class="he">${emojiIcon(h.emoji,'check')}</span>
      <div class="hinfo"><div class="hname">${esc(h.name)}</div>
        <div class="hsub"><span>${h.type==='count'?`Target ${esc(h.target)} ${esc(h.unit||'')}/day`:'Daily'}</span><span>·</span><span>${cons}% this month</span></div>
        <div class="hb-week" style="margin-top:6px">${weekDots}</div>
      </div>
      <div style="text-align:right"><div class="hstreak">${ic('flame')} ${streak}</div><div style="font-size:10.5px;color:var(--muted);margin-top:2px">${wc}/${esc(h.perWeek||7)} wk</div></div>
      ${ctrl}
      <button class="iconbtn" data-action="habitedit" data-id="${attr(h.id)}" style="width:30px;height:30px">${ic('edit')}</button>
    </div>`;
  }).join('');

  // 3-week consistency heatmap, aligned to weeks so it fits phone width with no side-scroll
  const gstart=addDays(startOfWeek(new Date()),-14);
  const hdays=[]; for(let i=0;i<21;i++) hdays.push(keyOf(addDays(gstart,i)));
  let rSum=0,rN=0;
  const heatCells=hdays.map(k=>{ const fut=isFuture(k); const dn=hs.length?hs.filter(h=>habitDone(h,k)).length:0; const ratio=hs.length?dn/hs.length:0; if(!fut){rSum+=ratio;rN++;}
    const bg = fut?'transparent':(ratio?`color-mix(in srgb, var(--accent) ${Math.round(22+ratio*78)}%, var(--surface-3))`:'var(--surface-3)');
    return `<div class="hcell ${isToday(k)?'today':''} ${fut?'fut':''}" style="background:${bg}" data-tip="${fmtLong(k)} · ${dn}/${hs.length} done"><span>${fromKey(k).getDate()}</span></div>`; }).join('');
  const consPct = rN? Math.round(rSum/rN*100):0;
  const dowH = DOW.map(d=>`<span>${d[0]}</span>`).join('');

  return `
  <div class="page-head"><div><h2>Habits</h2><div class="lede">Consistency beats intensity.</div></div>
    <button class="btn primary" data-action="addhabit">${ic('plus')}New habit</button></div>

  ${hs.length? `
  <div class="card"><div class="card-head"><h3>Consistency</h3><span class="card-sub">Last 3 weeks · ${consPct}% consistent</span></div>
    <div class="hheat-dow">${dowH}</div>
    <div class="hheat">${heatCells}</div>
    <div class="hheat-legend"><span>Less</span><i style="background:var(--surface-3)"></i><i style="background:color-mix(in srgb,var(--accent) 45%,var(--surface-3))"></i><i style="background:color-mix(in srgb,var(--accent) 72%,var(--surface-3))"></i><i style="background:var(--accent)"></i><span>More</span></div>
  </div>
  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Today's habits</h3></div>${rows}</div>`
  : `<div class="card"><div class="empty"><div class="big">${ic('leaf')}</div><div class="t">No habits yet</div><div>Add recurring things like Reading, Water, Walk, Sleep on time.</div><button class="btn primary" data-action="addhabit" style="margin-top:12px">${ic('plus')}Add your first habit</button></div></div>`}`;
};

/* ============================================================
   VIEW: FOCUS
   ============================================================ */
VIEWS.focus = function(){
  const tk=todayKey();
  const todaySess=state.focusSessions.filter(s=>s.date===tk);
  const todayMin=todaySess.reduce((a,s)=>a+(s.focusedMin||0),0);
  const todayInt=todaySess.reduce((a,s)=>a+(s.interruptions||0),0);
  const all=state.focusSessions;
  const completed=all.filter(s=>s.completed).length, abandoned=all.length-completed;
  const compPct=all.length?Math.round(completed/all.length*100):0;
  const longest=all.reduce((a,s)=>Math.max(a,s.focusedMin||0),0);
  const totalMin=all.reduce((a,s)=>a+(s.focusedMin||0),0);
  const fStreak=longestStreakOf(k=>focusMinutesOn(k)>0);
  const curFocusStreak=(()=>{ let d=new Date();d.setHours(0,0,0,0); if(focusMinutesOn(keyOf(d))===0)d=addDays(d,-1); let s=0; while(focusMinutesOn(keyOf(d))>0){s++;d=addDays(d,-1);} return s; })();
  const incompleteTasks=(getDay(tk).tasks||[]).filter(t=>!t.done && t.category==='academics');

  const types=[['study','Study'],['assignment','Assignment'],['work','Work'],['gym','Workout'],['other','Other']];
  const durs=[25,45,60,90,120];

  return `
  <div class="page-head"><div><h2>Focus Mode</h2><div class="lede">Distraction-free deep work. Leaving the screen counts as an interruption.</div></div>
    <span class="chip accent">${ic('flame')} ${curFocusStreak}-day focus streak</span></div>

  <div class="focus-hero">
    <div class="card">
      <h3>Start a session</h3>
      <label class="fld"><span>What are you focusing on?</span>
        <div class="segmented" id="fType">${types.map(([v,l])=>`<button data-action="fseltype" data-v="${v}" class="${ui.fsel.type===v?'active':''}">${l}</button>`).join('')}</div>
      </label>
      <label class="fld"><span>Session label (optional)</span><input class="inp" id="fLabel" placeholder="e.g. Signals & Systems — Ch 4" autocomplete="off"></label>
      ${incompleteTasks.length?`<label class="fld"><span>Link a task (optional)</span><select class="inp" id="fTask"><option value="">— none —</option>${incompleteTasks.map(t=>`<option value="${attr(t.id)}">${esc(t.text)}</option>`).join('')}</select></label>`:''}
      <label class="fld"><span>Duration</span>
        <div class="segmented dur-opts" id="fDur">${durs.map(d=>`<button data-action="fseldur" data-min="${d}" class="${ui.fsel.min===d?'active':''}">${d}m</button>`).join('')}</div>
      </label>
      <label class="fld"><span>Ambient sound</span>
        <select class="inp" id="fAmbient">${['none','brown','pink','white','rain'].map(a=>`<option value="${a}" ${ui.fsel.ambient===a?'selected':''}>${a==='none'?'None':a[0].toUpperCase()+a.slice(1)+' noise'}</option>`).join('')}</select>
      </label>
      <div style="display:flex;gap:10px;margin-top:6px">
        <button class="btn primary block" data-action="fstart">${ic('play')} Start Focus (${ui.fsel.min}m)</button>
      </div>
      <button class="emergency" data-action="emergency" style="margin-top:10px">${ic('alert')} I NEED TO FOCUS — quick ${state.settings.focus.defaultMin}m</button>
    </div>

    <div class="card">
      <h3>Today</h3>
      <div style="margin:14px 0 6px">${gaugeSVG(Math.min(1, todayMin/(state.settings.focus.focusTarget||90)), fmtMin(todayMin), 'of '+fmtMin(state.settings.focus.focusTarget||90)+' goal')}</div>
      <div class="grid g2" style="gap:11px">
        ${mini('','Sessions', todaySess.length)}
        ${mini('','Interruptions', todayInt)}
      </div>
      <div class="desc" style="margin-top:14px">Leaving this screen mid-session counts as an interruption — it's here to keep you honest, not to lock anything.</div>
    </div>
  </div>

  <div class="grid g4" style="margin-top:16px">
    <div class="stat"><div class="k">Total focus</div><div class="v">${fmtMin(totalMin)}</div><div class="foot">${all.length} sessions</div></div>
    <div class="stat"><div class="k">Completion</div><div class="v">${compPct}<small>%</small></div><div class="foot">${completed} done · ${abandoned} quit</div></div>
    <div class="stat"><div class="k">Longest</div><div class="v">${fmtMin(longest)}</div><div class="foot">single session</div></div>
    <div class="stat"><div class="k">Focus streak</div><div class="v">${curFocusStreak}<small> d</small></div><div class="foot">longest ${fStreak} d</div></div>
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Deep work</h3><span class="card-sub">Last 14 days · minutes focused</span></div><div class="chart-wrap">${barsChart(lastNKeys(14).map(k=>({label:fromKey(k).getDate()+'', val:focusMinutesOn(k), tip:`<div class='th'>${fmtLong(k)}</div><div class='tr'><span>Focus</span><b>${fmtMin(focusMinutesOn(k))}</b></div>`, strong:isToday(k)})),{fmt:fmtMin, valFmt:v=>v})}</div></div>

  <div class="card" style="margin-top:16px">
    <div class="card-head"><h3>Focus history</h3><span class="card-sub">${all.length} sessions</span></div>
    ${all.length? all.slice().reverse().slice(0,12).map(sessRow).join('') : `<div class="empty" style="padding:18px"><div>No sessions yet. Start your first deep-work block above.</div></div>`}
  </div>`;
};
function sessRow(s){
  const col = s.completed?'var(--good)':'var(--warn)';
  const t=({study:ic('book'),assignment:ic('fileText'),work:ic('briefcase'),gym:ic('dumbbell'),other:ic('star')})[s.type]||ic('star');
  return `<div class="sess"><span class="st" style="background:${col}"></span><div class="sinfo"><div>${t} ${esc(s.label||s.type)}</div><div class="smeta">${fmtShortK(s.date)} · ${fmtMin(s.focusedMin)} focused · ${s.interruptions||0} interruptions · ${s.completed?'completed':'ended early'}</div></div></div>`;
}
afterRender.focus = function(){ const a=el('fAmbient'); if(a) a.addEventListener('change',()=>{ ui.fsel.ambient=a.value; }); };

/* ============================================================
   VIEW: GOALS
   ============================================================ */
function goalProgress(g){
  if(g.milestones && g.milestones.length){ return g.milestones.filter(m=>m.done).length/g.milestones.length; }
  // auto by area metric if no milestones
  const from=fromKey(state.profile.startDate), to=new Date();
  if(g.metric==='gym') return Math.min(1, rangeStats(from,to).gym/(g.target||1));
  if(g.metric==='study_hrs') return Math.min(1, studyMinutesRange(from,to)/60/(g.target||1));
  if(g.metric==='focus_hrs') return Math.min(1, focusMinutesRange(from,to)/60/(g.target||1));
  if(g.metric==='tasks') return Math.min(1, rangeStats(from,to).completed/(g.target||1));
  return 0;
}
VIEWS.goals = function(){
  return `<div class="page-head"><div><h2>Goals</h2><div class="lede">Connect your daily actions to who you want to be by December.</div></div><button class="btn primary" data-action="addgoal">${ic('plus')}New goal</button></div>
  ${decemberMePanel()}
  <h3 style="margin:24px 0 12px;font-size:16px">Long-term goals</h3>
  ${state.bigGoals.length? `<div class="grid g2 goalgrid">${state.bigGoals.map(goalCard).join('')}</div>`
    : `<div class="card"><div class="empty"><div class="big"></div><div class="t">No goals yet</div><div>Add goals like "Get fitter", "Learn AI", "Improve academics" — each with milestones.</div><button class="btn primary" data-action="addgoal" style="margin-top:12px">${ic('plus')}Create your first goal</button></div></div>`}`;
};
function goalCard(g){
  const p=goalProgress(g); const dlDays=g.deadline?daysBetween(todayKey(),g.deadline):null;
  const ms=g.milestones||[];
  return `<div class="goal-card">
    <div class="goal-top"><div class="goal-emoji">${emojiIcon(g.emoji,'flag')}</div>
      <div style="flex:1"><div class="goal-title">${esc(g.title)}</div><div class="goal-area">${g.area?CATS[g.area]?CATS[g.area].label:esc(g.area):''}${g.metric?` · target ${esc(g.target)} ${({gym:'gym days',study_hrs:'study hrs',focus_hrs:'focus hrs',tasks:'tasks'})[g.metric]||''}`:''}</div></div>
      <div class="goal-actions">${g.deadline?`<span class="deadline-badge ${dlDays<0?'over':dlDays<=14?'soon':''}">${dlDays<0?Math.abs(dlDays)+'d over':dlDays+'d left'}</span>`:''}<button class="iconbtn" data-action="goaledit" data-id="${attr(g.id)}" style="width:30px;height:30px;font-size:13px">✎</button></div>
    </div>
    <div class="meter" style="margin:0"><div class="mrow"><span class="lab">Progress</span><span class="val">${Math.round(p*100)}%</span></div><div class="track"><i style="width:${p*100}%;background:linear-gradient(90deg,var(--accent),var(--accent-2))"></i></div></div>
    ${ms.length?`<div>${ms.map((m,i)=>`<div class="ms ${m.done?'done':''}"><button class="check ${m.done?'done':''}" data-action="mstoggle" data-id="${attr(g.id)}" data-i="${i}"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6"/></svg></button><span style="flex:1">${esc(m.title)}</span></div>`).join('')}</div>`:''}
    <button class="btn small ghost" data-action="addms" data-id="${attr(g.id)}">${ic('plus')}Add milestone</button>
  </div>`;
}

/* ============================================================
   VIEW: GYM
   ============================================================ */
VIEWS.gym = function(){
  const ws=startOfWeek(new Date());
  const wkGym=(()=>{ let c=0; for(let i=0;i<7;i++) if(gymDay(keyOf(addDays(ws,i)))) c++; return c; })();
  const workouts=state.workouts.slice().sort((a,b)=>a.date<b.date?1:-1);
  const totalW=workouts.length;
  const bw=state.workouts.filter(w=>w.bodyweight).map(w=>({date:w.date, kg:w.bodyweight})).sort((a,b)=>a.date<b.date?-1:1);
  const lastBw=bw.length?bw[bw.length-1].kg:null;
  // sessions per week last 8 weeks
  const weeks=[]; let w=startOfWeek(new Date()); for(let i=0;i<8;i++){ weeks.push(new Date(w)); w=addDays(w,-7); }
  const weekBars=weeks.reverse().map((wk,idx)=>{ let c=0; for(let i=0;i<7;i++) if(gymDay(keyOf(addDays(wk,i)))) c++; return {label:MONS[wk.getMonth()]+' '+wk.getDate(), val:c, tip:`<div class='th'>Week of ${MONS[wk.getMonth()]} ${wk.getDate()}</div><div class='tr'><span>Gym days</span><b>${c}</b></div>`, strong:idx===weeks.length-1}; });

  return `<div class="page-head"><div><h2>${esc(areaName('gym','Gym'))}</h2><div class="lede">Log workouts and watch strength & consistency climb.</div></div><button class="btn primary" data-action="addworkout">${ic('plus')}Log workout</button></div>

  <div class="grid g4" style="margin-bottom:16px">
    <div class="stat"><div class="k">This week</div><div class="v">${wkGym}<small>/${esc(state.settings.targets.gymPerWeek)}</small></div><div class="foot">gym days</div></div>
    <div class="stat"><div class="k">Total workouts</div><div class="v">${totalW}</div><div class="foot">logged</div></div>
    <div class="stat"><div class="k">Gym streak</div><div class="v">${longestStreakOf(gymDay)}<small> d</small></div><div class="foot">longest run</div></div>
    <div class="stat"><div class="k">Bodyweight</div><div class="v">${lastBw?lastBw+'<small> kg</small>':'—'}</div><div class="foot">${bw.length} logs</div></div>
  </div>

  <div class="grid g2">
    <div class="card"><div class="card-head"><h3>Sessions per week</h3><span class="card-sub">Last 8 weeks</span></div><div class="chart-wrap">${barsChart(weekBars,{valFmt:v=>v})}</div></div>
    <div class="card"><div class="card-head"><h3>Bodyweight</h3><span class="card-sub">${bw.length} entries</span></div>${bw.length>=2?`<div class="chart-wrap">${bwChart(bw)}</div>`:`<div class="empty" style="padding:24px"><div>Log bodyweight with a workout to see the trend.</div></div>`}</div>
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Workout log</h3></div>
    ${workouts.length? workouts.slice(0,12).map(woRow).join('') : `<div class="empty" style="padding:20px"><div>No workouts logged yet.</div><button class="btn primary" data-action="addworkout" style="margin-top:10px">${ic('plus')}Log your first workout</button></div>`}
  </div>`;
};
function woRow(w){
  const ex=(w.exercises||[]).map(e=>{ const best=(e.sets||[]).reduce((a,s)=>Math.max(a,s.weight||0),0); return `${esc(e.name)}${best?` ${best}kg`:''}`; }).join(' · ');
  return `<div class="sess"><span class="st" style="background:var(--c-gym)"></span><div class="sinfo"><div>${esc(w.wtype||'Workout')} ${w.durationMin?`· ${fmtMin(w.durationMin)}`:''} ${w.bodyweight?`· ${esc(w.bodyweight)}kg`:''}</div><div class="smeta">${fmtShortK(w.date)}${ex?` · ${ex}`:''}</div></div><button class="iconbtn" data-action="delworkout" data-id="${attr(w.id)}" style="width:30px;height:30px;font-size:13px"></button></div>`;
}
function bwChart(bw){
  const min=Math.min(...bw.map(b=>b.kg))-1, max=Math.max(...bw.map(b=>b.kg))+1;
  const W=680,H=180,padL=34,padB=22,padT=12,padR=10,plotW=W-padL-padR,plotH=H-padT-padB;
  const x=i=>padL+plotW*(bw.length===1?0:i/(bw.length-1)), y=v=>padT+plotH-((v-min)/(max-min||1))*plotH;
  let g=''; [0,.5,1].forEach(gg=>{ const val=min+(max-min)*gg, gy=y(val); g+=`<line class="gridline" x1="${padL}" y1="${gy}" x2="${W-padR}" y2="${gy}"/><text class="axislab" x="${padL-6}" y="${gy+3}" text-anchor="end">${val.toFixed(0)}</text>`; });
  const pts=bw.map((b,i)=>({x:x(i),y:y(b.kg),b}));
  const line='M '+pts.map(p=>`${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ');
  let dots=''; pts.forEach((p,i)=>{ dots+=`<circle cx="${p.x}" cy="${p.y}" r="3" fill="var(--c-gym)" stroke="var(--surface)" stroke-width="2" data-tip="${esc(`<div class='th'>${fmtShortK(p.b.date)}</div><div class='tr'><span>Weight</span><b>${p.b.kg} kg</b></div>`)}"/>`; });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}<path d="${line}" fill="none" stroke="var(--c-gym)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>${dots}<line class="baseline" x1="${padL}" y1="${padT+plotH}" x2="${W-padR}" y2="${padT+plotH}"/></svg>`;
}

/* ============================================================
   VIEW: ACADEMICS
   ============================================================ */
VIEWS.academics = function(){
  const tk=todayKey();
  const todayStudy=studyMinutesOn(tk);
  const ws=startOfWeek(new Date());
  const weekStudy=studyMinutesRange(ws,new Date());
  const monStudy=studyMinutesRange(new Date(ui.calRef.y,ui.calRef.m,1), new Date());
  const dls=state.assignments.filter(a=>!a.done && a.deadline).sort((a,b)=>a.deadline<b.deadline?-1:1);
  const subjRows=state.subjects.map(s=>{
    const done=(s.topics||[]).filter(t=>t.done).length, total=(s.topics||[]).length;
    const pct=total?Math.round(done/total*100):0;
    return `<div class="subj"><div class="subj-top"><span style="font-size:20px">${emojiIcon(s.emoji,'book')}</span><div style="flex:1"><div class="subj-name">${esc(s.name)}</div><div class="card-sub">${done}/${total} topics · ${pct}%</div></div>
      <button class="btn small" data-action="addtopic" data-id="${attr(s.id)}">${ic('plus')}Topic</button><button class="iconbtn" data-action="delsubject" data-id="${attr(s.id)}" style="width:30px;height:30px;font-size:13px"></button></div>
      <div class="meter" style="margin:0 0 11px"><div class="track"><i style="width:${pct}%;background:var(--c-study)"></i></div></div>
      <div class="topics">${(s.topics||[]).map((t,i)=>`<span class="topic ${t.done?'done':''}" data-action="topictoggle" data-id="${attr(s.id)}" data-i="${i}">${esc(t.name)}</span>`).join('')||'<span class="card-sub">No topics yet</span>'}</div>
    </div>`;
  }).join('');

  return `<div class="page-head"><div><h2>${esc(areaName('academics','Academics'))}</h2><div class="lede">Subjects, topics, deadlines and real study time.</div></div>
    <div style="display:flex;gap:8px"><button class="btn" data-action="addassign">${ic('plus')}Deadline</button><button class="btn primary" data-action="addsubject">${ic('plus')}Subject</button></div></div>

  <div class="grid g4" style="margin-bottom:16px">
    <div class="stat"><div class="k">Study today</div><div class="v">${fmtMin(todayStudy)}</div><div class="foot">target ${esc(state.settings.targets.studyHrsPerDay)}h</div></div>
    <div class="stat"><div class="k">This week</div><div class="v">${fmtMin(weekStudy)}</div><div class="foot">study time</div></div>
    <div class="stat"><div class="k">This month</div><div class="v">${fmtMin(monStudy)}</div><div class="foot">study time</div></div>
    <div class="stat"><div class="k">Deadlines</div><div class="v">${dls.length}</div><div class="foot">upcoming</div></div>
  </div>

  <div class="grid g2" style="margin-bottom:16px">
    <div class="card"><div class="card-head"><h3>Study hours</h3><span class="card-sub">Last 14 days</span></div><div class="chart-wrap">${barsChart(lastNKeys(14).map(k=>({label:fromKey(k).getDate()+'', val:studyMinutesOn(k), tip:`<div class='th'>${fmtLong(k)}</div><div class='tr'><span>Study</span><b>${fmtMin(studyMinutesOn(k))}</b></div>`, color:'var(--c-study)', strong:isToday(k)})),{fmt:fmtMin,valFmt:v=>''})}</div>
      <button class="btn small" data-action="logstudy" style="margin-top:10px">${ic('plus')}Log study time manually</button></div>
    <div class="card"><div class="card-head"><h3>Upcoming deadlines</h3></div>
      ${dls.length? dls.slice(0,7).map(a=>{ const days=daysBetween(todayKey(),a.deadline); const subj=state.subjects.find(s=>s.id===a.subjectId); return `<div class="dl"><span class="lp" style="background:${dlColor(days)}"></span><span class="dtx">${a.atype==='exam'?ic('fileText'):ic('fileText')} ${esc(a.title)} ${subj?`<span class="tag">${esc(subj.name)}</span>`:''}</span><span class="dwhen" style="color:${dlColor(days)}">${dlText(a.deadline)}</span><button class="iconbtn" data-action="assigndone" data-id="${attr(a.id)}" style="width:26px;height:26px;font-size:12px">✓</button></div>`; }).join('')
        : `<div class="empty" style="padding:18px"><div>No academic deadlines. Add assignments & exams.</div></div>`}
    </div>
  </div>

  ${state.subjects.length? subjRows : `<div class="card"><div class="empty"><div class="big"></div><div class="t">No subjects yet</div><div>Add your subjects and track topic-by-topic progress.</div><button class="btn primary" data-action="addsubject" style="margin-top:12px">${ic('plus')}Add a subject</button></div></div>`}`;
};

/* ============================================================
   VIEW: REVIEW (week / month + records + you-vs-you)
   ============================================================ */
VIEWS.review = function(){
  const mode=ui.reviewMode;
  return `<div class="page-head"><div><h2>Reviews</h2><div class="lede">Zoom out. Compare yourself to your past self, not to anyone else.</div></div>
    <div class="segmented"><button data-action="revmode" data-m="week" class="${mode==='week'?'active':''}">Weekly</button><button data-action="revmode" data-m="month" class="${mode==='month'?'active':''}">Monthly</button><button data-action="revmode" data-m="reset" class="${mode==='reset'?'active':''}">Weekly Reset</button><button data-action="revmode" data-m="records" class="${mode==='records'?'active':''}">Records</button></div></div>
    ${mode==='week'?reviewWeek():mode==='month'?reviewMonth():mode==='reset'?reviewReset():reviewRecords()}`;
};
function insightsFor(a,b, prev){
  const out=[]; const r=rangeStats(a,b);
  // completion vs prev
  if(prev){ const rp=rangeStats(prev.a, prev.b); if(rp.planned>0 && r.planned>0){ const diff=Math.round((r.pct-rp.pct)*100); if(Math.abs(diff)>=3) out.push(`Task completion ${diff>0?'improved':'dropped'} <b>${Math.abs(diff)}%</b> vs the previous period.`); }
    if(r.studyMin-rp.studyMin!==0 && (r.studyMin>0||rp.studyMin>0)) out.push(`Study time ${r.studyMin>=rp.studyMin?'up':'down'} <b>${fmtMin(Math.abs(r.studyMin-rp.studyMin))}</b> vs before.`); }
  // best time of day for completed academic tasks
  const hours=[]; for(let d=new Date(a); d<=b; d=addDays(d,1)){ (getDay(keyOf(d)).tasks||[]).forEach(t=>{ if(t.done && t.doneAt && t.category==='academics'){ hours.push(new Date(t.doneAt).getHours()); } }); }
  if(hours.length>=3){ const avg=Math.round(hours.reduce((x,y)=>x+y,0)/hours.length); out.push(`You complete most study tasks around <b>${avg}:00</b>. Protect that window.`); }
  // miss reasons
  const reasons={}; let missed=0; for(let d=new Date(a); d<=b; d=addDays(d,1)){ (getDay(keyOf(d)).tasks||[]).forEach(t=>{ if(!t.done && t.missReason){ reasons[t.missReason]=(reasons[t.missReason]||0)+1; missed++; } }); }
  const topR=Object.entries(reasons).sort((x,y)=>y[1]-x[1])[0];
  if(topR) out.push(`Missed tasks this period were mostly due to <b>${topR[0]}</b> (${topR[1]}×).`);
  // difficulty
  const diff={easy:[0,0],med:[0,0],hard:[0,0]}; for(let d=new Date(a); d<=b; d=addDays(d,1)){ (getDay(keyOf(d)).tasks||[]).forEach(t=>{ if(t.difficulty&&diff[t.difficulty]){ diff[t.difficulty][1]++; if(t.done)diff[t.difficulty][0]++; } }); }
  if(diff.hard[1]>=3){ const hp=Math.round(diff.hard[0]/diff.hard[1]*100); if(hp<60) out.push(`Only <b>${hp}%</b> of hard tasks got done — you may be avoiding difficult work. Try scheduling one first thing.`); }
  if(!out.length) out.push('Keep logging — after a few days I can spot patterns in your data.');
  return out;
}
function reviewWeek(){
  const ws=fromKey(ui.weekStart.slice(0,10)); const we=addDays(ws,6);
  const r=rangeStats(ws,we);
  const isThis=ui.weekStart.slice(0,10)===keyOf(startOfWeek(new Date()));
  // per-day
  let best=null,worst=null;
  const days=[]; for(let i=0;i<7;i++){ const d=addDays(ws,i); const k=keyOf(d); const s=dayStats(k); const sc=dayScore(k); days.push({k,d,s,sc}); if(s.planned>0||focusMinutesOn(k)>0){ if(!best||sc>best.sc)best={k,sc}; if(!worst||sc<worst.sc)worst={k,sc}; } }
  const prev={a:addDays(ws,-7), b:addDays(ws,-1)};
  const ins=insightsFor(ws,we,prev);
  return `<div class="day-nav" style="display:flex;align-items:center;gap:10px;justify-content:center;margin-bottom:16px">
      <button class="iconbtn" data-action="week" data-dir="-1">‹</button>
      <div class="chip">${MONS[ws.getMonth()]} ${ws.getDate()} – ${MONS[we.getMonth()]} ${we.getDate()}</div>
      <button class="iconbtn" data-action="week" data-dir="1" ${isThis?'disabled':''}>›</button>
      ${!isThis?`<button class="btn small" data-action="week-now">This week</button>`:''}</div>
  <div class="grid g4">
    ${wkTile(ic('bolt'),'Avg score', r.avgScore+'/100')}
    ${wkTile(ic('check'),'Completed', r.completed)}
    ${wkTile(ic('x'),'Missed', r.missed)}
    ${wkTile(ic('trend'),'Completion', r.planned?Math.round(r.pct*100)+'%':'—')}
    ${wkTile(ic('dumbbell'),'Gym', r.gym+'/'+state.settings.targets.gymPerWeek)}
    ${wkTile(ic('book'),'Study', fmtMin(r.studyMin))}
    ${wkTile(ic('target'),'Focus', fmtMin(r.focusMin))}
    ${wkTile(ic('alert'),'Interruptions', r.interruptions)}
  </div>
  <div class="grid g2" style="margin-top:16px">
    <div class="card bw best" style="background:linear-gradient(180deg,var(--c-general-soft),transparent)"><div class="card-sub" style="font-weight:700">BEST DAY</div><div style="font-size:18px;font-weight:750;margin-top:5px">${best?fmtLong(best.k):'—'}</div><div class="card-sub">${best?best.sc+'/100 score':'No data'}</div></div>
    <div class="card" style="background:linear-gradient(180deg,rgba(239,95,86,.1),transparent)"><div class="card-sub" style="font-weight:700">TOUGHEST DAY</div><div style="font-size:18px;font-weight:750;margin-top:5px">${worst?fmtLong(worst.k):'—'}</div><div class="card-sub">${worst?worst.sc+'/100 score':'No data'}</div></div>
  </div>
  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Daily score</h3><span class="card-sub">This week</span></div><div class="chart-wrap">${barsChart(days.map(d=>({label:DOW[(d.d.getDay()+6)%7], val:d.sc, max:100, tip:`<div class='th'>${fmtLong(d.k)}</div><div class='tr'><span>Score</span><b>${d.sc}</b></div><div class='tr'><span>Tasks</span><b>${d.s.completed}/${d.s.planned}</b></div>`, strong:isToday(d.k)})),{valFmt:v=>v})}</div></div>
  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Insights</h3><span class="card-sub">from your data</span></div>${ins.map(i=>`<div class="insight">${i}</div>`).join('')}</div>
  ${faithSection(ws,we)}`;
}
function wkTile(e,l,v){ return `<div class="stat"><div class="k">${e} ${l}</div><div class="v">${v}</div></div>`; }
function reviewMonth(){
  const {y,m}=ui.monthRef; const a=new Date(y,m,1), b=new Date(y,m+1,0); const bb=b>new Date()?new Date():b;
  const r=rangeStats(a,bb);
  const prevA=new Date(y,m-1,1), prevB=new Date(y,m,0);
  const rp=rangeStats(prevA,prevB);
  const isThis=(y===new Date().getFullYear()&&m===new Date().getMonth());
  const days=new Date(y,m+1,0).getDate();
  const dayScores=[]; for(let d=1; d<=days; d++){ const k=keyOf(new Date(y,m,d)); dayScores.push({label:''+d, val:isFuture(k)?0:dayScore(k), max:100, tip:`<div class='th'>${fmtLong(k)}</div><div class='tr'><span>Score</span><b>${isFuture(k)?'—':dayScore(k)}</b></div>`, strong:isToday(k)}); }
  const cmp=(cur,prev,unit,inv)=>{ const d=cur-prev; const sign=d>0?'+':''; const good=inv?d<0:d>0; return `<span style="color:${d===0?'var(--muted)':good?'var(--good)':'var(--bad)'};font-weight:700">${sign}${unit==='min'?fmtMin(Math.abs(d))*1?(d<0?'-':'+')+fmtMin(Math.abs(d)):'0':d}${unit==='%'?'%':unit==='min'?'':''}</span>`; };
  return `<div class="day-nav" style="display:flex;align-items:center;gap:10px;justify-content:center;margin-bottom:16px">
      <button class="iconbtn" data-action="month" data-dir="-1">‹</button><div class="chip">${MON[m]} ${y}</div>
      <button class="iconbtn" data-action="month" data-dir="1" ${isThis?'disabled':''}>›</button></div>
  <div class="card"><div class="card-head"><h3>${MON[m]} report</h3><span class="card-sub">You vs your previous month</span></div>
    <div class="grid g4">
      ${cmpTile(ic('check'),'Tasks', r.completed+'/'+r.planned, r.completed-rp.completed)}
      ${cmpTile(ic('trend'),'Completion', (r.planned?Math.round(r.pct*100):0)+'%', Math.round((r.pct-rp.pct)*100),'%')}
      ${cmpTile(ic('dumbbell'),'Gym', r.gym, r.gym-rp.gym)}
      ${cmpTile(ic('book'),'Study', fmtMin(r.studyMin), r.studyMin-rp.studyMin,'min')}
      ${cmpTile(ic('target'),'Focus', fmtMin(r.focusMin), r.focusMin-rp.focusMin,'min')}
      ${cmpTile(ic('flame'),'Focus sess.', r.fsessions, r.fsessions-rp.fsessions)}
      ${cmpTile(ic('bolt'),'Avg score', r.avgScore, r.avgScore-rp.avgScore)}
      ${cmpTile(ic('star'),'Perfect days', r.perfect, r.perfect-rp.perfect)}
    </div>
  </div>
  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Daily score</h3><span class="card-sub">${MON[m]}</span></div><div class="chart-wrap">${barsChart(dayScores,{valFmt:v=>'',showVal:false})}</div></div>
  <div class="card" style="margin-top:16px"><div class="card-head"><h3>${MON[m]} insights</h3></div>${insightsFor(a,bb,{a:prevA,b:prevB}).map(i=>`<div class="insight">${i}</div>`).join('')}</div>
  ${faithSection(a,bb)}
  <div class="grid g2" style="margin-top:16px">${difficultyCard(a,bb)}${timeCard(a,bb)}</div>
  <div style="margin-top:16px">${expenseCard(a,bb)}</div>`;
}
function cmpTile(e,l,v,d,unit){ const good=d>0; const col=d===0?'var(--muted)':good?'var(--good)':'var(--bad)'; const dt=d===0?'—':(d>0?'+':'')+(unit==='min'?(d<0?'-':'')+fmtMin(Math.abs(d)):d)+(unit==='%'?'%':''); return `<div class="stat"><div class="k">${e} ${l}</div><div class="v" style="font-size:22px">${v}</div><div class="foot" style="color:${col};font-weight:700">${dt} vs last</div></div>`; }
function reviewRecords(){
  const recs=computeRecords();
  return `<div class="card"><div class="card-head"><h3>Personal records</h3><span class="card-sub">Things to beat</span></div>
    <div class="grid g3">
    ${recTile(ic('flame'),'Longest streak', recs.longestStreak+' days')}
    ${recTile(ic('dumbbell'),'Longest gym streak', recs.gymStreak+' days')}
    ${recTile(ic('book'),'Longest study streak', recs.studyStreak+' days')}
    ${recTile(ic('target'),'Longest focus session', fmtMin(recs.longestFocus))}
    ${recTile(ic('bolt'),'Highest daily score', recs.bestScore+'/100')}
    ${recTile(ic('check'),'Most tasks in a day', recs.mostTasks)}
    ${recTile(ic('bookOpen'),'Most study in a week', fmtMin(recs.mostStudyWeek))}
    ${recTile(ic('star'),'Most productive day', recs.bestDay?fmtShortK(recs.bestDay):'—')}
    ${recTile(ic('dumbbell'),'Total workouts', state.workouts.length)}
    </div></div>`;
}
function recTile(e,l,v){ return `<div class="stat"><div class="k">${e} ${l}</div><div class="v" style="font-size:24px">${v}</div></div>`; }
function computeRecords(){
  let bestScore=0,bestDay=null,mostTasks=0,longestFocus=0;
  for(const k in state.days){ const sc=dayScore(k); if(sc>bestScore){bestScore=sc;bestDay=k;} const s=dayStats(k); if(s.completed>mostTasks)mostTasks=s.completed; }
  state.focusSessions.forEach(s=>{ if((s.focusedMin||0)>longestFocus)longestFocus=s.focusedMin; });
  // most study in a week: scan weeks
  let mostStudyWeek=0; const start=fromKey(state.profile.startDate); let w=startOfWeek(start); const today=new Date();
  while(w<=today){ const m=studyMinutesRange(w, addDays(w,6)); if(m>mostStudyWeek)mostStudyWeek=m; w=addDays(w,7); }
  return {longestStreak:longestStreak(), gymStreak:longestStreakOf(gymDay), studyStreak:longestStreakOf(studyDayFlag), longestFocus, bestScore, bestDay, mostTasks, mostStudyWeek};
}

/* ============================================================
   VIEW: CALENDAR (month + year heatmap)
   ============================================================ */
VIEWS.calendar = function(){
  return `<div class="page-head"><div><h2>Calendar</h2><div class="lede">Your tasks, exams, assignments, meetings & deadlines — colour-coded by type.</div></div>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button class="btn small primary" data-action="addevent" data-type="exam" data-date="${todayKey()}">${ic('plus')} Add event</button><div class="segmented"><button data-action="calmode" data-m="month" class="${ui.calMode==='month'?'active':''}">Month</button><button data-action="calmode" data-m="year" class="${ui.calMode==='year'?'active':''}">Journey</button></div></div></div>
    ${examsAssignmentsCard()}
    ${ui.calMode==='month'?calMonth():calYear()}`;
};
function eventRow(a){ const days=daysBetween(todayKey(),a.deadline); const et=evType(a.atype);
  return `<div class="dl" data-action="editevent" data-id="${attr(a.id)}" style="cursor:pointer"><span class="lp" style="background:${et.color}"></span><span class="dtx">${ic(et.icon)} ${esc(a.title)} <span class="tag" style="background:${et.color}22;color:${et.color}">${et.label}</span>${a.time?` <span class="tag">${esc(a.time)}</span>`:''}</span><span class="dwhen" style="color:${dlColor(days)}">${fmtShortK(a.deadline)} · ${dlText(a.deadline)}</span><button class="iconbtn" data-action="assigndone" data-id="${attr(a.id)}" style="width:26px;height:26px" title="Mark done">${ic('check')}</button></div>`; }
/* Compact month calendar for the Home page — dots = events (by type) / tasks. */
function miniCalendar(){
  const now=new Date(); const y=now.getFullYear(), m=now.getMonth();
  const first=new Date(y,m,1); const off=(first.getDay()+6)%7; const days=new Date(y,m+1,0).getDate();
  let cells=DOW.map(d=>`<div class="mc-dow">${d[0]}</div>`).join('');
  for(let i=0;i<off;i++) cells+='<div class="mc-cell blank"></div>';
  for(let d=1;d<=days;d++){ const k=keyOf(new Date(y,m,d)); const evs=deadlinesOn(k); const s=dayStats(k);
    let dots=evs.slice(0,3).map(a=>`<i style="background:${evType(a.atype).color}"></i>`).join('');
    if(!dots && s.planned>0) dots=`<i style="background:var(--muted)"></i>`;
    cells+=`<div class="mc-cell ${isToday(k)?'today':''}" data-action="daymodal" data-key="${k}"><span>${d}</span><div class="mc-dots">${dots}</div></div>`; }
  const up=state.assignments.filter(a=>!a.done && a.deadline && a.deadline>=todayKey()).sort((a,b)=>a.deadline<b.deadline?-1:1).slice(0,3);
  const upList = up.length? up.map(a=>{ const days=daysBetween(todayKey(),a.deadline); const et=evType(a.atype); return `<div class="mc-up" data-action="editevent" data-id="${attr(a.id)}"><span class="lp" style="background:${et.color}"></span><span class="mc-up-t">${esc(a.title)}</span><span class="mc-up-d" style="color:${dlColor(days)}">${dlText(a.deadline)}</span></div>`; }).join('') : `<div class="mc-up" style="color:var(--muted);cursor:default">Nothing coming up — tap a day to add.</div>`;
  return `<div class="card"><div class="card-head"><h3>${ic('calendar')} ${MON[m]} ${y}</h3><button class="btn small" data-action="nav" data-view="calendar">Full calendar</button></div>
    <div class="mc-grid">${cells}</div>
    <div class="mc-uplist">${upList}</div>
  </div>`;
}
function examsAssignmentsCard(){
  const up=state.assignments.filter(a=>!a.done && a.deadline).sort((a,b)=>a.deadline<b.deadline?-1:1);
  const acad=up.filter(a=>a.atype==='exam'||a.atype==='assignment'); const work=up.filter(a=>a.atype!=='exam'&&a.atype!=='assignment');
  return `<div class="grid g2" style="margin-bottom:16px">
    <div class="card"><div class="card-head"><h3>Exams & assignments</h3><button class="btn small" data-action="addevent" data-type="exam" data-date="${todayKey()}">${ic('plus')} Add</button></div>${acad.length?acad.map(eventRow).join(''):`<div class="empty" style="padding:16px"><div>Nothing yet. Tap Add to put an exam or assignment on your calendar.</div></div>`}</div>
    <div class="card"><div class="card-head"><h3>Meetings & deadlines</h3><button class="btn small" data-action="addevent" data-type="meeting" data-date="${todayKey()}">${ic('plus')} Add</button></div>${work.length?work.map(eventRow).join(''):`<div class="empty" style="padding:16px"><div>Add meetings, projects or deadlines here — they'll show on the calendar.</div></div>`}</div>
  </div>`;
}
function calMonth(){
  const {y,m}=ui.calRef; const first=new Date(y,m,1); const off=(first.getDay()+6)%7; const days=new Date(y,m+1,0).getDate();
  const ms=rangeStats(new Date(y,m,1), (new Date(y,m+1,0))>new Date()?new Date():new Date(y,m+1,0));
  let cells=DOW.map(d=>`<div class="heat-dow">${d}</div>`).join('');
  for(let i=0;i<off;i++) cells+=`<div class="heat-cell empty"></div>`;
  for(let d=1; d<=days; d++){ const k=keyOf(new Date(y,m,d)); const s=dayStats(k); const sc=dayScore(k); const fut=isFuture(k);
    const dls=deadlinesOn(k);
    const evDots=dls.slice(0,3).map(a=>`<i style="background:${evType(a.atype).color}"></i>`).join('');
    const taskDots=CAT_ORDER.filter(c=>s.byCat[c]&&s.byCat[c].planned>0).slice(0, Math.max(0,3-dls.length)).map(c=>`<i style="background:${CATS[c].color}"></i>`).join('');
    const marks=evDots+taskDots;
    const dlTip=dls.length?`<div class='tr'><span>On this day</span><b>${dls.map(a=>esc(a.title)).join(', ')}</b></div>`:'';
    const bg = s.planned>0||focusMinutesOn(k)>0 ? `background:${heatColor(sc/100)};border-color:transparent` : '';
    const ink = sc>=55?'color:#fff':'';
    cells+=`<div class="heat-cell ${isToday(k)?'today':''} ${fut?'future':''}" data-action="daymodal" data-key="${k}" style="${bg}" data-tip="${esc((s.planned?`<div class='th'>${fmtLong(k)}</div><div class='tr'><span>Score</span><b>${sc}</b></div><div class='tr'><span>Tasks</span><b>${s.completed}/${s.planned}</b></div>`:`<div class='th'>${fmtLong(k)}</div>`)+dlTip)}">
      <div class="hd" style="${ink}">${d}</div><div class="hm">${marks}</div><div class="hp" style="${ink}">${s.planned||focusMinutesOn(k)?sc:''}</div></div>`; }
  return `<div class="card"><div class="cal-head" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px"><button class="iconbtn" data-action="calmove" data-dir="-1">‹</button><div style="font-size:17px;font-weight:750">${MON[m]} ${y}</div><button class="iconbtn" data-action="calmove" data-dir="1">›</button></div>
    <div class="heat-month">${cells}</div>
    <div class="heat-legend"><span>Less</span><span class="sw" style="background:var(--surface-2)"></span><span class="sw" style="background:${heatColor(.25)}"></span><span class="sw" style="background:${heatColor(.5)}"></span><span class="sw" style="background:${heatColor(.75)}"></span><span class="sw" style="background:${heatColor(1)}"></span><span>More</span><span style="margin-left:auto">Dots = events & tasks (by colour)</span></div>
  </div>
  <div class="grid g4" style="margin-top:16px">${mini(ic('check'),'Tasks done',ms.completed)}${mini(ic('target'),'Focus',fmtMin(ms.focusMin))}${mini(ic('star'),'Perfect days',ms.perfect)}${mini(ic('bolt'),'Avg score',ms.avgScore)}</div>`;
}
function calYear(){
  const start=fromKey(state.profile.startDate); const year=start.getFullYear();
  let w=startOfWeek(start); const end=new Date(year,11,31);
  const weeks=[]; while(w<=end){ weeks.push(new Date(w)); w=addDays(w,7); }
  let cols=''; let monthLabels=''; let lastMonth=-1;
  weeks.forEach(wk=>{ let cells='';
    for(let i=0;i<7;i++){ const d=addDays(wk,i); const k=keyOf(d); const s=dayStats(k); const sc=dayScore(k);
      const has=s.planned>0||focusMinutesOn(k)>0; const style=has?`background:${heatColor(sc/100)}`:'';
      const dim=(d<start||isFuture(k))?'opacity:.25':'';
      cells+=`<div class="year-cell ${isToday(k)?'today':''}" style="${style};${dim}" data-action="daymodal" data-key="${k}" data-tip="${esc(has?`<div class='th'>${fmtLong(k)}</div><div class='tr'><span>Score</span><b>${sc}</b></div>`:`<div class='th'>${fmtLong(k)}</div>`)}"></div>`; }
    const mo=wk.getMonth(); monthLabels+=`<span style="width:16px">${mo!==lastMonth?MONS[mo]:''}</span>`; lastMonth=mo;
    cols+=`<div class="year-col">${cells}</div>`; });
  const r=rangeStats(start, new Date()>end?end:new Date());
  return `<div class="card"><div class="card-head"><h3>Your journey · ${year}</h3><span class="card-sub">Sep → Dec</span></div>
    <div class="year-scroll"><div class="year-months">${monthLabels}</div><div class="year-grid">${cols}</div></div>
    <div class="heat-legend"><span>Less</span><span class="sw" style="background:var(--surface-2)"></span><span class="sw" style="background:${heatColor(.35)}"></span><span class="sw" style="background:${heatColor(.7)}"></span><span class="sw" style="background:${heatColor(1)}"></span><span>More</span></div></div>
  <div class="grid g4" style="margin-top:16px">${mini(ic('check'),'Tasks',r.completed)}${mini(ic('target'),'Focus',fmtMin(r.focusMin))}${mini(ic('flame'),'Best streak',longestStreak()+'d')}${mini(ic('bolt'),'Avg score',r.avgScore)}</div>`;
}

/* ============================================================
   VIEW: FINANCES — income · spending · monthly budget
   ============================================================ */
function curr(){ return (state.settings.finance&&state.settings.finance.currency)||'₹'; }
function money(n){ n=Math.round(+n||0); return curr()+n.toLocaleString(); }
function sumIncome(a,b){ return state.income.filter(e=>e.date>=keyOf(a)&&e.date<=keyOf(b)).reduce((s,e)=>s+(+e.amount||0),0); }
function sumExpense(a,b){ return state.expenses.filter(e=>e.date>=keyOf(a)&&e.date<=keyOf(b)).reduce((s,e)=>s+(+e.amount||0),0); }

/* ============================================================
   FITNESS & NUTRITION (only when settings.fitness.enabled)
   Offline calorie estimation from a built-in food table (Indian + common),
   BMI/BMR/TDEE math, weight tracking, deficit plan. All estimates are editable.
   ============================================================ */
/* Built-in food table. cal = kcal per typical Indian serving; p/c/f = grams; serv = serving note.
   Order matters: composite plates and multi-word dishes come first so they match before their
   single-word parts (e.g. "idli sambar" and "masala dosa" before "idli"/"dosa"); generic staples
   (rice, dal, roti, curd…) come last. Calories are calibrated; macros are approximate. */
function mkFood(n,cal,p,c,fat,serv,kw){ return {n,cal,p,c,f:fat,serv,kw:[n.toLowerCase()].concat(kw?kw.split('|'):[])}; }
const FOOD_DB = [
  /* ---- COMPOSITE PLATES (match before their parts) ---- */
  mkFood('Idli Sambar',235,8,40,5,'2 idli + sambar','idli sambhar|idly sambar|idli with sambar'),
  mkFood('Idli Vada',300,9,44,10,'idli + vada + sambar','idli vada sambar'),
  mkFood('Dosa Sambar',265,7,40,9,'dosa + sambar','dosa with sambar'),
  mkFood('Chole Bhature',650,16,80,30,'2 bhature + chole','chole bhatura|chhole bhature|chana bhatura'),
  mkFood('Rajma Chawal',410,14,62,10,'rajma + rice','rajma rice|rajma chaawal'),
  mkFood('Dal Chawal',350,12,58,7,'dal + rice','dal rice|daal chawal|dal chaawal'),
  mkFood('Kadhi Chawal',380,10,60,10,'kadhi + rice','kadhi rice'),
  mkFood('Chole Chawal',420,13,64,11,'chole rice|chana chawal'),
  mkFood('Sambar Rice',300,8,50,7,'sambar + rice','sambar rice|sambhar rice'),
  mkFood('Rasam Rice',260,6,46,6,'rasam + rice'),
  mkFood('Poori Bhaji',400,8,52,18,'2 poori + aloo bhaji','puri bhaji|poori sabji'),
  mkFood('Roti Sabzi',300,10,45,9,'2 roti + sabzi','roti sabji|chapati sabzi'),
  /* ---- SOUTH INDIAN ---- */
  mkFood('Masala Dosa',290,6,40,12,'1 dosa','masaladosa'),
  mkFood('Rava Dosa',205,4,28,8,'1 dosa'),
  mkFood('Onion Uttapam',230,6,34,8,'1 uttapam','uthappam|uttappam|utappam'),
  mkFood('Set Dosa',220,5,34,7,'2 pc'),
  mkFood('Plain Dosa',133,3,18,5,'1 dosa','dosa|dose|dosai'),
  mkFood('Medu Vada',97,3,10,5,'1 pc','vada|vadai|medhu vada'),
  mkFood('Dahi Vada',180,5,22,8,'2 pc','dahi bhalla'),
  mkFood('Ven Pongal',280,7,38,10,'1 bowl','pongal'),
  mkFood('Lemon Rice',280,5,48,8,'1 bowl','chitranna'),
  mkFood('Curd Rice',250,7,38,7,'1 bowl','thayir sadam|dahi rice'),
  mkFood('Tamarind Rice',300,5,52,8,'1 bowl','puliyogare|pulihora'),
  mkFood('Bisi Bele Bath',320,9,48,10,'1 bowl','bisibelebath|bisi bele'),
  mkFood('Coconut Chutney',90,1,3,8,'2 tbsp','nariyal chutney'),
  mkFood('Sambar',120,5,16,3.5,'1 katori','sambhar|saaru'),
  mkFood('Rasam',65,2,9,2,'1 katori','charu'),
  mkFood('Appam',120,2,22,2,'1 pc','aappam'),
  mkFood('Idiyappam',170,4,34,2,'1 serving','string hoppers'),
  mkFood('Puttu',210,5,40,3,'1 serving'),
  mkFood('Pesarattu',150,6,20,4,'1 pc'),
  mkFood('Filter Coffee',90,3,10,4,'1 cup','south indian coffee|kaapi'),
  mkFood('Idli',58,2,12,0.4,'1 pc','idly|iddli'),
  /* ---- NORTH INDIAN BREADS ---- */
  mkFood('Aloo Paratha',290,6,36,13,'1 paratha','alu paratha|aloo parantha'),
  mkFood('Gobi Paratha',270,6,34,12,'1 paratha'),
  mkFood('Paneer Paratha',300,10,34,13,'1 paratha'),
  mkFood('Lachha Paratha',280,5,36,12,'1 paratha','laccha paratha'),
  mkFood('Plain Paratha',230,5,30,10,'1 paratha','paratha|parantha|parotta'),
  mkFood('Butter Naan',300,8,45,10,'1 naan'),
  mkFood('Garlic Naan',310,8,46,10,'1 naan'),
  mkFood('Naan',260,8,44,6,'1 naan'),
  mkFood('Tandoori Roti',120,4,24,1.5,'1 roti'),
  mkFood('Missi Roti',160,5,26,4,'1 roti'),
  mkFood('Kulcha',200,5,34,5,'1 pc'),
  mkFood('Bhatura',300,6,42,12,'1 pc','bhatoora'),
  mkFood('Phulka',70,2.5,14,0.8,'1 pc'),
  mkFood('Roti',90,3,18,1,'1 roti','chapati|chapathi|chappati|rotli'),
  mkFood('Poori',85,1.5,10,4.5,'1 pc fried','puri'),
  /* ---- DALS & CURRIES (VEG) ---- */
  mkFood('Dal Makhani',230,9,20,12,'1 katori','daal makhani|dal makhni'),
  mkFood('Dal Tadka',150,9,18,5,'1 katori','dal fry|dal|daal|lentil|toor dal|moong dal'),
  mkFood('Rajma',210,9,28,6,'1 katori','kidney beans'),
  mkFood('Chole',220,9,30,7,'1 katori','chana masala|chhole|chickpea curry'),
  mkFood('Chana',180,8,24,5,'1 katori','kala chana|black chana'),
  mkFood('Kadhi',180,6,18,9,'1 katori','kadi|kadhi pakora'),
  mkFood('Paneer Butter Masala',300,12,12,22,'1 katori','paneer makhani'),
  mkFood('Shahi Paneer',310,12,14,22,'1 katori'),
  mkFood('Kadai Paneer',280,13,12,19,'1 katori','karahi paneer'),
  mkFood('Palak Paneer',250,12,10,18,'1 katori'),
  mkFood('Matar Paneer',260,11,14,17,'1 katori','mutter paneer'),
  mkFood('Malai Kofta',330,8,22,23,'1 katori'),
  mkFood('Paneer Tikka',250,14,8,17,'4 pc'),
  mkFood('Aloo Gobi',160,4,20,7,'1 katori','alu gobi'),
  mkFood('Bhindi Masala',160,3,16,9,'1 katori','okra|bhindi fry'),
  mkFood('Baingan Bharta',150,3,14,9,'1 katori','baigan bharta|brinjal'),
  mkFood('Aloo Matar',170,5,24,6,'1 katori','alu matar'),
  mkFood('Jeera Aloo',180,3,26,7,'1 katori'),
  mkFood('Dum Aloo',230,4,28,11,'1 katori'),
  mkFood('Mixed Veg',150,4,18,7,'1 katori','mix veg|veg sabzi|sabzi|sabji'),
  mkFood('Veg Kurma',200,5,20,11,'1 katori','kurma|korma'),
  mkFood('Palak Saag',140,5,12,8,'1 katori','saag|palak'),
  mkFood('Raita',90,3,8,5,'1 katori','boondi raita|veg raita'),
  mkFood('Papad',40,2,6,1,'1 pc','papadum|appalam'),
  mkFood('Pickle',30,0,3,2,'1 tbsp','achar'),
  /* ---- RICE DISHES ---- */
  mkFood('Chicken Biryani',480,20,55,16,'1 plate','murgh biryani'),
  mkFood('Mutton Biryani',550,24,56,22,'1 plate','gosht biryani'),
  mkFood('Egg Biryani',400,15,56,12,'1 plate'),
  mkFood('Hyderabadi Biryani',500,20,58,18,'1 plate'),
  mkFood('Veg Biryani',350,8,55,11,'1 plate','vegetable biryani|biryani|biriyani|briyani'),
  mkFood('Chicken Fried Rice',290,14,42,8,'1 plate'),
  mkFood('Veg Fried Rice',250,6,42,7,'1 plate','fried rice'),
  mkFood('Jeera Rice',240,5,46,5,'1 cup'),
  mkFood('Veg Pulao',250,6,44,6,'1 cup','pulao|pulav|peas pulao'),
  mkFood('Dal Khichdi',250,9,40,6,'1 bowl','khichdi|khichadi'),
  mkFood('Plain Rice',205,4,45,0.5,'1 cup cooked','rice|steamed rice|white rice|chawal|cooked rice|boiled rice'),
  /* ---- STREET FOOD / CHAAT ---- */
  mkFood('Pani Puri',150,3,28,3,'6 pc','golgappa|gol gappa|puchka|gupchup'),
  mkFood('Bhel Puri',220,5,38,6,'1 plate','bhelpuri'),
  mkFood('Sev Puri',250,5,36,10,'1 plate'),
  mkFood('Dahi Puri',280,6,38,11,'1 plate'),
  mkFood('Vada Pav',290,7,40,12,'1 pc','wada pav'),
  mkFood('Pav Bhaji',400,9,50,18,'1 plate','paav bhaji'),
  mkFood('Misal Pav',400,12,48,17,'1 plate'),
  mkFood('Dabeli',220,4,32,9,'1 pc'),
  mkFood('Samosa',130,3,17,6,'1 pc','singara'),
  mkFood('Kachori',190,4,22,10,'1 pc','kachauri'),
  mkFood('Aloo Tikki',150,3,22,6,'1 pc','alu tikki'),
  mkFood('Bread Pakora',180,4,20,9,'1 pc'),
  mkFood('Pakora',230,6,22,13,'1 plate','pakoda|bhaji|bhajji|bhajiya|fritters'),
  mkFood('Dhokla',160,6,24,4,'2 pc'),
  mkFood('Khandvi',120,4,12,6,'4 pc'),
  mkFood('Momos',250,8,35,8,'6 pc steamed','momo|dumpling'),
  mkFood('Fried Momos',350,9,38,16,'6 pc'),
  mkFood('Spring Roll',150,3,18,7,'1 pc'),
  mkFood('Veg Frankie',300,7,42,11,'1 roll','frankie|kathi roll|veg roll'),
  mkFood('Egg Roll',330,12,38,14,'1 roll'),
  mkFood('Chicken Roll',360,16,38,15,'1 roll'),
  mkFood('Cutlet',120,3,14,6,'1 pc','veg cutlet'),
  /* ---- SNACKS / BREAKFAST ---- */
  mkFood('Poha',250,5,45,6,'1 bowl','pohe|aval'),
  mkFood('Upma',250,6,40,8,'1 bowl','uppma|uppittu'),
  mkFood('Sabudana Khichdi',300,5,48,10,'1 bowl','sabudana|sago khichdi'),
  mkFood('Thepla',120,3,18,4,'1 pc'),
  mkFood('Besan Chilla',120,6,12,5,'1 pc','chilla|cheela|besan cheela'),
  mkFood('Maggi',350,7,50,13,'1 pack','maggie'),
  mkFood('Hakka Noodles',350,8,54,11,'1 plate','noodles|chowmein|chow mein|veg noodles'),
  mkFood('Veg Manchurian',300,6,38,14,'1 plate','manchurian|gobi manchurian'),
  mkFood('Chilli Paneer',350,14,22,22,'1 plate'),
  mkFood('Chilli Chicken',380,22,20,24,'1 plate'),
  mkFood('Club Sandwich',380,12,42,18,'1 pc'),
  mkFood('Grilled Cheese Sandwich',320,10,34,16,'1 pc','cheese sandwich|grilled sandwich'),
  mkFood('Veg Sandwich',250,7,36,8,'1 pc','sandwich'),
  mkFood('Butter Toast',120,3,16,5,'1 slice'),
  mkFood('Bread Butter',230,6,30,9,'2 slices'),
  mkFood('Toast',70,2,13,1,'1 slice','bread slice|bread'),
  /* ---- EGGS ---- */
  mkFood('Egg Bhurji',220,13,4,16,'2 egg'),
  mkFood('Omelette',200,12,2,15,'2 egg','omlette|omelet|omlet'),
  mkFood('Scrambled Eggs',200,13,2,15,'2 egg'),
  mkFood('Boiled Egg',78,6,0.6,5,'1 pc','egg|anda|ande'),
  mkFood('Fried Egg',90,6,0.5,7,'1 pc','half fry|sunny side up'),
  /* ---- OATS / CEREALS ---- */
  mkFood('Masala Oats',200,7,30,5,'1 bowl'),
  mkFood('Oats',160,6,27,3,'1 bowl','oatmeal|oat'),
  mkFood('Muesli',230,6,38,6,'1 bowl'),
  mkFood('Cornflakes',200,6,34,4,'1 bowl with milk','corn flakes|cereal|chocos'),
  mkFood('Daliya',180,6,34,3,'1 bowl','dalia|broken wheat'),
  /* ---- SWEETS ---- */
  mkFood('Gulab Jamun',150,2,25,5,'1 pc','gulabjamun'),
  mkFood('Rasgulla',125,3,25,1.5,'1 pc','rosogolla'),
  mkFood('Rasmalai',185,5,22,8,'1 pc','ras malai'),
  mkFood('Jalebi',150,1,30,4,'1 pc','jilebi'),
  mkFood('Imarti',160,2,30,4,'1 pc'),
  mkFood('Besan Laddu',180,4,20,9,'1 pc','besan ladoo'),
  mkFood('Motichoor Laddu',170,2,24,8,'1 pc','motichur laddu|boondi laddu'),
  mkFood('Rava Laddu',150,2,22,6,'1 pc','rava ladoo'),
  mkFood('Laddu',180,3,22,9,'1 pc','ladoo'),
  mkFood('Kaju Katli',90,1.5,10,5,'1 pc','kaju barfi'),
  mkFood('Barfi',150,3,18,7,'1 pc','burfi'),
  mkFood('Gajar Halwa',300,4,40,14,'1 katori','carrot halwa|gajar ka halwa'),
  mkFood('Sooji Halwa',280,4,42,11,'1 katori','suji halwa|rava halwa'),
  mkFood('Moong Dal Halwa',350,6,40,18,'1 katori'),
  mkFood('Halwa',290,4,40,13,'1 katori'),
  mkFood('Kheer',200,6,32,6,'1 katori','payasam|payesh'),
  mkFood('Sevaiyan',230,6,36,7,'1 katori','seviyan|vermicelli kheer'),
  mkFood('Mysore Pak',180,2,20,10,'1 pc'),
  mkFood('Soan Papdi',110,1,16,5,'1 pc','son papdi'),
  mkFood('Peda',100,2,14,4,'1 pc'),
  mkFood('Sandesh',110,4,14,4,'1 pc','sondesh'),
  mkFood('Modak',120,2,20,4,'1 pc'),
  mkFood('Kulfi',180,4,20,9,'1 pc'),
  mkFood('Ice Cream',140,3,18,6,'1 scoop','icecream'),
  mkFood('Cake',350,5,45,17,'1 slice','pastry'),
  mkFood('Brownie',250,4,32,13,'1 pc'),
  mkFood('Donut',250,4,30,13,'1 pc','doughnut'),
  /* ---- BEVERAGES ---- */
  mkFood('Masala Chai',90,2,12,3,'1 cup','chai|tea|masala tea|cutting chai'),
  mkFood('Green Tea',2,0,0.3,0,'1 cup'),
  mkFood('Black Coffee',5,0.3,0.5,0,'1 cup'),
  mkFood('Cold Coffee',200,6,28,7,'1 glass'),
  mkFood('Cappuccino',120,6,12,5,'1 cup','latte|coffee'),
  mkFood('Mango Lassi',250,6,40,7,'1 glass'),
  mkFood('Sweet Lassi',220,6,30,8,'1 glass','lassi'),
  mkFood('Buttermilk',60,3,6,2,'1 glass','chaas|chhaas|chaach|mattha'),
  mkFood('Badam Milk',200,7,26,8,'1 glass'),
  mkFood('Milk',120,6,10,6,'1 glass','doodh|dudh'),
  mkFood('Coconut Water',45,0.5,9,0,'1 glass','nariyal pani'),
  mkFood('Nimbu Pani',90,0,22,0,'1 glass','lemon water|lemonade|shikanji'),
  mkFood('Orange Juice',110,1,26,0,'1 glass'),
  mkFood('Mango Juice',150,0.5,36,0,'1 glass'),
  mkFood('Fruit Juice',120,0.5,28,0,'1 glass','juice|mixed juice'),
  mkFood('Sugarcane Juice',180,0,44,0,'1 glass','ganne ka ras'),
  mkFood('Soft Drink',140,0,39,0,'1 can','cold drink|coke|pepsi|soda|thums up|sprite'),
  mkFood('Protein Shake',120,24,3,2,'1 scoop','whey|whey protein|protein'),
  mkFood('Banana Shake',220,6,38,5,'1 glass'),
  mkFood('Mango Shake',250,6,44,6,'1 glass'),
  mkFood('Milkshake',300,8,42,11,'1 glass','shake'),
  /* ---- NON-VEG MAINS ---- */
  mkFood('Butter Chicken',320,20,10,22,'1 katori','murgh makhani|chicken makhani'),
  mkFood('Chicken Curry',240,22,6,14,'1 katori','chicken gravy|chicken masala'),
  mkFood('Chicken Tikka',220,30,4,9,'4 pc'),
  mkFood('Tandoori Chicken',280,34,3,15,'2 pc'),
  mkFood('Chicken 65',300,24,12,18,'1 plate','chicken sixty five'),
  mkFood('Fried Chicken',400,25,20,25,'2 pc'),
  mkFood('Chicken Lollipop',350,22,14,22,'4 pc'),
  mkFood('Grilled Chicken',165,31,0,3.6,'100 g','chicken breast|grilled chicken breast'),
  mkFood('Chicken Kebab',200,22,6,10,'2 pc','seekh kebab|chicken seekh'),
  mkFood('Fish Curry',200,20,6,11,'1 katori'),
  mkFood('Fish Fry',220,22,6,12,'1 pc','fried fish'),
  mkFood('Prawns Curry',180,20,6,9,'1 katori','prawn curry|jhinga'),
  mkFood('Prawns Fry',200,22,5,11,'1 plate','prawn fry|shrimp'),
  mkFood('Mutton Curry',300,22,6,20,'1 katori','mutton gravy|lamb curry|gosht'),
  mkFood('Rogan Josh',330,22,8,22,'1 katori','mutton rogan josh'),
  mkFood('Keema',280,20,8,19,'1 katori','kheema|mutton keema'),
  mkFood('Egg Curry',240,13,8,17,'2 egg'),
  mkFood('Fish',200,20,0,11,'100 g','grilled fish'),
  mkFood('Chicken',200,25,2,10,'100 g','chicken piece'),
  mkFood('Mutton',250,21,0,18,'100 g','lamb'),
  /* ---- FRUITS ---- */
  mkFood('Apple',95,0.5,25,0.3,'1 medium','seb'),
  mkFood('Banana',105,1,27,0.4,'1 medium','kela'),
  mkFood('Orange',62,1,15,0.2,'1 medium','santra'),
  mkFood('Mango',150,1,38,0.6,'1 medium','aam'),
  mkFood('Grapes',100,1,27,0.3,'1 cup','angoor'),
  mkFood('Watermelon',45,1,11,0.2,'1 cup','tarbooz'),
  mkFood('Papaya',55,0.9,14,0.2,'1 cup','papita'),
  mkFood('Guava',45,1.6,11,0.6,'1 medium','amrood'),
  mkFood('Pomegranate',105,2,26,1,'1 medium','anar'),
  mkFood('Pineapple',80,0.9,21,0.2,'1 cup','ananas'),
  mkFood('Chikoo',95,0.7,24,0.3,'1 medium','sapota|sapodilla'),
  mkFood('Pear',100,0.6,27,0.2,'1 medium','nashpati'),
  mkFood('Dates',60,0.5,16,0,'3 pc','khajoor'),
  mkFood('Strawberries',50,1,12,0.5,'1 cup'),
  /* ---- NUTS / DRY FRUITS ---- */
  mkFood('Almonds',70,3,2,6,'10 pc','badam'),
  mkFood('Cashew',90,3,5,7,'10 pc','kaju|cashews'),
  mkFood('Walnuts',100,2.3,2,10,'4 halves','akhrot'),
  mkFood('Peanuts',170,7,5,14,'30 g','moongfali|groundnut'),
  mkFood('Peanut Butter',95,4,3,8,'1 tbsp'),
  mkFood('Pistachios',80,3,4,6,'20 pc','pista'),
  mkFood('Mixed Nuts',170,5,6,14,'30 g','trail mix'),
  mkFood('Raisins',90,0.8,22,0.1,'30 g','kishmish'),
  /* ---- WESTERN / FAST FOOD ---- */
  mkFood('Pizza',285,12,36,10,'1 slice'),
  mkFood('Chicken Burger',400,20,38,18,'1 pc'),
  mkFood('Cheese Burger',400,18,38,19,'1 pc','cheeseburger'),
  mkFood('Veg Burger',300,9,40,11,'1 pc','burger|aloo tikki burger'),
  mkFood('French Fries',320,4,42,15,'1 medium','fries|finger chips'),
  mkFood('Pasta',320,10,44,11,'1 plate','white sauce pasta|red sauce pasta|penne'),
  mkFood('Mac and Cheese',350,12,40,15,'1 bowl','mac n cheese'),
  mkFood('Garlic Bread',200,6,28,7,'2 pc'),
  mkFood('Hot Dog',290,10,26,15,'1 pc'),
  mkFood('Shawarma',350,18,35,14,'1 roll','shawerma|chicken shawarma'),
  mkFood('Tacos',170,6,18,8,'1 pc','taco'),
  mkFood('Nachos',350,7,38,18,'1 plate'),
  mkFood('Pancakes',350,8,52,12,'2 pc','pancake'),
  mkFood('Waffle',300,6,42,12,'1 pc'),
  mkFood('Croissant',230,5,26,12,'1 pc'),
  mkFood('Muffin',260,4,36,11,'1 pc'),
  /* ---- SOUPS / SALADS ---- */
  mkFood('Sweet Corn Soup',120,4,22,2,'1 bowl'),
  mkFood('Manchow Soup',130,4,18,4,'1 bowl'),
  mkFood('Chicken Soup',110,8,8,5,'1 bowl'),
  mkFood('Tomato Soup',100,3,16,3,'1 bowl'),
  mkFood('Veg Soup',90,3,14,2,'1 bowl','soup'),
  mkFood('Caesar Salad',190,8,10,13,'1 bowl'),
  mkFood('Fruit Salad',120,2,28,1,'1 bowl'),
  mkFood('Green Salad',80,3,12,2,'1 bowl','salad|veg salad'),
  /* ---- STAPLES / EXTRAS ---- */
  mkFood('Paneer',130,9,2,9,'50 g','cottage cheese'),
  mkFood('Tofu',80,9,2,5,'100 g'),
  mkFood('Greek Yogurt',130,17,6,4,'1 cup'),
  mkFood('Hung Curd',110,8,7,6,'1 katori'),
  mkFood('Curd',95,5,7,5,'1 katori','dahi|yogurt|yoghurt|plain curd'),
  mkFood('Cheese Slice',70,4,1,6,'1 slice','cheese'),
  mkFood('Ghee',45,0,0,5,'1 tsp','clarified butter'),
  mkFood('Butter',100,0.1,0,11,'1 tbsp','makhan'),
  mkFood('Honey',64,0,17,0,'1 tbsp','shahad'),
  mkFood('Jaggery',60,0,15,0,'1 tbsp','gur|gud'),
  mkFood('Sugar',16,0,4,0,'1 tsp','chini'),
  mkFood('Oil',40,0,0,4.5,'1 tsp','cooking oil'),
  mkFood('Biscuit',50,0.7,7,2,'1 pc','cookie|cookies|biscuits'),
  mkFood('Rusk',50,1,8,1.5,'1 pc','toast rusk'),
  mkFood('Chips',160,2,15,10,'30 g pack','wafers|potato chips|lays'),
  mkFood('Popcorn',130,3,20,5,'1 bowl'),
  mkFood('Dark Chocolate',170,2,15,11,'30 g'),
  mkFood('Chocolate',210,3,24,11,'40 g bar','chocolate bar|dairy milk'),
  mkFood('Namkeen',160,4,16,9,'30 g','mixture|sev|bhujia|farsan'),
  mkFood('Khakhra',50,2,8,1.5,'1 pc'),
  mkFood('Murukku',75,1,8,4,'1 pc','chakli|chakali'),
];
const ACTIVITY_FACTORS = {sedentary:1.2, light:1.375, moderate:1.55, active:1.725, veryactive:1.9};
const ACTIVITY_LABELS = {sedentary:'Sedentary (little exercise)', light:'Light (1–3 days/wk)', moderate:'Moderate (3–5 days/wk)', active:'Active (6–7 days/wk)', veryactive:'Very active (hard training)'};
/* Quantity / serving words the matcher will swallow before a food name, e.g. "2 plates idli". */
const SERV_WORDS='x|times|nos?|no|pcs?|pieces?|plates?|bowls?|katoris?|cups?|glass|glasses|slices?|cans?|bottles?|packs?|packets?|scoops?|tbsp|tsp|spoons?|servings?|half|full';
/* Scans free text, recognises every food it can (composites first), and SUMS calories + macros.
   Returns {cal, p, c, f, found:[labels], items:[{n,qty,cal}]}. */
function estimateCalories(text){
  let s=' '+String(text||'').toLowerCase().replace(/[^a-z0-9.\s]/g,' ').replace(/\s+/g,' ')+' ';
  let total=0,P=0,C=0,Fz=0; const found=[]; const items=[];
  for(const f of FOOD_DB){
    for(const kw of f.kw){
      const esc0=kw.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const re=new RegExp('(?:(\\d+(?:\\.\\d+)?)\\s*(?:'+SERV_WORDS+')?\\s+(?:of\\s+)?)?\\b'+esc0+'(?:s|es)?\\b');
      const m=s.match(re);
      if(m){
        const qty=m[1]?Math.min(30,parseFloat(m[1])):1;
        const cal=Math.round(f.cal*qty);
        total+=cal; P+=(f.p||0)*qty; C+=(f.c||0)*qty; Fz+=(f.f||0)*qty;
        found.push((qty!==1?qty+'× ':'')+f.n);
        items.push({n:f.n,qty,cal});
        s=s.replace(m[0],' '); break;
      }
    }
  }
  return {cal:total, p:Math.round(P), c:Math.round(C), f:Math.round(Fz), found, items};
}
const fit = ()=> state.fitness || (state.fitness={sex:'',age:null,heightCm:null,activity:'moderate',targetWeight:null,targetDate:'',weightLog:[],food:[],burn:[]});
function curWeight(){ const w=arr(fit().weightLog).slice().sort((a,b)=>a.date<b.date?-1:1); return w.length?w[w.length-1].kg:null; }
function bmiVal(){ const w=curWeight(), h=fit().heightCm; if(!w||!h) return null; return w/Math.pow(h/100,2); }
function bmiCat(b){ if(b==null) return ''; if(b<18.5) return 'Underweight'; if(b<25) return 'Healthy'; if(b<30) return 'Overweight'; return 'Obese'; }
function bmrVal(){ const f=fit(), w=curWeight(); if(!w||!f.heightCm||!f.age) return null;
  const base=10*w+6.25*f.heightCm-5*f.age; return f.sex==='female'?base-161:(f.sex==='male'?base+5:base-78); }
function tdeeVal(){ const b=bmrVal(); if(b==null) return null; return Math.round(b*(ACTIVITY_FACTORS[fit().activity]||1.55)); }
function intakeOn(k){ return arr(fit().food).filter(x=>x.date===k).reduce((a,x)=>a+(+x.cal||0),0); }
function burnOn(k){ return arr(fit().burn).filter(x=>x.date===k).reduce((a,x)=>a+(+x.cal||0),0); }
function netOn(k){ const t=tdeeVal(); if(t==null) return null; return intakeOn(k)-t-burnOn(k); } // <0 = deficit
function fitPlan(){ const w=curWeight(), tw=fit().targetWeight; if(w==null||!tw) return null;
  const deltaKg = w-tw; const dir = deltaKg>0?'lose':(deltaKg<0?'gain':'maintain');
  const kcalTotal = Math.abs(deltaKg)*7700; let daysLeft=null;
  if(fit().targetDate){ daysLeft=Math.max(1, daysBetween(todayKey(), fit().targetDate)); }
  const dailyKcal = daysLeft? Math.round(kcalTotal/daysLeft) : null;
  return {deltaKg, dir, kcalTotal, daysLeft, dailyKcal};
}
VIEWS.fitness = function(){
  if(!(state.settings.fitness&&state.settings.fitness.enabled)){ return `<div class="page-head"><div><h2>Health &amp; Nutrition</h2><div class="lede">Track weight, BMI, calories and a plan to reach your target.</div></div></div><div class="card"><div class="empty" style="padding:26px"><div class="t">Turn on Health tracking</div><div>Enable it to log your weight, food calories (Indian foods included), workouts burned, and get a BMI + calorie plan.</div><button class="btn primary" data-action="enablefitness" style="margin-top:14px">${ic('heart')} Enable Health tracking</button></div></div>`; }
  const f=fit(); const tk=todayKey(); const w=curWeight(); const b=bmiVal(); const t=tdeeVal();
  const intake=intakeOn(tk), burned=burnOn(tk), net=netOn(tk); const plan=fitPlan();
  const setup = (!f.heightCm || w==null || !f.age);
  const netBadge = net==null ? '' : (net<0
    ? `<span class="pill done">${fmtCal(-net)} deficit</span>`
    : `<span class="pill over">${fmtCal(net)} surplus</span>`);
  // avg daily net over last 14 logged days (for ETA)
  let sum=0,n=0; for(let i=0;i<14;i++){ const k=keyOf(addDays(new Date(),-i)); if(intakeOn(k)>0){ const nn=netOn(k); if(nn!=null){ sum+=nn; n++; } } }
  const avgNet = n? sum/n : null;
  // plan text
  let planBody=`<div class="empty" style="padding:14px"><div>Set a target weight &amp; date to get a calorie plan.</div><button class="btn small primary" data-action="fitprofile" style="margin-top:8px">${ic('target')} Set target</button></div>`;
  if(plan && plan.dir!=='maintain'){
    let eta='';
    if(avgNet!=null){ const prog = plan.dir==='lose'? -avgNet : avgNet; // positive = moving toward goal
      if(prog>50){ const days=Math.round(plan.kcalTotal/prog); const date=keyOf(addDays(new Date(),days)); eta=`<div class="insight" style="margin-top:10px">At your recent pace (${fmtCal(Math.abs(Math.round(avgNet)))}/day ${avgNet<0?'deficit':'surplus'}) you'll reach ${f.targetWeight} kg in about <b>${days} days</b> — around <b>${fmtShortK(date)}</b>.</div>`; }
      else { eta=`<div class="insight" style="margin-top:10px">Your recent average isn't moving toward ${f.targetWeight} kg yet. Aim for the daily target below.</div>`; }
    }
    const eatTarget = t!=null && plan.dailyKcal!=null ? (plan.dir==='lose'? t-plan.dailyKcal : t+plan.dailyKcal) : null;
    planBody=`<div class="prow"><span>Goal</span><span>${plan.dir==='lose'?'Lose':'Gain'} ${Math.abs(plan.deltaKg).toFixed(1)} kg${plan.daysLeft?` in ${plan.daysLeft} days`:''}</span></div>
      ${plan.dailyKcal!=null?`<div class="prow"><span>Daily ${plan.dir==='lose'?'deficit':'surplus'} needed</span><span>${fmtCal(plan.dailyKcal)}</span></div>`:''}
      ${eatTarget!=null?`<div class="prow"><span>So each day</span><span>eat ~${fmtCal(Math.max(1000,Math.round(eatTarget)))}${plan.dir==='lose'?` or burn ${fmtCal(plan.dailyKcal)} extra`:''}</span></div>`:''}
      ${eta}`;
  } else if(plan && plan.dir==='maintain'){ planBody=`<div class="insight" style="margin-top:2px">You're at your target weight — aim to stay around ${fmtCal(t||0)}/day to maintain.</div>`; }

  const meals=['Breakfast','Lunch','Dinner','Snacks'];
  const foodToday=arr(f.food).filter(x=>x.date===tk);
  const foodBody = foodToday.length ? meals.map(mm=>{ const items=foodToday.filter(x=>x.meal===mm); if(!items.length) return ''; const sub=items.reduce((a,x)=>a+(+x.cal||0),0);
      return `<div class="catgroup"><div class="catgroup-head"><span>${esc(mm)}</span><span class="cnt">${fmtCal(sub)}</span></div>${items.map(x=>`<div class="task"><span class="tx">${esc(x.text)}<span class="meta"><span class="tag">${fmtCal(x.cal)}</span></span></span><span class="row-act"><button class="del" data-action="delfood" data-id="${attr(x.id)}" title="Remove">${ic('trash')}</button></span></div>`).join('')}</div>`; }).join('')
    : `<div class="empty" style="padding:14px"><div>No food logged today. Type what you ate — I'll estimate the calories.</div></div>`;
  const burnToday=arr(f.burn).filter(x=>x.date===tk);
  const burnBody = burnToday.length ? burnToday.map(x=>`<div class="task"><span class="tx">${esc(x.text||'Activity')}<span class="meta"><span class="tag">${fmtCal(x.cal)} burned</span></span></span><span class="row-act"><button class="del" data-action="delburn" data-id="${attr(x.id)}">${ic('trash')}</button></span></div>`).join('') : `<div class="empty" style="padding:12px"><div>No workouts logged today.</div></div>`;
  // weight trend
  const wl=arr(f.weightLog).slice().sort((a,b)=>a.date<b.date?-1:1);
  const wChart = wl.length>=2 ? barsChart(wl.slice(-14).map(x=>({label:fromKey(x.date).getDate()+'', val:x.kg, tip:`<div class='th'>${fmtLong(x.date)}</div><div class='tr'><span>Weight</span><b>${x.kg} kg</b></div>`})),{valFmt:v=>v+'kg', showVal:false}) : `<div class="empty" style="padding:14px"><div>Log your weight a few times to see the trend.</div></div>`;

  return `
  <div class="page-head"><div><h2>Health &amp; Nutrition</h2><div class="lede">Weight, BMI, calories in vs out, and a plan to reach your target.</div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" data-action="fitprofile">${ic('edit')} Body & goal</button><button class="btn small primary" data-action="logfood">${ic('plus')} Log food</button></div></div>

  ${setup?`<div class="card"><div class="empty" style="padding:22px"><div class="t">Set up your profile</div><div>Add your height, age and weight so I can calculate BMI, your daily calorie needs and a plan.</div><button class="btn primary" data-action="fitprofile" style="margin-top:12px">${ic('spark')} Set up</button></div></div>`:''}

  <div class="grid g4">
    <div class="stat"><div class="k">${ic('spark')} Weight</div><div class="v">${w!=null?w:'—'}<small> kg</small></div><div class="foot">${wl.length>=2?(()=>{const d=wl[wl.length-1].kg-wl[0].kg; return (d>0?'+':'')+d.toFixed(1)+' kg overall';})():'log to track'}</div></div>
    <div class="stat"><div class="k">${ic('gauge')} BMI</div><div class="v">${b!=null?b.toFixed(1):'—'}</div><div class="foot">${b!=null?bmiCat(b):'set height & weight'}</div></div>
    <div class="stat hero"><div class="k">${ic('flame')} Today net</div><div class="v" style="font-size:26px">${net==null?'—':(net<0?'-':'+')+fmtCal(Math.abs(net)).replace(' kcal','')}<small> kcal</small></div><div class="foot">${net==null?'set up profile':(net<0?'in deficit':'in surplus')}</div></div>
    <div class="stat"><div class="k">${ic('target')} Target</div><div class="v">${f.targetWeight?f.targetWeight:'—'}<small> kg</small></div><div class="foot">${f.targetDate?'by '+fmtShortK(f.targetDate):'set a target'}</div></div>
  </div>

  <div class="grid g2" style="margin-top:16px">
    <div class="card"><div class="card-head"><h3>Today's calories</h3>${netBadge}</div>
      <div class="grid g3" style="gap:11px;margin-bottom:6px">
        ${mini(ic('coin'),'Eaten', fmtCal(intake))}
        ${mini(ic('bolt'),'Needs (TDEE)', t!=null?fmtCal(t):'—')}
        ${mini(ic('dumbbell'),'Burned', fmtCal(burned))}
      </div>
      <div class="card-head" style="margin-top:6px"><h3 style="font-size:15px">Food log</h3><button class="btn small primary" data-action="logfood">${ic('plus')} Add</button></div>
      ${foodBody}
      <div class="card-head" style="margin-top:10px"><h3 style="font-size:15px">Workouts burned</h3><button class="btn small" data-action="logburn">${ic('plus')} Add</button></div>
      ${burnBody}
    </div>
    <div class="card"><div class="card-head"><h3>Your plan</h3></div>${planBody}
      <div class="card-head" style="margin-top:14px"><h3 style="font-size:15px">Weight trend</h3><button class="btn small" data-action="logweight">${ic('plus')} Log weight</button></div>
      <div class="chart-wrap">${wChart}</div>
    </div>
  </div>`;
};

VIEWS.finance = function(){
  const {y,m}=ui.monthRef; const a=new Date(y,m,1), b=new Date(y,m+1,0);
  const income=sumIncome(a,b), expense=sumExpense(a,b), net=income-expense;
  const budget=+((state.settings.finance||{}).monthlyBudget)||0;
  const {o:catO,total:catTotal}=expenseByCatRange(a,b);
  const isThis=(y===new Date().getFullYear()&&m===new Date().getMonth());
  const inCount=state.income.filter(e=>e.date>=keyOf(a)&&e.date<=keyOf(b)).length;
  const exCount=state.expenses.filter(e=>e.date>=keyOf(a)&&e.date<=keyOf(b)).length;
  const tx=[...state.income.map(e=>({...e,kind:'in'})),...state.expenses.map(e=>({...e,kind:'out'}))].filter(e=>e.date>=keyOf(a)&&e.date<=keyOf(b)).sort((x,z)=>x.date<z.date?1:-1);
  const days=new Date(y,m+1,0).getDate(); const dayBars=[]; for(let d=1;d<=days;d++){ const k=keyOf(new Date(y,m,d)); const dv=state.expenses.filter(e=>e.date===k).reduce((s,e)=>s+(+e.amount||0),0); dayBars.push({label:''+d,val:dv,color:'var(--c-work)',tip:`<div class='th'>${fmtLong(k)}</div><div class='tr'><span>Spent</span><b>${money(dv)}</b></div>`,strong:isToday(k)}); }
  const budgetPct=budget>0?Math.min(1,expense/budget):0;
  const txName=t=> t.kind==='in'?(esc(t.source||'Income')):esc((EXP_CATS.find(e=>e[0]===t.category)||[])[2]||'Expense');
  return `<div class="page-head"><div><h2>${esc(areaName('finance','Finances'))}</h2><div class="lede">Income, spending and your monthly budget — all in one place.</div></div>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button class="iconbtn" data-action="month" data-dir="-1">‹</button><div class="chip">${MON[m]} ${y}</div><button class="iconbtn" data-action="month" data-dir="1" ${isThis?'disabled':''}>›</button>
    <button class="btn" data-action="addincome">${ic('plus')} Income</button><button class="btn primary" data-action="addexpense">${ic('plus')} Expense</button></div></div>

  <div class="grid g4" style="margin-bottom:16px">
    <div class="stat hero"><div class="k">${ic('coin')} Net this month</div><div class="v">${net<0?'−':''}${money(Math.abs(net))}</div><div class="foot">${net>=0?'Saved so far':'Spent more than earned'}</div></div>
    <div class="stat"><div class="k">${ic('arrowUp')} Income</div><div class="v">${money(income)}</div><div class="foot">${inCount} entr${inCount===1?'y':'ies'}</div></div>
    <div class="stat"><div class="k">${ic('trend')} Spent</div><div class="v">${money(expense)}</div><div class="foot">${exCount} purchase${exCount===1?'':'s'}</div></div>
    <div class="stat"><div class="k">${ic('shield')} Budget left</div><div class="v">${budget>0?money(Math.max(0,budget-expense)):'—'}</div><div class="foot">${budget>0?('of '+money(budget)):'set one below'}</div></div>
  </div>

  <div class="grid g2" style="margin-bottom:16px">
    <div class="card"><div class="card-head"><h3>Daily spending</h3><span class="card-sub">${MON[m]} ${y}</span></div><div class="chart-wrap">${barsChart(dayBars,{fmt:v=>money(v),showVal:false})}</div></div>
    <div class="card"><div class="card-head"><h3>Monthly budget</h3><button class="btn small" data-action="setbudget">${ic('edit')} Set</button></div>
      <div style="margin:8px 0">${gaugeSVG(budgetPct, money(expense), budget>0?('of '+money(budget)):'no budget yet')}</div>
      <div class="meter" style="margin-top:2px"><div class="mrow"><span class="lab">Used</span><span class="val">${budget>0?Math.round(budgetPct*100)+'%':'—'}</span></div><div class="track"><i style="width:${budgetPct*100}%;background:${budgetPct>=1?'var(--bad)':budgetPct>0.85?'var(--warn)':'var(--accent)'}"></i></div></div>
    </div>
  </div>

  <div class="grid g2">
    <div class="card"><div class="card-head"><h3>Where it went</h3><span class="card-sub">by category</span></div>
      ${catTotal? EXP_CATS.map(([c,ico,l])=>{ const v=catO[c]; if(!v) return ''; const p=Math.round(v/catTotal*100); return `<div class="meter" style="margin-top:0;margin-bottom:12px"><div class="mrow"><span class="lab">${ico} ${l}</span><span class="val">${money(v)} · ${p}%</span></div><div class="track"><i style="width:${p}%;background:var(--accent)"></i></div></div>`; }).join('') : `<div class="empty" style="padding:20px"><div class="big">${ic('coin')}</div><div class="t">No spending logged</div><div>Tap “Expense” to add your first one.</div></div>`}
    </div>
    <div class="card"><div class="card-head"><h3>Recent transactions</h3><span class="card-sub">${tx.length} this month</span></div>
      ${tx.length? tx.slice(0,12).map(t=>`<div class="sess"><span class="st" style="background:${t.kind==='in'?'var(--good)':'var(--bad)'}"></span><div class="sinfo"><div>${txName(t)}${t.note?` · <span style="color:var(--text-2)">${esc(t.note)}</span>`:''}</div><div class="smeta">${fmtShortK(t.date)}</div></div><div class="mono" style="font-weight:800;color:${t.kind==='in'?'var(--good)':'var(--text)'}">${t.kind==='in'?'+':'−'}${money(t.amount)}</div><button class="iconbtn" data-action="deltx" data-kind="${t.kind}" data-id="${t.id}" style="width:28px;height:28px;font-size:13px">${ic('trash')}</button></div>`).join('') : `<div class="empty" style="padding:20px"><div>No transactions this month.</div></div>`}
    </div>
  </div>`;
};
function openIncomeModal(){ openModal(`<h3>Add income</h3><div class="form-row"><label class="fld"><span>Amount (${curr()})</span><input class="inp" type="number" step="0.01" id="in_amt" placeholder="0"></label><label class="fld"><span>Source</span><input class="inp" id="in_src" placeholder="e.g. Salary, Freelance, Allowance"></label></div><div class="form-row"><label class="fld"><span>Note</span><input class="inp" id="in_note" placeholder="optional"></label><label class="fld"><span>Date</span><input class="inp" type="date" id="in_date" value="${todayKey()}"></label></div><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Add</button></div>`,
  ()=>{ const amt=parseFloat(el('in_amt').value); if(!amt){toast('Enter an amount');return;} state.income.push({id:genId(),date:el('in_date').value||todayKey(),amount:amt,source:el('in_src').value.trim(),note:el('in_note').value.trim()}); save(); closeModal(); render(); toast('Income added'); }); }
function openBudgetModal(){ const f=state.settings.finance||{}; openModal(`<h3>Monthly budget</h3><div class="msub">Your spending cap — the budget gauge fills as you spend.</div><div class="form-row"><label class="fld"><span>Budget amount</span><input class="inp" type="number" id="bg_amt" value="${f.monthlyBudget||''}" placeholder="e.g. 20000"></label><label class="fld"><span>Currency symbol</span><input class="inp" id="bg_cur" value="${esc(curr())}" maxlength="3"></label></div><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Save</button></div>`,
  ()=>{ state.settings.finance=state.settings.finance||{}; state.settings.finance.monthlyBudget=parseFloat(el('bg_amt').value)||0; state.settings.finance.currency=(el('bg_cur').value.trim()||'₹').slice(0,3); save(); closeModal(); render(); toast('Budget saved'); }); }

/* ============================================================
   VIEW: SETTINGS
   ============================================================ */
VIEWS.settings = function(){
  const w=state.settings.weights, t=state.settings.targets, f=state.settings.focus, loc=state.settings.location;
  return `<div class="page-head"><div><h2>Settings</h2><div class="lede">Your goals, focus rules, look, and data — all yours.</div></div></div>

  <div class="card"><div class="card-head"><h3>Profile & journey</h3></div>
    <div class="set-row"><div><div class="lab">Your name</div><div class="desc">Used in your greeting.</div></div><input class="inp textin" id="setName" value="${esc(state.profile.name)}" placeholder="e.g. Alex" style="max-width:220px"></div>
    <div class="set-row"><div><div class="lab">Start date</div><div class="desc">Day 1 of your journey.</div></div><input class="inp" type="date" id="setStart" value="${esc(state.profile.startDate)}" style="max-width:200px"></div>
    <div class="set-row"><div><div class="lab">Your role</div><div class="desc">Change &amp; re-apply a starter set of categories + goals (replaces current ones).</div></div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><select class="inp" id="setRole" style="max-width:210px">${roleOptions(state.profile.role||'other')}</select><button class="btn small" data-action="applyrole">Apply</button></div></div>
    <div class="set-row"><div><div class="lab">Health & nutrition tracking</div><div class="desc">Weight, BMI, food calories & a plan. Separate from your Fitness/Workouts activity area.</div></div><label class="switch"><input type="checkbox" id="fitToggle" ${(state.settings.fitness&&state.settings.fitness.enabled)?'checked':''}><span class="sl"></span></label></div>
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Targets</h3></div>
    <div class="set-row"><div class="lab">Gym sessions / week</div><input class="inp numin" type="number" min="0" max="14" id="tGym" value="${esc(t.gymPerWeek)}"></div>
    <div class="set-row"><div class="lab">Study hours / day</div><input class="inp numin" type="number" min="0" max="16" step="0.5" id="tStudy" value="${esc(t.studyHrsPerDay)}"></div>
    <div class="set-row"><div class="lab">Daily task target</div><input class="inp numin" type="number" min="1" max="30" id="tTasks" value="${esc(t.dailyTasks)}"></div>
    <div style="margin-top:12px"><button class="btn primary" data-action="savetargets">Save targets</button></div>
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Life areas</h3><button class="btn small" data-action="addarea">${ic('plus')} Add area</button></div>
    <p style="color:var(--text-2);font-size:13px;margin:0 0 10px">Rename, reorder, hide, or add your own areas — Sports, Business, Music, anything. Each area gets its own page and organises its tasks, habits &amp; goals.</p>
    ${areas().map((a,i)=>`<div class="hb" style="padding:9px 12px;margin-bottom:6px">
       <span class="he">${ic(a.icon||'star')}</span>
       <div class="hinfo"><div class="hname" style="font-size:13px">${esc(a.name)}</div><div class="hsub"><span>${a.kind==='custom'?'Custom':'Built-in'}${a.enabled===false?' · hidden':''}</span></div></div>
       <button class="iconbtn" data-action="areaup" data-id="${attr(a.id)}" ${i===0?'disabled':''} style="width:30px;height:30px">↑</button>
       <button class="iconbtn" data-action="areadown" data-id="${attr(a.id)}" ${i===areas().length-1?'disabled':''} style="width:30px;height:30px">↓</button>
       <button class="iconbtn" data-action="editarea" data-id="${attr(a.id)}" style="width:30px;height:30px">${ic('edit')}</button>
     </div>`).join('')}
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Daily score weights</h3><span class="card-sub">How your score is calculated</span></div>
    <p style="color:var(--text-2);font-size:13px;margin:0 0 8px">Your score rewards meaningful completion — never just creating tasks. Adjust the emphasis:</p>
    ${['tasks','big3','habits','gym','study','focus'].map(kk=>`<div class="set-row"><div class="lab" style="text-transform:capitalize">${kk}</div><input class="inp numin" type="number" min="0" max="50" id="w_${kk}" value="${esc(w[kk])}"></div>`).join('')}
    <div style="margin-top:12px"><button class="btn primary" data-action="saveweights">Save weights</button></div>
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Focus timer</h3></div>
    <div class="set-row"><div class="lab">Quick-timer duration (minutes)</div><input class="inp numin" type="number" min="5" max="240" id="fDefault" value="${esc(f.defaultMin)}"></div>
    <div class="set-row"><div><div class="lab">Strict mode</div><div class="desc">Warn before quitting a session early.</div></div><label class="switch"><input type="checkbox" id="fStrict" ${f.strict?'checked':''}><span class="sl"></span></label></div>
    <div class="set-row"><div><div class="lab">Notifications</div><div class="desc">Alert when a focus session ends.</div></div><label class="switch"><input type="checkbox" id="fNotify" ${state.settings.notify?'checked':''}><span class="sl"></span></label></div>
    <div class="desc" style="margin-top:10px">The timer logs your real study/focus minutes each day so your weekly review shows how long you actually worked.</div>
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Faith / reflection</h3><span class="card-sub">private · never scored</span></div>
    <div class="set-row"><div><div class="lab">Your faith</div><div class="desc">Muslims get accurate prayer times &amp; Quran; other faiths get an editable daily-practice list (puja, prayer, meditation…). "Prefer not to say" hides the section.</div></div>
      <select class="inp" id="setReligion" style="max-width:250px">${religionOptions(religion())}</select></div>
    <div style="margin-top:12px"><button class="btn primary" data-action="setreligion">Save faith</button>${!isIslam()&&!faithHidden()?` <button class="btn" data-action="nav" data-view="faith">Edit practices</button>`:''}</div>
  </div>

  ${isIslam()?`<div class="card" style="margin-top:16px"><div class="card-head"><h3>Faith & prayer times</h3><span class="card-sub">calculated locally · accurate & offline</span></div>
    <div class="set-row"><div><div class="lab">Location</div><div class="desc">Prayer times are computed from your coordinates — no fixed times.</div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input class="inp" id="locCity" value="${esc(loc.city||'')}" placeholder="City" style="max-width:150px"><button class="btn small" data-action="detectloc">Detect</button></div></div>
    <div class="set-row"><div class="lab">Latitude / Longitude</div><div style="display:flex;gap:8px"><input class="inp numin" id="locLat" value="${esc(loc.lat)}" style="width:104px"><input class="inp numin" id="locLng" value="${esc(loc.lng)}" style="width:104px"></div></div>
    <div class="set-row"><div class="lab">Calculation method</div><select class="inp" id="locMethod" style="max-width:270px">${Object.keys(PRAYER_METHODS).map(m=>`<option value="${m}" ${loc.method===m?'selected':''}>${PRAYER_METHODS[m].name}</option>`).join('')}</select></div>
    <div class="set-row"><div><div class="lab">Asr calculation</div><div class="desc">Hanafi is later; Standard (Shafi/Maliki/Hanbali) is earlier.</div></div><div class="themetog"><button data-action="asr" data-v="standard" class="${loc.asr!=='hanafi'?'active':''}">Standard</button><button data-action="asr" data-v="hanafi" class="${loc.asr==='hanafi'?'active':''}">Hanafi</button></div></div>
    <div class="set-row"><div><div class="lab">Prayer reminders</div><div class="desc">In-app alert when a prayer time arrives — only while the app is open (a web app can't wake itself when closed).</div></div><label class="switch"><input type="checkbox" id="prayerNotify" ${state.settings.prayerNotify?'checked':''}><span class="sl"></span></label></div>
    <div style="margin-top:12px"><button class="btn primary" data-action="saveloc">Save location</button></div>
  </div>`:''}

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Appearance</h3></div>
    <div class="set-row"><div class="lab">Theme</div><div class="themetog"><button data-action="theme" data-t="dark" class="${state.settings.theme==='dark'?'active':''}">${ic('moon')} Dark</button><button data-action="theme" data-t="light" class="${state.settings.theme==='light'?'active':''}">${ic('sun')} Light</button></div></div>
  </div>

  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Your data</h3></div>
    <div class="set-row"><div><div class="lab">Cloud sync</div><div class="desc">Auto-syncs when you switch away or close the app. Tap to push to all your devices right now (briefly reloads).</div></div><button class="btn" data-action="syncnow">${ic('cloud')} Sync now</button></div>
    <div class="set-row"><div><div class="lab">Backup</div><div class="desc">Download everything as a file. Do this weekly.</div></div><button class="btn" data-action="export">${ic('download')} Export backup</button></div>
    <div class="set-row"><div><div class="lab">Restore</div><div class="desc">Load from a backup (replaces current data).</div></div><button class="btn" data-action="import">${ic('upload')} Import</button><input type="file" id="importFile" accept="application/json" class="hidden"></div>
    <div class="set-row"><div><div class="lab">Import a study plan</div><div class="desc">Load a plan file — adds its tasks &amp; exam dates to your calendar without touching your setup.</div></div><button class="btn primary" data-action="importplan">${ic('calendar')} Import plan</button></div>
    <div class="set-row"><div><div class="lab">Reset</div><div class="desc">Erase everything and start fresh.</div></div><button class="btn danger" data-action="reset">${ic('trash')} Reset all</button></div>
    ${!storageOK?`<div style="margin-top:10px;color:var(--bad);font-weight:600">${ic('alert')} Saving failed — export backups and avoid private mode.</div>`:''}
  </div>
  <div style="text-align:center;color:var(--muted);font-size:12px;margin-top:22px">Momentum · runs entirely on your device · v2</div>`;
};

/* ============================================================
   ACTIONS — tasks
   ============================================================ */
function addTask(){ const i=el('taskInput'); if(!i) return; const text=i.value.trim(); if(!text) return; ensureDay(ui.curDay).tasks.push({id:genId(),text,category:ui.addCat,done:false,ts:Date.now()}); save(); i.value=''; render(); }
function addTaskText(text){ ensureDay(ui.curDay).tasks.push({id:genId(),text,category:ui.addCat,done:false,ts:Date.now()}); save(); render(); }
function toggleTask(id){ const day=ensureDay(ui.curDay); const t=day.tasks.find(x=>x.id===id); if(!t) return; const before=dayStats(ui.curDay).pct; const wasDone=t.done; t.done=!t.done; t.doneAt=t.done?Date.now():null;
  // Recurring tasks are separate daily instances, so completing one never
  // mutates its history or lets an undone toggle create duplicate copies.
  if(!wasDone && t.done && t.recurring){
    const next=ensureDay(keyOf(addDays(fromKey(ui.curDay),1)));
    next.tasks.push({...t,id:genId(),done:false,doneAt:null,ts:Date.now(),missReason:null});
  }
  if(!t.done){ /* keep */ } save();
  const after=dayStats(ui.curDay);
  if(t.done && after.pct===1 && after.planned>=1 && before<1){ celebrate(); toast('Perfect day! All tasks complete!'); }
  else if(!t.done){ /* if marking undone, optionally ask reason later */ }
  render();
}
function delTask(id){ const day=ensureDay(ui.curDay); day.tasks=day.tasks.filter(x=>x.id!==id); save(); render(); }
function carryOver(){ const prev=keyOf(addDays(fromKey(ui.curDay),-1)); const pd=getDay(prev); const un=(pd.tasks||[]).filter(t=>!t.done); if(!un.length){ toast('Nothing to carry over'); return; } const day=ensureDay(ui.curDay); un.forEach(t=>day.tasks.push({...t,id:genId(),done:false,doneAt:null,ts:Date.now()})); save(); render(); toast(`Carried over ${un.length} task(s)`); }

/* ---------------- events ---------------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-action]'); if(!t) return; const a=t.dataset.action;
  switch(a){
    case 'nav': go(t.dataset.view); break;
    case 'day': ui.curDay=keyOf(addDays(fromKey(ui.curDay), +t.dataset.dir)); render(); break;
    case 'today-jump': ui.curDay=todayKey(); render(); break;
    case 'pickcat': ui.addCat=t.dataset.cat; render(); break;
    case 'addtask': addTask(); break;
    case 'newtask': openTaskModal(null); break;
    case 'quickfocus': startFocus({min:(state.settings.focus.defaultMin||25), type:'other', label:'Focus', taskId:'', ambient:state.settings.focus.ambient||'none'}); break;
    case 'moremenu': openMoreMenu(); break;
    case 'gonav': closeModal(); go(t.dataset.view); break;
    case 'toggletheme': state.settings.theme=(state.settings.theme==='dark'?'light':'dark'); state.settings._themeUserSet=true; save(); render(); break;
    case 'suggest': addTaskText(t.dataset.text); break;
    case 'toggle': toggleTask(t.dataset.id); break;
    case 'deltask': delTask(t.dataset.id); break;
    case 'carryover': carryOver(); break;
    case 'setmood': { const d=ensureDay(ui.curDay); d.mood=(d.mood===+t.dataset.v)?null:+t.dataset.v; save(); render(); break; }
    case 'setenergy': { const d=ensureDay(ui.curDay); d.energy=(d.energy===+t.dataset.v)?null:+t.dataset.v; save(); render(); break; }
    // faith
    case 'prayer': { const d=ensureDay(t.dataset.k); d.prayers=d.prayers||{}; d.prayers[t.dataset.id]=!d.prayers[t.dataset.id]; save(); render(); break; }
    case 'dailyquran': { const d=ensureDay(t.dataset.k); d.dailyQuran=d.dailyQuran||{}; d.dailyQuran.done=!d.dailyQuran.done; save(); render(); break; }
    case 'alkahf': { const d=ensureDay(t.dataset.k); d.alKahf=!d.alKahf; save(); render(); break; }
    case 'quranlog': openQuranLog(); break;
    case 'practice': { const d=ensureDay(t.dataset.k); d.practices=d.practices||{}; d.practices[t.dataset.id]=!d.practices[t.dataset.id]; save(); render(); break; }
    case 'addpractice': openPracticeModal(null); break;
    case 'editpractice': openPracticeModal(t.dataset.id); break;
    // time + money
    case 'logtime': openTimeLog(); break;
    case 'addexpense': openExpenseModal(); break;
    case 'addincome': openIncomeModal(); break;
    case 'setbudget': openBudgetModal(); break;
    case 'applyrole': { const r=el('setRole').value||'other'; if(confirm('Replace your current categories and goals with the recommended set for a '+(roleLabel(r)||'this role')+'? Your tasks, habits and finances stay.')){ state.profile.role=r; applyRolePreset(r); save(); go('home'); toast('Set up for '+(roleLabel(r)||'you')); } break; }
    case 'enablefitness': state.settings.fitness=state.settings.fitness||{}; state.settings.fitness.enabled=true; save(); render(); openFitProfile(); break;
    case 'fitprofile': openFitProfile(); break;
    case 'logweight': openWeightModal(); break;
    case 'logfood': openFoodModal(); break;
    case 'delfood': { const f=fit(); f.food=arr(f.food).filter(x=>x.id!==t.dataset.id); save(); render(); break; }
    case 'logburn': openBurnModal(); break;
    case 'delburn': { const f=fit(); f.burn=arr(f.burn).filter(x=>x.id!==t.dataset.id); save(); render(); break; }
    case 'estcal': runFoodEstimate(); break;
    case 'deltx': { if(t.dataset.kind==='in') state.income=state.income.filter(x=>x.id!==t.dataset.id); else state.expenses=state.expenses.filter(x=>x.id!==t.dataset.id); save(); render(); break; }
    // december me
    case 'editdecember': openVisionModal(); break;
    case 'adddmtarget': openDmTargetModal(); break;
    case 'dminc': { const it=state.decemberMe.targets.find(x=>x.id===t.dataset.id); if(it){ it.value=(it.value||0)+1; save(); render(); } break; }
    case 'dmdec': { const it=state.decemberMe.targets.find(x=>x.id===t.dataset.id); if(it){ it.value=Math.max(0,(it.value||0)-1); save(); render(); } break; }
    // weekly reset
    case 'movetask': moveTaskToToday(t.dataset.k, t.dataset.id); break;
    case 'moveall': moveAllUnfinished(); break;
    case 'savetargets2': { state.settings.targets.gymPerWeek=parseInt(el('rs_gym').value)||4; state.settings.targets.studyHrsPerDay=parseFloat(el('rs_study').value)||2; save(); render(); toast('Targets saved'); break; }
    // faith settings
    case 'setreligion': { const rel=el('setReligion').value||'islam'; const prev=religion(); state.profile.religion=rel;
      if(rel!=='islam' && rel!=='none'){ if(!activePractices().length){ seedFaithPractices(rel); }
        else if(prev!==rel && (FAITH_CONFIG[rel]||{}).practices && confirm('Load the default practices for this faith? This replaces your current practice list.')){ seedFaithPractices(rel, true); } }
      save(); applyFaithNav(); go(rel==='none'?'dashboard':'faith'); toast('Faith updated'); break; }
    case 'addarea': openAreaModal(null); break;
    case 'editarea': openAreaModal(t.dataset.id); break;
    case 'areaup': { const l=areas(); const i=l.findIndex(x=>x.id===t.dataset.id); if(i>0){ const tmp=l[i-1]; l[i-1]=l[i]; l[i]=tmp; save(); syncAreas(); render(); } break; }
    case 'areadown': { const l=areas(); const i=l.findIndex(x=>x.id===t.dataset.id); if(i>=0&&i<l.length-1){ const tmp=l[i+1]; l[i+1]=l[i]; l[i]=tmp; save(); syncAreas(); render(); } break; }
    case 'ariconpick': window.__arIcon=t.dataset.ic; { const p=t.closest('.segmented'); if(p) p.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===t)); } break;
    case 'arcolpick': window.__arColor=t.dataset.col; { const p=t.closest('.segmented'); if(p) p.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===t)); } break;
    case 'detectloc': detectLocation(); break;
    case 'saveloc': saveLocationFromForm(); render(); toast('Location saved'); break;
    case 'asr': state.settings.location.asr=t.dataset.v; saveLocationFromForm(); render(); break;
    case 'addtask-detail': openTaskModal(null); break;
    case 'taskedit': openTaskModal(t.dataset.id); break;
    case 'editbig3': openBig3Modal(); break;
    case 'big3toggle': { const d=ensureDay(todayKey()); const b=d.big3[+t.dataset.i]; if(b){ b.done=!b.done; save(); render(); if(d.big3.filter(Boolean).length===3 && d.big3.every(x=>x.done)){ celebrate(); toast('Big 3 complete! Huge.'); } } break; }
    // habits
    case 'addhabit': openHabitModal(null, t.dataset.area); break;
    case 'areatask': { ui.addCat=t.dataset.cat; ui.curDay=todayKey(); go('tasks'); break; }
    case 'habitedit': openHabitModal(t.dataset.id); break;
    case 'habittoggle': { const h=state.habits.find(x=>x.id===t.dataset.id); toggleHabit(h, todayKey()); break; }
    case 'habitplus': { const h=state.habits.find(x=>x.id===t.dataset.id); setHabit(h, todayKey(), habitVal(h,todayKey())+1); break; }
    case 'habitminus': { const h=state.habits.find(x=>x.id===t.dataset.id); setHabit(h, todayKey(), Math.max(0,habitVal(h,todayKey())-1)); break; }
    case 'gridtoggle': { const h=state.habits.find(x=>x.id===t.dataset.id); toggleHabit(h, t.dataset.k); break; }
    // focus
    case 'fseltype': ui.fsel.type=t.dataset.v; render(); break;
    case 'fseldur': ui.fsel.min=+t.dataset.min; render(); break;
    case 'fstart': startFocusFromUI(); break;
    case 'emergency': emergencyFocus(); break;
    case 'fpause': pauseFocus(); break;
    case 'fresume': resumeFocus(); break;
    case 'fmin': minimizeFocus(true); break;
    case 'fexpand': expandFocus(); break;
    case 'fend': tryEndFocus(); break;
    case 'foclose': closeFocusOverlay(); render(); break;
    case 'fbreak': startBreak(); break;
    case 'fotask': { const id=t.dataset.id; toggleFocusTask(id); break; }
    // plan (voice / text brain-dump)
    case 'planday': openPlanModal(t.dataset.date||todayKey()); break;
    // goals
    case 'addgoal': openGoalModal(null, t.dataset.area); break;
    case 'goaledit': openGoalModal(t.dataset.id); break;
    case 'addms': openMsModal(t.dataset.id); break;
    case 'mstoggle': { const g=state.bigGoals.find(x=>x.id===t.dataset.id); if(g){ g.milestones[+t.dataset.i].done=!g.milestones[+t.dataset.i].done; save(); render(); } break; }
    // gym
    case 'addworkout': openWorkoutModal(); break;
    case 'delworkout': state.workouts=state.workouts.filter(w=>w.id!==t.dataset.id); save(); render(); break;
    // academics
    case 'addsubject': openSubjectModal(); break;
    case 'delsubject': if(confirm('Delete this subject?')){ state.subjects=state.subjects.filter(s=>s.id!==t.dataset.id); save(); render(); } break;
    case 'addtopic': { const s=state.subjects.find(x=>x.id===t.dataset.id); const n=prompt('Topic name:'); if(n){ s.topics=s.topics||[]; s.topics.push({id:genId(),name:n.trim(),done:false}); save(); render(); } break; }
    case 'topictoggle': { const s=state.subjects.find(x=>x.id===t.dataset.id); const tp=s.topics[+t.dataset.i]; tp.done=!tp.done; save(); render(); break; }
    case 'addassign': openAssignModal(); break;
    case 'assigndone': { const as=state.assignments.find(x=>x.id===t.dataset.id); if(as){as.done=true; save(); render(); toast('Marked done');} break; }
    case 'addevent': openEventModal(null, t.dataset.date, t.dataset.type); break;
    case 'editevent': openEventModal(t.dataset.id); break;
    case 'delevent': { state.assignments=state.assignments.filter(x=>x.id!==t.dataset.id); save(); render(); break; }
    case 'logstudy': openLogStudyModal(); break;
    // review / calendar
    case 'revmode': ui.reviewMode=t.dataset.m; render(); break;
    case 'week': ui.weekStart=keyOf(addDays(fromKey(ui.weekStart.slice(0,10)), 7*(+t.dataset.dir))); render(); break;
    case 'week-now': ui.weekStart=keyOf(startOfWeek(new Date())); render(); break;
    case 'month': { ui.monthRef.m+=(+t.dataset.dir); if(ui.monthRef.m<0){ui.monthRef.m=11;ui.monthRef.y--;} if(ui.monthRef.m>11){ui.monthRef.m=0;ui.monthRef.y++;} render(); break; }
    case 'calmode': ui.calMode=t.dataset.m; render(); break;
    case 'calmove': { ui.calRef.m+=(+t.dataset.dir); if(ui.calRef.m<0){ui.calRef.m=11;ui.calRef.y--;} if(ui.calRef.m>11){ui.calRef.m=0;ui.calRef.y++;} render(); break; }
    case 'daymodal': openDayModal(t.dataset.key); break;
    case 'editday': ui.curDay=t.dataset.key; closeModal(); go('tasks'); break;
    case 'scoreinfo': openScoreModal(); break;
    // settings
    case 'savetargets': saveTargets(); break;
    case 'saveweights': saveWeights(); break;
    case 'theme': state.settings.theme=t.dataset.t; state.settings._themeUserSet=true; save(); render(); break;
    case 'syncnow': syncNow(); break;
    case 'export': exportData(); break;
    case 'import': el('importFile').click(); break;
    case 'importplan': el('importFile').click(); break;
    case 'reset': if(confirm('Erase ALL data and start fresh? This cannot be undone.')){ state=structuredClone(DEFAULT_STATE); save(); render(); } break;
    // modal generic
    case 'closemodal': closeModal(); break;
    case 'modal-submit': if(window.__modalSubmit) window.__modalSubmit(); break;
  }
});
document.addEventListener('click',e=>{ const ov=e.target.closest('.overlay'); if(ov && !e.target.closest('[data-stop]') && !e.target.closest('[data-action]')) closeModal(); });
document.addEventListener('change',e=>{ if(e.target.id==='importFile' && e.target.files[0]) importData(e.target.files[0]); });
document.addEventListener('keydown',e=>{
  if(F.active){ if(e.key==='Escape'){ e.preventDefault(); } return; }
  if(e.target.matches('input,textarea,select')) return;
  if(ui.view==='tasks'){ if(e.key==='ArrowLeft'){ui.curDay=keyOf(addDays(fromKey(ui.curDay),-1));render();} if(e.key==='ArrowRight'){ui.curDay=keyOf(addDays(fromKey(ui.curDay),1));render();} }
});

/* ---------------- habits actions ---------------- */
function toggleHabit(h,k){ if(!h) return; if(!state.habitLog[k]) state.habitLog[k]={}; const cur=state.habitLog[k][h.id]; if(h.type==='count'){ state.habitLog[k][h.id]= habitDone(h,k)?0:(h.target||1); } else { state.habitLog[k][h.id]= cur?0:1; } save(); render(); }
function setHabit(h,k,v){ if(!h) return; if(!state.habitLog[k]) state.habitLog[k]={}; state.habitLog[k][h.id]=v; save(); render(); }

/* ---------------- settings actions ---------------- */
function saveTargets(){ state.settings.targets.gymPerWeek=clampN('tGym',0,14,4); state.settings.targets.studyHrsPerDay=parseFloat(el('tStudy').value)||2; state.settings.targets.dailyTasks=clampN('tTasks',1,30,5); save(); render(); toast('Targets saved'); }
function saveWeights(){ ['tasks','big3','habits','gym','study','focus'].forEach(k=>{ state.settings.weights[k]=clampN('w_'+k,0,50,10); }); save(); render(); toast('Weights saved'); }
function clampN(id,min,max,def){ const v=parseInt(el(id).value,10); return isNaN(v)?def:Math.max(min,Math.min(max,v)); }

/* ---------------- backup ---------------- */
async function exportData(){ const data=JSON.stringify(state,null,2); const fn='momentum-backup-'+todayKey()+'.json';
  if(CAP.downloads){ try{ await CAP.downloads.save({filename:fn, data}); toast('Backup saved'); return; }catch(e){} }
  try{ const blob=new Blob([data],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); toast('Backup downloaded'); }
  catch(e){ openModal(`<h3>Copy your backup</h3><div class="msub">Select all and copy this to a safe place.</div><textarea class="inp" style="min-height:200px" onclick="this.select()">${esc(data)}</textarea><div class="modal-foot"><button class="btn primary" data-action="closemodal">Done</button></div>`); } }
function importData(file){ const rd=new FileReader(); rd.onload=()=>{ try{ const p=JSON.parse(rd.result);
    if(p && p.__plan){ mergePlan(p); return; }                     // study-plan file → merge, don't wipe
    if(!p||typeof p!=='object'||!('days' in p)) throw 0; state=mergeState(p); save(); render(); toast('Data restored'); }catch(e){ toast('Could not read that file'); } }; rd.readAsText(file); }
/* Additively merge a study-plan file: adds tasks + calendar events, leaves profile/settings/habits untouched. */
function mergePlan(plan){
  let nt=0,ne=0;
  arr(plan.tasks).forEach(it=>{ if(!it||!it.date||!it.text) return;
    const d=ensureDay(it.date);
    if(d.tasks.some(x=>x.text===it.text && !x.done)) return;        // dedupe on re-import
    const cat = CATS[it.category] ? it.category : 'general';
    const t={id:genId(), text:it.text, category:cat, done:false, ts:Date.now()};
    if(it.estMin) t.estMin=it.estMin;
    if(it.startMin!=null){ t.startMin=it.startMin; if(it.estMin) t.endMin=it.startMin+it.estMin; }
    if(it.priority) t.priority=it.priority;
    d.tasks.push(t); nt++;
  });
  arr(plan.events).forEach(ev=>{ if(!ev||!ev.title||!ev.deadline) return;
    if(state.assignments.some(a=>a.title===ev.title && a.deadline===ev.deadline)) return;
    state.assignments.push({id:genId(), title:ev.title, atype:(EVENT_TYPES[ev.atype]?ev.atype:'event'), deadline:ev.deadline, time:ev.time||'', subjectId:null, done:false}); ne++;
  });
  save(); render(); toast(`Study plan added — ${nt} tasks, ${ne} events`); go('home');
}

/* ============================================================
   MODALS
   ============================================================ */
function openModal(html, onSubmit){ closeModal(); const ov=document.createElement('div'); ov.className='overlay'; ov.innerHTML=`<div class="modal" data-stop>${html}</div>`; document.body.appendChild(ov); window.__modalSubmit=onSubmit||null; const fi=ov.querySelector('input,textarea,select'); if(fi) setTimeout(()=>fi.focus(),40); }
function closeModal(){ if(_recOn){ _recOn=false; clearTimeout(_recWatch); try{ _rec&&_rec.stop(); }catch(e){} } document.querySelectorAll('.overlay').forEach(o=>o.remove()); window.__modalSubmit=null; }

function hhmm(min){ if(min==null) return ''; min=((Math.round(min)%1440)+1440)%1440; return pad(Math.floor(min/60))+':'+pad(min%60); }
function openTaskModal(id){
  const fromDayKey = ui.curDay || todayKey();
  const day=ensureDay(fromDayKey); const t=id?day.tasks.find(x=>x.id===id):null;
  const goalsOpt=state.bigGoals.map(g=>`<option value="${attr(g.id)}" ${t&&t.goalId===g.id?'selected':''}>${esc(g.title)}</option>`).join('');
  const durVal = t ? (t.estMin || (t.startMin!=null&&t.endMin!=null?t.endMin-t.startMin:'')) : '';
  openModal(`<h3>${t?'Edit task':'New task'}</h3><div class="msub">Give it a name and category — date, time, duration and priority are optional.</div>
    <label class="fld"><span>Task name</span><input class="inp" id="m_text" value="${t?esc(t.text):''}" placeholder="What needs doing?"></label>
    <div class="form-row">
      <label class="fld"><span>Category</span><select class="inp" id="m_cat">${CAT_ORDER.map(c=>`<option value="${c}" ${(t?t.category:ui.addCat)===c?'selected':''}>${CATS[c].short}</option>`).join('')}</select></label>
      <label class="fld"><span>Priority</span><select class="inp" id="m_prio">${Object.keys(PRIO).map(p=>`<option value="${p}" ${t&&t.priority===p?'selected':(!t&&p==='low'?'selected':'')}>${PRIO[p].l}</option>`).join('')}</select></label>
    </div>
    <div class="form-row">
      <label class="fld"><span>Date</span><input class="inp" type="date" id="m_date" value="${esc(fromDayKey)}"></label>
      <label class="fld"><span>Start time</span><input class="inp" type="time" id="m_start" value="${hhmm(t&&t.startMin!=null?t.startMin:null)}"></label>
    </div>
    <div class="form-row">
      <label class="fld"><span>Duration (min)</span><input class="inp" type="number" id="m_est" min="1" max="1440" step="5" value="${esc(durVal||'')}" placeholder="e.g. 30"></label>
      <label class="fld"><span>Difficulty</span><select class="inp" id="m_diff"><option value="">—</option>${Object.keys(DIFF).map(d=>`<option value="${d}" ${t&&t.difficulty===d?'selected':''}>${DIFF[d]}</option>`).join('')}</select></label>
    </div>
    <div class="form-row">
      <label class="fld"><span>Deadline (optional)</span><input class="inp" type="date" id="m_dl" value="${esc(t&&t.deadline?t.deadline:'')}"></label>
      <label class="fld"><span>Link to goal</span><select class="inp" id="m_goal"><option value="">—</option>${goalsOpt}</select></label>
    </div>
    <label class="fld" style="display:flex;align-items:center;gap:10px"><input type="checkbox" id="m_rec" ${t&&t.recurring?'checked':''} style="width:auto"> <span style="margin:0">${ic('repeat')} Recurring (re-add tomorrow when done)</span></label>
    ${t&&!t.done?`<label class="fld"><span>If skipped, why? (helps spot patterns)</span><select class="inp" id="m_reason"><option value="">—</option>${['Forgot','Too difficult','No time','Procrastinated','Distracted','Not important anymore','Other'].map(r=>`<option ${t.missReason===r?'selected':''}>${r}</option>`).join('')}</select></label>`:''}
    <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">${t?'Save':'Add task'}</button></div>`,
    ()=>{ const text=el('m_text').value.trim(); if(!text){ toast('Add a task name'); return; }
      const newDate=el('m_date').value||fromDayKey;
      const startV=el('m_start').value; const startMin = startV ? (parseInt(startV.slice(0,2),10)*60+parseInt(startV.slice(3,5),10)) : null;
      const durRaw=el('m_est').value.trim(); const durMin = durRaw!=='' ? parseInt(durRaw,10) : 0;
      // ---- validation ----
      if(durRaw!=='' && (!durMin || durMin<=0)){ toast('Duration must be more than 0 minutes'); return; }
      if(durMin>1440){ toast("A task can't be longer than 24 hours"); return; }
      if(startMin!=null && durMin>0 && startMin+durMin>1440){ toast("That start time + duration runs past midnight — shorten it or move it earlier"); return; }
      const targetDay=ensureDay(newDate);
      const others=targetDay.tasks.filter(x=>x.id!==(t?t.id:'__none'));
      const usedMin=others.reduce((a,x)=>a+taskMinutes(x),0);
      if(usedMin+durMin>1440){ toast(`That day would exceed 24 hours (${fmtMin(usedMin)} already planned). Trim something first.`); return; }
      if(startMin!=null && durMin>0){ const endMin=startMin+durMin;
        const clash=others.find(x=>{ if(x.startMin==null) return false; const xe=x.endMin!=null?x.endMin:x.startMin+(x.estMin||0); return startMin<xe && x.startMin<endMin && (x.estMin||x.endMin!=null); });
        if(clash){ if(!confirm(`This overlaps "${clash.text}" (${fmtClock(clash.startMin)}). Schedule it anyway?`)) return; }
      }
      const obj={category:el('m_cat').value, priority:el('m_prio').value, difficulty:el('m_diff').value||null,
        estMin:durMin||null, startMin:(startMin!=null?startMin:null), endMin:(startMin!=null&&durMin>0?startMin+durMin:null),
        deadline:el('m_dl').value||null, goalId:el('m_goal').value||null, recurring:el('m_rec').checked, text};
      if(el('m_reason')) obj.missReason=el('m_reason').value||null;
      if(t){
        if(newDate!==fromDayKey){ day.tasks=day.tasks.filter(x=>x.id!==t.id); targetDay.tasks.push({...t,...obj}); }
        else { Object.assign(t,obj); if(startMin==null){ delete t.startMin; delete t.endMin; } }
      } else {
        targetDay.tasks.push({id:genId(),done:false,ts:Date.now(),...obj});
      }
      save(); closeModal(); render(); toast(t?'Task saved':'Task added'); });
}
function openBig3Modal(){
  const d=ensureDay(todayKey()); const b=d.big3.filter(Boolean);
  openModal(`<h3>Today's Big 3</h3><div class="msub">Your 3 most important tasks. Completing all three boosts your score.</div>
    ${[0,1,2].map(i=>`<label class="fld"><span>Priority ${i+1}</span><input class="inp" id="b3_${i}" value="${b[i]?esc(b[i].text):''}" placeholder="${['Most important thing…','Second…','Third…'][i]}"></label>`).join('')}
    <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Save Big 3</button></div>`,
    ()=>{ const arr2=[]; [0,1,2].forEach(i=>{ const v=el('b3_'+i).value.trim(); if(v){ const ex=b[i]; arr2.push({text:v, done:ex&&ex.text===v?ex.done:false}); } }); d.big3=arr2; save(); closeModal(); render(); });
}
function openHabitModal(id, defArea){
  const h=id?state.habits.find(x=>x.id===id):null; const selArea=h?h.area:(defArea||CAT_ORDER[0]||'general');
  openModal(`<h3>${h?'Edit habit':'New habit'}</h3>
    <label class="fld"><span>Name</span><input class="inp" id="h_name" value="${h?esc(h.name):''}" placeholder="e.g. Read, Gym, Drink water"></label>
    <div class="form-row"><label class="fld"><span>Emoji</span><input class="inp" id="h_emoji" value="${h?emojiInputVal(h.emoji):''}" placeholder="optional" maxlength="2"></label>
      <label class="fld"><span>Area</span><select class="inp" id="h_area">${CAT_ORDER.map(c=>`<option value="${c}" ${selArea===c?'selected':''}>${CATS[c].emoji} ${CATS[c].short}</option>`).join('')}</select></label></div>
    <div class="form-row"><label class="fld"><span>Type</span><select class="inp" id="h_type"><option value="check" ${h&&h.type==='check'?'selected':''}>Simple check</option><option value="count" ${h&&h.type==='count'?'selected':''}>Count / amount</option></select></label>
      <label class="fld"><span>Target /day (count)</span><input class="inp" type="number" id="h_target" min="1" value="${esc(h&&h.target?h.target:'')}" placeholder="e.g. 8"></label></div>
    <div class="form-row"><label class="fld"><span>Unit (count)</span><input class="inp" id="h_unit" value="${h?esc(h.unit||''):''}" placeholder="glasses, pages…"></label>
      <label class="fld"><span>Target /week</span><input class="inp" type="number" id="h_perweek" min="1" max="7" value="${esc(h&&h.perWeek?h.perWeek:7)}"></label></div>
    <div class="modal-foot">${h?`<button class="btn danger" data-action="closemodal" id="h_del">Delete</button>`:''}<button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">${h?'Save':'Add habit'}</button></div>`,
    ()=>{ const name=el('h_name').value.trim(); if(!name){ toast('Name it'); return; }
      const obj={name, emoji:el('h_emoji').value.trim()||ic('check'), area:el('h_area').value, type:el('h_type').value, target:parseInt(el('h_target').value)||1, unit:el('h_unit').value.trim(), perWeek:parseInt(el('h_perweek').value)||7};
      if(h) Object.assign(h,obj); else state.habits.push({id:genId(),createdAt:Date.now(),...obj}); save(); closeModal(); render(); });
  if(h){ setTimeout(()=>{ const d=el('h_del'); if(d) d.onclick=()=>{ if(confirm('Delete this habit?')){ state.habits=state.habits.filter(x=>x.id!==id); save(); closeModal(); render(); } }; },50); }
}
function openGoalModal(id, defArea){
  const g=id?state.bigGoals.find(x=>x.id===id):null; const selArea=g?g.area:(defArea||CAT_ORDER[0]||'general');
  openModal(`<h3>${g?'Edit goal':'New goal'}</h3><div class="msub">A big goal for your Sep→Dec run.</div>
    <label class="fld"><span>Goal</span><input class="inp" id="g_title" value="${g?esc(g.title):''}" placeholder="e.g. Get fitter, Learn AI"></label>
    <div class="form-row"><label class="fld"><span>Emoji</span><input class="inp" id="g_emoji" value="${g?emojiInputVal(g.emoji):''}" placeholder="optional" maxlength="2"></label>
      <label class="fld"><span>Area</span><select class="inp" id="g_area">${CAT_ORDER.map(c=>`<option value="${c}" ${selArea===c?'selected':''}>${CATS[c].emoji} ${CATS[c].short}</option>`).join('')}</select></label></div>
    <div class="form-row"><label class="fld"><span>Auto-track (optional)</span><select class="inp" id="g_metric"><option value="">Milestones only</option><option value="focus_hrs" ${g&&g.metric==='focus_hrs'?'selected':''}>Focus hours</option><option value="tasks" ${g&&g.metric==='tasks'?'selected':''}>Tasks done</option>${g&&g.metric==='gym'?'<option value="gym" selected>Active days</option>':''}${g&&g.metric==='study_hrs'?'<option value="study_hrs" selected>Study hours</option>':''}</select></label>
      <label class="fld"><span>Target</span><input class="inp" type="number" id="g_target" value="${esc(g&&g.target?g.target:'')}" placeholder="e.g. 60"></label></div>
    <label class="fld"><span>Deadline</span><input class="inp" type="date" id="g_dl" value="${esc(g&&g.deadline?g.deadline:'2026-12-31')}"></label>
    <div class="modal-foot">${g?`<button class="btn danger" id="g_del">Delete</button>`:''}<button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">${g?'Save':'Create goal'}</button></div>`,
    ()=>{ const title=el('g_title').value.trim(); if(!title){ toast('Name it'); return; }
      const obj={title, emoji:el('g_emoji').value.trim()||ic('award'), area:el('g_area').value, metric:el('g_metric').value||null, target:parseInt(el('g_target').value)||null, deadline:el('g_dl').value||null};
      if(g) Object.assign(g,obj); else state.bigGoals.push({id:genId(),milestones:[],createdAt:Date.now(),...obj}); save(); closeModal(); render(); });
  if(g){ setTimeout(()=>{ const d=el('g_del'); if(d) d.onclick=()=>{ if(confirm('Delete this goal?')){ state.bigGoals=state.bigGoals.filter(x=>x.id!==id); save(); closeModal(); render(); } }; },50); }
}
function openMsModal(goalId){ const g=state.bigGoals.find(x=>x.id===goalId); openModal(`<h3>Add milestone</h3><label class="fld"><span>Milestone</span><input class="inp" id="ms_t" placeholder="e.g. Finish Chapter 3"></label><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Add</button></div>`, ()=>{ const v=el('ms_t').value.trim(); if(!v) return; g.milestones=g.milestones||[]; g.milestones.push({title:v,done:false}); save(); closeModal(); render(); }); }
function openWorkoutModal(){
  openModal(`<h3>Log workout</h3>
    <div class="form-row"><label class="fld"><span>Date</span><input class="inp" type="date" id="wo_date" value="${todayKey()}"></label>
      <label class="fld"><span>Type</span><input class="inp" id="wo_type" placeholder="Push / Pull / Legs / Cardio"></label></div>
    <div class="form-row"><label class="fld"><span>Duration (min)</span><input class="inp" type="number" id="wo_dur" placeholder="60"></label>
      <label class="fld"><span>Bodyweight (kg)</span><input class="inp" type="number" step="0.1" id="wo_bw" placeholder="optional"></label></div>
    <label class="fld"><span>Exercises (one per line: name reps×weight)</span><textarea class="inp" id="wo_ex" placeholder="Bench press 5x60&#10;Squat 5x80"></textarea></label>
    <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Save</button></div>`,
    ()=>{ const date=el('wo_date').value||todayKey(); const exercises=el('wo_ex').value.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{ const m=l.match(/(.+?)\s+(\d+)\s*[x×]\s*(\d+(?:\.\d+)?)/i); if(m) return {name:m[1].trim(),sets:[{reps:+m[2],weight:+m[3]}]}; return {name:l,sets:[]}; });
 state.workouts.push({id:genId(),date,wtype:el('wo_type').value.trim()||'Workout',durationMin:parseInt(el('wo_dur').value)||null,bodyweight:parseFloat(el('wo_bw').value)||null,exercises}); save(); closeModal(); render(); toast(' Workout logged'); if(fromKey(date)<=new Date()){} });
}
function openSubjectModal(){ openModal(`<h3>New subject</h3><div class="form-row"><label class="fld"><span>Name</span><input class="inp" id="s_name" placeholder="e.g. Signals & Systems"></label><label class="fld"><span>Emoji</span><input class="inp" id="s_emoji" placeholder="" maxlength="2"></label></div><label class="fld"><span>Topics (one per line, optional)</span><textarea class="inp" id="s_topics" placeholder="Chapter 1&#10;Chapter 2"></textarea></label><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Add subject</button></div>`, ()=>{ const name=el('s_name').value.trim(); if(!name){toast('Name it');return;} const topics=el('s_topics').value.split('\n').map(x=>x.trim()).filter(Boolean).map(n=>({id:genId(),name:n,done:false})); state.subjects.push({id:genId(),name,emoji:el('s_emoji').value.trim()||ic('book'),topics}); save(); closeModal(); render(); }); }
function openAssignModal(){ const subjOpt=state.subjects.map(s=>`<option value="${attr(s.id)}">${esc(s.name)}</option>`).join(''); openModal(`<h3>Add deadline</h3><label class="fld"><span>Title</span><input class="inp" id="as_t" placeholder="e.g. Biomedical Assignment"></label><div class="form-row"><label class="fld"><span>Type</span><select class="inp" id="as_type"><option value="assignment">Assignment</option><option value="exam">Exam</option><option value="other">Other</option></select></label><label class="fld"><span>Subject</span><select class="inp" id="as_subj"><option value="">—</option>${subjOpt}</select></label></div><label class="fld"><span>Deadline</span><input class="inp" type="date" id="as_dl" value="${todayKey()}"></label><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Add</button></div>`, ()=>{ const title=el('as_t').value.trim(); if(!title){toast('Title?');return;} state.assignments.push({id:genId(),title,atype:el('as_type').value,subjectId:el('as_subj').value||null,deadline:el('as_dl').value,done:false}); save(); closeModal(); render(); }); }
function openLogStudyModal(){ const subjOpt=state.subjects.map(s=>`<option value="${attr(s.id)}">${esc(s.name)}</option>`).join(''); openModal(`<h3>Log study time</h3><div class="form-row"><label class="fld"><span>Date</span><input class="inp" type="date" id="ls_date" value="${todayKey()}"></label><label class="fld"><span>Minutes</span><input class="inp" type="number" id="ls_min" placeholder="60"></label></div><label class="fld"><span>Subject (optional)</span><select class="inp" id="ls_subj"><option value="">—</option>${subjOpt}</select></label><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Log</button></div>`, ()=>{ const min=parseInt(el('ls_min').value); if(!min){toast('Minutes?');return;} state.studyLog.push({id:genId(),date:el('ls_date').value||todayKey(),minutes:min,subjectId:el('ls_subj').value||null}); save(); closeModal(); render(); toast('Study logged'); }); }
function openDayModal(k){ ui.curDay=k; const s=dayStats(k); const sc=dayScore(k);
  const dls=deadlinesOn(k);
  const dlBody = dls.length? `<div style="font-size:12px;font-weight:700;color:var(--text-2);margin:4px 0 6px">Events & deadlines</div>`+dls.map(a=>{ const et=evType(a.atype); return `<div class="mtask" data-action="editevent" data-id="${attr(a.id)}" style="cursor:pointer"><span class="catdot" style="background:${et.color}"></span> <span style="flex:1">${esc(a.title)} <span class="tag" style="background:${et.color}22;color:${et.color}">${et.label}</span></span>${a.time?`<span class="tag">${esc(a.time)}</span>`:''}</div>`; }).join('') : '';
  const body=s.planned? `<div style="font-size:12px;font-weight:700;color:var(--text-2);margin:8px 0 6px">Tasks</div>`+s.tasks.map(t=>`<div class="mtask ${t.done?'done':''}" data-action="taskedit" data-id="${attr(t.id)}" style="cursor:pointer"><span class="catdot" style="background:${CAT(t.category).color}"></span> <span style="flex:1">${esc(t.text)}</span>${t.startMin!=null?`<span class="tag">${fmtClock(t.startMin)}</span>`:''}${taskMinutes(t)?`<span class="tag">${fmtMin(taskMinutes(t))}</span>`:''}<span style="color:var(--muted)">${t.done?'✓':''}</span></div>`).join('') : (dls.length?'':`<div class="empty" style="padding:14px"><div>Nothing on this day yet.</div></div>`);
  const fm=focusMinutesOn(k);
  openModal(`<h3>${fmtLong(k)}</h3><div class="msub">${s.completed}/${s.planned} tasks done${s.planned?` · score ${sc}/100`:''}${fm?` · ${fmtMin(fm)} focus`:''} · tap an item to edit</div>${dlBody}${body}${s.note?`<div class="insight" style="margin-top:12px">${esc(s.note)}</div>`:''}<div class="modal-foot"><button class="btn ghost" data-action="closemodal">Close</button><button class="btn" data-action="addevent" data-date="${k}" data-type="event">${ic('calendar')} Add event</button><button class="btn primary" data-action="newtask">${ic('plus')} Add task</button></div>`);
}
function openScoreModal(){ const sb=scoreBreakdown(todayKey());
  openModal(`<h3>How today's score works</h3><div class="msub">Score = weighted average of what you actually did. Creating tasks never helps — only completing them.</div>
    ${sb.comps.map(c=>`<div class="meter" style="margin-top:0;margin-bottom:12px"><div class="mrow"><span class="lab">${c.label} <span class="tag">weight ${c.w}</span></span><span class="val">${c.detail} · ${Math.round(c.c*100)}%</span></div><div class="track"><i style="width:${c.c*100}%;background:var(--accent)"></i></div></div>`).join('')}
    <div class="insight" style="margin-top:8px">Your score today: <b>${sb.score}/100</b>. Adjust the weights in Settings.</div>
    <div class="modal-foot"><button class="btn primary" data-action="closemodal">Got it</button></div>`);
}
/* ============================================================
   PLAN — voice / text "brain dump" → tasks, exams, assignments + a day schedule
   Runs 100% locally (no server / AI needed): rule-based natural-language parsing.
   ============================================================ */
const WEEKDAYS=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
const MONTHNAMES=['january','february','march','april','may','june','july','august','september','october','november','december'];
const NUMWORDS={one:'1',two:'2',three:'3',four:'4',five:'5',six:'6',seven:'7',eight:'8',nine:'9',ten:'10',eleven:'11',twelve:'12',half:'0.5'};
function normNums(s){ return String(s||'').replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half)\b/gi, m=>NUMWORDS[m.toLowerCase()]); }
function fmtClock(min){ min=((Math.round(min)%1440)+1440)%1440; let h=Math.floor(min/60), m=min%60; const ap=h<12?'AM':'PM'; let h12=h%12; if(h12===0)h12=12; return h12+':'+pad(m)+' '+ap; }
function catEmoji(c){ return (CATS[c]&&CATS[c].emoji)||'•'; }

function parseWhen(text, base){
  const s=' '+String(text).toLowerCase()+' ';
  const b=new Date(base); b.setHours(0,0,0,0);
  if(/\bday after tomorrow\b/.test(s)) return keyOf(addDays(b,2));
  if(/\btomorrow\b|\btmrw\b|\btomo\b/.test(s)) return keyOf(addDays(b,1));
  if(/\btoday\b|\btonight\b/.test(s)) return keyOf(b);
  // month name (full or 3-letter)
  let mo=-1; for(let i=0;i<12;i++){ if(new RegExp('\\b'+MONTHNAMES[i].slice(0,3)+'[a-z]*\\b').test(s)) { mo=i; break; } }
  let dm=null;
  let m=s.match(/\b(\d{1,2})\s*(?:st|nd|rd|th)\b/) || s.match(/\bon the (\d{1,2})\b/);
  if(m) dm=parseInt(m[1],10);
  if(dm==null && mo>=0){ const mm=s.match(new RegExp(MONTHNAMES[mo].slice(0,3)+'[a-z]*\\s+(\\d{1,2})')) || s.match(new RegExp('(\\d{1,2})\\s*(?:st|nd|rd|th)?\\s+'+MONTHNAMES[mo].slice(0,3))); if(mm) dm=parseInt(mm[1],10); }
  const dmy=s.match(/\b(\d{1,2})[\/\-](\d{1,2})\b/); if(dmy){ dm=parseInt(dmy[1],10); mo=parseInt(dmy[2],10)-1; }
  if(dm!=null && dm>=1 && dm<=31){
    let mm=(mo>=0?mo:b.getMonth()); let d=new Date(b.getFullYear(),mm,dm); d.setHours(0,0,0,0);
    if(d<b){ d = mo>=0 ? new Date(b.getFullYear()+1,mm,dm) : new Date(b.getFullYear(),mm+1,dm); }
    return keyOf(d);
  }
  for(let i=0;i<7;i++){ if(new RegExp('\\b'+WEEKDAYS[i]+'\\b').test(s)){ let diff=(i-b.getDay()+7)%7; if(diff===0) diff=7; return keyOf(addDays(b,diff)); } }
  return null;
}
function parseDurMin(text){
  const m=String(text).toLowerCase().match(/(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|minutes?|mins?|m)\b/);
  if(!m) return null;
  const n=parseFloat(m[1]); return /^(h|hour|hr)/.test(m[2]) ? Math.round(n*60) : Math.round(n);
}
function _t12(h,mm,ap,ctx){
  h=parseInt(h,10); mm=mm?parseInt(mm,10):0;
  ap=(ap||'').toLowerCase(); if(!ap){ if(/evening|night|pm/.test(ctx)) ap='pm'; else if(/morning|am/.test(ctx)) ap='am'; }
  if(ap==='pm'&&h<12) h+=12; if(ap==='am'&&h===12) h=0;
  if(!ap && h>=1 && h<=7) h+=12; // bare 1–7 → afternoon/evening (typical)
  return h*60+mm;
}
function parseTimes(text){
  const s=String(text).toLowerCase();
  let m=s.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*(?:to|until|till|[-–—])\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);
  if(m){ let start=_t12(m[1],m[2],m[3]||m[6],s), end=_t12(m[4],m[5],m[6]||m[3],s); if(end<=start) end+=720; return {startMin:start,endMin:end}; }
  m=s.match(/\bat\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/) || s.match(/\b(\d{1,2}):(\d{2})\s*(am|pm)?/);
  if(m){ return {startMin:_t12(m[1],m[2],m[3],s)}; }
  return null;
}
function classifyClause(c){
  c=' '+c.toLowerCase()+' ';
  if(/\bexam\b|\btest\b|\bquiz\b|\bviva\b|\bmid ?term\b|\bfinals?\b|\bpaper\b|\bpractical\b|\bprac\b|\bpresentation\b/.test(c)) return 'exam';
  if(/\bassignment\b|\bhomework\b|\bsubmit\b|\bsubmission\b|\bdue\b|\bdeadline\b|\bhand ?in\b|\bturn ?in\b/.test(c)) return 'assignment';
  if(/\bmeeting\b|\bcall\b|\bappointment\b|\binterview\b/.test(c)) return 'meeting';
  if(/\bgym\b|\bworkout\b|\bwork\s?out\b|\bexercise\b|\bcardio\b|\brun\b|\blift/.test(c)) return 'gym';
  if(/\bstud(y|ies|ying)\b|\brevis\w*\b|\bread(ing)?\b|\blecture\b|\bclass\b|\bnotes\b|\bpractice\b/.test(c)) return 'study';
  if(/\bbusiness\b|\bwork\b|\bproject\b|\bemail\b|\bclient\b|\boffice\b/.test(c)) return 'work';
  return 'general';
}
function cleanTitle(cl){
  let t=' '+cl+' ';
  t=t.replace(/\b(on|by|due|the|this|next|coming|for|at|from|to|of|i|have|has|had|got|gotta|need|needs|want|wanna|plan|planning|planned|going|gonna|go|will|am|is|a|an|my|do|doing)\b/gi,' ');
  MONTHNAMES.forEach(mn=>{ t=t.replace(new RegExp('\\b'+mn.slice(0,3)+'[a-z]*\\b','gi'),' '); });
  WEEKDAYS.forEach(w=>{ t=t.replace(new RegExp('\\b'+w+'\\b','gi'),' '); });
  t=t.replace(/\b(tomorrow|today|tonight|tmrw|tomo|day after tomorrow|day after)\b/gi,' ');
  t=t.replace(/\b\d{1,2}[:.]\d{2}\s*(am|pm)?\b/gi,' ').replace(/\b(am|pm)\b/gi,' ');
  t=t.replace(/\b(\d{1,2})\s*(?:st|nd|rd|th)?\b/gi,' ');
  t=t.replace(/\b(hours?|hrs?|minutes?|mins?)\b/gi,' ');
  t=t.replace(/[^\w &+/-]/g,' ').replace(/\s+/g,' ').trim();
  return t.replace(/^\w/,c=>c.toUpperCase());
}
function niceLabel(cl, kind){
  let t=cleanTitle(cl);
  if(!t) t={gym:'Gym',study:'Study',work:'Work',meeting:'Meeting',general:'Task'}[kind]||'Task';
  return t;
}
function parseBrainDump(text, defDate){
  const items=[];
  const raw=normNums(text);
  const globalDate=parseWhen(raw, new Date());
  const clauses=raw.split(/\n|,|;|\.|\band\b|\balso\b|\bplus\b|\bthen\b|\bafter that\b/i).map(x=>x.trim()).filter(x=>x.replace(/[^a-z0-9]/gi,'').length>1);
  clauses.forEach(cl=>{
    const kind=classifyClause(cl);
    const when=parseWhen(cl, new Date());
    const dur=parseDurMin(cl);
    const times=parseTimes(cl);
    const date=when||globalDate||defDate;
    if(kind==='exam'){ let ti=cleanTitle(cl); if(!/exam|test|quiz|viva|paper|practical|prac|presentation|final|mid ?term/i.test(ti)) ti=ti+' exam'; items.push({kind:'exam', title:ti||'Exam', date}); return; }
    if(kind==='assignment'){ let ti=cleanTitle(cl); if(!/assignment|homework|submission|deadline/i.test(ti)) ti=ti+' assignment'; items.push({kind:'assignment', title:ti||'Assignment', date}); return; }
    const cat = kind==='gym'?'gym' : kind==='study'?'academics' : (kind==='meeting'||kind==='work')?'work' : 'general';
    const item={kind:'task', text:niceLabel(cl,kind), category:cat, date, estMin:dur||null};
    if(times){ item.startMin=times.startMin; if(times.endMin!=null){ item.endMin=times.endMin; if(!item.estMin && times.endMin>times.startMin) item.estMin=times.endMin-times.startMin; } }
    items.push(item);
  });
  return {items, scheduleDate: globalDate||defDate};
}
function applyPlanItems(items){
  let nTasks=0,nExam=0,nAssign=0,capped=0;
  const dayUsed={};
  const usedFor=k=>{ if(dayUsed[k]==null) dayUsed[k]=(getDay(k).tasks||[]).reduce((a,x)=>a+taskMinutes(x),0); return dayUsed[k]; };
  items.forEach(it=>{
    if(it.kind==='exam'){ state.assignments.push({id:genId(),title:it.title||'Exam',atype:'exam',subjectId:null,deadline:it.date,done:false}); nExam++; }
    else if(it.kind==='assignment'){ state.assignments.push({id:genId(),title:it.title||'Assignment',atype:'assignment',subjectId:null,deadline:it.date,done:false}); nAssign++; }
    else {
      const d=ensureDay(it.date);
      // realistic-limits: no single task > 24h, and a day can't exceed 24h total
      let dur = it.estMin ? Math.min(1440, Math.max(1, it.estMin)) : 0;
      const avail = 1440 - usedFor(it.date);
      if(dur>Math.max(0,avail)){ dur = Math.max(0, avail); capped++; }
      const cat = CATS[it.category] ? it.category : 'general';
      const t={id:genId(), text:it.text||'Task', category:cat, done:false, ts:Date.now()};
      if(dur>0) t.estMin=dur;
      if(it.startMin!=null){ t.startMin=it.startMin; if(dur>0) t.endMin=Math.min(1440, it.startMin+dur); }
      dayUsed[it.date]=usedFor(it.date)+dur;
      d.tasks.push(t); nTasks++;
    }
  });
  save(); return {nTasks,nExam,nAssign,capped};
}

/* ---- day schedule generator (fits flexible tasks around prayers + fixed events) ---- */
function buildDaySchedule(k){
  const day=getDay(k); const tasks=(day.tasks||[]).filter(t=>!t.done);
  let pinned=[];
  if(isIslam()){ const pt=prayerTimesFor(fromKey(k));
    pinned=PRAYERS.map(([id,label])=>({startMin:Math.round(pt[id]*60), endMin:Math.round(pt[id]*60)+15, label:label, icon:ic('crescent'), type:'prayer'}));
  } else if(!faithHidden()){ const fic=ic(faithCfg().icon);
    pinned=activePractices().filter(p=>/^\d{1,2}:\d{2}$/.test(p.time||'')).map(p=>{ const [h,m]=p.time.split(':').map(Number); const s=h*60+m; return {startMin:s, endMin:s+15, label:p.name, icon:fic, type:'prayer'}; });
  }
  const flex=[];
  tasks.forEach(t=>{
    if(t.startMin!=null){ pinned.push({startMin:t.startMin, endMin:(t.endMin!=null?t.endMin:t.startMin+(t.estMin||60)), label:t.text, icon:catEmoji(t.category), type:'fixed'}); }
    else flex.push({dur:t.estMin||45, label:t.text, icon:catEmoji(t.category), cat:t.category});
  });
  pinned.sort((a,b)=>a.startMin-b.startMin);
  const order={gym:0,academics:1,work:2,general:3};
  flex.sort((a,b)=>(order[a.cat]==null?3:order[a.cat])-(order[b.cat]==null?3:order[b.cat]));
  const out=pinned.slice();
  const dayEnd=Math.min(1439, Math.round(pt.isha*60)+90);
  let cursor=Math.round(pt.fajr*60);
  const nextPinnedAfter=t=>{ let best=null; pinned.forEach(p=>{ if(p.startMin>=t && (!best||p.startMin<best.startMin)) best=p; }); return best; };
  flex.forEach(f=>{
    let placed=false, guard=0;
    while(!placed && cursor<dayEnd && guard++<60){
      const inside=pinned.find(p=>cursor>=p.startMin && cursor<p.endMin);
      if(inside){ cursor=inside.endMin+5; continue; }
      const np=nextPinnedAfter(cursor); const gapEnd=np?np.startMin:dayEnd; const avail=gapEnd-cursor;
      if(avail>=Math.min(f.dur,25)){ const dur=Math.min(f.dur,avail); out.push({startMin:cursor,endMin:cursor+dur,label:f.label,icon:f.icon,type:'task'}); cursor+=dur+10; placed=true; }
      else if(np){ cursor=np.endMin+5; } else break;
    }
    if(!placed) out.push({startMin:null,endMin:null,label:f.label,icon:f.icon,type:'task',unscheduled:true});
  });
  return out.sort((a,b)=>{ if(a.startMin==null) return 1; if(b.startMin==null) return -1; return a.startMin-b.startMin; });
}
function scheduleRows(k){
  const sch=buildDaySchedule(k); if(!sch.length) return '';
  return sch.map(b=>{
    if(b.unscheduled) return `<div class="dl"><span class="dwhen mono" style="min-width:66px;color:var(--muted)">—</span><span class="lp" style="background:var(--muted)"></span><span class="dtx">${b.icon||''} ${esc(b.label)}</span><span class="dwhen">no free slot</span></div>`;
    const col=b.type==='prayer'?'var(--faith)':b.type==='fixed'?'var(--warn)':'var(--accent)';
    return `<div class="dl"><span class="dwhen mono" style="min-width:66px;color:var(--text-2)">${fmtClock(b.startMin)}</span><span class="lp" style="background:${col}"></span><span class="dtx">${b.icon||''} ${esc(b.label)}</span><span class="dwhen">${b.endMin!=null?fmtMin(b.endMin-b.startMin):''}</span></div>`;
  }).join('');
}

/* ---- plan modal (voice + text) ---- */
let _rec=null, _recOn=false, _recBase='', _recGotResult=false, _recWatch=null;
/* Device-appropriate built-in dictation instructions (always works, no cloud needed). */
function dictHelp(){ const ua=navigator.userAgent||'';
  if(/Android/i.test(ua)) return 'tap the box above, then the <b>microphone key</b> on your keyboard';
  if(/iPhone|iPad|iPod/i.test(ua)) return 'tap the box above, then the <b>microphone</b> on your keyboard';
  if(/Windows|Win32|Win64/i.test(ua)) return 'click the box above and press <b>Win + H</b>';
  if(/Mac/i.test(ua)) return 'click the box above and press <b>Fn</b> twice (macOS Dictation)';
  return "use your device's built-in voice typing";
}
function micTip(html,warn){ const h=el('micHint'); if(h){ h.innerHTML=''+html; h.style.color=warn===false?'var(--accent)':'var(--warn)'; } }
function setMicBtn(on){ const b=el('planMic'); if(b){ b.innerHTML=on?(ic('stop')+' Stop'):(ic('mic')+' Speak'); b.classList.toggle('primary',on); } }
function toggleVoice(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ micTip('This browser has no built-in voice. Click the box and press <b>Win + H</b> to use Windows voice typing.'); return; }
  if(_recOn){ stopVoice(); micTip('Added. Tap <b>Preview →</b> to sort it into your day.',false); return; }
  const ta=el('planText'); if(!ta) return;
  _recOn=true; _recGotResult=false; _recBase=ta.value.trim(); setMicBtn(true);
  micTip('Listening… speak naturally — short pauses are fine. Tap <b>Stop</b> when done.',false);
  // Watchdog: if the browser's speech service returns nothing, guide to reliable OS dictation.
  clearTimeout(_recWatch); _recWatch=setTimeout(()=>{ if(_recOn && !_recGotResult){ micTip("I don't hear words coming through — this browser's speech service may be blocked here. For reliable dictation, "+dictHelp()+", then tap <b>Preview →</b>. (The typing box still works too.)"); } }, 6500);
  startRec(SR);
}
function stopVoice(){ _recOn=false; clearTimeout(_recWatch); try{ _rec&&_rec.stop(); }catch(e){} setMicBtn(false); }
function startRec(SR){
  try{
    _rec=new SR(); _rec.lang='en-US'; _rec.interimResults=true; _rec.continuous=true; try{_rec.maxAlternatives=1;}catch(e){}
    _rec.onresult=e=>{ const ta=el('planText'); if(!ta) return; _recGotResult=true; clearTimeout(_recWatch); let fin='',intr='';
      for(let i=e.resultIndex;i<e.results.length;i++){ const r=e.results[i]; if(r.isFinal) fin+=r[0].transcript+' '; else intr+=r[0].transcript+' '; }
      if(fin) _recBase=(_recBase?_recBase+' ':'')+fin.trim();
      ta.value=(_recBase?_recBase+' ':'')+intr.trim();
    };
    _rec.onerror=ev=>{ const err=(ev&&ev.error)||'error';
      if(err==='no-speech'||err==='aborted') return;              // harmless — keep listening (onend restarts)
      if(/not-allowed|service-not-allowed|denied/i.test(err)){ stopVoice(); micTip("The browser blocked the mic. Click the padlock in the address bar → set Microphone to <b>Allow</b>, reload, and try again. Or "+dictHelp()+"."); }
      else if(err==='network'){ clearTimeout(_recWatch); micTip("Can't reach this browser's speech service — retrying. If it keeps failing, "+dictHelp()+" to dictate reliably."); }
      else micTip('Voice: '+err+'. You can '+dictHelp()+', or just type.');
    };
    _rec.onend=()=>{ // Chrome auto-ends on any pause — keep it alive until the user taps Stop
      if(_recOn){ const ta=el('planText'); if(ta) _recBase=ta.value.trim(); try{ _rec.start(); }catch(e){ setTimeout(()=>{ if(_recOn) startRec(SR); },300); } }
      else setMicBtn(false);
    };
    _rec.start();
  }catch(e){ _recOn=false; setMicBtn(false); micTip("Couldn't start the mic. Click the box and press <b>Win + H</b>, or just type."); }
}
function openPlanModal(defDate){
  window.__planItems=[];
  openModal(`<h3>Plan your day</h3><div class="msub">Speak or type in plain words — I'll sort it into tasks, exams, assignments and build a schedule. Mention the day too (“tomorrow”, “on the 25th”).</div>
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap"><span style="font-size:12px;color:var(--text-2)">Default day (if you don't say one):</span><input class="inp" type="date" id="plan_date" value="${defDate}" style="max-width:170px" data-stop></div>
    <textarea class="inp" id="planText" style="min-height:104px" placeholder="e.g. Tomorrow gym for 3 hours, study 5 hours, meeting 7:30 to 9 pm, economics exam on the 25th, physiology assignment due the 14th" data-stop></textarea>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" id="planMic" data-stop>${ic('mic')} Speak</button><button class="btn primary" id="planParse" data-stop>Preview →</button></div>
    <div id="micHint" style="font-size:11.5px;color:var(--text-2);margin-top:8px;line-height:1.55"></div>
    <div id="planPreview" style="margin-top:12px"></div>
    <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Close</button><button class="btn primary" id="planAdd" data-stop style="display:none">${ic('plus')} Add to tracker</button></div>`);
  setTimeout(()=>{ const mic=el('planMic'); if(mic) mic.onclick=toggleVoice; const pr=el('planParse'); if(pr) pr.onclick=doPlanPreview; const ad=el('planAdd'); if(ad) ad.onclick=doPlanAdd; const ta=el('planText'); if(ta) ta.focus();
    const hint=el('micHint'); if(hint){ hint.innerHTML = (location.protocol==='file:')
      ? '<b>Talk instead of type:</b> '+dictHelp()+', then just speak — your device fills it in, then tap <b>Preview →</b>. <span style="color:var(--muted)">(Browsers block the in-app Speak button on files opened directly; built-in dictation works everywhere.)</span>'
      : 'Tap <b>Speak</b> to dictate in-app — or, for the most reliable results, '+dictHelp()+'.'; }
  },50);
}
function doPlanPreview(){
  if(_recOn){ stopVoice(); } else if(_rec){ try{_rec.stop();}catch(e){} }
  const text=(el('planText').value||'').trim(); if(!text){ toast('Say or type something first'); return; }
  const {items}=parseBrainDump(text, el('plan_date').value||todayKey());
  window.__planItems=items;
  const box=el('planPreview');
  if(!items.length){ box.innerHTML='<div class="insight">Couldn’t pick anything out — try shorter phrases separated by commas.</div>'; el('planAdd').style.display='none'; return; }
  box.innerHTML='<div style="font-size:12px;color:var(--text-2);margin-bottom:6px">Found '+items.length+' — untick anything wrong:</div>'+items.map((it,i)=>{
    let d = it.kind==='task' ? (''+esc(it.text)+' <span class="tag">'+CAT(it.category).short+'</span>'+(it.estMin?' <span class="tag">'+fmtMin(it.estMin)+'</span>':'')+(it.startMin!=null?' <span class="tag">'+fmtClock(it.startMin)+'</span>':'')+' <span class="tag">'+fmtShortK(it.date)+'</span>')
      : it.kind==='exam' ? (''+esc(it.title)+' <span class="tag">'+fmtShortK(it.date)+'</span>')
      : (''+esc(it.title)+' <span class="tag">'+fmtShortK(it.date)+'</span>');
    return '<label class="mtask" data-stop style="cursor:pointer;align-items:flex-start"><input type="checkbox" checked data-pi="'+i+'" style="width:auto;margin-top:3px"> <span>'+d+'</span></label>';
  }).join('');
  el('planAdd').style.display='';
}
function doPlanAdd(){
  const items=(window.__planItems||[]).filter((it,i)=>{ const c=document.querySelector('[data-pi="'+i+'"]'); return c?c.checked:true; });
  if(!items.length){ toast('Nothing ticked'); return; }
  const r=applyPlanItems(items); closeModal(); render();
  const parts=[]; if(r.nTasks)parts.push(r.nTasks+' task'+(r.nTasks>1?'s':'')); if(r.nExam)parts.push(r.nExam+' exam'+(r.nExam>1?'s':'')); if(r.nAssign)parts.push(r.nAssign+' assignment'+(r.nAssign>1?'s':''));
  toast('Added '+(parts.join(', ')||'items')+(r.capped?' · trimmed to fit 24h':'')); celebrate();
}
function deadlinesOn(k){ return state.assignments.filter(a=>!a.done && a.deadline===k); }

/* ---------------- faith / time / money modals + helpers ---------------- */
function openQuranLog(){ const d=getDay(todayKey()).dailyQuran||{}; openModal(`<h3>Daily Quran</h3><div class="msub">Optional — keep it simple.</div>
   <div class="form-row"><label class="fld"><span>Minutes</span><input class="inp" type="number" id="q_min" value="${esc(d.minutes||'')}" placeholder="e.g. 15"></label><label class="fld"><span>Pages</span><input class="inp" type="number" id="q_pages" value="${esc(d.pages||'')}" placeholder="optional"></label></div>
  <label class="fld"><span>Surah / portion</span><input class="inp" id="q_portion" value="${esc(d.portion||'')}" placeholder="e.g. Al-Baqarah 1–20"></label>
  <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Save</button></div>`,
  ()=>{ const dd=ensureDay(todayKey()); dd.dailyQuran={done:true, minutes:parseInt(el('q_min').value)||null, pages:parseInt(el('q_pages').value)||null, portion:el('q_portion').value.trim()||null}; save(); closeModal(); render(); }); }
function openPracticeModal(id){
  const p = id ? activePractices().find(x=>x.id===id) : null;
  openModal(`<h3>${p?'Edit practice':'Add practice'}</h3><div class="msub">Your own daily ritual — tracked with care, never scored.</div>
    <label class="fld"><span>Name</span><input class="inp" id="pr_name" value="${p?esc(p.name):''}" placeholder="e.g. Morning meditation"></label>
    <div class="form-row"><label class="fld"><span>Time (optional)</span><input class="inp" type="time" id="pr_time" value="${p?esc(p.time||''):''}"></label>
      <label class="fld"><span>Note (optional)</span><input class="inp" id="pr_note" value="${p?esc(p.note||''):''}" placeholder="optional"></label></div>
    <div class="modal-foot">${p?`<button class="btn ghost" id="pr_del" style="margin-right:auto;color:var(--bad)">${ic('trash')} Delete</button>`:''}<button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">${p?'Save':'Add'}</button></div>`,
  ()=>{ const name=el('pr_name').value.trim(); if(!name){ toast('Give it a name'); return; }
    const obj={name, time:el('pr_time').value||'', note:el('pr_note').value.trim()};
    if(p){ Object.assign(p, obj); } else { state.faithPractices.push({id:genId(), createdAt:Date.now(), ...obj}); }
    save(); closeModal(); render(); });
  if(p){ setTimeout(()=>{ const d=el('pr_del'); if(d) d.onclick=()=>{ if(confirm('Delete this practice?')){ state.faithPractices=activePractices().filter(x=>x.id!==id); save(); closeModal(); render(); } }; },50); }
}
function openAreaModal(id){
  const a=id?areaById(id):null; const isCustom=!a||a.kind==='custom';
  window.__arIcon=a?(a.icon||'star'):'star'; window.__arColor=a?(a.color||AREA_COLORS[0]):AREA_COLORS[0];
  const iconSeg=`<div class="segmented" id="ar_iconseg" style="flex-wrap:wrap;gap:4px">${AREA_ICONS.map(nm=>`<button type="button" data-action="ariconpick" data-ic="${nm}" class="${window.__arIcon===nm?'active':''}" style="padding:6px 8px">${ic(nm)}</button>`).join('')}</div>`;
  const colSeg=`<div class="segmented" id="ar_colseg" style="flex-wrap:wrap;gap:4px">${AREA_COLORS.map(c=>`<button type="button" data-action="arcolpick" data-col="${c}" class="${window.__arColor===c?'active':''}" style="padding:6px 9px"><span style="width:15px;height:15px;border-radius:50%;background:${c};display:inline-block;vertical-align:-2px"></span></button>`).join('')}</div>`;
  openModal(`<h3>${a?'Edit area':'New life area'}</h3><div class="msub">${a&&!isCustom?'Rename, restyle or hide this built-in area.':'A custom area gets its own page for tasks, habits &amp; goals.'}</div>
    <label class="fld"><span>Name</span><input class="inp" id="ar_name" value="${a?esc(a.name):''}" placeholder="e.g. Sports, Business, Music"></label>
    <label class="fld"><span>Icon</span>${iconSeg}</label>
    ${isCustom?`<label class="fld"><span>Colour</span>${colSeg}</label>`:''}
    <label class="fld" style="display:flex;align-items:center;gap:10px;margin-top:4px"><input type="checkbox" id="ar_enabled" ${!a||a.enabled!==false?'checked':''} style="width:auto"><span style="margin:0">Show in the sidebar</span></label>
    <div class="modal-foot">${(a&&a.kind==='custom')?`<button class="btn" id="ar_del" style="margin-right:auto;color:var(--bad)">${ic('trash')} Delete</button>`:''}<button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">${a?'Save':'Add area'}</button></div>`,
  ()=>{ const name=el('ar_name').value.trim(); if(!name){ toast('Name it'); return; }
    const icon=window.__arIcon||'star', color=window.__arColor||AREA_COLORS[0], enabled=el('ar_enabled').checked;
    if(a){ a.name=name; a.icon=icon; if(a.kind==='custom') a.color=color; a.enabled=enabled; }
    else { state.settings.areas.push({id:'area_'+genId(), name, icon, color, kind:'custom', enabled}); }
    save(); syncAreas(); closeModal(); render(); toast(a?'Area saved':'Area added'); });
  if(a&&a.kind==='custom'){ setTimeout(()=>{ const d=el('ar_del'); if(d) d.onclick=()=>{ if(confirm('Delete this area? Its tasks, habits and goals stay but fall back to General.')){ state.settings.areas=areas().filter(x=>x.id!==id); if(ui.view==='area:'+id) ui.view='dashboard'; save(); syncAreas(); closeModal(); render(); } }; },50); }
}
function openTimeLog(){ openModal(`<h3>Log time</h3><div class="form-row"><label class="fld"><span>Category</span><select class="inp" id="tl_cat">${TIME_CATS.map(([c,e,l])=>`<option value="${c}">${e} ${l}</option>`).join('')}</select></label><label class="fld"><span>Minutes</span><input class="inp" type="number" id="tl_min" placeholder="e.g. 60"></label></div><label class="fld"><span>Date</span><input class="inp" type="date" id="tl_date" value="${todayKey()}"></label><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Log</button></div>`,
  ()=>{ const min=parseInt(el('tl_min').value); if(!min){toast('Minutes?');return;} state.timeLog.push({id:genId(),date:el('tl_date').value||todayKey(),category:el('tl_cat').value,minutes:min}); save(); closeModal(); render(); toast('Time logged'); }); }
function openExpenseModal(){ openModal(`<h3>Add expense</h3><div class="form-row"><label class="fld"><span>Category</span><select class="inp" id="ex_cat">${EXP_CATS.map(([c,e,l])=>`<option value="${c}">${e} ${l}</option>`).join('')}</select></label><label class="fld"><span>Amount</span><input class="inp" type="number" step="0.01" id="ex_amt" placeholder="0"></label></div><div class="form-row"><label class="fld"><span>Note</span><input class="inp" id="ex_note" placeholder="optional"></label><label class="fld"><span>Date</span><input class="inp" type="date" id="ex_date" value="${todayKey()}"></label></div><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Add</button></div>`,
  ()=>{ const amt=parseFloat(el('ex_amt').value); if(!amt){toast('Amount?');return;} state.expenses.push({id:genId(),date:el('ex_date').value||todayKey(),category:el('ex_cat').value,amount:amt,note:el('ex_note').value.trim()}); save(); closeModal(); render(); toast('Expense added'); }); }
function openMoreMenu(){
  // Only what's NOT already in the bottom bar (Home/Tasks/Calendar/Habits live there)
  const items=[['focus','Focus','target']];
  if(state.settings.fitness&&state.settings.fitness.enabled) items.push(['fitness','Fitness & Health','dumbbell']);
  items.push(['goals','Goals','flag'],['finance','Finances','coin']);
  if(!faithHidden()) items.push(['faith', faithCfg().nav, faithCfg().icon]);
  items.push(['settings','Settings','gear']);
  const body=items.map(([v,label,icn])=>`<button class="more-item ${ui.view===v?'active':''}" data-action="gonav" data-view="${attr(v)}"><span class="more-ic">${ic(icn)}</span><span>${esc(label)}</span></button>`).join('');
  openModal(`<h3>All sections</h3><div class="more-grid">${body}</div><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Close</button></div>`);
}
function openEventModal(id, defDate, defType){
  const e = id ? state.assignments.find(x=>x.id===id) : null;
  const type = e?e.atype:(defType||'exam');
  openModal(`<h3>${e?'Edit event':'Add to calendar'}</h3><div class="msub">Exams, assignments, meetings, deadlines — they'll show on your calendar.</div>
    <label class="fld"><span>Title</span><input class="inp" id="ev_title" value="${e?esc(e.title):''}" placeholder="e.g. Economics exam / Client meeting"></label>
    <div class="form-row"><label class="fld"><span>Type</span><select class="inp" id="ev_type">${Object.keys(EVENT_TYPES).map(k=>`<option value="${k}" ${type===k?'selected':''}>${EVENT_TYPES[k].label}</option>`).join('')}</select></label>
      <label class="fld"><span>Date</span><input class="inp" type="date" id="ev_date" value="${esc(e?e.deadline:(defDate||todayKey()))}"></label></div>
    <label class="fld"><span>Time (optional)</span><input class="inp" type="time" id="ev_time" value="${esc(e&&e.time?e.time:'')}"></label>
    <div class="modal-foot">${e?`<button class="btn" id="ev_del" style="margin-right:auto;color:var(--bad)">${ic('trash')} Delete</button>`:''}<button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">${e?'Save':'Add'}</button></div>`,
  ()=>{ const title=el('ev_title').value.trim(); if(!title){ toast('Give it a title'); return; }
    const obj={title, atype:el('ev_type').value, deadline:el('ev_date').value||todayKey(), time:el('ev_time').value||''};
    if(e){ Object.assign(e,obj); } else { state.assignments.push({id:genId(), subjectId:null, done:false, ...obj}); }
    save(); closeModal(); render(); toast(e?'Event saved':'Added to calendar'); });
  if(e){ setTimeout(()=>{ const d=el('ev_del'); if(d) d.onclick=()=>{ if(confirm('Delete this event?')){ state.assignments=state.assignments.filter(x=>x.id!==id); save(); closeModal(); render(); } }; },50); }
}
function openFitProfile(){ const f=fit();
  openModal(`<h3>Body &amp; goal</h3><div class="msub">Used for BMI and your daily calorie needs. Private to this device.</div>
    <div class="form-row"><label class="fld"><span>Sex</span><select class="inp" id="ft_sex"><option value="">—</option><option value="male" ${f.sex==='male'?'selected':''}>Male</option><option value="female" ${f.sex==='female'?'selected':''}>Female</option></select></label>
      <label class="fld"><span>Age</span><input class="inp" type="number" id="ft_age" min="5" max="120" value="${esc(f.age||'')}"></label></div>
    <div class="form-row"><label class="fld"><span>Height (cm)</span><input class="inp" type="number" id="ft_h" min="80" max="250" value="${esc(f.heightCm||'')}"></label>
      <label class="fld"><span>Current weight (kg)</span><input class="inp" type="number" step="0.1" id="ft_w" value="${esc(curWeight()||'')}"></label></div>
    <label class="fld"><span>Activity level</span><select class="inp" id="ft_act">${Object.keys(ACTIVITY_LABELS).map(a=>`<option value="${a}" ${f.activity===a?'selected':''}>${ACTIVITY_LABELS[a]}</option>`).join('')}</select></label>
    <div class="form-row"><label class="fld"><span>Target weight (kg)</span><input class="inp" type="number" step="0.1" id="ft_tw" value="${esc(f.targetWeight||'')}"></label>
      <label class="fld"><span>Target date</span><input class="inp" type="date" id="ft_td" value="${esc(f.targetDate||'')}"></label></div>
    <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Save</button></div>`,
  ()=>{ const f=fit(); f.sex=el('ft_sex').value; f.age=parseInt(el('ft_age').value)||null; f.heightCm=parseFloat(el('ft_h').value)||null; f.activity=el('ft_act').value||'moderate'; f.targetWeight=parseFloat(el('ft_tw').value)||null; f.targetDate=el('ft_td').value||'';
    const w=parseFloat(el('ft_w').value); if(w>0) recordWeight(w); save(); closeModal(); render(); toast('Saved'); });
}
function recordWeight(kg){ const f=fit(); const tk=todayKey(); const ex=arr(f.weightLog).find(x=>x.date===tk); if(ex) ex.kg=kg; else f.weightLog.push({id:genId(),date:tk,kg}); }
function openWeightModal(){ openModal(`<h3>Log weight</h3>
    <div class="form-row"><label class="fld"><span>Weight (kg)</span><input class="inp" type="number" step="0.1" id="wl_kg" value="${esc(curWeight()||'')}"></label>
      <label class="fld"><span>Date</span><input class="inp" type="date" id="wl_date" value="${todayKey()}"></label></div>
    <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Save</button></div>`,
  ()=>{ const kg=parseFloat(el('wl_kg').value); if(!(kg>0)){ toast('Enter a weight'); return; } const dt=el('wl_date').value||todayKey(); const f=fit(); const ex=arr(f.weightLog).find(x=>x.date===dt); if(ex)ex.kg=kg; else f.weightLog.push({id:genId(),date:dt,kg}); save(); closeModal(); render(); toast('Weight logged'); }); }
function runFoodEstimate(){ const ta=el('fd_text'); if(!ta) return; const r=estimateCalories(ta.value); const c=el('fd_cal'), h=el('fd_hint'); if(c) c.value=r.cal||'';
  if(h){ if(r.found.length){ h.innerHTML = 'Recognised: '+r.found.map(esc).join(', ')+` <b>· ~${r.cal} kcal</b> · P${r.p} C${r.c} F${r.f}g`; }
    else { h.innerHTML = ta.value.trim()?'Not in my food list — type the calories yourself.':''; } } }
function openFoodModal(){
  openModal(`<h3>Log food</h3><div class="msub">Type what you ate — e.g. "2 roti, dal, rice" or "dosa and chai". I'll estimate the calories (edit if needed).</div>
    <div class="form-row"><label class="fld"><span>Meal</span><select class="inp" id="fd_meal">${['Breakfast','Lunch','Dinner','Snacks'].map(m=>`<option>${m}</option>`).join('')}</select></label>
      <label class="fld"><span>Date</span><input class="inp" type="date" id="fd_date" value="${todayKey()}"></label></div>
    <label class="fld"><span>What did you eat?</span><input class="inp" id="fd_text" placeholder="e.g. 2 roti, dal, rice, salad"></label>
    <div class="form-row"><label class="fld"><span>Calories (auto — edit if needed)</span><input class="inp" type="number" id="fd_cal" min="0" placeholder="0"></label>
      <label class="fld" style="align-self:end"><button class="btn" data-action="estcal" type="button">${ic('bolt')} Re-estimate</button></label></div>
    <div id="fd_hint" style="font-size:11.5px;color:var(--text-2);margin-top:2px"></div>
    <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Add</button></div>`,
  ()=>{ const text=el('fd_text').value.trim(); if(!text){ toast('Type what you ate'); return; }
    const est=estimateCalories(text); let cal=parseInt(el('fd_cal').value); const auto=(!(cal>=0)||el('fd_cal').value==='');
    if(auto){ cal=est.cal; }
    /* keep macros proportional to the final (possibly edited) calories so the breakdown stays honest */
    const sc = (est.cal>0 && cal>0) ? cal/est.cal : (auto?1:0);
    const f=fit(); f.food.push({id:genId(),date:el('fd_date').value||todayKey(),meal:el('fd_meal').value,text,cal:cal||0,
      p:Math.round(est.p*sc), c:Math.round(est.c*sc), f:Math.round(est.f*sc)});
    save(); closeModal(); render(); toast('Food logged'); });
  setTimeout(()=>{ const ta=el('fd_text'); if(ta) ta.addEventListener('input',runFoodEstimate); },40);
}
function openBurnModal(){ openModal(`<h3>Log workout / activity</h3><div class="msub">Roughly how many calories did you burn? (gym, run, sport…)</div>
    <label class="fld"><span>Activity</span><input class="inp" id="bn_text" placeholder="e.g. Gym, running 5 km"></label>
    <div class="form-row"><label class="fld"><span>Calories burned</span><input class="inp" type="number" id="bn_cal" min="0" placeholder="e.g. 300"></label>
      <label class="fld"><span>Date</span><input class="inp" type="date" id="bn_date" value="${todayKey()}"></label></div>
    <div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Add</button></div>`,
  ()=>{ const cal=parseInt(el('bn_cal').value); if(!(cal>0)){ toast('Enter calories burned'); return; } const f=fit(); f.burn.push({id:genId(),date:el('bn_date').value||todayKey(),text:el('bn_text').value.trim()||'Workout',cal}); save(); closeModal(); render(); toast('Logged'); }); }
function openVisionModal(){ openModal(`<h3>December Me — your vision</h3><label class="fld"><span>Who do you want to be by December?</span><textarea class="inp" id="dm_vision" placeholder="Fitter, sharper, more disciplined, consistent in prayer…">${esc((state.decemberMe||{}).vision||'')}</textarea></label><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Save</button></div>`,
  ()=>{ state.decemberMe=state.decemberMe||{vision:'',targets:[]}; state.decemberMe.vision=el('dm_vision').value.trim(); save(); closeModal(); render(); }); }
function openDmTargetModal(){ openModal(`<h3>Add December target</h3><label class="fld"><span>Target</span><input class="inp" id="dt_label" placeholder="e.g. Bench press 80kg, 60 gym sessions"></label><div class="form-row"><label class="fld"><span>Auto-track</span><select class="inp" id="dt_metric"><option value="">Manual count</option><option value="gym">Gym days</option><option value="study_hrs">Study hours</option><option value="focus_hrs">Focus hours</option><option value="tasks">Tasks done</option></select></label><label class="fld"><span>Target number</span><input class="inp" type="number" id="dt_target" placeholder="e.g. 60"></label></div><div class="modal-foot"><button class="btn ghost" data-action="closemodal">Cancel</button><button class="btn primary" data-action="modal-submit">Add</button></div>`,
  ()=>{ const label=el('dt_label').value.trim(); if(!label){toast('Label?');return;} state.decemberMe=state.decemberMe||{vision:'',targets:[]}; state.decemberMe.targets.push({id:genId(),label,metric:el('dt_metric').value||null,target:parseInt(el('dt_target').value)||1,value:0}); save(); closeModal(); render(); }); }
function moveTaskToToday(k,id){ const src=ensureDay(k); const t=(src.tasks||[]).find(x=>x.id===id); if(!t) return; ensureDay(todayKey()).tasks.push({...t,id:genId(),done:false,doneAt:null,ts:Date.now()}); src.tasks=src.tasks.filter(x=>x.id!==id); save(); render(); toast('→ Moved to today'); }
function moveAllUnfinished(){ const lastWs=addDays(startOfWeek(new Date()),-7); let n=0; for(let d=new Date(lastWs); d<=addDays(lastWs,6); d=addDays(d,1)){ const src=ensureDay(keyOf(d)); const keep=[]; (src.tasks||[]).forEach(t=>{ if(!t.done){ ensureDay(todayKey()).tasks.push({...t,id:genId(),done:false,doneAt:null,ts:Date.now()}); n++; } else keep.push(t); }); src.tasks=keep; } save(); render(); toast(n?`→ Moved ${n} tasks to today`:'Nothing to move'); }
function saveLocationFromForm(){
  const loc=state.settings.location;
  if(el('locCity')) loc.city=el('locCity').value.trim();
  const lat=el('locLat')?parseFloat(el('locLat').value):NaN;
  const lng=el('locLng')?parseFloat(el('locLng').value):NaN;
  if(Number.isFinite(lat) && lat>=-90 && lat<=90) loc.lat=lat;
  if(Number.isFinite(lng) && lng>=-180 && lng<=180) loc.lng=lng;
  if(el('locMethod')) loc.method=el('locMethod').value;
  save();
}
function detectLocation(){ if(!navigator.geolocation){ toast('Geolocation not available — enter manually'); return; } toast('Detecting…'); navigator.geolocation.getCurrentPosition(pos=>{ const loc=state.settings.location; loc.lat=+pos.coords.latitude.toFixed(4); loc.lng=+pos.coords.longitude.toFixed(4); loc.city=loc.city||'My location'; save(); render(); toast('Location detected'); }, err=>{ toast('Could not detect (blocked on file://) — enter manually'); }); }

/* ---------------- december me panel (goals) ---------------- */
function dmProgress(it){ const from=fromKey(state.profile.startDate), to=new Date();
  if(it.metric==='gym'){ const c=rangeStats(from,to).gym; return {cur:c, pct:Math.min(1,c/(it.target||1))}; }
  if(it.metric==='study_hrs'){ const h=studyMinutesRange(from,to)/60; return {cur:Math.round(h), pct:Math.min(1,h/(it.target||1))}; }
  if(it.metric==='focus_hrs'){ const h=focusMinutesRange(from,to)/60; return {cur:Math.round(h), pct:Math.min(1,h/(it.target||1))}; }
  if(it.metric==='tasks'){ const c=rangeStats(from,to).completed; return {cur:c, pct:Math.min(1,c/(it.target||1))}; }
  return {cur:it.value||0, pct:it.target?Math.min(1,(it.value||0)/it.target):0};
}
function dmCard(it){ const p=dmProgress(it), manual=!it.metric; return `<div class="dm-card"><div class="dm-top"><span>${esc(it.label)}</span>${manual?`<span class="dm-ctrl"><button data-action="dmdec" data-id="${attr(it.id)}">−</button><b>${esc(it.value||0)}/${esc(it.target)}</b><button data-action="dminc" data-id="${attr(it.id)}">${ic('plus')}</button></span>`:`<b>${p.cur}/${esc(it.target)}</b>`}</div><div class="track"><i style="width:${p.pct*100}%;background:linear-gradient(90deg,var(--accent),var(--accent-2))"></i></div></div>`; }
function decemberMePanel(){ const dm=state.decemberMe||{vision:'',targets:[]}; const items=dm.targets||[];
  return `<div class="card december"><div class="card-head"><h3>December Me</h3><button class="btn small" data-action="editdecember">Edit vision</button></div>
    <p class="december-vision">${dm.vision? esc(dm.vision):'Define who you want to be by December — fitness, academics, skills, discipline and faith.'}</p>
    ${items.length?`<div class="grid g2" style="gap:12px;margin-top:6px">${items.map(dmCard).join('')}</div>`:''}
    <button class="btn small ghost" data-action="adddmtarget" style="margin-top:12px">${ic('plus')}Add December target</button></div>`;
}

/* ---------------- review helpers: faith / difficulty / time / money / reset ---------------- */
function faithSection(a,b){
  if(faithHidden()) return '';
  if(!isIslam()){ const cfg=faithCfg(); const list=activePractices(); if(!list.length) return ''; const ps=practiceStats(a,b);
    const cells=list.slice(0,3).map(p=>{ let done=0,poss=0; for(let d=new Date(a);d<=b;d=addDays(d,1)){ const k=keyOf(d); if(isFuture(k))continue; poss++; if(((getDay(k).practices)||{})[p.id])done++; } return `<div class="faith-cell"><div class="faith-stat">${done}/${poss}</div><div class="faith-lab">${ic(cfg.icon)} ${esc(p.name)}</div></div>`; }).join('');
    return `<div class="card faith" style="margin-top:16px"><div class="card-head"><h3>${esc(cfg.title)}</h3><span class="card-sub">tracked with care · ${Math.round(ps.pct*100)}% overall</span></div>
      <div class="grid g3" style="gap:12px">${cells}</div></div>`;
  }
  const f=faithStats(a,b);
  return `<div class="card faith" style="margin-top:16px"><div class="card-head"><h3>Faith & Routine</h3><span class="card-sub">tracked with care</span></div>
    <div class="grid g3" style="gap:12px">
      <div class="faith-cell"><div class="faith-stat">${f.done}/${f.possible}</div><div class="faith-lab">${ic('crescent')} Prayers · ${Math.round(f.pct*100)}%</div></div>
      <div class="faith-cell"><div class="faith-stat">${f.quran}/${f.quranPossible}</div><div class="faith-lab">${ic('bookOpen')} Daily Quran · optional</div></div>
      <div class="faith-cell"><div class="faith-stat">${f.kahfDone}/${f.kahfPossible||0}</div><div class="faith-lab">${ic('bookOpen')} Surah Al-Kahf · Fridays</div></div>
    </div></div>`;
}
function difficultyCard(a,b){ const diff={easy:[0,0],med:[0,0],hard:[0,0]}; for(let d=new Date(a);d<=b;d=addDays(d,1)){ (getDay(keyOf(d)).tasks||[]).forEach(t=>{ if(t.difficulty&&diff[t.difficulty]){ diff[t.difficulty][1]++; if(t.done)diff[t.difficulty][0]++; } }); }
  const any=diff.easy[1]+diff.med[1]+diff.hard[1];
  const row=(k,l,c)=>{ const [dn,tot]=diff[k]; const p=tot?Math.round(dn/tot*100):0; return `<div class="meter" style="margin-top:0;margin-bottom:12px"><div class="mrow"><span class="lab">${l}</span><span class="val">${dn}/${tot} · ${p}%</span></div><div class="track"><i style="width:${p}%;background:${c}"></i></div></div>`; };
  return `<div class="card"><div class="card-head"><h3>Task difficulty</h3><span class="card-sub">completion rate</span></div>${any? row('easy','Easy','var(--good)')+row('med','Medium','var(--warn)')+row('hard','Hard','var(--bad)') : '<div class="empty" style="padding:16px"><div>Tag tasks with difficulty to see if you avoid hard work.</div></div>'}</div>`;
}
function timeCard(a,b){ const o=timeByCatRange(a,b); const total=Object.values(o).reduce((x,y)=>x+y,0);
  return `<div class="card"><div class="card-head"><h3>Where time went</h3><button class="btn small" data-action="logtime">${ic('plus')}Log</button></div>${total? TIME_CATS.map(([c,e,l,col])=>{ const m=o[c]; if(!m)return''; const p=Math.round(m/total*100); return `<div class="meter" style="margin-top:0;margin-bottom:11px"><div class="mrow"><span class="lab">${e} ${l}</span><span class="val">${fmtMin(m)} · ${p}%</span></div><div class="track"><i style="width:${p}%;background:${col}"></i></div></div>`; }).join('') : '<div class="empty" style="padding:16px"><div>Log time (Dashboard → Log time) to see where it goes.</div></div>'}</div>`;
}
function expenseCard(a,b){ const {o,total}=expenseByCatRange(a,b);
  return `<div class="card"><div class="card-head"><h3>Expenses</h3><button class="btn small" data-action="addexpense">${ic('plus')}Add</button></div><div style="font-size:26px;font-weight:800;margin-bottom:10px">${total?total.toLocaleString():0}<small style="font-size:14px;color:var(--text-2);font-weight:600"> total</small></div>${total? EXP_CATS.map(([c,e,l])=>{ const a2=o[c]; if(!a2)return''; const p=Math.round(a2/total*100); return `<div class="meter" style="margin-top:0;margin-bottom:10px"><div class="mrow"><span class="lab">${e} ${l}</span><span class="val">${a2.toLocaleString()} · ${p}%</span></div><div class="track"><i style="width:${p}%;background:var(--accent)"></i></div></div>`; }).join('') : '<div class="empty" style="padding:14px"><div>No expenses logged this period.</div></div>'}</div>`;
}
function reviewReset(){
  const lastWs=addDays(startOfWeek(new Date()),-7), lastWe=addDays(lastWs,6); const r=rangeStats(lastWs,lastWe);
  const unfinished=[]; for(let d=new Date(lastWs); d<=lastWe; d=addDays(d,1)){ const k=keyOf(d); (getDay(k).tasks||[]).forEach(t=>{ if(!t.done) unfinished.push({k,t}); }); }
  const dls=upcomingDeadlines(6);
  return `<div class="card"><div class="card-head"><h3>Weekly Reset</h3><span class="card-sub">Plan the week ahead in ~2 minutes</span></div>
    <div class="grid g4"><div class="stat soft"><div class="k">Last week avg</div><div class="v" style="font-size:22px">${r.avgScore}<small>/100</small></div></div>${mini('','Completed',r.completed)}${mini('','Missed',r.missed)}${mini('','Gym',r.gym)}</div></div>
  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Move unfinished tasks</h3><span class="card-sub">${unfinished.length} left from last week</span></div>
     ${unfinished.length? unfinished.map(({k,t})=>`<div class="task"><span class="catdot" style="background:${CATS[t.category].color}"></span><span class="tx">${esc(t.text)} <span class="tag">${fmtShortK(k)}</span></span><button class="btn tiny" data-action="movetask" data-k="${k}" data-id="${attr(t.id)}">→ Today</button></div>`).join('')+`<button class="btn small" data-action="moveall" style="margin-top:8px">Move all to today</button>` : '<div class="empty" style="padding:16px"><div>Nothing left unfinished. Clean slate.</div></div>'}</div>
  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Set this week's targets</h3></div>
     <div class="form-row"><label class="fld"><span>Gym / week</span><input class="inp numin" type="number" id="rs_gym" value="${esc(state.settings.targets.gymPerWeek)}"></label><label class="fld"><span>Study hrs / day</span><input class="inp numin" type="number" step="0.5" id="rs_study" value="${esc(state.settings.targets.studyHrsPerDay)}"></label></div>
    <button class="btn primary" data-action="savetargets2">Save targets</button></div>
  <div class="card" style="margin-top:16px"><div class="card-head"><h3>Upcoming deadlines</h3></div>${dls.length? dls.map(d=>{ const days=daysBetween(todayKey(),d.deadline); return `<div class="dl"><span class="lp" style="background:${dlColor(days)}"></span><span class="dtx">${esc(d.title)}</span><span class="dwhen" style="color:${dlColor(days)}">${dlText(d.deadline)}</span></div>`; }).join('') : '<div class="empty" style="padding:14px"><div>No deadlines.</div></div>'}</div>`;
}

/* ============================================================
   FOCUS ENGINE
   ============================================================ */
const F = { active:false, paused:false, min:false, mode:'focus', total:0, remaining:0, endAt:0, timerId:null, label:'', type:'study', taskId:null, startDay:null, interruptions:0, awayAt:0, awayMs:0, startedAt:0, audioCtx:null, noiseNode:null, gainNode:null, ambient:'none', tasks:[] };

function startFocusFromUI(){
  const label=el('fLabel')?el('fLabel').value.trim():''; const taskSel=el('fTask'); const taskId=taskSel?taskSel.value:''; const amb=el('fAmbient')?el('fAmbient').value:'none';
  startFocus({min:ui.fsel.min, type:ui.fsel.type, label, taskId, ambient:amb});
}
function emergencyFocus(){ startFocus({min:state.settings.focus.defaultMin, type:'study', label:'Emergency focus', taskId:'', ambient:state.settings.focus.ambient||'none'}); }
function startFocus({min,type,label,taskId,ambient}){
  if(F.active) return;
  F.active=true; F.paused=false; F.min=false; F.mode='focus'; F.total=min*60; F.remaining=F.total; F.endAt=Date.now()+F.total*1000;
  F.label=label||({study:'Study',assignment:'Assignment',work:'Work',gym:'Workout',other:'Focus'}[type]); F.type=type; F.taskId=taskId||null; F.startDay=todayKey(); F.interruptions=0; F.awayAt=0; F.awayMs=0; F._away=false; F.startedAt=Date.now(); F.ambient=ambient||'none';
  // tasks to show
  const day=getDay(todayKey()); F.tasks=(day.tasks||[]).filter(t=>!t.done && (type==='study'||type==='assignment'? t.category==='academics': true)).slice(0,5).map(t=>t.id);
  buildFocusOverlay();
  startAmbient(F.ambient);
  document.addEventListener('visibilitychange', onVisChange);
  window.addEventListener('blur', onAway);
  window.addEventListener('focus', onBack);
  document.addEventListener('pagehide', onAway);
  document.addEventListener('webkitvisibilitychange', onVisChange);
  window.addEventListener('pageshow', onBack);
  document.addEventListener('fullscreenchange', onFsChange);
  document.addEventListener('webkitfullscreenchange', onFsChange);
  // Start the timer FIRST so nothing below can stop it running.
  F.timerId=setInterval(focusTick,250);
  updateFocusUI();
  // Fullscreen is a nice-to-have; on some browsers it returns no promise or
  // throws (permissions policy), so it must never break the session.
  goFullscreen(el('focusOverlay'));
}
function goFullscreen(ov){ try{ const fn=ov&&(ov.requestFullscreen||ov.webkitRequestFullscreen||ov.msRequestFullscreen); if(fn){ const p=fn.call(ov); if(p&&typeof p.catch==='function') p.catch(()=>{}); } }catch(e){} }
function exitFullscreenSafe(){ try{ const el2=document.fullscreenElement||document.webkitFullscreenElement; if(el2){ const fn=document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen; if(fn){ const p=fn.call(document); if(p&&typeof p.catch==='function') p.catch(()=>{}); } } }catch(e){} }
/* When the browser leaves fullscreen (Escape / F11) mid-session, DON'T close the
   timer — shrink it into a always-visible mini widget so the user can see it is
   still running and tab-switches still count as interruptions. */
function onFsChange(){ const fsEl=document.fullscreenElement||document.webkitFullscreenElement; if(!fsEl && F.active && F.mode==='focus' && !F.min){ minimizeFocus(false); } }
function minimizeFocus(doExit){ if(!F.active) return; F.min=true; const ov=el('focusOverlay'); if(ov) ov.classList.add('mini'); if(doExit) exitFullscreenSafe(); renderFocusOverlay(); }
function expandFocus(){ if(!F.active) return; F.min=false; const ov=el('focusOverlay'); if(ov) ov.classList.remove('mini'); renderFocusOverlay(); goFullscreen(el('focusOverlay')); }
function focusTick(){ if(F.paused) return; F.remaining=Math.max(0, Math.round((F.endAt-Date.now())/1000)); updateFocusUI(); if(F.remaining<=0) completeFocus(); }
function pauseFocus(){ if(!F.active) return; F.paused=true; renderFocusOverlay(); }
function resumeFocus(){ if(!F.active) return; F.endAt=Date.now()+F.remaining*1000; F.paused=false; renderFocusOverlay(); }
function onAway(){ if(!F.active||F.mode!=='focus'||F.paused||F._away) return; F._away=true; F.interruptions++; F.awayAt=Date.now(); markDistract(true); }
function onBack(){ if(!F.active||!F._away) return; F._away=false; if(F.awayAt){ F.awayMs+=Date.now()-F.awayAt; F.awayAt=0; } markDistract(false); }
function onVisChange(){ const hidden = ('hidden' in document) ? document.hidden : document.webkitHidden; if(hidden) onAway(); else onBack(); }
function markDistract(on){ const ov=el('focusOverlay'); if(!ov) return; ov.classList.toggle('distracted', on); updateFocusUI(); }
function completeFocus(){
  const focusedMin=Math.round(F.total/60);
  logFocusSession(true, focusedMin);
  if(F.taskId){ const d=ensureDay(F.startDay||todayKey()); const t=d.tasks.find(x=>x.id===F.taskId); if(t && !t.done){ t.done=true; t.doneAt=Date.now(); } }
  cleanupFocus(); save();
  const ov=el('focusOverlay'); if(ov){ ov.classList.remove('distracted'); ov.innerHTML=`<div class="fo-kicker">Session complete</div><div class="fo-label">${esc(F.label)}</div><div class="fo-time" style="font-size:44px;margin:20px 0">${fmtMin(focusedMin)} focused</div><div class="fo-sub">${F.interruptions} interruption(s)</div><div class="fo-controls"><button class="btn" data-action="fbreak">${state.settings.focus.breakMin}m break</button><button class="btn primary" data-action="foclose">Done</button></div>`; }
  chime(); if(document.hidden) notify('Focus complete! ', `${fmtMin(focusedMin)} of deep work done.`);
  celebrate();
}
function tryEndFocus(){
  const elapsed=F.total-F.remaining; const focusedMin=Math.round(elapsed/60);
  if(state.settings.focus.strict && F.mode==='focus' && F.remaining>30){
    if(!confirm(`You still have ${fmtMin(Math.round(F.remaining/60))} left. Quitting now counts as an abandoned session. Leave anyway?`)) return;
  }
  if(F.mode==='focus' && focusedMin>=1){ logFocusSession(false, focusedMin); save(); }
  cleanupFocus(); closeFocusOverlay(); render();
 toast(F.mode==='focus'? ' Session ended' : 'Break ended');
}
function logFocusSession(completed, focusedMin){ state.focusSessions.push({id:genId(),date:F.startDay||todayKey(),type:F.type,label:F.label,plannedMin:Math.round(F.total/60),focusedMin,completed,interruptions:F.interruptions,taskId:F.taskId,start:F.startedAt,end:Date.now()}); }
function cleanupFocus(){ if(F.timerId) clearInterval(F.timerId); F.timerId=null; F.active=false; F.paused=false; F._away=false; F.min=false; stopAmbient(); document.removeEventListener('visibilitychange',onVisChange); document.removeEventListener('webkitvisibilitychange',onVisChange); window.removeEventListener('blur',onAway); window.removeEventListener('focus',onBack); window.removeEventListener('pageshow',onBack); document.removeEventListener('pagehide',onAway); document.removeEventListener('fullscreenchange',onFsChange); document.removeEventListener('webkitfullscreenchange',onFsChange); const ov=el('focusOverlay'); if(ov) ov.classList.remove('mini'); exitFullscreenSafe(); }
function closeFocusOverlay(){ const ov=el('focusOverlay'); if(ov) ov.remove(); }
function startBreak(){ closeFocusOverlay(); F.active=true; F.paused=false; F.min=false; F.mode='break'; F.total=state.settings.focus.breakMin*60; F.remaining=F.total; F.endAt=Date.now()+F.total*1000; F.label='Break'; F.interruptions=0; buildFocusOverlay(); F.timerId=setInterval(()=>{ F.remaining=Math.max(0,Math.round((F.endAt-Date.now())/1000)); updateFocusUI(); if(F.remaining<=0){ chime(); cleanupFocus(); closeFocusOverlay(); render(); toast('Break over — back to it '); } },250); }
function toggleFocusTask(id){ const d=ensureDay(F.startDay||todayKey()); const t=d.tasks.find(x=>x.id===id); if(t){ t.done=!t.done; t.doneAt=t.done?Date.now():null; save(); updateFocusUI(); } }

function buildFocusOverlay(){
  closeFocusOverlay();
  const ov=document.createElement('div'); ov.className='focus-overlay'; ov.id='focusOverlay';
  document.body.appendChild(ov); renderFocusOverlay();
}
function renderFocusOverlay(){
  const ov=el('focusOverlay'); if(!ov) return;
  if(F.min){ renderFocusMini(ov); updateFocusUI(); return; }
  const q=FOCUS_QUOTES[Math.floor(F.startedAt/1000)%FOCUS_QUOTES.length];
  const size=260, R=(size/2)-10, C=2*Math.PI*R;
  ov.innerHTML=`
    <div class="fo-warn">You left the zone — get back in. That's interruption #${F.interruptions}.</div>
    <div class="fo-kicker">${F.mode==='break'?'Break':'Focus Mode'}</div>
    <div class="fo-label">${esc(F.label)}</div>
    <div class="fo-ringwrap">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)"><circle cx="${size/2}" cy="${size/2}" r="${R}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="8"/><circle id="foRing" cx="${size/2}" cy="${size/2}" r="${R}" fill="none" stroke="url(#fg)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="0"/><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8734a"/><stop offset="1" stop-color="#f0a06b"/></linearGradient></defs></svg>
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
        <div class="fo-time" id="foTime">00:00</div><div class="fo-sub" id="foSub">remaining</div></div>
    </div>
    ${F.mode==='focus'?`<div class="fo-stats"><div class="fs"><div class="fsv" id="foFocused">0m</div><div class="fsk">Focused</div></div><div class="fs"><div class="fsv" id="foInt">${F.interruptions}</div><div class="fsk">Interruptions</div></div><div class="fs"><div class="fsv" id="foTasks">0/0</div><div class="fsk">Tasks</div></div></div>`:''}
    ${F.mode==='focus'&&F.tasks.length?`<div class="fo-tasks" id="foTasklist"></div>`:''}
    <div class="fo-controls">
      <button class="btn" data-action="${F.paused?'fresume':'fpause'}" id="foPause">${F.paused?'Resume':'Pause'}</button>
      ${F.mode==='focus'?`<button class="btn" data-action="fmin">${ic('download')} Minimize</button>`:''}
      <button class="btn" data-action="fend">${ic('stop')} ${F.mode==='break'?'End break':'End'}</button>
    </div>
    <div class="fo-quote">${q}${F.mode==='focus'?' · Press Esc to keep the timer on-screen while you work in other tabs.':''}</div>`;
  updateFocusUI();
}
/* Compact always-on-top timer shown after the user leaves fullscreen. The dashboard
   is fully usable behind it; switching tabs still counts as an interruption. */
function renderFocusMini(ov){
  ov.innerHTML=`
    <div class="fo-mini">
      <div class="fo-mini-dot ${F._away?'away':''}"></div>
      <div class="fo-mini-body">
        <div class="fo-mini-top"><span class="fo-mini-label">${esc(F.label)}</span><span class="fo-mini-int"><span id="foInt">${F.interruptions}</span> interr.</span></div>
        <div class="fo-mini-time" id="foTime">00:00</div>
      </div>
      <div class="fo-mini-acts">
        <button class="iconbtn" data-action="${F.paused?'fresume':'fpause'}" id="foPause" data-tip="${F.paused?'Resume':'Pause'}">${F.paused?ic('play'):ic('pause')}</button>
        <button class="iconbtn" data-action="fexpand" data-tip="Full screen">${ic('upload')}</button>
        <button class="iconbtn danger" data-action="fend" data-tip="End">${ic('stop')}</button>
      </div>
    </div>`;
}
function updateFocusUI(){ const ov=el('focusOverlay'); if(!ov) return;
  const mm=String(Math.floor(F.remaining/60)).padStart(2,'0'), ss=String(F.remaining%60).padStart(2,'0');
  const tEl=el('foTime'); if(tEl) tEl.textContent=`${mm}:${ss}`;
  const ring=el('foRing'); if(ring){ const R=parseFloat(ring.getAttribute('r')), C=2*Math.PI*R; const pct=F.total?(F.total-F.remaining)/F.total:0; ring.setAttribute('stroke-dashoffset', (C*(1-pct)).toFixed(1)); }
  const foF=el('foFocused'); if(foF) foF.textContent=fmtMin((F.total-F.remaining)/60);
  const foI=el('foInt'); if(foI) foI.textContent=F.interruptions;
  const dot=ov.querySelector('.fo-mini-dot'); if(dot) dot.classList.toggle('away', !!F._away);
  const d=getDay(F.startDay||todayKey());
  const foT=el('foTasks'); if(foT){ const done=(d.tasks||[]).filter(t=>t.done).length; foT.textContent=`${done}/${(d.tasks||[]).length}`; }
  const tl=el('foTasklist'); if(tl){ tl.innerHTML=F.tasks.map(id=>{ const t=(d.tasks||[]).find(x=>x.id===id); if(!t) return ''; return `<div class="fot ${t.done?'done':''}" data-action="fotask" data-id="${attr(id)}">${t.done?'✓':'○'} ${esc(t.text)}</div>`; }).join(''); }
}
function updateFocusControls(){ const b=el('foPause'); if(b){ b.textContent=F.paused?'Resume':'Pause'; b.dataset.action=F.paused?'fresume':'fpause'; } }

/* ---------------- ambient sound + chime (Web Audio) ---------------- */
function noiseBuffer(ctx,type){ const len=ctx.sampleRate*2; const buf=ctx.createBuffer(1,len,ctx.sampleRate); const d=buf.getChannelData(0); let last=0; let b=[0,0,0,0,0,0,0];
  for(let i=0;i<len;i++){ const w=Math.random()*2-1;
    if(type==='brown'){ last=(last+0.02*w)/1.02; d[i]=last*3.5; }
    else if(type==='pink'){ b[0]=0.99886*b[0]+w*0.0555179; b[1]=0.99332*b[1]+w*0.0750759; b[2]=0.96900*b[2]+w*0.1538520; b[3]=0.86650*b[3]+w*0.3104856; b[4]=0.55000*b[4]+w*0.5329522; b[5]=-0.7616*b[5]-w*0.0168980; d[i]=(b[0]+b[1]+b[2]+b[3]+b[4]+b[5]+b[6]+w*0.5362)*0.11; b[6]=w*0.115926; }
    else d[i]=w*0.6; }
  return buf; }
function startAmbient(type){ if(!type||type==='none') return; try{ if(!F.audioCtx) F.audioCtx=new (window.AudioContext||window.webkitAudioContext)(); const ctx=F.audioCtx; stopAmbient(); const src=ctx.createBufferSource(); src.buffer=noiseBuffer(ctx, type==='rain'?'pink':type); src.loop=true; const gain=ctx.createGain(); gain.gain.value=0.14; if(type==='rain'||type==='brown'){ const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=type==='rain'?1400:600; src.connect(lp); lp.connect(gain); } else src.connect(gain); gain.connect(ctx.destination); src.start(); F.noiseNode=src; F.gainNode=gain; }catch(e){} }
function stopAmbient(){ try{ if(F.noiseNode){ F.noiseNode.stop(); F.noiseNode.disconnect(); F.noiseNode=null; } }catch(e){} }
function chime(){ try{ if(!F.audioCtx) F.audioCtx=new (window.AudioContext||window.webkitAudioContext)(); const ctx=F.audioCtx, now=ctx.currentTime; [880,1174.7,1567.98].forEach((f,i)=>{ const o=ctx.createOscillator(), g=ctx.createGain(); o.type='sine'; o.frequency.value=f; g.gain.setValueAtTime(0,now+i*0.13); g.gain.linearRampToValueAtTime(0.22,now+i*0.13+0.02); g.gain.exponentialRampToValueAtTime(0.001,now+i*0.13+0.5); o.connect(g); g.connect(ctx.destination); o.start(now+i*0.13); o.stop(now+i*0.13+0.55); }); }catch(e){} }
function notify(title,body){ try{ if(state.settings.notify && 'Notification' in window && Notification.permission==='granted') new Notification(title,{body}); }catch(e){} }

/* ============================================================
   ONBOARDING
   ============================================================ */
function openOnboarding(){
  if(document.getElementById('obOverlay')) return;
  const ov=document.createElement('div'); ov.className='overlay'; ov.id='obOverlay';
  ov.innerHTML=`<div class="modal wide" data-stop>
    <h3>Welcome to Momentum</h3><div class="msub">A simple space to plan your day, build habits and reach your goals. Under a minute to set up — everything's editable later.</div>
    <div class="form-row"><label class="fld"><span>Your name</span><input class="inp" id="ob_name" placeholder="e.g. Alex"></label>
      <label class="fld"><span>Start date</span><input class="inp" type="date" id="ob_start" value="${todayKey()}"></label></div>
    <label class="fld"><span>What are you right now?</span><select class="inp" id="ob_role">${roleOptions('student')}</select></label>
    <div class="msub" style="margin:-6px 0 14px;font-size:11.5px">I'll set up categories &amp; goals that fit — e.g. a student gets Academics, Fitness &amp; Learning; a doctor gets Clinical work, Learning &amp; Health. Fully editable, and Finances is always included.</div>
    <div class="form-row"><label class="fld"><span>Faith / reflection (optional)</span><select class="inp" id="ob_religion">${religionOptions('secular')}</select></label>
      <label class="fld"><span>Theme</span><select class="inp" id="ob_theme"><option value="light" ${(state.settings.theme!=='dark')?'selected':''}>Light</option><option value="dark" ${state.settings.theme==='dark'?'selected':''}>Dark</option></select></label></div>
    <div class="msub" style="margin:-6px 0 14px;font-size:11.5px">Adds an optional daily reflection section. Muslims get accurate prayer times &amp; Quran; other faiths get an editable practice list; pick "Prefer not to say" to hide it. Always private, never scored — change it anytime in Settings.</div>
    <label class="fld" style="display:flex;align-items:center;gap:10px"><input type="checkbox" id="ob_seed" checked style="width:auto"><span style="margin:0">Add a few example categories &amp; habits to get me started (optional)</span></label>
    <div class="modal-foot"><button class="btn ghost" id="ob_skip">Skip</button><button class="btn primary" id="ob_go">Get started →</button></div>
  </div>`;
  document.body.appendChild(ov);
  const finish=(seed)=>{ state.profile.name=el('ob_name').value.trim(); state.profile.startDate=el('ob_start').value||todayKey();
    state.settings.theme=el('ob_theme').value==='dark'?'dark':'light'; state.settings._themeUserSet=true;
    state.profile.role=el('ob_role').value||'other'; applyRolePreset(state.profile.role);
    state.profile.religion=el('ob_religion').value||'secular'; seedFaithPractices(state.profile.religion); state.profile.onboarded=true;
    if(seed && el('ob_seed').checked){ seedStarter(); } save(); syncAreas(); applyFaithNav(); ov.remove(); render(); toast("You're all set"); };
  el('ob_go').onclick=()=>finish(true); el('ob_skip').onclick=()=>{ state.profile.onboarded=true; save(); ov.remove(); render(); };
  const tt=el('ob_theme'); if(tt) tt.onchange=()=>document.documentElement.setAttribute('data-theme', tt.value); // live preview
}
function seedStarter(){
  // generic, lifestyle-neutral starters mapped to the default categories — all editable/deletable
  if(!state.habits.length){ state.habits.push(
    {id:genId(),name:'Drink water',emoji:ic('drop'),area:'health',type:'count',target:8,unit:'glasses',perWeek:7,createdAt:Date.now()},
    {id:genId(),name:'Read 20 minutes',emoji:ic('bookOpen'),area:'learning',type:'check',perWeek:7,createdAt:Date.now()},
    {id:genId(),name:'Move / exercise',emoji:ic('spark'),area:'health',type:'check',perWeek:4,createdAt:Date.now()},
    {id:genId(),name:'Wind down on time',emoji:ic('moon'),area:'personal',type:'check',perWeek:7,createdAt:Date.now()}
  ); }
  if(!state.bigGoals.length){ state.bigGoals.push(
    {id:genId(),title:'Build a daily routine',emoji:ic('spark'),area:'personal',metric:'focus_hrs',target:60,deadline:'',milestones:[],createdAt:Date.now()},
    {id:genId(),title:'Stay consistent this month',emoji:ic('flag'),area:'work',metric:'tasks',target:100,deadline:'',milestones:[],createdAt:Date.now()}
  ); }
}

/* ============================================================
   TOOLTIP + TOAST + CONFETTI
   ============================================================ */
const tip=el('tip');
/* Hover tooltips only on devices that actually hover. On touch phones a tap fires a
   synthetic mouseover (shows the tip) but no mouseout, so the tip used to stick and
   follow taps ("Full screen" box that wouldn't go away). Gate it, and always hide on touch. */
const _canHover = !window.matchMedia || window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if(_canHover){
  document.addEventListener('mouseover',e=>{ const t=e.target.closest('[data-tip]'); if(!t) return; tip.innerHTML=t.dataset.tip; tip.style.opacity='1'; posTip(e); });
  document.addEventListener('mousemove',e=>{ if(tip.style.opacity==='1') posTip(e); });
  document.addEventListener('mouseout',e=>{ if(e.target.closest('[data-tip]')) tip.style.opacity='0'; });
}
document.addEventListener('touchstart',()=>{ tip.style.opacity='0'; },{passive:true});
function posTip(e){ const pad=14; let x=e.clientX+pad, y=e.clientY+pad; const r=tip.getBoundingClientRect(); if(x+r.width>innerWidth-8) x=e.clientX-r.width-pad; if(y+r.height>innerHeight-8) y=e.clientY-r.height-pad; tip.style.left=x+'px'; tip.style.top=y+'px'; }
let toastTmr; function toast(msg){ const t=el('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastTmr); toastTmr=setTimeout(()=>t.classList.remove('show'),2600); }
function celebrate(){ const cv=el('confetti'), ctx=cv.getContext('2d'); cv.width=innerWidth; cv.height=innerHeight; const colors=['#8b7bf9','#b18cf8','#2fce88','#f5b73d','#3f8ae6','#e0662f']; const parts=[]; for(let i=0;i<150;i++) parts.push({x:innerWidth/2+(Math.random()-.5)*220,y:innerHeight/3,vx:(Math.random()-.5)*12,vy:Math.random()*-13-4,g:.32+Math.random()*.16,s:6+Math.random()*7,c:colors[i%colors.length],rot:Math.random()*6,vr:(Math.random()-.5)*.4}); let f=0; (function loop(){ ctx.clearRect(0,0,cv.width,cv.height); f++; parts.forEach(p=>{ p.vy+=p.g; p.x+=p.vx; p.y+=p.vy; p.rot+=p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*0.6); ctx.restore(); }); if(f<130) requestAnimationFrame(loop); else ctx.clearRect(0,0,cv.width,cv.height); })(); }

/* request notification permission lazily when toggled */
document.addEventListener('change',e=>{ if(e.target.id==='fitToggle'){ state.settings.fitness=state.settings.fitness||{}; state.settings.fitness.enabled=e.target.checked; save(); render(); } if(e.target.id==='fNotify'){ state.settings.notify=e.target.checked; if(e.target.checked && 'Notification' in window && Notification.permission!=='granted'){ Notification.requestPermission(); } save(); } if(e.target.id==='fStrict'){ state.settings.focus.strict=e.target.checked; save(); } if(e.target.id==='fDefault'){ state.settings.focus.defaultMin=parseInt(e.target.value)||45; save(); } if(e.target.id==='prayerNotify'){ state.settings.prayerNotify=e.target.checked; if(e.target.checked && 'Notification' in window && Notification.permission!=='granted'){ Notification.requestPermission(); } save(); } });

/* ---------------- prayer reminder ticker (only while app is open) ---------------- */
const _prayerNotified=new Set();
function prayerTick(){
  if(!state.settings.prayerNotify || !isIslam()) return;
  const now=new Date(); const nowH=now.getHours()+now.getMinutes()/60; const t=prayerTimesFor(now); const dk=todayKey();
  PRAYERS.forEach(([id,label])=>{ const key=dk+id; if(_prayerNotified.has(key)) return; if(nowH>=t[id] && nowH-t[id]<=1.2/60){ _prayerNotified.add(key); toast(`${label} — time to pray`); if('Notification' in window && Notification.permission==='granted'){ try{ new Notification(label+' — '+fmtTime(t[id]), {body:'Time for prayer.'}); }catch(e){} } } });
}
setInterval(prayerTick, 30000);

/* boot moved to m3.js (runs after the redesign layer loads) */
