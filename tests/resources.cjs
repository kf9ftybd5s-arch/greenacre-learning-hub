"use strict";
// Run from repository root: node tests/resources.cjs
const fs=require("node:fs"),assert=require("node:assert/strict"),vm=require("node:vm");
const read=p=>fs.readFileSync(p,"utf8"),ctx=vm.createContext({console,hubIcon:()=>"<svg></svg>"});
for(const path of ["resources-data.js","resources-diagrams.js","term1a-content.js","resources.js"])vm.runInContext(read(path),ctx,{filename:path});
const {RESOURCE_CATALOG,RESOURCE_TERMS,RESOURCE_SUBJECTS,resourceTopic,resourceMatches,resourceCollections,resourceJourney,resourceJourneyHtml,resourceRecommended,resourceParentPath,resourceCard,resourceCompactInfo,resourceLibraryPage,resourceRenderPage,resourceRenderImages,resourceFilename,RESOURCE_PRINT_TEMPLATES,resourceTemplateFor,resourceTemplateResponse,PHONICS_ACADEMY,academyMarkup,academyReadProgress,academySaveProgress,ealAcademyMarkup}=vm.runInContext("({RESOURCE_CATALOG,RESOURCE_TERMS,RESOURCE_SUBJECTS,resourceTopic,resourceMatches,resourceCollections,resourceJourney,resourceJourneyHtml,resourceRecommended,resourceParentPath,resourceCard,resourceCompactInfo,resourceLibraryPage,resourceRenderPage,resourceRenderImages,resourceFilename,RESOURCE_PRINT_TEMPLATES,resourceTemplateFor,resourceTemplateResponse,PHONICS_ACADEMY,academyMarkup,academyReadProgress,academySaveProgress,ealAcademyMarkup})",ctx);
function mockDoc(mult=1.13){const ctx={font:"14px Arial",setTransform(){},fillRect(){},fillText(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},save(){},restore(){},translate(){},arc(){},ellipse(){},closePath(){},strokeRect(){},measureText(s){const size=Number(this.font.match(/([0-9.]+)px/)[1]);let width=0;for(const ch of String(s))width+=/[ilI1.,'!:;| ]/.test(ch)?.29:/[MW@%]/.test(ch)?.85:/[A-Z0-9]/.test(ch)?.64:.53;return{width:width*size*mult*(this.font.startsWith("bold")?1.06:1)}}};return{createElement(){return{getContext(){return ctx},toDataURL(){return "data:image/jpeg;base64,FAKE"}}}}}
assert.equal(Object.keys(RESOURCE_PRINT_TEMPLATES).length,5);
for(const [subject] of RESOURCE_SUBJECTS){const p=resourceTemplateFor(subject);assert(p.name&&p.modelLabel&&p.marker);assert(p.questionSize>=14&&p.answerStep>=19)}
assert.equal(resourceTemplateResponse({subject:"Maths"},{},["Calculate 346 + 179.",3]),"grid");
assert.equal(resourceTemplateResponse({subject:"Maths",marks:20},{},["Calculate 346 + 179.",3]),"lines");
assert.equal(resourceTemplateResponse({subject:"English"},{},["Write a paragraph.",5]),"lines");
assert.equal(resourceTemplateResponse({subject:"Science"},{},["Draw a model.",3]),"drawing");
assert.equal(resourceTemplateResponse({subject:"Science"},{},["Record results.",5,0,"melting-results"]),"melting-results");
for(const r of RESOURCE_CATALOG.filter(r=>r.type==="Worksheet pack")){assert(r.premium,r.id);assert(r.guideId,r.id);assert(r.pages.some(p=>p.coach||p.kind==="guide"&&p.blocks?.some(b=>b.label==="WORKED EXAMPLE")),r.id)}
function resourceNumericAudit(records){
 const checks=[],errors=[];const num=s=>Number(s.replaceAll(",",""));
 for(const r of records.filter(x=>x.subject==="Maths"))for(let i=0;i<r.pages.length;i++)for(let j=0;j<r.pages[i].items.length;j++){
 const q=r.pages[i].items[j][0],a=r.answers[i][j].replace(/^\d+\.\s*(?:\[\d+ marks?\]\s*)?/,"");let m,expected,mode="";
 if((m=q.match(/^(?:(?:Calculate|Find|Work out)\s+)?([\d,]+)\s*([+\-−×÷])\s*([\d,]+)(?:[.?]|$)/i))){const x=num(m[1]),y=num(m[3]);expected=m[2]==="+"?x+y:/[-−]/.test(m[2])?x-y:m[2]==="×"?x*y:x/y;mode="arithmetic"}
 else if((m=q.match(/^(?:Find\s+)?(\d+)\/(\d+) of ([\d,]+)(?:\b)/i))){expected=+m[1]/+m[2]*num(m[3]);mode="fraction of quantity"}
 else if((m=q.match(/^Round ([\d,]+) to (?:the )?nearest (10|100|1,000|hundred|ten|thousand)(?!\d| and)/i))){const step=({hundred:100,ten:10,thousand:1000})[m[2]]||num(m[2]);expected=Math.round(num(m[1])/step)*step;mode="rounding"}
 else if((m=q.match(/^(?:Find |What is )?([\d,]+) (more|less) than ([\d,]+)/i))){expected=num(m[3])+(m[2].toLowerCase()==="more"?1:-1)*num(m[1]);mode="place-value change"}
 if(!mode||!Number.isInteger(expected))continue;
 // A numeric answer may be presented as a calculation; accept the final equality or a leading number.
 const normalized=a.replaceAll("−","-");const lead=normalized.match(/^(-?[\d,]+)(?!\/)/),eq=[...normalized.matchAll(/=\s*(-?[\d,]+)(?!\/)/g)].map(x=>num(x[1]));
 const pass=(lead&&num(lead[1])===expected)||eq.includes(expected);
 const result={id:r.id,page:i+1,question:j+1,mode,expected,pass:!!pass};checks.push(result);if(!pass)errors.push({...result,q,a});
 }
 return {checks,errors};
}

const expanded=vm.runInContext("({T1A_UNITS,T1A_LESSONS,T1A_ASSESSMENTS})",ctx);
assert.equal(expanded.T1A_UNITS.length,5);
assert.equal(expanded.T1A_LESSONS.length,50);
assert.equal(expanded.T1A_ASSESSMENTS.length,5);
assert.equal(new Set(expanded.T1A_LESSONS.map(u=>u.id)).size,50);
for(const g of expanded.T1A_UNITS){
 assert.equal(g.lessons.length,10,g.id);
 assert.equal(new Set(g.lessons).size,10,g.id);
 for(const id of g.lessons){
  const u=expanded.T1A_LESSONS.find(x=>x.id===id&&x.termUnit===g.id);
  assert(u,id);assert.equal(u.qs.length,10,id);
  for(const q of u.qs){assert.equal(new Set(q.a).size,3,id);assert(q.a[q.correct]&&q.why,id)}
  const pack=RESOURCE_CATALOG.find(r=>r.id==="pack-"+id);
  assert(pack&&pack.halfTerm==="Term 1A",id);
  assert.deepEqual(Array.from(pack.pages,p=>p.pathway),["Green","Blue","Red"],id);
  const prompts=pack.pages.flatMap(p=>p.items.map(q=>q[0]));
  assert(!prompts.some(q=>u.qs.some(x=>q===x.q+" ("+x.a.join(" / ")+")")),id);
  if(u.s==="English"){assert(u.readingText.length>150&&u.readingQuestions.length===3,id);assert.equal(pack.pages[0].readingText,u.readingText)}
  else assert.equal(u.writtenPractice.length,5,id);
 }
 assert(RESOURCE_CATALOG.some(r=>r.id==="assessment-"+g.id&&r.marks===10),g.id);
}
assert.equal(new Set(expanded.T1A_LESSONS.filter(u=>u.s==="English").map(u=>u.readingText)).size,20);

const languagePacks=RESOURCE_CATALOG.filter(r=>r.id.startsWith("language-"));
assert.equal(languagePacks.filter(r=>r.subject==="Phonics"&&r.type==="Worksheet pack").length,65);
assert.equal(languagePacks.filter(r=>r.subject==="EAL"&&r.type==="Worksheet pack").length,10);
assert(languagePacks.filter(r=>r.subject==="EAL").every(r=>r.pages.every(p=>p.diagram?.startsWith("lang-pics|"))));
assert(languagePacks.filter(r=>r.type==="Worksheet pack").every(r=>r.pages.length===3&&r.pages[0].coach&&r.guideId));
const depth=RESOURCE_CATALOG.filter(r=>r.id.startsWith("depth-"));
assert.equal(depth.length,39);
assert.equal(depth.filter(r=>r.id.startsWith("depth-phonics-reader-")).length,12);
assert(depth.filter(r=>r.id.startsWith("depth-phonics-reader-")).every(r=>r.pages.filter(p=>p.readingText).length===2&&r.listen?.mode==="after-reading"));
assert.equal(depth.filter(r=>r.id.startsWith("depth-eal-workbook-")).length,10);
assert(depth.filter(r=>r.id.startsWith("depth-eal-workbook-")).every(r=>r.pages.length===7&&r.pages.every(p=>p.diagram?.startsWith("lang-pics|"))&&r.listen?.words.length===4));
assert.equal(depth.filter(r=>r.type==="Assessment").length,4);
assert.equal(depth.filter(r=>["Activity cards","Flashcards"].includes(r.type)).length,13);
assert(resourceCompactInfo(depth.find(r=>r.id==="depth-eal-workbook-school")).includes("data-language-mystery"));
assert(!resourceCompactInfo(depth.find(r=>r.id==="depth-phonics-reader-1")).includes("data-language-mystery"));
const languageShelfHtml=resourceLibraryPage();
assert(languageShelfHtml.includes('data-language-centre="Phonics"'));
assert(languageShelfHtml.includes('data-language-topic="RWI Set 1 · Foundations"'));
assert(languageShelfHtml.includes('data-language-centre="EAL"'));
assert.equal(RESOURCE_CATALOG.filter(r=>resourceMatches(r,{subject:"Phonics"})).length,119);
assert.equal(RESOURCE_CATALOG.filter(r=>resourceMatches(r,{subject:"EAL"})).length,68);
const academySets=PHONICS_ACADEMY;assert.deepEqual(Array.from(academySets,g=>g.sounds.length),[32,12,18,3]);
assert.equal(new Set(academySets.flatMap(g=>g.sounds.map(s=>s.id))).size,65);
assert(resourceLibraryPage(true).includes("academyOnly"));
assert(resourceLibraryPage().includes('href="#phonics-academy"'));
for(const g of academySets){
 const book=RESOURCE_CATALOG.find(r=>r.id===g.workbookId);
 assert.equal(book.sourcePacks.length,g.sounds.length);
 assert.equal(book.pages.length,book.answers.length);
 assert.equal(book.pages.at(-1).sourceTitle,"My revision plan");
 for(const sound of g.sounds){const r=RESOURCE_CATALOG.find(r=>r.id===sound.id);assert.equal(r.pages.length,3);assert.equal(r.phonics.example,sound.example);assert(academyMarkup(g.key,sound.id,{},"sounds").includes('data-academy-resource="'+sound.id+'"'));assert(!sound.words.includes(sound.distractor),sound.id)}
 for(const tab of ["workbooks","reading","games","checks"])assert(!academyMarkup(g.key,"",{},tab).includes("undefined"));
}
let saved="";const store={getItem:()=>saved,setItem:(k,v)=>saved=v};assert(academySaveProgress(store,{"language-set-2-1":true,unknown:true}));assert.deepEqual({...academyReadProgress(store)},{"language-set-2-1":true});assert.deepEqual({...academyReadProgress(null)},{});
assert.equal(RESOURCE_CATALOG.filter(r=>r.id.startsWith("quality-reader-")).length,16);
assert.equal(RESOURCE_CATALOG.filter(r=>r.id.startsWith("quality-teacher-")).length,3);
assert.equal(RESOURCE_CATALOG.filter(r=>r.id.startsWith("quality-eal-")&&r.type==="Worksheet pack").length,8);
for(const g of PHONICS_ACADEMY)for(const sound of g.sounds){assert(academyMarkup(g.key,sound.id,{},"sounds").includes("data-academy-letter"));assert(!academyMarkup(g.key,sound.id,{},"sounds").includes("undefined"));if(g.key==="set-1"){assert(sound.segments.every(parts=>parts.every(x=>sound.prerequisites.includes(x))),sound.id);assert(sound.letterOnly||sound.segments.every(parts=>parts.includes(sound.grapheme)),sound.id)}}
assert.equal(PHONICS_ACADEMY.flatMap(g=>g.readerIds).length,28);
assert(resourceLibraryPage("eal").includes('id="ealAcademy"'));assert(resourceLibraryPage().includes('href="#eal-academy"'));
for(const level of ["all","1","2","3"])assert(!ealAcademyMarkup(level).includes("undefined"));
const numeric=resourceNumericAudit(RESOURCE_CATALOG);assert.deepEqual(numeric.errors,[]);assert(numeric.checks.length>50);
const ids=new Set(),termNames=new Set(RESOURCE_TERMS.map(x=>x[0]));let pages=0,questions=0,compact=0,marks=0,assessmentQuestions=0,collections=0;
const html=resourceLibraryPage();for(const id of ["resourceCollectionGrid","resourceResults","resourceMore","resourceSearch","resourceFilter-topic","resourceAllTopics","resourceAllTerms","resourceReset","resourceBreadcrumb","resourceJourney","resourceSearchAll","resourceActiveFilters"])assert(html.includes('id="'+id+'"'),id);
assert(!html.includes("undefined"));
for(const r of RESOURCE_CATALOG){
 assert(!ids.has(r.id),r.id);ids.add(r.id);assert(termNames.has(r.halfTerm),r.id);
 assert(resourceMatches(r,{term:r.halfTerm,subject:r.subject,topic:resourceTopic(r),type:r.type}));assert(!resourceMatches(r,{term:"invalid term"}));
 assert.equal(r.pages.length,r.answers.length,r.id);assert(resourceFilename(r,"pupil").endsWith(".pdf"));assert(!resourceCard(r).includes("undefined"),r.id);
 if(r.guideId)assert(RESOURCE_CATALOG.some(g=>g.id===r.guideId&&g.type==="Knowledge organiser"),r.id);
 if(r.marks){assert.equal(r.pages.reduce((n,p)=>n+p.items.reduce((s,q)=>s+q[2],0),0),r.marks);marks+=r.marks;
 const feedback=r.pages.at(-1);assert.equal(feedback.kind,"feedback",r.id);assert.equal(feedback.feedback.reduce((s,g)=>s+g.marks,0),r.marks);const expected=new Map(r.pages.slice(0,-1).flatMap((p,i)=>p.items.map((q,j)=>[String.fromCharCode(65+i)+(j+1),q[2]])));for(const g of feedback.feedback)assert.equal(g.refs.reduce((n,ref)=>n+(expected.get(ref)||0),0),g.marks,r.id);const refs=feedback.feedback.flatMap(g=>g.refs);assert.equal(new Set(refs).size,refs.length);assert.equal(refs.length,r.pages.slice(0,-1).reduce((n,p)=>n+p.items.length,0));for(const g of feedback.feedback)assert(RESOURCE_CATALOG.some(x=>x.id===g.guideId&&x.type==="Knowledge organiser"),g.guideId);
 }
 if(r.type==="Revision workbook"){assert.equal(r.pages[0].kind,"cover");assert.equal(r.pages[1].kind,"contents");for(const e of r.pages[1].entries)assert(e.page>=3&&e.page<=r.pages.length);assert.equal(r.pages.at(-1).sourceTitle,"My revision plan");assert.equal(r.pages.at(-2).label,"Independent check · new questions")}
 for(let i=0;i<r.pages.length;i++){
  const p=r.pages[i];assert.equal(p.items.length,r.answers[i].length,r.id);questions+=p.items.length;
  if(r.marks){assert.equal(p.objectives.length,p.items.length,r.id);assessmentQuestions+=p.items.length}
  for(const kind of ["pupil","answers"]){resourceRenderPage(r,kind,i,mockDoc(),{audit:a=>{assert(a.bottom<=a.limit);if(a.density<1)compact++}});pages++}
 }
}
for(const [term] of RESOURCE_TERMS)for(const subject of ["",...RESOURCE_SUBJECTS.map(x=>x[0])]){const groups=resourceCollections({term,subject});assert.equal(groups.reduce((n,g)=>n+g.records.length,0),RESOURCE_CATALOG.filter(r=>resourceMatches(r,{term,subject})).length);collections++}
for(const [term] of RESOURCE_TERMS)for(const [subject] of RESOURCE_SUBJECTS)for(const g of resourceCollections({term,subject})){const f={term,subject,topic:g.topic},j=resourceJourney(f);assert.equal(j.records.length,g.records.length);assert(!resourceJourneyHtml(f).includes("undefined"));for(const s of j.steps)assert.equal(s.count,RESOURCE_CATALOG.filter(r=>resourceMatches(r,{...f,type:s.type})).length)}
for(const r of RESOURCE_CATALOG){assert(r.curriculum&&r.curriculum.aim&&r.curriculum.status,r.id);if(r.provisional)assert.equal(r.curriculum.status,"provisional");if(r.type==="Worksheet pack"){assert(r.pages.some(p=>p.pathway==="Red"),r.id);assert.equal(r.designVersion,3)}}
for(const [term] of RESOURCE_TERMS)for(const [subject] of RESOURCE_SUBJECTS)for(const g of resourceCollections({term,subject})){const f={term,subject,topic:g.topic},steps=resourceRecommended(f);assert.equal(new Set(steps.map(s=>s.id)).size,steps.length);for(const s of steps)assert(g.records.some(r=>r.id===s.id));assert(!resourceParentPath(f).includes("undefined"))}
assert.equal(resourceRecommended({term:"Term 2A",subject:"Maths",topic:"Fractions"}).find(s=>s.label==="Practise independently").id,"maths-t2b-fraction-line");
assert(RESOURCE_CATALOG.filter(r=>r.type==="Worksheet pack").every(r=>!r.pages.some(p=>p.items.some(q=>/^(Create a different problem using the same skill|Improve one of your responses for a reader|Choose a claim from this topic|Choose two unfamiliar words using the sounds|Ask and answer a new question using two words)/.test(q[0])))));
const book=RESOURCE_CATALOG.find(r=>r.id==="workbook-maths-t2b"),range=resourceRenderImages(book,"pupil",3,book.pages.length-3,{doc:mockDoc(),scale:1.5});assert.equal(range.pages.length,3);assert.equal(range.width,930);
const pdfCtx=vm.createContext({TextEncoder,Blob,atob});vm.runInContext(read("report-pdf.js"),pdfCtx);const assemble=vm.runInContext("assembleReportPdf",pdfCtx);
(async()=>{for(const n of [1,3,30]){const blob=assemble(Array(n).fill("data:image/jpeg;base64,/9j/2Q=="),1240,1754);const bytes=Buffer.from(await blob.arrayBuffer()),txt=bytes.toString("latin1");assert.equal(blob.type,"application/pdf");assert(txt.startsWith("%PDF-1.4"));assert(txt.includes("/Count "+n+" /Kids"));const xref=Number(txt.match(/startxref\n(\d+)\n/)[1]);assert.equal(txt.slice(xref,xref+4),"xref");const rows=txt.slice(xref).split("\n"),objects=Number(rows[1].split(" ")[1]);for(let i=1;i<objects;i++){const off=Number(rows[i+2].slice(0,10));assert(txt.slice(off).startsWith(i+" 0 obj"))}}console.log({packs:ids.size,pages,questions,marks,assessmentQuestions,compact,collectionChecks:collections,pdfStructureChecks:3})})().catch(e=>{console.error(e);process.exitCode=1});
