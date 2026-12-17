"use strict";
// Phase 12: original low-ink vector illustrations; no external images or fonts.
function ealPremiumDraw(ctx,key,x,y,w,letterOffset=0){
 const [,mode,topic,raw]=key.split("|"),words=raw.split(",");
 if(mode==="grid"){
  if(words.length!==4)throw Error("Bingo board requires four pictures");
  const row1=ealPremiumDraw(ctx,"eal-premium|blank|"+topic+"|"+words.slice(0,2).join(","),x,y,w,0);
  const row2=ealPremiumDraw(ctx,"eal-premium|blank|"+topic+"|"+words.slice(2).join(","),x,y+row1+12,w,2);
  return row1+12+row2;
 }
 const count=words.length,cw=w/count,gap=8,h=148;
 const ink="#29443e",green="#cce1cc",blue="#d8e9f4",gold="#f8e7b7",pink="#f3d8d2",white="#ffffff",grey="#e6eae8";
 function drawIcon(word){
  const L=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()};
  const rect=(a,b,c,d,fill=white)=>{ctx.fillStyle=fill;ctx.fillRect(a,b,c,d);ctx.strokeRect(a,b,c,d)};
  const ell=(a,b,rx,ry,fill=white)=>{ctx.beginPath();ctx.ellipse(a,b,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.stroke()};
  const circ=(a,b,r,fill=white)=>ell(a,b,r,r,fill);
  const poly=(points,fill=white)=>{ctx.beginPath();points.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.stroke()};
  const txt=(t,a,b,size=12)=>{ctx.font="bold "+size+"px Arial";ctx.fillStyle=ink;ctx.textAlign="center";ctx.fillText(t,a,b)};
  const arc=(a,b,r,start,end)=>{ctx.beginPath();ctx.arc(a,b,r,start,end);ctx.stroke()};
  const arrow=(a,b,c,d)=>{L(a,b,c,d);const t=Math.atan2(d-b,c-a);L(c,d,c-8*Math.cos(t-.55),d-8*Math.sin(t-.55));L(c,d,c-8*Math.cos(t+.55),d-8*Math.sin(t+.55))};
  const face=(kind)=>{circ(0,0,31,gold);circ(-10,-7,2,ink);circ(10,-7,2,ink);if(kind==="tired"){L(-17,-9,-5,-9);L(5,-9,17,-9);ell(0,13,6,8,white);txt("z",31,-23,14)}else if(kind==="calm"){arc(-10,-7,5,0,Math.PI);arc(10,-7,5,0,Math.PI);arc(0,3,10,0,Math.PI)}else{arc(0,4,14,0,Math.PI);if(kind==="excited"){for(const i of [-1,1]){L(i*32,-20,i*44,-27);L(i*35,0,i*46,0)}}if(kind==="proud"){poly([[25,16],[37,16],[37,32],[31,29],[25,32]],pink);circ(31,15,7,gold)}}};
  const tree=(a,b,s=1)=>{ctx.save();ctx.translate(a,b);ctx.scale(s,s);rect(-4,0,8,30,gold);circ(0,-12,20,green);circ(-13,-3,13,green);circ(13,-3,13,green);ctx.restore()};
  const wave=(a,b,c)=>{for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(a+i*c/3,b,c/6,3,0,0,Math.PI);ctx.stroke()}};
  ctx.strokeStyle=ink;ctx.lineWidth=1.9;ctx.lineCap="round";ctx.lineJoin="round";

  const skin="#e9c9aa",hair="#66534b";
  const rounded=(x,y,w,h,c=white,r=7)=>{ctx.beginPath();if(typeof ctx.roundRect==="function")ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);ctx.fillStyle=c;ctx.fill();ctx.stroke()};
  const limb=(a,b,c,d,col=skin,width=9)=>{ctx.lineWidth=width+3;L(a,b,c,d);ctx.save();ctx.strokeStyle=col;ctx.lineWidth=width;L(a,b,c,d);ctx.restore();ctx.lineWidth=1.9};
  const head=(x,y,r=12)=>{circ(x,y,r,skin);ctx.beginPath();ctx.arc(x,y-2,r,Math.PI,2*Math.PI);ctx.fillStyle=hair;ctx.fill();ctx.stroke();circ(x-4,y+1,1.2,ink);circ(x+4,y+1,1.2,ink);arc(x,y+3,4,0,Math.PI)};
  const child=(pose)=>{const sit=["read","write","eat","drink","sit"].includes(pose),run=pose==="run"||pose==="walk"||pose==="play";head(-10,-27,12);rounded(-22,-14,24,31,green,6);
   if(sit){limb(-12,13,13,14,blue,10);limb(13,14,13,35,blue,9);rounded(8,33,17,7,grey,3);rounded(-31,16,27,6,gold,2);L(-29,22,-29,38)}
   else if(run){limb(-15,15,-33,33,blue,9);limb(-5,15,18,24,blue,9);limb(18,24,23,37,blue,8);rounded(-39,32,15,7,grey,3);rounded(19,34,16,7,grey,3)}
   else{limb(-17,15,-19,34,blue,9);limb(-4,15,1,34,blue,9);rounded(-25,33,15,7,grey,3);rounded(-3,33,15,7,grey,3)}
   if(["read","write","eat","drink","wash","dress"].includes(pose)){limb(-19,-9,-1,5);limb(-1,5,20,pose==="drink"?-12:5);limb(0,-8,18,pose==="drink"?-12:5);}
   else {limb(-20,-8,-32,run?-18:8);limb(0,-8,15,run?-16:8)}
  };
  if(topic==="numbers"){const n=["one","two","three","four","five","six","seven","eight"].indexOf(word)+1;if(n<1)return false;for(let i=0;i<n;i++){const a=(i%4)*22-33,b=Math.floor(i/4)*29-(n>4?14:0);circ(a,b,8,gold);ell(a+3,b-8,5,2,green)}return true}
  if(topic==="positions"){
   const box=(x,y,w=40,h=30)=>{rect(x,y,w,h,gold);poly([[x,y],[x+9,y-8],[x+w+9,y-8],[x+w,y]],white);poly([[x+w,y],[x+w+9,y-8],[x+w+9,y+h-8],[x+w,y+h]],grey)};
   if(word==="between"){box(-45,0,26,28);box(15,0,26,28);circ(-1,12,8,blue)}
   else if(word==="in"){box(-25,3,42,30);ell(-4,1,18,8,white);circ(-4,-5,10,blue);rect(-25,7,42,25,gold)}
   else if(word==="behind"){circ(4,-10,15,blue);box(-23,0,44,29)}
   else if(word==="under"){rect(-34,-19,68,9,gold);L(-29,-10,-29,36);L(29,-10,29,36);circ(0,19,10,blue)}
   else if(word==="below"){box(-23,-31,42,23);circ(0,23,10,blue);L(-35,-1,35,-1)}
   else if(word==="above"){box(-23,9,42,23);circ(0,-24,10,blue)}
   else if(word==="on"){box(-23,2,42,29);circ(-1,-17,10,blue)}
   else if(word==="next to"){box(-37,-3,39,30);circ(29,13,10,blue)}
   else return false;return true;
  }
  if(topic==="directions"){
   const thickArrow=(a,b,c,d)=>{ctx.save();ctx.strokeStyle="#39775f";ctx.lineWidth=7;arrow(a,b,c,d);ctx.restore()};
   if(word==="stop"){poly([[-14,-30],[14,-30],[30,-14],[30,14],[14,30],[-14,30],[-30,14],[-30,-14]],pink);txt("!",0,12,29)}
   else if(word==="start"){circ(0,0,30,green);poly([[-9,-17],[17,0],[-9,17]],white)}
   else if(word==="turn"){L(-28,28,-28,-15);thickArrow(-28,-15,28,-15)}
   else if(word==="straight"){L(-18,-36,-18,36);L(18,-36,18,36);thickArrow(0,29,0,-29)}
   else {const z={left:[32,0,-32,0],right:[-32,0,32,0],up:[0,31,0,-31],down:[0,-31,0,31]}[word];if(!z)return false;thickArrow(...z)}return true;
  }
  if(topic==="maths"){
   if(word==="circle"||word==="whole")circ(0,0,29,blue);
   else if(word==="square")rect(-28,-28,56,56,green);
   else if(word==="triangle")poly([[0,-32],[-34,29],[34,29]],gold);
   else if(word==="rectangle")rect(-39,-23,78,46,blue);
   else if(word==="half"){circ(0,0,29,white);ctx.beginPath();ctx.moveTo(0,-29);ctx.arc(0,0,29,-Math.PI/2,Math.PI/2);ctx.closePath();ctx.fillStyle=green;ctx.fill();ctx.stroke();L(0,-29,0,29)}
   else if(word==="equal"||word==="more"){for(let i=0;i<3;i++)circ(-24+i*24,-18,8,green);for(let i=0;i<(word==="equal"?3:1);i++)circ(-24+i*24,17,8,blue);L(-40,0,40,0)}else return false;return true;
  }
  if(topic==="body"){
   if(word==="head"){head(0,0,31);ell(-29,0,5,10,skin);ell(29,0,5,10,skin);L(-9,31,-9,39);L(9,31,9,39)}
   else if(word==="eye"){poly([[-40,0],[-24,-14],[0,-21],[24,-14],[40,0],[24,14],[0,21],[-24,14]],white);circ(0,0,15,blue);circ(0,0,6,ink);circ(-4,-4,2,white)}
   else if(word==="ear"){ell(0,0,23,33,skin);ctx.beginPath();ctx.ellipse(0,-4,12,21,0,Math.PI,Math.PI*2);ctx.stroke();arc(0,10,8,0,Math.PI)}
   else if(word==="nose"){poly([[0,-33],[-18,12],[-13,22],[13,22],[19,13],[4,-33]],skin);ell(-8,15,4,2,hair);ell(9,15,4,2,hair)}
   else if(word==="mouth"){ell(0,0,36,16,pink);ctx.beginPath();ctx.moveTo(-34,0);ctx.quadraticCurveTo(0,13,34,0);ctx.stroke()}
   else if(word==="hand"){poly([[-21,37],[-27,11],[-38,-5],[-31,-12],[-17,0],[-18,-25],[-11,-30],[-6,-5],[-5,-37],[3,-37],[6,-6],[10,-32],[18,-31],[17,-5],[23,-23],[30,-20],[27,14],[17,37]],skin);L(-14,9,2,17);L(2,17,13,12)}
   else if(word==="foot"){poly([[-16,-33],[9,-33],[10,-3],[31,8],[39,20],[34,28],[-19,28],[-23,12]],skin);for(let j=0;j<4;j++)L(34-j*6,16,34-j*6,23)}
   else if(word==="arm"){limb(-28,-25,-5,8,skin,17);limb(-5,8,26,-16,skin,13);ell(31,-21,9,12,skin);L(28,-28,35,-20)}else return false;return true;
  }
  if(topic==="science"){
   const cube=(x,y,sz)=>{poly([[x-sz,y-sz],[x,y-sz*1.5],[x+sz,y-sz],[x+sz,y+sz],[x,y+sz*1.35],[x-sz,y+sz]],blue);L(x-sz,y-sz,x,y-sz*.6);L(x,y-sz*.6,x+sz,y-sz);L(x,y-sz*.6,x,y+sz*1.35)};
   const puddle=(x,y)=>ell(x,y,18,8,blue);
   if(word==="solid")cube(0,0,26);
   else if(word==="liquid"){poly([[-25,-32],[-19,32],[19,32],[25,-32]],white);poly([[-21,-3],[-18,30],[18,30],[21,-3]],blue);L(-18,4,18,4)}
   else if(word==="gas"){for(let j=0;j<8;j++)circ(-30+(j%4)*20,-25+Math.floor(j/4)*48,4,blue);for(let j=0;j<3;j++)arrow(-27+j*25,-4,-17+j*25,6)}
   else if(word==="melt"){cube(-26,0,14);arrow(-8,0,8,0);puddle(25,13)}
   else if(word==="freeze"){puddle(-27,13);arrow(-8,0,8,0);cube(25,0,14)}
   else if(["plant","root","leaf"].includes(word)){rect(-36,17,72,20,gold);L(0,18,0,-31);ell(-13,-7,15,7,green);ell(13,-20,15,7,green);for(let j=-1;j<=1;j++)L(0,18,j*20,35);if(word==="root")arrow(43,35,17,29);if(word==="leaf")arrow(43,-32,21,-23)}
   else return false;return true;
  }
  if(topic==="actions"||topic==="routines"){
   if(word==="sleep"||word==="wake up"){rounded(-42,0,84,30,blue,5);rect(-42,-9,6,45,gold);rect(36,19,6,17,gold);rounded(-34,3,25,12,white,5);head(-21,1,10);rounded(-8,2,40,18,green,6);if(word==="wake up"){circ(28,-24,11,gold);for(let i=0;i<8;i++){let a=i*Math.PI/4;L(28+14*Math.cos(a),-24+14*Math.sin(a),28+18*Math.cos(a),-24+18*Math.sin(a))}arrow(-13,-13,-13,-34)}else txt("z z",12,-19,15);return true}
   child(word);
   if(word==="read"){poly([[4,-5],[21,-10],[39,-5],[39,14],[21,10],[4,14]],white);L(21,-10,21,10);L(8,0,17,-2);L(25,-2,34,0)}
   else if(word==="write"){rect(7,6,35,19,white);L(11,12,36,12);L(11,18,36,18);limb(22,9,34,-11,gold,4)}
   else if(word==="eat"){ell(28,12,15,7,white);for(let i=0;i<3;i++)circ(21+i*7,10,3,gold);L(19,1,28,12)}
   else if(word==="drink"){poly([[16,-23],[34,-23],[31,-1],[19,-1]],white);poly([[18,-12],[32,-12],[31,-2],[19,-2]],blue)}
   else if(word==="wash"){rect(9,12,32,14,blue);L(34,10,34,-9);L(34,-9,20,-9);for(let j=0;j<3;j++)L(20+j*4,-5,20+j*4,3)}
   else if(word==="dress"){poly([[11,-6],[22,-12],[31,-6],[39,4],[33,9],[29,4],[29,23],[13,23],[13,4],[8,9],[2,4]],pink)}
   else if(word==="play")circ(30,30,10,gold);
   else if(word==="run"){L(-43,-11,-31,-11);L(-43,1,-31,1)}
   else if(word==="walk")arrow(18,27,39,27);
   else if(word!=="sit")return false;return true;
  }

  switch(word){

   case "apple":ell(-13,5,19,25,pink);ell(13,5,19,25,pink);L(0,-17,4,-34);ell(14,-29,12,5,green);break;
   case "banana":ctx.beginPath();ctx.moveTo(-35,-18);ctx.quadraticCurveTo(-17,25,35,2);ctx.quadraticCurveTo(12,40,-15,28);ctx.quadraticCurveTo(-42,15,-35,-18);ctx.fillStyle=gold;ctx.fill();ctx.stroke();L(-35,-18,-39,-25);break;
   case "bread":rounded(-32,-12,64,46,gold,8);ell(0,-11,37,22,gold);rounded(-24,-12,48,37,white,8);break;
   case "milk":poly([[-23,-21],[-9,-34],[20,-34],[29,-21],[29,34],[-23,34]],white);poly([[-23,-21],[29,-21],[20,-34],[-9,-34]],blue);rect(-21,0,48,21,blue);break;
   case "shirt":poly([[-16,-29],[-35,-20],[-43,-2],[-25,7],[-18,-2],[-18,33],[18,33],[18,-2],[25,7],[43,-2],[35,-20],[16,-29],[0,-19]],green);break;
   case "trousers":poly([[-26,-33],[26,-33],[30,33],[8,33],[0,-5],[-8,33],[-30,33]],blue);L(-26,-23,26,-23);L(0,-23,0,-5);break;
   case "hat":ell(0,13,40,12,gold);poly([[-24,8],[-20,-26],[20,-26],[24,8]],gold);rect(-23,0,46,8,green);break;
   case "shoes":for(const a of [-20,20]){poly([[a-14,-20],[a+4,-20],[a+6,2],[a+17,11],[a+17,25],[a-15,25]],blue);L(a-12,17,a+16,17);L(a-9,-9,a+5,-9);L(a-9,-3,a+5,-3)}break;
   case "bus":rounded(-43,-26,86,44,gold,7);for(let j=0;j<4;j++)rect(-36+j*18,-19,14,17,blue);circ(-27,20,10,grey);circ(27,20,10,grey);break;
   case "car":poly([[-43,2],[-27,-5],[-15,-23],[18,-23],[30,-5],[43,2],[43,18],[-43,18]],pink);poly([[-24,-5],[-13,-19],[15,-19],[25,-5]],blue);L(0,-19,0,-5);circ(-24,20,10,grey);circ(24,20,10,grey);break;
   case "boat":poly([[-43,12],[43,12],[26,29],[-26,29]],gold);L(0,10,0,-34);poly([[3,-31],[3,7],[34,7]],blue);wave(-42,36,84);break;
   case "bike":circ(-28,13,19,white);circ(28,13,19,white);poly([[-28,13],[-7,-15],[9,13]],green);L(-7,-15,20,-15);L(20,-15,28,13);L(-16,-18,0,-18);break;
   case "sun":circ(0,0,20,gold);for(let i=0;i<8;i++){let a=i*Math.PI/4;L(Math.cos(a)*25,Math.sin(a)*25,Math.cos(a)*36,Math.sin(a)*36)}break;
   case "cloud":case "rain":case "snow":ell(-21,-5,17,13,grey);ell(0,-15,22,17,grey);ell(22,-4,18,13,grey);rounded(-34,-6,68,16,grey,7);if(word!=="cloud")for(let i=-24;i<=24;i+=24){if(word==="rain"){ctx.save();ctx.strokeStyle="#4d87a5";L(i,16,i-5,30);ctx.restore()}else{L(i-5,23,i+5,23);L(i,18,i,28);L(i-4,19,i+4,27)}}break;
   case "fish":ell(-8,0,29,17,blue);poly([[20,0],[42,-18],[42,18]],green);circ(-24,-4,2,ink);arc(-15,0,10,-1.2,1.2);break;
   case "bird":ell(-7,10,26,18,blue);circ(13,-13,15,blue);poly([[28,-13],[43,-7],[28,-3]],gold);ell(-8,8,13,7,green);circ(17,-17,2,ink);L(-4,28,-5,36);break;
   case "cat":case "dog":circ(0,-2,28,word==="cat"?gold:skin);if(word==="cat"){poly([[-25,-15],[-30,-35],[-9,-27]],gold);poly([[9,-27],[30,-35],[25,-15]],gold);for(let a of [-1,1]){L(a*16,9,a*40,5);L(a*16,13,a*40,17)}}else{ell(-28,-9,9,21,hair);ell(28,-9,9,21,hair)}circ(-9,-7,2,ink);circ(9,-7,2,ink);circ(0,7,3,ink);arc(0,9,8,0,Math.PI);break;
   case "bed":rounded(-40,-5,80,27,blue,5);rounded(-37,-22,22,18,white,5);rect(-41,-29,5,64,gold);rect(36,21,5,14,gold);break;
   case "table":poly([[-40,-17],[28,-17],[42,-5],[-26,-5]],gold);rect(-26,-5,68,8,gold);L(-35,-9,-35,34);L(-25,3,-25,34);L(34,3,34,34);break;
   case "door":rect(-26,-35,52,70,gold);rect(-20,-29,40,58,blue);circ(14,3,3,ink);break;
   case "happy":case "sad":case "angry":case "worried":{circ(0,0,32,gold);circ(-11,-8,2,ink);circ(11,-8,2,ink);if(word==="happy")arc(0,4,14,0,Math.PI);else if(word==="sad"){arc(0,23,12,Math.PI,Math.PI*2);ell(-18,6,3,6,blue)}else if(word==="worried"){ell(0,16,6,9,white);L(-20,-18,-5,-22);L(5,-22,20,-18)}else{L(-12,17,12,17);L(-20,-20,-5,-14);L(20,-20,5,-14)}break}
   case "moon":circ(0,0,30,grey);circ(-9,-8,5,white);circ(12,12,7,white);circ(7,-15,4,white);break;
   case "star":{const pts=[];for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,rr=i%2?14:34;pts.push([Math.cos(a)*rr,Math.sin(a)*rr])}poly(pts,gold);break}
   case "rocket":poly([[0,-38],[-17,-10],[-17,20],[17,20],[17,-10]],white);circ(0,-5,7,blue);poly([[-17,5],[-28,25],[-17,20]],pink);poly([[17,5],[28,25],[17,20]],pink);poly([[-8,22],[0,39],[8,22]],gold);break;
   case "tree":tree(0,-1,1);break;
   case "flower":L(0,0,0,36);ell(-10,19,12,5,green);ell(10,25,12,5,green);for(let i=0;i<6;i++){let a=i*Math.PI/3;circ(Math.cos(a)*18,Math.sin(a)*18-8,10,pink)}circ(0,-8,8,gold);break;
   case "mountain":poly([[-43,30],[-8,-34],[15,8],[30,-12],[44,30]],grey);poly([[-21,-10],[-8,-34],[6,-10],[-3,-6],[-12,-15]],white);break;
   case "river":poly([[-42,-35],[5,-35],[30,-8],[6,16],[30,37],[-9,37],[-31,16],[-7,-8]],blue);wave(-18,9,42);break;

   case "pencil":poly([[-37,24],[23,-36],[34,-25],[-26,35],[-39,38]],gold);poly([[-37,24],[-26,35],[-39,38]],white);poly([[-36,32],[-32,36],[-39,38]],ink);L(18,-31,29,-20);L(-29,23,24,-30);break;
   case "book":poly([[-41,-26],[-4,-20],[0,-14],[4,-20],[41,-26],[41,29],[4,35],[0,30],[-4,35],[-41,29]],green);poly([[-35,-22],[0,-14],[35,-22],[35,24],[0,30],[-35,24]],white);L(0,-14,0,30);for(let a of [-1,1])for(let j=0;j<4;j++)L(a*8,-8+j*9,a*29,-12+j*9);break;
   case "ruler":rect(-43,-14,86,28,gold);for(let j=0;j<15;j++)L(-39+j*5.5,-14,-39+j*5.5,j%5===0?2:-6);break;
   case "bag":ell(0,-26,15,12,white);rect(-30,-22,60,55,blue);rect(-21,6,42,20,green);L(-19,-12,19,-12);L(-17,13,17,13);L(-30,-14,-37,28);L(30,-14,37,28);break;
   case "desk":poly([[-40,-20],[25,-20],[42,-7],[-24,-7]],gold);rect(-24,-7,66,10,gold);rect(-38,3,28,18,green);L(-38,-19,-38,35);L(39,3,39,35);L(-22,3,-22,35);L(28,3,28,35);L(-32,11,-17,11);break;
   case "chair":rect(-22,-34,38,30,green);poly([[-22,1],[16,1],[31,13],[-9,13]],gold);L(-22,-4,-22,33);L(-9,13,-9,37);L(31,13,31,37);L(16,-4,16,27);break;
   case "board":rect(-44,-30,88,55,green);rect(-39,-25,78,45,white);L(-30,13,28,13);txt("abc",0,3,24);L(-37,28,-37,37);L(37,28,37,37);break;
   case "eraser":poly([[-36,8],[-12,-25],[34,-7],[11,26]],pink);poly([[-36,8],[11,26],[11,34],[-36,16]],grey);poly([[11,26],[34,-7],[34,1],[11,34]],pink);L(-9,-24,35,-7);break;
   case "pen":poly([[-33,29],[19,-30],[31,-20],[-22,39]],blue);poly([[-33,29],[-22,39],[-38,42]],grey);L(19,-30,31,-20);L(22,-20,7,-3);break;
   case "teacher":circ(-14,-23,13,gold);poly([[-29,-8],[0,-8],[11,27],[-39,27]],green);rect(9,-28,34,28,white);L(0,0,29,-13);L(-28,26,-28,39);L(0,26,0,39);txt("A",25,-10,16);break;
   case "rice":ell(0,3,35,18,white);poly([[-35,3],[-27,27],[27,27],[35,3]],blue);for(let i=0;i<9;i++)ell((i%3-1)*15,(Math.floor(i/3)-1)*6,5,2,white);break;
   case "water":poly([[-24,-28],[24,-28],[18,33],[-18,33]],white);poly([[-21,-3],[21,-3],[18,32],[-18,32]],blue);L(-16,4,16,4);break;
   case "egg":ell(0,1,25,34,white);break;
   case "orange":circ(0,3,30,gold);ell(8,-29,13,5,green);L(0,-28,4,-36);for(let i=0;i<5;i++)circ(-15+i*7,10+(i%2)*8,1,ink);break;
   case "coat":poly([[-13,-35],[-34,-20],[-43,12],[-26,18],[-19,0],[-19,36],[19,36],[19,0],[26,18],[43,12],[34,-20],[13,-35],[0,-22]],blue);L(0,-22,0,35);for(let i=0;i<4;i++)circ(5,-10+i*11,1.5,ink);break;
   case "socks":for(const a of [-18,18])poly([[a-11,-31],[a+9,-31],[a+9,8],[a+17,17],[a+17,29],[a-14,29],[a-14,10]],a===-18?green:blue);break;
   case "shorts":poly([[-31,-24],[31,-24],[35,25],[7,25],[0,2],[-7,25],[-35,25]],green);L(-31,-15,31,-15);break;
   case "scarf":poly([[-34,-22],[24,-22],[34,-11],[24,0],[8,0],[8,32],[-8,32],[-8,0],[-34,0]],pink);for(let j=-5;j<9;j+=4)L(j,32,j,39);break;
   case "train":rect(-41,-20,58,39,blue);rect(17,-30,25,49,green);rect(22,-23,14,13,white);for(let i=0;i<3;i++)rect(-34+i*16,-13,11,14,white);for(const a of [-28,2,28])circ(a,21,8,grey);L(-45,33,45,33);break;
   case "plane":poly([[-43,0],[-14,-5],[-27,-29],[-11,-30],[10,-6],[38,-5],[43,0],[38,5],[10,6],[-11,30],[-27,29],[-14,5]],blue);break;
   case "ticket":rect(-43,-22,86,44,gold);for(let j=-19;j<22;j+=7)L(18,j,18,j+3);txt("A12",-12,2,13);L(-33,12,8,12);break;
   case "station":poly([[-43,-11],[0,-34],[43,-11]],green);rect(-37,-11,74,40,white);rect(-9,2,18,27,blue);rect(-29,-3,13,13,blue);rect(16,-3,13,13,blue);L(-43,34,43,34);break;
   case "wind":for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(-42,-19+j*20);ctx.lineTo(17,-19+j*20);ctx.quadraticCurveTo(43,-19+j*20,34,-32+j*20);ctx.stroke()}break;
   case "storm":ell(-17,-13,22,17,grey);ell(4,-23,25,17,grey);ell(22,-9,22,17,grey);poly([[-2,4],[14,4],[4,21],[18,21],[-8,42],[-1,23],[-15,23]],gold);L(-30,12,-38,29);L(29,12,21,29);break;
   case "hot":case "cold":rect(-7,-34,14,54,white);circ(0,26,13,word==="hot"?pink:blue);rect(-3,word==="hot"?-27:7,6,22-(word==="hot"?-27:7),word==="hot"?pink:blue);for(let j=-26;j<15;j+=9)L(9,j,16,j);if(word==="hot"){circ(28,-19,10,gold);for(let i=0;i<8;i++)L(28+Math.cos(i*Math.PI/4)*13,-19+Math.sin(i*Math.PI/4)*13,28+Math.cos(i*Math.PI/4)*18,-19+Math.sin(i*Math.PI/4)*18)}else{L(20,-23,36,-23);L(28,-31,28,-15);L(22,-29,34,-17);L(22,-17,34,-29)}break;
   case "frog":ell(0,15,28,20,green);circ(-15,-10,13,green);circ(15,-10,13,green);circ(-15,-12,4,ink);circ(15,-12,4,ink);arc(0,3,15,0,Math.PI);ell(-27,23,13,7,green);ell(27,23,13,7,green);break;
   case "duck":ell(-9,12,31,19,gold);circ(15,-14,15,gold);poly([[29,-14],[44,-8],[29,-4]],pink);circ(18,-17,2,ink);ell(-12,10,15,9,gold);wave(-42,34,84);break;
   case "nest":ell(0,12,39,20,gold);for(const a of [-17,0,17])ell(a,0,9,14,white);for(let j=0;j<4;j++)L(-32+j*13,18,2+j*9,30);break;
   case "pond":ell(0,9,43,25,blue);for(const a of [-36,35]){L(a,3,a-3,-24);L(a+5,5,a+10,-18);L(a-3,-24,a-3,-29)}wave(-21,9,45);break;
   case "window":rect(-34,-33,68,66,blue);L(0,-33,0,33);L(-34,0,34,0);L(-41,35,41,35);break;
   case "kitchen":rect(-42,0,84,34,green);rect(-42,-7,84,7,grey);rect(-35,7,24,20,white);rect(-4,7,39,20,white);ell(16,-12,15,5,blue);L(16,-17,16,-29);L(16,-29,25,-29);circ(-25,-15,8,grey);break;
   case "bathroom":rect(-41,0,82,26,blue);ell(0,0,41,8,white);L(-29,26,-29,34);L(29,26,29,34);L(24,-8,24,-29);L(24,-29,36,-29);L(36,-29,36,-20);for(let j=0;j<3;j++)L(31+j*5,-16,31+j*5,-9);break;
   case "lamp":poly([[-27,-28],[27,-28],[36,5],[-36,5]],gold);L(0,5,0,30);ell(0,33,23,5,grey);L(-11,6,-17,18);L(11,6,17,18);break;
   case "calm":case "excited":case "tired":case "proud":face(word);break;
   case "Earth":circ(0,0,33,blue);poly([[-16,-26],[-5,-19],[-8,-8],[-21,-2],[-24,8],[-30,5],[-27,-14]],green);poly([[4,-20],[22,-18],[28,-6],[16,0],[15,17],[4,29],[-3,13],[3,2],[-4,-5]],green);break;
   case "planet":circ(0,0,26,gold);ctx.save();ctx.rotate(-.28);ctx.beginPath();ctx.ellipse(0,0,45,12,0,0,Math.PI*2);ctx.stroke();ctx.restore();break;
   case "orbit":circ(0,0,15,gold);ctx.beginPath();ctx.ellipse(0,0,44,29,0,0,Math.PI*2);ctx.stroke();circ(31,-20,7,blue);arrow(-36,17,-44,5);break;
   case "astronaut":circ(0,-21,17,white);circ(0,-21,12,blue);rect(-18,-3,36,30,grey);rect(-13,4,26,12,white);L(-18,0,-32,18);L(18,0,32,18);L(-12,27,-14,40);L(12,27,14,40);break;
   case "forest":tree(-26,5,.85);tree(24,5,.85);tree(0,0,1.1);break;
   case "waterfall":poly([[-44,-31],[-3,-31],[-3,18],[44,18],[44,34],[-44,34]],grey);poly([[-34,-29],[-12,-29],[6,-14],[6,19],[30,27],[30,33],[-5,33],[-15,19],[-15,-12]],blue);L(-6,-8,-6,14);wave(10,26,27);break;
   case "rock":poly([[-38,21],[-30,-9],[-9,-29],[17,-24],[36,5],[26,25]],grey);L(-30,-9,-9,10);L(-9,10,17,-24);L(-9,10,26,25);break;
   case "lake":poly([[-43,-7],[-24,-30],[-6,-7],[12,-26],[43,-7]],grey);ell(0,16,43,17,blue);wave(-25,15,50);break;
   default:return false;
  }
  return true;
 }
 if(mode==="scene"){
  const sceneH=104,scale=.76;
  ctx.save();ctx.translate(x,y);ctx.strokeStyle="#b9cfc1";ctx.lineWidth=.9;ctx.strokeRect(4,1,w-8,sceneH-2);
  const floorY=82;ctx.fillStyle="#f4f8f4";ctx.fillRect(5,floorY,w-10,sceneH-floorY-2);ctx.beginPath();ctx.moveTo(5,floorY);ctx.lineTo(w-5,floorY);ctx.stroke();
  // Context backgrounds are intentionally generic, not answers to the reading questions.
  if(["school","home","routines","actions","body","positions","feelings","numbers","maths","science"].includes(topic)){
   ctx.strokeStyle="#d7e1dd";ctx.strokeRect(16,12,57,45);ctx.beginPath();ctx.moveTo(44,12);ctx.lineTo(44,57);ctx.moveTo(16,34);ctx.lineTo(73,34);ctx.stroke();
   ctx.strokeRect(w-84,15,65,43);
  }else if(["nature","animals","weather","travel","clothes"].includes(topic)){
   ctx.strokeStyle="#c9d8cf";ctx.beginPath();ctx.moveTo(10,68);ctx.quadraticCurveTo(w*.25,28,w*.5,68);ctx.quadraticCurveTo(w*.78,29,w-10,68);ctx.stroke();
  }else if(topic==="space"){for(let j=0;j<12;j++){ctx.fillStyle="#b4c8be";ctx.fillRect(16+(j*47)%(w-30),8+(j*19)%59,2,2)}}
  else if(topic==="food"){ctx.fillStyle="#f3eee2";ctx.fillRect(9,72,w-18,13);}
  else if(topic==="directions"){ctx.strokeStyle="#bbc9c1";ctx.setLineDash([5,6]);ctx.beginPath();ctx.moveTo(12,70);ctx.lineTo(w-12,70);ctx.stroke();ctx.setLineDash([]);}
  const xs=words.map((_,i)=>w*(i+1)/(words.length+1));
  words.forEach((word,i)=>{ctx.save();ctx.translate(xs[i],52);ctx.scale(scale,scale);if(!drawIcon(word))throw Error("Missing context picture: "+topic+"/"+word);ctx.restore()});
  ctx.restore();return sceneH;
 }
 ctx.save();
 for(let i=0;i<count;i++){
  const word=words[i],cx=x+(i+.5)*cw;
  ctx.fillStyle="#f7faf7";ctx.fillRect(x+i*cw+gap/2,y,cw-gap,112);
  ctx.strokeStyle="#b9cfc1";ctx.lineWidth=.8;ctx.strokeRect(x+i*cw+gap/2,y,cw-gap,112);
  const s=Math.min(count===2?1.24:1.15,(cw-gap-10)/100);
  ctx.save();ctx.translate(cx,y+56);ctx.scale(s,s);
  if(!drawIcon(word))throw Error("Missing unified EAL picture: "+topic+"/"+word);
  ctx.restore();
  ctx.textAlign="center";ctx.fillStyle=ink;ctx.font="bold 12px Arial";
  ctx.fillText(String.fromCharCode(65+letterOffset+i),cx,y+126);
  if(mode==="label"){ctx.font="bold "+(word.length>12?11:14)+"px Arial";ctx.fillText(word==="eraser"?"rubber / eraser":word,cx,y+143,cw-gap)}
 }
 ctx.restore();return mode==="label"?h:132;
}

// Dispatch only Phase 12 EAL picture keys; all other artwork uses the unchanged renderer.
const ealLegacyDrawModel=resourceDrawModel;
resourceDrawModel=function(ctx,key,x,y,w){return typeof key==="string"&&key.startsWith("eal-premium|")?ealPremiumDraw(ctx,key,x,y,w):ealLegacyDrawModel(ctx,key,x,y,w)};

 // Add compact visual prompts to previously text-only practice pages.
 // Do not modify assessments, questions, answer guides or resource IDs.
 (function addEalContextPanels(catalog){
  for(const r of catalog){
   if(!r.ealPremium||!r.pages||r.ealSequence===10)continue;
   const target=r.ealSequence===6||r.ealSequence===8?1:r.ealSequence===7?2:-1;
   if(target<0||!r.pages[target]||r.pages[target].diagram)continue;
   const source=r.pages[0].diagram;
   if(typeof source!=="string"||!source.startsWith("eal-premium|"))continue;
   r.pages[target].diagram=source.replace(/\|(label|grid|blank)\|/,"|scene|");
  }
 })(RESOURCE_CATALOG);
