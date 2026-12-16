"use strict";
// Separate local records per task; never send pupil writing to a server.
const ENGLISH_WRITE_PREFIX="elephantTeachWritingV1:";
function englishWriteKey(deckId,taskId){return ENGLISH_WRITE_PREFIX+deckId+":"+taskId}
function readEnglishWriting(deckId,taskId){
 try{let r=JSON.parse(localStorage.getItem(englishWriteKey(deckId,taskId))||"null");return r&&typeof r.text==="string"?{text:r.text.slice(0,6000),at:typeof r.at==="string"?r.at:""}:{text:"",at:""}}catch(e){return {text:"",at:""}}
}
function saveEnglishWriting(deckId,taskId,value){
 try{let text=String(value).slice(0,6000);if(text.trim())localStorage.setItem(englishWriteKey(deckId,taskId),JSON.stringify({text,at:new Date().toISOString()}));else localStorage.removeItem(englishWriteKey(deckId,taskId));return true}catch(e){return false}
}
function englishWritingTasks(e){return [...e.tasks.slice(0,4),e.retrieval,e.inference,...e.tasks.slice(4)]}
function englishWritingEntries(){
 return ENGLISH_WRITING_DECKS.flatMap(e=>{let d=TEACH_DECKS.find(x=>x.id===e.id);return englishWritingTasks(e).map(t=>({deckId:e.id,unit:d?.unit||"",lesson:d?.title||e.title,task:t,...readEnglishWriting(e.id,t.id)})).filter(r=>r.text.trim())});
}
function englishWritingMarkup(include){
 const rows=englishWritingEntries(),numDecks=new Set(rows.map(x=>x.deckId)).size;
 return '<h2>English teaching presentations · written work</h2><p>'+rows.length+' of '+ENGLISH_WRITING_DECKS.reduce((n,e)=>n+englishWritingTasks(e).length,0)+' writing tasks have a saved response across '+numDecks+' of '+ENGLISH_WRITING_DECKS.length+' presentations.</p><p class="muted">Latest browser-local responses, including unfinished drafts. Writing is self-reviewed, not automatically graded. These counts are separate from completed lesson quizzes.</p>'+(include?(rows.map(r=>'<section class="writtenReport"><h3>'+esc(r.unit+' · '+r.lesson+' · '+r.task.title)+'</h3><p><strong>Task:</strong> '+esc(r.task.prompt)+'</p><p><strong>Last saved:</strong> '+esc(reportDate(r.at))+'</p><div class="answerText">'+esc(r.text)+'</div></section>').join("")||'<p>No presentation writing saved yet.</p>'):'<p>Presentation written answers excluded at your request.</p>');
}
function englishWritingPlain(include){
 const rows=englishWritingEntries(),lines=["","ENGLISH TEACHING PRESENTATIONS · WRITTEN WORK",rows.length+" / "+ENGLISH_WRITING_DECKS.reduce((n,e)=>n+englishWritingTasks(e).length,0)+" tasks with saved responses across "+new Set(rows.map(r=>r.deckId)).size+" / "+ENGLISH_WRITING_DECKS.length+" presentations.","Latest browser-local drafts; not automatically graded."];
 if(include)for(let r of rows)lines.push("",r.unit+" | "+r.lesson+" | "+r.task.title,"Task: "+r.task.prompt,"Last saved: "+reportDate(r.at),r.text);
 else lines.push("Presentation written answers excluded.");
 return lines;
}
