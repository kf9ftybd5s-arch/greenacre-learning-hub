"use strict";
// The nine destinations are identical on both sites. Local game controls remain separate.
const SHARED_NAV_ITEMS=[
 ["home","Home","home","index.html#home"],
 ["lessons","Lessons","book","index.html#lessons"],
 ["terms","Terms","calendar","index.html#terms"],
 ["academies","Academies","cap","index.html#academies"],
 ["resources","Resources","subjects","index.html#resources"],
 ["arcade","Arcade","arcade","arcade/"],
 ["progress","My progress","progress","index.html#progress"],
 ["rewards","Rewards","trophy","index.html#rewards"],
 ["daily-report","Submit learning","mail","index.html#daily-report"]
];
function sharedNavLinks(area,active){
 const arcade=area==="arcade",prefix=arcade?"../":"";
 return SHARED_NAV_ITEMS.map(([id,label,icon,href])=>{
  const dest=arcade&&id==="arcade"?"./":!arcade&&href.startsWith("index.html#")?href.slice(10):prefix+href;
  const action=arcade?(id==="arcade"?' onclick="go(\'home\');return false"':' onclick="return confirmHubReturn()"'):"";
  return '<a class="sharedNavTab navTab'+(active===id?' active':'')+'" data-nav-group="'+id+'" href="'+dest+'"'+action+(active===id?' aria-current="location"':'')+'>'+hubIcon(icon,"small",prefix)+'<span>'+label+'</span></a>';
 }).join("");
}
function sharedNavCurrent(root,active,exact=false){
 if(!root)return;
 root.querySelectorAll("[data-nav-group]").forEach(a=>{const selected=a.dataset.navGroup===active;a.classList.toggle("active",selected);if(selected)a.setAttribute("aria-current",exact?"page":"location");else a.removeAttribute("aria-current")});
}
function sharedHubGroup(r){
 if(!r||r==="home")return "home";
 if(r==="daily-report")return "daily-report";
 if(r==="rewards")return "rewards";
 if(r==="terms"||r==="term")return "terms";
 if(r==="resources"||r.startsWith("resources/"))return "resources";
 if(["academies","phonics-academy","eal-academy","eal"].includes(r)||r.startsWith("eal/"))return "academies";
 if(["progress","report","my-learning","parents"].includes(r))return "progress";
 return "lessons";
}
// Exact lesson return links only accept existing lesson/game mappings.
function sharedLessonOrigin(params,find){
 const lesson=params.get("fromLesson"),raw=params.get("fromGame")??params.get("game");
 if(!lesson||!raw||!/^(0|[1-9]\d*)$/.test(raw)||!find(Number(raw),lesson))return null;
 return {lesson,game:Number(raw)};
}
function sharedLessonReturnHref(origin){return origin?"../index.html#lesson/"+encodeURIComponent(origin.lesson):"../index.html#lessons"}
// Saved quiz attempts are reconstructed from a question-version signature, never from a supplied score.
function hubQuizSignature(u){
 const raw=JSON.stringify(u.qs.map(q=>[q.q,q.a,q.correct]));let hash=2166136261;
 for(let i=0;i<raw.length;i++)hash=Math.imul(hash^raw.charCodeAt(i),16777619);
 return (hash>>>0).toString(36);
}
function hubQuizRead(u,raw){
 const blank=u.qs.map(()=>[]);
 if(!raw||raw.version!==hubQuizSignature(u)||!Array.isArray(raw.choices)||raw.choices.length!==u.qs.length)return blank;
 return raw.choices.map((row,i)=>{
  if(!Array.isArray(row))return [];
  const q=u.qs[i],out=[];
  for(const j of row){if(!Number.isInteger(j)||j<0||j>=q.a.length||out.includes(j)||out.includes(q.correct))break;out.push(j)}
  return out;
 });
}
function hubQuizState(u,choices){
 const passed=new Set(),first=new Set(),seen=new Set();let tries=0;
 choices.forEach((row,i)=>{if(row.length){seen.add(i);tries+=row.length;if(row[0]===u.qs[i].correct)first.add(i);if(row.includes(u.qs[i].correct))passed.add(i)}});
 return {passed,first,seen,tries};
}

/* Compact phone menu: preserve the same four destinations on every screen. */
function sharedMobileMenu(root){
 if(!root||root.dataset.mobileMenuReady==="true")return;
 const toggle=root.querySelector("[data-shared-menu]");
 if(!toggle)return;
 root.dataset.mobileMenuReady="true";
 const setOpen=open=>{
  root.classList.toggle("siteMenuOpen",open);
  toggle.setAttribute("aria-expanded",String(open));
  toggle.querySelector("[data-menu-label]").textContent=open?"Close":"Menu";
 };
 const close=()=>setOpen(false);
 setOpen(false);
 toggle.addEventListener("click",()=>setOpen(toggle.getAttribute("aria-expanded")!=="true"));
 root.addEventListener("click",e=>{
  if(e.target.closest?.(".sharedNav a,.sharedArcLocal a,.sharedArcLocal button"))close();
 });
 document.addEventListener("click",e=>{if(!root.contains(e.target))close()});
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&toggle.getAttribute("aria-expanded")==="true"&&!document.querySelector("dialog[open],.modalbg")){
   close();toggle.focus();
  }
 });
 window.addEventListener("hashchange",close);
 window.addEventListener("pageshow",close);
 if(typeof matchMedia==="function"){
  const mq=matchMedia("(max-width: 700px)");
  if(mq.addEventListener)mq.addEventListener("change",close);else if(mq.addListener)mq.addListener(close);
 }
}
function sharedMobileMenuButton(controls){
 return '<button type="button" class="sharedMenuButton" data-shared-menu aria-expanded="false" aria-controls="'+controls+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span data-menu-label>Menu</span></button>';
}
