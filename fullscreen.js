"use strict";
// Native browser full screen, shared by Hub and Arcade. Never changes learning state.
(function(){
 const selector="[data-site-fullscreen]";
 const iconEnter='<path d="M9 3H3v6M15 3h6v6M21 15v6h-6M3 15v6h6"/>';
 const iconExit='<path d="M3 9h6V3M21 9h-6V3M15 21v-6h6M9 21v-6H3"/>';
 const active=()=>!!(document.fullscreenElement||document.webkitFullscreenElement||document.webkitCurrentFullScreenElement);
 let busy=false,noticeTimer;
 function update(root=document){
  const nodes=[...(root.matches?.(selector)?[root]:[]),...root.querySelectorAll(selector)];
  const on=active();
  for(const button of nodes){
   const label=on?"Exit full screen":"Full screen";
   if(button.dataset.fullscreenState===String(on))continue;
   button.dataset.fullscreenState=String(on);
   button.setAttribute("aria-pressed",String(on));
   button.setAttribute("aria-label",label);
   button.title=label;
   button.innerHTML='<svg class="siteFullscreenIcon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(on?iconExit:iconEnter)+'</svg><span>'+label+'</span>';
  }
 }
 function notice(){
  let el=document.getElementById("siteFullscreenNotice");
  if(!el){el=document.createElement("div");el.id="siteFullscreenNotice";el.className="siteFullscreenNotice";el.setAttribute("role","status");el.setAttribute("aria-live","polite");document.body.appendChild(el)}
  el.textContent="Full screen is unavailable in this browser or window. Try your browser’s full-screen command (F11 on many computers).";
  el.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{el.hidden=true},6500);
 }
 function toggle(){
  if(busy)return;
  const on=active(),root=document.documentElement;
  const target=on?document:root;
  const action=on?(document.exitFullscreen||document.webkitExitFullscreen||document.webkitCancelFullScreen):(root.requestFullscreen||root.webkitRequestFullscreen||root.webkitRequestFullScreen);
  if(typeof action!=="function"||(!on&&document.fullscreenEnabled===false&&!root.webkitRequestFullscreen&&!root.webkitRequestFullScreen)){notice();return}
  busy=true;
  try{
   // Call immediately inside the user's click gesture.
   Promise.resolve(action.call(target)).then(()=>{update()},()=>{notice()}).finally(()=>{busy=false});
  }catch(error){busy=false;notice()}
 }
 function init(){
  update();
  document.addEventListener("click",event=>{const b=event.target.closest?.(selector);if(b){event.preventDefault();toggle()}});
  for(const name of ["fullscreenchange","webkitfullscreenchange"])document.addEventListener(name,()=>update());
  if(typeof MutationObserver!=="undefined")new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1)update(node)}).observe(document.body,{childList:true,subtree:true});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();