"use strict";
/* Resource library: printable packs are generated locally, or supplied as approved static PDFs. */
const RESOURCE_TERMS=[["Term 1A","First half · revise"],["Term 1B","Second half · revise"],["Term 2A","Current planning · practise"],["Term 1 overview","Combined revision"],["Anytime & holidays","Extra practice"]];
const RESOURCE_SUBJECTS=[["Maths","calculator","maths"],["English","book","english"],["Science","science","science"],["SPaG","pencil","english"],["Phonics","pencil","practice"],["EAL","globe","progress"]];
function resourceEsc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function resourceFile(r,kind){const f=r[kind==="answers"?"answerPdf":"pupilPdf"];return typeof f==="string"&&/^resources\/pdfs\/[a-zA-Z0-9_-]+\.pdf$/.test(f)?f:""}
function resourceAvailable(r,kind){return !!resourceFile(r,kind)||(kind==="answers"?Array.isArray(r.answers)&&r.answers.length>0:Array.isArray(r.pages)&&r.pages.length>0)}
function resourceFilename(r,kind){return "greenacre-"+r.id+(kind==="answers"?(r.marks?"-marking-scheme":"-answers"):(r.marks?"-assessment-paper":"-pupil-pack"))+".pdf"}

const RESOURCE_TYPE_ORDER=["Knowledge organiser","Worksheet pack","Illustrated reading","Puzzle","Board game","Flashcards","Activity cards","Investigation","Independent project","Holiday pack","Revision workbook","Assessment"];
const RESOURCE_ACTIVITY_TYPES=["Illustrated reading","Puzzle","Board game","Flashcards","Activity cards","Investigation","Independent project","Holiday pack"];
const RESOURCE_SHORTCUTS=[["Knowledge organiser","book","Learn the key ideas"],["Worksheet pack","pencil","Practise the skills"],["Activities","arcade","Games, projects & activities"],["Revision workbook","book","Revision workbooks"],["Assessment","assessment","Check your learning"]];
const RESOURCE_COLLECTION_ORDER=["RWI Set 1 · Foundations","RWI Set 2 · Vowels","RWI Set 3 · Alternatives","RWI extended spelling","Place value","Addition & subtraction","Multiplication & factors","Odd & even","Probability","2D shapes & sorting","Reading & sentence skills","Reading & inference","Diary writing","Persuasive writing","Skeletons & movement","Health & disease","Energy","Maths readiness","Reading & writing readiness","Working scientifically","2D shapes","Fractions","Angles","Adventures","Going places","Materials","Travel vocabulary","Phonics sounds","Mixed revision"];
function resourceTopic(r){return r.collection||r.topic||"Extra practice"}
function resourceTypeMatches(r,type){return !type||(type==="Activities"?RESOURCE_ACTIVITY_TYPES.includes(r.type):r.type===type)}
function resourceRank(v,order){const i=order.indexOf(v);return i<0?order.length:i}
function resourceMatches(r,f){
 const query=String(f.search||"").trim().toLowerCase().split(/\s+/).filter(Boolean);
 return (!f.subject||r.subject===f.subject)&&(!f.topic||resourceTopic(r)===f.topic)&&(!f.term||r.halfTerm===f.term||r.term===f.term)&&(!f.level||r.level===f.level)&&resourceTypeMatches(r,f.type)&&query.every(word=>[r.title,r.description,r.subject,r.topic,resourceTopic(r),r.term,r.halfTerm,r.level,r.type,r.assessmentKind,...(r.curriculum?.lessons||[]).flatMap(l=>[l.title,l.goal])].join(" ").toLowerCase().includes(word));
}
function resourceOptions(values,label){return '<option value="">'+resourceEsc(label)+'</option>'+[...new Set(values.filter(Boolean))].sort().map(v=>'<option value="'+resourceEsc(v)+'">'+resourceEsc(v)+'</option>').join("")}
// Curriculum-led resource ordering. Keep resource IDs, PDF titles and saved links unchanged.
const resourceNaturalCollator=new Intl.Collator("en-GB",{numeric:true,sensitivity:"base"});
const RESOURCE_EAL_TOPIC_ORDER=["School vocabulary","Food and drink","Animals and habitats","Home vocabulary","Body and health","Numbers and quantities","Everyday actions","Clothes and weather","Travel vocabulary","Weather and seasons","Feelings and wellbeing","Prepositions and positions","Directions and movement","Daily routines","Earth and beyond","Natural world","Maths language","Science language"];
let resourceOrderCache=null;
function resourceOrderIndex(){
 if(resourceOrderCache)return resourceOrderCache;
 const units=new Map(),lessonIds=new Map(),byScope=new Map();
 // The curriculum is registered before any library view is drawn.
 const groups=[...(typeof T1A_UNITS!=="undefined"?T1A_UNITS:[]),...(typeof GROUPS!=="undefined"?GROUPS:[])];
 for(const g of groups){
  const term=g.term||"Term 1A",scope=term+"|"+g.s,key=scope+"|"+g.title;
  if(units.has(key))continue;
  const n=byScope.get(scope)||0;byScope.set(scope,n+1);
  units.set(key,{rank:n,lessons:g.lessons||[]});
  (g.lessons||[]).forEach((id,i)=>lessonIds.set(scope+"|"+id,{number:i+1,key}));
 }
 return resourceOrderCache={units,lessonIds};
}
function resourceTerm(r){return r.halfTerm||r.term||""}
function resourceScope(r){return resourceTerm(r)+"|"+r.subject}
function resourceTopicRank(r){
 const topic=resourceTopic(r);
 if(r.subject==="EAL")return resourceRank(topic,RESOURCE_EAL_TOPIC_ORDER);
 if(r.subject==="Phonics")return resourceRank(topic,RESOURCE_COLLECTION_ORDER);
 const u=resourceOrderIndex().units.get(resourceScope(r)+"|"+topic);
 // Show curriculum units first, then supplementary collections and mixed revision.
 return u?u.rank:1000+resourceRank(topic,RESOURCE_COLLECTION_ORDER);
}
function resourceLessonNumber(r){
 if(r.ealPremium)return Number(r.ealSequence)||0;
 if(r.type!=="Worksheet pack")return 0;
 if(r.subject==="Phonics"){
  const m=r.id.match(/^language-(?:set-[123]|extended)-(\d+)$/);
  return m?Number(m[1]):0;
 }
 const {lessonIds}=resourceOrderIndex(),scope=resourceScope(r),key=scope+"|"+resourceTopic(r);
 const id=r.id.replace(/^(?:later-worksheet-|worksheet-|pack-)/,"");
 const match=lessonIds.get(scope+"|"+id);
 if(match?.key===key)return match.number;
 const lessons=r.curriculum?.lessons||[];
 // Older single-lesson supplemental worksheets are kept separate from the main sequence.
 if(/^(?:later-worksheet-|worksheet-|pack-)/.test(r.id)&&lessons.length===1){
  const l=lessons[0],ref=lessonIds.get(scope+"|"+(typeof l==="string"?l:l.id));
  if(ref?.key===key)return ref.number;
 }
 const numbered=r.title.match(/^Lesson\s+(\d+)\b/i);
 return numbered?Number(numbered[1]):0;
}
function resourceLearningStage(r){
 if(r.ealPremium)return 1;
 if(r.type==="Knowledge organiser")return 0;
 if(resourceLessonNumber(r))return 1;
 if(r.type==="Assessment")return 4;
 if(r.type==="Revision workbook")return 3;
 return 2;
}
function resourceSortCompare(a,b,mode){
 const cmp=(x,y)=>resourceNaturalCollator.compare(String(x??""),String(y??""));
 const byTitle=cmp(a.title,b.title)||cmp(a.id,b.id);
 if(mode==="title")return byTitle;
 if(mode==="recent")return String(b.updated||"").localeCompare(String(a.updated||""))||byTitle;
 const byTerm=resourceRank(resourceTerm(a),RESOURCE_TERMS.map(x=>x[0]))-resourceRank(resourceTerm(b),RESOURCE_TERMS.map(x=>x[0]));
 const bySubject=resourceRank(a.subject,RESOURCE_SUBJECTS.map(x=>x[0]))-resourceRank(b.subject,RESOURCE_SUBJECTS.map(x=>x[0]));
 const byTopic=resourceTopicRank(a)-resourceTopicRank(b)||cmp(resourceTopic(a),resourceTopic(b));
 const byStage=resourceLearningStage(a)-resourceLearningStage(b);
 const byLesson=resourceLessonNumber(a)-resourceLessonNumber(b);
 const byType=resourceRank(a.type,RESOURCE_TYPE_ORDER)-resourceRank(b.type,RESOURCE_TYPE_ORDER);
 return byTerm||bySubject||byTopic||byStage||byLesson||byType||Number(!!b.featured)-Number(!!a.featured)||byTitle;
}
function resourceCollections(filters){
 const groups=new Map();
 for(const r of RESOURCE_CATALOG.filter(r=>resourceMatches(r,{term:filters.term,subject:filters.subject}))){
  const topic=resourceTopic(r),key=r.subject+"|"+topic,group=groups.get(key)||{subject:r.subject,topic,records:[]};group.records.push(r);groups.set(key,group);
 }
 const sorted=[...groups.values()];
 for(const g of sorted)g.records.sort((a,b)=>resourceSortCompare(a,b,"learning"));
 return sorted.sort((a,b)=>resourceRank(a.subject,RESOURCE_SUBJECTS.map(x=>x[0]))-resourceRank(b.subject,RESOURCE_SUBJECTS.map(x=>x[0]))||resourceSortCompare(a.records[0],b.records[0],"learning"));
}
function resourceOrderedTopicOptions(filters){
 const seen=new Set();
 return '<option value="">All topics</option>'+resourceCollections(filters).filter(g=>{if(seen.has(g.topic))return false;seen.add(g.topic);return true}).map(g=>'<option value="'+resourceEsc(g.topic)+'">'+resourceEsc(g.topic)+'</option>').join("");
}
function resourceLabel(r,kind){
 if(kind==="answers")return r.marks?"Marking scheme":r.type==="Knowledge organiser"?"Quick-check answers":RESOURCE_ACTIVITY_TYPES.includes(r.type)?"Answer guide":"Answer booklet";
 return r.marks?"Assessment paper":r.type==="Knowledge organiser"?"Knowledge organiser":r.type==="Revision workbook"?"Revision workbook":r.type==="Board game"?"Game board":["Flashcards","Activity cards"].includes(r.type)?"Cut-out cards":r.type==="Investigation"?"Investigation sheets":r.type==="Illustrated reading"?"Reading pack":r.type==="Independent project"?"Project pack":"Pupil pack";
}
const RESOURCE_JOURNEY_STEPS=[["Knowledge organiser","01","Learn","Read a guide"],["Worksheet pack","02","Practise","Build the skill"],["Activities","03","Explore","Games and projects"],["Assessment","04","Check","Try independently"]];
function resourceJourney(f){
 if(!f.term||!f.subject||!f.topic)return null;
 const records=RESOURCE_CATALOG.filter(r=>resourceMatches(r,{term:f.term,subject:f.subject,topic:f.topic}));
 const workbook=RESOURCE_CATALOG.find(r=>r.type==="Revision workbook"&&r.halfTerm===f.term&&r.subject===f.subject&&(r.subject!=="Phonics"||resourceTopic(r)===f.topic));
 return {records,steps:RESOURCE_JOURNEY_STEPS.map(([type,num,title,detail])=>({type,num,title,detail,count:records.filter(r=>resourceTypeMatches(r,type)).length})),workbook};
}
function resourceRecommended(f){
 const j=resourceJourney(f);if(!j)return [];
 const pick=(arr)=>arr.slice().sort((a,b)=>Number(!!a.provisional)-Number(!!b.provisional)||Number(!!b.featured)-Number(!!a.featured)||a.pages.length-b.pages.length||a.title.localeCompare(b.title))[0];
 const steps=[];
 const guide=pick(j.records.filter(r=>r.type==="Knowledge organiser"));
 const firstPractice={"2D shapes":"maths-t2b-tessellation","Fractions":"maths-t2b-fraction-line","Angles":"maths-t2b-angle-lab","Adventures":"english-t2b-adventure-reading","Going places":"english-t2b-going-places","Materials":"science-t2b-particles"};
 const preferred=f.term==="Term 2A"&&j.records.find(r=>r.id===firstPractice[f.topic]);
 const practice=preferred||pick(j.records.filter(r=>r.type==="Worksheet pack"&&r.pages.some(p=>p.pathway==="Green")))||pick(j.records.filter(r=>r.type==="Worksheet pack"));
 const activity=pick(j.records.filter(r=>RESOURCE_ACTIVITY_TYPES.includes(r.type)));
 const check=pick(j.records.filter(r=>r.type==="Assessment"&&r.marks<=10))||pick(j.records.filter(r=>r.type==="Assessment"));
 for(const [label,r,tip] of [["Read together",guide,"Discuss the example, then cover it and recall the key idea."],["Practise independently",practice,"Start with Green or the first activity. Move on when confident."],["Apply through an activity",activity,"Optional: play, investigate or create something using the skill."],["Check understanding",check,"Keep the marking scheme separate. Revisit any missed skill."]])if(r)steps.push({label,id:r.id,title:r.title,tip});
 return steps;
}
function resourceParentPath(f){
 const steps=resourceRecommended(f);if(!steps.length)return "";
 return '<details class="resourceRecommended"><summary>Parent guide · a suggested starting route</summary><p>Choose one step at a time. There is no need to print every pack or complete all levels at once. Skip optional activities if time is short.</p><ol>'+steps.map(s=>'<li><strong>'+resourceEsc(s.label)+'</strong><button type="button" class="alt" data-resource-jump="'+resourceEsc(s.id)+'">'+resourceEsc(s.title)+'</button><small>'+resourceEsc(s.tip)+'</small></li>').join("")+'</ol><p class="muted">If this topic has no assessment, use a quick-check or explain a worked example instead. A revision workbook is an alternative to printing the individual packs.</p></details>';
}
function resourceCurriculumHtml(r){
 const c=r.curriculum;if(!c)return "";
 const names={"lesson-linked":"Related lesson decks","unit-linked":"Published unit link","term-overview":"Term revision","topic-aligned":"Topic alignment","provisional":"Placement to confirm","flexible":"Flexible practice"};
 return '<details class="resourceCurriculum"><summary>Curriculum · '+resourceEsc(names[c.status]||"Learning aim")+'</summary><p><strong>Topic:</strong> '+resourceEsc(c.unit)+'</p><p>'+resourceEsc(c.note)+'</p>'+(c.lessons.length?'<ul>'+c.lessons.map(l=>'<li><strong>'+resourceEsc(l.title)+'</strong> — '+resourceEsc(l.goal)+'</li>').join("")+'</ul>':"")+'</details>';
}
function resourceJourneyHtml(f){
 const j=resourceJourney(f);if(!j)return "";
 return '<div class="resourceJourneyIntro"><div><p class="eyebrow">Your learning path</p><h3>'+resourceEsc(f.topic)+'</h3><p>Choose a step or browse all resources in this topic.</p></div><button type="button" class="alt" data-resource-journey-type="">All topic resources</button></div><div class="resourceJourneyGrid">'+j.steps.map(s=>'<button type="button" class="resourceJourneyStep" data-resource-journey-type="'+resourceEsc(s.type)+'" aria-pressed="'+String(f.type===s.type)+'" '+(s.count?'':'disabled')+'><small>'+s.num+' · '+resourceEsc(s.detail)+'</small><strong>'+resourceEsc(s.title)+'</strong><span>'+s.count+' available</span></button>').join("")+'</div>'+resourceParentPath(f)+(j.workbook?'<button type="button" class="alt resourceJourneyBook" data-resource-jump="'+resourceEsc(j.workbook.id)+'">See the '+resourceEsc(f.term)+' '+resourceEsc(f.subject)+' revision workbook · '+j.workbook.pages.length+' pages</button>':'');
}
function resourceLibraryPage(academyOnly=false,unitId=""){
 const ealOnly=academyOnly==="eal";
 const languageShelf='<details class="card resourceLanguageShelf"><summary id="resourceLanguageTitle">Phonics &amp; EAL resource shortcuts</summary><p><a class="btn" href="#phonics-academy">Open Phonics Academy →</a> <a class="btn" href="#eal-academy">Open EAL Academy →</a></p><div class="resourceQuickGrid">'+[["Phonics","","All phonics resources"],["Phonics","RWI Set 1 · Foundations","Set 1 · Foundations"],["Phonics","RWI Set 2 · Vowels","Set 2 · Vowels"],["Phonics","RWI Set 3 · Alternatives","Set 3 · Alternatives"],["Phonics","RWI extended spelling","Extended spelling"],["EAL","","All visual EAL resources"]].map(([subject,topic,label])=>'<button type="button" class="alt resourceQuick" data-language-centre="'+resourceEsc(subject)+'" data-language-topic="'+resourceEsc(topic)+'">'+hubIcon(subject==="Phonics"?"pencil":"globe","medium")+'<span><strong>'+resourceEsc(label)+'</strong><small>'+RESOURCE_CATALOG.filter(r=>resourceMatches(r,{subject,topic})).length+' packs across all terms</small></span></button>').join("")+'</div></details>';
 const termShelf='<section class="card resourceTermShelf"><h2>Term</h2><div class="resourceTermGrid">'+RESOURCE_TERMS.map(([term,sub],i)=>'<button type="button" class="resourceTerm termTone-'+(i+1)+'" data-resource-term="'+resourceEsc(term)+'" aria-pressed="false"><strong>'+resourceEsc(term)+'</strong></button>').join("")+'<button type="button" class="alt resourceAllTerms" id="resourceAllTerms" aria-pressed="false">All terms</button></div></section>';
 const subjectShelf='<section class="section resourceSubjectShelf" aria-labelledby="resourceSubjectsHeading"><h2 id="resourceSubjectsHeading">Subject</h2><div class="resourceSubjects">'+[...RESOURCE_SUBJECTS,["","subjects","practice"]].map(([s,icon,tone])=>'<button type="button" class="resourceSubject homeTone-'+tone+'" data-resource-subject="'+resourceEsc(s)+'" aria-pressed="false">'+hubIcon(icon,"large")+'<span><strong>'+resourceEsc(s||"All subjects")+'</strong><small data-resource-subject-count></small></span></button>').join("")+'</div></section>';
 const collections='<section class="section resourceCollections" aria-labelledby="resourceCollectionHeading"><div class="p9FolderHead"><h2 id="resourceCollectionHeading">Topics</h2><div class="p9FolderActions"><button type="button" class="alt" id="p9BackTopics" hidden>← Topics</button><button type="button" class="alt resourceAllTopics" id="resourceAllTopics">All resources</button></div></div><div id="resourceCollectionGrid" class="resourceCollectionGrid"></div></section>';
 const shortcuts='<nav class="p9TypeFilters" aria-label="Resource type">'+[["","All"],["Worksheet pack","Worksheets"],["Revision workbook","Workbooks"],["Knowledge organiser","Knowledge guides"],["Assessment","Assessments"],["Activities","Activities"]].map(([type,label])=>'<button type="button" class="alt" data-resource-type-shortcut="'+type+'" aria-pressed="false">'+label+'</button>').join("")+'</nav>';
 const filters='<details class="card resourceFilters"><summary class="resourceFilterTitle">More filters</summary><div class="resourceFilterGrid">'+[["Subject","subject",RESOURCE_SUBJECTS.map(x=>x[0])],["Topic collection","topic",RESOURCE_CATALOG.map(resourceTopic)],["Term","term",RESOURCE_TERMS.map(x=>x[0])],["Difficulty","level",RESOURCE_CATALOG.map(r=>r.level)],["Resource type","type",["Activities",...RESOURCE_CATALOG.map(r=>r.type)]]].map(([label,key,values])=>'<label>'+label+'<select id="resourceFilter-'+key+'">'+resourceOptions(values,key==="level"?"All levels":key==="type"?"All resource types":key==="topic"?"All topics":"All "+label.toLowerCase()+"s")+'</select></label>').join("")+'</div><button type="button" class="alt" id="resourceReset">Clear filters</button></details>';
 return '<div class="resourceLibrary '+(academyOnly?'academyOnly':'')+(unitId?' p8TopicLibrary':'')+'"><a href="'+(academyOnly?'#resources':unitId?'#unit/'+resourceEsc(unitId):'#home')+'">← '+(academyOnly?'Learning Resources':unitId?'Topic lessons':'Home')+'</a>'+(unitId?' <a class="p8BrowseAll" href="#resources">Browse full library →</a>':'')+'<section id="phonicsAcademy" class="card phonicsAcademy" '+(academyOnly&&!ealOnly?'':'hidden')+'></section><section id="ealAcademy" class="card phonicsAcademy" '+(ealOnly?'':'hidden')+'></section><section class="hero resourceHero"><div><h1>'+(unitId?'Topic resources':'Learning Library')+'</h1><p class="resourceHeroStat">'+RESOURCE_CATALOG.length+' printable packs</p></div>'+hubIcon("book","hero")+'</section>'+'<section class="card p8SearchShelf"><label for="resourceSearch" class="p9SearchLabel">Search resources</label><div class="p8SearchRow"><input type="search" id="resourceSearch" placeholder="Search by topic or skill…" autocomplete="off"><button type="button" id="p8ShowSearch">Show results</button></div><label class="resourceSearchScope"><input type="checkbox" id="resourceSearchAll" checked> Search the whole library</label></section>' +termShelf+subjectShelf+collections+filters+languageShelf+'<details class="card resourceParentGuide"><summary>For parents and carers · printing and marking</summary><p>Print on A4, in colour or black and white. Keep answers separate until practice is finished. These are original Greenacre materials, not official Cambridge papers. For long workbooks, print selected pages. On mobile, use Open PDF in the preview if downloading fails.</p></details><div id="academyResults" '+(academyOnly?'hidden':'')+'><a class="academyBack" href="#phonics-academy" data-academy-back>↑ Back to Academy</a><section class="card resourceJourney" id="resourceJourney" aria-label="Topic learning path" hidden></section><div class="resourceResultsHead"><div><p class="eyebrow" id="resourceBreadcrumb"></p><h2 id="resourceResultsHeading" tabindex="-1">Your resources</h2><p id="resourceCount" role="status" aria-live="polite"></p></div><div class="resourceSort"><label for="resourceSort">Sort</label><select id="resourceSort"><option value="learning">Learning order</option><option value="title">Title A–Z</option><option value="recent">Recently updated</option></select></div></div>'+shortcuts+'<div id="resourceActiveFilters" class="resourceActiveFilters" aria-label="Active filters"></div><div class="resourceGrid" id="resourceResults"></div><div class="resourceMoreWrap"><button type="button" id="resourceMore" class="alt" hidden>Show more resources</button></div></div></div>';
}

