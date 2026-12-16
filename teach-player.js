"use strict";
const $=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function visual(u){let content="";if(u.id==="m61"){content='<svg viewBox="0 0 240 120" role="img" aria-label="Six squares tessellating" style="width:100%;max-height:180px">'+Array.from({length:6},(_,i)=>'<rect x="'+(60+i%3*40)+'" y="'+(20+Math.floor(i/3)*40)+'" width="40" height="40" fill="'+(i%2?"#83c1aa":"#f6d688")+'" stroke="#173f35"/>').join("")+'</svg>'}else if(u.id==="m62"){content='<svg viewBox="0 0 240 120" role="img" aria-label="Symmetrical triangle with vertical reflection line" style="width:100%;max-height:180px"><path d="M120 12 L55 100 H185 Z" fill="#acd9bc" stroke="#173f35" stroke-width="2"/><path d="M120 5 V110" stroke="#92552b" stroke-dasharray="5 4" stroke-width="3"/></svg>'}else if(u.id==="m71"||u.id==="m72"){content='<svg viewBox="0 0 300 120" role="img" aria-label="Same size bars with one quarter and one eighth shaded" style="width:100%;max-height:180px">'+[4,8].map((n,j)=>Array.from({length:n},(_,i)=>'<rect x="'+(30+i*240/n)+'" y="'+(15+j*52)+'" width="'+240/n+'" height="32" stroke="#173f35" fill="'+(i===0?"#75b79b":"#fff")+'"/>').join("")).join("")+'</svg><p>Compare one quarter and one eighth of the same-sized whole.</p>'}else if(/^m8[123]$/.test(u.id)){content='<svg viewBox="0 0 300 125" role="img" aria-label="45, 90 and 135 degree angles" style="width:100%;max-height:180px">'+[45,90,135].map((a,i)=>{let x=58+i*94,y=82,k=a*Math.PI/180;return '<path d="M'+(x+37)+' '+y+' H'+x+' L'+(x+37*Math.cos(k))+' '+(y-37*Math.sin(k))+'" stroke="#28674e" stroke-width="3" fill="none"/><text x="'+x+'" y="108" text-anchor="middle" font-size="13">'+a+'°</text>'}).join("")+'</svg>'}else if(u.id==="s31"){content='<svg viewBox="0 0 260 125" role="img" aria-label="Solid particles in rows and liquid particles close but irregular" style="width:100%;max-height:180px">'+Array.from({length:16},(_,i)=>'<circle cx="'+(30+i%4*17)+'" cy="'+(25+Math.floor(i/4)*17)+'" r="7" fill="#6aa591" stroke="#173f35"/>').join("")+Array.from({length:16},(_,i)=>'<circle cx="'+(154+i%4*17+(Math.floor(i/4)%2)*7)+'" cy="'+(25+Math.floor(i/4)*17+(i%2)*3)+'" r="7" fill="#e0ab58" stroke="#173f35"/>').join("")+'<text x="56" y="110" text-anchor="middle" font-size="13">Solid</text><text x="184" y="110" text-anchor="middle" font-size="13">Liquid</text></svg><p>Models are simplified. Particles in both states remain close together.</p>'}else if(u.id==="s33"){content='<svg viewBox="0 0 260 100" role="img" aria-label="Ice melts into liquid water and freezes back to ice" style="width:100%;max-height:180px"><rect x="20" y="25" width="55" height="55" rx="5" fill="#c2e3ef" stroke="#357fa0"/><ellipse cx="210" cy="70" rx="35" ry="12" fill="#78bbda"/><path d="M87 35 H172 l-8 -6 m8 6 -8 6 M172 65 H87 l8 -6 m-8 6 8 6" stroke="#173f35" fill="none" stroke-width="2"/><text x="130" y="26" text-anchor="middle" font-size="12">Melting</text><text x="130" y="85" text-anchor="middle" font-size="12">Freezing</text></svg>'}return content?'<article class="card example"><h2>Visual model</h2>'+content+'</article>':''}

