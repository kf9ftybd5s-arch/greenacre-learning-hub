"use strict";
// Accessibility preferences are local to this browser and shared by the hub, slides and arcade.
const HUB_ACCESS_KEY="elephantAccessibilityV1";
function hubAccessNormal(raw){
 const r=raw&&typeof raw==="object"?raw:{};
 return {size:["normal","large","largest"].includes(r.size)?r.size:"normal",font:r.font==="plain"?"plain":"original",motion:r.motion==="reduce"?"reduce":"system",contrast:r.contrast==="strong"?"strong":"original",speed:["slow","normal"].includes(r.speed)?r.speed:"normal"};
}
let hubAccessPrefs=hubAccessNormal(null),hubAccessSaved=true;
function hubAccessRead(){
 try{hubAccessPrefs=hubAccessNormal(JSON.parse(localStorage.getItem(HUB_ACCESS_KEY)||"null"));hubAccessSaved=true}catch(e){hubAccessSaved=false}
 return hubAccessPrefs;
}
function hubAccessApply(p){
 const root=document.documentElement;
 root.dataset.accessSize=p.size;root.dataset.accessFont=p.font;root.dataset.accessMotion=p.motion;root.dataset.accessContrast=p.contrast;
}
function hubAccessSave(raw){
 hubAccessPrefs=hubAccessNormal(raw);
 hubAccessApply(hubAccessPrefs);
 try{localStorage.setItem(HUB_ACCESS_KEY,JSON.stringify(hubAccessPrefs));hubAccessSaved=true}catch(e){hubAccessSaved=false}
 return hubAccessSaved;
}
function hubAccessRate(){return hubAccessPrefs.speed==="slow"?.68:.86}
function hubAccessReduced(){return hubAccessPrefs.motion==="reduce"||(typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)}
function hubAccessStop(){try{if(typeof speechSynthesis!=="undefined")speechSynthesis.cancel()}catch(e){}}
function hubAccessSpeak(text){
 const status=document.getElementById("hubAccessSpeechStatus");
 const say=s=>{if(status)status.textContent=s};
 if(!String(text||"").trim()){say("Choose a question or select some text first.");return false}
 try{
  if(typeof speechSynthesis==="undefined"||typeof SpeechSynthesisUtterance==="undefined")throw Error("unsupported");
  hubAccessStop();const u=new SpeechSynthesisUtterance(String(text).trim().slice(0,10000));u.lang="en-GB";u.rate=hubAccessRate();
  u.onerror=()=>say("Read-aloud could not play. You can still read the text on screen.");
  speechSynthesis.speak(u);say("Reading aloud.");return true;
 }catch(e){say("Read-aloud is not available on this device. You can still read the text on screen.");return false}
}
function hubAccessQuestionText(container,heading){
 // The prompt and visible choices only; never hidden model answers, feedback or pupil responses.
 const copy=heading.cloneNode(true);copy.querySelectorAll("button,[aria-hidden=true]").forEach(e=>e.remove());
 const parts=[copy.textContent.trim()];
 container.querySelectorAll(".option,.answerChoice").forEach(e=>{
  if(e.closest("[hidden]")||e.offsetParent===null)return;
  const clone=e.cloneNode(true);clone.querySelectorAll("input,button:not(.option),[aria-hidden=true]").forEach(x=>x.remove());const s=clone.textContent.trim();if(s)parts.push(s);
 });
 return parts.join(". ");
}
function hubAccessEnhance(){
 const root=document.getElementById("main");if(!root)return;
 const questions=[...root.querySelectorAll(".q > h3,.centreQuestion > legend")];
 const mission=root.querySelector("#missionBody");if(mission){const panel=mission.querySelector(".missionChoices")?.parentElement||mission.querySelector("#missionAnswerForm")?.parentElement;const heading=panel?.querySelector("h2");if(heading)questions.push(heading)}
 questions.forEach(h=>{
  if(h.dataset.accessRead==="1")return;
  const panel=h.closest(".q,.centreQuestion")||h.parentElement;
  h.dataset.accessRead="1";
  const button=document.createElement("button");button.type="button";button.className="hubAccessReadQuestion";button.textContent="Read question";button.setAttribute("aria-label","Read this question and answer choices aloud");
  button.onclick=()=>{hubAccessSpeak(hubAccessQuestionText(panel,h));const s=panel.querySelector(".hubAccessLocalStatus");if(s)s.textContent=document.getElementById("hubAccessSpeechStatus")?.textContent||""};
  const status=document.createElement("span");status.className="hubAccessLocalStatus";status.setAttribute("role","status");
  if(h.tagName==="LEGEND"){h.after(button,status)}else{h.append(document.createTextNode(" "),button,status)}
 });
}
function hubAccessInit(){
 if(document.getElementById("hubAccessDialog"))return;
 const dialog=document.createElement("dialog");dialog.id="hubAccessDialog";dialog.className="hubAccessDialog";dialog.setAttribute("aria-labelledby","hubAccessTitle");
 dialog.innerHTML='<h2 id="hubAccessTitle">Learning support</h2><p>Choose what makes learning easier for you. Your settings apply across the hub, presentations and games on this browser.</p><form id="hubAccessForm"><label for="hubAccessSize">Text size</label><select id="hubAccessSize"><option value="normal">Standard</option><option value="large">Large</option><option value="largest">Extra large</option></select><label for="hubAccessFont">Font</label><select id="hubAccessFont"><option value="original">Original classroom font</option><option value="plain">Clear sans-serif font</option></select><label for="hubAccessContrast">Text contrast</label><select id="hubAccessContrast"><option value="original">Standard</option><option value="strong">Stronger contrast</option></select><label for="hubAccessMotion">Animations</label><select id="hubAccessMotion"><option value="system">Follow my device setting</option><option value="reduce">Reduce movement</option></select><label for="hubAccessSpeed">Read-aloud speed</label><select id="hubAccessSpeed"><option value="normal">Normal</option><option value="slow">Slower</option></select><p id="hubAccessSaveStatus" role="status"></p><div class="hubAccessActions"><button type="button" id="hubAccessReset">Reset settings</button><button type="button" id="hubAccessStop">Stop reading</button><button type="submit" class="hubAccessDone">Done</button></div></form>';
 document.body.append(dialog);
 const speech=document.createElement("p");speech.id="hubAccessSpeechStatus";speech.className="hubAccessSR";speech.setAttribute("role","status");document.body.append(speech);
 const fields={size:"hubAccessSize",font:"hubAccessFont",contrast:"hubAccessContrast",motion:"hubAccessMotion",speed:"hubAccessSpeed"};
 const by=id=>document.getElementById(id);
 const fill=()=>Object.entries(fields).forEach(([k,id])=>by(id).value=hubAccessPrefs[k]);
 const update=()=>{const p=Object.fromEntries(Object.entries(fields).map(([k,id])=>[k,by(id).value]));const ok=hubAccessSave(p);by("hubAccessSaveStatus").textContent=ok?"Settings saved on this browser.":"Storage unavailable. Settings apply to this page only."};
 let opener=null;
 const close=()=>{if(typeof dialog.close==="function")dialog.close();else{dialog.removeAttribute("open");opener?.focus()}};
 document.addEventListener("click",e=>{
  const b=e.target.closest?.("[data-access-open]");
  if(!b)return;opener=b;fill();by("hubAccessSaveStatus").textContent="";if(!dialog.open){if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","")}by("hubAccessSize").focus();
 });
 dialog.addEventListener("close",()=>{if(opener&&opener.isConnected)opener.focus()});
 dialog.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&typeof dialog.showModal!=="function"){e.preventDefault();close()}
  if(e.key==="Tab"&&typeof dialog.showModal!=="function"){let nodes=[...dialog.querySelectorAll("button,select")];let first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
 });
 by("hubAccessForm").addEventListener("change",update);
 by("hubAccessForm").addEventListener("submit",e=>{e.preventDefault();update();close()});
 by("hubAccessReset").onclick=()=>{hubAccessSave(null);fill();by("hubAccessSaveStatus").textContent=hubAccessSaved?"Default settings restored.":"Default settings restored for this page."};
 by("hubAccessStop").onclick=()=>{hubAccessStop();by("hubAccessSaveStatus").textContent="Read-aloud stopped."};
 window.addEventListener("storage",e=>{if(e.key===HUB_ACCESS_KEY||e.key===null){hubAccessApply(hubAccessRead());if(dialog.open)fill()}});
 window.addEventListener("pageshow",()=>hubAccessApply(hubAccessRead()));
 window.addEventListener("pagehide",hubAccessStop);
 const main=document.getElementById("main");
 if(main){
  hubAccessEnhance();
  let queued=false;
  const refresh=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;hubAccessEnhance()})};
  if(typeof MutationObserver!=="undefined")new MutationObserver(refresh).observe(main,{childList:true,subtree:true});
  window.addEventListener("hashchange",()=>{hubAccessStop();refresh();requestAnimationFrame(()=>{main.focus({preventScroll:true})})});
 }
 document.querySelectorAll("[data-access-skip]").forEach(link=>link.addEventListener("click",e=>{const target=document.getElementById(link.getAttribute("href").slice(1));if(target){e.preventDefault();target.focus();target.scrollIntoView({block:"start"})}}));
}
hubAccessApply(hubAccessRead());
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",hubAccessInit,{once:true});else hubAccessInit();