function resourceListeningHtml(r){
 const l=r.listen;if(!l||!Array.isArray(l.words)||!l.words.length)return "";
 const after=l.mode==="after-reading",words=l.words;
 return '<details class="resourceListening"><summary>'+resourceEsc(after?"Listen after reading · optional fluency model":"Listen, repeat and check · vocabulary")+'</summary><p>'+resourceEsc(after?"Read and blend independently first. The device reads whole words and the story, not individual phonemes.":"Listen to a whole word. Say it aloud, then match the sound to a written word or the pictures in your pack.")+'</p><div class="resourceFileActions">'+words.map(w=>'<button type="button" class="alt" data-language-speak="'+resourceEsc(w)+'">Listen: '+resourceEsc(w)+'</button>').join("")+'</div><div class="resourceFileActions"><button type="button" class="alt" data-language-speak="'+resourceEsc(l.example)+'">'+(after?"Listen to the story":"Listen to the example sentence")+'</button><button type="button" class="alt" data-language-stop>Stop audio</button></div>'+(!after?'<div class="resourceListeningQuiz"><p><strong>Listening challenge</strong> · Listen to a mystery word and choose its spelling.</p><button type="button" data-language-mystery>Play mystery word</button><div class="resourceFileActions">'+words.map(w=>'<button type="button" class="alt" data-language-guess="'+resourceEsc(w)+'">'+resourceEsc(w)+'</button>').join("")+'</div></div>':"")+'<p class="muted">Uses your browser’s available English voice. Pronunciation and availability vary by device. For phonics, an adult should model pure sounds.</p><p class="resourceListeningStatus" role="status" aria-live="polite"></p></details>';
}
function resourceSpeak(text,status){
 if(typeof window==="undefined"||!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){status.textContent="Audio is unavailable on this device. Ask an adult to read the word.";return false}
 try{
  const synth=window.speechSynthesis;const voices=synth.getVoices();const local=voices.find(v=>v.localService&&v.lang.toLowerCase()==="en-gb")||voices.find(v=>v.localService&&v.lang.toLowerCase().startsWith("en"));
  const utterance=new window.SpeechSynthesisUtterance(text);utterance.lang=local?.lang||"en-GB";if(local)utterance.voice=local;utterance.rate=.82;
  synth.cancel();utterance.onstart=()=>{status.textContent="Listening…"};utterance.onend=()=>{status.textContent="Finished. Repeat the word or sentence aloud."};utterance.onerror=()=>{status.textContent="Audio could not play. Ask an adult to read the word."};synth.speak(utterance);return true;
 }catch(err){status.textContent="Audio could not play. Ask an adult to read the word.";return false}
}
function resourceListeningClick(e){
 const button=e.target.closest("[data-language-speak],[data-language-stop],[data-language-mystery],[data-language-guess]");if(!button)return false;
 const panel=button.closest(".resourceListening"),status=panel?.querySelector(".resourceListeningStatus");if(!panel||!status)return true;
 if(button.hasAttribute("data-language-stop")){if(typeof window!=="undefined"&&window.speechSynthesis)window.speechSynthesis.cancel();status.textContent="Audio stopped.";return true}
 if(button.hasAttribute("data-language-speak")){resourceSpeak(button.dataset.languageSpeak,status);return true}
 if(button.hasAttribute("data-language-mystery")){
  const choices=[...panel.querySelectorAll("[data-language-guess]")].map(b=>b.dataset.languageGuess),word=choices[Math.floor(Math.random()*choices.length)];
  if(word&&resourceSpeak(word,status))panel.dataset.mystery=word;else delete panel.dataset.mystery;return true
 }
 if(!panel.dataset.mystery){status.textContent="Play a mystery word first.";return true}
 if(button.dataset.languageGuess===panel.dataset.mystery){status.textContent="Correct! Say the word aloud, then play again.";delete panel.dataset.mystery}else status.textContent="Try again. Listen carefully and choose another word.";
 return true;
}

