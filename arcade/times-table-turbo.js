"use strict";
function turboRng(seed){let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
function turboQuestions(level,seed){
 const rng=turboRng(seed),tables=[[2,3,4,5,10],[3,4,6,7,8,9,11,12],[6,7,8,9,11,12]][level],bank=[];
 for(const a of tables)for(let b=1;b<=12;b++)for(let type=0;type<=2;type++){if(level===0&&type===2)continue;bank.push({a,b,type})}
 function mix(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const byType=[0,1,2].map(t=>mix(bank.filter(q=>q.type===t))),used=new Set();
 return Array.from({length:12},(_,i)=>{let type=level===0?Number(i%3===2):level===1?i%3:i%3===0?0:i%3===1?1:2;
 let q;do{q=byType[type].pop()}while(used.has(q.a+"|"+q.b));used.add(q.a+"|"+q.b);
 const {a,b}=q,p=a*b,answer=type===0?p:b,prompt=type===0?a+" × "+b+" = ?":type===1?p+" ÷ "+a+" = ?":a+" × ? = "+p;
 const options=[answer],candidates=type===0?[p+a,p-a,p+b,p-b,p+1,p-1]:[b-1,b+1,b-2,b+2,a];
 for(const n of mix(candidates))if(n>=0&&n<=144&&!options.includes(n)&&options.length<3)options.push(n);
 for(let n=0;options.length<3;n++)if(!options.includes(n))options.push(n);
 return {gid:0,level,topic:type===0?"Multiplication facts":type===1?"Division facts":"Missing factors",a,b,type,prompt,answer:String(answer),options:mix(options.map(String)),hint:type===0?"Think of "+b+" groups of "+a+".":"Use the inverse: "+a+" multiplied by which number makes "+p+"?",method:a+" × "+b+" = "+p+"; "+p+" ÷ "+a+" = "+b+"."};
 });
}
function turboFreshRace(seed=1){return {seed,pos:0,lane:1,tries:0,hint:0,results:[],done:false}}
function turboFresh(){return {version:1,level:1,car:0,races:[turboFreshRace(13579),turboFreshRace(24680),turboFreshRace(98765)],best:[null,null,null],completed:[0,0,0]}}
function turboValidate(raw){
 const out=turboFresh(),ok=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;if(!raw||raw.version!==1)return out;
 if(ok(raw.level,0,2))out.level=raw.level;if(ok(raw.car,0,2))out.car=raw.car;
 for(let l=0;l<3;l++){const r=raw.races?.[l];if(r&&ok(r.seed,1,4294967295)&&ok(r.pos,0,11)&&ok(r.lane,0,2)&&ok(r.tries,0,1000)&&ok(r.hint,0,2)&&typeof r.done==="boolean"&&Array.isArray(r.results)&&r.results.length===r.pos+Number(r.done)&&r.results.every(v=>["independent","supported","retry","model"].includes(v)))out.races[l]={seed:r.seed,pos:r.pos,lane:r.lane,tries:r.tries,hint:r.hint,results:r.results.slice(),done:r.done};if(ok(raw.best?.[l],0,12))out.best[l]=raw.best[l];if(ok(raw.completed?.[l],0,1e6))out.completed[l]=raw.completed[l]}
 return out;
}
function turboScore(r){return r.results.filter(x=>x==="independent").length}
function turboStreak(r){let n=0;for(let i=r.results.length-1;i>=0&&r.results[i]==="independent";i--)n++;return n}
function turboJudge(q,choice,r){if(r.done)return "locked";if(!q.options.includes(String(choice)))return "invalid";if(String(choice)!==q.answer)return "wrong";return r.tries?"retry":r.hint?"supported":"independent"}
const TURBO_TRACKS=[["Palm Coast","Confidence · 2, 3, 4, 5, 10","🌴"],["Neon City","Challenge · 3–12 (selected tables)","🌆"],["Summit Circuit","Master · 6, 7, 8, 9, 11, 12","🏔️"]];
const TURBO_CARS=[["Lightning","#fbc94f"],["Ocean","#42d9f5"],["Flame","#fc7185"]];
function turboCurrent(){return S.turbo.races[S.turbo.level]}
function turboQuestion(){let r=turboCurrent();return turboQuestions(S.turbo.level,r.seed)[r.pos]}
function turboOpen(level=S.turbo.level){
 if(!arcInt(level,0,2))return;if(view==="game"&&session&&!session.ended){arcTimerPause();save();session=null}
 view="turbo";S.turbo.level=level;resumeArcade(0);save();turboRender()
}
function turboCar(i){if(view!=="turbo"||!arcInt(i,0,2))return;S.turbo.car=i;save();turboRender();$("turboCar"+i)?.focus({preventScroll:true})}
function turboReplay(){if(view!=="turbo")return;let r=turboCurrent();if(!r.done||r.pos!==11)return;S.turbo.races[S.turbo.level]=turboFreshRace((r.seed+7919)%4294967295||1);save();turboRender()}
function turboRecord(q,correct,independent){
 let k=q.gid+"|"+q.topic,v=S.stats[k]||(S.stats[k]={a:0,c:0});v.a++;S.attempts++;if(correct){v.c++;S.correct++}arcEvidence(S,q,correct,independent);arcReviewOutcome(S,q,correct,rewardDate(),independent)
}
function turboFinish(r){if(r.pos!==11||!r.done)return;let l=S.turbo.level;S.turbo.completed[l]=Math.min(1e6,S.turbo.completed[l]+1);S.turbo.best[l]=Math.max(S.turbo.best[l]??0,turboScore(r));S.played++;if(turboScore(r)>0){let j=arcJourney(S.motivation,0);j.rounds=Math.min(1e6,j.rounds+1)}if(turboScore(r)===12)badge("Perfect round");badge("Adventure complete")}
function turboChoose(i){
 if(view!=="turbo"||!arcInt(i,0,2))return;let r=turboCurrent(),q=turboQuestion(),status=turboJudge(q,q.options[i],r);if(status==="locked"||status==="invalid")return;
 r.lane=i;if(!r.tries)turboRecord(q,status!=="wrong",!r.hint);
 if(status==="wrong"){r.tries=Math.min(1000,r.tries+1);save();sound(false);turboPaint("Not quite — steer again. "+(r.hint?q.hint:"You can use a pit-stop clue."),"wrong","turboLane"+i);return}
 r.results.push(status);r.done=true;arcGrant(S,null,q,status==="retry"?"retry":"correct",status==="independent"?12:7,status==="independent"?4:2,rewardDate(),status==="independent");
 if(r.tries)badge("Persistent learner");if(S.correct>=1)badge("First success");if(S.correct>=25)badge("25 correct");if(S.correct>=100)badge("100 correct");if(lvl()>=5)badge("Level 5");turboFinish(r);arcRefreshAwards();sound();save();
 turboPaint(status==="independent"?(turboStreak(r)>=3?"TURBO COMBO! "+turboStreak(r)+" independent gates in a row!":"Perfect steering! Turbo boost!"):"Gate cleared — good perseverance!","boost","turboNext")
}
function turboHint(){if(view!=="turbo")return;let r=turboCurrent();if(r.done)return;r.hint=1;save();turboPaint(turboQuestion().hint,"","turboHint")}
function turboModel(){if(view!=="turbo")return;let r=turboCurrent(),q=turboQuestion();if(r.done)return;if(!r.tries)turboRecord(q,false,false);r.hint=2;r.lane=q.options.indexOf(q.answer);r.results.push("model");r.done=true;turboFinish(r);save();turboPaint("Pit crew demonstration: "+q.method+" No boost or coins earned.","","turboNext")}
function turboNext(){if(view!=="turbo")return;let r=turboCurrent();if(!r.done)return;if(r.pos<11){r.pos++;r.done=false;r.tries=0;r.hint=0;save()}turboRender();$("turboQuestion")?.focus({preventScroll:true})}
function turboCarSVG(){return '<svg class="turboCarArt" viewBox="0 0 90 136" aria-hidden="true"><rect x="4" y="22" width="17" height="30" rx="5" fill="#101827"/><rect x="69" y="22" width="17" height="30" rx="5" fill="#101827"/><rect x="4" y="88" width="17" height="30" rx="5" fill="#101827"/><rect x="69" y="88" width="17" height="30" rx="5" fill="#101827"/><path d="M45 3Q23 3 17 28L12 112Q12 130 45 133Q78 130 78 112L73 28Q67 3 45 3Z" fill="'+TURBO_CARS[S.turbo.car][1]+'" stroke="#fff" stroke-width="2"/><path d="M24 48Q45 34 66 48L62 73H28Z" fill="#183b61"/><path d="M28 79H62L66 101H24Z" fill="#284e70"/><path d="M43 5H47V39H43ZM43 105H47V130H43Z" fill="white"/><rect x="12" y="116" width="66" height="8" rx="3" fill="#26354a"/><rect x="22" y="12" width="12" height="7" rx="3" fill="#fff4bf"/><rect x="56" y="12" width="12" height="7" rx="3" fill="#fff4bf"/></svg>'}
function turboBoard(message="",effect=""){
 let r=turboCurrent(),q=turboQuestion(),done=r.done,last=r.results[r.results.length-1],independent=turboScore(r);
 let track='<div class="turboTrack '+effect+'" style="--lane:'+r.lane+'"><div class="turboScenery" aria-hidden="true"><span>'+TURBO_TRACKS[S.turbo.level][2]+'</span><span>🏁</span><span>'+TURBO_TRACKS[S.turbo.level][2]+'</span></div><div class="turboRoad"><div class="turboLines" aria-hidden="true"></div><div class="turboGates" role="group" aria-label="Choose an answer lane">'+q.options.map((v,i)=>'<button id="turboLane'+i+'" class="turboGate '+(done&&v===q.answer?"right":"")+'" '+(done?"disabled":"")+' onclick="turboChoose('+i+')" aria-label="Lane '+(i+1)+', answer '+v+'"><span>LANE '+(i+1)+'</span><strong>'+v+'</strong></button>').join("")+'</div><div class="turboVehicle" aria-hidden="true">'+turboCarSVG()+'<span class="turboExhaust"></span></div><div class="turboRoadEnd" aria-hidden="true"></div></div></div>';
 return '<div class="turboHUD"><div><small>GATES CLEARED</small><b>'+r.results.length+'/12</b></div><div><small>INDEPENDENT</small><b>'+independent+'/12</b></div><div><small>BOOST STREAK</small><b>⚡ '+turboStreak(r)+'</b></div></div><div class="turboMap" aria-label="Race progress">'+Array.from({length:12},(_,i)=>'<span class="'+(i<r.results.length?r.results[i]:i===r.pos?"current":"")+'" title="Gate '+(i+1)+(i<r.results.length?": "+r.results[i]:"")+'">'+(i<r.results.length?(r.results[i]==="model"?"○":"✓"):i+1)+'</span>').join("")+'</div><div class="turboPrompt"><p class="eyebrow">Checkpoint '+(r.pos+1)+' · '+esc(q.topic)+'</p><h2 id="turboQuestion" tabindex="-1">'+esc(q.prompt)+'</h2><p>Choose the lane with the correct answer.</p></div>'+track+'<p id="turboFeedback" class="turboFeedback" role="status" aria-live="polite">'+esc(message||(done?(last==="model"?"Pit crew demonstration completed.":"Checkpoint cleared!"):r.hint?q.hint:"Ready to steer? Take your time."))+'</p>'+(done?'<div class="turboMethod"><strong>Race engineer:</strong> '+esc(q.method)+'</div><button class="primary turboNext" id="turboNext" onclick="turboNext()">'+(r.pos===11?"Cross the finish line 🏁":"Next checkpoint →")+'</button>':'<div class="actions turboPit"><button id="turboHint" onclick="turboHint()">🔧 Pit-stop clue</button><button onclick="turboModel()">Show method / skip</button><button onclick="hubAccessSpeak(turboQuestion().prompt)">Read question aloud</button></div>');
}
function turboPaint(message,effect,focus){let board=$("turboBoard");if(board)board.innerHTML=turboBoard(message,effect);$(focus)?.focus({preventScroll:true});header()}
function turboRender(){
 let l=S.turbo.level,r=turboCurrent(),track=TURBO_TRACKS[l],finished=r.done&&r.pos===11;
 const top='<div class="turboTop"><button onclick="go(\'home\')">← Save &amp; exit</button><button onclick="fullscreen()">⛶ Full screen</button><button onclick="arcGameModes(0)">More ways to play</button></div><section class="turboHero"><div><p class="eyebrow">Times Table Turbo · Adventure Mode</p><h1>'+track[0]+'</h1><p>Steer through answer gates, build your boost streak and race towards the finish!</p></div><span aria-hidden="true">🏎️</span></section><div class="turboLevels" role="group" aria-label="Choose circuit">'+TURBO_TRACKS.map((t,i)=>'<button aria-pressed="'+(i===l)+'" onclick="turboOpen('+i+')">'+t[2]+' '+t[0]+'<small>'+t[1]+'</small></button>').join("")+'</div>';
 if(finished){let n=turboScore(r),cleared=r.results.filter(x=>x!=="model").length;page('<div class="turboGame" data-track="'+l+'">'+top+'<section class="turboResults"><div class="turboTrophy" aria-hidden="true">'+(n===12?"🏆":"🏁")+'</div><p class="eyebrow">Race complete</p><h2>'+ (n===12?"Perfect circuit!":"You crossed the finish line!")+'</h2><p>'+cleared+'/12 gates solved · '+n+'/12 independent first-try answers</p><p>Personal best: '+(S.turbo.best[l]??0)+'/12 · '+S.turbo.completed.filter(x=>x>0).length+'/3 circuits completed</p><div class="actions"><button class="primary" onclick="turboReplay()">Race again · new gates</button>'+(l<2?'<button onclick="turboOpen('+(l+1)+')">Try next circuit</button>':"")+'<button onclick="go(\'dashboard\')">My progress</button></div><p>All circuits are open. No timer, no pressure.</p></section></div>');return}
 page('<div class="turboGame" data-track="'+l+'">'+top+'<details class="turboTutorial"><summary>Race briefing · How to play</summary><p>Read the multiplication or division question, then choose the matching answer gate. Your car steers into that lane. Get three independent answers in a row to build a turbo combo. Wrong answers let you retry; the pit crew can help. There is no timer.</p><p>Keyboard: Tab to a gate and press Enter, or use 1, 2 or 3 when the game is active. Example: 4 × 3 = 12, so choose the gate showing 12.</p></details><div class="turboGarage" role="group" aria-label="Choose car"><strong>Garage</strong>'+TURBO_CARS.map((c,i)=>'<button id="turboCar'+i+'" aria-pressed="'+(S.turbo.car===i)+'" onclick="turboCar('+i+')"><span style="background:'+c[1]+'"></span>'+c[0]+'</button>').join("")+'</div><section id="turboBoard">'+turboBoard()+'</section><p class="small" id="arcadeSaveStatus">'+(storageOK?"Saved on this browser.":"Storage unavailable — export a backup before closing.")+'</p></div>');
}
function turboResumeMarkup(){let r=S.turbo.races[S.turbo.level];return r.results.length||r.tries||r.hint?'<section class="panel arcadeResume"><div><p class="eyebrow">Racing adventure</p><h2>Continue Times Table Turbo</h2><p>'+TURBO_TRACKS[S.turbo.level][0]+' · '+r.results.length+'/12 gates reviewed</p></div><button class="primary" onclick="turboOpen()">Open race →</button></section>':""}
document.addEventListener("keydown",e=>{if(typeof view==="undefined"||view!=="turbo"||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!["1","2","3"].includes(e.key)||$("overlay").children.length||$("hubAccessDialog")?.open||/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||""))return;if(!turboCurrent().done){e.preventDefault();turboChoose(+e.key-1)}});