const SLIDE_NAMES=["Learning objective","Retrieval starter","Learn the skill","I do · Step 1","I do · Step 2","I do · Step 3","We do · Check your understanding","Spot the misconception","You do · Independent mini-task","Ready for practice"];
function subjectIcon(s){return hubIcon(s==="Maths"?"calculator":s==="English"?"book":s==="SPaG"?"pencil":"science","medium")}
function diagram(d){
 let v=mathsSkillVisual(d)||visual(d);
 if(v)return v;
 if(d.id==="s32")return '<figure><svg viewBox="0 0 320 150" role="img" aria-label="A solid block keeps its shape; rice grains and water can pour"><rect x="15" y="25" width="75" height="75" rx="5" fill="#d3b28d" stroke="#24563e" stroke-width="2"/><path d="M115 25 V110 H200 V25" fill="none" stroke="#24563e" stroke-width="2"/>'+Array.from({length:25},(_,i)=>'<ellipse cx="'+(126+(i%5)*15)+'" cy="'+(68+Math.floor(i/5)*8)+'" rx="6" ry="3" fill="#d4b979" stroke="#8a7146"/>').join("")+'<path d="M226 25 V110 H306 V25" fill="none" stroke="#24563e" stroke-width="2"/><path d="M228 64 H304 V108 H228 Z" fill="#a3d8ec"/><text x="52" y="130" text-anchor="middle" font-size="12">Block</text><text x="158" y="130" text-anchor="middle" font-size="12">Rice</text><text x="266" y="130" text-anchor="middle" font-size="12">Water</text></svg><figcaption>Rice grains keep their individual shape even when the grains pour.</figcaption></figure>';
 if(d.id==="e63")return '<figure><svg viewBox="0 0 320 210" role="img" aria-label="Library north, cafe east, school south of a central park"><rect x="112" y="75" width="96" height="54" rx="9" fill="#b7ddc1"/><rect x="112" y="10" width="96" height="45" rx="9" fill="#f0dfad"/><rect x="225" y="75" width="85" height="54" rx="9" fill="#f0dfad"/><rect x="112" y="150" width="96" height="45" rx="9" fill="#f0dfad"/><text x="160" y="106" text-anchor="middle" font-size="16">Park</text><text x="160" y="39" text-anchor="middle" font-size="15">Library</text><text x="268" y="106" text-anchor="middle" font-size="15">Café</text><text x="160" y="179" text-anchor="middle" font-size="15">School</text><path d="M25 60 V20 L20 27 M25 20 L30 27" stroke="#24563e" stroke-width="3" fill="none"/><text x="25" y="14" text-anchor="middle" font-size="12">N</text></svg><figcaption>Start at the park facing north; the café is to your right.</figcaption></figure>';
 return '<div class="worked">'+d.steps.map((s,i)=>'<div class="step" style="animation-delay:'+(i*.09)+'s"><b>'+(i+1)+'</b><span>'+esc(s)+'</span></div>').join("")+'</div>';
}
function deckSlides(d){
 if(d.early)return earlySlides(d);
 if(d.subject==="English"){const english=englishDeck(d);if(english)return englishSlides(d,english)}
 const e=d.subject==="Maths"?extraMaths(d):null;
 if(e)return [
 {type:"intro",tag:"Welcome",title:d.title},
 {type:"quiz",tag:"Retrieval starter",title:"Let's remember",q:d.recall},
 {type:"quiz",tag:"Retrieval starter",title:"Warm up your maths brain",q:e.qs[0]},
 {type:"concept",tag:"Learn",title:"The key idea"},
 {type:"strategy",tag:"Learn · Remember the method",title:"Your maths toolkit",tip:e.tip},
 ...d.steps.map((_,i)=>({type:"worked",tag:"I do · Worked example 1",title:"Example 1 · Step "+(i+1)+" of 3",step:i})),
 {type:"quiz",tag:"We do · Guided practice",title:"Your turn",q:d.guided},
 {type:"quiz",tag:"We do · Build confidence",title:"Try another",q:e.qs[1]},
 ...e.steps.map((_,i)=>({type:"workedExtra",tag:"I do · Worked example 2",title:"Example 2 · Step "+(i+1)+" of 3",step:i,extra:e})),
 {type:"quiz",tag:"We do · Apply the method",title:"Use the new example",q:e.qs[2]},
 {type:"mistake",tag:"Think carefully",title:"Watch out for this!"},
 {type:"quiz",tag:"We do · Apply your learning",title:"Solve a new challenge",q:e.qs[3]},
 {type:"transfer",tag:"You do · Independent mini-task",title:"Try it yourself"},
 {type:"transfer",tag:"You do · Reason and explain",title:"Explain your thinking",task:e.task,answer:e.answer},
 {type:"quiz",tag:"Exit check",title:"One final question",q:e.qs[4]},
 {type:"finish",tag:"Ready",title:"Now practise independently"}
 ];
 return [
 {type:"intro",tag:"Welcome",title:d.title},
 {type:"quiz",tag:"Retrieval starter",title:"Let's remember",q:d.recall},
 {type:"concept",tag:"Learn",title:"The key idea"},
 ...d.steps.map((_,i)=>({type:"worked",tag:"I do · Worked example",title:"Step "+(i+1)+" of 3",step:i})),
 {type:"quiz",tag:"We do · Guided practice",title:"Your turn",q:d.guided},
 {type:"mistake",tag:"Think carefully",title:"Watch out for this!"},
 {type:"transfer",tag:"You do · Independent mini-task",title:"Try it yourself"},
 {type:"finish",tag:"Ready",title:"Now practise independently"}
 ];
}
function slideMarkup(d,s,answers,revealed,idx){
 let heading='<span class="stage">'+esc(s.tag)+'</span><h2>'+esc(s.title)+'</h2>';
 if(d.early){const custom=earlyMarkup(d,s,heading);if(custom!==null)return custom;if(s.type==='quiz'&&d.subject==='English')heading+='<details class="engHint" open><summary>Refer to the lesson model</summary><p>'+esc(d.source.example)+'</p></details>';}
 if(s.type==="intro")return (d.subject==="Maths"?'<div class="introArt">'+mcontext(d)+'</div>':d.subject==="English"&&s.extra?'<div class="introArt englishIntro">'+englishScene(s.extra)+'</div>':'<div class="heroIcon" aria-hidden="true">'+subjectIcon(d.subject)+'</div>')+'<p class="eyebrow">Unit · '+esc(d.unit)+' · Lesson '+d.number+'</p><h1>'+esc(d.title)+'</h1><p class="goal"><strong>Learning objective</strong><br>'+esc(d.goal)+'</p><p>Use the Next button to learn, practise and check your understanding at your own pace.</p>';
 if(s.type.startsWith("eng"))return englishMarkup(d,s,heading);
 if(s.type==="concept")return heading+(d.subject==="Maths"?'<div class="mathConcept"><p class="conceptText">'+esc(d.concept)+'</p>'+motionWidget(d,0,true)+'</div>':'<div class="conceptGrid"><div class="conceptText"><p>'+esc(d.concept)+'</p></div><div class="visualPanel">'+diagram(d)+'</div></div>');
 if(s.type==="worked")return heading+'<div class="problem">'+esc(d.problem)+'</div>'+(d.subject==="Maths"?'<div class="workedMotionGrid">'+motionWidget(d,s.step,false):'')+'<div class="worked">'+d.steps.map((step,i)=>i<=s.step?'<div class="step '+(i===s.step?"current":"")+'"><b>'+(i+1)+'</b><span>'+esc(step)+'</span></div>':'<div class="step pending"><b>'+(i+1)+'</b><span>Reveal on the next slide</span></div>').join("")+'</div>'+(d.subject==="Maths"?'</div>':'')+'<p>Read the highlighted step. Explain why it works before moving on.</p>';
 if(s.type==="strategy")return heading+'<div class="notice"><strong>Your strategy</strong><p>'+esc(s.tip)+'</p></div><p>Read the strategy aloud. Use it to explain the next worked example.</p>';
 if(s.type==="workedExtra"){let e=s.extra;return heading+'<div class="problem">'+esc(e.problem)+'</div><div class="workedMotionGrid">'+extraWorkedWidget(e,s.step)+'<div class="worked">'+e.steps.map((step,i)=>i<=s.step?'<div class="step '+(i===s.step?"current":"")+'"><b>'+(i+1)+'</b><span>'+esc(step)+'</span></div>':'<div class="step pending"><b>'+(i+1)+'</b><span>Reveal on the next slide</span></div>').join("")+'</div></div><p>Watch the highlighted step, then explain why it works.</p>'}
 if(s.type==="quiz"){let selected=answers[idx],q=s.q,ok=selected===q.correct;return heading+'<p class="question">'+esc(q.prompt)+'</p><p>Choose one answer. If it is not correct, try again.</p><div class="options">'+q.a.map((a,i)=>'<button type="button" class="option '+(selected===i?(ok?"correct":"wrong"):"")+'" data-option="'+i+'" aria-pressed="'+(selected===i)+'">'+esc(a)+'</button>').join("")+'</div><div id="quizFeedback" class="feedback '+(selected===undefined?"":ok?"good":"retry")+'" aria-live="polite">'+(selected===undefined?"Choose an answer to check your thinking.":ok?"Correct! "+esc(q.why):"Not quite. Think again and choose another answer. You can go back to the worked example.")+'</div>'+(ok&&d.subject==="Maths"?'<div class="mathCelebrate" aria-hidden="true">'+Array.from({length:10},(_,i)=>'<i style="--spark-x:'+((i%5-2)*33)+'px;--spark-y:'+(-35-Math.floor(i/5)*34)+'px;--spark-delay:'+(i*22)+'ms"></i>').join("")+'<span>★ Great work!</span></div>':'')}
 if(s.type==="mistake")return heading+'<div class="notice"><strong>Important reminder</strong><p>'+esc(d.misconception)+'</p></div><p>Say the rule in your own words. Can you explain why it matters?</p>';
 if(s.type==="transfer")return heading+'<p class="question">'+esc(s.task||d.task)+'</p><p>Use paper if you need to draw, calculate or plan. Work out your own answer before checking.</p><button id="showTransfer" class="primary" type="button" aria-expanded="'+Boolean(revealed[idx])+'">'+(revealed[idx]?"Hide model answer":"Reveal model answer")+'</button><div id="transferAnswer" class="selfAnswer" '+(revealed[idx]?"":"hidden")+'><strong>Model answer or guidance</strong><p>'+esc(s.answer||d.answer)+'</p><p>Compare it with your own thinking.</p></div>';
 return heading+'<div class="heroSlide"><div class="heroIcon" aria-hidden="true"><svg class="hub3d hub3d-large" viewBox="0 0 96 96" aria-hidden="true" focusable="false"><use href="ui-icons.svg?v=1#star"></use></svg></div><p class="goal">You have reached the end of the teaching presentation. Revisit any slide if you need more help.</p><p>Next, complete the existing green practice questions, red written activities and save your work.</p><a class="btn primary" href="index.html#lesson/'+esc(d.id)+'">Go to independent practice →</a><p class="help">Your original practice tab is still open if you launched this from a lesson. You can switch back to it instead.</p></div>';
}
function launchDeck(d){
 const slides=deckSlides(d),answers={},revealed={};let index=0;
 document.title=d.title+" · Elephant Learning Hub";
 $("deckMeta").textContent=(d.term?d.term+" · ":"")+d.subject+" · "+d.unit+" · Lesson "+d.number;
 $("practiceLink").href="index.html#lesson/"+d.id;
 $("jumpSlide").innerHTML=slides.map((s,i)=>'<option value="'+i+'">'+(i+1)+". "+esc(s.type==="intro"?"Learning objective":s.title)+'</option>').join("");
 function stopSpeaking(){try{if(typeof speechSynthesis!=="undefined")speechSynthesis.cancel()}catch(e){}}
 function render(focus=true){
  const s=slides[index],el=$("slide");el.className="slide "+(s.type==="intro"?"heroSlide":"");el.innerHTML=slideMarkup(d,s,answers,revealed,index);
  $("slideCounter").textContent="Slide "+(index+1)+" / "+slides.length;
  $("progressFill").style.width=((index+1)/slides.length*100)+"%";$("progressTrack").setAttribute("aria-valuenow",String(index+1));$("progressTrack").setAttribute("aria-valuemax",String(slides.length));
  $("prevSlide").disabled=index===0;$("nextSlide").disabled=index===slides.length-1;$("nextSlide").textContent=index===slides.length-1?"Finished ✓":"Next →";$("jumpSlide").value=String(index);$("deckStatus").textContent="";
  el.querySelectorAll("[data-option]").forEach(b=>{b.onclick=()=>{answers[index]=Number(b.dataset.option);render(false);const choice=el.querySelector('[data-option="'+answers[index]+'"]');if(choice)choice.focus()}});
  if(d.early)wireEarly(el,d,s);
  if(d.subject==="Maths"&&!d.early){wireMathMotion(el);if(s.type==="workedExtra"){const replay=$("replayExtraMotion");if(replay)replay.onclick=()=>{$("extraMotionCanvas").innerHTML=extraMathsVisual(s.extra,s.step)}}}
  if(d.subject==="English"&&(s.type==="engWrite"||s.type==="engEdit"))wireEnglishWriting(el,d,s);
  const show=$("showTransfer");if(show)show.onclick=()=>{revealed[index]=!revealed[index];render(false);$("showTransfer").focus()};
  if(focus){stopSpeaking();el.focus({preventScroll:true});window.scrollTo({top:0,behavior:"instant"})}
 }
 function go(n){index=Math.max(0,Math.min(slides.length-1,n));render()}
 $("prevSlide").onclick=()=>go(index-1);$("nextSlide").onclick=()=>go(index+1);$("jumpSlide").onchange=()=>go(Number($("jumpSlide").value));$("restartSlide").onclick=()=>{for(let k in answers)delete answers[k];for(let k in revealed)delete revealed[k];go(0)};
 $("readSlide").onclick=()=>{try{if(typeof speechSynthesis==="undefined"||typeof SpeechSynthesisUtterance==="undefined")throw Error("Speech unavailable");stopSpeaking();let utter=new SpeechSynthesisUtterance($("slide").innerText);utter.lang="en-GB";utter.rate=hubAccessRate();speechSynthesis.speak(utter);$("deckStatus").textContent="Reading the current slide aloud."}catch(e){$("deckStatus").textContent="Read aloud is not supported on this device."}};
 $("fullScreen").onclick=async()=>{try{if(document.fullscreenElement){await document.exitFullscreen()}else if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen()}else throw Error("Unavailable")}catch(e){$("deckStatus").textContent="Full screen is not available in this browser. You can still use the slides normally."}};
 document.addEventListener("keydown",e=>{if(document.getElementById("hubAccessDialog")?.open||e.altKey||e.ctrlKey||e.metaKey||["INPUT","SELECT","TEXTAREA","BUTTON","A"].includes(e.target?.tagName))return;if(e.key==="ArrowRight"){e.preventDefault();go(index+1)}else if(e.key==="ArrowLeft"){e.preventDefault();go(index-1)}});
 render(false);
 return {slides,go,answers,revealed,getIndex:()=>index};
}
function deckLibrary(){
 $("deckMeta").textContent="Choose a presentation";$("slideCounter").textContent="";$("progressTrack").hidden=true;$("slideControls").hidden=true;$("readSlide").hidden=true;$("fullScreen").hidden=true;
 $("slide").innerHTML='<h1>Teaching presentation library</h1><p>Choose a teaching presentation from Term 1A, Term 1B or Term 2A.</p>'+["Maths","English","Science","SPaG"].map(s=>'<h2>'+subjectIcon(s)+' '+s+'</h2><div class="deckGrid">'+TEACH_DECKS.filter(d=>d.subject===s).map(d=>'<article><p class="eyebrow">'+esc((d.term||"Term 2A")+' · '+d.unit)+' · Lesson '+d.number+'</p><h3>'+esc(d.title)+'</h3><p class="eyebrow">'+deckSlides(d).length+' slides</p><a class="btn primary" href="?lesson='+esc(d.id)+'">Open presentation →</a></article>').join("")+'</div>').join("");
}
const chosen=TEACH_DECKS.find(d=>d.id===new URLSearchParams(location.search).get("lesson"));
if(chosen)launchDeck(chosen);else deckLibrary();