function resourceVisualTopic(g){
 const e=resourceEsc,t=g.topic.toLowerCase(),s=g.subject;
 let art="";
 const svg=(body)=>'<svg viewBox="0 0 144 92" aria-hidden="true" focusable="false">'+body+'</svg>';
 const stroke='stroke="#365e72" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
 if(/fraction/.test(t))art=svg('<circle cx="72" cy="46" r="35" fill="#fff" '+stroke+'/><path d="M72 11A35 35 0 0 1 72 81Z" fill="#76b7df" '+stroke+'/><path d="M37 46H107M72 11V81" '+stroke+'/>');
 else if(/angle/.test(t))art=svg('<path d="M22 72H125M22 72L88 6" fill="none" '+stroke+'/><path d="M56 72A34 34 0 0 0 46 48" fill="none" stroke="#c79238" stroke-width="4"/><text x="68" y="62" fill="#365e72" font-size="16" font-weight="bold">45°</text>');
 else if(/shape|geometry|sorting/.test(t))art=svg('<rect x="13" y="12" width="46" height="46" rx="2" fill="#85b6de" '+stroke+'/><path d="M98 8L133 65H64Z" fill="#f1c56a" '+stroke+'/><circle cx="49" cy="70" r="18" fill="#91c6a4" '+stroke+'/>');
 else if(/place value|number|readiness|odd|even/.test(t)&&s==="Maths")art=svg('<g fill="#fff" '+stroke+'><rect x="12" y="16" width="38" height="60" rx="6"/><rect x="53" y="16" width="38" height="60" rx="6"/><rect x="94" y="16" width="38" height="60" rx="6"/></g><g fill="#326bb0" font-size="28" font-weight="bold" text-anchor="middle"><text x="31" y="55">3</text><text x="72" y="55">5</text><text x="113" y="55">2</text></g>');
 else if(/addition|multiplication|factor|subtraction/.test(t))art=svg('<g fill="#326bb0" font-size="29" font-weight="bold" text-anchor="middle"><text x="38" y="36">+</text><text x="106" y="36">−</text><text x="38" y="76">×</text><text x="106" y="76">÷</text></g><path d="M72 8V84M12 46H132" stroke="#9cb9cb" stroke-width="2"/>');
 else if(/probability/.test(t))art=svg('<rect x="43" y="17" width="58" height="58" rx="10" fill="#fff" '+stroke+'/><g fill="#326bb0"><circle cx="56" cy="30" r="5"/><circle cx="88" cy="30" r="5"/><circle cx="72" cy="46" r="5"/><circle cx="56" cy="62" r="5"/><circle cx="88" cy="62" r="5"/></g>');
 else if(/energy/.test(t))art=svg('<path d="M80 7L39 51H66L59 85L108 36H79Z" fill="#f5cb5d" '+stroke+'/>');
 else if(/materials/.test(t))art=svg('<path d="M17 31L42 15L66 30L42 46Z" fill="#b9d6ea" '+stroke+'/><path d="M17 31V61L42 77V46M42 77L66 60V30" fill="none" '+stroke+'/><path d="M91 20V37L78 70Q77 77 87 77H124Q135 77 131 69L118 37V20" fill="#a6dcca" '+stroke+'/><path d="M86 57H124M87 20H122" '+stroke+'/>');
 else if(/skeleton|body|health/.test(t))art=svg('<circle cx="72" cy="16" r="11" fill="#fff" '+stroke+'/><path d="M72 27V64M52 35L72 30L92 35M52 35L33 58M92 35L111 58M72 64L53 85M72 64L91 85" fill="none" '+stroke+'/><g fill="none" '+stroke+'><ellipse cx="72" cy="42" rx="18" ry="8"/><ellipse cx="72" cy="52" rx="14" ry="6"/></g>');
 else if(s==="Phonics"){const sample=/set 1/.test(t)?"m a s":/set 2/.test(t)?"ay ee":/set 3/.test(t)?"ea oi":"sh ch";art=svg('<rect x="9" y="15" width="126" height="62" rx="12" fill="#fff" stroke="#bd9d62" stroke-width="2"/><text x="72" y="54" fill="#80571f" font-size="27" text-anchor="middle" font-weight="bold">'+e(sample)+'</text>')}
 else if(s==="English"||s==="SPaG")art=svg('<path d="M17 19Q45 13 72 29Q99 13 127 19V72Q99 65 72 81Q45 65 17 72Z" fill="#fff" '+stroke+'/><path d="M72 29V81M28 34L59 39M28 45L59 50M84 39L115 34M84 50L115 45" fill="none" stroke="#7953ac" stroke-width="2"/>');
 else if(s==="EAL"){const pict=g.records.flatMap(r=>r.pages||[]).find(p=>/^(lang-pics|quality-eal|eal-premium)\|/.test(p.diagram||""));if(pict)return '<span class="p9TopicArt" data-eal-art="'+e(pict.diagram)+'">'+hubIcon("globe","large")+'</span>'}
 if(!art)art=hubIcon((RESOURCE_SUBJECTS.find(x=>x[0]===s)||RESOURCE_SUBJECTS[0])[1],"large");
 return '<span class="p9TopicArt">'+art+'</span>';
}
function resourceCompactInfo(r){
 const e=resourceEsc,guide=r.guideId&&RESOURCE_CATALOG.find(x=>x.id===r.guideId),ans=resourceAvailable(r,"answers");
 return '<details class="p9PreviewInfo"><summary>Resource information &amp; guidance</summary><p>'+e(r.description)+'</p><p class="resourceTags"><span>'+e(r.halfTerm||r.term)+'</span><span>'+e(r.level)+'</span><span>'+e(r.minutes>90?Math.round(r.minutes/60*10)/10+" hours total":r.minutes+" min")+'</span></p>'+(r.provisional?'<p>Preparation / revision · curriculum placement provisional</p>':'')+(r.assessmentKind?'<p>'+e(r.assessmentKind)+'</p>':'')+(r.sourcePacks?'<p>Includes the individual topic packs. Print the combined workbook or selected packs, not both.</p>':'')+(guide&&guide.id!==r.id?'<button type="button" class="alt resourceRelated" data-resource-related="'+e(guide.id)+'">Learn first: '+e(guide.title)+'</button>':'')+'<p><strong>Learning aim:</strong> '+e(r.objective||r.description)+'</p><p><strong>Equipment:</strong> '+e(r.equipment||"Pencil and paper.")+'</p><p><strong>Parent tip:</strong> '+e(r.parentTip||"Encourage independent practice.")+'</p>'+resourceCurriculumHtml(r)+'</details>'+resourceListeningHtml(r)+(ans?'<details class="p9PreviewInfo"><summary>'+e(r.marks?"Marking scheme":"Answer guide")+'</summary><p>Check after completing the pupil activities.</p><div class="resourceFileActions"><button type="button" class="alt" data-resource-action="preview" data-resource-kind="answers">Preview answers</button><button type="button" class="alt" data-resource-action="download" data-resource-kind="answers">Download answers</button><button type="button" class="alt" data-resource-action="open" data-resource-kind="answers">Open answers PDF</button></div></details>':'');
}
function resourceCard(r){
 const lessonNo=resourceLessonNumber(r),e=resourceEsc,title=lessonNo&&r.subject!=="Phonics"&&r.subject!=="EAL"&&!/^Lesson\s+\d+\b/i.test(r.title)?"Lesson "+lessonNo+" · "+r.title:r.title,ans=resourceAvailable(r,"answers"),pages=r.pupilPages||r.pages?.length||0,generated=r.pages?.length&&!resourceFile(r,"pupil");
 const preview='<button type="button" class="alt p7PreviewButton" data-resource-action="preview" data-resource-kind="pupil" aria-label="'+e("Preview "+title)+'">Preview</button>';
 return '<article class="card resourceCard p7ResourceCard p9ResourceCard p7Tone-'+e(r.subject.toLowerCase())+'" data-resource-id="'+e(r.id)+'"><button type="button" class="p9PaperButton" data-resource-action="preview" data-resource-kind="pupil" aria-label="'+e("Preview "+title)+'"><span class="resourceThumb p9Paper" '+(generated?'data-resource-thumb':'')+' aria-hidden="true"></span><span class="p9PaperHint">Preview pages</span></button><div class="resourceCardBody"><h3>'+e(title)+'</h3><p class="p9CardMeta">'+e(r.type)+' · '+pages+' page'+(pages===1?"":"s")+(r.provisional?' · Preparation / revision':'')+'</p><div class="p7PrimaryActions resourceFileActions">'+preview+'<button type="button" data-resource-action="download" data-resource-kind="pupil">'+hubIcon("download","small")+' Download</button></div><div class="p9CardExtras">'+(ans?'<button type="button" class="alt" data-resource-action="download" data-resource-kind="answers" aria-label="'+e("Download "+(r.marks?"marking scheme":"answer guide")+" for "+title)+'">'+hubIcon("download","small")+' '+(r.marks?"Mark scheme":"Answers")+'</button>':'')+(r.listen?'<button type="button" class="alt" data-resource-action="listen" data-resource-kind="pupil">Listen</button>':'')+'</div><p class="resourceStatus" role="status" aria-live="polite"></p></div><div class="resourcePreview" hidden></div></article>';
}

