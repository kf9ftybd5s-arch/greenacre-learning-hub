"use strict";
// Recommendations are transparent local practice suggestions, not grades or ability labels.
function recLessons(subject){
 const available=DATA.filter(u=>Array.isArray(u.qs)&&u.qs.length>=6);
 const subjects=subject?[subject]:["Maths","English","Science"];
 return subjects.flatMap(s=>{
  const ids=new Set(GROUPS.filter(g=>g.s===s).flatMap(g=>g.lessons));
  const current=available.filter(u=>u.s===s&&ids.has(u.id));
  // If no current units are published, use existing core revision, never hidden units.
  return current.length?current:available.filter(u=>u.s===s&&!u.unit);
 });
}
function recAttempt(a){return a&&Number.isInteger(a.first)&&Number.isInteger(a.total)&&a.total>0&&a.first>=0&&a.first<=a.total?a:null}
function recTime(at){const n=Date.parse(at||"");return Number.isFinite(n)?n:0}
function recEvidence(u,records,attempts,mistakes,day){
 const a=recAttempt(attempts[u.id]),as=a?a.first/a.total:null;
 const history=Object.entries(records).filter(([date,m])=>date<day&&m?.focus===u.id&&missionValid(m,date)&&m.completed).sort(([x],[y])=>y.localeCompare(x));
 const last=history[0]?.[1],ms=last?last.answers.slice(4).reduce((n,x)=>n+x,0)/6:null;
 const open=Object.entries(mistakes).filter(([key,m])=>{
  if(!m||m.resolved===true||m.lesson!==u.id)return false;
  const prefix=u.id+":",i=Number(key.slice(prefix.length)),q=u.qs[i];
  return key.startsWith(prefix)&&Number.isInteger(i)&&i>=0&&q&&m.q===q.q&&m.correct===q.correct&&Number.isInteger(m.chosen)&&m.chosen>=0&&m.chosen<q.a.length&&m.chosen!==q.correct;
 });
 // Full lesson evidence and mini-mission evidence remain distinct; confidence never changes a score.
 const latestMissionDay=history[0]?.[0],lessonDay=a&&recTime(a.at)?rewardDate(new Date(a.at)):null;
 const latestIsMission=!!last&&(!lessonDay||latestMissionDay>=lessonDay);
 const ratio=latestIsMission?ms:as;
 const lowConfidence=latestIsMission&&last.confidence==="Need more practice";
 const recent=latestMissionDay?Math.max(0,missionDayIndex(day)-missionDayIndex(latestMissionDay)):999;
 const misses=open.length;
 return {a,as,last,ms,ratio,lowConfidence,misses,open,history,recent,latestIsMission};
}
function recRank(subject,day,records,done,attempts,mistakes){
 const arcade=linkRead(LINK_ARCADE_KEY);
 const candidates=recLessons(subject).map((u,order)=>{
  const e=recEvidence(u,records,attempts,mistakes,day),known=e.ratio!==null,weak=known&&e.ratio<.6,develop=known&&e.ratio<.8;
  let type,priority,reason;
  if(e.misses||weak||develop||e.lowConfidence){
   type="review";priority=(weak?68:develop?48:0)+Math.min(e.misses,5)*9+(e.lowConfidence?13:0);
   const reasons=[];
   if(e.misses)reasons.push(e.misses+" question"+(e.misses===1?"":"s")+" to revisit");
   if(develop)reasons.push(e.latestIsMission?"Recent focus practice could use another try":"Recent first-attempt answers suggest more practice");
   if(e.lowConfidence)reasons.push("You said you would like more practice");
   reason=reasons.join(". ")+".";
  }else if(!done[u.id]&&!known){type="learn";priority=30;reason=u.unit?"A current-term skill you have not practised yet.":"An available revision skill you have not practised yet."}
  else if(!done[u.id]){type="learn";priority=22;reason="You have tried this skill in a mission. Explore the full lesson next."}
  else{type="extend";priority=8;reason=known?"Recent practice looks strong. Try explaining your reasoning or revisit the skill.":"Revisit this completed lesson to refresh your understanding."}
  // Reduce repetition after a completed mission, without suppressing substantial difficulties.
  if(e.recent<4)priority-=e.recent===1?26:e.recent===2?18:10;
  priority-=Math.min(e.history.length,8)*2;
  const linked=linkEvidenceForLesson(u.id,arcade);if(linked.priority){priority+=linked.priority;reason+=" Related Arcade practice suggests revisiting this skill ("+linked.misses+" saved revision questions"+(linked.n?", "+linked.correct+"/"+linked.n+" recent independent answers":"")+").";}return {u,e,type,priority,reason,order,linked};
 });
 return candidates.sort((a,b)=>b.priority-a.priority||a.order-b.order);
}
function recContext(day=rewardDate()){return {day,records:missionRead(),done:store.done||{},attempts:store.attempts||{},mistakes:ltRead().mistakes||{}}}
function recForSubject(subject,c=recContext()){return recRank(subject,c.day,c.records,c.done,c.attempts,c.mistakes)[0]||null}
function recQuestionIndices(u,e,day){
 const n=u.qs.length,chosen=[],add=i=>{if(Number.isInteger(i)&&i>=0&&i<n&&!chosen.includes(i)&&chosen.length<6)chosen.push(i)};
 // Revisit unresolved first-attempt errors, and mistakes in the latest focus mission.
 e.open.slice().sort((a,b)=>(Number(b[1].misses)||0)-(Number(a[1].misses)||0)).forEach(([k])=>{if(chosen.length<3)add(Number(k.slice(u.id.length+1)))});
 if(e.last)e.last.indices.forEach((i,j)=>{if(!e.last.answers[4+j]&&chosen.length<3)add(i)});
 // Prefer less recently practised questions for the other slots.
 const used=new Map();e.history.forEach(([,m])=>m.indices.forEach(i=>used.set(i,(used.get(i)||0)+1)));
 const offset=((missionDayIndex(day)%n)+n)%n;
 const rotated=Array.from({length:n},(_,i)=>(i+offset)%n);
 rotated.sort((a,b)=>(used.get(a)||0)-(used.get(b)||0));
 if(!e.history.length&&!chosen.length)[0,1,Math.floor((n-1)*.4),Math.floor((n-1)*.6),n-2,n-1].forEach(add);
 rotated.forEach(add);return chosen.sort((a,b)=>a-b);
}
function recLabel(r){return r.type==="review"?"Revisit a skill":r.type==="learn"?"Learn something new":"Refresh and extend"}
function recAction(r){return r.e.misses?"#tools/mistakes/"+r.u.id:"#lesson/"+r.u.id}
function recActionLabel(r){return r.e.misses?"Practise my mistakes":r.type==="learn"?"Open lesson":r.type==="extend"?"Explore challenge":"Revisit lesson"}
function recPage(){
 const c=recContext(),items=MISSION_SUBJECTS.map(s=>recForSubject(s,c)).filter(Boolean);
 return '<div class="lesson"><a href="#home">← Home</a><p class="eyebrow section">Your next steps</p><h1>Recommended for me</h1><p>Choose one suggested skill. These suggestions are based on saved practice on this browser and are not grades.</p>'+items.map(r=>'<article class="card section recCard"><p class="eyebrow">'+esc(r.u.s)+" · "+esc(recLabel(r))+'</p><h2>'+esc(r.u.title)+'</h2><p>'+esc(r.reason)+'</p>'+(r.e.a?'<p class="muted">Latest full lesson: '+r.e.a.first+'/'+r.e.a.total+' first try.</p>':"")+(r.e.last?'<p class="muted">Latest focus mission: '+r.e.last.answers.slice(4).reduce((n,x)=>n+x,0)+'/6 first try.</p>':"")+'<a class="btn" href="'+esc(recAction(r))+'">'+esc(recActionLabel(r))+'</a>'+(r.e.misses?'<a class="btn alt" href="#lesson/'+esc(r.u.id)+'">Read the worked example</a>':"")+'</article>').join("")+hubArcNext()+'<p><a href="#mission">Return to today’s learning mission</a> · <a href="#tools/mastery">See my skills map</a></p></div>';
}
function recReportMarkup(){
 const c=recContext(),items=MISSION_SUBJECTS.map(s=>recForSubject(s,c)).filter(r=>r&&r.type==="review");
 if(!items.length)return "";
 return '<h2>Suggested next steps</h2><p>Practice-based suggestions from this browser; not formal attainment judgements.</p><table><thead><tr><th>Subject and skill</th><th>Reason for revision</th></tr></thead><tbody>'+items.map(r=>'<tr><td>'+esc(r.u.s+" · "+r.u.title)+'</td><td>'+esc(r.reason)+'</td></tr>').join("")+'</tbody></table>';
}
