"use strict";
// Browser-local daily report. No network requests, email credentials or pupil data uploads.
const DAILY_ARC_KEY="greenacreDailyArcV1";
function dailyArcRead(){
 try{const v=JSON.parse(localStorage.getItem(DAILY_ARC_KEY)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch(e){return {}}
}
function dailyArcRecord(q,correct){
 if(!q||!Number.isInteger(q.gid)||q.gid<0||q.gid>=15||typeof correct!=="boolean")return;
 try{
  const day=rewardDate(),raw=dailyArcRead(),rows=raw[day]&&typeof raw[day]==="object"?raw[day]:{};
  const old=rows[q.gid],a=Number.isSafeInteger(old?.a)&&old.a>=0&&old.a<100000?old.a:0,c=Number.isSafeInteger(old?.c)&&old.c>=0&&old.c<=a?old.c:0;
  rows[q.gid]={a:a+1,c:c+Number(correct)};raw[day]=rows;
  const kept=Object.fromEntries(Object.entries(raw).filter(([k])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&k<=day).sort(([a],[b])=>b.localeCompare(a)).slice(0,14));
  localStorage.setItem(DAILY_ARC_KEY,JSON.stringify(kept));
 }catch(e){/* Daily report storage failure must not interrupt learning. */}
}
function dailyArcClear(){try{localStorage.removeItem(DAILY_ARC_KEY)}catch(e){}}
function dailyIsToday(at,day){
 if(typeof at!=="string"&&typeof at!=="number")return false;
 const date=new Date(at);return Number.isFinite(date.getTime())&&rewardDate(date)===day;
}
function dailyLearningData(day=rewardDate()){
 const scores=[],writing=[];
 const addScore=(area,title,c,a)=>{if(Number.isSafeInteger(c)&&Number.isSafeInteger(a)&&a>0&&c>=0&&c<=a)scores.push({area,title,c,a})};
 const addWriting=(area,title,prompt,text)=>{if(typeof text==="string"&&text.trim())writing.push({area,title,prompt:String(prompt||""),text})};
 const names=["Times Table Turbo","Number Kingdom","Calculation Quest","Factor Factory","Fraction Chef","Geometry Architect","Time Traveller","Probability Park","Spelling Survivor","Grammar Galaxy","Punctuation Police","Reading Detective","Vocabulary Volcano","Sentence Builder","Writing Wizard"];
 for(const u of DATA){
  const a=store.attempts[u.id];if(store.done[u.id]&&dailyIsToday(a?.at,day))addScore(u.s,u.title,a.first,a.total);
  const dates=store.dailyDraftDates?.[u.id]||{};
  if(dailyIsToday(dates.draft,day))addWriting(u.s,u.title+" · Activity 1",u.challenge,store.draft[u.id]);
  if(dailyIsToday(dates.extension,day))addWriting(u.s,u.title+" · Activity 2",u.extension,store.extension[u.id]);
 }
 for(const r of centreEntries())if(r.r.submitted&&dailyIsToday(r.r.at,day))addScore(r.area,r.title,r.r.correct,r.r.total);
 const lt=ltRead();
 for(const r of Object.values(lt.results||{}))if(dailyIsToday(r?.at,day))addScore("Learning Studio",String(r.title||"Practice"),r.correct,r.total);
 for(const r of Object.values(lt.responses||{}))if(dailyIsToday(r?.at,day))addWriting("Learning Studio",String(r.title||"Written activity"),r.prompt,r.text);
 for(const r of englishWritingEntries())if(dailyIsToday(r.at,day))addWriting("English presentation",r.lesson+" · "+r.task.title,r.task.prompt,r.text);
 for(const m of MASTERY){const r=ext.mastery[m.id];if(r?.completed&&dailyIsToday(r.at,day))addWriting("Mastery",m.title||"Reasoning challenge",m.task||m.prompt,r.response)}
 for(const w of WORKSHOPS){const r=ext.writing[w.id];if(dailyIsToday(r?.at,day))addWriting("Writing Workshop",w.title,w.task,r.published)}
 for(const [unit,r] of Object.entries(ext.assessment||{}))for(const [i,a] of (Array.isArray(r?.attempts)?r.attempts:[]).entries())if(dailyIsToday(a?.at,day)){addScore("Assessment",extTitle(unit)+" · Attempt "+(i+1),a.correct,a.total);addWriting("Assessment",extTitle(unit)+" · Attempt "+(i+1),"Saved written response",typeof a.writing==="string"?a.writing:"")}
 const arc=readArcade();for(const w of Array.isArray(arc?.writing)?arc.writing:[])if(dailyIsToday(w?.at,day))addWriting("Arcade",String(w.title||"Writing"),w.prompt,w.text);
 const games=[];const rows=dailyArcRead()[day]||{};
 for(let i=0;i<names.length;i++){const r=rows[i];if(Number.isSafeInteger(r?.a)&&r.a>0&&Number.isSafeInteger(r.c)&&r.c>=0&&r.c<=r.a)games.push({name:names[i],c:r.c,a:r.a})}
 return {day,scores,writing,games};
}
function dailyReportMarkup(d,name,include){
 const score=d.scores.reduce((s,r)=>({c:s.c+r.c,a:s.a+r.a}),{c:0,a:0}),games=d.games.reduce((s,r)=>({c:s.c+r.c,a:s.a+r.a}),{c:0,a:0});
 const table=(head,rows)=>'<table><thead><tr>'+head.map(t=>'<th>'+esc(t)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
 return '<article class="card reportSheet" id="dailyReportArticle"><p class="eyebrow">Greenacre International School · Year 4</p><h1>Daily Learning Report</h1><p><strong>Pupil:</strong> '+esc(name||"Not provided")+'<br><strong>Date:</strong> '+esc(d.day.split("-").reverse().join("/"))+' (Thailand)</p><p class="muted">Independent practice, not a formal assessment. Only dated records for this day on this browser are shown. Some older or undated activity is only available in the full learning report.</p><h2>Learning Hub</h2><p>'+d.scores.length+' scored activity records · '+(score.a?score.c+' / '+score.a+' recorded correct answers':"No scored activity recorded")+'</p>'+(d.scores.length?table(["Area","Activity","Recorded score"],d.scores.map(r=>[r.area,r.title,r.c+" / "+r.a])):'<p>No dated scores today.</p>')+'<h2>Learning Arcade</h2><p>'+d.games.length+' games with recorded independent questions · '+(games.a?games.c+' / '+games.a+' first-attempt correct':"No independent questions recorded")+'</p>'+(d.games.length?table(["Game","First attempt","Accuracy"],d.games.map(r=>[r.name,r.c+" / "+r.a,Math.round(100*r.c/r.a)+"%"])):'<p>No daily Arcade question records yet. Tracking starts with the new daily-report feature.</p>')+'<h2>Written work</h2><p>'+d.writing.length+' dated saved responses. These require teacher review.</p>'+(include?(d.writing.map(w=>'<section class="writtenReport"><h3>'+esc(w.area+" · "+w.title)+'</h3><p>'+esc(w.prompt)+'</p><div class="answerText" style="white-space:pre-wrap">'+esc(w.text)+'</div></section>').join("")||'<p>No dated writing today.</p>'):'<p>Written answers excluded from this report.</p>')+'<p class="reportNote">Generated locally. Automatic email delivery is not enabled. Scores reflect browser-local records and cannot verify pupil identity.</p></article>';
}
// Remind pupils of recorded work, without suggesting that an email has been sent.
function dailyReminderHasWork(){
 try{
  const day=rewardDate();
  if(Object.values(dailyArcRead()[day]||{}).some(r=>r&&Number.isSafeInteger(r.a)&&r.a>0))return true;
  if(typeof DATA!=="undefined"&&typeof store!=="undefined"){
   const d=dailyLearningData(day);return !!(d.scores.length||d.writing.length||d.games.length);
  }
  const hub=JSON.parse(localStorage.getItem("elephantHubV1")||"{}");
  if(Object.values(hub.attempts||{}).some(a=>dailyIsToday(a?.at,day)))return true;
  if(Object.values(hub.dailyDraftDates||{}).some(r=>Object.values(r||{}).some(at=>dailyIsToday(at,day))))return true;
  return typeof S!=="undefined"&&Array.isArray(S.writing)&&S.writing.some(w=>dailyIsToday(w?.at,day));
 }catch(e){return false}
}
function dailyFinishCard(prefix="",placement="home"){
 const arc=prefix==="../",href=arc?"../index.html#daily-report":"#daily-report",hasWork=dailyReminderHasWork(),result=placement==="result";
 const label=hasWork?"You have learning to share":"Finished learning for today?";
 const message=result?"Great effort! If you have finished for today, review your work and share it with your teacher.":hasWork?"Remember to share today’s recorded learning with your teacher when you finish.":"When you finish learning, prepare your daily report for your teacher.";
 return '<section class="dailyFinishCard '+(arc?"panel":"card")+(hasWork?" dailyFinishReady":"")+(result?" dailyFinishResult":"")+'" aria-label="Submit today’s learning">'+hubIcon("report","large",prefix)+'<div><h2>'+label+'</h2><p>'+message+'</p><a class="dailyFinishButton '+(arc?"":"btn")+'" href="'+href+'"'+(arc?' onclick="return confirmHubReturn()"':'')+'>'+hubIcon("mail","small",prefix)+'<span>Submit today’s learning →</span></a></div></section>';
}
function dailyArcResultReminder(root){
 if(!root||root.querySelector(".dailyFinishCard"))return;
 const selectors=[".celebrate",".turboResults",".kingdomResults",".questResults",".factoryResults",".chefResults",".geoResults",".timeResults",".parkResults",".spellResults",".gramResults",".puncResults",".rdResults",".volResults",".sentResults",".wizResults"];
 if(root.querySelector(selectors.join(",")))root.insertAdjacentHTML("beforeend",dailyFinishCard("../","result"));
}
function dailyReportPage(){
 return '<a href="#home">← Home</a><p class="eyebrow section">Finish for today</p><h1>Review today’s learning</h1><p>See your recorded learning across the Hub and Arcade. Ask a parent or carer to check the report before sharing.</p><section class="card reportControls"><label for="dailyPupil"><strong>Pupil name or school-approved identifier</strong></label><input id="dailyPupil" maxlength="120" autocomplete="off" placeholder="Enter pupil name or identifier" value="'+esc(rewardRead().name)+'"><label><input type="checkbox" id="dailyIncludeWriting" checked> Include today’s dated written responses</label><label><input type="checkbox" id="dailyConfirm"> I confirm that this browser’s Hub and Arcade records belong to this pupil.</label><hr><h2>Save your daily report</h2><p>Review the report below and download the PDF. You can also share the PDF using your device’s sharing menu.</p><div class="dailyReportActions"><button id="dailyPdf" disabled>Download daily PDF</button><button id="dailyShare" class="alt" disabled>Share daily PDF</button><a class="btn alt" href="#report">Full learning report</a></div><hr><h2>Email your teacher</h2><label for="dailyTeacherEmail"><strong>Teacher email address</strong></label><input type="email" id="dailyTeacherEmail" maxlength="254" autocomplete="off" inputmode="email" placeholder="Enter your teacher’s school email" value="'+esc(typeof REWARD_EMAIL==="string"?REWARD_EMAIL:"")+'"><button type="button" id="dailyEmail" class="alt" disabled>'+hubIcon("mail","small")+' Open email to teacher</button><p class="muted">Download your daily PDF first. This button opens your email app with the teacher’s address and a prepared message. Attach the PDF, check the recipient and press Send. The website does not send emails automatically.</p><p id="dailyStatus" role="status" aria-live="polite"></p></section><div id="dailyPreview"></div>';
}
function dailyTeacherMailto(recipient,pupil,day,filename){
 const address=String(recipient||"").trim();
 if(address.length>254||!/^[^\s@?&#,;]+@[^\s@?&#,;]+\.[^\s@?&#,;]+$/.test(address)||/[\u0000-\u001f\u007f]/.test(address))return null;
 const subject="Daily Learning Report – "+pupil+" – "+day.split("-").reverse().join("/");
 const body="Dear Teacher,\n\nPlease find attached the daily learning report for "+pupil+".\n\nKind regards,\nParent / Carer\n\n[Please attach "+filename+" before sending.]";
 return "mailto:"+encodeURIComponent(address)+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
}
function dailyReportWire(){
 const name=$("dailyPupil"),include=$("dailyIncludeWriting"),confirmed=$("dailyConfirm"),status=$("dailyStatus"),download=$("dailyPdf"),share=$("dailyShare"),email=$("dailyEmail"),recipient=$("dailyTeacherEmail");
 const allowed=()=>!!name.value.trim()&&confirmed.checked;
 const render=()=>{const d=dailyLearningData();$("dailyPreview").innerHTML=dailyReportMarkup(d,name.value.trim().slice(0,120),include.checked);download.disabled=share.disabled=email.disabled=!allowed()};
 const pdf=()=>{if(!allowed())throw Error("Review required");render();return createLearningReportPdf($("dailyReportArticle"))};
 const filename=()=>pdfReportFilename(name.value.trim()).replace(" - Learning Report.pdf"," - Daily Learning Report - "+rewardDate()+".pdf");
 const saveFile=blob=>{const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)};
 const fallback=()=>{try{saveFile(pdf());status.textContent="PDF download requested. Review and send it using your approved school email method."}catch(e){status.textContent="PDF generation failed. Try the full learning report instead."}};
 name.addEventListener("input",()=>{confirmed.checked=false;render()});include.addEventListener("change",render);confirmed.addEventListener("change",render);
 download.onclick=fallback;
 email.onclick=()=>{
  if(!allowed())return;
  const url=dailyTeacherMailto(recipient.value,name.value.trim().slice(0,120),rewardDate(),filename());
  if(!url){status.textContent="Please enter a valid teacher email address.";recipient.focus();return}
  status.textContent="Your email app should open. Attach "+filename()+" and press Send. The website has not sent an email.";
  location.href=url;
 };
 share.onclick=()=>{try{
  const blob=pdf(),file=new File([blob],filename(),{type:"application/pdf"}),data={title:"Daily Learning Report",files:[file]};
  if(typeof navigator.share!=="function"||typeof navigator.canShare!=="function"||!navigator.canShare(data)){saveFile(blob);status.textContent="Sharing is unavailable. Download requested; attach the file manually.";return}
  navigator.share(data).then(()=>{status.textContent="Sharing menu completed. Confirm delivery in the app you selected."}).catch(e=>{status.textContent=e?.name==="AbortError"?"Sharing cancelled. Nothing was sent by the website.":"Sharing failed. Download your PDF instead."});
 }catch(e){fallback()}};
 render();
}
