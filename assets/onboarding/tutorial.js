/* Engine for TrippleT tutorials (Knowledge Base category "tripplet", Nutzerwunsch 2026-11-30).
   A tutorial page = <key>.html + <key>_texts.js (window.TEXTS, same structure in de/en/es/zh) + tutorial.css + this file,
   then TUT.start({scenes:[fn,...]}) and (optional) quiz.js. Each scene fn(api) draws a small MOCK of the web app into
   api.mock - a drawing, not the real app: nothing is loaded or saved.
   TEXTS[lang]: ui{eyebrow,h1,lead,note,scenes,clickHint,explainKicker,steps,demo,restart,tryWeb}, app{<labels as in the app>},
   scenes[{k,title,text,steps[],tip,spots{<key>:{n,d}}}], optional quiz.
   Hotspots: api.spot(el,'key',num?) -> click shows scenes[i].spots[key] on the right.
   App links: api.appButton(label, '/route') -> embedded the page sets document.title "app:/route"
   (frontend KnowledgeBase.tsx navigates there; only plain internal routes). Same protocol as the other modules:
   ?lang=xx, ?embedded=1 (document.title "scene:n"), ?scene=n (1-based), window.setLang / window.goScene. */
(()=>{
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
let lang=params.get('lang')||'de';if(!TEXTS[lang])lang='de';
const EMBED=params.get('embedded')==='1';
const T=()=>TEXTS[lang];
const fmt=(s,o)=>String(s).replace(/\{(\w+)\}/g,(_,k)=>o&&o[k]!=null?o[k]:'{'+k+'}');
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};

document.body.innerHTML=`<div class="wrap">
<header><div><div class="eyebrow" id="eyebrow"></div><h1 id="h1"></h1><p class="lead" id="lead"></p></div><div class="langs" id="langs"></div></header>
<div class="controls"><div class="scenes" id="scenes" role="group"></div><div class="right"><span class="demo-tag" id="demo"></span><button type="button" id="restart"></button></div></div>
<div class="stage"><div class="mockwrap" id="mock"></div><aside class="explain"><div class="xk" id="xk"></div><div class="xbox" id="xbox"></div><div class="xnow" id="xnow" aria-live="polite"></div></aside></div>
<section class="caption" aria-live="polite"><div><h2 id="ctitle"></h2><p id="ctext"></p><div class="tip" id="ctip"></div><div class="tryit" id="tryit"></div></div>
<div><p class="stitle" id="stitle"></p><ol id="csteps"></ol></div></section>
<p class="note" id="note"></p></div>`;
if(EMBED){$('langs').hidden=true;document.body.classList.add('embedded')}

let SC=[],scene=0,sel=null,resetTimer=0,onKey=null;
function signal(t){document.title=t;clearTimeout(resetTimer);resetTimer=setTimeout(()=>{document.title='scene:'+scene},150)}
function explain(key){
  const box=$('xbox');box.innerHTML='';const sp=key&&T().scenes[scene].spots[key];
  document.querySelectorAll('.spot').forEach(e=>e.classList.toggle('sel',!!key&&e.dataset.spot===key));
  sel=sp?key:null;box.classList.toggle('on',!!sp);
  if(!sp){box.append(el('p',null,T().ui.clickHint));return}
  box.append(el('h3',null,sp.n),el('p',null,sp.d));
}
const api={
  get T(){return T()},get lang(){return lang},mock:null,el,fmt,
  app:(k,o)=>fmt(T().app[k]??k,o),
  /* make el a hotspot; num = small green number on it */
  spot(e,key,num){e.classList.add('spot');e.dataset.spot=key;e.tabIndex=0;
    if(num!=null){const n=el('span','num',String(num));e.append(n)}
    e.addEventListener('click',ev=>{ev.stopPropagation();explain(key)});   // a click elsewhere clears it
    e.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();explain(key)}});return e},
  explain,
  now:s=>{$('xnow').textContent=s?'▸ '+s:''},
  keys:fn=>{onKey=fn},
  appButton(label,route){const b=el('button',null,label);b.type='button';
    if(!/^\/[a-z0-9\-\/]*$/.test(route))throw new Error('bad route '+route);
    if(EMBED)b.onclick=()=>signal('app:'+route);else{b.disabled=true;b.title=T().ui.tryWeb}
    $('tryit').append(b);return b},
};
function go(i){
  const n=Math.max(0,Math.min(SC.length-1,i));scene=n;sel=null;onKey=null;if(EMBED)document.title='scene:'+scene;
  [...$('scenes').children].forEach((b,j)=>b.id!=='quizbtn'&&b.setAttribute('aria-pressed',j===scene));
  const s=T().scenes[scene];
  $('ctitle').textContent=`${scene+1}  ·  ${s.title}`;$('ctext').textContent=s.text;$('ctip').textContent=s.tip||'';
  $('csteps').innerHTML='';s.steps.forEach(x=>$('csteps').append(el('li',null,x)));$('stitle').textContent=T().ui.steps;
  $('tryit').innerHTML='';$('xnow').textContent='';
  const m=$('mock');m.innerHTML='';api.mock=m;
  try{SC[scene](api)}catch(e){console.error(e)}
  explain(null);
}
function applyLang(){
  const u=T().ui;document.documentElement.lang=lang;
  ['eyebrow','h1','lead','note','demo'].forEach(k=>$(k).textContent=u[k]);$('xk').textContent=u.explainKicker;$('restart').textContent=u.restart;
  const sc=$('scenes');sc.setAttribute('aria-label',u.scenes);sc.innerHTML='';
  T().scenes.forEach((s,i)=>{const b=el('button');b.type='button';b.innerHTML=`<span>${i+1}</span>`;b.append(s.k);b.onclick=()=>go(i);sc.append(b)});
  [...$('langs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
  go(scene);
}
window.TUT={start(opts){
  SC=opts.scenes;
  [['de','DE'],['en','EN'],['es','ES'],['zh','中文']].forEach(([l,n])=>{const b=el('button',null,n);b.type='button';b.dataset.l=l;b.onclick=()=>window.setLang(l);$('langs').append(b)});
  $('restart').onclick=()=>go(scene);
  window.setLang=l=>{if(TEXTS[l]){lang=l;applyLang()}};
  window.goScene=i=>go(i);
  document.addEventListener('click',()=>{if(sel)explain(null)});
  addEventListener('keydown',e=>{
    if(onKey&&onKey(e))return;
    if(['INPUT','TEXTAREA'].includes(e.target.tagName))return;
    if(e.key==='ArrowRight'&&scene<SC.length-1)go(scene+1);if(e.key==='ArrowLeft'&&scene>0)go(scene-1)});
  applyLang();
  if(params.get('scene'))go((+params.get('scene')||1)-1);
}};
})();
