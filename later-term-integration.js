"use strict";
// Register the later-term curriculum without changing any legacy lesson IDs or saved answers.
for(const g of LATER_UNITS){
 for(const [i,id] of g.lessons.entries()){
  const existing=TEACH_DECKS.find(d=>d.id===id);
  if(existing){existing.term=g.term;existing.number=i+1;continue}
  const u=LATER_LESSONS.find(l=>l.id===id);
  if(!u)throw Error("Missing Teach Me lesson "+id);
  TEACH_DECKS.push({id:u.id,title:u.title,subject:u.s,unit:g.title,term:g.term,number:i+1,goal:u.goal,concept:u.lesson,problem:u.example,steps:[u.lesson,u.example,u.model],recall:{prompt:u.qs[0].q,a:u.qs[0].a,correct:u.qs[0].correct,why:u.qs[0].why},guided:{prompt:u.qs[1].q,a:u.qs[1].a,correct:u.qs[1].correct,why:u.qs[1].why},task:u.challenge,answer:u.model,early:true,later:true,source:u});
 }
}
function registerLaterCurriculum(data,groups,earlier,assessments,catalog){
 data.push(...LATER_LESSONS);
 const questionText=q=>q.q+"  "+q.a.map((a,i)=>String.fromCharCode(65+i)+". "+a).join("  ");
 const withReading=(q,u)=>({...q,q:u.readingText?u.readingText+"\n\n"+q.q:q.q});
 for(const g of LATER_UNITS){
  const us=g.lessons.map(id=>data.find(u=>u.id===id));
  if(us.some(u=>!u))throw Error("Missing unit lesson "+g.id);
  const previous=groups.find(x=>x.id===g.id);
  if(g.term==="Term 2A"){if(previous)Object.assign(previous,g,{number:previous.number});else groups.push(g)}
  else earlier.push(g);
  for(const u of us){u.term=g.term;if(u.unit!==g.id)u.termUnit=g.id;}
  let assessment=assessments.find(a=>a.unit===g.id);
  if(!assessment){
   assessment={unit:g.id,title:g.title,qs:us.map((u,i)=>withReading(u.qs[(i+1)%u.qs.length],u)),task:us[9].extension,guide:us[9].extensionModel};assessments.push(assessment);
  }
  const base=(id,title,type,description)=>({id,subject:g.s,topic:g.title,collection:g.title,term:g.term,halfTerm:g.term,level:"Green / red",type,minutes:type==="Assessment"?30:20,title,description,curriculum:{status:"confirmed",unit:g.title,aim:description,lessons:us.map(u=>({id:u.id,title:u.title,goal:u.goal||u.lesson})),note:"Original supplementary home-learning practice."}});
  const guideId="later-guide-"+g.id;
  catalog.push({...base(guideId,g.title+" · 10-lesson knowledge organiser","Knowledge organiser","Review the key ideas and worked examples."),pages:[0,2,4,6,8].map(n=>({label:"Key ideas · lessons "+(n+1)+"–"+(n+2),intro:"Read the ideas and explain the examples.",items:us.slice(n,n+2).map(u=>[u.title+": "+u.lesson+" Example: "+u.example,0])})),answers:[[],[],[],[],[]]});
  for(const [i,u] of us.entries()){
   const pages=[],answers=[];
   for(let n=0;n<u.qs.length;){
    const part=[];let chars=0;const budget=u.readingText?430:580;
    while(n+part.length<u.qs.length&&part.length<5){const q=u.qs[n+part.length],cost=questionText(q).length+15;if(part.length&&chars+cost>budget)break;part.push(q);chars+=cost;}
    pages.push({label:"Green · questions "+(n+1)+"–"+(n+part.length),intro:u.readingText||u.lesson,items:part.map(q=>[questionText(q),1])});
    answers.push(part.map((q,j)=>(j+1)+". "+q.a[q.correct]+". "+(q.why||"")));
    n+=part.length;
   }
   pages.push({label:"Red · independent application",intro:u.readingText||"Show your thinking. Use a separate sheet if needed.",items:[[u.challenge,4],[u.extension,5]]});answers.push(["1. "+u.model,"2. "+u.extensionModel]);
   catalog.push({...base("later-worksheet-"+u.id,"Lesson "+(i+1)+" · "+u.title,"Worksheet pack",u.goal||u.lesson),guideId,pages,answers});
  }
  const pages=[],answers=[];
  for(let n=0;n<assessment.qs.length;n+=2){
   const part=assessment.qs.slice(n,n+2);
   pages.push({label:"Assessment · questions "+(n+1)+"–"+(n+part.length),intro:"Work independently. Each question is worth 1 mark.",items:part.map(q=>[questionText(q),1,1])});
   answers.push(part.map((q,j)=>(j+1)+". [1 mark] "+q.a[q.correct]));
  }
  pages.push({label:"Optional written response",intro:"Not included in the objective score. Ask an adult to review your response.",items:[[assessment.task,10,0]]});answers.push(["1. "+assessment.guide]);
  catalog.push({...base("later-assessment-"+g.id,g.title+" · unit assessment","Assessment","10 objective marks and an optional written response with guidance."),level:"Independent",assessmentKind:"End-of-unit assessment",marks:assessment.qs.length,guideId,pages,answers});
 }
}
