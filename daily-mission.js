"use strict";
// Daily missions are supplementary practice, not full lesson attempts or school rewards.
// Only a date, curriculum ID, question indices and answer outcomes are stored locally.
const MISSION_KEY="elephantMissionV1";
const MISSION_SUBJECTS=["Maths","English","Science"];
let missionMemory={},missionStorageOK=true;
function missionRead(){
 try{const raw=JSON.parse(localStorage.getItem(MISSION_KEY)||"null");if(raw&&typeof raw==="object"&&!Array.isArray(raw))missionMemory=raw;else missionMemory={};missionStorageOK=true}catch(e){missionStorageOK=false}
 return missionMemory;
}
function missionWrite(records){
 missionMemory=Object.fromEntries(Object.entries(records).filter(([day])=>/^\d{4}-\d{2}-\d{2}$/.test(day)).sort(([a],[b])=>b.localeCompare(a)).slice(0,60));
 try{localStorage.setItem(MISSION_KEY,JSON.stringify(missionMemory));missionStorageOK=true;return true}catch(e){missionStorageOK=false;return false}
}
function missionDayIndex(day){return Math.floor(Date.parse(day+"T00:00:00Z")/86400000)}
function missionFocus(day,records,done){
 const subject=MISSION_SUBJECTS[((missionDayIndex(day)%3)+3)%3];
 const lessons=GROUPS.filter(g=>g.s===subject).flatMap(g=>g.lessons).map(id=>DATA.find(u=>u.id===id)).filter(u=>u&&u.qs.length>=6);
 const past=Object.values(records).filter(x=>x&&x.completed===true&&typeof x.focus==="string");
 const lastSeen=id=>past.filter(x=>x.focus===id).length;
 // Prioritise unfinished curriculum lessons, then rotate the least-practised lesson.
 const pool=lessons.filter(u=>!done[u.id]);const choices=pool.length?pool:lessons;
 return choices.slice().sort((a,b)=>lastSeen(a.id)-lastSeen(b.id))[0];
}
function missionQuestions(m){
 const u=DATA.find(x=>x.id===m.focus);if(!u)return [];
 const warm=ltDailyQuestions(m.day),indices=[0,2,5,16+((missionDayIndex(m.day)%4+4)%4)];
 const first=indices.map(i=>{const q=warm[i];return {q:q.q,answer:q.answer,options:q.options||null,why:q.why||"Check the calculation, then compare with the correct answer.",kind:q.kind}});
 const focus=m.indices.map(i=>{const q=u.qs[i];return {q:q.q,answer:q.a[q.correct],options:q.a,why:q.why,source:q,kind:u.s}});
 return [...first,...focus];
}
function missionValid(m,day){
 if(!m||m.day!==day||!Array.isArray(m.indices)||m.indices.length!==6||new Set(m.indices).size!==6||!Array.isArray(m.answers)||m.answers.length>10||!m.answers.every(x=>x===0||x===1))return false;
 const u=DATA.find(x=>x.id===m.focus);if(!u||!GROUPS.some(g=>g.lessons.includes(u.id))||m.indices.some(i=>!Number.isInteger(i)||i<0||i>=u.qs.length))return false;
 if(typeof m.completed!=="boolean"||typeof m.confidence!=="string"||!["","Need more practice","Getting there","Feeling confident"].includes(m.confidence))return false;
 if(m.completed&&(m.answers.length!==10||!m.confidence))return false;
 return true;
}
function missionGet(day=rewardDate()){
 const records=missionRead(),old=records[day];if(missionValid(old,day))return old;
 const u=missionFocus(day,records,store.done||{});
 const n=u.qs.length,indices=[0,1,Math.floor((n-1)*.4),Math.floor((n-1)*.6),n-2,n-1];
 // All current lessons have at least ten questions; retain six distinct indices for future banks.
 const picks=[...new Set(indices)];for(let i=0;picks.length<6&&i<n;i++)if(!picks.includes(i))picks.push(i);picks.sort((a,b)=>a-b);
 const m={day,focus:u.id,indices:picks,answers:[],confidence:"",completed:false};
 missionWrite({...records,[day]:m});return m;
}
function missionSave(m){let records=missionRead();return missionWrite({...records,[m.day]:m})}
function missionScore(m){return m.answers.reduce((a,b)=>a+b,0)}
function missionCard(){
 const m=missionGet(),u=DATA.find(x=>x.id===m.focus),n=m.answers.length+(m.completed?1:0);
 return '<section class="homeDaily missionHome" aria-labelledby="missionHomeTitle">'+hubIcon("target","large")+'<div><p class="eyebrow">Your suggested learning for today</p><h2 id="missionHomeTitle">My daily learning mission</h2><p>'+esc(u.s)+' · '+esc(u.title)+' · About 15–20 minutes, at your own pace.</p><p class="missionHomeStatus">'+(m.completed?"Mission complete! Great effort.":n?"Your mission is in progress.":"Warm up, practise one skill, then reflect.")+'</p><progress max="11" value="'+n+'" aria-label="Daily mission progress"></progress></div><a class="btn" href="#mission">'+(m.completed?"View mission":n?"Continue mission":"Start mission")+' <span aria-hidden="true">→</span></a></section>';
}
function missionPage(){return '<div class="lesson"><a href="#home">← Home</a><p class="eyebrow section">One small step every day</p><h1>My daily learning mission</h1><p>Take your time. Read the examples, try each question, and reflect on what you learned.</p><div id="missionBody"></div><p class="muted">Mission results are separate from full lessons, assessments and school reward requests. They are saved only on this browser when storage is available.</p><p><a href="#tools/daily">Try the original 20-question daily challenge instead →</a></p></div>'}
function wireMission(){
 let m=missionGet(),u=DATA.find(x=>x.id===m.focus),qs=missionQuestions(m),wrap=document.getElementById("missionBody");
 if(!wrap||qs.length!==10)return;
 let feedback=false,chosen="",saved=missionStorageOK;
 const by=id=>document.getElementById(id);
 const render=()=>{
 let i=m.answers.length,step=i<4?1:i<10?2:3;
 let header='<section class="card missionSteps"><div class="missionStepRow">'+["Warm up","Focus skill","Reflect"].map((t,j)=>'<span class="'+(j+1===step&&!m.completed?"current":j+1<step||m.completed?"done":"")+'">'+(j+1)+'. '+t+'</span>').join("")+'</div><progress max="11" value="'+(i+Number(m.completed))+'" aria-label="Mission progress"></progress><p class="muted" role="status">'+esc(m.day)+' · '+i+' of 10 questions answered'+(saved?" · Saved on this browser":" · Storage unavailable; progress may be temporary")+'</p></section>';
 if(m.completed){wrap.innerHTML=header+'<section class="card missionComplete"><h2>Mission complete!</h2><p class="scoreBig">'+missionScore(m)+' / 10</p><p>First-attempt answers · '+esc(u.title)+'</p><p>Reflection: '+esc(m.confidence)+'</p><p>Well done for making time to learn. You can stop here or explore another activity.</p><a class="btn" href="#home">Back to home</a><a class="btn alt" href="#lesson/'+esc(u.id)+'">Explore the full lesson</a></section>';return}
 if(i===10){wrap.innerHTML=header+'<section class="card"><h2>Step 3 · Reflect</h2><p>Think about today’s focus: '+esc(u.title)+'. Can you explain one thing you learned to someone at home?</p><fieldset class="missionConfidence"><legend>How do you feel about this skill?</legend>'+["Need more practice","Getting there","Feeling confident"].map((x,j)=>'<label class="answerChoice"><input type="radio" name="missionConfidence" value="'+j+'" '+(m.confidence===x?"checked":"")+'> '+esc(x)+'</label>').join("")+'</fieldset><button id="missionFinish" '+(!m.confidence?"disabled":"")+'>Finish my mission</button></section>';
 const values=["Need more practice","Getting there","Feeling confident"];wrap.querySelectorAll('input[name="missionConfidence"]').forEach(b=>b.onchange=()=>{m.confidence=values[+b.value];saved=missionSave(m);by("missionFinish").disabled=false});
 by("missionFinish").onclick=()=>{if(!m.confidence||m.answers.length!==10)return;m.completed=true;saved=missionSave(m);render()};return}
 let q=qs[i],example=i>=4?'<details class="card missionExample" '+(i===4?"open":"")+'><summary>Read the key idea and worked example</summary><p>'+esc(u.lesson)+'</p><p class="workedSteps">'+esc(u.example)+'</p>'+(mathsSkillVisual(u)||eduWorkedVisual(u))+'</details>':"";
 wrap.innerHTML=header+example+'<section class="card"><p class="eyebrow">'+(i<4?"Step 1 · Warm up":"Step 2 · "+esc(u.title))+' · Question '+(i+1)+' of 10</p><h2>'+esc(q.q)+'</h2>'+(q.source?eduQuestionVisual(q.source):"")+(q.options?'<div class="missionChoices">'+q.options.map((a,j)=>'<button class="option missionChoice" data-choice="'+j+'">'+esc(a)+'</button>').join("")+'</div>':'<form id="missionAnswerForm"><label for="missionAnswer">Your answer</label><input id="missionAnswer" inputmode="numeric" autocomplete="off" required><button type="submit">Check answer</button></form>')+'<p id="missionFeedback" aria-live="polite"></p><button id="missionNext" disabled>Next →</button></section>';
 feedback=false;chosen="";
 const check=value=>{if(feedback||value.trim()==="")return;feedback=true;chosen=value;let correct=ltNormal(value)===ltNormal(q.answer);m.answers.push(correct?1:0);saved=missionSave(m);wrap.querySelectorAll(".missionChoice,#missionAnswer,#missionAnswerForm button").forEach(b=>b.disabled=true);by("missionFeedback").textContent=(correct?"Correct! ":"Not quite. The answer is "+q.answer+". ")+q.why;by("missionFeedback").className=correct?"goodText":"badText";by("missionNext").disabled=false};
 wrap.querySelectorAll(".missionChoice").forEach(b=>b.onclick=()=>check(q.options[+b.dataset.choice]));
 if(by("missionAnswerForm"))by("missionAnswerForm").onsubmit=e=>{e.preventDefault();check(by("missionAnswer").value)};
 by("missionNext").onclick=()=>{if(feedback)render()};
 };
 render();
}
function missionReportMarkup(){
 const rows=Object.entries(missionRead()).filter(([day,m])=>missionValid(m,day)&&m.completed).sort(([a],[b])=>b.localeCompare(a));
 if(!rows.length)return "";
 return '<h2>Daily learning missions</h2><p>Supplementary first-attempt practice; not full lesson scores or school point requests. Confidence is self-reported.</p><table><thead><tr><th>Date</th><th>Focus</th><th>Score</th><th>Reflection</th></tr></thead><tbody>'+rows.map(([day,m])=>{let u=DATA.find(x=>x.id===m.focus);return '<tr><td>'+esc(day)+'</td><td>'+esc(u.s+" · "+u.title)+'</td><td>'+missionScore(m)+'/10</td><td>'+esc(m.confidence)+'</td></tr>'}).join("")+'</tbody></table>';
}
