"use strict";
// Shared, validated round snapshots. No rendered HTML or executable content is saved.
const ARC_MODES=["plain","order","pizza","grid","clock","experiment","open"];
const ARC_VNUM={groups:2,place:1,line:2,bars:3,percent:1,rect:2,angle:1,polygon:1,net:0,clock:2,scale:2,bag:2,spinner:2,table:2,pictogram:1,timetable:3,reflect:2};
function arcInt(x,min,max){return Number.isInteger(x)&&x>=min&&x<=max}
function arcText(x,max=12000){return typeof x==="string"&&x.length<=max}
function arcStrings(x,max=30){return Array.isArray(x)&&x.length<=max&&x.every(v=>arcText(v))}
function arcTimeAdventure(q,kind){return !!q&&q.gid===6&&q.kind===kind&&(kind===5?arcInt(q.max,4,6)&&arcInt(q.x,0,q.max)&&arcInt(q.y,0,q.max):arcInt(q.h,1,12)&&arcInt(q.m,0,59)&&arcInt(q.n,0,719))}
function arcClockControl(q){return q?.mode==="clock"||arcTimeAdventure(q,0)}
function arcGridControl(q){return q?.mode==="grid"||arcTimeAdventure(q,5)}
function arcReadingControl(q){return !!q&&q.gid===11&&Array.isArray(q.lines)&&q.lines.length===4&&q.lines.every(x=>arcText(x,1500))&&arcInt(q.evidence,0,3)&&Array.isArray(q.options)}
function arcReviewPrompt(q){if(arcTimeAdventure(q,1))return "Read the analogue clock. Enter the time as h:mm.";if(q.gid===8&&Array.isArray(q.tiles)&&q.tiles.length&&q.tiles.every(x=>typeof x==="string"&&x.length===1)&&!q.prompt.includes(q.tiles.join(", ")))return "Use these letters to spell the word: "+q.tiles.join(", ")+". Meaning: "+(q.definition||q.prompt);return q.prompt}
function arcReviewVisual(q){return arcTimeAdventure(q,1)?["clock",q.h,q.m]:q.visual}
function arcReviewComplete(q,evidence){return !arcReadingControl(q)||arcInt(evidence,0,3)}
const ARC_READING_ALTERNATIVES=[["A garden visitor","Why can visiting several flowers help plants?",[1,2]],["The library note","Why could Sam not borrow his favourite book?",[1,2]],["A night-time rescue","Why would the vet wait before releasing the owl?",[1,3]],["The broken bridge","Why did the guide choose a longer path?",[0,1]],["The science notebook","What difference might have contributed to the pale plants?",[1,2]],["An unusual warning","Why might a harmless species benefit from resembling a dangerous one?",[1,2]],["An unusual warning","What does 'mimicry' describe here?",[2,3]]];
function arcReadingAccept(q,evidence){if(!arcInt(evidence,0,3))return false;if(evidence===q.evidence)return true;return ARC_READING_ALTERNATIVES.some(([title,prompt,indices])=>q.title===title&&q.prompt===prompt&&indices.includes(evidence))}
function arcReviewMark(q,value,evidence){return correctAnswer(q,value)&&(!arcReadingControl(q)||arcReadingAccept(q,evidence))}
function arcVisual(v){
 if(!Array.isArray(v))return false;
 if(v[0]==="chart")return v.length===2&&Array.isArray(v[1])&&v[1].length===4&&v[1].every(n=>arcInt(n,0,10));
 if(!Object.hasOwn(ARC_VNUM,v[0])||v.length!==ARC_VNUM[v[0]]+1||!v.slice(1).every(n=>arcInt(n,-10000000,10000000)))return false;
 const [t,a,b,c]=v;
 if(t==="place")return a>=0;
 if(t==="line")return Math.abs(a-b)<=100;
 if(t==="angle")return arcInt(a,0,360);
 if(t==="percent")return arcInt(a,0,100);
 if(t==="clock")return arcInt(a,1,12)&&arcInt(b,0,59);
 if(t==="timetable")return arcInt(a,0,23)&&arcInt(b,0,59)&&arcInt(c,0,180);
 if(t==="reflect")return arcInt(a,0,10)&&arcInt(b,0,10);
 if(t==="bars")return arcInt(c,1,30)&&arcInt(a,0,c)&&arcInt(b,0,c);
 if(t==="groups"||t==="rect")return arcInt(a,1,12)&&arcInt(b,1,12);
 if(t==="spinner"||t==="bag"||t==="table")return arcInt(a,0,30)&&arcInt(b,0,30)&&a+b>0;
 if(t==="scale")return arcInt(a,0,10)&&arcInt(b,1,1000);
 if(t==="polygon")return arcInt(a,3,20);
 if(t==="pizza")return arcInt(a,2,20);
 if(t==="pictogram")return arcInt(a,0,30);
 return true;
}
function arcQuestion(q){
 if(!q||!arcInt(q.gid,0,14)||!arcInt(q.level,0,2)||!arcText(q.prompt)||!arcText(q.answer)||!arcText(q.topic,300)||!arcText(q.hint)||!ARC_MODES.includes(q.mode||"plain"))return false;
 if(q.visual&&!(q.visual[0]==="pizza"?Array.isArray(q.visual)&&q.visual.length===2&&arcInt(q.visual[1],2,20):arcVisual(q.visual)))return false;
 if(q.options&&(!arcStrings(q.options)||!q.options.includes(q.answer)||new Set(q.options).size!==q.options.length))return false;
 if(q.mode==="order"&&(!arcStrings(q.items)||!arcStrings(q.answerParts)||q.items.length!==q.answerParts.length||!["",","," "].includes(q.join??",")||q.answerParts.join(q.join??",")!==q.answer||JSON.stringify(q.items.slice().sort())!==JSON.stringify(q.answerParts.slice().sort())))return false;
 if(q.mode==="experiment"&&!["coin","die"].includes(q.experiment))return false;
 if(q.mode==="pizza"&&q.visual?.[0]!=="pizza")return false;
 if(q.mode==="grid"&&!/^(?:10|[0-9]),(?:10|[0-9])$/.test(q.answer))return false;
 for(const k of ["passage","title","genre","explain","starter"])if(q[k]!==undefined&&!arcText(q[k]))return false;
 if(q.gid===11&&q.lines!==undefined&&!arcReadingControl(q))return false;
 for(const k of ["wordbank","criteria"])if(q[k]!==undefined&&!arcStrings(q[k]))return false;
 return true;
}
function arcRoundValid(r){
 if(!r||r.version!==1||!r.session)return false;
 const s=r.session,u=r.ui;if(!u||!arcInt(s.id,-2,14)||!arcInt(s.level,0,2)||!Array.isArray(s.items)||!arcInt(s.items.length,1,11)||!s.items.every(arcQuestion)||!arcInt(s.pos,0,s.items.length-1)||!arcInt(s.completed,0,s.items.length)||!arcInt(s.correct,0,s.completed)||!arcInt(s.open,0,s.completed)||s.ended!==false||!arcText(s.title,200)||!Number.isFinite(s.started))return false;
 if(s.id>=0&&s.items.some(q=>q.gid!==s.id))return false;
 if(s.kind!==undefined&&(!["normal","boss","timed","adaptive"].includes(s.kind)||["boss","timed"].includes(s.kind)&&(s.id<0||s.items.length!==5)||s.kind==="adaptive"&&(s.id<0||s.items.length!==10)))return false;
 if(s.learningResults!==undefined&&(!Array.isArray(s.learningResults)||s.learningResults.length>11||s.learningResults.some(x=>!x||!arcInt(x.level,0,2)||typeof x.correct!=="boolean")))return false;
 if(u.hintStage!==undefined&&!arcInt(u.hintStage,0,2))return false;
 if(s.activeMs!==undefined&&(!Number.isFinite(s.activeMs)||s.activeMs<0||s.activeMs>86400000))return false;
 if(s.day!==undefined&&!/^\d{4}-\d{2}-\d{2}$/.test(s.day))return false;
 if(typeof u.finished!=="boolean"||s.completed!==s.pos+Number(u.finished)||!arcInt(u.attempt,0,100000)||!arcText(u.draft)||!arcText(u.typed)||!arcInt(u.clockH,1,12)||!arcInt(u.clockM,0,arcTimeAdventure(s.items[s.pos],0)?59:55)||(!arcTimeAdventure(s.items[s.pos],0)&&u.clockM%5!==0))return false;
 const q=s.items[s.pos];
 if(u.readingEvidence!==undefined&&u.readingEvidence!==null&&(!arcReadingControl(q)||!arcInt(u.readingEvidence,0,3)))return false;
 if(!Array.isArray(q._options)||!arcStrings(q._options)||JSON.stringify(q._options.slice().sort())!==JSON.stringify((q.options||[]).slice().sort()))return false;
 if(!Array.isArray(q._items)||q._items.length!==(q.items||[]).length||q._items.some(x=>!x||!arcInt(x.i,0,q.items.length-1)||x.v!==q.items[x.i])||new Set(q._items.map(x=>x.i)).size!==q._items.length)return false;
 if(u.choice!==null&&!arcInt(u.choice,0,q._options.length-1))return false;
 if(!Array.isArray(u.ordered)||new Set(u.ordered).size!==u.ordered.length||!u.ordered.every(i=>arcInt(i,0,q._items.length-1)))return false;
 if(!Array.isArray(u.pizza)||new Set(u.pizza).size!==u.pizza.length||!u.pizza.every(i=>q.mode==="pizza"&&arcInt(i,0,q.visual[1]-1)))return false;
 if(u.gridChoice!==""&&!/^(?:10|[0-9]),(?:10|[0-9])$/.test(u.gridChoice))return false;
 if(!u.experimentCounts||Object.entries(u.experimentCounts).some(([k,v])=>!["Heads","Tails","1","2","3","4","5","6"].includes(k)||!arcInt(v,0,1000000)))return false;
 return typeof u.modelShown==="boolean"&&typeof u.helpShown==="boolean";
}
function arcSnapshot(s,u){if(!s||s.ended)return null;let r={version:1,session:JSON.parse(JSON.stringify(s)),ui:JSON.parse(JSON.stringify(u))};return arcRoundValid(r)?r:null}
function arcSafeProgress(p,defaults){
 if(!p||typeof p!=="object"||Array.isArray(p))return defaults;
 const o={...defaults},int=x=>arcInt(x,0,1e9)?x:0;
 for(const k of ["xp","coins","attempts","correct","played"])o[k]=int(p[k]);
 o.correct=Math.min(o.correct,o.attempts);o.name=typeof p.name==="string"?p.name.slice(0,24):"";
 if(arcInt(p.level,0,2))o.level=p.level;
 for(const k of ["sound","music","reduce","started"])o[k]=p[k]===true;
 for(const k of ["avatar","equipped"])if(arcText(p[k],30))o[k]=p[k];
 for(const k of ["badges","owned"])if(Array.isArray(p[k]))o[k]=[...new Set(p[k].filter(v=>arcText(v,100)))].slice(0,100);
 if(p.stats&&typeof p.stats==="object")for(const [k,v] of Object.entries(p.stats)){if(/^(?:[0-9]|1[0-4])\|.{1,300}$/.test(k)&&v&&arcInt(v.a,0,1e9)&&arcInt(v.c,0,v.a))o.stats[k]={a:v.a,c:v.c}}
 if(p.records&&typeof p.records==="object")for(const [k,v] of Object.entries(p.records)){if(/^(?:[0-9]|1[0-4])\|[012]$/.test(k)&&arcInt(v,0,10))o.records[k]=v}
 if(p.daily&&typeof p.daily==="object")for(const [k,v] of Object.entries(p.daily)){if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&v===true)o.daily[k]=true}
 if(Array.isArray(p.mistakes))o.mistakes=p.mistakes.filter(arcQuestion).slice(-200);
 if(Array.isArray(p.writing))o.writing=p.writing.filter(w=>w&&arcText(w.title)&&arcText(w.prompt)&&arcText(w.text,100000)&&arcText(w.at,100)).map(w=>({title:w.title,prompt:w.prompt,text:w.text,at:w.at}));
 if(p.worldRecords&&typeof p.worldRecords==="object")for(const [k,v] of Object.entries(p.worldRecords)){if(/^(?:[0-9]|1[0-4])\|[012]\|(boss|timed)$/.test(k)&&v&&v.total===5&&arcInt(v.score,0,5)){if(k.endsWith("|boss"))o.worldRecords[k]={score:v.score,total:5};else if(v.score===5&&arcInt(v.ms,1,86400000))o.worldRecords[k]={score:5,total:5,ms:v.ms}}}
 if(p.evidence&&typeof p.evidence==="object")for(let [id,rows] of Object.entries(p.evidence)){if(/^(?:[0-9]|1[0-4])$/.test(id)&&Array.isArray(rows))o.evidence[id]=rows.filter(x=>x&&arcInt(x.level,0,2)&&typeof x.correct==="boolean"&&arcText(x.topic,300)).slice(-18)}
 if(p.review&&typeof p.review==="object")for(let q of o.mistakes){let k=q.gid+"|"+q.prompt+"|"+q.answer+"|"+(q.title||"")+"|"+JSON.stringify(q.visual||"")+"|"+JSON.stringify(q.items||""),v=p.review[k];if(v&&arcInt(v.stage,0,3)&&/^\d{4}-\d{2}-\d{2}$/.test(v.due)&&arcInt(v.misses,1,999))o.review[k]={stage:v.stage,due:v.due,misses:v.misses}}
 o.motivation=arcMotivationValidate(p.motivation);
 // Credit old completed rounds with positive scores; do not invent question-level evidence.
 if(!p.motivation){for(const [k,v] of Object.entries(o.records)){if(v>0)arcJourney(o.motivation,+k.split("|")[0]).rounds=1}for(const [k,v] of Object.entries(o.worldRecords)){if(v.score>0)arcJourney(o.motivation,+k.split("|")[0]).rounds=1}}
 o.chef=chefValidate(p.chef);
 o.turbo=turboValidate(p.turbo);
 o.kingdom=kingdomValidate(p.kingdom);
 o.quest=questValidate(p.quest);
 o.factory=factoryValidate(p.factory);
 o.geometry=geoValidate(p.geometry);
 o.timeTravel=timeValidate(p.timeTravel);
 o.park=parkValidate(p.park);
 o.spelling=spellValidate(p.spelling);
 o.grammar=gramValidate(p.grammar);
 o.punctuation=puncValidate(p.punctuation);
 o.reading=rdValidate(p.reading);
 o.vocabulary=volValidate(p.vocabulary);
 o.sentences=sentValidate(p.sentences);
 o.wizard=wizValidate(p.wizard);
 o.homeLast=p.homeLast&&arcInt(p.homeLast.id,-1,14)&&arcInt(p.homeLast.level,0,2)?{id:p.homeLast.id,level:p.homeLast.level}:null;
 o.round=arcRoundValid(p.round)?p.round:null;
 return o;
}
