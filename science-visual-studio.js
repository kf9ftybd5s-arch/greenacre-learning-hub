"use strict";
// Science-only visual learning studio. Original vectors and teacher-controlled stages.
function scienceStudioFrame(d,step){
 const u=d.source,id=u.id,ink="#21483e",green="#3c9575",light="#dcefe5",blue="#529bd0",pale="#dceefb",gold="#efbb58",red="#ce6652",grey="#8497a1",white="#fff";
 const E=v=>esc(String(v)),t=(x,y,v,size=20,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${c}">${E(v)}</text>`,r=(x,y,w,h,c=white,rx=10,ex="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${ink}" stroke-width="2" ${ex}/>`,c=(x,y,rad,fill=gold,ex="")=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" stroke="${ink}" stroke-width="2" ${ex}/>`,l=(x,y,X,Y,col=ink,w=4,ex="")=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`,p=(path,fill="none",stroke=ink,w=3,ex="")=>`<path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`,arrow=(x,y,X,Y,col=red)=>l(x,y,X,Y,col,5,`class="s14flow" marker-end="url(#s14arrow)"`),g=(s,ex="")=>`<g ${ex}>${s}</g>`,appear=(s,i=0)=>g(s,`class="s14reveal" style="--s14delay:${i*110}ms"`),tag=(x,y,txt)=>r(x-84,y-24,168,36,white,12)+t(x,y,txt,15);
 const bone=(x,y,X,Y)=>l(x,y,X,Y,ink,15)+l(x,y,X,Y,"#fff7df",10);
 const panel=(x,y,w,h,title,fill=white)=>r(x,y,w,h,fill,16)+t(x+w/2,y+32,title,19);
 const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
 const particle=(x,y,i,m,fill=blue,rad=8)=>c(x,y,rad,fill,`class="${m==="solid"?"s14vibrate":m==="liquid"?"s14liquid":""}" style="--s14delay:-${(i%7)*.17}s"`);
 const pack=(x,y,mode,fill=blue)=>{
  if(mode==="solid")return arr(24,i=>particle(x+i%6*19,y+Math.floor(i/6)*19,i,"solid",fill,7));
  // Four particles exchange neighbouring positions in each small group. A schematic, not molecular dynamics.
  return arr(6,i=>{const cx=x+11+(i%3)*43,cy=y+11+Math.floor(i/3)*43;
   return g(arr(4,j=>c(cx+(j%2?10:-10),cy+(j>=2?10:-10),6,fill)),`class="s14exchange" style="transform-origin:${cx}px ${cy}px;--s14delay:-${i*.37}s"`);
  });
 };
 const vessel=(x,y,w,h,depth,fill=blue)=>p(`M${x} ${y} L${x+9} ${y+h} H${x+w-9} L${x+w} ${y}`,"none",ink,3)+p(`M${x+9} ${y+h-depth} H${x+w-9} V${y+h-2} H${x+9} Z`,fill,"none",0);
 const skeleton=()=>{
  let s=c(320,55,34,"#fff7df")+c(308,52,4,ink)+c(332,52,4,ink)+l(310,71,330,71,ink,3)+bone(320,88,320,185)+bone(278,108,362,108)+bone(278,108,247,166)+bone(247,166,226,216)+bone(362,108,393,166)+bone(393,166,414,216)+p("M289 176 Q320 198 351 176 L344 205 Q320 222 296 205 Z","#fff7df",ink,3)+bone(302,205,282,259)+bone(282,259,274,307)+bone(338,205,358,259)+bone(358,259,366,307);
  for(let i=0;i<5;i++)s+=p(`M320 ${105+i*12} Q267 ${100+i*12} 282 ${124+i*12} M320 ${105+i*12} Q373 ${100+i*12} 358 ${124+i*12}`,"none",ink,4);
  return s;
 };
 const label=(x,y,X,Y,v)=>l(x,y,X,Y,grey,2)+t(x+(x<X?-54:54),y-7,v,16);
 const hand=(x,y)=>g(p("M-54 41 L-54 -5 Q-54 -15 -44 -15 L-33 0 V-52 Q-33 -64 -23 -64 Q-13 -64 -13 -52 V-14 V-70 Q-13 -81 -3 -81 Q7 -81 7 -70 V-15 V-60 Q7 -71 17 -71 Q27 -71 27 -60 V-10 V-40 Q27 -52 37 -52 Q47 -52 47 -40 V18 Q47 64 10 72 H-18 Q-44 72 -54 41Z","#f4d6ad",ink,3),`transform="translate(${x} ${y})"`);
 const cup=(x,y,covered=false)=>vessel(x,y,130,132,83,"#f0b178")+(covered?r(x+4,y+48,122,66,"#8ebca8",5):"");
 let art="",caption="",prompt="";
 const stage=(a,b,c)=>[a,b,c][step];
 switch(id){
 case "science1-1":case "science1-2":case "science1-3":{
  if(id==="science1-1"&&step===0)art=g(p("M320 19 A35 35 0 1 0 320 89 A35 35 0 1 0 320 19 M278 105 Q320 90 362 105 L413 215 L387 227 L352 166 L352 211 L382 307 L351 312 L320 235 L289 312 L258 307 L288 211 V166 L253 227 L227 215 Z","#c9ded4",green,3))+t(320,343,"A framework inside the body",21);
  else{art=skeleton();
   if(id==="science1-3"){if(step>=1)art+=appear(c(320,55,22,gold)+p("M307 135 C288 112 280 148 320 168 C360 148 352 112 333 135 Q320 143 307 135",red,ink,2),1);if(step===2)art+=label(165,55,286,55,"Skull")+label(455,143,357,143,"Ribs");}
   else {art+=appear(label(168,53,283,53,"Skull")+label(170,130,280,130,"Ribs")+label(450,165,327,165,"Spine"),0);if(step>=1)art+=appear(label(165,164,266,133,"Humerus"),1);if(step===2)art+=appear(label(455,201,348,201,"Pelvis")+label(450,242,348,240,"Femur"),2);}
  }
  caption=id==="science1-3"?stage("Bones provide firm support.","The skull surrounds the brain; the rib cage protects organs in the chest.","Protection is not perfect: bones and organs can still be injured."):id==="science1-2"?stage("Locate the bones in the head and chest.","Find the humerus and spine.","Name the pelvis and femur."):stage("Look at the shape of the body.","The skeleton is a framework of bones.","Bones support the body and help it move.");
  prompt=id==="science1-3"?"Which bones protect the brain and heart?":id==="science1-2"?"Point to and name three bones.":"How does a skeleton help us stand?";break;}
 case "science1-4":case "science1-5":case "science1-6":{
  const angle=step===0?0:step===1?-52:-95;
  if(id==="science1-4"){
   art=panel(24,24,285,290,"Elbow · hinge")+panel(331,24,285,290,"Shoulder · ball and socket")+bone(145,78,145,174)+c(145,174,12,gold)+g(bone(145,174,145,264),`class="s14joint" style="--s14angle:${angle}deg;transform-origin:145px 174px"`)+c(470,150,28,light)+c(470,150,13,gold)+g(bone(470,150,470,248),`class="s14joint" style="--s14angle:${step===2?-115:angle}deg;transform-origin:470px 150px"`)+p("M423 154 A50 50 0 0 1 501 110","none",blue,3,'stroke-dasharray="6 6"');
   caption=stage("Both are joints, but their movements differ.","The elbow mainly bends and straightens.","The shoulder can move in more directions.");
  }else if(id==="science1-5"){
   art=bone(320,55,320,175)+c(320,175,13,gold)+g(bone(320,175,320,285),`class="s14joint" style="--s14angle:${angle}deg;transform-origin:320px 175px"`)+p(step===1?"M303 68 Q266 108 301 140 L313 140 Q290 106 313 68 Z":"M303 65 Q285 110 301 166 L313 166 Q301 110 313 65 Z",red,ink,2)+p(step===2?"M329 68 Q366 108 339 140 L326 140 Q348 106 326 68 Z":"M329 65 Q348 110 339 166 L326 166 Q338 110 326 65 Z",blue,ink,2)+label(165,105,290,105,"Biceps")+label(466,105,344,105,"Triceps");
   if(step===2)art=g(art,'')+t(320,330,"Straightening: triceps contracts",18);
   if(step===2)art=art.replace(`--s14angle:${angle}deg`,`--s14angle:0deg`);
   caption=stage("Muscles attach to bones and pull.","Bending: the biceps contracts and the triceps relaxes.","Straightening: the triceps contracts and the biceps relaxes.");
  }else{
   art=r(280,48,80,126,"#efd9a9",6)+c(320,174,12,grey)+g(r(280,174,80,126,"#efd9a9",6),`class="s14joint" style="--s14angle:${angle}deg;transform-origin:320px 174px"`)+p(`M270 54 Q190 100 ${step===0?280:step===1?346:440} ${step===0?276:step===1?236:167}`,"none",red,4)+arrow(240,100,240,61)+t(170,45,"Pull string",17)+label(450,174,333,174,"Hinge");
   caption=stage("A card hinge models a joint.","Pull the string to bend the card.","The model lacks real muscles, tendons and bone.");
  }
  prompt=id==="science1-5"?"Why do muscles work in opposing pairs?":"How is this model similar to and different from a real joint?";break;}
 case "science1-7":case "science1-8":{
  const fish=(x,y)=>g(p("M-90 0 Q-32 -55 65 0 Q-32 55 -90 0 L-123 -29 V29 Z",pale,ink,3)+c(42,-8,4,ink)+(step>0?bone(-82,0,50,0)+arr(5,i=>l(-61+i*20,0,-70+i*20,-20,grey,3)+l(-61+i*20,0,-70+i*20,20,grey,3)):""),`transform="translate(${x} ${y})"`);
  const crab=(x,y)=>g(c(0,0,40,gold)+arr(4,i=>l(-34,-21+i*15,-65,-35+i*24,ink,6)+l(34,-21+i*15,65,-35+i*24,ink,6))+c(-14,-36,5,ink)+c(14,-36,5,ink),`transform="translate(${x} ${y})"`);
  art=panel(24,24,285,275,step===0?"Animal A":"Vertebrate",light)+panel(331,24,285,275,step===0?"Animal B":"Invertebrate","#fff5df")+fish(175,155)+crab(475,155)+t(166,266,"Fish",20)+t(474,266,"Crab",20);
  if(step===2)art+=tag(166,327,"Backbone inside")+tag(474,327,"Exoskeleton");
  caption=id==="science1-7"?stage("Look closely at these animals.","Vertebrates have a backbone; invertebrates do not.","Not all invertebrates have a hard external skeleton."):stage("Compare the fish and crab.","The fish has a backbone inside; the crab has a hard external skeleton.","Different support structures help animals survive and move.");
  prompt="Would an earthworm have a backbone? Explain.";break;}
 case "science1-9":{
  art=panel(25,24,185,282,"Medicine")+panel(228,24,185,282,"Ask an adult")+panel(431,24,185,282,"Follow directions")+r(85,94,65,122,pale,12)+r(94,74,47,25,grey,5)+t(117,167,"Rx",23)+c(320,112,26,gold)+p("M274 210 Q320 136 366 210 Z",light,ink,3)+r(486,92,80,118,white,5)+arr(4,i=>l(499,121+i*21,551,121+i*21,green,3));
  if(step>=1)art+=arrow(192,163,225,163);if(step===2)art+=arrow(396,163,428,163);
  caption=stage("Medicines can help when used correctly.","Only use medicine with a trusted adult's guidance.","Follow the instructions; never share medicines.");prompt="What should you do if you find medicine?";break;}
 case "science1-10":{
  art=hand(166,171)+hand(474,171)+t(166,40,"Paper hand A",20)+t(474,40,"Paper hand B",20)+arr(10,i=>c(139+i%3*22,127+Math.floor(i/3)*22,5,red));
  if(step===1)art+=arrow(230,170,402,170)+arr(6,i=>appear(c(452+i%3*22,139+Math.floor(i/3)*22,5,red),i));
  if(step===2)art+=arr(10,i=>c(445+i%4*19,118+Math.floor(i/4)*25,8,pale,'class="s14bubble"'))+t(474,293,"Soap + water",19);
  caption=stage("Coloured dots represent pretend germs.","Some germs can spread by touch.","Washing with soap and water helps remove germs.");prompt="Why does handwashing reduce the spread of some infections?";break;}
 case "science2-1":{
  art=panel(24,28,184,270,"Movement")+panel(228,28,184,270,"Light")+panel(432,28,184,270,"Sound")+c(70,194,30,pale)+c(160,194,30,pale)+p("M70 194 L112 133 L145 194 H70 L100 151 H150 L160 194","none",green,5)+l(112,133,131,122,ink,4)+c(320,145,36,gold,step>=1?'class="s14glow"':"")+r(305,181,30,34,grey,5)+p("M482 190 Q482 123 524 123 Q566 123 566 190 Z",gold,ink,3)+c(524,196,8,red);
  if(step===2)art+=arr(3,i=>p(`M${572+i*10} ${139-i*8} Q${590+i*10} 165 ${572+i*10} ${191+i*8}`,"none",blue,3,'class="s14wave"'));
  caption=stage("Recognise familiar objects.","Movement and light are evidence of energy transfers.","Sound and warming can also show energy changes.");prompt="What evidence of energy transfer can you see or hear?";break;}
 case "science2-2":case "science2-5":case "science2-9":{
  const battery=r(40,110,128,86,light,10)+r(168,137,13,32,grey,2)+t(103,161,"Battery",20)+t(103,225,"Chemical store",16);
  if(id==="science2-9"){
   art=panel(25,27,590,285,"A rolling ball slows on a surface")+l(60,222,580,222,grey,6)+c(step===0?122:step===1?320:490,190,30,gold,'class="s14ballIn"')+arrow(170,170,step===2?410:520,170,green);if(step>=1)art+=arrow(320,229,320,278,red)+t(320,303,"Warming and sound",17);caption=stage("A moving ball has a kinetic energy store.","Friction transfers energy to the surroundings.","Energy is conserved: it is not destroyed when the ball stops.");
  }else{
   art=battery+arrow(187,154,285,154,green);
   if(id==="science2-5"){art+=c(350,154,56,pale)+g(arr(3,i=>g(p("M350 154 Q390 110 400 148 Q390 169 350 154",green,ink,2),`transform="rotate(${i*120} 350 154)"`)),'class="s14fan" style="transform-origin:350px 154px"')+c(350,154,7,grey)+t(350,225,"Fan",17)}
   else art+=c(350,142,39,gold,step>0?'class="s14glow"':"")+r(334,181,32,34,grey,5)+t(350,240,"Lamp",17);
   if(step>=1)art+=t(235,120,"Electrically",14);if(step===2)art+=arrow(412,154,463,154)+r(467,92,148,128,"#fff5df",12)+t(541,128,id==="science2-5"?"Movement":"Light",17)+t(541,157,id==="science2-5"?"Sound":"Warming",16)+(id==="science2-5"?t(541,185,"Warming",16):"");
   caption=stage("A battery has a chemical energy store.","Energy is transferred electrically to the device.",id==="science2-5"?"Energy transfers to movement, sound and warming.":"Energy transfers by light and heating to the surroundings.");
  }
  prompt="Trace the energy transfers using the arrows.";break;}
 case "science2-3":case "science2-8":case "science2-10":{
  if(id==="science2-10"){
   art=panel(25,25,590,294,"Cooling in ten minutes · model data")+l(120,260,560,260)+l(120,78,120,260)+arr(6,i=>t(92,264-i*36,String(i*2),14)+l(113,260-i*36,120,260-i*36,grey,2))+t(86,63,"°C lost",14);
   if(step>=1)art+=appear(r(205,188,105,72,green,4)+t(257,179,"4°C",18)+t(257,290,"Cup A",17),0);
   if(step>=2)art+=appear(r(380,98,105,162,blue,4)+t(432,89,"9°C",18)+t(432,290,"Cup B",17),1);
   caption=stage("Compare the temperature decrease over the same time.","Cup A loses 4°C in this model dataset.","Cup B loses 9°C; the data suggest A insulates better if other conditions are equal.");
  }else{
   art=cup(100,99,id==="science2-8"&&step>=1)+t(165,70,id==="science2-8"&&step>=1?"Insulated cup":"Warm cup",19)+r(421,92,150,145,pale,16)+t(496,70,"Cooler air",19)+arr(id==="science2-8"?(step===0?3:1):(step===0?0:3),i=>arrow(240,127+i*34,410,127+i*34,red));
   caption=id==="science2-8"?stage("The warm cup transfers energy to cooler surroundings.","A sleeve reduces the rate of energy transfer.","Insulation slows cooling; it does not stop it."):stage("Compare a warm object and its cooler surroundings.","Energy naturally transfers from warmer to cooler objects.","The temperature difference tends to decrease.");
  }
  prompt=id==="science2-10"?"What conclusion does the model data support?":"Which direction does energy transfer by heating?";break;}
 case "science2-4":case "science2-6":{
  const h=id==="science2-6"?[55,110,165][step]:145,top=236-h;
  art=p(`M75 ${top} L350 236 H590`,"none",ink,7)+l(75,top,75,236,grey,2,'stroke-dasharray="6 6"')+t(125,287,"Ramp height",17)+l(350,272,590,272,grey,2)+t(470,304,"Travel distance",17)+c(76,top-18,16,gold,`class="${step>0?'s14roll':''}" style="--s14dx:274px;--s14dy:${h}px"`)+arrow(367,251,step===0?432:step===1?480:555,251,green);
  if(id==="science2-6")art+=tag(485,45,["Low · 20 cm","Medium · 40 cm","High · 60 cm"][step])+t(485,80,"Model results",14);
  caption=id==="science2-6"?stage("Change only ramp height; keep the ball and surface the same.","Repeat each run and measure from the ramp end.","These are illustrative model distances, not real measurements."):stage("A raised ball has a gravitational energy store.","As it rolls down, energy transfers to its kinetic store.","Some energy also transfers to the surroundings.");
  prompt=id==="science2-6"?"What should we keep the same to make the test fair?":"What energy changes as the ball rolls down?";break;}
 case "science2-7":{
  art=r(45,166,166,20,grey,3)+r(48,187,125,80,light,2)+p("M60 158 H316","none",red,8,step>=1?'class="s14ruler" style="transform-origin:170px 158px"':"")+t(168,52,"Ruler on desk",19);
  if(step>=1)art+=arrow(300,115,300,155,blue)+arrow(300,203,300,170,blue);
  if(step===2)art+=arr(4,i=>p(`M${350+i*48} ${117-i*11} Q${379+i*48} 163 ${350+i*48} ${209+i*11}`,"none",blue,4,`class="s14wave" style="--s14delay:${i*110}ms"`))+t(480,295,"Sound travels through air",18);
  caption=stage("The ruler is held against the desk.","A gently twanged ruler vibrates.","Vibrations transfer energy through nearby air as sound.");prompt="What happens to the sound when the ruler stops vibrating?";break;}
 case "science3-1":{
  const names=["Wood","Metal","Plastic"],fills=["#d8ad70","#c2d0d7","#81b9e7"];
  art=arr(3,i=>panel(20+i*207,30,190,270,names[i])+g(c(0,-24,27,fills[i])+r(-8,3,16,91,fills[i],7),`transform="translate(${115+i*207} 140)"`)+(step===2?t(115+i*207,269,["Grain","Shiny surface","Lightweight example"][i],15):""));
  caption=stage("All three objects are spoons.","They can be made from different materials.","Materials have properties that make them suitable for different uses.");prompt="Which is the object, and which words name materials?";break;}
 case "science3-2":{
  const colourIndices=step===0?[6,7,8,20,21,22]:step===1?[4,8,19,36,49,65]:[2,24,43,67,85,108];
  art=r(135,50,370,237,pale,8)+t(320,33,"Food colouring in still water",20)+arr(112,i=>{const col=i%14,row=Math.floor(i/14),x=160+col*24,y=78+row*27;return particle(x,y,i,"liquid",colourIndices.includes(i)?red:blue,9)});
  caption=stage("A drop of colouring is placed in still water.","Colouring particles spread as particles move.","The six red markers are spread through the water. The model is not to scale.");prompt="Why does the colour spread without stirring?";break;}
 case "science3-3":case "science3-4":{
  const mode=id==="science3-3"?"solid":"liquid";
  art=panel(25,27,280,284,mode==="solid"?"Ice cube":"Liquid water")+panel(335,27,280,284,"Particle model")+(mode==="solid"?p("M75 112 L180 85 L255 134 V232 L150 264 L75 210 Z","#dceefb",blue,3)+p("M75 112 L150 155 L255 134 M150 155 V264","none",blue,3):(step===2?vessel(52,146,226,117,71,blue):vessel(83,88,160,175,104,blue)))+g(pack(413,116,mode),`transform="translate(0 0)"`)+t(475,276,"24 model particles",15);
  if(step===2)art+=mode==="solid"?t(165,294,"Keeps its own shape",15):t(165,294,"Takes container shape",15);
  caption=mode==="solid"?stage("A solid keeps its own shape.","Particles are closely packed and vibrate around fixed positions.","They do not move freely past one another in a solid."):stage("A liquid flows and changes shape.","Liquid particles are close together but can move past one another.","A liquid takes the shape of its container while keeping approximately the same volume. The moving-particle model is simplified.");
  prompt=mode==="solid"?"Are particles in a solid completely still?":"How can a liquid flow if its particles are close together?";break;}
 case "science3-5":case "science3-6":{
  const grain=id==="science3-6",x=step===0?105:380;
  art=vessel(95,64,140,214,grain?0:step===0?140:0,blue)+vessel(365,150,230,128,grain?0:step===2?84:0,blue)+t(165,42,"Tall container",19)+t(480,128,"Wide container",19);
  if(grain){const dots=(xx,yy,cols)=>arr(24,i=>c(xx+i%cols*16,yy+Math.floor(i/cols)*16,6,gold));art+=step===0?dots(124,193,6):step===1?dots(275,112,6):dots(390,230,12)}
  if(step===1)art+=arrow(240,135,360,170)+(!grain?p("M236 133 Q305 132 367 202","none",blue,9,'class="s14flow"'):"");
  if(!grain)art+=t(320,315,"100 mL transferred · model not to scale",18);
  if(grain&&step===2)art+=t(320,315,"24 grains · each grain stays solid",18);
  caption=grain?stage("Rice grains are individual solids.","A collection of grains can pour.","Each grain keeps its own shape; pouring alone does not make a material a liquid."):stage("Start with 100 mL of water.","Pour it into a different container without spilling.","The shape changes; the volume remains 100 mL.");
  prompt=grain?"Why is rice not a liquid even though it pours?":"What changes and what stays the same?";break;}
 case "science3-7":case "science3-8":case "science3-9":case "science3-10":{
  const freezing=id==="science3-8",cycle=id==="science3-10",test=id==="science3-9";
  if(test){
   const ice=(xx)=>p(`M${xx} 153 L${xx+54} 128 L${xx+108} 153 V211 L${xx+54} 235 L${xx} 211 Z`,pale,blue,3)+p(`M${xx} 153 L${xx+54} 178 L${xx+108} 153 M${xx+54} 178 V235`,"none",blue,3);const puddle=xx=>p(`M${xx-12} 209 Q${xx+15} 174 ${xx+45} 197 Q${xx+87} 165 ${xx+118} 208 Q${xx+130} 230 ${xx+53} 235 Q${xx-22} 233 ${xx-12} 209 Z`,pale,blue,3);
   art=panel(26,25,588,286,"Equal ice cubes · model comparison")+t(176,95,"Warmer room",18)+t(464,95,"Cooler room",18)+(step===0?ice(122):puddle(122))+(step===2?puddle(410):ice(410));
   if(step>=1)art+=t(176,258,"8 minutes",22);if(step===2)art+=t(464,258,"15 minutes",22);
   caption=stage("Start with equal ice cubes in identical dishes.","Model result: the warmer room cube melts in 8 minutes.","Model result: the cooler room cube melts in 15 minutes. Measure actual times in your test.");prompt="Which variable is changed, and what must stay the same?";break;
  }
  const phase=cycle?[false,true,false][step]:freezing?[true,true,false][step]:[false,false,true][step];
  art=panel(25,25,280,290,"What we observe")+panel(335,25,280,290,"Particle model");
  if(phase)art+=vessel(82,104,165,150,74,blue);
  else art+=p("M82 122 L175 92 L246 139 V226 L155 256 L82 210 Z",pale,blue,3)+p("M82 122 L155 163 L246 139 M155 163 V256","none",blue,3);
  art+=pack(427,128,phase?"liquid":"solid",blue)+t(475,274,"Same 24 particles",16);
  if(step===1)art+=t(320,343,freezing?"Energy transfers out by heating":"Energy transfers in by heating",17,freezing?blue:red);
  if(step===2&&cycle)art+=t(165,293,"Frozen again",17);
  caption=freezing?stage("Liquid water begins with closely packed moving particles.","Energy transfers to cooler surroundings.","Water solidifies; particles vibrate around fixed positions."):cycle?stage("Start with solid ice.","Heating melts the ice into liquid water.","Cooling can freeze the same water again."):stage("Start with solid ice.","Energy transfers into the ice from warmer surroundings.","Melting produces liquid water: the substance is still water.");
  prompt=cycle?"Why is melting and freezing a reversible change?":freezing?"What happens to particle movement as water freezes?":"Does melting create a new substance?";break;}
 default:throw Error("Missing science studio model: "+id);
 }
 return {art,caption,prompt};
}
function scienceStudioArt(d,step=0){
 const f=scienceStudioFrame(d,step);
 return `<svg viewBox="0 0 640 355" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(d.title+" — "+f.caption)}"><defs><marker id="s14arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#546e65"/></marker></defs>${f.art}</svg>`;
}
function scienceStudioModel(d,initial=0,question=false){
 const f=scienceStudioFrame(d,initial);
 return `<section class="s14studio" data-s14-step="${initial}" data-s14-question="${question?'yes':'no'}"><div class="s14top"><span>SCIENCE VISUAL LAB</span><span data-s14-count>Step ${initial+1} / 3</span></div><div class="s14canvas">${scienceStudioArt(d,initial)}</div><div class="s14caption" data-s14-caption aria-live="polite">${esc(question?"Look at the model. What do you notice?":f.caption)}</div><div class="s14controls"><button type="button" class="secondary" data-s14-prev ${initial===0?"disabled":""}>← Previous step</button><button type="button" class="primary" data-s14-next ${initial===2?"disabled":""}>Next step →</button><button type="button" class="secondary" data-s14-pause aria-pressed="false">Pause motion</button><button type="button" class="secondary" data-s14-replay>↻ Replay</button></div>${question?"":`<div class="s14think"><strong>Whiteboard challenge</strong><span>${esc(f.prompt)}</span></div>`}</section>`;
}
function wireScienceStudio(root,d){
 const el=root.querySelector(".s14studio");if(!el)return;
 let step=Number(el.dataset.s14Step),paused=false;
 const canvas=el.querySelector(".s14canvas"),caption=el.querySelector("[data-s14-caption]"),count=el.querySelector("[data-s14-count]"),prev=el.querySelector("[data-s14-prev]"),next=el.querySelector("[data-s14-next]"),pause=el.querySelector("[data-s14-pause]"),replay=el.querySelector("[data-s14-replay]");
 const update=()=>{el.dataset.s14Step=String(step);canvas.innerHTML=scienceStudioArt(d,step);caption.textContent=scienceStudioFrame(d,step).caption;count.textContent="Step "+(step+1)+" / 3";prev.disabled=step===0;next.disabled=step===2;el.classList.toggle("s14paused",paused);};
 prev.onclick=()=>{step=Math.max(0,step-1);update()};next.onclick=()=>{step=Math.min(2,step+1);update()};pause.onclick=()=>{paused=!paused;el.classList.toggle("s14paused",paused);pause.setAttribute("aria-pressed",String(paused));pause.textContent=paused?"Resume motion":"Pause motion"};replay.onclick=()=>{paused=false;pause.setAttribute("aria-pressed","false");pause.textContent="Pause motion";update()};
}
const s14OldMarkup=earlyMarkup,s14OldWire=wireEarly;
earlyMarkup=function(d,s,heading){
 if(!d.science)return s14OldMarkup(d,s,heading);
 const u=d.source;
 if(s.type==="intro")return '<p class="eyebrow">'+esc(d.term)+' · Science · Lesson '+d.number+'</p><h1>'+esc(u.title)+'</h1><p class="goal"><strong>Learning objective</strong><br>'+esc(u.goal)+'</p>'+scienceStudioModel(d,0,true);
 if(s.type==="scienceWonder")return heading+scienceStudioModel(d,0,true)+'<div class="notice"><strong>Think · Pair · Share</strong><p>Describe what you see. Predict what the next step will show.</p></div>';
 if(s.type==="scienceModel")return heading+scienceStudioModel(d,s.phase===0?0:s.phase===1?1:0)+'<p class="conceptText">'+esc(s.phase===0?u.lesson:s.phase===1?u.example:u.goal)+'</p>'+(s.phase===2?'<p>Explain the model to a partner. What is one limitation?</p>':'');
 if(s.type==="scienceExample")return heading+scienceStudioModel(d,1)+'<div class="notice"><strong>Worked example</strong><p>'+esc(u.example)+'</p></div>';
 if(s.type==="scienceEvidence")return heading+scienceStudioModel(d,0,true)+'<div class="sciSteps"><article><b>Predict</b>Write your prediction before advancing.</article><article><b>Observe</b>Describe what changes.</article><article><b>Explain</b>Use scientific vocabulary. Model observations are not measured results.</article></div>';
 const original=s14OldMarkup(d,s,heading);return original;
};
wireEarly=function(root,d,s){
 root.classList.remove("s14science");
 s14OldWire(root,d,s);if(!d.science)return;
 root.classList.add("s14science");wireScienceStudio(root,d);
};
