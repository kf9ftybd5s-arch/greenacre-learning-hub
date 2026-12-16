"use strict";
const fs=require("node:fs"),assert=require("node:assert/strict");
const read=p=>fs.readFileSync(p,"utf8");
const deps=["maths-skills.js","maths-visuals.js","teach-data.js","maths-motion.js","teach-maths-extra.js","teach-maths-extra-visuals.js","teach-english-writing.js","term1a-content.js","teach-earlier-data.js","teach-english-storage.js","teach-english-player.js","science-curriculum.js","later-term-maths.js","later-term-english.js","spag-curriculum.js","later-term-integration.js","teach-earlier-player.js","teach-science-player.js","teach-later-player.js"];
const player=read("teach-player.js");
const source=deps.map(read).join("\n")+"\n"+player.slice(0,player.lastIndexOf("const chosen="));
const mem={};const localStorage={getItem:k=>mem[k]||null,setItem:(k,v)=>mem[k]=v,removeItem:k=>delete mem[k]};
const api=new Function("hubIcon","localStorage","reportDate",source+"\nreturn {TEACH_DECKS,EARLY_DECKS,T1A_UNITS,deckSlides,slideMarkup,englishWritingEntries,englishWritingMarkup,saveEnglishWriting} ")(()=>"<svg/>",localStorage,String);
assert.equal(api.EARLY_DECKS.length,63);assert.equal(new Set(api.TEACH_DECKS.map(d=>d.id)).size,api.TEACH_DECKS.length);
const hub=read("index.html"),teach=read("teach.html"),shelf=hub.slice(hub.indexOf("const EARLIER_TERM_LESSONS="),hub.indexOf("function termLessonHref"));
const mapping=new Function(shelf+"return EARLIER_TERM_LESSONS")();
const required=[...new Set([...api.T1A_UNITS.flatMap(g=>g.lessons),...Object.values(mapping).flatMap(x=>Object.values(x).flat()).filter(id=>id!=="u2")])];
assert.equal(required.length,63);assert(required.every(id=>api.EARLY_DECKS.some(d=>d.id===id)));
assert(hub.includes('target="_blank" rel="noopener" href="teach.html?lesson='));
let slides=0,checks=0,writes=0;
for(const d of api.TEACH_DECKS){
 const deck=api.deckSlides(d);assert(deck.length>0,d.id);assert.equal(deck.at(-1).type,"finish",d.id);
 for(let i=0;i<deck.length;i++){const s=deck[i],h=api.slideMarkup(d,s,{},{},i);assert(h&&!/\b(?:undefined|NaN|Infinity)\b/.test(h),d.id+" slide "+i);if(s.type==="quiz"){assert(s.q.a[s.q.correct]&&s.q.why,d.id);checks++}if(s.type==="engWrite")writes++;slides++}
 if(d.later){assert.equal(deck[0].type,"intro");assert(deck.some(s=>s.type==="laterModel")&&deck.some(s=>s.type==="transfer"),d.id);assert(deck.filter(s=>s.type==="quiz").length>=3,d.id);}else if(d.science){assert.equal(deck[0].type,"intro");assert(deck.some(s=>s.type==="quiz"),d.id);}else if(d.early){assert.equal(deck[0].type,"intro");if(d.subject==="English"){assert.equal(deck.length,25);assert.equal(deck.filter(s=>s.type==="engWrite").length,10);assert(deck.some(s=>s.type==="engEdit"))}else assert(deck.some(s=>s.type==="earlyVisual")&&deck.some(s=>s.type==="transfer"));}
}
const eng=api.EARLY_DECKS.find(d=>d.subject==="English");assert(api.saveEnglishWriting(eng.id,"w7","An independent test response."));assert(api.englishWritingEntries().some(r=>r.deckId===eng.id&&r.text==="An independent test response."));assert(api.englishWritingMarkup(true).includes("An independent test response."));
console.log({decks:api.TEACH_DECKS.length,earlier:63,slides,checks,writes});