/* A4 page layout. The same rendered pages are used for preview and PDF export. */
// Phase 2.2: five independently configurable, low-ink print design profiles.
const RESOURCE_PRINT_TEMPLATES=Object.freeze({
  "Maths": {
    "accent": "#245980",
    "pale": "#edf4f9",
    "name": "MATHS LAB",
    "font": "\"Comic Sans MS\",\"Comic Neue\",\"Arial Rounded MT Bold\",Arial,sans-serif",
    "prompt": "Think • calculate • explain",
    "questionSize": 14,
    "answerStep": 19,
    "modelLabel": "MODEL / EXAMPLE",
    "introLabel": "THINK MATHEMATICALLY",
    "marker": "square"
  },
  "English": {
    "accent": "#744991",
    "pale": "#f5eff9",
    "name": "READ & WRITE",
    "font": "\"Trebuchet MS\",\"Comic Sans MS\",Arial,sans-serif",
    "prompt": "Read • think • write",
    "questionSize": 14,
    "answerStep": 20,
    "modelLabel": "STORY / TEXT SUPPORT",
    "introLabel": "READ / THINK",
    "marker": "underline"
  },
  "Science": {
    "accent": "#28745d",
    "pale": "#edf6f0",
    "name": "SCIENCE EXPLORERS",
    "font": "\"Trebuchet MS\",\"Comic Sans MS\",Arial,sans-serif",
    "prompt": "Observe • predict • explain",
    "questionSize": 14,
    "answerStep": 19,
    "modelLabel": "SCIENTIFIC MODEL",
    "introLabel": "OBSERVE / THINK",
    "marker": "circle"
  },
  "Phonics": {
    "accent": "#9a572a",
    "pale": "#fbf4e9",
    "name": "SOUND STUDIO",
    "font": "\"Comic Sans MS\",\"Chalkboard SE\",\"Comic Neue\",Arial,sans-serif",
    "prompt": "Say • blend • read • write",
    "questionSize": 15,
    "answerStep": 21,
    "modelLabel": "SOUND / WORD MODEL",
    "introLabel": "SAY / BLEND / READ",
    "marker": "underline"
  },
  "EAL": {
    "accent": "#28747a",
    "pale": "#edf6f6",
    "name": "WORD STUDIO",
    "font": "\"Comic Sans MS\",\"Comic Neue\",Arial,sans-serif",
    "prompt": "Look • say • practise",
    "questionSize": 15,
    "answerStep": 20,
    "modelLabel": "PICTURE / WORD SUPPORT",
    "introLabel": "LOOK / SAY",
    "marker": "circle"
  }
});
function resourceTemplateFor(subject){return RESOURCE_PRINT_TEMPLATES[subject==="SPaG"?"English":subject]||RESOURCE_PRINT_TEMPLATES.Science}
function resourceTemplateResponse(r,p,q){
 const [question,lines,marks,format]=q;
 if(format)return format;
 if(/^Draw\b/i.test(question))return "drawing";
 if(r.subject==="Maths"&&!r.marks&&p.kind!=="guide"&&Number(lines)>=3&&/^(Calculate|Work out|Find the sum|Find the difference)\b/i.test(question))return "grid";
 return "lines";
}
// The existing school logo is an embedded image, not a remote download.
function resourcePrintLogo(doc=document){
 return doc.getElementById?.("hubSchoolLogo")||(typeof document!=="undefined"?document.getElementById("hubSchoolLogo"):null);
}
function resourceRenderPage(r,kind,index,doc=document,opts={}){
 const W=620,H=877,M=39,limit=H-51,scale=opts.scale||2;
 const canvas=doc.createElement("canvas");canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
 const ctx=canvas.getContext("2d");if(!ctx)throw Error("Printable page rendering unavailable");
 const logo=resourcePrintLogo(doc);
 if(!logo||!logo.complete||!logo.naturalWidth||!logo.naturalHeight)throw Error("School logo is not ready");
 function drawSchoolLogo(x,y,size){
  const fit=Math.min(size/logo.naturalWidth,size/logo.naturalHeight);
  ctx.drawImage(logo,x,y,logo.naturalWidth*fit,logo.naturalHeight*fit);
 }
 const answer=kind==="answers",p=r.pages?.[index],total=answer?r.answers.length:r.pages.length;if(!p)throw Error("Missing printable page");
 const theme=r.ealPremium?{...resourceTemplateFor("EAL"),accent:"#245f51",pale:"#edf6ef",name:"EAL ACADEMY",questionSize:15,answerStep:21,modelLabel:"LOOK AT THE PICTURES",introLabel:"LOOK / SAY",prompt:"See • say • listen • read • write"}:resourceTemplateFor(r.subject),accent=theme.accent,pale=theme.pale;
 const tint=answer?"#f2f3f3":({Green:"#e7f1e8",Blue:"#e6eef6",Red:"#f8e9e8"})[p.pathway]||pale;
 function attempt(density){
  ctx.setTransform(scale,0,0,scale,0,0);ctx.fillStyle="#fff";ctx.fillRect(0,0,W,H);ctx.textAlign="left";let y=M;
  function font(size,bold){ctx.font=(bold?"bold ":"")+(size*density)+"px "+theme.font}
  function line(text,x,baseline,size,bold=false,color="#20272b"){font(size,bold);ctx.fillStyle=color;ctx.fillText(String(text),x,baseline)}
  function wrap(text,size,bold=false,width=W-2*M){font(size,bold);const rows=[];for(const para of String(text??"").split("\n")){let row="";for(const word of para.trim().split(/\s+/)){if(!word)continue;const next=row?row+" "+word:word;if(row&&ctx.measureText(next).width>width){rows.push(row);row=word}else row=next}rows.push(row)}return rows}
  function paragraph(text,size=14,bold=false,gap=8,indent=0,color="#20272b"){const rows=wrap(text,size,bold,W-2*M-indent);for(const row of rows){line(row,M+indent,y+size*density,size,bold,color);y+=size*1.37*density}y+=gap*density}
  function rule(x1,x2,yy,color="#a8b4b3"){ctx.strokeStyle=color;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x1,yy);ctx.lineTo(x2,yy);ctx.stroke()}
  function borderBox(x,yy,w,h,color="#d4dfdf"){ctx.strokeStyle=color;ctx.lineWidth=.9;ctx.strokeRect(x,yy,w,h)}
  function panel(label,text,style="plain"){
   const rows=wrap(text,13.5,false,W-2*M-26),h=(rows.length*13.5*1.37+30)*density;
   if(style==="tint"){ctx.fillStyle=pale;ctx.fillRect(M,y,W-2*M,h)}else borderBox(M,y,W-2*M,h);
   ctx.fillStyle=accent;ctx.fillRect(M,y,3,h);line(label,M+11,y+15*density,10.5,true,accent);let yy=y+22*density;
   for(const row of rows){line(row,M+11,yy+13.5*density,13.5);yy+=13.5*1.37*density}y+=h+9*density;
  }
  function head(title,sub){
   // Keep the logo inside the printable margin; reserve its own header column.
   drawSchoolLogo(M,25,48);
   const logoIndent=59;
   if(r.ealPremium){
    ctx.fillStyle=accent;ctx.fillRect(M,20,W-2*M,3);
    line("GREENACRE LEARNING HUB   /   EAL ACADEMY",M+logoIndent,y+9*density,10,true,accent);
    y+=18*density;
    paragraph("LEVEL "+r.ealLevel+"  •  "+r.ealLevelName.toUpperCase(),10,true,5,logoIndent,"#536269");
    y=Math.max(y,76);
    paragraph(r.collection,25,true,4,0,accent);
    paragraph("RESOURCE "+String(r.ealSequence).padStart(2,"0")+" / 10   •   "+r.title.split(" · ")[1],14,true,5);
    const label=answer?"PARENT / TEACHER ANSWER GUIDE":p.label.toUpperCase()+"  •  "+(p.pathway||"GREEN");
    const rows=wrap(label,11,true,W-2*M-20),h=(rows.length*11*1.37+12)*density;
    ctx.fillStyle=tint;ctx.fillRect(M,y,W-2*M,h);ctx.fillStyle=accent;ctx.fillRect(M,y,3,h);y+=5*density;paragraph(label,11,true,8,9,accent);
    return;
   }
   ctx.fillStyle=accent;ctx.fillRect(M,20,W-2*M,3);
   // Identifiable subject motifs: drawn as vectors, independent of device emoji fonts.
   const xx=W-M-38, yy=29;
   if(r.subject==="Maths"){for(let i=0;i<3;i++)ctx.strokeRect(xx+i*12,yy,8,8)}
   else if(r.subject==="English"||r.subject==="SPaG"){ctx.beginPath();ctx.moveTo(xx,yy+1);ctx.lineTo(xx+16,yy+5);ctx.lineTo(xx+32,yy+1);ctx.moveTo(xx+16,yy+5);ctx.lineTo(xx+16,yy+10);ctx.strokeStyle=accent;ctx.stroke()}
   else if(r.subject==="Science"){ctx.strokeStyle=accent;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(xx+5+i*13,yy+4,3,0,2*Math.PI);ctx.stroke()}}
   else if(r.subject==="Phonics"){line("ay · ee",xx-5,yy+7,8,true,accent)}
   else if(r.subject==="EAL"){ctx.strokeStyle=accent;ctx.strokeRect(xx,yy,14,9);ctx.strokeRect(xx+18,yy,14,9)}
   line("GREENACRE LEARNING HUB",M+logoIndent,y+9*density,10,true,accent);font(10,true);const right=theme.name;line(right,W-M-ctx.measureText(right).width,y+9*density,10,true,accent);y+=19*density;
   paragraph((r.halfTerm||r.term||"").toUpperCase()+"  •  YEAR 4",10,true,5,logoIndent,"#536269");
   y=Math.max(y,76);
   paragraph(title,24,true,4);
   const rows=wrap(sub,13.5,true,W-2*M-18),h=rows.length*13.5*1.37*density+9*density;ctx.fillStyle=tint;ctx.fillRect(M,y,W-2*M,h);
   y+=4*density;paragraph(sub,13.5,true,8,9,accent);
  }
  function footer(){rule(M,W-M,H-43);if(r.ealPremium){line(answer?"EAL Academy  •  Model answers and guidance":"See  •  Say  •  Listen  •  Read  •  Write",M,H-25,10,false,accent);const foot="Step "+String(r.ealSequence).padStart(2,"0")+"  |  Page "+(index+1)+" of "+total;font(10,false);line(foot,W-M-ctx.measureText(foot).width,H-25,10);return}line(answer?(r.marks?"Marking scheme":"Answer guidance"):r.type==="Knowledge organiser"?"Knowledge organiser":r.type==="Revision workbook"?"Revision workbook":r.marks?"Practice assessment":theme.prompt,M,H-25,10,false,accent);const foot="Page "+(index+1)+" of "+total;font(10,false);line(foot,W-M-ctx.measureText(foot).width,H-25,10)}
  const isCover=p.kind==="cover",isContents=p.kind==="contents",guide=p.kind==="guide",review=p.kind==="review",investigation=p.kind==="investigation",cards=p.kind==="cards",board=p.kind==="board";
  if(isCover){
   ctx.fillStyle=accent;ctx.fillRect(M,40,W-2*M,8);y=78;
   drawSchoolLogo(M,56,68);
   paragraph("GREENACRE  /  LEARNING RESOURCES",12,true,18,82,accent);
   paragraph("YEAR 4  •  "+(r.halfTerm||r.term).toUpperCase(),13,true,18,82,accent);
   y=Math.max(y,130);
   paragraph(r.title,36,true,12);paragraph(answer?"Teacher and parent answer guide":p.subtitle||r.subject+" learning and revision",19,false,22,0,accent);
   if(p.diagram){y+=resourceDrawModel(ctx,p.diagram,M,y,W-2*M)+25}
   panel(answer?"HOW TO USE THIS BOOK":"YOUR LEARNING JOURNEY",answer?"Accept equivalent correct answers. Discuss misconceptions and revisit the relevant topic when needed.":p.intro||"Discover the key ideas, practise the skills and finish with a challenge.","tint");
   if(!answer){y+=14*density;paragraph("Name: ___________________________________",15,false,12);paragraph("My learning goal: ______________________________",14,false,12)}
   paragraph("Original Greenacre home-learning materials • Not an official Cambridge publication",10,false,8,0,"#536269");
  }else if(isContents){
   head("Your learning journey",answer?"Answer guide • contents":"Contents • choose one topic at a time");
   paragraph(answer?"Page references match the pupil workbook.":"Use the page numbers to find a topic. Complete the review before the practice assessment.",13,false,12);
   for(const entry of p.entries||[]){const title=String(entry.title),num=String(entry.page);const rows=wrap(title,13.5,true,W-2*M-62);
    const start=y;for(const row of rows){line(row,M+6,y+13.5*density,13.5,true);y+=19*density}font(13.5,true);line(num,W-M-8-ctx.measureText(num).width,start+13.5*density,13.5,true,accent);rule(M,W-M,y+4*density);y+=12*density}
  }else if(p.kind==="feedback"){
   head(answer?"Skill review and next steps":"My assessment reflection",r.subject+" • "+(answer?"Parent / teacher feedback":"After marking • unscored"));
   if(answer){
    paragraph("Add the marks earned for the question references in each row. Revisit the groups with missed marks; these are practice targets, not grade boundaries.",12,false,8);
    paragraph("Overall score: _____ / "+r.marks,14,true,8,0,accent);
    for(const g of p.feedback||[]){
     const refs=g.refs.join(", ");
     const lines=wrap(g.title,13,true,W-2*M-95);
     const top=y;for(const row of lines){line(row,M,y+13*density,13,true,accent);y+=18*density}
     font(12,true);const score="____ / "+g.marks;line(score,W-M-ctx.measureText(score).width,top+13*density,12,true);
     paragraph("Questions "+refs,10.5,false,3,0,"#536269");
     paragraph(g.action,12,false,5);
     rule(M,W-M,y);y+=6*density;
    }
    paragraph("Find the named guide in the Learning Resource Library. Choose one skill to practise, then try a fresh question.",11.5,false,5);
   }else{
    paragraph("Complete this page only after your paper has been marked. This page is not scored.",13,false,12);
    paragraph("My score: _____ / "+r.marks,16,true,15,0,accent);
    for(const prompt of ["One skill I understand well:","One mistake I can now correct:","One topic I will practise next:"]){paragraph(prompt,14,true,5);for(let j=0;j<4;j++){y+=20*density;rule(M,W-M,y)}y+=13*density}
   }
  }else{
   head(p.sourceTitle||r.title,r.subject+" • "+(answer?(r.marks?"Marking scheme":"Answer guidance"):(p.sourceLabel||p.label)));
   if(!answer&&!guide&&!cards&&!board){line("Name: __________________________",M,y+12*density,12);line("Date: ______________",W-M-165,y+12*density,12);y+=23*density;}
   if(r.marks)paragraph("Total "+r.marks+" marks  •  "+r.minutes+" minutes  •  "+(answer?"Parent marking copy":"Work independently"),11.5,true,7,0,accent);
   if(answer){
    paragraph(p.sourceLabel||p.label,15,true,6,0,accent);
    paragraph(r.marks?"Award marks as shown. Accept equivalent correct answers.":guide?"Quick-check answers. Revisit the key ideas on the pupil page.":"Try the tasks before checking. Accept equivalent correct explanations and drawings.",12,false,9);
    for(const [i,t] of r.answers[index].entries()){paragraph(t,13.5,false,10);if(p.objectives?.[i])paragraph("Skill: "+p.objectives[i],10.5,true,6,10,accent)}
    if(r.marks){paragraph("Section score: _____ / "+p.items.reduce((s,q)=>s+q[2],0),13,true,6);if(index===total-1||r.pages[index+1]?.kind==="feedback")paragraph("Overall score: _____ / "+r.marks+"   •   Revisit the skills beside missed marks.",12,true,6)}
   }else{
    if(p.intro){
     const read=r.subject==="English"&&p.intro.length>155;
     // Assessment prompts must not receive new explanations or hints.
     if(guide||read)panel(guide?"DISCOVER":theme.introLabel,p.intro,"tint");
     else{const rows=wrap(p.intro,13.5,false,W-2*M-15);ctx.fillStyle=accent;ctx.fillRect(M,y,3,rows.length*13.5*1.37*density+2);paragraph(p.intro,13.5,false,9,10)}
    }
    if(r.ealPremium&&p.diagram){paragraph("LOOK AT THE PICTURES",10,true,3,0,accent);y+=resourceDrawModel(ctx,p.diagram,M,y,W-2*M)+10*density}
    if(p.readingText&&!answer){if(r.ealPremium)panel("READ THE TEXT",p.readingText,"tint");else{paragraph("READ THE TEXT",11,true,4,0,accent);paragraph(p.readingText,19,false,13,0);}}
    if(p.coach&&!r.marks)panel(r.ealPremium?"SAY IT FIRST / MODEL":"WORKED EXAMPLE / THINK ALOUD",p.coach,"plain");
    if(p.strategy&&!r.marks)paragraph(p.strategy,11.5,true,5,0,accent);
    if(p.diagram&&!r.ealPremium){
     if(!r.marks&&p.kind!=="guide"&&!cards&&!board){paragraph(theme.modelLabel,9.5,true,2,0,accent)}
     y+=resourceDrawModel(ctx,p.diagram,M,y,W-2*M)+8*density
    }
    if(p.visual&&!r.marks){paragraph("VISUAL TOOLKIT",10,true,3,0,accent);y+=resourceDrawModel(ctx,p.visual,M,y,W-2*M)+7*density;}
    if(guide||investigation){for(const b of p.blocks||[])panel(b.label,b.text,b.tone||"plain");if(guide&&p.items.length)paragraph("QUICK CHECK  /  Try before looking at the answers",11,true,6,0,accent)}
    if(review)paragraph("MIXED PRACTICE  /  Explain how you know",11,true,5,0,accent);
    if(cards||board){
     const cols=board?4:3,cellCount=board?p.items.length+2:p.items.length,rows=Math.ceil(cellCount/cols),gap=board?6:9,cw=(W-2*M-(cols-1)*gap)/cols,ch=(board?120:119)*density;
     for(let j=0;j<cellCount;j++){
      const row=Math.floor(j/cols),pos=j%cols,col=board&&row%2?cols-1-pos:pos,x=M+col*(cw+gap),yy=y+row*(ch+gap),special=board&&(j===0||j===cellCount-1),q=special?(j===0?"START":"FINISH"):p.items[board?j-1:j][0];
      if(special){ctx.fillStyle=pale;ctx.fillRect(x,yy,cw,ch)}borderBox(x,yy,cw,ch,accent);line(special?"TRAIL":String(board?j:j+1),x+9,yy+16*density,10,true,accent);
      const rr=wrap(q,board?13:14,true,cw-18),lineH=(board?16:17)*density;
      if(rr.length*lineH>ch-32*density)return false;
      let ty=yy+30*density;for(const rowText of rr){line(rowText,x+9,ty,board?13:14,true);ty+=lineH}
     }y+=rows*(ch+gap)+10*density;
     paragraph(board?"Follow the numbers in order. Use the answer guide to check each challenge.":"Cut along the borders to make your cards. The answer guide uses the same numbers.",11,false,8,0,accent);
    }else for(let i=0;i<p.items.length;i++){
     const [question,lines,marks,format]=p.items[i],n=Math.max(1,Math.min(16,Number(lines)||1));
     ctx.fillStyle=tint;
     if(theme.marker==="circle"){ctx.beginPath();ctx.arc(M+10*density,y+10*density,9*density,0,2*Math.PI);ctx.strokeStyle=accent;ctx.lineWidth=.8;ctx.stroke()}
     else if(theme.marker==="underline"){ctx.fillRect(M,y+16*density,21*density,2*density);ctx.fillRect(M,y+1,3*density,15*density)}
     else ctx.fillRect(M,y+1,21*density,19*density);
     line(String(i+1),M+4*density,y+14*density,12,true,accent);
     paragraph(question+(marks?" ["+marks+"]":""),r.marks?14:theme.questionSize,true,4,28);
     const response=resourceTemplateResponse(r,p,p.items[i]);
     if(response!=="lines"){
      const mode=response,height=mode==="venn"?Math.max(142,n*19*density):mode==="carroll"?Math.max(112,n*19*density):["investigation","melting-results","material-table"].includes(mode)?Math.max(112,n*19*density):mode==="comic"?Math.max(210,n*19*density):n*19*density;
      resourceDrawAnswerArea(ctx,mode,M+28,y,W-2*M-28,height);y+=height+8*density;
     }else{for(let j=0;j<n;j++){y+=(r.marks?19:theme.answerStep)*density;rule(M+28,W-M-3,y)}y+=7*density}
    }
    if(p.reflect)paragraph("CHECK YOUR LEARNING  •  "+p.reflect,11.5,true,7,0,accent);
    if(r.marks){paragraph("Section score: _____ / "+p.items.reduce((s,q)=>s+q[2],0),12,true,4);if(index===total-1||r.pages[index+1]?.kind==="feedback")paragraph("Overall score: _____ / "+r.marks,12,true,4)}
   }
  }
  if(y>limit)return false;
  footer();if(opts.audit)opts.audit({density,bottom:y,limit,template:r.subject});return true;
 }
 for(const d of [1,.95,.90,.86,.82])if(attempt(d))return canvas;
 throw Error("Worksheet page exceeds its printable area: "+r.id+" "+kind+" "+(index+1));
}
function resourceRenderImages(r,kind,maxPages=Infinity,start=0,opts={}){
 if(!r.ealPremium&&typeof resourcePrepareDensity==="function")resourcePrepareDensity(r,opts.doc||document);
 const total=kind==="answers"?r.answers?.length:r.pages?.length;
 if(!total||start<0||start>=total)throw Error("No printable pages");
 const length=Math.min(maxPages,total-start),pages=[];let width=0,height=0;
 for(let i=0;i<length;i++){const canvas=resourceRenderPage(r,kind,start+i,opts.doc||document,{scale:opts.scale||2});width=canvas.width;height=canvas.height;pages.push(canvas.toDataURL("image/jpeg",opts.quality||.90));canvas.width=0;canvas.height=0}
 return {pages,width,height,start,total};
}
function resourceDownload(r,kind,open=false){
 const file=resourceFile(r,kind),a=document.createElement("a");let url="";
 try{if(file)a.href=file;else{const rendered=resourceRenderImages(r,kind);url=URL.createObjectURL(assembleReportPdf(rendered.pages,rendered.width,rendered.height));a.href=url}if(open){a.target="_blank";a.rel="noopener"}else a.download=resourceFilename(r,kind);document.body.appendChild(a);a.click();a.remove();if(url)setTimeout(()=>URL.revokeObjectURL(url),120000);}
 catch(e){if(url)URL.revokeObjectURL(url);a.remove();throw e}
}
function resourcePreviewText(r,kind){
 if(!r.ealPremium&&typeof resourcePrepareDensity==="function")resourcePrepareDensity(r);
 const feedbackText=p=>'<p>Overall score: ___ / '+r.marks+'</p>'+p.feedback.map(g=>'<h5>'+resourceEsc(g.title)+' — ___ / '+g.marks+'</h5><p>Questions '+resourceEsc(g.refs.join(", "))+'</p><p>'+resourceEsc(g.action)+'</p>').join("");
 return kind==="answers"?r.answers.map((p,i)=>'<section><h4>Page '+(i+1)+'</h4>'+(r.pages[i].kind==='feedback'?feedbackText(r.pages[i]):'')+'<ul>'+p.map(x=>'<li>'+resourceEsc(x)+'</li>').join("")+'</ul></section>').join(""):r.pages.map((p,i)=>'<section><h4>Page '+(i+1)+' · '+resourceEsc((p.sourceTitle?p.sourceTitle+' · ':'')+p.label)+'</h4><p style="white-space:pre-line">'+resourceEsc(p.intro)+'</p>'+(p.readingText?'<h5>Read the text</h5><p>'+resourceEsc(p.readingText)+'</p>':'')+(p.kind==='feedback'?'<p>My score: ___ / '+r.marks+'</p><p>One skill I understand well; one mistake I can correct; one topic to practise next.</p>':'')+(p.strategy&&!r.marks?'<p><strong>Strategy:</strong> '+resourceEsc(p.strategy)+'</p>':'')+(p.coach&&!r.marks?'<h5>Worked example</h5><p>'+resourceEsc(p.coach)+'</p>':'')+((p.entries||[]).map(e=>'<p>'+resourceEsc(e.title)+' — page '+resourceEsc(e.page)+'</p>').join(''))+((p.blocks||[]).map(b=>'<h5>'+resourceEsc(b.label)+'</h5><p>'+resourceEsc(b.text)+'</p>').join(''))+'<ol>'+p.items.map(x=>'<li>'+resourceEsc(x[0])+(x[2]?" ["+x[2]+"]":"")+'</li>').join("")+'</ol></section>').join("");
}

