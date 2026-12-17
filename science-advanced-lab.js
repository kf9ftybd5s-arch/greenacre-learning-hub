"use strict";
// Phase 14B: adjustable science-only teaching models; illustrative, not measured.
function s14bSpec(id){
 const m={
 "science1-4":["joint","Joint angle","Bend the elbow","Degrees",0,120,10,60,"How does the elbow move compared with the shoulder?"],
 "science1-5":["muscle","Opposing muscles","Bend the elbow","Degrees",0,110,10,70,"Which muscle contracts as the arm bends?"],
 "science1-6":["joint","Card hinge model","Pull the model joint","Degrees",0,120,10,60,"What does the hinge represent? What is missing?"],
 "science1-10":["germs","Handwashing model","Washing steps","",1,3,1,2,"Why does washing with soap reduce the spread of some germs?"],
 "science2-4":["ramp","Rolling ball","Ramp height","Model cm",10,60,5,30,"Predict how changing the height affects movement."],
 "science2-5":["fan","Battery-powered fan","Power setting","",0,3,1,2,"Where is energy transferred when the fan runs?"],
 "science2-6":["ramp","Fair-test ramp","Ramp height","Model cm",10,60,5,30,"What must stay the same when comparing heights?"],
 "science2-7":["sound","Vibration explorer","Vibration frequency","Model Hz",1,5,1,3,"How does changing frequency affect the vibration?"],
 "science2-8":["cooling","Insulation comparison","Insulation level","",0,3,1,2,"Which cup cools more slowly? Why?"],
 "science2-9":["ramp","Energy conservation","Ramp height","Model cm",10,60,5,30,"Where does energy transfer when the ball stops?"],
 "science2-10":["cooling","Cooling investigation","Insulation level","",0,3,1,2,"What evidence supports your conclusion?"],
 "science3-2":["diffusion","Colour spreading","Particle motion","",1,3,1,2,"Why can colouring spread without stirring?"],
 "science3-3":["solid","Solid particle model","Vibration level","",1,3,1,2,"Do the particles leave their fixed positions?"],
 "science3-4":["liquid","Liquid particle model","Movement level","",1,3,1,2,"How do liquid particles move past one another?"],
 "science3-5":["pour","Volume and shape","Receiving container width","Model units",100,220,20,180,"What stays the same when water is poured?"],
 "science3-6":["grains","Grains and pouring","Receiving container width","Model units",100,220,20,180,"Why is a grain still a solid?"],
 "science3-7":["phase","Melting ice","Heating rate","",1,3,1,2,"Is a new substance formed as ice melts?"],
 "science3-8":["freeze","Freezing water","Cooling rate","",1,3,1,2,"What happens to the arrangement and movement of particles?"],
 "science3-9":["phase","Melting-rate model","Heating rate","",1,3,1,2,"How would we make a real melting investigation fair?"],
 "science3-10":["cycle","Reversible changes","Transfer rate","",1,3,1,2,"Can the same water be frozen again?"]
 };const a=m[id];if(!a)return null;const [kind,title,label,unit,min,max,step,initial,prompt]=a;return {kind,title,label,unit,min,max,step,initial,prompt};
}
function s14bFrame(d,value,progress){
 const spec=s14bSpec(d.id),k=spec.kind,v=Math.max(spec.min,Math.min(spec.max,Number(value))),z=Math.max(0,Math.min(1,progress)),ink="#213e39",blue="#327fb2",teal="#2c947e",gold="#e6a63c",red="#bd5445",pale="#d9edf9",green="#d9eee3",grey="#6b8590";
 const tx=(x,y,s,size=18,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${color}">${esc(String(s))}</text>`;
 const rect=(x,y,w,h,fill="#fff",rx=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${ink}" stroke-width="2"/>`;
 const line=(x,y,X,Y,col=ink,w=3,extra="")=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
 const circle=(x,y,r,fill="url(#bBlue)")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="1.5"/>`;
 const path=(a,fill="none",stroke=ink,w=3)=>`<path d="${a}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
 const arrow=(x,y,X,Y,col=red)=>line(x,y,X,Y,col,4,'marker-end="url(#bArrow)"');
 const panel=(x,y,w,h,title)=>rect(x,y,w,h,"#ffffff",14)+tx(x+w/2,y+30,title,19);
 const bone=(x,y,X,Y)=>line(x,y,X,Y,ink,17)+line(x,y,X,Y,"url(#bBone)",12);
 const ease=x=>x*x*(3-2*x);
 let art="",caption="",result="";
 if(k==="joint"||k==="muscle"){
  const a=v*ease(z)*Math.PI/180,X=320+118*Math.sin(a),Y=169+118*Math.cos(a);
  if(d.id==="science1-6"){
   art=rect(288,42,64,127,"#e9c997",5)+`<g transform="rotate(${-v*ease(z)} 320 169)">${rect(288,169,64,118,"#e9c997",5)}</g>`+circle(320,169,10,gold)+path(`M284 60 Q200 100 ${X-20} ${Y-20}`,"none",red,4)+arrow(216,105,216,62)+tx(165,45,"String pull",18);
   caption="The card and hinge represent bones and a joint. The string represents a pull, not a real muscle.";
  }else{
   art=bone(320,42,320,169)+bone(320,169,X,Y)+circle(320,169,11,gold);
   if(k==="muscle"){const b=13+18*Math.sin(a/2),end=158-22*Math.sin(a/2);art+=path(`M305 52 Q${305-b} 100 305 ${end} L315 ${end} Q${315-b*.5} 100 315 52 Z`,"url(#bRed)",ink,2)+path(`M333 52 Q${352-10*Math.sin(a/2)} 108 333 160 L324 160 Q337 108 324 52 Z`,"url(#bBlue)",ink,2)+line(310,end,X*.22+320*.78,Y*.22+169*.78,red,3)+line(329,160,X*.13+320*.87,Y*.13+169*.87,blue,3)+tx(166,94,"Biceps",20,red)+line(209,100,280,100,red,2)+tx(479,94,"Triceps",20,blue)+line(430,100,350,100,blue,2);}
   caption=k==="muscle"?"During elbow bending, the biceps contracts and the triceps relaxes. Muscles pull through tendons.":"The elbow acts mainly as a hinge. This simplified model shows bending from a straight arm.";
  }
  art+=tx(320,330,`${Math.round(v*ease(z))}° from straight`,21);result=`Target bend: ${v}°.`;
 }else if(k==="ramp"){
  const top=226-v*2.8,startX=76,endX=352,dist=v*1.6,track=276+dist,travel=track*z;
  const x=startX+travel,y=travel<=276?top+(226-top)*travel/276:226;
  art=path(`M76 ${top} L352 226 H599`,"none",ink,7)+path(`M76 ${top} V226 H352 Z`,"url(#bWood)",grey,2)+line(59,top,59,226,grey,2,'stroke-dasharray="5 5"')+tx(118,top-23,`${v} cm`,18)+circle(x,y-17,16,"url(#bGold)")+line(352,262,592,262,grey,2)+arr(9,i=>line(352+i*25,258,352+i*25,268,grey,2))+tx(471,291,"Distance from ramp end",17)+tx(320,327,"Illustrative model · not measured distance",17);
  caption="The same ball and surface are used. A higher starting position gives a larger gravitational energy store. Friction transfers energy to the surroundings.";
  result=z===1?`Illustrative distance: ${Math.round(dist)} model cm. Test real distances separately.`:"Predict the effect of height before releasing the ball.";
 }else if(k==="fan"){
  const a=z*360*v*2;art=panel(23,35,190,265,"Battery")+panel(229,35,388,265,"Fan and surroundings")+rect(61,112,105,79,"url(#bGreen)",8)+rect(166,134,10,33,grey,3)+tx(113,157,"+",25)+tx(118,240,"Chemical store",16)+arrow(184,150,259,150,teal)+circle(420,153,66,"#e5f4fb")+`<g transform="rotate(${a} 420 153)">${arr(3,i=>`<g transform="rotate(${i*120} 420 153)">${path("M420 153 Q463 100 475 148 Q468 176 420 153","url(#bGreen)",ink,2)}</g>`)}</g>`+circle(420,153,8,grey)+tx(420,252,v===0?"Off":"Movement · sound · warming",16);
  caption="A battery transfers energy electrically to a motor. The surroundings receive energy through movement, sound and heating.";result=v===0?"Switch off: no powered rotation.":`Illustrative power setting ${v}; not a measured electrical output.`;
 }else if(k==="sound"){
  const f=v,amp=8,theta=z*Math.PI*2*f*3,dy=Math.sin(theta)*amp;art=rect(38,184,190,16,"url(#bWood)",3)+rect(43,200,134,85,"#dce8df",3)+path(`M43 174 H222 Q272 174 327 ${174+dy}`,"none",red,8)+tx(145,55,"Vibrating ruler",20)+arr(6,i=>{const xx=355+i*40;return path(`M${xx} ${127-i*5} Q${xx+19} 174 ${xx} ${221+i*5}`,"none",blue,3)})+tx(474,289,"Sound through air",18)+tx(320,326,`${f} Hz · slowed teaching model`,18);
  caption="Vibration frequency is the number of cycles per second. A higher frequency generally produces a higher pitch. The motion is deliberately slowed; it does not generate audio.";result=`Selected model frequency: ${f} cycles per second.`;
 }else if(k==="cooling"){
  const dropA=(2+2*(3-v))*z,dropB=8*z;
  art=panel(25,30,280,290,"Cup A · selected insulation")+panel(335,30,280,290,"Cup B · no insulation");
  for(let i=0;i<2;i++){const x=i?418:108,drop=i?dropB:dropA,temperature=40-drop;art+=rect(x,95,116,145,"#fff",8)+rect(x+5,134,106,99,"url(#bGold)",5);if(i===0&&v>0)art+=rect(x+1,154,114,64,"url(#bGreen)",5);art+=tx(x+58,267,temperature.toFixed(1)+"°C",22)+tx(x+58,293,i?"No sleeve":v?"Sleeve level "+v:"No sleeve",15);if(z>0)art+=arrow(x+120,137,x+149,137,red);}
  caption="Insulation slows energy transfer to cooler surroundings. Both cups start at the same temperature. These are simplified illustrative values, not experimentally measured or a heating instruction.";result=`Model elapsed time: ${(z*10).toFixed(1)} min. Temperature decreases: ${dropA.toFixed(1)}°C and ${dropB.toFixed(1)}°C.`;
 }else if(k==="germs"){
  const remaining=z===0?18:Math.round(18*(1-z*(v/3)*.85));
  const hand=(x,y)=>`<g transform="translate(${x} ${y})">${path("M-50 37 V-12 Q-50-26-38-20 L-27-4 V-54 Q-27-65-16-65 Q-5-65-5-54 V-13 V-66 Q-5-77 6-77 Q17-77 17-66 V-13 V-48 Q17-59 28-59 Q39-59 39-48 V-6 Q39-32 50-23 V15 Q50 65 12 69 H-14 Q-50 65-50 37 Z","#f2d2a6",ink,2)}</g>`;
  art=panel(25,26,280,290,"Before washing")+panel(335,26,280,290,"After model washing")+hand(165,175)+hand(475,175)+arr(18,i=>circle(140+i%4*14,141+Math.floor(i/4)*14,4,red))+arr(remaining,i=>circle(450+i%4*14,141+Math.floor(i/4)*14,4,red))+tx(165,294,"Pretend germs",16)+tx(475,294,"Soap + water",16);
  caption="Dots represent pretend germs, not living microbes. Washing with soap and water helps remove germs; the dot count is only an illustration.";result="This is not a measurement of handwashing effectiveness.";
 }else if(k==="solid"||k==="liquid"||k==="diffusion"){
  const solid=k==="solid",diff=k==="diffusion",n=diff?48:24,cols=diff?8:6;
  art=panel(25,26,590,290,diff?"Colour particles in water":solid?"Solid particles":"Liquid particles");
  const redIndices=new Set([0,1,8,9,16,17]);
  for(let i=0;i<n;i++){let col=i%cols,row=Math.floor(i/cols),xx=320+(col-(cols-1)/2)*31,yy=169+(row-(Math.ceil(n/cols)-1)/2)*31,colour=diff&&redIndices.has(i);
   if(solid){xx+=Math.sin(z*55*v+i*2)*v*.8;yy+=Math.cos(z*55*v+i)*v*.8;}
   else if(diff){const perm=(i*19)%n,amount=ease(Math.min(1,z*v/2));const px=320+(perm%cols-(cols-1)/2)*31,py=169+(Math.floor(perm/cols)-(Math.ceil(n/cols)-1)/2)*31;xx+=(px-xx)*amount;yy+=(py-yy)*amount;xx+=Math.sin(z*35+i)*2;yy+=Math.cos(z*30+i)*2;}
   else{const gx=Math.floor(col/2),gy=Math.floor(row/2),cx=320+(gx-1)*67,cy=169+(gy-.5)*67,ang=(col%2+(row%2)*2)*Math.PI/2+z*Math.PI*2*v*.8;xx=cx+14*Math.cos(ang);yy=cy+14*Math.sin(ang);}
   art+=circle(xx,yy,solid?11:diff?10:9,colour?"url(#bRed)":"url(#bBlue)");
  }
  caption=solid?"Solid particles vibrate around fixed positions; they do not travel freely.":diff?"Colour particles spread through water because particles move. The drawing shows schematic redistribution, not a molecular-dynamics calculation.":"Liquid particles are close together and can move past one another. Small groups exchange places in this simplified model.";
  result=diff?"The same six red markers remain throughout.":`The same ${n} model particles remain throughout.`;
 }else if(k==="pour"||k==="grains"){
  const w=v,amount=ease(z),area=9000,sourceDepth=area*(1-amount)/100,destDepth=area*amount/w;
  const sx=110,dx=460-w/2,base=265;
  art=tx(160,56,"Starting container",18)+tx(460,56,"Receiving container",18)+path(`M${sx} 87 V${base} H${sx+100} V87`,"none",ink,3)+path(`M${dx} 87 V${base} H${dx+w} V87`,"none",ink,3);
  if(k==="pour"){if(sourceDepth>0)art+=`<rect x="${sx+2}" y="${base-sourceDepth}" width="96" height="${sourceDepth}" fill="url(#bBlue)" opacity=".8"/>`;if(destDepth>0)art+=`<rect x="${dx+2}" y="${base-destDepth}" width="${w-4}" height="${destDepth}" fill="url(#bBlue)" opacity=".8"/>`;if(z>0&&z<1)art+=path("M212 110 Q295 92 342 158","none",blue,7);art+=tx(160,293,`${Math.round(100*(1-amount))} mL`,19)+tx(460,293,`${100-Math.round(100*(1-amount))} mL`,19);caption="Changing the container changes the liquid's shape, not its total volume if none spills. Cross-sectional areas are illustrative.";result="Total: 100 mL throughout the model.";}
  else{const moved=Math.round(24*amount),destCols=Math.floor((w-12)/15);art+=arr(24-moved,i=>circle(sx+10+i%6*15,base-9-Math.floor(i/6)*15,6,"url(#bGold)"))+arr(moved,i=>circle(dx+10+i%destCols*15,base-9-Math.floor(i/destCols)*15,6,"url(#bGold)"))+tx(160,293,`${24-moved} grains`,18)+tx(460,293,`${moved} grains`,18);caption="Individual grains keep their shape even though a group of grains can pour.";result="Total: 24 grains throughout the model.";}
 }else if(["phase","freeze","cycle"].includes(k)){
  const melt=k==="freeze"?1-ease(z):k==="cycle"?Math.sin(Math.PI*z)**2:ease(z),ice=1-melt;
  art=panel(25,26,280,290,"Visible change")+panel(335,26,280,290,"Particle model");
  if(melt>0.001)art+=`<ellipse cx="165" cy="243" rx="${74*Math.sqrt(melt)}" ry="${17*Math.sqrt(melt)}" fill="url(#bBlue)" opacity=".7" stroke="${blue}" stroke-width="2"/>`;
  if(ice>0.001){const size=100*Math.cbrt(ice),x=165-size/2,y=238-size;art+=path(`M${x} ${y} L${x+size*.58} ${y-size*.24} L${x+size} ${y+size*.06} V${y+size*.78} L${x+size*.48} ${y+size} L${x} ${y+size*.73} Z`,"url(#bIce)",blue,2)+path(`M${x} ${y} L${x+size*.48} ${y+size*.29} L${x+size} ${y+size*.06} M${x+size*.48} ${y+size*.29} V${y+size}`,"none",blue,2);}
  for(let i=0;i<24;i++){const col=i%6,row=Math.floor(i/6),gx=Math.floor(col/2),gy=Math.floor(row/2),cx=410+13+gx*52,cy=122+13+gy*52;const baseAngle=Math.atan2(row%2?13:-13,col%2?13:-13),a=baseAngle+z*10*melt,rad=13*Math.SQRT2-3*melt;const x=cx+rad*Math.cos(a)+Math.sin(z*44+i)*.8*(1-melt),y=cy+rad*Math.sin(a)+Math.cos(z*44+i)*.8*(1-melt);art+=circle(x,y,7,"url(#bBlue)");}
  art+=tx(475,277,"Same 24 markers",16)+tx(165,287,melt<.01?"Solid ice":melt>.99?"Liquid water":"Ice and liquid water",17);
  caption="Melting and freezing are changes of state. Water remains the same substance. The 24 markers are a simplified model; real particles are far smaller. Rate settings are qualitative, not temperatures.";
  result=k==="cycle"?(z<.5?"Heating stage":"Cooling stage"):(k==="freeze"?"Cooling stage":"Heating stage");
 }else throw Error("Unknown advanced model "+k);
 const defs=`<defs><linearGradient id="bBlue" x2="1" y2="1"><stop stop-color="#e1f5ff"/><stop offset="1" stop-color="#4295ce"/></linearGradient><linearGradient id="bRed" x2="1" y2="1"><stop stop-color="#ffd8c5"/><stop offset="1" stop-color="#cc5c49"/></linearGradient><linearGradient id="bGreen" x2="1" y2="1"><stop stop-color="#edf9e6"/><stop offset="1" stop-color="#78b999"/></linearGradient><linearGradient id="bGold" x2="1" y2="1"><stop stop-color="#fff4bc"/><stop offset="1" stop-color="#dfa23e"/></linearGradient><linearGradient id="bWood" x2="1" y2="1"><stop stop-color="#f3e7c9"/><stop offset="1" stop-color="#b99563"/></linearGradient><linearGradient id="bBone" x2="1" y2="1"><stop stop-color="#fffdf7"/><stop offset="1" stop-color="#ead8a9"/></linearGradient><linearGradient id="bIce" x2="1" y2="1"><stop stop-color="#faffff"/><stop offset=".55" stop-color="#c8e9fa"/><stop offset="1" stop-color="#7db8df"/></linearGradient><marker id="bArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7Z" fill="#536d62"/></marker></defs>`;
 return {svg:`<svg viewBox="0 0 640 350" role="img" aria-label="${esc(spec.title+" — "+caption)}" xmlns="http://www.w3.org/2000/svg">${defs}${art}</svg>`,caption,result};
}
function s14bDuration(spec,value){return ["phase","freeze","cycle","diffusion"].includes(spec.kind)?8000/(.65+value*.35):spec.kind==="sound"?4500:spec.kind==="fan"?5000:4500}
function s14bLab(d){
 const s=s14bSpec(d.id),f=s14bFrame(d,s.initial,0);
 return `<section class="s14bLab" data-s14b-lab><div class="s14bTop"><span>INTERACTIVE SCIENCE LAB</span><span>Predict · Test · Explain</span></div><h3>${esc(s.title)}</h3><div class="s14bPredict"><strong>Whiteboard prediction</strong><p>${esc(s.prompt)} Write or say your prediction before pressing Run.</p></div><div class="s14bCanvas">${f.svg}</div><label class="s14bVariable" for="s14b-variable">${esc(s.label)} <output data-s14b-value>${s.initial}${s.unit?" "+esc(s.unit):""}</output></label><input id="s14b-variable" data-s14b-variable type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.initial}"><div class="s14bScale"><span>${s.min}</span><span>${s.max}</span></div><div class="s14bControls"><button class="primary" type="button" data-s14b-run>▶ Run model</button><button class="secondary" type="button" data-s14b-pause disabled>Pause</button><button class="secondary" type="button" data-s14b-reset>↻ Reset</button></div><progress data-s14b-progress max="1" value="0" aria-label="Model progress"></progress><p class="s14bResult" data-s14b-result aria-live="polite">Ready. Change one setting, then run the model.</p><details class="s14bExplain"><summary>Reveal the scientific explanation</summary><p>${esc(f.caption)}</p></details><p class="s14bNote">Illustrative model, not measured experimental data. Real observations may differ.</p></section>`;
}
function s14bWire(root,d){
 const el=root.querySelector("[data-s14b-lab]");if(!el)return;
 const spec=s14bSpec(d.id),q=s=>el.querySelector(s),input=q("[data-s14b-variable]"),output=q("[data-s14b-value]"),canvas=q(".s14bCanvas"),run=q("[data-s14b-run]"),pause=q("[data-s14b-pause]"),reset=q("[data-s14b-reset]"),status=q("[data-s14b-result]"),progress=q("[data-s14b-progress]");
 let value=Number(input.value),z=0,raf=0,playing=false,last=null,lastPaint=0;
 const paint=()=>{canvas.innerHTML=s14bFrame(d,value,z).svg;progress.value=z;};
 const stop=()=>{playing=false;if(raf)cancelAnimationFrame(raf);raf=0;last=null;pause.disabled=true;run.disabled=false;};
 const finish=()=>{stop();status.textContent=s14bFrame(d,value,z).result;run.textContent="▶ Run again";};
 const tick=t=>{if(!el.isConnected){stop();return}if(!playing)return;if(last!==null)z=Math.min(1,z+(t-last)/s14bDuration(spec,value));last=t;if(t-lastPaint>45||z===1){paint();lastPaint=t;}if(z===1){finish();return}raf=requestAnimationFrame(tick)};
 const clear=()=>{stop();z=0;paint();status.textContent="Ready. Predict, then run the model.";run.textContent="▶ Run model";pause.textContent="Pause";};
 input.oninput=()=>{value=Number(input.value);output.textContent=value+(spec.unit?" "+spec.unit:"");clear();};
 run.onclick=()=>{if(z===1)z=0;stop();if(typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches){z=1;paint();finish();return}playing=true;run.disabled=true;pause.disabled=false;pause.textContent="Pause";status.textContent="Observe the model.";lastPaint=0;raf=requestAnimationFrame(tick)};
 pause.onclick=()=>{stop();run.textContent="▶ Resume";status.textContent="Paused. Describe what you notice.";};
 reset.onclick=()=>{input.value=String(spec.initial);value=spec.initial;output.textContent=value+(spec.unit?" "+spec.unit:"");clear();};
}
// Add depth to the existing original diagrams without altering their geometry or scientific labels.
const s14bOriginalArt=scienceStudioArt;
scienceStudioArt=function(d,step=0){
 const svg=s14bOriginalArt(d,step);
 const colours={"#ffc86b":"s14bGold","#ef856f":"s14bRed","#69a9e8":"s14bBlue","#50b8a0":"s14bTeal","#fffef2":"s14bBone","#e6f4ff":"s14bIce","#f4d6ad":"s14bSkin","#fff":"s14bPanel","#fff7df":"s14bBone","#dceefb":"s14bIce","#dcefe5":"s14bPanel","#efbb58":"s14bGold","#ce6652":"s14bRed","#529bd0":"s14bBlue","#3c9575":"s14bTeal","#efd9a9":"s14bBone"};
 const palette={s14bGold:["#fff2bb","#e3a345"],s14bRed:["#ffddd2","#d06a56"],s14bBlue:["#dbf2ff","#549bce"],s14bTeal:["#c9efdb","#429b7b"],s14bBone:["#fffefa","#e6d8b7"],s14bIce:["#faffff","#a5d7ed"],s14bSkin:["#ffe6c9","#dfb07e"],s14bPanel:["#ffffff","#f6fbf8"]};
 const defs=Object.entries(palette).map(([id,c])=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient>').join("");
 return svg.replace("</defs>",defs+"</defs>").replace(/<(?:rect|circle|ellipse|path)\b[^>]*>/g,tag=>tag.replace(/fill="([^"]+)"/,(m,fill)=>colours[fill]?'fill="url(#'+colours[fill]+')"':m));
};
const s14bOldMarkup=earlyMarkup,s14bOldWire=wireEarly;
earlyMarkup=function(d,s,heading){
 if(!d.science)return s14bOldMarkup(d,s,heading);
 const spec=s14bSpec(d.id),u=d.source;
 if(s.type==="intro"){
  const art=scienceStudioModel(d,0,true);
  return '<div class="s14bOpening"><div class="s14bKicker">GREENACRE SCIENCE · '+esc(d.term)+' · LESSON '+d.number+'</div><h1>'+esc(d.title)+'</h1><p class="s14bOpeningPrompt">Observe closely. What do you think is happening?</p>'+art+'<div class="s14bObjective"><strong>Today’s learning objective</strong><p>'+esc(u.goal)+'</p></div></div>';
 }
 if(spec&&s.type==="scienceModel"&&s.phase===2)return heading+s14bLab(d)+'<p class="s14bNote">Explain one thing this model represents accurately and one limitation.</p>';
 if(s.type==="scienceEvidence")return heading+(spec?s14bLab(d):scienceStudioModel(d,0,true))+'<div class="s14bEvidence"><div><b>01 · Predict</b><p>Write a prediction before running the model.</p></div><div><b>02 · Observe</b><p>Describe what changes and what stays the same.</p></div><div><b>03 · Explain</b><p>Use scientific vocabulary. Model results are not real measurements.</p></div></div>';
 if(s.type==="earlyChecklist")return heading+scienceStudioModel(d,2)+'<div class="s14bEvidence"><div><b>Recall</b><p>State the key scientific idea.</p></div><div><b>Explain</b><p>Explain what the model shows.</p></div><div><b>Evaluate</b><p>Identify one limitation.</p></div></div>';
 return s14bOldMarkup(d,s,heading);
};
wireEarly=function(root,d,s){s14bOldWire(root,d,s);if(d.science)s14bWire(root,d);};
