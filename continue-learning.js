"use strict";
// Only a validated activity identifier is stored, never a pupil name or an answer.
const RESUME_KEY="elephantContinueV1";
const RESUME_GAMES=["Times Table Turbo","Number Kingdom","Calculation Quest","Factor Factory","Fraction Chef","Geometry Architect","Time Traveller","Probability Park","Spelling Survivor","Grammar Galaxy","Punctuation Police","Reading Detective","Vocabulary Volcano","Sentence Builder","Writing Wizard"];
function resumeRead(){
 try{let r=JSON.parse(localStorage.getItem(RESUME_KEY)||"null");return r&&typeof r.route==="string"&&r.route.length<=120&&Number.isFinite(r.at)?r:null}catch(e){return null}
}
function resumeWrite(route){
 if(typeof route!=="string"||route.length>120||!/^[a-zA-Z0-9/_-]+$/.test(route))return false;
 try{localStorage.setItem(RESUME_KEY,JSON.stringify({route,at:Date.now()}));return true}catch(e){return false}
}
function resumeClearCore(){
 try{let r=resumeRead();if(r&&r.route.startsWith("lesson/"))localStorage.removeItem(RESUME_KEY)}catch(e){}
}
function resumeArcade(id){if(Number.isInteger(id)&&id>=0&&id<RESUME_GAMES.length)return resumeWrite("game/"+id);return false}
