"use strict";
// Local rewards are motivational records, not verified school awards.
// A named profile is optional and remains on this browser. No network calls.
const REWARD_KEY="elephantRewardsV1",REWARD_HOUSES=["Rambutan","Coconut","Pineapple","Mango"],REWARD_EMAIL="Jordan@greenacre.ac.th";
const rewardEsc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function rewardDate(now=new Date()){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now).filter(p=>["year","month","day"].includes(p.type)).sort((a,b)=>["year","month","day"].indexOf(a.type)-["year","month","day"].indexOf(b.type)).map(p=>p.value).join("-")}
function rewardDayNumber(s){return Math.round(Date.parse(s+"T00:00:00Z")/86400000)}
function rewardEmpty(){return {name:"",days:[],perfect:{},pairs:[],house:"",notices:{}}}
function rewardRead(){
 try{let r=JSON.parse(localStorage.getItem(REWARD_KEY)||"null");if(!r||typeof r!=="object"||Array.isArray(r))return rewardEmpty();
 return {name:typeof r.name==="string"?r.name.slice(0,80):"",days:Array.isArray(r.days)?[...new Set(r.days.filter(x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)))]:[],perfect:r.perfect&&typeof r.perfect==="object"&&!Array.isArray(r.perfect)?r.perfect:{},pairs:Array.isArray(r.pairs)?r.pairs:[],house:REWARD_HOUSES.includes(r.house)?r.house:"",notices:r.notices&&typeof r.notices==="object"&&!Array.isArray(r.notices)?r.notices:{}}
 }catch(e){return rewardEmpty()}
}
let rewardStorageAvailable=true;
function rewardWrite(r){try{localStorage.setItem(REWARD_KEY,JSON.stringify(r));rewardStorageAvailable=true;return true}catch(e){rewardStorageAvailable=false;return false}}
function rewardStreak(r,today=rewardDate()){
 const days=[...new Set(r.days.map(rewardDayNumber).filter(Number.isFinite))].filter(x=>x<=rewardDayNumber(today)).sort((a,b)=>a-b);let best=0,run=0,prev=null;
 for(const d of days){run=prev!==null&&d===prev+1?run+1:1;best=Math.max(best,run);prev=d}
 const last=days.at(-1);return{current:last!==undefined&&last>=rewardDayNumber(today)-1?run:0,best,total:days.length}
}
// Individual notification drafts are retired. The report reads the existing reward ledger directly.
function rewardNotice(r,key,subject,body){}
function rewardVisit(now=new Date()){
 let r=rewardRead();if(!r.name)return false;const day=rewardDate(now);if(r.days.includes(day))return false;
 r.days.push(day);const s=rewardStreak(r,day);rewardNotice(r,"visit:"+day,"Learning Hub visit – "+r.name,"Pupil: "+r.name+"\nDate (Thailand): "+day+"\nActivity: Accessed the Elephant Learning Hub\nCurrent daily streak: "+s.current+" day(s)\n\nBrowser-local, self-reported activity. Please review.");
 return rewardWrite(r)
}
function rewardStart(name,now=new Date()){
 let r=rewardRead();name=String(name).trim().replace(/\s+/g," ").slice(0,80);if(!name||/[\x00-\x1f\x7f]/.test(name))return false;
 // Avoid silently assigning an existing child's achievements to a different child.
 if(r.name&&r.name!==name)return false;
 r.name=name;if(!rewardWrite(r))return false;rewardVisit(now);return true
}
function rewardPerfect(id,title,subject,correct,total){
 if(!/^(lesson|assess|reading|eal|lab|times|spelling):[a-z0-9/]+$/.test(id)||!Number.isInteger(total)||total<1||correct!==total)return false;
 let r=rewardRead();if(!r.name||Object.hasOwn(r.perfect,id))return false;
 let record={id,title:String(title).slice(0,180),subject:String(subject).slice(0,30),correct,total,at:new Date().toISOString()};
 r.perfect[id]=record;
 rewardNotice(r,"dojo:"+id,"Dojo point earned – "+r.name,"Pupil: "+r.name+"\nSubject: "+record.subject+"\nActivity: "+record.title+"\nScore: "+correct+"/"+total+"\nReward request: +1 Dojo point\nDate (Thailand): "+rewardDate()+"\n\nBrowser-local practice result; teacher verification and manual ClassDojo award required.");
 const used=new Set(r.pairs.flatMap(p=>Array.isArray(p.ids)?p.ids:[])),available=Object.keys(r.perfect).filter(k=>!used.has(k));
 if(available.length>=2){let ids=available.slice(0,2);r.pairs.push({id:"house:"+ids.join("|"),ids,house:"",at:new Date().toISOString()})}
 if(!rewardWrite(r))return false;
 rewardVisit();return true
}
function rewardConfirm(pairId,house){
 let r=rewardRead(),pair=r.pairs.find(p=>p.id===pairId);if(!pair||pair.house||!REWARD_HOUSES.includes(house)||!r.name)return false;
 pair.house=house;pair.confirmedAt=new Date().toISOString();r.house=house;
 const activities=pair.ids.map(id=>r.perfect[id]).filter(Boolean);if(activities.length!==2)return false;
 rewardNotice(r,pair.id,"House point earned – "+r.name+" – "+house,"Pupil: "+r.name+"\nHouse (pupil-selected): "+house+"\nActivities:\n"+activities.map(a=>"- "+a.title+" ("+a.correct+"/"+a.total+")").join("\n")+"\nReward request: +1 house point\nDate (Thailand): "+rewardDate()+"\n\nBrowser-local practice results and pupil-selected house; teacher verification required.");
 return rewardWrite(r)
}
function rewardCounts(r){return {dojo:Object.keys(r.perfect).length,house:r.pairs.filter(p=>REWARD_HOUSES.includes(p.house)).length,pending:r.pairs.filter(p=>!p.house).length,half:Object.keys(r.perfect).length%2}}
function rewardIcon(id,size="medium"){return typeof hubIcon==="function"?hubIcon(id,size):""}
function rewardDashboard(){
 const r=rewardRead(),s=rewardStreak(r),c=rewardCounts(r);
 if(!r.name)return '<section class="card rewardPanel" id="rewardPanel"><div class="rewardIntro">'+rewardIcon("elephant","large")+'<div><h2>My learning achievements</h2><p>With a parent or carer, set up a local learning profile to count daily visits and earn reward requests.</p></div></div><form id="rewardProfileForm"><label for="rewardName">Pupil name (as agreed with your school)</label><input id="rewardName" maxlength="80" required autocomplete="off" placeholder="Enter your name"><label class="rewardConsent"><input id="rewardConsent" type="checkbox" required> A parent/carer agrees to saving this name and reward records on this browser.</label><button type="submit">Start my learning profile</button></form><p class="muted">Optional. You can use all learning without a profile. Use a separate browser profile for each child. Parents can review all achievements in one downloadable learning report. Follow school guidance before using real pupil names.</p><p id="rewardStatus" role="status" aria-live="polite"></p></section>';
 let pending=r.pairs.find(p=>!p.house);
 return '<section class="card rewardPanel" id="rewardPanel"><div class="rewardIntro">'+rewardIcon("elephant","large")+'<div><p class="eyebrow">My learning achievements</p><h2>Keep going, '+rewardEsc(r.name)+'!</h2><p>Every day of practice is a chance to learn.</p></div></div><div class="rewardStats"><div>'+rewardIcon("calendar")+'<strong>'+s.current+'</strong><span>Daily streak</span><small>Best: '+s.best+' days · '+s.total+' visit days</small></div><div>'+rewardIcon("star")+'<strong>'+c.dojo+'</strong><span>Dojo point requests</span><small>One per distinct perfect activity</small></div><div>'+rewardIcon("trophy")+'<strong>'+c.house+'</strong><span>House point requests</span><small>'+c.pending+' awaiting house confirmation</small></div></div><div class="rewardProgress"><strong>Next house point: '+c.half+' of 2 perfect activities</strong><div class="rewardMeter"><span style="width:'+c.half*50+'%"></span></div></div>'+(pending?'<div class="notice"><strong>House point ready!</strong><p>Confirm your house to complete your reward request.</p><button id="rewardClaim" type="button">Confirm my house</button></div>':"")+'<p class="muted">Full marks on one completed eligible quiz or assessment earn one Dojo request; every two different perfect activities earn one house request. A new perfect attempt can qualify, but each activity can be rewarded only once per browser profile. Random, timed and unmarked tasks are excluded. Points are local requests, not official school awards. All rewards and visit dates appear in your learning report. <a href="#report">Create learning report</a></p><p id="rewardStatus" role="status" aria-live="polite"></p></section>'
}
function rewardHouseMarkup(pair,r){
 return '<div class="rewardHouse"><div class="rewardIntro">'+rewardIcon("trophy","large")+'<div><h2>Congratulations! You earned a house point request.</h2><p>Two different activities completed with full marks.</p></div></div><ul>'+pair.ids.map(id=>{let a=r.perfect[id];return '<li>'+rewardEsc(a?.title||"Activity")+' · '+rewardEsc(a?.correct)+"/"+rewardEsc(a?.total)+'</li>'}).join("")+'</ul><form id="rewardHouseForm"><fieldset><legend>Which house do you belong to? Select one.</legend><div class="rewardHouseGrid">'+REWARD_HOUSES.map((h,i)=>'<label class="rewardHouseChoice house'+i+'"><input type="radio" name="rewardHouse" value="'+h+'" '+(r.house===h?"checked ":"")+'required><span class="houseShield">'+h[0]+'</span><strong>'+h+'</strong></label>').join("")+'</div></fieldset><button type="submit">Confirm my house</button></form><p class="muted">Your confirmed house and the two activity scores will appear in your learning report.</p>'
}
function rewardDialog(pair,record){
 if(typeof document.createElement!=="function")return;
 const r=rewardRead(),old=document.getElementById("rewardDialog");if(old)old.remove();
 const dialog=document.createElement("dialog");dialog.id="rewardDialog";dialog.className="rewardDialog";
 dialog.innerHTML=(pair?rewardHouseMarkup(pair,r):'<div class="rewardIntro">'+rewardIcon("star","large")+'<div><h2>Full marks! Well done!</h2><p>'+rewardEsc(record?.title||"Activity")+' · '+rewardEsc(record?.correct)+"/"+rewardEsc(record?.total)+'</p><strong>+1 Dojo point request</strong></div></div><p>Your reward has been saved on this browser and will appear in your learning report.</p>')+'<p id="rewardDialogStatus" role="status" aria-live="polite"></p><button type="button" id="rewardClose" class="alt">'+(pair?"Confirm later":"Continue learning")+'</button>';
 document.body.appendChild(dialog);
 dialog.addEventListener("close",()=>{dialog.remove();rewardRefresh()});
 dialog.querySelector("#rewardClose").onclick=()=>dialog.close();
 if(pair){const form=dialog.querySelector("#rewardHouseForm");form.onsubmit=e=>{e.preventDefault();let h=form.querySelector('input[name="rewardHouse"]:checked');if(!h)return;const ok=rewardConfirm(pair.id,h.value);if(ok){if(typeof dialog.close==="function")dialog.close();else{dialog.remove();rewardRefresh()}}else dialog.querySelector("#rewardDialogStatus").textContent="Unable to save confirmation. Please try again."}}
 if(typeof dialog.showModal==="function")dialog.showModal();else{dialog.setAttribute("open","");dialog.querySelector("#rewardClose").onclick=()=>{dialog.remove();rewardRefresh()}}
}
function rewardAward(id,title,subject,correct,total){
 if(!rewardPerfect(id,title,subject,correct,total))return false;let r=rewardRead();rewardDialog(r.pairs.find(p=>!p.house),r.perfect[id]);rewardRefresh();return true
}
function rewardRefresh(){const panel=document.getElementById("rewardPanel");if(panel&&panel.parentNode){panel.outerHTML=rewardDashboard();wireRewardDashboard()}}
function wireRewardDashboard(){
 const form=document.getElementById("rewardProfileForm");if(form)form.onsubmit=e=>{e.preventDefault();let name=document.getElementById("rewardName"),consent=document.getElementById("rewardConsent");if(!consent.checked)return;if(rewardStart(name.value))rewardRefresh();else document.getElementById("rewardStatus").textContent="Unable to save the profile. Check that browser storage is available."};
 const claim=document.getElementById("rewardClaim");if(claim)claim.onclick=()=>{let p=rewardRead().pairs.find(p=>!p.house);if(p)rewardDialog(p)}
}
function rewardNotifications(){
 let r=rewardRead();
 return '<section class="card section rewardPanel" id="rewardNotifications"><h2>'+rewardIcon("report")+' Share learning achievements</h2><p>Daily visits, Dojo point requests, confirmed house points and their supporting activity scores are included in one learning report. Review the report, download the PDF and send it to <strong>'+REWARD_EMAIL+'</strong>. No separate reward emails are needed.</p>'+(r.name?'<p>Local profile: <strong>'+rewardEsc(r.name)+'</strong></p>':"<p>No local learning profile. Set one up on the homepage with your child if your school permits it.</p>")+'<a class="btn" href="#report">Review and share full report</a><p id="rewardMailStatus" role="status" aria-live="polite"></p><details><summary>Privacy and profile controls</summary><p>The name, dates and reward records are saved only in this browser. Shared devices may share records. No automatic email or remote pupil tracking is enabled. To switch pupils, use a separate browser profile. Resetting reward data does not reset other saved lessons or writing.</p><button class="alt" type="button" id="rewardErase">Remove local reward profile and records</button></details></section>'
}
function wireRewardNotifications(){
 const erase=document.getElementById("rewardErase");if(erase)erase.onclick=()=>{if(!confirm("Remove this browser’s learning profile, streak and points? Other lesson progress remains unchanged."))return;try{localStorage.removeItem(REWARD_KEY);route()}catch(e){document.getElementById("rewardMailStatus").textContent="Unable to remove local data."}}
}
function rewardReportDate(value){try{const d=new Date(value);return Number.isFinite(d.getTime())?rewardDate(d):"Not recorded"}catch(e){return "Not recorded"}}
function rewardReportDetails(){
 const r=rewardRead(),s=rewardStreak(r),c=rewardCounts(r);
 const perfect=Object.entries(r.perfect).filter(([id,a])=>a&&typeof a==="object").map(([id,a])=>({...a,id})).sort((a,b)=>String(a.at).localeCompare(String(b.at))||a.id.localeCompare(b.id));
 const pairs=r.pairs.filter(p=>p&&Array.isArray(p.ids)).map(p=>({...p,activities:p.ids.map(id=>r.perfect[id]).filter(Boolean)}));
 return {r,s,c,perfect,pairs};
}
function rewardReportMarkup(reportName=""){
 const {r,s,c,perfect,pairs}=rewardReportDetails(),e=rewardEsc;
 const mismatch=!!(r.name&&reportName&&r.name.trim().toLowerCase()!==String(reportName).trim().toLowerCase());
 return '<h2>Achievements and rewards</h2><p><strong>Reward profile:</strong> '+e(r.name||"Not set up")+' · <strong>Last selected house:</strong> '+e(r.house||"Not yet selected")+'</p>'+(mismatch?'<p><strong>Check pupil identity:</strong> The report name differs from the local reward profile. These rewards belong to the named local profile; verify before awarding any points.</p>':'')+
 '<table><thead><tr><th>Achievement</th><th>Total</th></tr></thead><tbody><tr><td>Dojo point requests</td><td>'+c.dojo+'</td></tr><tr><td>Confirmed house point requests</td><td>'+c.house+'</td></tr><tr><td>House points awaiting house selection</td><td>'+c.pending+'</td></tr><tr><td>Progress towards next house point</td><td>'+c.half+' / 2 perfect activities</td></tr><tr><td>Current daily visit streak</td><td>'+s.current+' days</td></tr><tr><td>Longest visit streak</td><td>'+s.best+' days</td></tr><tr><td>Total visit days</td><td>'+s.total+'</td></tr></tbody></table>'+
 '<h3>Dojo points · supporting activity results</h3>'+(perfect.length?'<table><thead><tr><th>Subject and activity</th><th>Score</th><th>Earned (Thailand)</th><th>Reward reference</th></tr></thead><tbody>'+perfect.map(a=>'<tr><td>'+e(a.subject)+' · '+e(a.title)+'</td><td>'+e(a.correct)+' / '+e(a.total)+'</td><td>'+e(rewardReportDate(a.at))+'</td><td>'+e(a.id)+'</td></tr>').join("")+'</tbody></table>':'<p>No Dojo point requests recorded.</p>')+
 '<h3>House points · supporting activity pairs</h3>'+(pairs.length?pairs.map((p,i)=>'<h4>House reward '+(i+1)+' — '+e(REWARD_HOUSES.includes(p.house)?p.house+" · 1 point requested":"Pending house confirmation")+'</h4><p>Earned: '+e(rewardReportDate(p.at))+(p.confirmedAt?' · House confirmed: '+e(rewardReportDate(p.confirmedAt)):'')+'</p><table><thead><tr><th>Activity</th><th>Score</th><th>Reference</th></tr></thead><tbody>'+p.activities.map(a=>'<tr><td>'+e(a.title)+'</td><td>'+e(a.correct)+' / '+e(a.total)+'</td><td>'+e(a.id)+'</td></tr>').join("")+'</tbody></table>').join(""):'<p>No house point requests recorded.</p>')+
 '<h3>Daily website visits</h3><p>'+e(r.days.length?[...r.days].sort().join(" · "):"No visit days recorded.")+'</p><p class="muted">Cumulative browser-local records, not new awards since the last report. Teacher verification is required. Use pupil name and activity references to avoid awarding the same point twice across reports; each house pair also lists its two activity references. Visits record website access, not duration or completion. No points are automatically added to ClassDojo or the school house system.</p>'
}
function rewardReportPlain(reportName=""){
 const {r,s,c,perfect,pairs}=rewardReportDetails();
 return ["","ACHIEVEMENTS AND REWARDS","Reward profile: "+(r.name||"Not set up"),"Last selected house: "+(r.house||"Not yet selected"),...(r.name&&reportName&&r.name.trim().toLowerCase()!==String(reportName).trim().toLowerCase()?["CHECK PUPIL IDENTITY: Report name differs from the reward profile. Verify before awarding."]:[]),c.dojo+" Dojo point requests; "+c.house+" confirmed house point requests; "+c.pending+" awaiting house confirmation.",c.half+"/2 perfect activities towards next house point.",s.current+" day current visit streak; "+s.best+" day best; "+s.total+" visit days.","","DOJO POINT ACTIVITY RESULTS",...(perfect.length?perfect.map(a=>a.subject+" | "+a.title+" | "+a.correct+"/"+a.total+" | "+rewardReportDate(a.at)+" | "+a.id):["None recorded."]),"","HOUSE POINT ACTIVITY PAIRS",...(pairs.length?pairs.flatMap((p,i)=>["House reward "+(i+1)+" | "+(REWARD_HOUSES.includes(p.house)?p.house+" | 1 point requested":"Pending house confirmation")+" | Earned "+rewardReportDate(p.at)+(p.confirmedAt?" | Confirmed "+rewardReportDate(p.confirmedAt):""),...p.activities.map(a=>a.title+" | "+a.correct+"/"+a.total+" | "+a.id)]):["None recorded."]),"","DAILY WEBSITE VISITS",r.days.length?[...r.days].sort().join(", "):"None recorded.","Cumulative browser-local records, not new awards since the last report. Verify before awarding; use pupil name and activity references to avoid duplicate rewards across reports. Website visits are not proof of learning. No automatic school awards."];
}