function resourcePreviewBody(r,kind,start=0){
 const file=resourceFile(r,kind),label=resourceLabel(r,kind);
 if(file)return '<p><a class="btn" href="'+resourceEsc(file)+'" target="_blank" rel="noopener">Open PDF preview in a new tab ↗</a></p><p class="muted">If your device cannot display the PDF, download it instead.</p>';
 const total=kind==="answers"?r.answers.length:r.pages.length,step=3,offset=Math.max(0,Math.min(start,total-1)),rendered=resourceRenderImages(r,kind,step,offset,{scale:1.5,quality:.88});
 const nav=total>step?'<label class="resourcePreviewSelect">Preview pages <select data-resource-preview-range="'+kind+'">'+Array.from({length:Math.ceil(total/step)},(_,i)=>{const n=i*step;return '<option value="'+n+'" '+(n===offset?"selected":"")+'>'+(n+1)+'–'+Math.min(n+step,total)+'</option>'}).join("")+'</select></label>':'';
 return nav+'<p class="muted">Showing pages '+(offset+1)+'–'+(offset+rendered.pages.length)+' of '+total+'. Download the complete PDF below.</p><div class="resourcePreviewPages">'+rendered.pages.map((url,i)=>'<img src="'+url+'" alt="'+resourceEsc(r.title+" · "+label+" · page "+(offset+i+1))+'" width="'+rendered.width+'" height="'+rendered.height+'">').join("")+'</div><details><summary>Read the resource as text</summary>'+resourcePreviewText(r,kind)+'</details>';
}
function wireResourceLibrary(academyOnly=false,initialSubject="",initialTopic="",initialTerm=""){
 const root=document.querySelector(".resourceLibrary");if(!root)return;
 const result=root.querySelector("#resourceResults"),count=root.querySelector("#resourceCount"),search=root.querySelector("#resourceSearch"),keys=["subject","topic","term","level","type"],selects=Object.fromEntries(keys.map(k=>[k,root.querySelector("#resourceFilter-"+k)])),collections=root.querySelector("#resourceCollectionGrid"),more=root.querySelector("#resourceMore");
 const globalSearch=root.querySelector("#resourceSearchAll"),journey=root.querySelector("#resourceJourney"),active=root.querySelector("#resourceActiveFilters");
 let selectedId="",browseAll=false,topicLibrary=root.classList.contains("p8TopicLibrary");
 const filters=()=>{const f={...Object.fromEntries(keys.map(k=>[k,selects[k].value])),search:search.value};if(globalSearch.checked&&f.search.trim()){f.term="";f.subject="";f.topic=""}return f};
 let limit=12,thumbObserver;
 selects.term.value=RESOURCE_TERMS.some(([t])=>t===initialTerm)?initialTerm:"Term 2A";if(initialTerm)globalSearch.checked=false;
 if(RESOURCE_SUBJECTS.some(x=>x[0]===initialSubject)){selects.subject.value=initialSubject;globalSearch.checked=false;}
 const loadThumbnails=()=>{thumbObserver?.disconnect();const targets=[...result.querySelectorAll("[data-resource-thumb]")];const render=t=>{const r=RESOURCE_CATALOG.find(x=>x.id===t.closest("[data-resource-id]")?.dataset.resourceId);if(!r||!r.pages?.length||resourceFile(r,"pupil"))return;try{const index=r.pages[0]?.kind==="cover"&&r.pages.length>2?Math.min(r.pages.findIndex(p=>p.items?.length>0)>0?r.pages.findIndex(p=>p.items?.length>0):0,r.pages.length-1):0;const canvas=resourceRenderPage(r,"pupil",index,document,{scale:.7});const img=document.createElement("img");img.alt="";img.width=124;img.height=175;img.loading="lazy";img.decoding="async";img.src=canvas.toDataURL("image/jpeg",.82);t.replaceChildren(img);canvas.width=0;canvas.height=0}catch(e){t.textContent="PDF";console.warn("Resource thumbnail unavailable",r.id)}};if("IntersectionObserver" in window){thumbObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){thumbObserver.unobserve(e.target);render(e.target)}},{rootMargin:"120px"});targets.forEach(t=>thumbObserver.observe(t))}else targets.forEach(render)};
 const topics=()=>{const current=selects.topic.value,list=RESOURCE_CATALOG.filter(r=>resourceMatches(r,{subject:selects.subject.value,term:selects.term.value})).map(resourceTopic);selects.topic.innerHTML=resourceOrderedTopicOptions({subject:selects.subject.value,term:selects.term.value});if(list.includes(current))selects.topic.value=current;else selects.topic.value=""};
 const draw=()=>{
  const f=filters(),mode=root.querySelector("#resourceSort").value;
  const matches=RESOURCE_CATALOG.filter(r=>resourceMatches(r,f)&&(!selectedId||r.id===selectedId)).sort((a,b)=>resourceSortCompare(a,b,mode));
  const foldersOnly=!academyOnly&&!topicLibrary&&!selectedId&&!f.topic&&!f.search.trim()&&!f.type&&!f.level&&!browseAll;const shown=foldersOnly?[]:matches.slice(0,limit);root.classList.toggle("p9FolderMode",foldersOnly);root.classList.toggle("p9ResultsMode",!foldersOnly&&!academyOnly);root.querySelector("#p9BackTopics").hidden=foldersOnly;root.querySelector("#p8ShowSearch").textContent="Show results ("+matches.length+")";root.querySelector("#resourceBreadcrumb").textContent=[f.term||"All terms",f.subject||"All subjects",f.topic||"All topics"].join(" · ");
  root.querySelector("#resourceResultsHeading").textContent=selectedId?"Selected resource":globalSearch.checked&&f.search.trim()?"Search across the library":f.topic||"Your resources";
 const path="";journey.hidden=true;journey.innerHTML=path;
 const labels={term:"Term",subject:"Subject",topic:"Topic",level:"Difficulty",type:"Type",search:"Search"};
 active.innerHTML=(selectedId?'<button type="button" class="alt resourceFilterChip" data-resource-clear="selected">Selected resource ×</button>':'')+Object.entries(f).filter(([,v])=>String(v||"").trim()).map(([k,v])=>'<button type="button" class="alt resourceFilterChip" data-resource-clear="'+k+'" aria-label="'+resourceEsc("Remove "+labels[k]+" filter")+'">'+resourceEsc(labels[k]+": "+v)+' ×</button>').join("");
  count.textContent=foldersOnly?matches.length+" resources in these topics":matches.length?shown.length+" of "+matches.length+" resource"+(matches.length===1?"":"s"):"No matching resources";
  let prev="";
  result.innerHTML=foldersOnly?'<p class="p9ChooseHint">Choose a topic above, or select All resources.</p>':shown.length?shown.map(r=>{const group=[r.halfTerm,r.subject,resourceTopic(r)].join(" · "),heading=mode==="learning"&&!f.topic&&group!==prev?'<h2 class="resourceGroupHeading">'+resourceEsc((f.term?"":r.halfTerm+" · ")+r.subject+" · "+resourceTopic(r))+'</h2>':"";prev=group;return heading+resourceCard(r)}).join(""):'<section class="card resourceEmpty"><h2>No matching resources yet</h2><p>Try a different subject, collection or resource type, or clear the filters.</p></section>';
  more.hidden=foldersOnly||shown.length>=matches.length;more.textContent="Show "+Math.min(12,Math.max(0,matches.length-shown.length))+" more resources";
  root.querySelectorAll("[data-resource-term]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.resourceTerm===f.term)));root.querySelector("#resourceAllTerms").setAttribute("aria-pressed",String(!f.term));
  root.querySelectorAll("[data-resource-subject]").forEach(b=>{const language=["Phonics","EAL"].includes(b.dataset.resourceSubject),n=RESOURCE_CATALOG.filter(r=>resourceMatches(r,{term:language?"":f.term,subject:b.dataset.resourceSubject})).length;b.setAttribute("aria-pressed",String(b.dataset.resourceSubject===f.subject));b.querySelector("[data-resource-subject-count]").textContent=n+(language?" · all terms":"")});
  const groups=foldersOnly?resourceCollections(f):[];
  collections.innerHTML=groups.length?groups.map(g=>'<button type="button" class="resourceCollection p9TopicFolder p7Tone-'+resourceEsc(g.subject.toLowerCase())+'" data-collection-subject="'+resourceEsc(g.subject)+'" data-resource-collection="'+resourceEsc(g.topic)+'" aria-pressed="'+String(g.subject===f.subject&&g.topic===f.topic)+'">'+resourceVisualTopic(g)+'<span><strong>'+resourceEsc(g.topic)+'</strong><small>'+(!f.subject?resourceEsc(g.subject)+' · ':'')+g.records.length+' packs</small></span></button>').join(""):foldersOnly?'<p class="muted">No topics in this selection.</p>':"";
  if(foldersOnly)p8DrawEalArt(collections);
  root.querySelectorAll("[data-resource-type-shortcut]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.resourceTypeShortcut===f.type))});
  root.querySelector("#resourceAllTopics").setAttribute("aria-pressed",String(browseAll&&!f.topic));
  loadThumbnails();
 };
 const redraw=()=>{selectedId="";limit=12;draw()};
 const reveal=()=>{root.querySelector("#resourceResultsHeading").scrollIntoView({block:"start"});root.querySelector("#resourceResultsHeading").focus({preventScroll:true})};
 const clear=()=>{browseAll=false;for(const k of keys)selects[k].value="";search.value="";globalSearch.checked=true;topics();redraw()};
 const jumpTo=id=>{const r=RESOURCE_CATALOG.find(x=>x.id===id);if(!r)return;globalSearch.checked=false;search.value="";selects.term.value=r.halfTerm;selects.subject.value=r.subject;topics();selects.topic.value=resourceTopic(r);selects.type.value=r.type;selects.level.value="";selectedId=r.id;limit=12;draw();reveal()};
 journey.addEventListener("click",e=>{const jump=e.target.closest("[data-resource-jump]");if(jump){jumpTo(jump.dataset.resourceJump);return}const step=e.target.closest("[data-resource-journey-type]");if(!step||step.disabled)return;selects.type.value=step.dataset.resourceJourneyType;selects.level.value="";search.value="";globalSearch.checked=false;redraw();reveal()});
 active.addEventListener("click",e=>{const b=e.target.closest("[data-resource-clear]");if(!b)return;const k=b.dataset.resourceClear;if(k==="search"){search.value="";globalSearch.checked=false}else if(k==="selected"){selects.type.value=""}else if(keys.includes(k)){selects[k].value="";if(k==="term"||k==="subject"){selects.topic.value="";topics()}}redraw();root.querySelector("#resourceResultsHeading").focus({preventScroll:true})});
 globalSearch.addEventListener("change",redraw);
 root.querySelectorAll("[data-resource-term]").forEach(b=>b.addEventListener("click",()=>{browseAll=false;globalSearch.checked=false;selects.term.value=b.dataset.resourceTerm;for(const k of ["topic","level","type"])selects[k].value="";search.value="";topics();redraw()}));
 root.querySelectorAll("[data-resource-subject]").forEach(b=>b.addEventListener("click",()=>{browseAll=false;if(["Phonics","EAL"].includes(b.dataset.resourceSubject)||globalSearch.checked&&search.value.trim())selects.term.value="";globalSearch.checked=false;selects.subject.value=selects.subject.value===b.dataset.resourceSubject?"":b.dataset.resourceSubject;selects.topic.value="";selects.type.value="";search.value="";selects.level.value="";topics();redraw();root.querySelector("#resourceCollectionHeading")?.scrollIntoView({block:"nearest"})}));
 root.querySelectorAll("[data-language-centre]").forEach(b=>b.addEventListener("click",()=>{globalSearch.checked=false;search.value="";selects.term.value="";selects.subject.value=b.dataset.languageCentre;selects.level.value="";selects.type.value="";topics();selects.topic.value=b.dataset.languageTopic;redraw();reveal()}));
 collections.addEventListener("click",e=>{const b=e.target.closest("[data-resource-collection]");if(!b)return;if(globalSearch.checked&&search.value.trim())selects.term.value="";globalSearch.checked=false;selects.subject.value=b.dataset.collectionSubject;topics();selects.topic.value=b.dataset.resourceCollection;selects.type.value="";selects.level.value="";search.value="";redraw();reveal()});
 root.querySelector("#p9BackTopics").addEventListener("click",()=>{browseAll=false;globalSearch.checked=false;search.value="";selects.topic.value="";selects.type.value="";selects.level.value="";redraw();root.querySelector("#resourceCollectionHeading").scrollIntoView({block:"start"});root.querySelector("#resourceCollectionHeading").setAttribute("tabindex","-1");root.querySelector("#resourceCollectionHeading").focus({preventScroll:true})});
 root.querySelector("#resourceAllTopics").addEventListener("click",()=>{browseAll=true;globalSearch.checked=false;selects.topic.value="";selects.type.value="";selects.level.value="";search.value="";redraw();reveal()});
 root.querySelectorAll("[data-resource-type-shortcut]").forEach(b=>b.addEventListener("click",()=>{browseAll=true;selects.type.value=b.dataset.resourceTypeShortcut;selects.level.value="";redraw();root.querySelector('[data-resource-type-shortcut="'+b.dataset.resourceTypeShortcut+'"]')?.focus({preventScroll:true})}));
 selects.subject.addEventListener("change",()=>{globalSearch.checked=false;if(["Phonics","EAL"].includes(selects.subject.value))selects.term.value="";topics();redraw()});selects.term.addEventListener("change",()=>{globalSearch.checked=false;topics();redraw()});for(const k of ["topic","level","type"])selects[k].addEventListener("change",()=>{globalSearch.checked=false;redraw()});
 search.addEventListener("input",redraw);search.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();browseAll=true;redraw();reveal()}});root.querySelector("#p8ShowSearch").addEventListener("click",()=>{browseAll=true;redraw();reveal()});root.querySelector("#resourceSort").addEventListener("change",redraw);
 root.querySelector("#resourceAllTerms").addEventListener("click",()=>{browseAll=false;selects.term.value="";selects.topic.value="";selects.type.value="";selects.level.value="";search.value="";globalSearch.checked=false;topics();redraw()});root.querySelector("#resourceReset").addEventListener("click",clear);
 more.addEventListener("click",()=>{limit+=12;draw()});
 result.addEventListener("click",async e=>{
  if(resourceListeningClick(e))return;
  const related=e.target.closest("[data-resource-related]");if(related){const g=RESOURCE_CATALOG.find(x=>x.id===related.dataset.resourceRelated);if(g){jumpTo(g.id);}return}
  const b=e.target.closest("[data-resource-action]");if(!b)return;
  const card=b.closest("[data-resource-id]"),r=RESOURCE_CATALOG.find(x=>x.id===card?.dataset.resourceId);if(!r)return;
  const kind=b.dataset.resourceKind,action=b.dataset.resourceAction;if(!["pupil","answers"].includes(kind)||!resourceAvailable(r,kind))return;
  const status=card.querySelector(".resourceStatus"),preview=card.querySelector(".resourcePreview");
  if(action==="close"){try{window.speechSynthesis?.cancel()}catch{}preview.hidden=true;preview.innerHTML="";const target=card.querySelector('[data-resource-action="preview"][data-resource-kind="'+kind+'"]')||card.querySelector('[data-resource-action="download"][data-resource-kind="'+kind+'"]')||card.querySelector(".p9PaperButton");if(target){const details=target.closest("details");if(details)details.open=true;target.focus()}return}
  try{
   const logo=resourcePrintLogo();
   if(!resourceFile(r,kind)&&logo&&(!logo.complete||!logo.naturalWidth)){status.textContent="Preparing school logo…";await logo.decode();if(!card.isConnected)return;}
   if(action==="download"||action==="open"){resourceDownload(r,kind,action==="open");status.textContent=action==="open"?"PDF requested in a new tab. Use your browser’s save or share menu.":"PDF download requested. Check your downloads folder.";return}
   if(action!=="preview"&&action!=="listen")return;
   try{window.speechSynthesis?.cancel()}catch{}result.querySelectorAll(".resourcePreview").forEach(p=>{p.hidden=true;p.innerHTML=""});
   const label=resourceLabel(r,kind);
   preview.innerHTML='<div class="resourcePreviewHeader"><h3 tabindex="-1">'+resourceEsc(label)+' preview</h3><button type="button" class="alt" data-resource-action="close" data-resource-kind="'+kind+'">Close</button></div><div class="resourcePreviewBody">'+resourcePreviewBody(r,kind)+'</div><div class="resourceFileActions"><button type="button" data-resource-action="download" data-resource-kind="'+kind+'">'+hubIcon("download","small")+' Download '+resourceEsc(label.toLowerCase())+'</button><button type="button" class="alt resourceOpenPdf" data-resource-action="open" data-resource-kind="'+kind+'">Open PDF in new tab</button>'+(kind==="answers"?'<button type="button" class="alt" data-resource-action="preview" data-resource-kind="pupil">Pupil pages</button>':'')+'</div>'+resourceCompactInfo(r);
   preview.hidden=false;preview.querySelector("h3").focus();if(action==="listen"){const listening=preview.querySelector(".resourceListening");if(listening){listening.open=true;listening.querySelector("summary")?.focus();listening.scrollIntoView({block:"nearest"})}}status.textContent="";
  }catch(err){status.textContent="The PDF could not be prepared on this device. Please try another browser.";console.error(err)}
 });
 result.addEventListener("change",e=>{const select=e.target.closest("[data-resource-preview-range]");if(!select)return;const card=select.closest("[data-resource-id]"),r=RESOURCE_CATALOG.find(x=>x.id===card?.dataset.resourceId),kind=select.dataset.resourcePreviewRange;if(!r||!["pupil","answers"].includes(kind))return;try{const body=card.querySelector(".resourcePreviewBody");body.innerHTML=resourcePreviewBody(r,kind,Number(select.value));body.querySelector("[data-resource-preview-range]")?.focus()}catch(err){card.querySelector(".resourceStatus").textContent="This preview could not be prepared. Try downloading the PDF.";console.error(err)}});
 topics();if(initialTopic&&[...selects.topic.options].some(o=>o.value===initialTopic))selects.topic.value=initialTopic;draw();wirePhonicsAcademy(root,jumpTo,academyOnly===true);wireEalAcademy(root,jumpTo,academyOnly==="eal");
}

