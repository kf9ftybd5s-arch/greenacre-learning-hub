"use strict";
function extraMaths(d){return MATHS_TEACH_EXTRA.find(x=>x.id===d.id)}
function extraMathsVisual(e,stage){
 const [kind,...params]=e.visual,n=params.map(Number),c=M_COL;
 const s=Math.max(0,Math.min(2,stage|0));let b="",label=e.steps[s];
 switch(kind){
 case "poly":{
  let p=mpoly(320,145,105,n[0]);b=mpath(mpolyPath(p),c.gold,c.ink,4);
  if(s>=1)p.forEach((a,i)=>{let z=p[(i+1)%p.length];b+=mtrace(mpath("M"+a.join(" ")+" L"+z.join(" "),"none","#238154",6),i*100)+mpop(mcircle(a[0],a[1],6,c.paper),i*100)});
  if(s===2)b+=mpop(mtext(320,290,n[0]+" sides · "+n[0]+" vertices",23));break;}
 case "rect":{
  let x=160,y=64,w=320,h=200;b=mrect(x,y,w,h,c.blue,c.ink,0);
  b+=mtext(320,48,n[0]+" cm",20)+mtext(515,169,n[1]+" cm",20);
  if(s>=1)for(let [a,z,dx,dy] of [[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]])b+=mpop(mpath("M"+(a+dx*23)+" "+z+" V"+(z+dy*23)+" H"+a,"none","#ac702f",4));
  if(s===2)b+=mtext(320,294,"Rectangle, not a square",23);break;}
 case "goal":{
  b=mrect(80,38,480,243,"#e5f3e6","#c6dbca",12);
  for(let i=1;i<7;i++)b+=mpath("M"+(170+i*43)+" 78 V238","none","#c9dcd0",1);
  for(let i=1;i<5;i++)b+=mpath("M170 "+(78+i*32)+" H470","none","#c9dcd0",1);
  b+=mtrace(mpath("M170 238 V78 M470 238 V78","none","#298052",11));
  if(s>=1)b+=mtrace(mpath("M170 78 H470","none","#a86b29",11),220);
  if(s===2)b+=mpop(mpath("M170 103 H195 V78 M445 78 V103 H470","none","#a86b29",4))+mtext(320,58,"90° corners",20);
  b+=mcircle(320,250,17,c.paper)+mpath(mpolyPath(mpoly(320,250,8,5)),c.ink,c.ink,1);break;}
 case "sort":{
  b=mtext(320,25,"Regular polygon?",20)+mtext(240,53,"Yes",17)+mtext(440,53,"No",17)+mtext(70,93,"Four sides?",15)+mtext(70,122,"Yes",17)+mtext(70,220,"No",17);
  for(let r=0;r<2;r++)for(let k=0;k<2;k++)b+=mrect(140+k*200,64+r*104,200,104,"#edf5ef",c.ink,0);
  b+=mmove(mrect(213,83,55,55,c.green,c.ink,0),-140,80,100)+mtext(240,155,"Both",15);
  if(s>=1)b+=mmove(mpath(mpolyPath(mpoly(240,215,33,5)),c.gold,c.ink,2),-140,-80,120)+mtext(240,260,"Regular only",15);
  if(s===2)b+=mmove(mrect(399,93,82,43,c.blue,c.ink,0),120,90,130)+mtext(440,155,"Four sides only",15);break;}
 case "split":{
  let [cols,rows]=n,w=90,x=(640-cols*w)/2,y=(290-rows*w)/2;
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){let xx=x+k*w,yy=y+r*w;b+=mmove(mrect(xx,yy,w,w,(r+k)%2?c.gold:c.green,c.ink,0),(k%2?60:-60),(r%2?40:-40),(r*cols+k)*80);if(s>=1)b+=mtrace(mpath("M"+xx+" "+yy+" L"+(xx+w)+" "+(yy+w),"none","#286e4e",4),(r*cols+k)*80+200)}
  if(s===2)b+=mtext(320,305,cols*rows+" × 2 = "+cols*rows*2+" triangles",23);break;}
 case "tiles":{
  let cnt=s===0?1:6;
  for(let i=0;i<cnt;i++){let a=i*60,p=mangle(320,145,106,a),q=mangle(320,145,106,a+60);b+=mmove(mpath("M320 145 L"+p.join(" ")+" L"+q.join(" ")+" Z",i%2?c.gold:c.green,c.ink,2),(p[0]-320)*.5,(p[1]-145)*.5,i*100)}
  b+=mcircle(320,145,5,c.paper);
  if(s===0)b+=mtext(376,125,"60°",19);
  if(s===2)b+=mtext(320,295,"6 × 60° = 360°",25);break;}
 case "mirror":{
  for(let i=0;i<11;i++)b+=mpath("M"+(120+i*40)+" 25 V265","none","#d0e1d5",1);
  for(let i=0;i<7;i++)b+=mpath("M120 "+(25+i*40)+" H520","none","#d0e1d5",1);
  b+=mpath("M105 145 H535","none","#287b54",4,'stroke-dasharray="8 6"')+mcircle(320,25,9,c.gold);
  if(s>=1)b+=mtrace(mpath("M320 25 V145","none","#a87431",4))+mtext(380,85,"3 squares",18);
  if(s===2)b+=mmove(mcircle(320,265,9,c.green),0,-240,170)+mpath("M320 145 V265","none","#a87431",4)+mtext(380,205,"3 squares",18);break;}
 case "share":{
  let [bars,people]=n;for(let i=0;i<bars;i++)b+=mbar(110,25+i*57,420,people,s===0?people:0,c.gold,42);
  if(s>=1)for(let i=0;i<people;i++){let x=95+i*150;b+=mtext(x,228,"Friend "+(i+1),16);for(let j=0;j<bars;j++)b+=mmove(mrect(x-34+j*25,246,23,40,[c.green,c.gold,c.blue][j%3],c.ink,2),110+i*420/people+30-x,25+j*57-246,(i*bars+j)*45)}
  if(s===2)b+=mtext(320,310,bars+"/"+people+" of one bar each",21);break;}
 case "eq":{
  let [a,d,m]=n;b=mbar(70,65,500,d,a,c.gold)+mtext(320,50,a+"/"+d,24);
  if(s>=1){b+=mbar(70,180,500,d,a,c.green);for(let i=1;i<d*m;i++)if(i%m!==0)b+=mtrace(mpath("M"+(70+i*500/(d*m))+" 180 V232","none",c.ink,2),i*50);b+=mtext(320,165,"Split every part into "+m,18)}
  if(s===2)b+=mpop(mtext(320,285,a+"/"+d+" = "+a*m+"/"+(d*m),25),300);break;}
 case "compare":{
  let [a,d,p,q]=n;b=mbar(70,65,500,d,a,c.gold)+mtext(320,50,a+"/"+d,22)+mbar(70,180,500,q,p,c.green)+mtext(320,165,p+"/"+q,22);
  if(s>=1)b+=mpath("M"+(70+500*a/d)+" 55 V125 M"+(70+500*p/q)+" 170 V240","none","#a36a28",3,'stroke-dasharray="5 5"');
  if(s===2)b+=mtext(320,285,p+"/"+q+" > "+a+"/"+d,25);break;}
 case "line":{
  let [den,a,z]=n;b=mpath("M70 145 H570","none",c.ink,4);
  for(let i=0;i<=den;i++){let x=70+i*500/den;b+=mpop(mpath("M"+x+" 132 V158","none",c.ink,2)+mtext(x,184,i===0?"0":i===den?"1":i+"/"+den,16),i*55)}
  if(s>=1)b+=mmove(mcircle(70+a*500/den,145,10,c.gold),-a*500/den,0,120)+mmove(mcircle(70+z*500/den,145,10,c.green),-z*500/den,0,250);
  if(s===2)b+=mtext(320,255,a+"/"+den+" < "+z+"/"+den,25);break;}
 case "groups":case "whole":{
  let isWhole=kind==="whole",total=isWhole?n[0]/n[1]*n[2]:n[0],count=isWhole?n[2]:n[1],chosen=isWhole?n[1]:n[2],each=total/count;
  let cols=count>6?3:count===5?3:Math.min(count,3),rows=Math.ceil(count/cols),w=172,h=rows===3?76:102,gap=10,x0=(640-cols*w-(cols-1)*gap)/2;
  for(let i=0;i<(isWhole&&s===0?chosen:count);i++){let x=x0+(i%cols)*(w+gap),y=24+Math.floor(i/cols)*(h+gap),active=isWhole?i<chosen:s>=1&&i<chosen;
    b+=mpop(mrect(x,y,w,h,active?"#dff2e3":"#fff",active?"#287b51":"#b5cbbd",10),i*70);
    for(let j=0;j<each;j++)b+=mmove(mcircle(x+19+(j%5)*26,y+18+Math.floor(j/5)*26,9,active?c.green:c.gold),((i+j)%5-2)*22,-30,(i*each+j)*12);
    b+=mtext(x+w-18,y+h-10,String(each),16);
  }if(s===2)b+=mtext(320,310,isWhole?"Whole: "+total:"Selected: "+each*chosen,24);break;}
 case "turn":{
  b=mclock(s===0?0:n[s-1],"Clockwise");break;}
 case "angles":{
  let [a,z]=n;b=s===0?mopening(150,225,85,a,"#b97c36",90,0,true)+mopening(350,225,210,z,"#2d8b5f",210,0,true):mopening(320,248,185,z,"#2d8b5f",185,0,false)+mopening(320,248,100,a,"#b97c36",100,0,false)+mtext(180,90,a+"°",22,"#935a28")+mtext(475,172,z+"°",22,"#256943");if(s===2)b+=mtext(320,300,a+"° > "+z+"°",25);break;}
 case "class":{
  let a=n[s];b=mopening(320,244,200,a,"#287d51",200,0,true)+mpath("M320 244 V44","none","#b48c43",2,'stroke-dasharray="7 7"');
  b+=mtext(320,28,a===90?"Right":a<90?"Acute":"Obtuse",23);break;}
 case "benchmark":{
  let a=n[0];b=mopening(320,244,200,a,"#287d51",200,0,s===2)+mpath("M320 244 V44 M120 244 H320","none","#b48c43",2,'stroke-dasharray="7 7"')+mtext(320,34,"90°",18)+mtext(100,267,"180°",18);if(a<90){let p=mangle(320,244,200,45);b+=mpath("M320 244 L"+p.join(" "),"none","#b48c43",2,'stroke-dasharray="7 7"')+mtext(485,84,"45°",17)}break;}
 case "protractor":case "construct":b=mprotractor(n[0],s,kind==="construct");break;
 case "robot":{
  let a=n[s],prev=s===0?a:n[s-1],x=320,y=145;b=mcircle(x,y,104,"#f1f7ef")+mtext(320,25,"N",23)+mtext(452,151,"E",23)+mtext(320,280,"S",23)+mtext(188,151,"W",23)+mpath("M320 54 V236 M229 145 H411","none","#c5dac9",2);
  if(s===2&&a<prev)a+=360;
  b+='<g class="mathRotate" style="--from:'+prev+'deg;--to:'+a+'deg;--origin:320px 145px">'+mrect(294,109,52,70,c.blue,c.ink,10)+mrect(296,104,48,39,c.gold,c.ink,8)+mcircle(309,119,4,c.ink)+mcircle(331,119,4,c.ink)+mpath("M320 104 V72 L310 84 M320 72 L330 84","none","#277b50",6)+'</g>';break;}
 default:throw Error("Unknown example visual "+kind);
 }
 return msvg(b,label);
}
function extraWorkedWidget(e,s){return '<section class="mathMotion extraMotion"><div class="motionTop"><strong>Another visual example</strong><span>Watch the maths</span></div><div class="motionCanvas" id="extraMotionCanvas">'+extraMathsVisual(e,s)+'</div><p class="motionCaption">'+esc(e.steps[s])+'</p><button class="secondary" type="button" id="replayExtraMotion">↻ Replay movement</button></section>'}
