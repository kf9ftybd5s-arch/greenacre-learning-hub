"use strict";
// Route descriptions are derived from the current curriculum, not untrusted stored labels.
function resumeInfo(r){
 if(typeof r!=="string")return null;
 let [kind,id,level,extra]=r.split("/");
 if(extra!==undefined&&kind!=="tools")return null;
 const info=(title,section,note,href="#"+r,label="Continue learning")=>({route:r,title,section,note,href,label});
 if(kind==="game"&&level===undefined&&/^(0|[1-9]\d*)$/.test(id||"")&&+id<RESUME_GAMES.length)return info(RESUME_GAMES[+id],"Learning Games","Resume an unfinished round if available on this browser, or start a new round.","arcade/?game="+id,"Open game");
 if(kind==="lesson"&&level===undefined){let u=DATA.find(x=>x.id===id);if(!u)return null;let done=!!store.done[id],written=!!(store.draft[id]||store.extension[id]);return info(u.title,u.s,store.inProgress?.[id]?"Continue your saved green questions and written responses.":done?"Previously completed. Revisit the lesson to practise again.":written?"Your saved written work is available.":"Return to the lesson and continue learning.","#"+r,done?"Revisit lesson":"Continue learning")}
 if(kind==="read"&&level===undefined){let p=READING.find(x=>x.id===id);return p?info(p.title,"Reading Library","Saved written responses and submitted results are retained. Start the questions again."):null}
 if(kind==="eal"&&["beginner","intermediate"].includes(level)){let p=EAL_UNITS.find(x=>x.id===id);return p?info(p.title+" · "+(level==="beginner"?"Beginner":"Intermediate"),"English language support","Saved writing and submitted results are retained. Start the questions again."):null}
 if(kind==="lab"&&level===undefined){let p=LABS.find(x=>x.id===id);return p?info(p.title,"Science Laboratory","Return to your investigation; previously saved work is retained."):null}
 if(kind==="challenge"&&level===undefined){let p=MASTERY.find(x=>x.id===id);return p?info(p.title,"Mastery Challenges","Previously saved reasoning is available."):null}
 if(kind==="workshop"&&level===undefined){let p=WORKSHOPS.find(x=>x.id===id);return p?info(p.title,"Writing Workshop","Previously saved planning and writing are available."):null}
 if(kind==="assess"&&level===undefined){let p=ASSESSMENTS.find(x=>x.unit===id);if(!p)return null;let saved=typeof ext!=="undefined"&&ext.assessment[id]?.draft;return info(p.title+" assessment","Assessment Centre",saved?"Your saved assessment draft is available. Press Continue saved attempt.":"Open the assessment. Only explicitly saved attempts or drafts are retained.")}
 if(r==="mission")return info("My daily learning mission","Practise & Revise","Return to today’s mission. Saved mission answers are retained.");
 if(r==="times")return info("Times tables","Practise & Revise","Choose a new round. Previous completed results are retained.");
 if(r==="spelling")return info("Spelling Studio","Practise & Revise","Choose a spelling list. Previously saved results are retained.");
 if(kind!=="tools")return null;
 const unit=GROUPS.find(x=>x.id===level);
 if(extra!==undefined&&id!=="sentences")return null;
 if(id==="mistakes"&&level&&extra===undefined){let u=DATA.find(x=>x.id===level);return u?info(u.title+" · Mistake practice","Practise & Revise","Return to the saved questions for this skill."):null}
 if(id==="maths"&&level&&extra===undefined){let t=LT_MATHS.find(x=>x[0]===level);return t?info(t[1],"Maths Toolkit","Return to the tool. Saved explanations are retained; controls may reset."):null}
 if(id==="sentences"&&unit?.s==="English"&&extra){let p=[...LEARNING_TOOLS_DATA.sentences,...LEARNING_TOOLS_DATA.edits].find(x=>x.unit===level&&x.id===extra);return p?info(p.title||"Sentence construction","Sentence Builder","Return to the activity. Saved work is retained; the puzzle may restart."):null}
 if(id==="vocabulary"&&unit&&extra===undefined)return info(unit.title+" · Vocabulary","Vocabulary Explorer","Return to your word bank and flashcards.");
 if(id==="science"&&level&&extra===undefined){let p=LEARNING_TOOLS_DATA.labs.find(x=>x.id===level);return p?info(p.title,"Science Discovery Lab","Return to the model; saved predictions and explanations are retained."):null}
 if(id==="projects"&&unit&&extra===undefined){let p=LEARNING_TOOLS_DATA.projects.find(x=>x.unit===level);return p?info(p.title,"Learning Projects","Previously saved project work is available."):null}
 if(level===undefined&&extra===undefined){
 const simple={daily:["Daily learning challenge","Practise & Revise","Open today’s challenge. An unfinished round starts again; completed results are retained."],dictation:["Dictation Studio","English","Choose a list and begin a new dictation round."],mistakes:["Mistake Practice","Practise & Revise","Return to your saved mistakes and try another question."],journal:["Reading Journal","English","Return to your saved reading entries."]};
 if(Object.hasOwn(simple,id))return info(...simple[id]);
 }
 return null;
}
function resumeRemember(r){const a=resumeInfo(r);if(a&& !r.startsWith("game/"))return resumeWrite(r);return false}
function resumeCard(){
 let saved=resumeRead(),a=saved&&resumeInfo(saved.route);
 if(!a)return "";
 return '<section class="homeContinue" aria-labelledby="homeContinueTitle">'+hubIcon("presentation","large")+'<div><p class="eyebrow">Continue learning</p><h2 id="homeContinueTitle">'+esc(a.title)+'</h2><p class="homeContinueSection">'+esc(a.section)+'</p><p class="homeContinueNote">'+esc(a.note)+'</p></div><a class="btn" href="'+esc(a.href)+'">'+esc(a.label)+' <span aria-hidden="true">→</span></a></section>';
}
function resumeRefresh(){let slot=document.getElementById("homeContinueSlot");if(slot)slot.innerHTML=resumeCard()}