// Phase 5: academy navigation, sound journeys and local practice state.
function academyReadProgress(storage){try{const raw=JSON.parse(storage.getItem("greenacre.phonics.practice.v1")||"{}");return Object.fromEntries(Object.entries(raw).filter(([k,v])=>PHONICS_ACADEMY.some(g=>g.sounds.some(x=>x.id===k))&&v===true))}catch{return {}}}
function academySaveProgress(storage,progress){try{storage.setItem("greenacre.phonics.practice.v1",JSON.stringify(progress));return true}catch{return false}}
function academyMarkup(group,selected,progress={},tab="sounds"){
 const esc=resourceEsc,groups=PHONICS_ACADEMY,all=groups.flatMap(g=>g.sounds),done=all.filter(x=>progress[x.id]).length;
 const selectedGroup=groups.find(g=>g.key===group),sound=selectedGroup?.sounds.find(x=>x.id===selected);
 const link=(id,label,detail="")=>id?'<button class="alt academyResource" type="button" data-academy-resource="'+esc(id)+'"><strong>'+esc(label)+'</strong><small>'+esc(detail)+'</small></button>':"";
 const tabs=[["sounds","Sound journeys"],["workbooks","Workbooks"],["reading","Reading library"],["games","Games & flashcards"],["checks","Placement checks"],["teachers","Adult guides"]];
 const head='<header class="academyHeader"><p class="eyebrow">GREENACRE · LEARNING SUPPORT</p><h1 id="academyHeading" tabindex="-1">Phonics Academy</h1><p>Recognise · Blend · Read · Spell · Write</p><p>Choose by sound knowledge, not age or school term. Original supplementary materials, not official Read Write Inc. resources.</p><div class="academyProgress"><strong>'+done+' of '+all.length+' patterns practised</strong><progress max="'+all.length+'" value="'+done+'" aria-label="Patterns practised"></progress><small>Practice completion is not teacher-confirmed mastery. Saved on this browser only.</small></div></header>';
 const nav='<nav class="academyTabs p7AcademyNav" aria-label="Phonics activities"><p class="p7NavLabel">LEARNING AREAS</p>'+tabs.map(([id,label])=>'<button type="button" class="alt" data-academy-tab="'+id+'" aria-pressed="'+(tab===id)+'">'+esc(label)+'</button>').join("")+'<p class="p7NavLabel p7SetNavLabel">SOUND SETS</p><div class="p7SetNav">'+groups.map(g=>'<button type="button" class="alt" data-academy-set="'+esc(g.key)+'" aria-pressed="'+(group===g.key)+'">'+esc(g.label)+'</button>').join("")+'</div></nav>';
 const setCards='<div class="academySetGrid">'+groups.map((g,i)=>'<button type="button" class="alt academySet academyTone'+i+'" data-academy-set="'+g.key+'" aria-pressed="'+(group===g.key)+'"><small>'+esc(g.label)+'</small><strong>'+esc(g.title)+'</strong><span class="academySample">'+esc(g.sounds.slice(0,4).map(x=>x.grapheme).join(" · "))+'</span><span>'+g.sounds.filter(x=>progress[x.id]).length+' / '+g.sounds.length+' practised</span></button>').join("")+'</div>';
 let body="";
 if(tab==="sounds"){
  body=selectedGroup?'<div class="p7AcademyCrumb"><button type="button" class="alt" data-academy-set="all">← All sound sets</button><span>'+esc(selectedGroup.label)+'</span></div>':'<h2>Choose your sound set</h2>'+setCards;
  if(selectedGroup){
   body+='<section class="academySection"><h2>'+esc(selectedGroup.label+" · "+selectedGroup.title)+'</h2><p>Select a sound in teaching order. Practise only sounds already introduced by an adult.</p><div class="academySoundGrid">'+selectedGroup.sounds.map((x,i)=>'<button type="button" class="alt academySound" data-academy-sound="'+esc(x.id)+'" aria-pressed="'+(sound?.id===x.id)+'"><small>'+String(i+1).padStart(2,"0")+(progress[x.id]?" · practised":"")+'</small><strong>'+esc(x.grapheme)+'</strong><span>'+esc(x.example)+'</span></button>').join("")+'</div></section>';
   if(sound){
    const idx=selectedGroup.sounds.indexOf(sound);
    body+='<section class="academySection academySoundDetail" aria-label="Selected sound"><p class="eyebrow">'+esc(selectedGroup.label)+' · Sound '+(idx+1)+'</p><h2 class="academyGrapheme">'+esc(sound.sound)+'</h2><div class="academyWords">'+(sound.letterOnly?[sound.grapheme]:sound.words).map(w=>'<span>'+esc(w)+'</span>').join("")+'</div><h3>1 · Learn and blend</h3><p>'+esc(sound.coach)+'</p><p>Ask an adult to model the sound, then say and blend the example words.</p><h3>2 · Practise and write</h3>'+link(sound.id,"Open the three-page sound pack","Worked example · Green, Blue and Red · separate answers")+'<h3>3 · Read and understand</h3><p>Choose a booklet only when all prerequisite sounds are secure.</p>'+ (selectedGroup.readerIds.length?'<button class="alt" type="button" data-academy-tab="reading">See '+esc(selectedGroup.label)+' reading booklets</button>':'<p>Use the sentence activity in this sound pack.</p>')+'<h3>4 · Play and check</h3>'+academyGameHtml(sound)+'<label class="academyTick"><input type="checkbox" data-academy-practised="'+esc(sound.id)+'" '+(progress[sound.id]?"checked":"")+'> I have practised this sound</label><p class="muted">An adult should check reading and spelling before moving on.</p><div class="academyWords">'+(idx>0?'<button type="button" class="alt" data-academy-sound="'+esc(selectedGroup.sounds[idx-1].id)+'">Previous sound</button>':"")+(idx<selectedGroup.sounds.length-1?'<button type="button" class="alt" data-academy-sound="'+esc(selectedGroup.sounds[idx+1].id)+'">Next sound</button>':"")+'</div></section>';
   }
  }else body+='<section class="academySection"><h2>Not sure where to start?</h2><p>Use an informal adult-led check to identify specific gaps. A score alone does not determine placement.</p><button type="button" data-academy-tab="checks">Explore placement checks</button></section>';
 }else{
  const shown=selectedGroup?[selectedGroup]:groups;
  body='<div class="academyWords"><button class="alt" type="button" data-academy-set="all" aria-pressed="'+!selectedGroup+'">All sets</button>'+groups.map(g=>'<button type="button" class="alt" data-academy-set="'+g.key+'" aria-pressed="'+(group===g.key)+'">'+esc(g.label)+'</button>').join("")+'</div>';
  for(const g of shown){
   body+='<section class="academySection"><h2>'+esc(g.label+" · "+g.title)+'</h2>';
   if(tab==="workbooks"){const r=RESOURCE_CATALOG.find(r=>r.id===g.workbookId);body+=link(g.workbookId,r.title,r.pages.length+" pupil pages · matching answer booklet · contents and revision checks")+'<p>For a shorter session, print the individual sound pack instead.</p>'}
   if(tab==="reading"){body+='<p>Read prerequisite notes before choosing. Some words need adult help; these are controlled-reading materials.</p>'+ (g.readerIds.map(id=>{const r=RESOURCE_CATALOG.find(x=>x.id===id);return link(id,r.title,r.pages[0].intro)}).join("")||'<p>No separate extension reader yet. Use the sound pack’s sentence practice.</p>')}
   if(tab==="games"){body+=(g.cardId?link(g.cardId,"Sound flashcards and games","Cut-out cards · retrieval · word building"):'<p>Extension spelling games are available inside individual sound journeys.</p>')+'<button type="button" class="alt" data-academy-tab="sounds">Open sound journeys for interactive word practice</button>'}
   if(tab==="teachers"){body+=g.teacherId?link(g.teacherId,"Adult intervention guide · "+g.label,"17-minute routine, error correction and next-step notes"):"<p>Use the core intervention guide and select appropriate spelling practice.</p>"}
   if(tab==="checks"){body+=g.placementId?link(g.placementId,"Adult-led "+g.label+" placement check","Record individual gaps. Not a standardised assessment."):'<p>Check the individual extension spellings after core sounds are secure.</p>'}
   body+='</section>';
  }
 }
 return head+'<div class="p7AcademyLayout">'+nav+'<div class="academyBody">'+body+'</div></div><p class="muted academyStorageNotice" role="status"></p>';
}
function wirePhonicsAcademy(root,jumpTo,standalone=false){
 const panel=root.querySelector("#phonicsAcademy");if(!panel)return;
 let storage;try{storage=window.localStorage}catch{}let progress=academyReadProgress(storage),group="",selected="",tab="sounds",built=[];
 const draw=()=>{built=[];panel.innerHTML=academyMarkup(group,selected,progress,tab);const results=root.querySelector("#academyResults");if(standalone&&results)results.hidden=true};
 const activate=(g="",t="sounds")=>{group=g;selected="";tab=t;panel.hidden=false;draw();panel.querySelector("#academyHeading")?.focus({preventScroll:true});panel.scrollIntoView({block:"start"})};
 root.querySelectorAll("[data-academy-back]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();const dest=root.querySelector("#ealAcademy:not([hidden])")||panel;const results=root.querySelector("#academyResults");if(results&&root.classList.contains("academyOnly"))results.hidden=true;dest.scrollIntoView({block:"start"});dest.querySelector("h1")?.focus({preventScroll:true})}));
 root.querySelectorAll("[data-open-academy]").forEach(b=>b.addEventListener("click",()=>activate(b.dataset.openAcademy||"")));
 panel.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.hasAttribute("data-academy-resource")){const results=root.querySelector("#academyResults");if(results)results.hidden=false;jumpTo(b.dataset.academyResource);return}
  if(b.hasAttribute("data-academy-letter")||b.hasAttribute("data-academy-tile")||b.hasAttribute("data-academy-reset")){
   const item=PHONICS_ACADEMY.flatMap(g=>g.sounds).find(x=>x.id===selected),status=panel.querySelector(".academyGameStatus");if(!item||!status)return;
   if(b.hasAttribute("data-academy-letter")){status.textContent=b.dataset.academyLetter===item.grapheme?"Correct. Say the sound and read the word if you know all its sounds.":"Try again. Listen to the adult and check the spelling.";return}
   const display=panel.querySelector(".academyBuilt");
   if(b.hasAttribute("data-academy-reset")){built=[];panel.querySelectorAll("[data-academy-tile]").forEach(t=>t.disabled=false);if(display)display.textContent="Your word: ";status.textContent="";return}
   const idx=Number(b.dataset.academyTile),part=item.segments[0]?.[idx],want=item.segments[0]?.[built.length];
   if(part!==want){status.textContent="Try the next sound in order.";return}
   built.push(part);b.disabled=true;if(display)display.textContent="Your word: "+built.join("");status.textContent=built.length===item.segments[0].length?"Well done! Blend and read the complete word.":"Good. Choose the next sound.";return
  }
  if(b.hasAttribute("data-academy-tab")){tab=b.dataset.academyTab;draw();panel.querySelector('[data-academy-tab="'+tab+'"]')?.focus();return}
  if(b.hasAttribute("data-academy-set")){group=b.dataset.academySet==="all"?"":b.dataset.academySet;selected="";draw();(panel.querySelector('[data-academy-set="'+(group||"all")+'"]')||panel.querySelector(".academySound"))?.focus();return}
  if(b.hasAttribute("data-academy-sound")){selected=b.dataset.academySound;draw();const detail=panel.querySelector(".academySoundDetail");if(detail){detail.setAttribute("tabindex","-1");detail.focus({preventScroll:true});detail.scrollIntoView({block:"start"})}return}
 });
 panel.addEventListener("change",e=>{const input=e.target.closest("[data-academy-practised]");if(!input)return;const id=input.dataset.academyPractised;if(input.checked)progress[id]=true;else delete progress[id];const saved=academySaveProgress(storage,progress);draw();panel.querySelector("[data-academy-practised]")?.focus();if(!saved)panel.querySelector(".academyStorageNotice").textContent="Progress could not be saved on this device; it will last only for this visit."});
 if(standalone){panel.hidden=false;draw()}
}

