"use strict";
// Virtual rewards only. No purchases with real money, streak penalties or school points.
const ARC_CAP_XP=150,ARC_CAP_COINS=45,ARC_SKILL_REWARDS=4;
const ARC_THEMES=[["classic","Original night sky","#192b47",0],["forest","Forest camp","#203e37",3],["sunset","Sunset valley","#49354e",5],["aurora","Aurora skies","#263c59",8]];
const ARC_MOTIVE_BADGES=[["🌱","Persistent learner","Correct an answer after a genuine retry."],["🧠","Memory builder","Successfully finish a spaced-revision cycle."],["📈","Personal improvement","Improve an independent standard-round result."],["🧭","Explorer of worlds","Complete adventures in five different games."],["🗺️","World traveller","Complete adventures in all fifteen games."],["📚","Balanced learner","Complete this week's mixed-subject learning goals."],["✍️","Writing explorer","Save three distinct written tasks."],["🏅","Skill explorer","Earn a skill achievement in at least one game."],["🍕","Pizza chef","Serve all eight orders in a Fraction Chef kitchen."],["🧑‍🍳","Restaurant explorer","Complete all three Fraction Chef kitchens with independent practice."]];
function arcMotivationFresh(){return {days:{},journey:{},best:{},theme:"classic",weekAwards:{},reviewed:0}}
function arcHash(s){let a=2166136261,b=0x9e3779b9;for(let i=0;i<s.length;i++){let n=s.charCodeAt(i);a=Math.imul(a^n,16777619);b=Math.imul(b^n,2246822519)}return (a>>>0).toString(16).padStart(8,"0")+(b>>>0).toString(16).padStart(8,"0")}
function arcValidDate(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+"T00:00:00Z"))}
function arcMotivationValidate(raw){
 let out=arcMotivationFresh();if(!raw||typeof raw!=="object")return out;
 const ids=x=>Array.isArray(x)?[...new Set(x.filter(v=>arcInt(v,0,14)))].slice(0,15):[];
 const hashes=(x,max)=>Array.isArray(x)?[...new Set(x.filter(v=>typeof v==="string"&&/^[a-f0-9]{16}$/.test(v)))].slice(0,max):[];
 if(raw.days&&typeof raw.days==="object")for(const [day,v] of Object.entries(raw.days).filter(([k,v])=>arcValidDate(k)&&v&&typeof v==="object").sort(([a],[b])=>b.localeCompare(a)).slice(0,35)){
 let t={xp:arcInt(v.xp,0,ARC_CAP_XP)?v.xp:0,coins:arcInt(v.coins,0,ARC_CAP_COINS)?v.coins:0,paid:hashes(v.paid,120),success:hashes(v.success,150),games:ids(v.games),skills:{}};
 if(v.skills&&typeof v.skills==="object")for(let [k,n] of Object.entries(v.skills))if(/^[a-f0-9]{16}$/.test(k)&&arcInt(n,0,ARC_SKILL_REWARDS)&&Object.keys(t.skills).length<120)t.skills[k]=n;
 out.days[day]=t;
 }
 if(raw.journey&&typeof raw.journey==="object")for(let [id,v] of Object.entries(raw.journey))if(/^(?:[0-9]|1[0-4])$/.test(id)&&v&&typeof v==="object")out.journey[id]={rounds:arcInt(v.rounds,0,1e6)?v.rounds:0,correct:hashes(v.correct,20),writing:hashes(v.writing,20),topics:hashes(v.topics,30)};
 if(raw.best&&typeof raw.best==="object")for(let [k,v] of Object.entries(raw.best))if(/^(?:[0-9]|1[0-4])\|[012]$/.test(k)&&arcInt(v,0,10))out.best[k]=v;
 if(raw.weekAwards&&typeof raw.weekAwards==="object")for(let [k,v] of Object.entries(raw.weekAwards).filter(([k,v])=>arcValidDate(k)&&v===true).sort(([a],[b])=>b.localeCompare(a)).slice(0,12))out.weekAwards[k]=true;
 out.reviewed=arcInt(raw.reviewed,0,1e6)?raw.reviewed:0;
 if(ARC_THEMES.some(t=>t[0]===raw.theme&&arcExplored(out)>=t[3]))out.theme=raw.theme;
 return out;
}
function arcExplored(m){return Object.values(m.journey).filter(x=>x.rounds>0).length}
function arcDay(m,day){
 if(!m.days[day])m.days[day]={xp:0,coins:0,paid:[],success:[],games:[],skills:{}};
 for(const d of Object.keys(m.days).sort().reverse().slice(35))delete m.days[d];
 return m.days[day];
}
function arcJourney(m,id){return m.journey[id]||(m.journey[id]={rounds:0,correct:[],writing:[],topics:[]})}
function arcAppendUnique(a,v,max){if(!a.includes(v)&&a.length<max)a.push(v)}
function arcWeek(day){let d=new Date(day+"T00:00:00Z");d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);let start=d.toISOString().slice(0,10);d.setUTCDate(d.getUTCDate()+6);return {start,end:d.toISOString().slice(0,10)}}
function arcWeekly(m,day){let week=arcWeek(day),success=new Set(),games=new Set();for(let [date,v] of Object.entries(m.days))if(date>=week.start&&date<=week.end&&date<=day){v.success.forEach(x=>success.add(x));v.games.forEach(x=>games.add(x))}let maths=[...games].some(i=>i<8),english=[...games].some(i=>i>=8);return {...week,questions:success.size,games:games.size,maths,english,complete:success.size>=12&&games.size>=3&&maths&&english}}
function arcSkillEarned(m,id){let j=m.journey[id];return !!j&&(id===14?j.writing.length>=3:j.correct.length>=8&&j.topics.length>=2)}
function arcGrant(state,s,q,reason,xp,coins,day,independent){
 let m=state.motivation,log=arcDay(m,day),hash="",skill="",qualifying=false;
 if(["correct","retry","writing","selfreview"].includes(reason)&&q&&arcInt(q.gid,0,14)){
  hash=arcHash("q|"+qkey(q));skill=arcHash(q.gid+"|"+q.topic);
  let j=arcJourney(m,q.gid);
  if(reason==="correct"&&independent&&!q.modelOrder&&q.mode!=="open"){arcAppendUnique(j.correct,hash,20);arcAppendUnique(j.topics,skill,30);qualifying=true}
  if(reason==="writing"){arcAppendUnique(j.writing,hash,20);qualifying=true}
  if(qualifying){arcAppendUnique(log.success,hash,150);arcAppendUnique(log.games,q.gid,15)}
 }else if(reason==="round"&&s){if(!s.learningResults?.some(x=>x.correct)&&!s.open)return {xp:0,coins:0};hash=arcHash("round|"+s.id)}
 else if(reason==="daily"){if(!s||!s.learningResults?.some(x=>x.correct))return {xp:0,coins:0};hash=arcHash("daily")}
 else return {xp:0,coins:0};
 if(!hash||log.paid.includes(hash)||log.paid.length>=120||(skill&&(log.skills[skill]||0)>=ARC_SKILL_REWARDS))return {xp:0,coins:0};
 let earnedXP=Math.min(Math.max(0,xp),ARC_CAP_XP-log.xp),earnedCoins=Math.min(Math.max(0,coins),ARC_CAP_COINS-log.coins);
 if(!earnedXP&&!earnedCoins)return {xp:0,coins:0};
 log.paid.push(hash);if(skill)log.skills[skill]=(log.skills[skill]||0)+1;log.xp+=earnedXP;log.coins+=earnedCoins;state.xp+=earnedXP;state.coins+=earnedCoins;return {xp:earnedXP,coins:earnedCoins};
}
function arcTrackAdventure(state,s){
 if(!s||s.id<0||!arcInt(s.id,0,14))return false;
 if(!s.learningResults?.some(x=>x.correct)&&!s.open)return false;
 let m=state.motivation,j=arcJourney(m,s.id);j.rounds=Math.min(1e6,j.rounds+1);
 if(arcRoundKind(s)!=="normal"||s.items.length!==10||s.learningResults?.length!==10)return false;
 let key=s.id+"|"+s.level,score=s.learningResults.filter(x=>x.correct).length,old=m.best[key];if(old===undefined||score>old)m.best[key]=score;
 return old!==undefined&&score>old;
}
function arcRefreshAwards(){
 let m=S.motivation,day=rewardDate(),week=arcWeekly(m,day);
 if(arcExplored(m)>=5)badge("Explorer of worlds");if(arcExplored(m)===15)badge("World traveller");
 if(m.reviewed>0)badge("Memory builder");if(new Set(Object.values(m.journey).flatMap(x=>x.writing)).size>=3)badge("Writing explorer");
 if(Array.from({length:15},(_,i)=>arcSkillEarned(m,i)).some(Boolean))badge("Skill explorer");
 if(week.complete&&!m.weekAwards[week.start]){m.weekAwards[week.start]=true;badge("Balanced learner")}
}
function arcWeekMarkup(){let v=arcWeekly(S.motivation,rewardDate());return '<section class="panel section arcWeek"><p class="eyebrow">Optional weekly challenge · '+esc(v.start)+' to '+esc(v.end)+'</p><h3>Explore, practise, grow</h3><p>'+Math.min(v.questions,12)+'/12 distinct independent successes or saved writing tasks · '+Math.min(v.games,3)+'/3 games</p><progress value="'+Math.min(v.questions,12)+'" max="12" aria-label="Weekly practice goal"></progress><p>Maths '+(v.maths?'✓':'—')+' · English '+(v.english?'✓':'—')+'</p><p>'+ (v.complete?'Weekly challenge complete!':'Choose a little practice from both subjects when you have time.')+' No streaks or penalties.</p></section>'}
function arcAvatarMarkup(size){return '<span class="arcDressedAvatar">'+arcadeAvatar(S.avatar,size)+(S.equipped?'<span class="arcAccessory" aria-label="Equipped accessory: '+esc(arcadeAvatarLabel(S.equipped))+'">'+arcadeCollectible(S.equipped,"medium")+'</span>':'')+'</span>'}
function arcJourneyPage(){
 view="journeyDetails";let m=S.motivation,n=arcExplored(m);page('<button onclick="go(\'journey\')">← My adventure map</button><h1>Detailed adventure records</h1><p>'+n+' of 15 worlds explored. All games are open to everyone. Explore a world by completing a round with a successful independent answer or saved writing. Earlier completed rounds with a positive score also count.</p><progress class="arcProgress" max="15" value="'+n+'" aria-label="Worlds explored"></progress>'+arcWeekMarkup()+'<div class="arcMapGrid">'+G.map((g,i)=>{let j=m.journey[i],explored=!!j?.rounds,earned=arcSkillEarned(m,i);return '<article class="panel arcMapCard"><p class="eyebrow">World '+(i+1)+' · '+(explored?'Explored':'Ready to explore')+'</p><h3>'+esc(g[0])+'</h3>'+arcWorld(i,explored?10:0,10,0,m.theme)+'<p>'+(earned?'🏅 Skill achievement earned':i===14?(j?.writing.length||0)+'/3 distinct writing tasks':Math.min(j?.correct.length||0,8)+'/8 distinct independent successes · '+Math.min(j?.topics.length||0,2)+'/2 skills')+'</p><button onclick="arcPlayAdventure('+i+')">Explore world →</button></article>'}).join("")+'</div><div class="actions section"><button onclick="go(\'shop\')">Customise my explorer</button><button onclick="go(\'certificate\')">My certificates</button></div>');
}
function arcThemeSelect(id){let t=ARC_THEMES.find(v=>v[0]===id);if(!t||arcExplored(S.motivation)<t[3])return;S.motivation.theme=id;save();shop()}
function arcThemeMarkup(){let n=arcExplored(S.motivation);return '<section class="section panel"><h3>Adventure environments</h3><p>Explore different worlds to unlock optional background styles. These never change questions or scores.</p><div class="arcThemeGrid">'+ARC_THEMES.map(t=>'<div class="arcTheme"><div class="arcThemeSample" style="background:'+t[2]+'"></div><strong>'+esc(t[1])+'</strong><p class="small">'+(n>=t[3]?'Unlocked':'Explore '+t[3]+' worlds')+'</p><button '+(n<t[3]?'disabled':'')+' aria-pressed="'+(S.motivation.theme===t[0])+'" onclick="arcThemeSelect(\''+t[0]+'\')">'+(S.motivation.theme===t[0]?'Selected':'Choose')+'</button></div>').join("")+'</div></section>'}
function arcCertificates(){return [["Explorer of worlds","Adventure Explorer","Explored five learning worlds."],["World traveller","World Traveller","Explored all fifteen learning worlds."],["Memory builder","Memory Builder","Completed a spaced-revision cycle."],["Writing explorer","Writing Explorer","Saved three distinct writing tasks."],["Personal improvement","Personal Improvement","Improved a comparable independent practice result."],["Balanced learner","Balanced Learner","Completed a weekly mixed-subject practice challenge."]].filter(x=>S.badges.includes(x[0]))}
function arcCertificatePage(){
 view="certificate";let certs=arcCertificates();page('<div class="actions no-print"><button onclick="go(\'journey\')">← Adventure map</button></div><h1>My certificates</h1><p>Personal practice celebrations, not formal school or Cambridge qualifications.</p>'+(certs.length?certs.map((c,i)=>'<article class="panel arcCertificate"><img src="../school-logo.svg" alt="Greenacre International School" width="64" height="64"><p>YEAR 4 · LEARNING ARCADE</p>'+arcBadgeArt(c[0])+'<h2>'+esc(c[1])+'</h2><p>Celebrating</p><h3>'+esc(S.name||"Explorer")+'</h3><p>'+esc(c[2])+'</p><p>Independent learning achievement · Printed '+esc(rewardDate())+'</p><button class="no-print" onclick="arcPrintCertificate('+i+')">Print / save PDF</button></article>').join(""):'<p class="panel">Your certificates will appear here as you achieve learning milestones. Keep practising at your own pace.</p>'));
}
function arcPrintCertificate(i){let cards=[...document.querySelectorAll(".arcCertificate")];if(!arcInt(i,0,cards.length-1))return;cards.forEach((c,j)=>c.classList.toggle("arcPrintSelected",i===j));document.body.classList.add("arcPrintingCertificate");try{window.print()}finally{document.body.classList.remove("arcPrintingCertificate");cards.forEach(c=>c.classList.remove("arcPrintSelected"))}}
