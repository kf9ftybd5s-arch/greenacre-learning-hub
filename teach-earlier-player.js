"use strict";
// Topic-specific, progressively revealed visual models for earlier-term presentations.
function earlySvg(body,label){return '<svg class="earlySvg" viewBox="0 0 640 280" role="img" aria-label="'+esc(label)+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>'}
function earlyText(x,y,t,size=21,color="#21453a"){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="'+size+'" font-weight="700">'+esc(t)+'</text>'}
function earlyRect(x,y,w,h,fill="#e5f2e7",stroke="#4b8665",r=9){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>'}
function earlyLine(x,y,X,Y,color="#4b8665",w=3,dash=""){return '<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':"")+'/>'}
function earlyDot(x,y,r=10,fill="#72bb91"){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="#24513d" stroke-width="1.5"/>'}
function earlyIn(s,i=0){return '<g class="earlyAppear" style="--early-delay:'+Math.min(i*90,700)+'ms">'+s+'</g>'}
function earlyTime(n){return String(Math.floor(n/60)%24).padStart(2,"0")+":"+String(n%60).padStart(2,"0")}
function earlyVisual(d,step=2){
 const [kind,values,caption]=d.visual||["flow",[d.title,d.goal],"Think about the learning goal"];let b="",max=step===0?1:step===1?2:99;const ink="#21453a",gold="#f3d183",green="#9bd1ad",blue="#a6d4ea";
 if(kind==="line"||kind==="timeline"){
  let n=values,min=Math.min(...n),maxv=Math.max(...n),map=v=>65+(v-min)/(maxv-min||1)*510;
  b+=earlyLine(45,145,595,145,ink,4);
  for(let i=0;i<n.length;i++){let x=map(n[i]);b+=earlyLine(x,135,x,155,ink,2)+earlyText(x,181,kind==="timeline"?earlyTime(n[i]):n[i],17);if(i<=step||step===2)b+=earlyIn(earlyDot(x,145,9,i===0?gold:green),i);}
  for(let i=1;i<n.length&&i<=max;i++){let x=map(n[i-1]),X=map(n[i]),diff=n[i]-n[i-1];b+=earlyIn('<path d="M'+x+' 124 Q'+((x+X)/2)+' 50 '+X+' 124" fill="none" stroke="#3c8b63" stroke-width="3"/><path d="M'+(X-8)+' 113 L'+X+' 124 L'+(X+2)+' 110" fill="none" stroke="#3c8b63" stroke-width="3"/>'+earlyText((x+X)/2,78-(i%2)*14,(diff>0?"+":"")+diff+(kind==="timeline"?" min":""),16),i);}
  if(d.id==="t1anegative"){b=earlyLine(60,145,580,145,ink,4)+Array.from({length:9},(_,i)=>{let v=i-6,x=65+i*63;return earlyLine(x,135,x,155,ink,2)+earlyText(x,178,v,17)}).join("")+earlyIn(earlyDot(317,145,10,gold)+earlyText(317,116,"Start −2",18),0)+(step>=1?earlyIn(earlyDot(65,145,10,blue)+earlyText(135,62,"Fall 4°C",19),1):"")+(step>=2?earlyIn(earlyDot(506,145,10,green)+earlyText(446,95,"Rise 7°C → 1°C",19),2):"");}
 }else if(kind==="squares"||kind==="sticks"){
  for(let i=0;i<Math.min(values.length,step===0?2:step===1?3:4);i++){const n=values[i],x=24+i*154,y=50;if(kind==="squares"){for(let r=0;r<n;r++)for(let c=0;c<n;c++)b+=earlyIn(earlyDot(x+20+c*23,y+20+r*23,8,green),r*n+c);b+=earlyText(x+55,189,n+" × "+n,18)+earlyText(x+55,218,n*n+" dots",19);}
   else{const w=27;for(let j=0;j<n;j++)b+=earlyIn(earlyRect(x+8+j*w,75,w,38,"#fff8e1","#b27b34",0),j);b+=earlyText(x+56,170,n+" square"+(n===1?"":"s"),16)+earlyText(x+56,200,3*n+1+" sticks",19);}}
 }else if(kind==="array"||kind==="pairs"||kind==="chance"){
  if(kind==="array"){const [r,c]=values;for(let j=0;j<r;j++)for(let i=0;i<c;i++)b+=earlyIn(earlyDot(225+i*58,65+j*55,18,green),j*c+i);b+=earlyText(320,244,r+" rows × "+c+" columns = "+r*c,22);}
  else if(kind==="pairs"){let [a,z]=values;[a,z].forEach((n,j)=>{let x=65+j*300;for(let i=0;i<n;i++)b+=earlyIn(earlyDot(x+(i%2)*30+Math.floor(i/2)*55,91+(i%2)*0,10,i===n-1&&n%2?gold:green),i);b+=earlyText(x+90,145,n+" objects",18);});if(step>=1)b+=earlyText(320,205,"Pair the leftovers where possible",20);if(step===2)b+=earlyText(320,240,"Total: "+(a+z)+" · "+((a+z)%2?"odd":"even"),23);}
  else{let [r,c]=values;b+=earlyRect(175,45,290,165,"#f4f8f5",ink,25);for(let i=0;i<r+c;i++)b+=earlyIn(earlyDot(215+i*65,120,21,i<r?"#df897d":blue),i);if(step>=1)b+=earlyText(320,238,"Red is more likely than blue",21);}
 }else if(kind==="place"||kind==="shift"||kind==="compare"){
  let nums=kind==="compare"?values.slice(0,2):kind==="shift"?values.slice(0,step===0?1:2):[values[0]],len=Math.max(6,...nums.map(n=>n.length)),w=82,x0=(640-len*w)/2;
  const labels=["millions","hundred thousands","ten thousands","thousands","hundreds","tens","ones"].slice(-len);
  labels.forEach((l,i)=>{let x=x0+i*w;b+=earlyRect(x,30,w-4,52,"#e8f4ed","#a8c7b3",4);let ws=l.split(" ");ws.forEach((t,j)=>{b+=earlyText(x+(w-4)/2,ws.length===1?61:51+j*14,t,11)});});
  nums.forEach((n,j)=>{const padded=n.padStart(len," ");[...padded].forEach((c,i)=>{let x=x0+i*w,highlight=kind==="compare"&&i===values[2]+len-n.length; b+=earlyIn(earlyRect(x,89+j*60,w-4,52,highlight?gold:j?blue:"#fff","#a8c7b3",4)+earlyText(x+(w-4)/2,124+j*60,c,26),i+j*2)})});
  if(step>=1&&kind==="place")b+=earlyText(320,205,values[1],20);
  if(step===2&&kind==="compare")b+=earlyText(320,244,Number(values[0])<Number(values[1])?values[0]+" < "+values[1]:values[0]+" > "+values[1],23);
  if(step===2&&kind==="shift")b+=earlyText(320,241,"Each digit becomes ten times its value",20);
 }else if(kind==="clock"){
  const [h,m]=values,cx=320,cy=132,r=101; b+=earlyDot(cx,cy,r,"#fbfcf9");
  for(let i=0;i<60;i++){let a=i*Math.PI/30,outer=r-5,inner=r-(i%5===0?15:9);b+=earlyLine(cx+inner*Math.sin(a),cy-inner*Math.cos(a),cx+outer*Math.sin(a),cy-outer*Math.cos(a),ink,i%5===0?2:1);if(i%5===0)b+=earlyText(cx+(r-29)*Math.sin(a),cy-(r-29)*Math.cos(a)+5,String(i/5||12),15);}
  const ha=(h%12+m/60)*30,ma=m*6;
  b+=earlyIn('<g class="earlyClockHand" style="--turn:'+ha+'deg;transform-origin:'+cx+'px '+cy+'px">'+earlyLine(cx,cy,cx,cy-48,ink,8)+'</g>',0);
  if(step>=1)b+=earlyIn('<g class="earlyClockHand" style="--turn:'+ma+'deg;transform-origin:'+cx+'px '+cy+'px">'+earlyLine(cx,cy,cx,cy-75,"#377ea1",5)+'</g>',1);
  b+=earlyDot(cx,cy,5,gold);if(step===2)b+=earlyText(cx,262,h+":"+String(m).padStart(2,"0"),25);
 }else if(kind==="calendar"){
  for(let i=0;i<14;i++){let x=82+i%7*68,y=40+Math.floor(i/7)*76,n=i+1;let hi=values.includes(n);b+=earlyIn(earlyRect(x,y,61,61,hi&&(n===values[0]||step>=1)?gold:"#f7faf7","#a6c7b0",6)+earlyText(x+30,y+37,n,20),i%7);}
  if(step===2)b+=earlyText(320,240,"7 days = 1 week",22);
 }else if(kind==="table"){
  b+=earlyRect(68,25,504,53,blue,ink,8)+earlyText(158,58,"Stop",20)+earlyText(322,58,"Bus A",20)+earlyText(492,58,"Bus B",20);
  values.forEach((row,i)=>{let y=82+i*55;b+=earlyIn(earlyRect(68,y,504,50,i%2?"#f0f7f0":"#fff",ink,4)+row.map((v,j)=>earlyText(158+j*167,y+33,v,18)).join(""),i);});
  if(step>=1)b+=earlyRect(244,81,158,162,"none","#b27b34",4);
 }else if(kind==="bars"){
  let largest=Math.max(...values);values.forEach((v,i)=>{let y=65+i*91;b+=earlyIn(earlyRect(90,y,v/largest*425,39,i?blue:green,ink,5)+earlyText(90+v/largest*425/2,y+26,v+" s",19),i);});if(step===2)b+=earlyText(320,256,Math.abs(values[0]-values[1])+" seconds difference",22);
 }else if(kind==="column"){
  const [a,z,result,op]=values,n=Math.max(a.length,z.length,result.length),x0=320-n*24;
  [a,z,result].slice(0,step===0?1:step===1?2:3).forEach((v,j)=>{let y=63+j*69;[...v.padStart(n," ")].forEach((c,i)=>{let x=x0+i*48;b+=earlyIn(earlyRect(x-19,y-28,42,47,j===2?green:"#fff","#a7c8b2",5)+earlyText(x+2,y+4,c,28),n-i+j);});if(j===1)b+=earlyText(x0-47,y+4,op,27);});
  b+=earlyLine(x0-70,167,x0+n*48,167,ink,3);if(step===2)b+=earlyText(320,264,"Check using the inverse",20);
 }else if(kind==="balance"){
  b+=earlyLine(125,125,515,125,ink,5)+'<path d="M320 125 L274 224 H366 Z" fill="#c6dced" stroke="#416d81" stroke-width="2"/>';
  [0,1].slice(0,step===0?1:2).forEach(i=>{let x=110+i*330;b+=earlyIn(earlyRect(x,60,100,55,gold,ink)+earlyText(x+50,93,values[i],17),i);});if(step===2)b+=earlyText(320,254,values[2]+" = "+values[2],26);
 }else if(kind==="shape"){
  b+=earlyRect(130,44,380,178,"#d8eee0",ink,0);[[130,44,1,1],[510,44,-1,1],[130,222,1,-1],[510,222,-1,-1]].forEach(([x,y,sx,sy],i)=>{if(step>=1)b+=earlyIn('<path d="M'+(x+sx*18)+' '+y+' v'+sy*18+' h'+(-sx*18)+'" stroke="#af7931" stroke-width="3" fill="none"/>',i)});if(step===2)b+=earlyLine(320,35,320,232,"#377ea1",3,"8 6")+earlyLine(120,133,520,133,"#377ea1",3,"8 6");
 }else if(kind==="skeleton"){
  b+=earlyDot(320,45,27,"#f7e8c4")+earlyLine(320,73,320,175,ink,7)+earlyLine(272,92,368,92,ink,7);
  for(let i=0;i<4;i++){let y=108+i*13;b+='<path d="M320 '+y+' Q270 '+(y-17)+' 280 '+(y+7)+' Q300 '+(y+18)+' 320 '+(y+8)+' Q340 '+(y+18)+' 360 '+(y+7)+' Q370 '+(y-17)+' 320 '+y+'" fill="none" stroke="#b5925c" stroke-width="3"/>'}
  b+=earlyLine(272,92,250,145,ink,6)+earlyLine(250,145,235,184,ink,6)+earlyLine(368,92,390,145,ink,6)+earlyLine(390,145,405,184,ink,6)+earlyLine(320,175,291,221,ink,7)+earlyLine(291,221,284,261,ink,7)+earlyLine(320,175,349,221,ink,7)+earlyLine(349,221,356,261,ink,7);
  b+=earlyIn(earlyText(144,48,"Skull protects brain",16)+earlyLine(224,45,290,45,"#b27b34",2),0);if(step>=1)b+=earlyIn(earlyText(470,118,"Rib cage",17)+earlyLine(365,120,423,120,"#b27b34",2),1);if(step===2)b+=earlyIn(earlyDot(291,221,8,gold)+earlyText(175,226,"Knee joint",17)+earlyLine(225,221,278,221,"#b27b34",2),2);
 }else if(kind==="fair"){
  [0,1].forEach(i=>{let x=105+i*300;b+=earlyRect(x,53,130,105,"#fff","#4b8665",9)+earlyRect(x+16,104,98,35,blue,"#4b8665",0)+earlyText(x+65,85,"Paper "+(i?"B":"A"),18)+earlyText(x+65,185,"Same water",17);});if(step>=1)b+=earlyText(320,222,"Same size · same contact time",20);if(step===2)b+=earlyText(320,255,"Measure water absorbed and repeat",18);
 }else{
  const n=values.length;values.slice(0,step===0?Math.min(2,n):step===1?Math.min(4,n):n).forEach((v,i)=>{let w=Math.min(150,500/n),x=320-(n*w+(n-1)*12)/2+i*(w+12);b+=earlyIn(earlyRect(x,80,w,76,i%2?gold:green,ink,8)+earlyText(x+w/2,125,v,v.length>17?11:v.length>11?13:18),i);if(i>0)b+=earlyText(x-6,127,"›",16);});if(step===2)b+=earlyText(320,224,"Explain each step in your own words.",19);
 }
 return '<div class="earlyModel"><div class="earlyModelCanvas">'+earlySvg(b,caption)+'</div><p class="earlyCaption">'+esc(caption)+'</p><button type="button" class="secondary" data-early-replay>↻ Replay visual</button></div>';
}
function earlyEnglishArt(d){
 const e=d.english,words=e.words;return '<div class="earlyEnglishArt" aria-hidden="true">'+words.map(([w],i)=>'<span style="--early-delay:'+(i*180)+'ms">'+esc(w)+'</span>').join("")+'</div>';
}
function earlyMarkup(d,s,heading){
 const u=d.source;
 if(s.type==="intro")return '<div class="earlyHeroArt">'+(d.subject==="English"?earlyEnglishArt(d):earlyVisual(d,2))+'</div><p class="eyebrow">'+esc(d.term)+' · '+esc(d.unit)+' · Lesson '+d.number+'</p><h1>'+esc(d.title)+'</h1><p class="goal"><strong>Learning objective</strong><br>'+esc(d.goal)+'</p><p>Watch, read, think and try. Use Next to work through the lesson.</p>';
 if(s.type==="earlyConcept")return heading+'<div class="earlyConcept"><p class="conceptText">'+esc(d.concept)+'</p>'+(d.subject==="English"?earlyEnglishArt(d):earlyVisual(d,2))+'</div>';
 if(s.type==="earlyModelText")return heading+'<div class="engPassage earlyReading"><p class="engPreserve">'+esc(u.example)+'</p></div><div class="notice"><strong>Think like a writer</strong><p>'+esc(u.lesson)+'</p></div>';
 if(s.type==="earlyVisual")return heading+earlyVisual(d,s.step)+'<div class="worked"><div class="step current"><b>'+(s.step+1)+'</b><span>'+esc(s.step===0?d.concept:s.step===1?d.problem:"Explain the example in your own words. What does the visual show?")+'</span></div></div>';
 if(s.type==="earlyThink")return heading+'<div class="notice"><strong>'+ (d.subject==="English"?"Use a detail and explain its effect.":"Show a method, not only an answer.")+'</strong><p>'+esc(d.concept)+'</p></div><p>Say your explanation aloud, or write it in your exercise book.</p>';
 if(s.type==="earlyChecklist"){const checks=d.subject==="English"?["I followed the writing task and wrote for the audience.","I developed ideas using details or evidence.","My sentences connect logically.","I checked spelling, punctuation and grammar."]:d.subject==="Science"?["I described what happens accurately.","I used evidence or a scientific idea.","I explained why, rather than guessing."]:["I read the problem and identified the operation or rule.","I showed working, diagrams or a clear method.","I labelled the answer with units where needed.","I checked my answer makes sense."];return heading+'<div class="engChecklist">'+checks.map(x=>'<label><input type="checkbox"> '+esc(x)+'</label>').join("")+'</div>';}
 return null;
}
function wireEarly(root,d,s){
 root.querySelectorAll("[data-early-replay]").forEach(button=>button.onclick=()=>{const holder=button.closest(".earlyModel"),canvas=holder.querySelector(".earlyModelCanvas");const svg=canvas.firstElementChild;if(svg)svg.replaceWith(svg.cloneNode(true));});
}