function academyGameHtml(sound){
 const esc=resourceEsc;
 if(sound.letterOnly){
  const choices=[...new Set([...sound.prerequisites.slice(-3),sound.grapheme])];
  return '<div class="academyGame"><h4>Sound detective</h4><p>Ask an adult to say the target sound. Choose its letter.</p><div class="academyWords">'+choices.map(x=>'<button type="button" class="alt" data-academy-letter="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div><p class="academyGameStatus" role="status" aria-live="polite"></p></div>';
 }
 const split=sound.grapheme.includes("-"),suffix=["tion","tious","cious"].includes(sound.grapheme);
 const segments=sound.segments[0],word=sound.words[0];
 const scrambled=[...segments].map((x,i)=>({x,i})).reverse();
 const builder=split||suffix?"":'<h4>Word builder</h4><p>Build <strong>'+esc(word)+'</strong> by choosing the spelling groups in order. Say each sound aloud.</p><div class="academyWords">'+scrambled.map(({x,i})=>'<button type="button" class="alt" data-academy-tile="'+i+'">'+esc(x)+'</button>').join("")+'</div><p class="academyBuilt" aria-live="polite">Your word: </p><button type="button" class="alt" data-academy-reset>Try again</button>';
 const target=sound.grapheme;
 const gap=split?word.replace(target[0],"_").replace(/e$/,"_"):word.replace(target,"___");
 return '<div class="academyGame"><h4>Missing sound mission</h4><p>Read the word with an adult: <strong>'+esc(word)+'</strong>. Which spelling completes <strong>'+esc(gap)+'</strong>?</p><div class="academyWords">'+[...new Set([target,target==="sh"?"ch":"sh",target==="ee"?"ea":"ee"])].map(x=>'<button type="button" class="alt" data-academy-letter="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div>'+builder+'<p class="academyGameStatus" role="status" aria-live="polite"></p></div>';
}

function ealAcademyMarkup(level="all"){
 const e=resourceEsc,labels={1:"Beginning English",2:"Developing English",3:"Curriculum English"};
 const topicIcon=col=>/Maths|Number/.test(col)?"calculator":/Science|Natural world/.test(col)?"science":/Space|Earth/.test(col)?"rocket":/Direction|Travel|Position/.test(col)?"map":/Action|Routine/.test(col)?"clock":/School/.test(col)?"pencil":/Body|Feeling/.test(col)?"parents":/Animal|Nature/.test(col)?"tree":/Food/.test(col)?"pizza":"book";
 const infer=r=>r.ealLevel||(/Space|Earth|Natural world/.test(r.collection)?3:/Travel|Weather|Feelings|Clothes/.test(r.collection)?2:1);
 const resources=RESOURCE_CATALOG.filter(r=>r.subject==="EAL"),groups=level==="all"?[1,2,3]:[Number(level)];
 let body='<header class="academyHeader"><p class="eyebrow">GREENACRE · LANGUAGE SUPPORT</p><h1 id="ealAcademyHeading" tabindex="-1">EAL Academy</h1><p>See · Say · Listen · Read · Write</p><p>Choose a topic according to language confidence, not school term. Start with the picture dictionary and follow the ten numbered resources at your own pace. These are flexible support levels, not formal proficiency grades.</p></header><nav class="academyTabs" aria-label="English learning levels">'+[["all","All levels"],...Object.entries(labels)].map(([k,v])=>'<button type="button" class="alt" data-eal-level="'+k+'" aria-pressed="'+(String(level)===String(k))+'">'+e(v)+'</button>').join("")+'</nav>';
 for(const n of groups){const rs=resources.filter(r=>infer(r)===n),collections=[...new Set(rs.map(r=>r.collection))];body+='<section class="academySection"><h2>Level '+n+' · '+e(labels[n])+'</h2><div class="academySetGrid">'+collections.map(col=>{const matches=rs.filter(r=>r.collection===col).sort((a,b)=>(a.ealSequence||99)-(b.ealSequence||99)),primary=matches.find(r=>r.ealSequence===1)||matches.find(r=>r.id.startsWith("quality-eal-")&&r.type==="Worksheet pack")||matches.find(r=>r.id.startsWith("depth-eal-workbook-"))||matches.find(r=>r.type==="Worksheet pack")||matches[0];const picture=primary.pages?.find(p=>/^(?:lang-pics|quality-eal|eal-premium)\|/.test(p.diagram||""))?.diagram||"";return '<div class="card academyEalCard p7EalTopic"><div class="p8EalArt" data-eal-art="'+e(picture)+'" aria-hidden="true"><div class="p7EalTopicIcon">'+hubIcon(topicIcon(col),"large")+'</div></div><div><h3>'+e(col)+'</h3><p>'+matches.length+' resource'+(matches.length===1?"":"s")+'</p></div><button type="button" data-eal-resource="'+e(primary.id)+'">'+ (primary.ealPremium?"01 · Start with the picture dictionary":"Open learning pack")+'</button>'+(matches.length>1?'<details><summary>'+ (primary.ealPremium?"Continue the learning journey · Steps 02–10":"More resources · "+(matches.length-1))+'</summary>'+matches.filter(r=>r.id!==primary.id).map(r=>'<button type="button" class="alt academyResource" data-eal-resource="'+e(r.id)+'"><strong>'+e(r.title)+'</strong><small>'+e(r.ealSkill||r.type)+'</small></button>').join("")+'</details>':"")+'</div>'}).join("")+'</div></section>'}
 return body;
}
function wireEalAcademy(root,jumpTo,standalone){
 const panel=root.querySelector("#ealAcademy");if(!panel)return;
 let level="1";
 const draw=()=>{panel.innerHTML=ealAcademyMarkup(level);p8DrawEalArt(panel);const results=root.querySelector("#academyResults");if(standalone&&results)results.hidden=true};
 panel.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.hasAttribute("data-eal-level")){level=b.dataset.ealLevel;draw();panel.querySelector('[data-eal-level="'+level+'"]')?.focus();return}if(b.hasAttribute("data-eal-resource")){root.querySelector("#academyResults").hidden=false;jumpTo(b.dataset.ealResource)}});
 if(standalone){panel.hidden=false;draw()}
}

