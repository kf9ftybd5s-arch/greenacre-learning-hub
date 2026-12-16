"use strict";
// Science-specific presentation extension; leaves Maths and English players untouched.
const originalEarlySlides=earlySlides,originalEarlyMarkup=earlyMarkup,originalWireEarly=wireEarly;
earlySlides=function(d){
 if(!d.science)return originalEarlySlides(d);
 const u=d.source,q=(i,tag,title)=>({type:"quiz",tag,title,q:earlyQuiz(u.qs[i])}),p=(tag,title,task,answer)=>({type:"transfer",tag,title,task,answer});
 return [
 {type:"intro",tag:"Discover",title:d.title},
 {type:"scienceWonder",tag:"Think · Pair · Share",title:"What do you notice?"},
 {type:"scienceModel",tag:"Learn",title:"The key scientific idea",phase:0},
 {type:"scienceModel",tag:"I do · Model",title:"Watch the science in action",phase:1},
 q(0,"We do · Check","Check your understanding"),
 {type:"scienceExample",tag:"I do · Explain",title:"A worked example"},
 {type:"scienceModel",tag:"We do · Explore",title:"Explore the model",phase:2},
 q(1,"We do · Check","Use the scientific idea"),
 {type:"scienceInvestigate",tag:"Investigate",title:"Plan a safe investigation"},
 {type:"scienceEvidence",tag:"Think · Discuss",title:"Predict, observe and explain"},
 p("Green · Apply","Draw, label or explain",u.challenge,u.model),
 q(2,"Green · Check","Check your understanding"),
 p("Red · Reason","Explain using scientific vocabulary",u.extension,u.extensionModel),
 q(3,"Review · Apply","Apply the idea to a new example"),
 q(4,"Exit ticket","One final check"),
 {type:"earlyChecklist",tag:"Review",title:"Check your explanation"},
 {type:"finish",tag:"Ready",title:"Return to independent practice"}
 ];
};
const scienceCSS='<style>@keyframes sciPulse{50%{opacity:.5;transform:scale(1.04)}}@keyframes sciWiggle{25%{transform:translate(2px,-2px)}75%{transform:translate(-2px,2px)}}@keyframes sciFlow{50%{transform:translate(15px,-6px)}}@keyframes sciJoint{50%{transform:rotate(-35deg)}}@keyframes sciRoll{0%{transform:translate(0,0)}80%,100%{transform:translate(240px,100px)}}@keyframes sciArrow{to{stroke-dashoffset:-40}}@keyframes sciFade{50%{opacity:.2}}.sciArt{background:linear-gradient(135deg,#e2f3ea,#edf5ff);border:1px solid #b5d5cb;border-radius:18px;padding:10px;margin:12px 0;overflow:hidden}.sciArt svg{width:100%;max-height:340px;display:block}.sciArt .sciPulse{animation:sciPulse 2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.sciArt .sciWiggle{animation:sciWiggle .5s linear infinite}.sciArt .sciFlow{animation:sciFlow 2.6s ease-in-out infinite}.sciArt .sciJoint{animation:sciJoint 2.4s ease-in-out infinite;transform-origin:320px 151px}.sciArt .sciRoll{animation:sciRoll 3s ease-in-out infinite}.sciArt .sciArrow{stroke-dasharray:12 8;animation:sciArrow 1.5s linear infinite}.sciArt .sciFade{animation:sciFade 2s ease-in-out infinite}.sciArt.paused *{animation-play-state:paused!important}.sciControls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.sciCaption{font-size:.78em;margin:6px 0 0;color:#3b6053}.sciSteps{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr))}.sciSteps article{border:1px solid #c5d9ca;border-radius:12px;padding:12px;background:#f5faf6}.sciSteps b{display:block;color:#22634a}@media(prefers-reduced-motion:reduce){.sciArt *{animation:none!important}}</style>';
function scienceArt(d,phase=1){
 const u=d.source,scene=u.scene,ink="#224c42",teal="#50b8a0",gold="#ffc86b",blue="#69a9e8",red="#ef856f",white="#fffef2";
 const line=(x,y,X,Y,c=ink,w=5,extra="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+extra+'/>';
 const rect=(x,y,w,h,c=white,extra="")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" fill="'+c+'" stroke="'+ink+'" stroke-width="2" '+extra+'/>';
 const dot=(x,y,r=10,c=teal,extra="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="2" '+extra+'/>';
 const text=(x,y,t,size=17)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" font-weight="700" fill="'+ink+'">'+esc(t)+'</text>';
 const arrow=(x,y,X,Y,c=red)=>line(x,y,X,Y,c,5,'class="sciArrow" marker-end="url(#sciTip)"');
 const bone=(x,y,X,Y)=>line(x,y,X,Y,ink,15)+line(x,y,X,Y,white,10);
 const particles=(x,y,mode)=>Array.from({length:24},(_,i)=>{let cx=x+(i%6)*25+(mode==="liquid"?((i*17)%11)-5:0),cy=y+Math.floor(i/6)*24+(mode==="liquid"?((i*13)%13)-6:0);return dot(cx,cy,9,mode==="liquid"?blue:teal,'class="'+(mode==="liquid"?"sciFlow":"sciWiggle")+'" style="animation-delay:-'+(i%7)*.13+'s"')}).join("");
 const cup=(x,y,w,h,fill)=>'<path d="M'+x+' '+y+' L'+(x+12)+' '+(y+h)+' H'+(x+w-12)+' L'+(x+w)+' '+y+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="3" stroke-linejoin="round"/>';
 let art="",caption="";
 if(["skeleton","protect"].includes(scene)){
  art='<g>'+dot(320,51,33,white)+dot(309,48,5,ink)+dot(331,48,5,ink)+line(310,66,330,66,ink,3)+bone(320,84,320,193)+bone(276,102,364,102)+bone(276,102,244,163)+bone(244,163,224,218)+bone(364,102,396,163)+bone(396,163,416,218)+bone(320,193,286,205)+bone(320,193,354,205)+bone(286,195,282,230)+bone(282,230,274,264)+bone(354,195,358,230)+bone(358,230,366,264)+dot(282,230,5,white)+dot(358,230,5,white);
  for(let i=0;i<5;i++)art+='<path d="M320 '+(108+i*12)+' Q'+(260-i*2)+' '+(104+i*12)+' 281 '+(122+i*12)+' M320 '+(108+i*12)+' Q'+(380+i*2)+' '+(104+i*12)+' 359 '+(122+i*12)+'" fill="none" stroke="'+ink+'" stroke-width="4"/>';
  art+='</g>'+line(160,48,282,48,ink,2)+text(112,43,"Skull")+line(165,132,277,132,ink,2)+text(112,126,"Ribs")+line(400,180,333,180,ink,2)+text(457,175,"Spine")+line(390,211,356,211,ink,2)+text(450,207,"Femur");
  if(scene==="protect")art+='<g class="sciPulse">'+dot(320,49,19,gold)+dot(320,139,17,red)+'</g>';
  caption=scene==="protect"?"The skull and ribs surround vulnerable organs. The coloured shapes represent protected organs.":"The skeleton supports the body. Notice the skull, ribs, spine and thigh bones.";
 }else if(scene==="joint"||scene==="muscle"){
  art=bone(320,52,320,151)+dot(320,151,15,gold)+'<g class="sciJoint">'+bone(320,151,445,190)+dot(445,190,9,white)+'</g>';
  if(scene==="muscle")art+='<path d="M291 64 Q250 105 292 148 L306 151 Q278 103 306 65 Z" fill="'+red+'" stroke="'+ink+'" stroke-width="2" class="sciPulse"/><path d="M335 65 Q370 105 340 151 L329 148 Q351 104 329 65 Z" fill="'+blue+'" stroke="'+ink+'" stroke-width="2"/>'+text(205,100,"Biceps")+text(420,100,"Triceps");
  art+=text(320,252,scene==="muscle"?"Muscles pull on bones":"Hinge joint: bend and straighten")+line(320,160,320,200,ink,2);
  caption="The animated arm is a simplified model. Real joints and muscles have additional structures.";
 }else if(scene==="classify"){
  art=rect(35,25,270,220,"#f7fef5")+rect(335,25,270,220,"#fff5db")+text(170,55,"Internal skeleton")+text(470,55,"External skeleton")+'<path d="M80 145 Q150 75 245 145 Q150 215 80 145 L45 115 V175 Z" fill="'+blue+'" stroke="'+ink+'" stroke-width="3"/>'+bone(90,145,230,145);
  for(let i=0;i<6;i++)art+=line(115+i*18,145,105+i*18,125,white,4)+line(115+i*18,145,105+i*18,165,white,4);
  art+=dot(220,137,4,ink)+'<ellipse cx="470" cy="145" rx="52" ry="36" fill="'+gold+'" stroke="'+ink+'" stroke-width="4" class="sciPulse"/>';
  for(let i=0;i<4;i++)art+=line(430,125+i*12,390,105+i*29,ink,5)+line(510,125+i*12,550,105+i*29,ink,5);
  art+=text(170,225,"Fish · vertebrate")+text(470,225,"Crab · invertebrate");
  caption="A fish has a backbone inside its body. A crab has a hard external skeleton, not a backbone.";
 }else if(scene==="health"){
  art=rect(44,52,165,150,"#fff")+rect(430,52,165,150,"#fff")+text(126,36,u.id==="science1-9"?"Medicine safety":"Pretend germs")+text(512,36,u.id==="science1-9"?"Trusted adult":"Wash hands");
  if(u.id==="science1-9"){art+=rect(95,95,65,72,blue)+rect(107,78,40,25,white)+text(127,136,"Rx",22)+arrow(218,125,415,125)+dot(512,111,30,gold)+text(512,170,"Ask first");caption="Never share medicine. Ask a trusted adult and follow medical instructions."}
  else{for(let i=0;i<10;i++)art+=dot(72+(i%4)*34,85+Math.floor(i/4)*35,7,red,'class="sciPulse" style="animation-delay:-'+i*.1+'s"');art+=arrow(218,125,415,125);for(let i=0;i<5;i++)art+=dot(465+i*23,126,9,blue,'class="sciFlow"');caption="The dots represent pretend germs; handwashing can remove some germs. The model is not a real infection."}
 }else if(scene==="ramp"){
  art='<path d="M90 60 L330 160 H570" fill="none" stroke="'+ink+'" stroke-width="9" stroke-linejoin="round"/>'+dot(94,44,16,gold,'class="sciRoll"')+line(90,61,90,207,ink,3,'stroke-dasharray="5 5"')+line(80,207,560,207,ink,3)+text(115,235,"Higher position")+text(470,235,"Measure distance")+arrow(330,180,540,180);
  caption="A raised ball rolls down the ramp. This is a model animation, not measured data.";
 }else if(scene==="sound"){
  art=rect(55,130,150,20,white)+'<path d="M190 138 Q245 90 305 138" fill="none" stroke="'+red+'" stroke-width="8" class="sciWiggle"/>';
  for(let i=0;i<4;i++)art+='<path d="M'+(350+i*48)+' '+(100-i*12)+' Q'+(380+i*48)+' 140 '+(350+i*48)+' '+(180+i*12)+'" fill="none" stroke="'+blue+'" stroke-width="5" class="sciPulse" style="animation-delay:-'+i*.3+'s"/>';
  art+=text(175,225,"Vibrating ruler")+text(480,225,"Sound travels");
  caption="Vibrations in an object can cause nearby air particles to vibrate. The arcs represent spreading sound.";
 }else if(scene==="heat"){
  art=cup(75,70,170,145,"#ffd9a4")+cup(395,70,170,145,"#cde4fa")+text(160,45,"Warmer object")+text(480,45,"Cooler surroundings");
  for(let i=0;i<3;i++)art+=arrow(250,104+i*34,390,104+i*34,red);
  art+=text(320,250,"Energy transfers by heating");caption="Energy naturally transfers from warmer to cooler objects. Insulation slows the transfer.";
 }else if(scene==="energy"||scene==="transfer"){
  art=rect(33,75,160,100,"#fff7d5")+rect(240,75,160,100,"#e6f7eb")+rect(447,75,160,100,"#e3f0ff")+text(113,98,"Energy source")+text(320,98,"Transfer")+text(527,98,"Outputs");
  if(scene==="energy"){art+=dot(113,138,22,gold,'class="sciPulse"')+text(320,142,"Movement / light",15)+text(527,142,"Sound / warming",15)}else{art+=rect(75,120,76,32,gold)+text(113,141,"Store",15)+text(320,140,"Energy moves",17)+text(527,140,"Useful + other",15)}
  art+=arrow(193,125,238,125)+arrow(400,125,445,125)+text(320,226,"Energy is transferred, not created or destroyed");caption="Follow the arrows through the energy pathway. Use the lesson example to identify the actual stores and transfers.";
 }else if(scene==="materials"){
  art=rect(35,45,170,190,"#fff")+rect(235,45,170,190,"#fff")+rect(435,45,170,190,"#fff")+text(120,75,"Wood")+text(320,75,"Metal")+text(520,75,"Plastic");
  for(let i=0;i<3;i++)art+='<g transform="translate('+(85+i*200)+' 85)"><ellipse cx="35" cy="30" rx="22" ry="28" fill="'+[gold,"#b6c7cc",blue][i]+'" stroke="'+ink+'" stroke-width="3"/><rect x="29" y="53" width="12" height="75" rx="6" fill="'+[gold,"#b6c7cc",blue][i]+'" stroke="'+ink+'" stroke-width="2"/></g>';
  caption="The same object, a spoon, can be made from different materials.";
 }else if(scene==="containers"||scene==="grains"){
  art=cup(70,40,145,180,"#fff")+cup(390,110,190,110,"#fff");
  if(scene==="containers"){art+='<path d="M83 110 H202 L195 217 H90 Z M402 148 H568 L560 217 H410 Z" fill="'+blue+'" opacity=".75"/>'+text(142,95,"100 mL")+text(485,140,"100 mL");caption="The liquid takes different shapes while its volume stays approximately the same if none spills."}
  else{for(let i=0;i<28;i++)art+=dot(87+(i%6)*20,120+Math.floor(i/6)*18,7,gold);for(let i=0;i<28;i++)art+=dot(410+(i%9)*18,158+Math.floor(i/9)*15,6,gold,'class="sciFlow"');caption="The individual grains are solid, even though a collection of grains can pour."}
  art+=arrow(225,125,375,125);
 }else{
  const solid=scene==="solid",liquid=scene==="liquid",change=["melt","freeze","cycle"].includes(scene);
  if(solid||liquid){art=rect(182,40,276,184,"#fff")+particles(255,85,solid?"solid":"liquid")+text(320,250,solid?"Solid: close, fixed positions":"Liquid: close, moving past one another");caption=solid?"Particles vibrate around fixed positions.":"Liquid particles move past one another."}
  else{art=rect(40,48,230,175,"#fff")+rect(370,48,230,175,"#fff")+particles(91,85,"solid")+particles(421,85,"liquid")+text(155,34,"Solid")+text(485,34,"Liquid");if(scene==="freeze")art+=arrow(365,137,275,137,blue)+text(320,190,"Cooling",14);else{art+=arrow(275,120,365,120,red)+text(320,100,change?"Heating":"Compare",14);if(scene==="cycle")art+=arrow(365,165,275,165,blue)+text(320,195,"Cooling",14)}caption=change?"Melting and solidifying change particle arrangement and movement, not the substance.":"Particles in solids and liquids are close together, but their movement differs."}
 }
 const label=u.title+" — "+caption;
 return scienceCSS+'<div class="sciArt"><svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(label)+'"><defs><marker id="sciTip" markerWidth="9" markerHeight="9" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#b85c42"/></marker></defs>'+art+'</svg><p class="sciCaption">'+esc(caption)+'</p></div><div class="sciControls"><button type="button" class="secondary" data-science-pause>Pause animation</button><button type="button" class="secondary" data-science-replay>Replay</button></div>';
}
earlyMarkup=function(d,s,heading){
 if(!d.science)return originalEarlyMarkup(d,s,heading);
 const u=d.source;
 if(s.type==="intro")return '<p class="eyebrow">'+esc(d.term)+' · Science · Lesson '+d.number+'</p><h1>'+esc(u.title)+'</h1><p class="goal"><strong>Learning objective</strong><br>'+esc(u.goal)+'</p>'+scienceArt(d)+'<p>Watch, discuss and investigate. Use Next to begin.</p>';
 if(s.type==="scienceWonder")return heading+scienceArt(d,0)+'<div class="notice"><strong>Discuss</strong><p>Describe what you can see. What might explain it? What would you like to investigate?</p></div>';
 if(s.type==="scienceModel")return heading+scienceArt(d,s.phase)+'<p class="conceptText">'+esc(s.phase===0?u.lesson:s.phase===1?u.example:u.goal)+'</p>'+(s.phase===2?'<p>Explain the model to a partner. Identify one feature that represents the real world and one limitation.</p>':'');
 if(s.type==="scienceExample")return heading+'<div class="notice"><strong>Read the example</strong><p>'+esc(u.example)+'</p></div><div class="worked"><div class="step current"><b>1</b><span>'+esc(u.lesson)+'</span></div><div class="step"><b>2</b><span>Connect the scientific idea to the example. Explain what happens and why.</span></div></div>';
 if(s.type==="scienceInvestigate")return heading+'<div class="notice"><strong>Practical idea</strong><p>'+esc(u.investigation)+'</p></div><div class="sciSteps"><article><b>Predict</b>What do you expect to observe?</article><article><b>Observe</b>What will you look for or measure?</article><article><b>Record</b>Draw, label or make a table.</article></div><p>Ask an adult before any practical work. If materials are unavailable, discuss a prediction instead.</p>';
 if(s.type==="scienceEvidence")return heading+'<div class="sciSteps"><article><b>Prediction</b>What do you think will happen?</article><article><b>Observation</b>What actually happened, or what does the model show?</article><article><b>Explanation</b>Use a scientific idea to explain it.</article></div><div class="notice"><strong>Be a careful scientist</strong><p>Never invent results. Label simulated data as model results. Explain one limitation.</p></div>';
 return originalEarlyMarkup(d,s,heading);
};
wireEarly=function(root,d,s){
 originalWireEarly(root,d,s);if(!d.science)return;
 const art=root.querySelector(".sciArt"),pause=root.querySelector("[data-science-pause]"),replay=root.querySelector("[data-science-replay]");
 if(!art)return;
 if(pause)pause.onclick=()=>{const paused=art.classList.toggle("paused");pause.textContent=paused?"Resume animation":"Pause animation";pause.setAttribute("aria-pressed",String(paused))};
 if(replay)replay.onclick=()=>{const svg=art.querySelector("svg");if(svg)svg.replaceWith(svg.cloneNode(true));art.classList.remove("paused");if(pause){pause.textContent="Pause animation";pause.setAttribute("aria-pressed","false")}};
};
