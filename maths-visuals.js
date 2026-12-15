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
 b=rect(20,22,62,62,green)+rect(110,32,90,54,gold)+path("M250 16 L292 53 L250 90 L208 53 Z",blue)+txt(51,106,"Square")+txt(155,106,"5 cm × 3 cm",11)+txt(250,106,"Rhombus");caption="The worked example is the middle 5 cm by 3 cm rectangle. A square is also a rectangle and a rhombus; the diamond-shaped example is a non-square rhombus.";break;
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
 case "m8turn": case "m8dir":{
 b=path("M160 20 V100 M120 60 H200")+txt(160,13,"N")+txt(211,65,"E")+txt(160,115,"S")+txt(109,65,"W");
 if(u.id==="m8turn"){b+=path("M160 24 A36 36 0 0 1 196 60 L190 53 M196 60 L203 53 M196 60 A36 36 0 0 1 160 96 L168 90 M160 96 L168 102","none","#317e5c")+txt(254,34,"90° + 90°",11)+txt(254,48,"= 180°",11);caption="Start north, turn clockwise to east, then south. Total: 180°."}
 else{b+=path("M124 60 A36 36 0 0 1 160 24 L153 18 M160 24 L153 30","none","#317e5c")+txt(247,34,"90° clockwise",11);caption="Start west and turn a quarter turn clockwise to face north."}break;}
 case "m8bench":
 b=path("M145 85 H245 M145 85 "+ray(145,85,77,115))+path("M145 85 V8","none","#9a7a40")+txt(169,18,"90° benchmark",11)+txt(145,108,"115° — obtuse",13);caption="115° is greater than 90° and less than 180°, so it is obtuse.";break;
 case "m8measure": case "m8draw":{
 let target=u.id==="m8measure"?40:60,x=160,y=122,r=96;
 b=path("M64 122 A96 96 0 0 1 256 122","#f1f7f2")+path("M64 122 H256");
 for(let a=0;a<=180;a+=5){let rad=a*Math.PI/180,xx=x+r*Math.cos(rad),yy=y-r*Math.sin(rad),rr=r-(a%10===0?9:4);b+=path("M"+xx.toFixed(2)+" "+yy.toFixed(2)+" L"+(x+rr*Math.cos(rad)).toFixed(2)+" "+(y-rr*Math.sin(rad)).toFixed(2));if(a%20===0){b+=txt(x+78*Math.cos(rad),y-78*Math.sin(rad)+3,String(a),8);b+='<text x="'+(x+61*Math.cos(rad))+'" y="'+(y-61*Math.sin(rad)+3)+'" text-anchor="middle" font-size="8" fill="#935a25">'+(180-a)+'</text>'}}
 b+=path("M160 122 H270 M160 122 "+ray(x,y,112,target),"none","#18784c")+'<circle cx="160" cy="122" r="3" fill="'+dark+'"/>'+txt(256,138,"0° baseline",10)+txt(x+112*Math.cos(target*Math.PI/180),y-112*Math.sin(target*Math.PI/180)-6,target+"°",12);caption=u.id==="m8measure"?"The two scales show 40° and 140° at the same tick. Start at the right-hand zero: the opening is 40°.":"Align the right-hand zero with the starting ray and mark 60°. The opening is acute.";break}
 }
 return b?'<figure class="skillDiagram"><svg viewBox="0 0 320 '+(["m8measure","m8draw"].includes(u.id)?150:125)+'" role="img" aria-label="'+esc(caption)+'">'+b+'</svg><figcaption>'+esc(caption)+'</figcaption></figure>':"";
}
