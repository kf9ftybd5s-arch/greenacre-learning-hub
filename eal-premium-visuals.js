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
 const legacyTopics=new Set(["body","numbers","actions","positions","directions","routines","maths","science"]);
 const oldWords={food:["apple","banana","bread","milk"],clothes:["shirt","trousers","hat","shoes"],travel:["bus","car","boat","bike"],weather:["sun","cloud","rain","snow"],animals:["fish","bird","cat","dog"],home:["bed","chair","table","door"],feelings:["happy","sad","angry","worried"],space:["sun","moon","star","rocket"],nature:["tree","flower","mountain","river"]};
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
  switch(word){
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
   case "ticket":rect(-43,-22,86,44,gold);for(let j=-19;j<22;j+=7)L(18,j,18,j+3);txt("TICKET",-12,2,13);L(-33,12,8,12);break;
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
 ctx.save();
 for(let i=0;i<count;i++){
  const word=words[i],cx=x+(i+.5)*cw;
  ctx.fillStyle="#f7faf7";ctx.fillRect(x+i*cw+gap/2,y,cw-gap,112);
  ctx.strokeStyle="#b9cfc1";ctx.lineWidth=.8;ctx.strokeRect(x+i*cw+gap/2,y,cw-gap,112);
  const s=Math.min(count===2?1.4:1.15,(cw-gap-10)/100);
  ctx.save();ctx.translate(cx,y+56);ctx.scale(s,s);
  const custom=topic==="school"||!legacyTopics.has(topic)&&!(oldWords[topic]||[]).includes(word);
  if(custom){if(!drawIcon(word))throw Error("Missing premium EAL picture: "+topic+"/"+word)}
  else{
   ctx.save();ctx.beginPath();ctx.rect(-52,-45,104,89);ctx.clip();
   const legacy=legacyTopics.has(topic)?"quality-eal|blank|"+topic+"|"+word:"lang-pics|blank|"+word;
   resourceDrawModel(ctx,legacy,-55,-47,110);ctx.restore();
  }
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