function academyGroups(g){
 const sizes=g.key==="set-1"?[5,5,5,5,5,7]:g.key==="set-2"?[4,4,4]:g.key==="set-3"?[5,5,5,3]:[g.sounds.length];
 const names=g.key==="set-1"?["First sounds","Early blending","Building words","Developing confidence","More sounds","Further spellings"]:g.key==="set-2"?["First vowel spellings","More vowel spellings","Further vowel spellings"]:g.key==="set-3"?["Alternative spellings A","Alternative spellings B","Alternative spellings C","Further spellings"]:["Extension patterns"];
 let offset=0;return sizes.map((n,i)=>{let sounds=g.sounds.slice(offset,offset+n);offset+=n;return {name:names[i],sounds}});
}

function p8DrawEalArt(root){
 root.querySelectorAll("[data-eal-art]").forEach(el=>{
  const source=el.dataset.ealArt;if(!source)return;
  try{
   const parts=source.split("|");
   if(!["lang-pics","quality-eal","eal-premium"].includes(parts[0]))return;
   parts[1]="label";const words=parts.at(-1).split(",").slice(0,2);parts[parts.length-1]=words.join(",");
   const canvas=document.createElement("canvas"),w=285,h=parts[0]==="eal-premium"?160:140;
   canvas.width=w*2;canvas.height=h*2;
   const ctx=canvas.getContext("2d");if(!ctx)return;
   ctx.scale(2,2);ctx.fillStyle="#ffffff";ctx.fillRect(0,0,w,h);
   resourceDrawModel(ctx,parts.join("|"),4,8,w-8);
   const img=document.createElement("img");img.src=canvas.toDataURL("image/png");img.width=w;img.height=h;img.alt="";img.decoding="async";el.replaceChildren(img);canvas.width=canvas.height=0;
  }catch(err){console.warn("Topic illustration unavailable",err)}
 });
}
