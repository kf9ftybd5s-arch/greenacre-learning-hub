"use strict";
// Schematic worked-example illustrations; not interactive measuring instruments.
function mathsSkillVisual(u){
 if(!MATHS_SKILLS.some(x=>x.id===u.id))return "";
 const dark="#244f40",green="#9fd0b5",gold="#f4d58b",blue="#c5e2f1";
 const txt=(x,y,t,size=13)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+dark+'">'+t+'</text>';
 const path=(d,fill="none",stroke=dark)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2" stroke-linejoin="round"/>';
 const rect=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+dark+'" stroke-width="1.5"/>';
 const bar=(x,y,w,n,k)=>Array.from({length:n},(_,i)=>rect(x+i*w/n,y,w/n,24,i<k?green:"#fff")).join("");
 const ray=(x,y,len,a)=>"L"+(x+len*Math.cos(a*Math.PI/180)).toFixed(2)+" "+(y-len*Math.sin(a*Math.PI/180)).toFixed(2);
 let b="",caption="";
 switch(u.id){
 case "m6p":
 b=path("M31 85 L70 18 L109 85 Z",green)+path("M133 47 L168 19 L203 47 L190 87 L146 87 Z",gold)+path("M224 52 L245 18 L285 18 L306 52 L285 87 L245 87 Z",blue)+txt(70,105,"3 sides")+txt(168,105,"5 sides")+txt(265,105,"6 sides");caption="Count straight sides and vertices of each closed outline.";break;
 case "m6q":
 b=rect(20,22,62,62,green)+rect(110,33,88,44,gold)+path("M250 16 L292 53 L250 90 L208 53 Z",blue)+txt(51,106,"Square")+txt(154,106,"Rectangle")+txt(250,106,"Rhombus");caption="The square is also a rectangle and a rhombus; the other examples are non-square.";break;
 case "m6l":
 b=path("M25 30 H133 M25 71 H133")+path("M185 53 H290 M237 10 V96 M237 53 H249 V41")+txt(79,100,"Parallel")+txt(237,112,"Perpendicular");caption="Parallel lines never meet. Perpendicular lines meet at 90°.";break;
 case "m6sort":
 b=rect(115,26,88,42,"#edf6ef")+rect(203,26,88,42,"#edf6ef")+rect(115,68,88,42,"#edf6ef")+rect(203,68,88,42,"#edf6ef")+txt(159,18,"4 equal sides")+txt(247,18,"Not 4 equal")+txt(61,43,"4 right angles",11)+txt(61,87,"Not 4 right",11)+txt(159,50,"Square",11)+txt(247,50,"Rectangle",11)+txt(159,92,"Rhombus",11)+txt(247,92,"Triangle",11);caption="Example Carroll diagram; rectangle and rhombus here are non-square, triangle is scalene.";break;
 case "m6join":
 b=rect(24,32,52,52,green)+rect(76,32,52,52,gold)+txt(76,105,"Join along an edge")+rect(205,25,68,68,blue)+path("M205 25 L273 93")+txt(239,110,"Split diagonally");caption="Ignore shared internal edges when naming the outside shape.";break;
 case "m7eq":
 b=bar(42,18,235,3,2)+bar(42,65,235,12,8)+txt(22,35,"2/3",11)+txt(22,82,"8/12",11);caption="The same length is shaded in equal-sized bars: 2/3 = 8/12.";break;
 case "m7compare":
 b=bar(44,16,232,8,3)+bar(44,64,232,8,5)+txt(23,33,"3/8",11)+txt(23,81,"5/8",11);caption="The whole and denominator are the same, so compare the numerator.";break;
 case "m7order":
 b=path("M24 60 H296")+Array.from({length:5},(_,i)=>path("M"+(24+68*i)+" 51 V69")+txt(24+68*i,87,["0","1/4","1/2","3/4","1"][i],12)).join("")+'<circle cx="228" cy="60" r="6" fill="'+green+'" stroke="'+dark+'"/>'+txt(228,39,"3/4");caption="Count three of the four equal spaces from zero.";break;
 case "m7part":
 b=bar(30,29,260,4,3)+Array.from({length:4},(_,i)=>txt(62.5+65*i,45,"7",12)).join("")+path("M30 21 V12 H290 V21")+txt(160,10,"28 altogether",11)+txt(128,81,"3 groups = 21");caption="Divide 28 into four equal groups of seven, then take three groups.";break;
 case "m7whole":
 b=bar(30,30,260,5,3)+Array.from({length:5},(_,i)=>txt(56+52*i,46,"8",12)).join("")+path("M30 22 V13 H186 V22")+txt(108,10,"3/5 = 24",11)+txt(160,82,"5 groups of 8 = 40");caption="Find the value of one share first; then find the whole.";break;
 case "m8turn": case "m8dir":
 b=path("M160 20 V100 M120 60 H200")+txt(160,13,"N")+txt(211,65,"E")+txt(160,115,"S")+txt(109,65,"W")+path("M160 24 A36 36 0 0 1 196 60 L189 54 M196 60 L203 53","none","#317e5c")+txt(260,28,"90° clockwise",11);caption="Clockwise follows north, east, south, west. Anticlockwise reverses that order.";break;
 case "m8bench":
 b=path("M15 80 H90 M15 80 "+ray(15,80,62,35))+txt(50,105,"35° acute",11)+path("M126 80 H180 M126 80 V26 M126 70 H136 V80")+txt(151,105,"90° right",11)+path("M248 80 H310 M248 80 "+ray(248,80,62,145))+txt(255,105,"145° obtuse",11);caption="Compare each opening with a square corner; ray length does not matter.";break;
 case "m8measure": case "m8draw":{
 let target=u.id==="m8measure"?40:60,x=160,y=122,r=96;
 b=path("M64 122 A96 96 0 0 1 256 122","#f1f7f2")+path("M64 122 H256");
 for(let a=0;a<=180;a+=10){let rad=a*Math.PI/180,xx=x+r*Math.cos(rad),yy=y-r*Math.sin(rad),rr=r-(a%30===0?12:6);b+=path("M"+xx.toFixed(2)+" "+yy.toFixed(2)+" L"+(x+rr*Math.cos(rad)).toFixed(2)+" "+(y-rr*Math.sin(rad)).toFixed(2));if(a%30===0)b+=txt(x+70*Math.cos(rad),y-70*Math.sin(rad)+4,String(a),9)}
 b+=path("M160 122 H270 M160 122 "+ray(x,y,112,target),"none","#18784c")+'<circle cx="160" cy="122" r="3" fill="'+dark+'"/>'+txt(256,138,"0° baseline",10)+txt(x+112*Math.cos(target*Math.PI/180),y-112*Math.sin(target*Math.PI/180)-6,target+"°",12);caption="The centre sits on the vertex. Read or mark from the zero aligned with the starting ray. This illustration is schematic, not a physical measuring tool.";break}
 }
 return b?'<figure class="skillDiagram"><svg viewBox="0 0 320 '+(["m8measure","m8draw"].includes(u.id)?150:125)+'" role="img" aria-label="'+esc(caption)+'">'+b+'</svg><figcaption>'+esc(caption)+'</figcaption></figure>':"";
}
