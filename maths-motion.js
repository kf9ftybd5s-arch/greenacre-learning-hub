"use strict";
// All illustrations are original vector drawings, local to the presentation.
const MOTION_INFO={
 m6p:["Road signs and shape detectives","Count the five edges and corners of a closed sign."],
 m6q:["Windows and kites","Compare four equal edges and four right-angle corners."],
 m6l:["A window frame","Follow the parallel rails and perpendicular corner."],
 m6sort:["Sort the shape cards","Move shapes into a Carroll diagram using both rules."],
 m6join:["Building with square tiles","Slide matching pieces together and trace the outside."],
 m61:["Tile the classroom floor","Watch four corners meet and the pattern repeat."],
 m62:["Mirror reflections","Move a point to the matching place across a mirror."],
 m71:["Pizza party","Share two pizzas equally between five people."],
 m7eq:["Chocolate bar fractions","Split the same chocolate bar into more equal pieces."],
 m7compare:["Two equal chocolate bars","Compare four sevenths with four ninths."],
 m7order:["A fraction number line","Travel along six equal intervals from zero to one."],
 m72:["Football sticker groups","Share 42 counters into six equal groups."],
 m7part:["Football sticker groups","Share 28 counters into four groups, then select three."],
 m7whole:["A collection of toy blocks","Work backwards from three groups of eight."],
 m8turn:["Turning clock hands","Turn clockwise in quarter-turn steps."],
 m81:["Doors with different lengths","Compare the openings, not the lengths."],
 m82:["Opening a door","Watch acute, right and obtuse openings."],
 m8bench:["A square corner benchmark","Compare an opening of 145° with 90° and 180°."],
 m83:["Estimating with a clock face","Find the opening halfway between 90° and 180°."],
 m8measure:["Read a protractor","Align centre and zero, then read the correct scale."],
 m8draw:["Construct an angle","Mark 60° and draw the second ray."],
 m8dir:["Robot directions","Turn a robot from east to north."]
};
const M_COL={ink:"#23483b",green:"#76c69b",gold:"#f7ca67",blue:"#a1d9ef",pink:"#f4b4ad",paper:"#fff",muted:"#5f776d"};
function mtext(x,y,t,size=18,fill=M_COL.ink,weight=600){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+fill+'" font-weight="'+weight+'">'+esc(t)+'</text>'}
function mrect(x,y,w,h,fill,stroke=M_COL.ink,r=5){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>'}
function mpath(d,fill="none",stroke=M_COL.ink,width=3,extra=""){return '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>'}
function mcircle(x,y,r,fill,stroke=M_COL.ink){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>'}
function mmove(svg,dx=0,dy=0,delay=0){return '<g class="mathMove" style="--dx:'+dx+'px;--dy:'+dy+'px;--delay:'+delay+'ms">'+svg+'</g>'}
function mpop(svg,delay=0){return '<g class="mathPop" style="--delay:'+delay+'ms">'+svg+'</g>'}
function mtrace(svg,delay=0){return '<g class="mathTrace" style="--delay:'+delay+'ms">'+svg+'</g>'}
function msvg(body,label,view="0 0 640 320"){return '<svg class="motionSvg" viewBox="'+view+'" role="img" aria-label="'+esc(label)+'">'+body+'</svg>'}
function mpoly(cx,cy,r,n,offset=-90){return Array.from({length:n},(_,i)=>{let a=(offset+i*360/n)*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]})}
function mpolyPath(points){return "M"+points.map(p=>p.join(" ")).join(" L")+" Z"}
function mbar(x,y,w,n,k,fill=M_COL.green,h=52){return Array.from({length:n},(_,i)=>mpop(mrect(x+i*w/n,y,w/n,h,i<k?fill:"#fff",M_COL.ink,0),i*45)).join("")}
function mangle(x,y,r,a){let rad=a*Math.PI/180;return [x+r*Math.cos(rad),y-r*Math.sin(rad)]}
function msector(x,y,r,a,b){let p=mangle(x,y,r,a),q=mangle(x,y,r,b);return "M"+x+" "+y+" L"+p.join(" ")+" A"+r+" "+r+" 0 "+(Math.abs(b-a)>180?1:0)+" "+(b<a?1:0)+" "+q.join(" ")+" Z"}
function mopening(x,y,r,a,col=M_COL.green,len=r,from=0,labels=true){
 let p=mangle(x,y,len,a);let baseline=mpath("M"+x+" "+y+" H"+(x+r),"none",M_COL.ink,5);
 let arm='<g class="mathRotate" style="--from:'+(-from)+'deg;--to:'+(-a)+'deg;--origin:'+x+'px '+y+'px">'+mpath("M"+x+" "+y+" H"+(x+len),"none",col,8)+'</g>';
 let sector= a===0?"":mpath(msector(x,y,Math.min(45,r/2),0,a),M_COL.gold,"none",0);
 return sector+baseline+arm+mcircle(x,y,5,M_COL.ink)+ (labels?mtext(x,y+31,a+"°",18):"");
}
function mclock(angle,label="Clockwise"){
 let x=320,y=144,r=105,b=mcircle(x,y,r,"#fff");
 for(let i=0;i<12;i++){let a=(90-i*30)*Math.PI/180;b+=mtext(x+83*Math.cos(a),y-83*Math.sin(a)+6,String(i||12),17)}
 b+=mpath("M320 144 V75","none","#647e70",5)+'<g class="mathRotate" style="--from:0deg;--to:'+angle+'deg;--origin:320px 144px">'+mpath("M320 144 V51 L312 65 M320 51 L328 65","none","#297a52",7)+'</g>'+mcircle(x,y,7,M_COL.ink)+mtext(320,290,label+" · "+angle+"°",23);
 return b;
}
function mprotractor(angle,stage,construct=false){
 const x=320,y=246,r=176;let b=mpath("M144 246 A176 176 0 0 1 496 246 Z","#e2f0ec",M_COL.ink,2);
 for(let a=0;a<=180;a+=5){let p=mangle(x,y,r,a),q=mangle(x,y,r-(a%10===0?15:8),a);b+=mpath("M"+p.join(" ")+" L"+q.join(" "),"none",M_COL.ink,a%10===0?1.8:1);if(a%30===0){let t=mangle(x,y,147,a),v=mangle(x,y,121,a);b+=mtext(t[0],t[1]+5,String(a),13,"#235947")+mtext(v[0],v[1]+5,String(180-a),12,"#9a5c2d")}}
 b+=mpath("M320 246 H524","none",M_COL.ink,5)+mcircle(x,y,5,M_COL.ink)+mtext(320,279,"Vertex / centre",16)+mtext(520,269,"0°",17);
 let end=mangle(x,y,199,angle),mark=mangle(x,y,r,angle);
 if(!construct||stage===2)b+=mtrace(mpath("M"+x+" "+y+" L"+end.join(" "),"none","#267c56",7));
 if(stage>=1){b+=mpop(mcircle(mark[0],mark[1],6,M_COL.gold),300);if(!construct){let t=mangle(x,y,147,angle),v=mangle(x,y,121,angle);b+=mtext(t[0],t[1]+5,String(angle),13,"#235947")+mtext(v[0],v[1]+5,String(180-angle),12,"#9a5c2d")}}
 if(stage===2)b+=mpop(mtext(320,32,angle+"°",26),500);
 return b;
}
function mcontext(d){
 const id=d.id;let b="",cap=MOTION_INFO[id][0];
 if(id.startsWith("m7")){
  b=mcircle(160,138,86,"#f4c17a","#b77a3f")+mcircle(160,138,73,"#f7dd83","#b77a3f");
  for(let a=0;a<360;a+=60){let p=mangle(160,138,73,a);b+=mpath("M160 138 L"+p.join(" "),"none","#b77a3f",2)}
  [[135,103],[181,151],[115,158],[181,102],[160,184]].forEach(p=>b+=mcircle(p[0],p[1],9,"#c8795d","#a45c44"));
  b+=mtext(160,248,"Pizza slices",20);
  for(let r=0;r<2;r++)for(let c=0;c<4;c++)b+=mpop(mrect(340+c*49,82+r*49,46,46,"#a96b45","#77492f",7),60*(r*4+c));
  b+=mtext(438,248,"Chocolate pieces",20);
 }else if(id.startsWith("m8")){
  b=mcircle(150,137,90,"#fff",M_COL.ink);for(let i=0;i<12;i++){let a=(90-i*30)*Math.PI/180;b+=mtext(150+70*Math.cos(a),143-70*Math.sin(a),String(i||12),15)}
  b+=mpath("M150 137 V75","none",M_COL.ink,6)+'<g class="mathRotate" style="--from:0deg;--to:90deg;--origin:150px 137px">'+mpath("M150 137 V60","none","#287950",6)+'</g>'+mtext(150,254,"Clock hands",20);
  b+=mrect(350,38,130,188,"#d8ba8b","#8e6c46",4)+mpath("M350 38 L535 78 V215 L350 226 Z","#f1d7a5","#8e6c46",3)+mcircle(516,152,6,"#886946")+mtext(438,254,"Opening a door",20);
 }else{
  b=mrect(54,54,160,150,"#d9edf7",M_COL.ink,5)+mpath("M134 54 V204 M54 129 H214","none","#507b88",7)+mtext(134,247,"Window frame",20);
  for(let r=0;r<3;r++)for(let c=0;c<4;c++)b+=mpop(mrect(335+c*49,55+r*49,49,49,(r+c)%2?M_COL.gold:M_COL.green,M_COL.ink,0),55*(r*4+c));
  b+=mtext(433,247,"Floor tiles",20);
 }
 return msvg(b,cap);
}
function motionFrame(id,stage=0,value=null){
 let b="",label="",s=Math.max(0,Math.min(2,stage|0));const c=M_COL;
 switch(id){
 case "m6p":{
  let p=mpoly(320,140,100,5);b=mpath(mpolyPath(p),c.gold,c.ink,4);
  if(s>=1)for(let i=0;i<5;i++){let a=p[i],z=p[(i+1)%5];b+=mtrace(mpath("M"+a.join(" ")+" L"+z.join(" "),"none","#207c57",7),i*140)+mpop(mtext((a[0]+z[0])/2+(i===0||i===1?18:i===3||i===4?-18:0),(a[1]+z[1])/2+5,i+1,20),i*140)}
  if(s===2)b+=p.map((a,i)=>mpop(mcircle(a[0],a[1],7,"#fff"),i*70)).join("");
  label=["A closed shape has straight edges.","Count the five straight sides.","Pentagon: 5 sides and 5 vertices."][s];break;}
 case "m6q":{
  b=mrect(232,60,176,176,c.blue,c.ink,0);
  if(s>=1)b+=mpop(mpath("M320 49 V71 M320 225 V247 M221 148 H243 M397 148 H419","none","#226b48",5));
  if(s===2)for(let [x,y,dx,dy] of [[232,60,1,1],[408,60,-1,1],[232,236,1,-1],[408,236,-1,-1]])b+=mpop(mpath("M"+(x+dx*22)+" "+y+" V"+(y+dy*22)+" H"+x,"none","#a46a22",4));
  label=["Four sides → quadrilateral.","Four equal sides → rhombus.","Four right angles too → square and rectangle."][s];break;}
 case "m6l":
  b=mrect(150,67,340,156,c.blue,c.ink,0)+mtrace(mpath("M42 67 H598 M42 223 H598","none","#217b56",5,'stroke-dasharray="10 6"'));
  if(s>=1)b+=mtrace(mpath("M150 32 V258","none","#b66d39",6));
  if(s===2)b+=mpop(mpath("M150 91 H174 V67","none","#a35c23",5))+mtext(210,109,"90°",20);
  label=["Top and bottom: parallel.","Top and left meet at a corner.","The corner is a right angle: perpendicular."][s];break;
 case "m6sort":{
  if(value==="venn"){
    b='<circle cx="255" cy="143" r="113" fill="#d9efe1" fill-opacity=".85" stroke="#347b56" stroke-width="3"/><circle cx="385" cy="143" r="113" fill="#f8e8b9" fill-opacity=".70" stroke="#b28a40" stroke-width="3"/>'+mtext(190,20,"Four equal sides",18)+mtext(450,20,"Four right angles",18);
    if(s>=1)b+=mmove(mrect(292,114,56,56,c.green,c.ink,0),-145,91,120);
    if(s>=2)b+=mmove(mrect(397,125,78,35,c.gold,c.ink,0),90,85,170);
    label=["Read both Venn rules. The overlapping part means both.","Square: place in the overlap.","Non-square rectangle: place in right angles only."][s];break;
  }
  const labels=["Both","Right angles only","Equal sides only","Neither"];b=mtext(320,25,"Four equal sides?",18)+mtext(245,49,"Yes",17)+mtext(445,49,"No",17)+mtext(85,91,"Right angles?",15)+mtext(85,119,"Yes",16)+mtext(85,221,"No",16);
  for(let r=0;r<2;r++)for(let k=0;k<2;k++)b+=mrect(145+k*200,61+r*103,200,103,"#eef6ef",c.ink,0)+mtext(245+k*200,155+r*103,labels[r*2+k],13);
  if(s>=1)b+=mmove(mrect(215,81,60,60,c.green,c.ink,0),-160,95,100);
  if(s>=2)b+=mmove(mrect(399,91,92,40,c.gold,c.ink,0),100,80,180);
  if(s===0)b+=mtext(345,290,"Read the row and column rules first.",17);
  label=["Read the two rules.","Square: both rules.","Non-square rectangle: right angles only."][s];break;}
 case "m6join":
  for(let i=0;i<3;i++)b+=mmove(mrect(155+i*110,94,110,110,[c.green,c.gold,c.blue][i],c.ink,0),i===0?-75:i===2?75:0,i===1?-70:0,i*120);
  if(s>=1)b+=mtrace(mpath("M265 94 V204 M375 94 V204","none","#ad783b",4,'stroke-dasharray="7 7"'));
  if(s===2)b+=mtrace(mpath("M155 94 H485 V204 H155 Z","none","#22734e",7));
  label=["Three matching square tiles join edge to edge.","Two internal joins are not outside edges.","Trace the outside: a rectangle."][s];break;
 case "m61":{
  let n=s===0?1:s===1?4:12;
  for(let i=0;i<n;i++){let col=s===0?0:s===1?i%2:i%4,row=s===0?0:s===1?Math.floor(i/2):Math.floor(i/4),x=(s===2?160:240)+col*80,y=(s===2?34:66)+row*80;b+=mmove(mrect(x,y,80,80,(row+col)%2?c.gold:c.green,c.ink,0),(col%2?70:-70),(row%2?50:-50),i*90)}
  if(s===0)b+=mpath("M240 88 H262 V66","none","#9d6324",4)+mtext(345,116,"90°",18);
  if(s===1)b+=mcircle(320,146,8,"#fff","#a16c25")+mtext(320,270,"4 × 90° = 360°",24);
  label=["One square tile has four right angles.","Four corners fit around a point.","Repeat: no gaps and no overlaps."][s];break;}
 case "m62":
  for(let i=0;i<=10;i++)b+=mpath("M"+(120+i*40)+" 40 V240","none","#d2e2d7",1);
  for(let i=0;i<=5;i++)b+=mpath("M120 "+(40+i*40)+" H520","none","#d2e2d7",1);
  b+=mpath("M320 28 V252","none","#287c56",5,'stroke-dasharray="8 6"')+mcircle(240,120,9,c.gold);
  if(s>=1)b+=mtrace(mpath("M240 120 H320","none","#b07830",4))+mtext(280,107,"2 squares",14);
  if(s===2)b+=mmove(mcircle(400,120,9,c.green),-160,0,100)+mpath("M320 120 H400","none","#b07830",4)+mtext(360,107,"2 squares",14);
  label=["Original point: two squares left of the mirror.","Keep the reflected point on the same row.","Reflection: two squares to the right."][s];break;
 case "m71":{
  for(let j=0;j<2;j++){let x=165+j*310,y=108,r=76;for(let i=0;i<5;i++)b+=mpop(mpath(msector(x,y,r,90-i*72,90-(i+1)*72),s===0?"#f4c77d":"#f4eee3","#996332",2),i*85)}
  if(s>=1){for(let j=0;j<5;j++){let x=96+j*112;b+=mtext(x,225,"Person "+(j+1),14);for(let k=0;k<2;k++){let cx=x-15+k*30,cy=266;b+=mmove(mpath(msector(cx,cy,29,126,54),k===0?c.green:c.gold,"#996332",2),165+k*310-cx,108-cy,70*(j*2+k))}}}
  label=["Two identical pizzas, each cut into five equal slices.","Each person receives one slice from each pizza.","Each person gets 2/5 of one pizza."][s];break;}
 case "m7eq":{
  b=mbar(70,62,500,5,3,c.gold)+mtext(320,48,"3/5",22);
  if(s>=1){b+=mbar(70,170,500,5,3,c.green)+mtext(320,155,"Same bar, split into 15",19);for(let i=1;i<15;i++)if(i%3!==0){let x=70+i*500/15;b+=mtrace(mpath("M"+x+" 170 V222","none",c.ink,2),i*65)}b+=mpath("M370 51 V237","none","#a46a2c",2,'stroke-dasharray="6 4"');if(s===2)b+=mpop(mtext(320,269,"3/5 = 9/15",26),600)}
  label=["Three of five equal pieces shaded.","Split every fifth into three equal pieces.","3/5 = 9/15: same amount of chocolate."][s];break;}
 case "m7compare":
  b=mbar(70,63,500,7,4,c.gold)+mtext(320,47,"4/7",22)+mbar(70,172,500,9,4,c.green)+mtext(320,156,"4/9",22);
  if(s>=1)b+=mpath("M355.71 53 V125 M292.22 162 V234","none","#a3652a",3,'stroke-dasharray="5 4"');
  if(s===2)b+=mpop(mtext(320,270,"4/7 > 4/9",27));
  label=["Four shaded parts in both equal-sized bars.","Sevenths are wider than ninths.","Four sevenths is greater."][s];break;
 case "m7order":{
  b=mpath("M70 144 H570","none",c.ink,5);
  for(let i=0;i<=6;i++){let x=70+i*500/6;b+=mpop(mpath("M"+x+" 131 V157","none",c.ink,3)+mtext(x,186,i===0?"0":i===6?"1":i+"/6",18),i*75)}
  if(s>=1)b+=mmove(mcircle(70+5*500/6,144,12,c.gold),-5*500/6,0,200);
  label=["Divide 0 to 1 into six equal spaces.","Count five spaces from zero.","5/6 is one sixth before 1."][s];break;}
 case "m72": case "m7part": case "m7whole":{
  let total=id==="m72"?42:id==="m7part"?28:40,groups=id==="m72"?6:id==="m7part"?4:5,each=total/groups,known=id==="m7whole"?3:groups,shown=id==="m7whole"&&s===0?3:groups;
  const w=groups===6?165:groups===5?165:230,cols=groups===4?2:3,h=100,gap=12,startX=(640-(cols*w+(cols-1)*gap))/2;
  for(let i=0;i<shown;i++){let x=startX+(i%cols)*(w+gap),y=38+Math.floor(i/cols)*124,selected=id==="m72"?s===2&&i===0:id==="m7part"?s>=1&&i<3:id==="m7whole"?i<known:false;
    b+=mpop(mrect(x,y,w,h,selected?"#e1f4e8":"#fff",selected?"#23784c":"#adc8b6",10),i*70);
    for(let j=0;j<each;j++){let xx=x+20+(j%4)*32,yy=y+20+Math.floor(j/4)*29;let color=selected?c.green:c.gold;b+=mmove(mcircle(xx,yy,11,color),((i*each+j)%5-2)*28,-36-((i+j)%3)*13,(i*each+j)*16)}
    b+=mtext(x+w-22,y+87,each,17);
  }
  label=id==="m72"?["42 counters split into six equal groups.","42 ÷ 6 = 7 counters per group.","One sixth is one group: 7."][s]:id==="m7part"?["28 counters split into four equal groups of 7.","Select three groups: 7 × 3 = 21.","3/4 of 28 = 21, less than the whole."][s]:["Three known groups contain 24: each group has 8.","Add the two missing groups: five groups of 8.","The whole is 40; three groups are 24."][s];break;}
 case "m8turn":
  b=mclock([90,270,270][s]);label=["A quarter turn is 90°.","Three quarters = 270° clockwise.","North → east → south → west."][s];break;
 case "m81":
  if(s===0)b=mopening(95,215,180,35,"#2d8b5f",200,0,true)+mopening(440,215,100,110,"#b97c36",82,0,true);
  else {let x=294,y=239,p=mangle(x,y,200,35),q=mangle(x,y,100,110);b=mpath(msector(x,y,58,0,110),"#f4d9a0","none",0)+mpath(msector(x,y,44,0,35),"#94d8b0","none",0)+mmove(mpath("M"+x+" "+y+" H"+(x+200)+" M"+x+" "+y+" L"+p.join(" "),"none","#2d8b5f",6),-199,-24,70)+mmove(mpath("M"+x+" "+y+" H"+(x+100)+" M"+x+" "+y+" L"+q.join(" "),"none","#b97c36",7),146,-24,170)+mcircle(x,y,6,c.ink)+mtext(461,103,"35° · longer rays",18,"#256943")+mtext(194,115,"110° · shorter rays",18,"#8f5b26");if(s===2)b+=mpop(mtext(320,289,"110° > 35°",27),950)}
  label=["Locate both vertices.","Move the angles until the vertices and one ray line up.","110° is wider despite its shorter rays."][s];break;
 case "m82": case "m8bench": case "m83":{
  let a=value!==null?Math.max(5,Math.min(180,Number(value)||90)):id==="m82"?[35,90,125][s]:id==="m8bench"?145:[90,135,135][s];
  b=mopening(320,246,200,a,"#287d51",200,0,id!=="m83"||value!==null||s!==1)+mpath("M320 246 V46","none","#b48c43",2,'stroke-dasharray="7 7"')+mtext(350,43,"90° benchmark",15);
  label=value!==null?(a===90?"Right angle":a===180?"Straight angle":a<90?"Acute angle":"Obtuse angle")+" · "+a+"°":id==="m82"?["35° is acute.","90° is a right angle.","125° is obtuse."][s]:id==="m8bench"?["145° is larger than 90°.","145° is smaller than 180°.","145° is obtuse and closer to 180°."][s]:["90° and 180° are useful benchmarks.","Half of the 90° gap is 45°.","90° + 45° = 135°."][s];break;}
 case "m8measure": case "m8draw":{
  let a=id==="m8measure"?130:60;b=mprotractor(a,s,id==="m8draw");
  label=id==="m8measure"?["Place centre on the vertex.","Align baseline; follow the zero on the right.","Read 130° on the aligned scale, not 50°."][s]:["Draw the starting ray and align the centre.","Mark 60° on the correct scale.","Draw the second ray through the mark."][s];break;}
 case "m8dir":{
  b=mcircle(320,145,104,"#f1f7ef")+mtext(320,25,"N",23)+mtext(452,151,"E",23)+mtext(320,280,"S",23)+mtext(188,151,"W",23)+mpath("M320 54 V236 M229 145 H411","none","#c5dac9",2);
  b+='<g class="mathRotate" style="--from:90deg;--to:'+(s===0?90:0)+'deg;--origin:320px 145px">'+mrect(294,109,52,70,c.blue,c.ink,10)+mrect(296,104,48,39,c.gold,c.ink,8)+mcircle(309,119,4,c.ink)+mcircle(331,119,4,c.ink)+mpath("M320 104 V72 L310 84 M320 72 L330 84","none","#277b50",6)+'</g>';
  label=["Robot starts facing east.","Turn anticlockwise one quarter turn.","Robot now faces north."][s];break;}
 default:return {svg:"",label:""};
 }
 return {svg:msvg(b,label),label};
}
function motionWidget(d,stage=0,interactive=false){
 const f=motionFrame(d.id,stage),info=MOTION_INFO[d.id];if(!info)return "";
 const slider=interactive&&["m82","m8bench","m83"].includes(d.id),sort=interactive&&d.id==="m6sort",fraction=interactive&&["m71","m7eq","m7compare"].includes(d.id);
 return '<section class="mathMotion" data-motion-id="'+esc(d.id)+'" data-motion-stage="'+stage+'" data-interactive="'+(interactive?"yes":"no")+'"><div class="motionTop"><strong>'+esc(info[0])+'</strong><span>Watch the maths</span></div><div class="motionCanvas">'+f.svg+'</div><p class="motionCaption" aria-live="polite">'+esc(f.label)+'</p><div class="motionControls">'+(interactive?'<button type="button" class="secondary" data-motion-action="back" '+(stage===0?"disabled":"")+'>← Step</button><span class="motionStep">Step '+(stage+1)+' / 3</span><button type="button" class="primary" data-motion-action="next" '+(stage===2?"disabled":"")+'>Next step →</button>':'')+'<button type="button" class="secondary" data-motion-action="replay">↻ Replay movement</button></div>'+(slider?'<div class="angleLab"><label for="motionAngle">Explore another opening</label><input id="motionAngle" data-motion-angle type="range" min="5" max="180" step="5" value="'+(d.id==="m82"?35:d.id==="m8bench"?145:90)+'"><span data-angle-readout>Move the slider to change the angle.</span></div>':'')+(sort?'<div class="angleLab"><label for="sortDiagram">Choose a sorting diagram</label><select id="sortDiagram" data-motion-sort><option value="carroll">Carroll diagram</option><option value="venn">Venn diagram</option></select><p>Try sorting a non-square rhombus: which region fits?</p><div class="sortChoices"><button type="button" class="secondary" data-sort-answer="equal">Four equal sides only</button><button type="button" class="secondary" data-sort-answer="both">Both rules</button><button type="button" class="secondary" data-sort-answer="neither">Neither</button></div><p data-sort-feedback aria-live="polite"></p></div>':'')+(fraction?'<div class="angleLab"><strong>Try your own fraction</strong><p>Tap the pieces to shade them, then read the fraction.</p><label for="fractionParts">Equal parts</label><select id="fractionParts" data-fraction-parts>'+[2,3,4,5,6,8,10,12].map(n=>'<option value="'+n+'" '+(n===4?'selected':'')+'>'+n+'</option>').join("")+'</select><div class="tapFraction" data-fraction-bar></div><p data-fraction-readout aria-live="polite"></p></div>':'')+'</section>';
}
function wireMathMotion(root){
 const wrap=root.querySelector(".mathMotion");if(!wrap)return;
 let stage=Number(wrap.dataset.motionStage),angle=null,id=wrap.dataset.motionId,sortMode=null;
 function redraw(){let f=motionFrame(id,stage,sortMode||angle);wrap.querySelector(".motionCanvas").innerHTML=f.svg;wrap.querySelector(".motionCaption").textContent=f.label;let label=wrap.querySelector(".motionStep");if(label)label.textContent="Step "+(stage+1)+" / 3";let back=wrap.querySelector('[data-motion-action="back"]'),next=wrap.querySelector('[data-motion-action="next"]');if(back)back.disabled=stage===0;if(next)next.disabled=stage===2}
 wrap.querySelectorAll("[data-motion-action]").forEach(b=>{b.onclick=()=>{if(b.dataset.motionAction==="back"){stage=Math.max(0,stage-1);angle=null}else if(b.dataset.motionAction==="next"){stage=Math.min(2,stage+1);angle=null}redraw()}});
 let slider=wrap.querySelector("[data-motion-angle]");if(slider)slider.oninput=()=>{angle=Number(slider.value);redraw();wrap.querySelector("[data-angle-readout]").textContent=angle+"° · "+(angle===90?"right":angle===180?"straight":angle<90?"acute":"obtuse")};
 let sort=wrap.querySelector("[data-motion-sort]");if(sort)sort.onchange=()=>{sortMode=sort.value==="venn"?"venn":null;redraw()};
 wrap.querySelectorAll("[data-sort-answer]").forEach(b=>b.onclick=()=>{const ok=b.dataset.sortAnswer==="equal";wrap.querySelector("[data-sort-feedback]").textContent=ok?"Correct! A non-square rhombus has four equal sides but no right angles.":"Try again: a non-square rhombus has four equal sides but no right angles."});
 let parts=wrap.querySelector("[data-fraction-parts]"),bar=wrap.querySelector("[data-fraction-bar]");if(parts&&bar){let selected=new Set();function draw(){let n=Number(parts.value)||4;bar.innerHTML=Array.from({length:n},(_,i)=>'<button type="button" data-piece="'+i+'" aria-label="Part '+(i+1)+'" aria-pressed="'+selected.has(i)+'" class="'+(selected.has(i)?"shaded":"")+'">'+(i+1)+'</button>').join("");wrap.querySelector("[data-fraction-readout]").textContent=selected.size+"/"+n+" of the whole is shaded.";bar.querySelectorAll("[data-piece]").forEach(b=>b.onclick=()=>{let i=Number(b.dataset.piece);if(selected.has(i))selected.delete(i);else selected.add(i);draw();let next=bar.querySelector('[data-piece="'+i+'"]');if(next)next.focus()})}parts.onchange=()=>{selected.clear();draw()};draw()}
}
