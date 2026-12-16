"use strict";
// Original, monochrome teaching diagrams for A4 resource PDFs.
function resourceDrawModel(ctx,key,x,y,w){
 if(key.startsWith("quality-eal|"))return qualityEalDraw(ctx,key,x,y,w);
 if(key.startsWith("phonics-"))return phonicsModel(ctx,key,x,y,w);
 if(key.startsWith("lang-"))return languageDraw(ctx,key,x,y,w);
 ctx.save();ctx.translate(x,y);ctx.strokeStyle="#333";ctx.fillStyle="#222";ctx.lineWidth=1.25;
 const L=(x1,y1,x2,y2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
 const P=pts=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.stroke()};
 const C=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.stroke()};
 const T=(s,x,y,size=12,bold=false)=>{ctx.font=(bold?"bold ":"")+size+"px Arial, sans-serif";ctx.textAlign="center";ctx.fillText(s,x,y)};
 const R=(x,y,w,h)=>ctx.strokeRect(x,y,w,h);
 const A=(x1,y1,x2,y2)=>{L(x1,y1,x2,y2);let a=Math.atan2(y2-y1,x2-x1);L(x2,y2,x2-7*Math.cos(a-.5),y2-7*Math.sin(a-.5));L(x2,y2,x2-7*Math.cos(a+.5),y2-7*Math.sin(a+.5))};
 const E=(x1,y1,x2,y2)=>{A(x1,y1,x2,y2);A(x2,y2,x1,y1)};
 const box=(s,x,y,ww,hh)=>{R(x,y,ww,hh);T(s,x+ww/2,y+hh/2+4,12,true)};
 let h=86;const center=w/2;
 if(key==="shapes"){const a=w/8,b=3*w/8,c=5*w/8,d=7*w/8;R(a-39,10,78,42);R(b-23,8,46,46);P([[c,5],[c-31,55],[c+31,55]]);P([[d-23,12],[d+21,12],[d+37,52],[d-37,52]]);["A","B","C","D"].forEach((s,i)=>T(s,(2*i+1)*w/8,72,13,true))}
 else if(key==="fraction-bars"){h=112;const left=70,bw=w-105,bh=23;[[2,1],[4,2],[4,3]].forEach(([n,sh],i)=>{let yy=5+i*34;T(["A","B","C"][i],32,yy+16,13,true);ctx.save();ctx.fillStyle="#aebdca";ctx.fillRect(left,yy,bw*sh/n,bh);ctx.restore();R(left,yy,bw,bh);for(let j=1;j<n;j++)L(left+j*bw/n,yy,left+j*bw/n,yy+bh)})}
 else if(key==="clock-trio"){h=115;[[3,0],[6,30],[9,15]].forEach(([hour,min],i)=>{let cx=(i+.5)*w/3,cy=44,r=39;C(cx,cy,r);for(let k=1;k<=12;k++){let t=k*Math.PI/6;T(String(k),cx+30*Math.sin(t),cy-30*Math.cos(t)+3,9)}let ma=min*Math.PI/30,ha=(hour+min/60)*Math.PI/6;ctx.lineWidth=2.4;L(cx,cy,cx+19*Math.sin(ha),cy-19*Math.cos(ha));ctx.lineWidth=1.25;L(cx,cy,cx+28*Math.sin(ma),cy-28*Math.cos(ma));C(cx,cy,2);T(["A","B","C"][i],cx,99,13,true)})}
 else if(key==="dog-story"){h=98;let c=w/2;R(c-110,8,64,78);C(c-55,48,2);ctx.beginPath();ctx.ellipse(c+35,59,30,16,0,0,Math.PI*2);ctx.stroke();C(c+4,39,15);P([[c-8,30],[c-19,12],[c+2,25]]);P([[c+15,30],[c+26,14],[c+20,40]]);C(c-1,36,2);C(c+10,46,3);L(c+17,72,c+17,87);L(c+45,72,c+45,87);L(c+64,52,c+83,38);for(let i=0;i<7;i++)L(c-150+i*46,4,c-156+i*46,16)}
 else if(key==="animal-skeletons"){h=111;let a=w/6,b=w/2,c=w*5/6;ctx.beginPath();ctx.ellipse(a,43,35,20,0,0,Math.PI*2);ctx.stroke();P([[a+32,42],[a+58,18],[a+58,66]]);L(a-25,43,a+30,43);for(let i=0;i<5;i++){L(a-19+i*10,43,a-14+i*10,29);L(a-19+i*10,43,a-14+i*10,57)}C(a-22,35,2);ctx.beginPath();ctx.ellipse(b,47,30,20,0,0,Math.PI*2);ctx.stroke();for(let i=0;i<3;i++){L(b-22,48+i*6,b-43,39+i*13);L(b+22,48+i*6,b+43,39+i*13)}C(b-11,34,3);C(b+11,34,3);for(let i=0;i<7;i++)C(c-37+i*12,43+8*Math.sin(i),8);["A · Fish","B · Crab","C · Worm"].forEach((s,i)=>T(s,(i+.5)*w/3,98,12,true))}
 else if(key==="rainbow"){h=96;let c=w/2;for(let j=0;j<6;j++){ctx.beginPath();ctx.arc(c,81,68-j*7,Math.PI,2*Math.PI);ctx.stroke()}for(let xx of [c-92,c+92]){C(xx-10,77,12);C(xx+4,70,16);C(xx+21,78,12);L(xx-20,89,xx+33,89)}}
 else if(key==="energy-devices"){h=100;let a=w/6,b=w/2,c=w*5/6;R(a-17,31,34,47);P([[a-17,31],[a-27,15],[a+27,15],[a+17,31]]);for(let i=-1;i<=1;i++)L(a+i*10,10,a+i*19,1);R(b-29,12,58,64);C(b,48,21);C(b,48,7);C(c,42,33);C(c,42,5);for(let k=0;k<3;k++){let t=k*2*Math.PI/3;P([[c,42],[c+26*Math.cos(t),42+26*Math.sin(t)],[c+18*Math.cos(t+.8),42+18*Math.sin(t+.8)]])}L(c,75,c,86);L(c-18,86,c+18,86);["A · Torch","B · Speaker","C · Fan"].forEach((s,i)=>T(s,(i+.5)*w/3,98,12,true))}
 else if(key==="story-map"){h=80;let ww=(w-40)/4;["Character","Setting","Problem","Resolution"].forEach((s,i)=>{let xx=5+i*(ww+10);R(xx,10,ww,54);C(xx+ww/2,27,9);T(String(i+1),xx+ww/2,31,10,true);T(s,xx+ww/2,52,11,true);if(i<3)L(xx+ww,37,xx+ww+10,37)})}
 else if(key==="materials-objects"){h=91;let a=w/6,b=w/2,c=w*5/6;ctx.beginPath();ctx.ellipse(a,21,15,20,0,0,Math.PI*2);ctx.stroke();R(a-4,41,8,35);P([[b-26,14],[b+26,14],[b+18,72],[b-18,72]]);P([[c-38,62],[c-22,26],[c+13,17],[c+38,57],[c+24,70],[c-25,70]]);["Spoon","Cup","Stone"].forEach((s,i)=>T(s,(i+.5)*w/3,88,11,true))}
 else if(key==="tile-pattern"){h=99;let x=w*.22-45;for(let i=0;i<4;i++)for(let j=0;j<2;j++)R(x+i*27,6+j*27,27,27);for(let i=0;i<4;i++)for(let j=0;j<2;j++)C(w*.63+i*28-30,20+j*28,13);T("A",w*.22+9,85,13,true);T("B",w*.63+12,85,13,true)}
 else if(key==="quarter-line"){h=76;let left=45,right=w-45;L(left,31,right,31);for(let i=0;i<=4;i++){let xx=left+(right-left)*i/4;L(xx,23,xx,40);if(i===0||i===4)T(i===0?"0":"1",xx,57,13,true);else T(["A","B","C"][i-1],xx,16,13,true)}}
 else if(key==="fraction-groups"){h=84;let gw=w/3;for(let i=0;i<3;i++){R(i*gw+12,6,gw-24,59);for(let j=0;j<4;j++)C(i*gw+gw/2+(j%2?12:-12),23+Math.floor(j/2)*22,7)}T("Three equal groups",w/2,81,11,true)}
 else if(key==="angle-trio"){h=104;[45,90,135].forEach((deg,i)=>{let cx=(i+.5)*w/3-10,cy=67,t=deg*Math.PI/180;L(cx,cy,cx+48,cy);L(cx,cy,cx+48*Math.cos(t),cy-48*Math.sin(t));ctx.beginPath();ctx.arc(cx,cy,16,-t,0);ctx.stroke();T(["A","B","C"][i],cx+5,94,13,true)})}
 else if(key==="compass-four"){h=114;let cx=w/2,cy=52;C(cx,cy,35);L(cx,cy-35,cx,cy+35);L(cx-35,cy,cx+35,cy);P([[cx,cy-35],[cx-4,cy-25],[cx+4,cy-25]]);T("N",cx,12,13,true);T("E",cx+47,cy+4,13,true);T("S",cx,105,13,true);T("W",cx-47,cy+4,13,true)}
 else if(key==="island-scene"){h=98;let c=w/2;for(let i=0;i<3;i++)L(12,62+i*10,w-12,62+i*10);P([[c-142,59],[c-88,14],[c-30,59]]);P([[c+30,62],[c+45,24],[c+60,24],[c+70,62]]);R(c+42,11,21,13);L(c+39,10,c+66,10);P([[c-12,48],[c+17,48],[c+8,58],[c-3,58]]);T("Coast and lighthouse",c,97,11,true)}
 else if(key==="town-map"){h=166;let cx=w/2;L(cx,28,cx,135);L(cx-168,80,cx+168,80);[["Park",cx,22],["Library",cx,80],["School",cx,138],["Station",cx-168,80],["Café",cx+168,80]].forEach(([s,xx,yy])=>{ctx.fillStyle="#fff";ctx.fillRect(xx-40,yy-13,80,26);ctx.fillStyle="#222";R(xx-40,yy-13,80,26);T(s,xx,yy+4,11,true)});L(w-42,45,w-42,15);P([[w-42,15],[w-46,23],[w-38,23]]);T("N",w-42,12,10,true)}
 else if(key==="particle-states"){h=118;let cw=w/3;for(let i=0;i<3;i++){let x=i*cw+12;R(x,4,cw-24,83);let c=x+(cw-24)/2;let points=i===0?Array.from({length:12},(_,j)=>[c-15+(j%4)*10,28+Math.floor(j/4)*10]):i===1?[[c-28,43],[c-12,50],[c+5,44],[c+24,49],[c-22,60],[c-4,66],[c+13,60],[c+28,70],[c-27,77],[c+2,80],[c+15,77],[c-8,35]]:[[c-59,17],[c-25,18],[c+16,15],[c+53,18],[c-49,40],[c-9,41],[c+27,42],[c+58,47],[c-61,70],[c-25,72],[c+12,70],[c+47,73]];points.forEach(([xx,yy])=>C(xx,yy,4));T(["A","B","C"][i],i*cw+cw/2,108,13,true)}}
 else if(key==="solid-liquid"){h=104;let a=w/6,b=w/2,c=w*5/6;R(a-31,25,62,43);P([[a-31,25],[a-15,11],[a+47,11],[a+31,25]]);P([[a+31,25],[a+47,11],[a+47,54],[a+31,68]]);P([[b-27,12],[b+27,12],[b+22,73],[b-22,73]]);L(b-25,38,b+25,38);P([[c-60,52],[c+60,52],[c+43,73],[c-43,73]]);L(c-50,62,c+50,62);["Wooden block","Water in cup","Water in dish"].forEach((s,i)=>T(s,(i+.5)*w/3,96,11,true))}
 else if(key==="melting-cycle"){h=103;let a=w*.23,b=w*.77;R(a-24,17,48,36);P([[a-24,17],[a-8,6],[a+40,6],[a+24,17]]);P([[a+24,17],[a+40,6],[a+40,42],[a+24,53]]);ctx.beginPath();ctx.ellipse(b,44,38,15,0,0,Math.PI*2);ctx.stroke();L(a+55,23,b-48,23);P([[b-48,23],[b-56,19],[b-56,27]]);L(b-48,64,a+55,64);P([[a+55,64],[a+63,60],[a+63,68]]);T("Melting",w/2,19,11,true);T("Solidifying",w/2,78,11,true);T("Ice",a,88,12,true);T("Liquid water",b,88,12,true)}
 else if(key==="column-addition"){h=124;let c=w/2;["H","T","O"].forEach((s,i)=>T(s,c-42+i*42,12,11,true));[["2","5","8"],["1","6","7"],["4","2","5"]].forEach((row,j)=>row.forEach((s,i)=>T(s,c-42+i*42,47+j*29+(j===2?5:0),18,true)));T("1",c,26,10,true);T("1",c-42,26,10,true);T("+",c-84,76,16,true);L(c-72,82,c+66,82);T("Regroup into the next place",c,122,10)}
 else if(key==="factor-pairs"){h=88;const pairs=[["1","16"],["2","8"],["4","4"]];pairs.forEach(([a,b],i)=>{let cx=(i+.5)*w/3;box(a,cx-49,12,35,32);box(b,cx+14,12,35,32);T("×",cx,33,15,true);T("= 16",cx,65,12,true)})}
 else if(key==="evidence-chain"){h=78;let bw=(w-40)/3;["CLUE","MY IDEA","EVIDENCE"].forEach((s,i)=>{let xx=5+i*(bw+15);box(s,xx,12,bw,40);if(i<2)A(xx+bw,32,xx+bw+15,32)});T("I think ... because ...",w/2,72,12,true)}
 else if(key==="sentence-parts"){h=80;let bw=(w-24)/3;["The dog","ran","through the park."].forEach((s,i)=>{let xx=4+i*(bw+8);box(s,xx,8,bw,32);T(["Who / what","Action","Extra detail"][i],xx+bw/2,58,10,true)});T("Capital letter at the start · punctuation at the end",w/2,77,10)}
 else if(key==="diary-timeline"){h=92;let labels=["Arrival","Events","Discovery","Reflection"],bw=(w-30)/4;labels.forEach((s,i)=>{let xx=3+i*(bw+8);C(xx+bw/2,20,12);T(String(i+1),xx+bw/2,24,12,true);T(s,xx+bw/2,49,11,true);if(i<3)A(xx+bw/2+12,20,xx+bw+bw/2-4,20)});T("First → later → suddenly → finally",w/2,82,12)}
 else if(key==="argument-chain"){h=85;let bw=(w-40)/3;["OPINION","REASON","REQUEST"].forEach((s,i)=>{let xx=5+i*(bw+15);box(s,xx,10,bw,40);if(i<2)A(xx+bw,30,xx+bw+15,30)});T("What I think · why it matters · what I want to happen",w/2,74,10)}
 else if(key==="rover-model"){h=125;let c=w/2;R(c-63,42,126,37);for(let i=0;i<3;i++)C(c-47+i*47,87,14);L(c-12,42,c-12,12);R(c-25,6,38,14);L(c+36,42,c+48,22);C(c+51,18,7);L(15,103,w-15,103);A(c-130,17,c-26,13);T("Camera",c-148,13,11,true);A(c+142,31,c+57,20);T("Antenna",c+157,29,11,true);T("Rover on rocky ground",c,121,11)}
 else if(key==="word-building"){h=82;let c=w/2;box("re",c-115,11,45,32);box("build",c-55,11,78,32);T("+",c-63,33,13,true);A(c+31,27,c+62,27);box("rebuild",c+69,11,81,32);T("Prefix + base word",c,73,12,true)}
 else if(key==="tense-change"){h=75;box("Today I take a map.",15,10,w*.42,36);box("Yesterday I took a map.",w*.56,10,w*.41,36);A(w*.45,28,w*.55,28);T("Present",15+w*.21,65,11,true);T("Past",w*.765,65,11,true)}
 else if(key==="place"){const width=Math.min(w-24,430),left=(w-width)/2,cw=width/4;R(left,5,width,60);L(left,30,left+width,30);["Thousands","Hundreds","Tens","Ones"].forEach((s,i)=>{if(i)L(left+i*cw,5,left+i*cw,65);T(s,left+(i+.5)*cw,22,12,true);T(["4","6","2","7"][i],left+(i+.5)*cw,54,18,true)})}
 else if(key==="array"){for(let row=0;row<3;row++)for(let col=0;col<6;col++)C(center-65+col*26,10+row*22,7);T("Equal rows and columns",center,79)}
 else if(key==="pairs"){for(let k=0;k<2;k++){let xx=w*(k?0.68:0.3);for(let i=0;i<3;i++){C(xx-27+i*27,12,7);C(xx-27+i*27,35,7);L(xx-27+i*27,20,xx-27+i*27,27)}if(k)C(xx+54,35,7);T(k?"B":"A",xx,63,14,true)}}
 else if(key==="spinner"){C(center,38,35);L(center-35,38,center+35,38);L(center,3,center,73);T("A",center-16,28,13,true);T("A",center+16,28,13,true);T("B",center-16,56,13,true);T("C",center+16,56,13,true);h=88}
 else if(key==="energy"){let left=8,bw=Math.min(132,(w-80)/3);box("Battery",left,24,bw,34);box("Torch",center-bw/2,24,bw,34);box("Light",w-bw-8,3,bw,29);box("Heating",w-bw-8,49,bw,29);A(left+bw,41,center-bw/2,41);A(center+bw/2,36,w-bw-8,17);A(center+bw/2,47,w-bw-8,64)}
 else if(key==="skeleton"){h=146;let c=center;C(c,18,15);L(c,33,c,93);for(let i=0;i<4;i++){let yy=41+i*8,ww=19-i*2;ctx.beginPath();ctx.ellipse(c,yy,ww,6,0,0,Math.PI*2);ctx.stroke()}L(c-30,36,c+30,36);L(c-30,36,c-43,65);L(c-43,65,c-35,92);L(c+30,36,c+43,65);L(c+43,65,c+35,92);P([[c-17,85],[c+17,85],[c+10,100],[c-10,100]]);L(c-10,100,c-15,119);L(c-15,119,c-19,139);L(c+10,100,c+15,119);L(c+15,119,c+19,139);[["A",c-102,14,c-15,18],["B",c+99,48,c+18,48],["C",c+99,84,c,79],["D",c-102,70,c-43,65]].forEach(([s,xx,yy,tx,ty])=>{T(s,xx,yy+4,13,true);L(xx+(xx<c?12:-12),yy,tx,ty)})}
 else if(key==="ramp"){h=107;let left=60,base=w*.58;L(left,10,base,65);L(left,65,w-30,65);L(left,10,left,65);R(left+15,9,30,13);C(left+22,25,4);C(left+39,25,4);R(w-100,48,34,12);C(w-92,63,4);C(w-74,63,4);E(left-18,11,left-18,64);E(base,86,w-83,86);T("Ramp",center-45,22);T("Start",left+34,6,10);T("Stop",w-83,43,10)}
 else if(key==="trial-data"){h=101;let a=10,b=(w-20)/3;R(a,4,w-20,88);for(let i=1;i<3;i++)L(a+i*b,4,a+i*b,92);for(let i=1;i<4;i++)L(a,4+i*22,w-10,4+i*22);[["Height (cm)","Trial 1 (cm)","Trial 2 (cm)"],["5","23","25"],["10","40","42"],["20","64","66"]].forEach((r,j)=>r.forEach((s,i)=>T(s,a+(i+.5)*b,19+22*j,12,j===0)))}
 else if(key==="hygiene"){["Soap + water","Cover coughs","Ask an adult"].forEach((s,i)=>{let xx=(i+.5)*w/3; if(i===0){R(xx-15,10,30,25);R(xx-9,4,18,6);L(xx+3,4,xx+20,4);C(xx-18,46,4);C(xx+1,44,5);C(xx+18,45,3)}else if(i===1){C(xx-12,19,12);P([[xx+2,12],[xx+32,12],[xx+30,40],[xx+2,42]]);L(xx-3,20,xx+9,23)}else{C(xx-15,14,8);L(xx-15,22,xx-15,48);C(xx+13,23,6);L(xx+13,29,xx+13,48);L(xx-15,30,xx+13,35)}T(s,xx,68,12,true)})}
 else if(key==="classroom"){let a=w/6,b=w/2,c=w*5/6;P([[a-25,47],[a+14,8],[a+25,19],[a-14,58],[a-29,62]]);L(a+10,12,a+21,23);P([[b-35,13],[b,20],[b+35,13],[b+35,51],[b,58],[b-35,51]]);L(b,20,b,58);R(c-36,23,72,17);for(let i=0;i<8;i++)L(c-32+i*9,23,c-32+i*9,31);["pencil","book","ruler"].forEach((s,i)=>T(s,(i+.5)*w/3,76,12,true))}
 else if(key==="space"){let a=w/6,b=w/2,c=w*5/6;C(a,35,23);for(let i=0;i<8;i++){let t=i*Math.PI/4;L(a+27*Math.cos(t),35+27*Math.sin(t),a+32*Math.cos(t),35+32*Math.sin(t))}C(b,35,20);P([[b-15,25],[b-3,20],[b+8,25],[b+3,35],[b-9,40],[b-15,34]]);C(c,35,12);C(c-3,33,3);["Sun","Earth","Moon"].forEach((s,i)=>T(s,(i+.5)*w/3,75,12,true));T("Not to scale",center,88,10);h=100}
 else if(key==="waterfall"){P([[40,68],[120,10],[185,38],[230,20],[270,68]]);L(185,38,185,62);L(196,35,196,65);L(207,31,207,65);ctx.beginPath();ctx.ellipse(204,68,64,9,0,0,Math.PI*2);ctx.stroke();L(335,64,335,20);P([[335,8],[315,33],[355,33]]);P([[335,22],[309,49],[361,49]]);T("mountain",110,84);T("waterfall",210,84);T("tree",335,84);h=96}
 else if(["digraph","vowels","blending"].includes(key)){const arr=key==="digraph"?[["sh","ship"],["ch","chop"],["th","thin"],["ng","ring"]]:key==="vowels"?[["ay","play"],["ee","green"],["igh","night"],["ow","snow"]]:[["st","stop"],["fr","frog"],["sl","slip"]];let cw=w/arr.length;arr.forEach(([gr,word],i)=>{let c=(i+.5)*cw;R(i*cw+7,5,cw-14,57);T(gr,c,27,19,true);T(word,c,50,14);});h=72}
 else if(key==="shape-lab"){h=95;const a=w/6,b=w/2,c=w*5/6;R(a-34,8,68,38);P([[b,5],[b-30,52],[b+30,52]]);P([[c-31,30],[c,8],[c+31,30],[c,52]]);["4 sides","3 sides","4 equal sides"].forEach((s,i)=>T(s,(i+.5)*w/3,80,11,true))}
 else if(key==="place-blocks"){h=96;const a=w/4,b=w/2,c=3*w/4;for(let i=0;i<2;i++){R(a-36+i*39,12,34,34);for(let j=1;j<10;j++){L(a-36+i*39+j*3.4,12,a-36+i*39+j*3.4,46);L(a-36+i*39,12+j*3.4,a-2+i*39,12+j*3.4)}}for(let i=0;i<3;i++){R(b-25+i*17,12,9,34);for(let j=1;j<10;j++)L(b-25+i*17,12+j*3.4,b-16+i*17,12+j*3.4)}for(let i=0;i<4;i++)R(c-23+i*13,28,9,9);["200","30","4"].forEach((s,i)=>T(s,(i+1)*w/4,65,13,true));T("200 + 30 + 4 = 234",w/2,91,12,true)}
 else if(key==="factor-tree-pairs"){h=91;box("24",w/2-22,3,44,24);[["1 × 24",w*.14],["2 × 12",w*.38],["3 × 8",w*.62],["4 × 6",w*.86]].forEach(([s,c])=>{L(w/2,27,c,44);box(s,c-42,44,84,28)});T("Factor pairs",w/2,88,11,true)}
 else if(key==="odd-pair-model"){h=85;[4,5].forEach((n,k)=>{let c=(k+.5)*w/2;for(let i=0;i<n;i++)C(c-30+Math.floor(i/2)*26,16+(i%2)*20,7);T(n===4?"Even: all paired":"Odd: one left",c,73,12,true)})}
 else if(key==="chance-bag"){h=93;for(let k=0;k<2;k++){let c=(k+.5)*w/2;R(c-63,5,126,61);for(let i=0;i<(k?6:3);i++){let xx=c-36+(i%3)*36,yy=20+Math.floor(i/3)*25;C(xx,yy,10);T(i<(k?2:1)?"R":"B",xx,yy+4,10,true)}T(k?"2 red, 4 blue":"1 red, 2 blue",c,85,11,true)}}
 else if(key==="energy-chain"){h=85;let bw=(w-70)/3;["Energy store","Device","Useful output"].forEach((s,i)=>{box(s,5+i*(bw+30),10,bw,36);if(i<2)A(5+i*(bw+30)+bw,28,35+i*(bw+30)+bw,28)});T("Other transfers may include heating and sound",w/2,76,11,true)}
 else if(key==="joint-model"){h=92;let c=w/2;L(c-100,16,c,48);L(c,48,c+92,18);C(c,48,9);L(c-70,12,c+63,8);A(c+20,8,c-20,9);T("Muscle pulls",c,85,12,true);T("Joint",c+9,68,10);T("Bone",c-94,43,11);T("Bone",c+87,45,11)}
 else if(key==="handwashing-model"){h=82;let bw=(w-40)/3;["Wet hands","Soap and rub","Rinse and dry"].forEach((s,i)=>{box(s,5+i*(bw+15),8,bw,38);if(i<2)A(5+i*(bw+15)+bw,27,20+i*(bw+15)+bw,27)});T("Remove microorganisms and reduce transfer",w/2,74,11,true)}
 else if(key==="fair-test-model"){h=81;let bw=(w-40)/3;["CHANGE","MEASURE","KEEP SAME"].forEach((s,i)=>{box(s,5+i*(bw+15),8,bw,36);T(["One variable","Your result","Other conditions"][i],5+i*(bw+15)+bw/2,65,10,true)})}
 else if(key==="mirror-grid"){h=94;let c=w/2;for(let i=-4;i<=4;i++)L(c+i*18,4,c+i*18,76);for(let i=0;i<=4;i++)L(c-72,4+i*18,c+72,4+i*18);ctx.lineWidth=2.6;L(c,4,c,76);C(c-36,40,4);C(c+36,40,4);T("Mirror line",c,91,10,true);T("2 squares",c-118,43,11);T("2 squares",c+118,43,11)}
 else if(key==="tile-corner"){h=90;let c=w/2;for(let i=0;i<4;i++)R(c-36+(i%2)*36,4+Math.floor(i/2)*36,36,36);C(c,40,4);T("4 × 90° = 360°",c,88,12,true)}
 else if(key==="fraction-comparison"){h=96;const x=62,bw=w-100;[[4,3],[12,9]].forEach(([n,k],i)=>{let yy=7+i*34;ctx.fillStyle="#c5d5df";ctx.fillRect(x,yy,bw*k/n,24);R(x,yy,bw,24);for(let j=1;j<n;j++)L(x+j*bw/n,yy,x+j*bw/n,yy+24);T(i?"9/12":"3/4",29,yy+16,12,true)});T("Equal parts of the same whole",w/2,94,10,true)}
 else if(key==="fraction-operator"){h=94;let c=w/2;box("20",c-35,2,70,23);A(c,25,c,39);for(let i=0;i<5;i++){let x=c-125+i*50;R(x,42,43,25);T("4",x+21,59,12,true);if(i<2){ctx.lineWidth=2.3;R(x+2,44,39,21);ctx.lineWidth=1.25}}T("2/5 of 20 = 8",c,89,12,true)}
 else if(key==="angle-benchmark"){h=95;[35,90,145].forEach((v,i)=>{let c=(i+.5)*w/3,yy=63,a=v*Math.PI/180;L(c,yy,c+40,yy);L(c,yy,c+40*Math.cos(a),yy-40*Math.sin(a));ctx.beginPath();ctx.arc(c,yy,15,-a,0);ctx.stroke();T(v+"°",c,89,11,true)})}
 else if(key==="turn-route"){h=94;let c=w/2;C(c,43,31);A(c,43,c,12);A(c,43,c+31,43);A(c,43,c,74);A(c,43,c-31,43);T("N",c,9,10,true);T("E",c+44,47,10,true);T("S",c,88,10,true);T("W",c-44,47,10,true);T("Quarter-turn = 90°",w*.78,84,11,true)}
 else if(key==="story-arc"){h=92;let pts=[[20,67],[w*.32,46],[w*.58,9],[w-20,67]];for(let i=1;i<pts.length;i++)L(...pts[i-1],...pts[i]);pts.forEach(([x,y],i)=>{C(x,y,5);T(["Opening","Problem","Climax","Resolution"][i],Math.max(35,Math.min(w-36,x)),i===2?29:y+18,10,true)})}
 else if(key==="route-guide"){h=82;let bw=(w-40)/3;["Start","Landmark","Destination"].forEach((s,i)=>{box(s,5+i*(bw+15),8,bw,36);if(i<2)A(5+i*(bw+15)+bw,26,20+i*(bw+15)+bw,26)});T("First ... then ... finally ...",w/2,74,12,true)}
 else if(key==="postcard-layout"){h=99;let c=w/2;R(c-142,4,284,78);L(c+10,4,c+10,82);T("Dear ...",c-72,20,11,true);for(let i=0;i<3;i++)L(c-130,31+i*10,c-8,31+i*10);T("From ...",c-72,72,10,true);R(c+102,11,25,22);T("Address",c+74,57,10);T("Greeting · details · feeling · sign-off",c,96,10,true)}
 else if(key==="particle-zoom"){h=97;for(let k=0;k<2;k++){let c=(k+.5)*w/2,ww=k?72:138;R(c-ww/2,4,ww,67);for(let j=0;j<6;j++)C(c-ww*.29+j%3*ww*.29,22+Math.floor(j/3)*28,4);T(k?"Smaller container":"Larger container",c,89,11,true)}}
 else if(key==="liquid-containers"){h=94;let a=w/4,b=3*w/4;R(a-25,4,50,65);R(b-55,30,110,39);ctx.fillStyle="#c5d5df";ctx.fillRect(a-24,23,48,45);ctx.fillRect(b-54,48,108,20);T("Same volume",w/2,85,12,true);A(a+32,39,b-62,39)}
 else if(key==="change-cycle"){h=84;box("Solid",w*.12,9,w*.25,38);box("Liquid",w*.63,9,w*.25,38);A(w*.37,17,w*.63,17);A(w*.63,39,w*.37,39);T("Melting",w/2,12,10);T("Freezing",w/2,59,10);T("Same substance",w/2,80,11,true)}
 else throw Error("Unknown resource diagram: "+key);
 ctx.restore();return h;
}
function resourceDrawAnswerArea(ctx,format,x,y,w,h){
 ctx.save();ctx.translate(x,y);ctx.strokeStyle="#aaa";ctx.fillStyle="#222";ctx.lineWidth=.75;
 const L=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()};
 const T=(s,x,y)=>{ctx.font="11px Arial, sans-serif";ctx.textAlign="center";ctx.fillText(s,x,y)};
 if(format==="grid"){const size=20,cols=Math.min(24,Math.floor(w/size)),ww=cols*size;ctx.strokeRect(0,0,ww,h);for(let i=1;i<cols;i++)L(i*size,0,i*size,h);for(let yy=size;yy<h;yy+=size)L(0,yy,ww,yy)}
 else if(format==="investigation"){const cols=4,rows=4;ctx.strokeRect(0,0,w,h);for(let i=1;i<cols;i++)L(i*w/cols,0,i*w/cols,h);for(let i=1;i<rows;i++)L(0,i*h/rows,w,i*h/rows);["Height (cm)","Trial 1 (cm)","Trial 2 (cm)","Trial 3 (cm)"].forEach((s,i)=>T(s,(i+.5)*w/4,16))}
 else if(format==="melting-results"||format==="material-table"){const headings=format==="melting-results"?["Surface","Trial 1","Trial 2","Notes"]:["Object","Material","Property 1","Property 2"];const cols=headings.length,rows=4;ctx.strokeRect(0,0,w,h);for(let i=1;i<cols;i++)L(i*w/cols,0,i*w/cols,h);for(let i=1;i<rows;i++)L(0,i*h/rows,w,i*h/rows);headings.forEach((s,i)=>T(s,(i+.5)*w/cols,16))}
 else if(format==="comic"){const gap=8,cw=(w-gap)/2,ch=(h-gap)/2;["Opening","Problem","Climax","Resolution"].forEach((s,i)=>{const xx=(i%2)*(cw+gap),yy=Math.floor(i/2)*(ch+gap);ctx.strokeRect(xx,yy,cw,ch);T(s,xx+cw/2,yy+14)})}
 else if(format==="carroll"){const cw=w/3,rh=h/3;ctx.strokeRect(0,0,w,h);for(let i=1;i<3;i++){L(i*cw,0,i*cw,h);L(0,i*rh,w,i*rh)}T("Multiple of 3",cw*1.5,rh*.6);T("Not a multiple of 3",cw*2.5,rh*.6);T("Even",cw*.5,rh*1.6);T("Not even",cw*.5,rh*2.6)}
 else if(format==="venn"){ctx.strokeRect(0,0,w,h);let r=Math.min(h*.36,w*.18),cy=h*.55,cx=w/2;for(const c of [cx-r*.65,cx+r*.65]){ctx.beginPath();ctx.arc(c,cy,r,0,2*Math.PI);ctx.stroke()}T("Even",cx-r,13);T("Multiple of 3",cx+r,13);T("Outside both",w-53,h-8)}
 else if(format==="drawing")ctx.strokeRect(0,0,w,h);else throw Error("Unknown response format: "+format);
 ctx.restore();
}

// Original supplementary phonics and EAL expansion. Oxford Owl parent guide: https://home.oxfordowl.co.uk/reading/reading-schemes-oxford-levels/read-write-inc-phonics-guide/
function languageDraw(ctx,key,x,y,w){
const [kind,mode,raw]=key.split("|");ctx.save();ctx.translate(x,y);ctx.strokeStyle="#34434a";ctx.fillStyle="#22343c";ctx.lineWidth=1.7;
function text(t,a,b,size=13){ctx.font="bold "+size+"px Arial";ctx.textAlign="center";ctx.fillText(t,a,b)}
function line(a,b,c,d){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()}
function poly(...pts){ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.stroke()}
function circ(a,b,r){ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.stroke()}
function oval(a,b,rx,ry){ctx.beginPath();ctx.ellipse(a,b,rx,ry,0,0,Math.PI*2);ctx.stroke()}
function rect(a,b,c,d){ctx.strokeRect(a,b,c,d)}
if(kind==="lang-sound"){rect(4,5,112,76);text(mode,60,53,34);text(raw,w*.6,35,27);text("Say • spot • blend",w*.6,63,12);ctx.restore();return 88}
function art(word){
switch(word){
case "pencil":poly([-33,17],[19,-35],[29,-25],[-23,27],[-37,31]);line(13,-29,24,-18);break;
case "book":poly([-36,-23],[0,-16],[36,-23],[36,24],[0,31],[-36,24]);line(0,-16,0,31);line(-28,-12,-8,-8);line(8,-8,28,-12);break;
case "ruler":rect(-41,-12,82,24);for(let i=0;i<10;i++)line(-36+i*8,-12,-36+i*8,i%2?-5:0);break;
case "bag":rect(-29,-22,58,53);oval(0,-27,13,9);rect(-20,5,40,17);break;
case "apple":oval(-12,5,20,25);oval(12,5,20,25);line(0,-18,4,-33);oval(13,-30,10,5);break;
case "banana":ctx.beginPath();ctx.arc(-3,-16,37,.1,2.8);ctx.arc(-3,-27,42,2.65,.2,true);ctx.closePath();ctx.stroke();break;
case "bread":poly([-33,30],[-33,-6],[-40,-15],[-34,-27],[-20,-33],[20,-33],[34,-27],[40,-15],[33,-6],[33,30]);break;
case "milk":poly([-22,-20],[-7,-33],[20,-33],[28,-20],[28,30],[-22,30]);line(-22,-20,28,-20);line(-7,-33,-7,-20);break;
case "shirt":poly([-15,-29],[-36,-20],[-43,-3],[-27,7],[-18,-2],[-18,31],[18,31],[18,-2],[27,7],[43,-3],[36,-20],[15,-29],[0,-18]);break;
case "trousers":poly([-26,-32],[26,-32],[29,32],[7,32],[0,-2],[-7,32],[-29,32]);line(-26,-22,26,-22);break;
case "hat":oval(0,12,39,11);poly([-23,7],[-20,-27],[20,-27],[23,7]);line(-22,0,22,0);break;
case "shoes":for(const a of [-20,20]){poly([a-14,-17],[a+4,-17],[a+6,3],[a+17,11],[a+17,24],[a-15,24]);line(a-9,-9,a+5,-9)}break;
case "bus":rect(-43,-25,86,42);for(let j=0;j<4;j++)rect(-36+j*18,-19,14,17);circ(-27,20,10);circ(27,20,10);break;
case "car":poly([-43,2],[-27,-5],[-15,-23],[18,-23],[30,-5],[43,2],[43,18],[-43,18]);line(-27,-5,30,-5);circ(-24,20,10);circ(24,20,10);break;
case "boat":poly([-43,12],[43,12],[26,29],[-26,29]);line(0,10,0,-34);poly([3,-31],[3,7],[34,7]);break;
case "bike":circ(-28,13,19);circ(28,13,19);poly([-28,13],[-7,-15],[9,13]);line(-7,-15,20,-15);line(20,-15,28,13);line(-16,-18,0,-18);break;
case "sun":circ(0,0,20);for(let i=0;i<8;i++){const a=i*Math.PI/4;line(Math.cos(a)*25,Math.sin(a)*25,Math.cos(a)*36,Math.sin(a)*36)}break;
case "cloud":case "rain":case "snow":oval(-21,-5,17,13);oval(0,-15,22,17);oval(22,-4,18,13);line(-35,9,37,9);if(word!=="cloud")for(let i=-24;i<=24;i+=24){if(word==="rain")line(i,16,i-5,30);else{line(i-5,23,i+5,23);line(i,18,i,28);line(i-4,19,i+4,27)}}break;
case "fish":oval(-8,0,29,17);poly([20,0],[42,-18],[42,18]);circ(-24,-4,2);break;
case "bird":oval(-7,10,26,18);circ(13,-13,15);poly([28,-13],[43,-7],[28,-3]);oval(-8,8,13,7);line(-4,28,-5,36);break;
case "cat":case "dog":circ(0,-2,28);if(word==="cat"){poly([-25,-15],[-30,-35],[-9,-27]);poly([9,-27],[30,-35],[25,-15]);for(let a of [-1,1]){line(a*16,9,a*40,5);line(a*16,13,a*40,17)}}else{oval(-28,-9,9,21);oval(28,-9,9,21)}circ(-9,-7,2);circ(9,-7,2);circ(0,7,3);break;
case "bed":rect(-40,-5,80,26);rect(-40,-25,19,20);line(-40,21,-40,33);line(40,21,40,33);break;
case "chair":rect(-17,-32,34,32);rect(-17,0,38,11);line(-17,11,-17,34);line(21,11,21,34);break;
case "table":rect(-39,-13,78,9);line(-32,-4,-32,32);line(32,-4,32,32);break;
case "door":rect(-24,-34,48,68);circ(15,3,3);break;
case "happy":case "sad":case "angry":case "worried":circ(0,0,32);circ(-11,-8,2);circ(11,-8,2);ctx.beginPath();if(word==="happy")ctx.arc(0,4,14,0,Math.PI);else if(word==="sad")ctx.arc(0,23,12,Math.PI,Math.PI*2);else if(word==="worried")ctx.ellipse(0,16,6,9,0,0,Math.PI*2);else{ctx.moveTo(-12,17);ctx.lineTo(12,17)}ctx.stroke();if(word==="angry"){line(-20,-20,-5,-14);line(20,-20,5,-14)}if(word==="sad")oval(-18,6,3,6);if(word==="worried"){line(-20,-18,-5,-22);line(5,-22,20,-18)}break;
case "moon":circ(0,0,30);circ(-9,-8,5);circ(12,12,7);circ(7,-15,4);break;
case "star":{const pts=[];for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?14:34;pts.push([Math.cos(a)*r,Math.sin(a)*r])}poly(...pts);break}
case "rocket":poly([0,-38],[-17,-10],[-17,20],[17,20],[17,-10]);circ(0,-5,7);poly([-17,5],[-28,25],[-17,20]);poly([17,5],[28,25],[17,20]);poly([-8,22],[0,39],[8,22]);break;
case "tree":rect(-5,10,10,25);circ(0,-10,27);circ(-18,-7,15);circ(18,-7,15);break;
case "flower":line(0,0,0,36);oval(-10,19,12,5);oval(10,25,12,5);for(let i=0;i<6;i++){const a=i*Math.PI/3;circ(Math.cos(a)*18,Math.sin(a)*18-8,10)}circ(0,-8,8);break;
case "mountain":poly([-43,30],[-8,-34],[15,8],[30,-12],[44,30]);line(-22,-7,-8,2);line(-8,2,5,-7);break;
case "river":for(let i of [-12,12]){ctx.beginPath();ctx.moveTo(i-5,-35);ctx.lineTo(i+15,-12);ctx.lineTo(i-15,12);ctx.lineTo(i+9,36);ctx.stroke()}break;
default:throw Error("Unknown language picture "+word);
}}
if(kind!=="lang-pics")throw Error("Unknown language diagram "+key);
const words=raw.split(","),cw=w/words.length;
words.forEach((word,i)=>{ctx.save();ctx.translate(i*cw+cw/2,47);rect(-cw/2+4,-44,cw-8,89);art(word);ctx.restore();text(String.fromCharCode(65+i)+(mode==="label"?" · "+word:""),(i+.5)*cw,110,12)});
ctx.restore();return 118;
}
function languageExpansion(catalog){
const set1=[
["m","mop mat mud","sun"],["a","mat sat dad","sit"],["s","sat sip sun","mat"],["d","dad dig dip","mat"],["t","tap tin top","sad"],["i","sit pin dig","sat"],["n","nap net nod","mat"],["p","pat pin pot","sit"],["g","gap got dig","mat"],["o","pot top dog","pat"],["c","cat cot cup","dog"],["k","kit kid keg","cat"],["u","sun cup mud","sit"],["b","bat bin bun","cat"],["f","fan fin fun","van"],["e","pen net bed","pin"],["l","leg lid lap","red"],["h","hat hen hop","cat"],["sh","shop ship shed","chip"],["r","rat rip run","hat"],["j","jam jet jug","ham"],["v","van vet vat","fan"],["y","yes yet yum","jet"],["w","wet wig win","vet"],["th","thin thick moth","shop"],["z","zip zap zig","sip"],["ch","chat chin chop","shop"],["qu","quit quiz quip","chip"],["x","box fox six","dog"],["ng","ring song bang","shop"],["nk","pink sink bank","ring"],["ck","back neck sock","cat"]];
const set2=[
["ay","day play stay","rain","We can play."],["ee","see feet green","bed","I see green trees."],["igh","night light bright","sit","The light is bright."],["ow","snow grow slow","cow","Snow is on the hill.","snow"],["oo","moon food pool","book","The moon is up.","moon"],["oo","book look foot","moon","Look at my book.","book"],["ar","car park farm","cat","A car is at the farm."],["or","fork sort storm","shop","A storm is coming."],["air","hair fair chair","car","Sit on the chair."],["ir","bird shirt first","fish","A bird sat on the branch."],["ou","out loud round","soup","The dog ran out."],["oy","boy toy enjoy","day","The boy has a toy."]];
const set3=[
["ea","leaf team seat","feet","The leaf fell."],["oi","coin join point","toy","I found a coin."],["a-e","cake name game","day","We made a cake."],["i-e","bike time slide","light","I ride my bike."],["o-e","home bone rope","snow","The dog has a bone."],["u-e","cube tune mule","moon","I made a cube."],["aw","saw claw draw","fork","Draw a bird."],["are","care share scare","hair","We share the cake."],["ur","turn burn curl","bird","Turn to the left."],["er","fern term her","shirt","The fern is green."],["ow","cow town down","snow","The cow sat down.","cow"],["ai","rain train paint","play","The train is late."],["oa","boat coat road","snow","The boat is on the lake."],["ew","grew blew flew","moon","The wind blew."],["ire","fire wire hire","fear","Keep away from the fire."],["ear","hear near dear","hair","Can you hear the bell?"],["ure","pure cure secure","chair","The water is pure."],["e","me he we","bed","We can see the moon.","me"]];
const ext=[["tion","action station motion","ship","The train stopped at the station."],["tious","cautious ambitious nutritious","station","Be cautious near the road."],["cious","precious delicious spacious","cautious","The soup is delicious."]];
const date="2026-12-16",added=[];
function record(id,subject,collection,title,type,objective,pages,answers,guideId,halfTerm="Anytime & holidays"){
const r={id,subject,topic:collection,collection,term:halfTerm,halfTerm,level:subject==="Phonics"?"Green / blue / red":"Green / blue / red",type,minutes:type==="Knowledge organiser"?10:25,title,description:objective,objective,equipment:"Pencil; adult support when needed.",parentTip:subject==="Phonics"?"Choose a sound already taught. Say pure sounds, then blend. Do not ask children to guess words from pictures.":"Say each word together, point to the picture, then let the learner say and write a sentence.",updated:date,premium:true,designVersion:3,curriculum:{status:"flexible",unit:collection,aim:objective,lessons:[],note:"Flexible intervention practice; select by assessed readiness, not age or term."},pages,answers};
if(guideId)r.guideId=guideId;added.push(r);return r;}
function page(label,pathway,intro,items,coach,diagram){const p={label,pathway,intro,items:items.map(x=>[x[0],x[1]] )};if(coach)p.coach=coach;if(diagram)p.diagram=diagram;return p}
function ans(items){return items.map((x,i)=>`${i+1}. ${x[2]}`)}
function guide(id,subject,col,title,intro,coach,diagram,term){
const q=[["Explain or demonstrate one step from the example.",2,"Accept a correct demonstration or explanation."]];
record(id,subject,col,title,"Knowledge organiser","Use the guide before independent practice.",[{kind:"guide",label:"Learn together",intro,coach,diagram,items:q.map(x=>[x[0],x[1]])}],[ans(q)],null,term)}
const groups=[["set-1","RWI Set 1 · Foundations",set1],["set-2","RWI Set 2 · Vowels",set2],["set-3","RWI Set 3 · Alternatives",set3],["extended","RWI extended spelling",ext]];
for(const [group,col,rows] of groups){
const gid="language-guide-"+group;
guide(gid,"Phonics",col,"Start here · "+col,"Original supplementary practice aligned to the published RWI sound list, not official RWI worksheets. Choose a pattern already introduced in lessons. Set 1 may need adult-led oral work before independent reading.","Say the sound without adding an uh. Look at the spelling, say the sounds, blend them, then write the word from memory. For split digraphs, keep the two vowel letters together in your thinking.","lang-sound|"+rows[0][0]+"|"+rows[0][1].split(" ")[0]);
rows.forEach(([g,bank,other,sentence,tag],index)=>{
const words=bank.split(" "),[a,b,c]=words;const early=group==="set-1";const split=g.includes("-");const gap=w=>{if(g==="e"&&group==="set-3")return w.slice(0,-1)+"___";if(split){const [v,e]=g.split("-");const i=w.indexOf(v),j=w.lastIndexOf(e);return w.slice(0,i)+"__"+w.slice(i+1,j)+"__"+w.slice(j+1)}return w.replace(g,"___")};
const title=`${String(index+1).padStart(2,"0")} · ${g}${tag?" as in "+tag:""} — read, spell and apply`;
const intro=early?"Say the target sound. An adult reads any words with sounds you have not yet learnt. Blend independently only when all the spellings are familiar.":"Say the sound, then read the words. Ask an adult to help with any unfamiliar spellings.";
const soundExamples={
"mop":"m · o · p","mat":"m · a · t","sat":"s · a · t","dad":"d · a · d","tap":"t · a · p","sit":"s · i · t","nap":"n · a · p","pat":"p · a · t","gap":"g · a · p","pot":"p · o · t","cat":"c · a · t","kit":"k · i · t","sun":"s · u · n","bat":"b · a · t","fan":"f · a · n","pen":"p · e · n","leg":"l · e · g","hat":"h · a · t","shop":"sh · o · p","rat":"r · a · t","jam":"j · a · m","van":"v · a · n","yes":"y · e · s","wet":"w · e · t","thin":"th · i · n","zip":"z · i · p","chat":"ch · a · t","quit":"qu · i · t (qu represents /k/ and /w/)","box":"b · o · x (x represents /k/ and /s/)","ring":"r · i · ng","pink":"p · i · nk (nk represents /ng/ and /k/)","back":"b · a · ck",
"day":"d · ay","see":"s · ee","night":"n · igh · t","snow":"s · n · ow","moon":"m · oo · n","book":"b · oo · k","car":"c · ar","fork":"f · or · k","hair":"h · air","bird":"b · ir · d","out":"ou · t","boy":"b · oy","leaf":"l · ea · f","coin":"c · oi · n","saw":"s · aw","care":"c · are","turn":"t · ur · n","cow":"c · ow","rain":"r · ai · n","boat":"b · oa · t","grew":"g · r · ew","hear":"h · ear","fern":"f · er · n","me":"m · e","fire":"f · ire","pure":"p · ure"};
const soundModel=soundExamples[a]?" Worked blend: "+soundExamples[a]+" → "+a+".":"";
const model=split?`In ${a}, the vowel letters ${g} work together with a consonant between them. Say the initial consonant, the vowel sound and the final consonant, then blend: ${a}.`:`In ${a}, find ${g}. Say the target sound, then blend the word when you know its other sounds.${soundModel}`;
const gq=[[`Copy the target spelling three times: ${g}. Say its sound as you write.`,2,`Three recognisable copies of ${g}; for split digraphs accept ${g} with a gap.`],[`Find and underline the target spelling in these words: ${words.join(", ")}.`,2,`Underline ${g} in each word${split?" (both vowel letters)":""}.`],[`Complete the spelling: ${gap(b)}. Then read it or say it with an adult.`,2,b],[`Listen to an adult say ${a}, ${other}, ${c}. Which two have the target sound as taught?${early&&["c","k","ck"].includes(g)?" Focus on the spelling in the next task.":""}`,2,["c","k","ck"].includes(g)?`All may contain /k/. The two target spellings are ${a} and ${c}; discuss alternatives.`:`${a} and ${c}.`]];
// For ambiguous alternative spellings or identical graphemes with two sounds, use explicit visual recognition instead of a misleading sound sort.
gq[3]=[`Look at ${a}, ${other}, ${c}. Find the two words from today's word bank, then say their target sound.`,2,`${a}, ${c}. Adult checks the target pronunciation.`];
const bq=[[`Fill the gaps: ${gap(a)}; ${gap(c)}.`,2,`${a}; ${c}.`],[`Copy ${b}. Cover it, write it from memory, and check each letter.`,2,b],[`Read ${words.join(", ")} three times. Cover this page. Ask an adult to dictate the last two words from the answer guide.`,2,`${b}; ${c}. Adult checks accurate reading and spelling.`],[`Choose one of the words and explain its meaning or use it orally.`,2,"Accept a correct meaning or meaningful oral use."]];
const rq=sentence?[[`Read: ${sentence} Underline a word using today’s sound spelling ${g}.`,2,`Accept the target word in the sentence, e.g. ${(g==="e"&&group==="set-3"?"we":sentence.toLowerCase().split(/\W+/).find(w=>split?(w.includes(g[0])&&w.endsWith("e")):w.includes(g)))||a}; check the intended sound.`],[`Write a new sentence using ${b}.`,3,`Accept a meaningful sentence containing ${b}.`],[`Ask an adult to dictate the word from answer 3, then write it and check the target spelling.`,2,a]]:[[`Say ${a} and ${b}. With an adult, tap the sounds in each word; write them if you know the spellings.`,3,`Adult checks oral segmentation and, if attempted, ${a}, ${b}.`],[`Draw something that represents ${c}, or act it out if it is an action. Write the word with help if needed.`,3,`Accept a sensible representation or action for ${c}.`],[`Say a new word with the target sound. Ask an adult to help you find the spelling.`,2,`Accept a word containing the target sound; discuss alternative spellings.`]];
record(`language-${group}-${index+1}`,"Phonics",col,title,"Worksheet pack",`Recognise and apply ${g}${tag?" as in "+tag:""} through reading, spelling and oral or written application.`,[page("Green · Learn and recognise","Green",intro,gq,model,`lang-sound|${g}|${a}`),page("Blue · Blend and spell","Blue","Read, cover, write and check. An adult can read instructions and dictate words.",bq),page("Red · Apply and explain","Red",early?"Practise oral language and use only known spellings independently.":"Use the sound in a meaningful sentence. Ask an adult to help if needed.",rq)],[ans(gq),ans(bq),ans(rq)],gid);
});
}
const topics=[
["school","School vocabulary","pencil book ruler bag","I use a pencil to write.","write with","pencil","read","book","Term 1A"],
["food","Food and drink","apple banana bread milk","I eat an apple.","drink","milk","eat","banana","Anytime & holidays"],
["clothes","Clothes and weather","shirt trousers hat shoes","I wear a hat.","wear on my head","hat","wear on my feet","shoes","Anytime & holidays"],
["travel","Travel vocabulary","bus car boat bike","I travel by bus.","travel on water","boat","travel on two wheels","bike","Term 2B"],
["weather","Weather and seasons","sun cloud rain snow","It is sunny today.","see in a clear sky","sun","falls as drops","rain","Anytime & holidays"],
["animals","Animals and habitats","fish bird cat dog","A fish lives in water.","has fins","fish","has wings","bird","Anytime & holidays"],
["home","Home vocabulary","bed chair table door","I sleep in a bed.","sleep in","bed","sit on","chair","Anytime & holidays"],
["feelings","Feelings and wellbeing","happy sad angry worried","I feel happy when I play.","feeling with a smile","happy","feeling with tears","sad","Term 1A"],
["space","Earth and beyond","sun moon star rocket","The rocket travels into space.","travels into space","rocket","orbits Earth","moon","Term 1B"],
["nature","Natural world","tree flower mountain river","The river flows past the tree.","has a trunk","tree","flows","river","Anytime & holidays"]];
for(const [id,col,bank,model,clue1,answer1,clue2,answer2,term] of topics){
const words=bank.split(" "),gid="language-eal-guide-"+id;
const diagram=(order,labels)=>"lang-pics|"+(labels?"label":"blank")+"|"+order.join(",");
guide(gid,"EAL",col,"Picture dictionary · "+col,"Point to the pictures and say the words. Ask an adult to model the pronunciation. Then try a short sentence.",model,diagram(words,true),term);
const rotated=[words[2],words[0],words[3],words[1]],letters=["A","B","C","D"];
const gq=[["Point to each picture. Say its word. Copy all four words.",3,words.join(", ")],[`Which picture shows the word "${words[1]}"? Write its letter and word.`,2,`B — ${words[1]}.`],[`Find the picture for "${words[3]}". Draw it and label it.`,3,`D — ${words[3]}; accept a recognisable labelled drawing.`]];
const bq=[["Match A–D to these words: "+words.join(", ")+". Write one letter and word for each.",3,rotated.map((w,i)=>letters[i]+" — "+w).join("; ")],[`Which word fits the clue: ${clue1}?`,2,answer1],[`Which word fits the clue: ${clue2}?`,2,answer2]];
const rq=[[`Say and write a new sentence using "${words[0]}".`,2,`Accept a meaningful sentence using ${words[0]}.`],[`Choose another picture. Describe it using a complete sentence.`,3,"Accept an understandable description matching the chosen picture."],[`Ask a partner a question about picture C. Write the question and their answer.`,3,`Accept a relevant question and response about ${rotated[2]}.`]];
record("language-eal-"+id,"EAL",col,"Picture learning · "+col,"Worksheet pack",`Learn ${bank.replaceAll(" ",", ")} through pictures, speaking, reading and sentence writing.`,[page("Green · See, say and copy","Green","Look at each picture. Point to it as you say the word.",gq,model,diagram(words,true)),page("Blue · Match and understand","Blue","The pictures are in a different order. Use the word bank, then work independently.",bq,null,diagram(rotated,false)),page("Red · Speak and write","Red","Use the pictures to help you speak in full sentences before writing.",rq,model,diagram(rotated,false))],[ans(gq),ans(bq),ans(rq)],gid,term);
}
const ids=new Set(catalog.map(x=>x.id));for(const r of added){if(ids.has(r.id))throw Error("duplicate "+r.id);ids.add(r.id);if(r.pages.length!==r.answers.length||r.pages.some((p,i)=>p.items.length!==r.answers[i].length))throw Error("answer mismatch "+r.id)}
catalog.push(...added);return added;
}
languageExpansion(RESOURCE_CATALOG);

// Phases 4.3–4.6: controlled reading, visual workbooks, informal checks and printable games.
function addLanguageDepth(catalog){
const added=[],term="Anytime & holidays",date="2026-12-16";
const page=(label,items,extra={})=>({label,items:items.map(q=>[q[0],q[1],...(q[3]?[0,q[3]]:[])]),...extra});
const answers=items=>items.map((q,i)=>`${i+1}. ${q[2]}`);
const add=(id,subject,collection,title,type,objective,parts,extra={})=>{
const r={id,subject,collection,topic:collection,title,type,description:objective,objective,halfTerm:term,term,level:"Green / blue / red",minutes:25,equipment:"Pencil and paper; an adult or partner for speaking and dictation.",parentTip:subject==="Phonics"?"Select by secure sound knowledge. Model pure sounds; do not ask pupils to guess from pictures.":"Model spoken English first; allow pointing, home-language discussion and repeated rehearsal.",updated:date,designVersion:3,premium:true,curriculum:{status:"flexible",unit:collection,aim:objective,lessons:[],note:"Original intervention material; select according to assessed readiness."},pages:parts.map(p=>page(p.label,p.q,p.extra)),answers:parts.map(p=>answers(p.q)),...extra};
if(r.halfTerm!==term)r.term=r.halfTerm;added.push(r);return r};
const part=(label,q,extra={})=>({label,q,extra});
const pictures=(words,labeled=false)=>"lang-pics|"+(labeled?"label":"blank")+"|"+words.join(",");
const path={1:"RWI Set 1 · Foundations",2:"RWI Set 2 · Vowels",3:"RWI Set 3 · Alternatives"};
// 4.3: original controlled reading; adult instructions are separate from the reading text.
const stories=[
[1,"Sam and Tim","a, i, m, s, t, n, d, p","sat, mat, nap, pat","none","Sam sat. Tim sat. Sam sat on a mat. Tim had a nap.","Who had a nap?","Tim.","Where did Sam sit?","On a mat.","mat","Assumes Set 1 through h, including o, a and d."],
[1,"The red bag","short vowels; b, g, r","red, bag, lid, zip","the","A red bag sat on a bed. Meg got a pen. Meg set it in the bag. Meg did up the zip.","What did Meg put in the bag?","A pen.","What colour was the bag?","Red.","bag","Teach the irregular word the first; other spellings are Set 1."],
[1,"A fish in a pond","sh, ch, th","fish, pond, chop, thin","the","A fish swam in a pond. A cat sat on the bank. The cat did not jump in. The fish hid.","What sat on the bank?","A cat.","What did the fish do at the end?","It hid.","fish","Also requires nk in bank and the irregular word the."],
[1,"A quick dash","qu, ng, nk, ck","quick, ring, pink, duck","the","A duck ran past a pond. A pink pig ran up. The pig did a quick dash. The pig sank in the mud. The duck did not sink.","Which animal was pink?","The pig.","What happened to the pig?","It sank in the mud.","duck","Review all Set 1 including supplementary ck; adult helps with the."],
[2,"A day at the bay","ay, ee","day, play, see, green","the, we","We can play at the bay. Jay can see a green crab. The crab ran past a rock. Jay sat on a log.","What colour was the crab?","Green.","Where did Jay sit?","On a log.","play","Set 1 plus ay, ee; preteach we and the."],
[2,"A bright night","igh, ow (snow)","night, light, snow, glow","the, was","The night was still. A bright light lit the snow. Dan had a lamp. Dan ran back to his hut.","What lit the snow?","A bright light.","Where did Dan run?","Back to his hut.","night","Set 1 plus earlier Set 2; adult helps with the, was and to."],
[2,"A book at the farm","oo (book/moon), ar, or","book, look, moon, farm","the, was","A book was in a barn. Mark sat on a stool. He took the book to the farm shop. He had a look at it.","Where was the book at first?","In a barn.","What did Mark sit on?","A stool.","book","Preteach he, the, was, to."],
[2,"A bird and a toy","air, ir, ou, oy","chair, bird, round, toy","the, was","A bird sat on a chair. A boy put a toy on the ground. The bird sprang up. The boy ran out to look.","What sat on a chair?","A bird.","What did the boy put on the ground?","A toy.","round","Adult helps with put and to; short oo is already taught."],
[3,"The train ride","ai, a-e, ea","train, late, seat, cake","the, was","The train was late. Jane sat on a seat with a cake. Rain hit the window. At last the train set off.","What was late?","The train.","What did Jane have?","A cake.","train","Review Set 1–2 and ai, a-e, ea. Adult helps with window if needed."],
[3,"The bike ride","i-e, o-e, oa","bike, ride, home, road","the, was","Mike went on a bike ride. He rode along a road. He saw a boat on a lake. Then he went home.","What did Mike ride?","A bike.","What did Mike see on the lake?","A boat.","bike","Also needs aw, a-e and he; select after these patterns are taught."],
[3,"A storm at the coast","oa, aw, ur, er","coast, claw, turn, fern","the, was","A storm hit the coast. A crab hid under a rock. Its claw stuck out. A gust shook a fern. The crab did not turn back.","Where did the crab hide?","Under a rock.","What stuck out?","Its claw.","coast","Adult helps with under if unstressed er has not been taught; shook uses short oo."],
[3,"A coin near the fire","oi, ear, ire, ow","coin, near, fire, down","the, was","A coin lay near a fire. Sam saw it but did not go near the fire. He told Mum. Mum took the coin out when the fire was cold.","Where was the coin?","Near a fire.","Why did Sam tell Mum?","The fire could be dangerous; he needed adult help.","coin","Adult helps with he, the, was, go and cold."]
];
for(const [i,st] of stories.entries()){
const [set,title,focus,bank,exceptions,story,q1,a1,q2,a2,dictation,note]=st, words=bank.split(", "),col=path[set];
const p1=[["Read these four words aloud twice: "+bank+".",2,"Adult listens for accurate blending of all four words."],[`Copy ${words[0]} and ${words[1]}. Mark the focus spelling or say each sound with an adult.`,2,`Accept correct copies and accurate oral segmentation or focus spelling.`],[`Say a sentence using ${words[2]}.`,2,`Accept a meaningful oral sentence using ${words[2]}.`]];
const p2=[[q1,2,a1],[q2,2,a2],["Read the text again. Find one word you can now read more smoothly.",2,"Accept a word from the text; adult checks accurate reading."]];
const p3=[["Tell a partner what happened in the text, in order.",3,"Accept a short accurate retelling."],[`Write one sentence using ${words[3]}, or say it to an adult if you are not yet ready to write.`,3,`Accept a meaningful sentence using ${words[3]}.`],["Cover the text. Ask an adult to dictate the word in answer 3.",2,dictation]];
add("depth-phonics-reader-"+(i+1),"Phonics",col,`Reading booklet ${String(i+1).padStart(2,"0")} · ${title}`,"Worksheet pack",`Practise reading a short original controlled text with ${focus}, then retrieve and retell information.`,[
part("Green · Warm up",p1,{pathway:"Green",intro:`Focus: ${focus}. Adult-help words: ${exceptions}. ${note}`,coach:`Look at ${words[0]}, say the known sounds, blend the word and say it again naturally. Ask an adult to model any new spelling.`}),
part("Blue · Read and understand",p2,{pathway:"Blue",intro:"Read the story twice. An adult can read the instructions and help only with the listed unfamiliar spellings.",readingText:story}),
part("Red · Retell and write",p3,{pathway:"Red",intro:"Use the story to answer, then close it before spelling.",readingText:story})
],{guideId:"language-guide-set-"+set,minutes:20,listen:{words,example:story,mode:"after-reading"}});
}
// 4.4: extend each existing visual topic into seven pages with retrieval and sentence frames.
const topics=[
["school","School vocabulary",["pencil","book","ruler","bag"],"I have a pencil.","I read a book.","Can I borrow a ruler, please?","I put my pencil in my bag.","Term 1A"],
["food","Food and drink",["apple","banana","bread","milk"],"I have an apple.","I eat bread.","Can I have some milk, please?","I eat a banana and drink milk.",term],
["clothes","Clothes and weather",["shirt","trousers","hat","shoes"],"I wear a shirt.","I wear shoes on my feet.","Where is my hat?","I wear trousers and shoes.",term],
["travel","Travel vocabulary",["bus","car","boat","bike"],"I travel by bus.","A boat travels on water.","How do you travel to school?","I can ride a bike.","Term 2B"],
["weather","Weather and seasons",["sun","cloud","rain","snow"],"I can see the sun.","Rain falls from clouds.","What is the weather like?","I can see a cloud in the sky.",term],
["animals","Animals and habitats",["fish","bird","cat","dog"],"I can see a fish.","A bird has wings.","Which animal do you like?","A fish swims and a bird flies.",term],
["home","Home vocabulary",["bed","chair","table","door"],"This is a bed.","I sit on a chair.","Where is the door?","I put a book on the table.",term],
["feelings","Feelings and wellbeing",["happy","sad","angry","worried"],"I feel happy.","I feel sad sometimes.","How do you feel today?","I feel worried when I need help.","Term 1A"],
["space","Earth and beyond",["sun","moon","star","rocket"],"I can see a star.","A rocket travels into space.","What can you see in the sky?","The Moon orbits Earth.","Term 1B"],
["nature","Natural world",["tree","flower","mountain","river"],"I can see a tree.","A river flows.","What can you see outside?","A flower grows near a tree.",term]];
for(const [id,col,words,m1,m2,question,example,halfTerm] of topics){
const [a,b,c,d]=words,rot=[c,a,d,b],rot2=[b,d,a,c],letters=["A","B","C","D"];
const match=(order)=>order.map((w,i)=>`${letters[i]} — ${w}`).join("; ");
const practice=[
part("01 · Picture dictionary",[
["Point to each picture and say its word.",2,"Adult listens to each word; accept pointing before speech."],[`Copy the four words: ${words.join(", ")}.`,3,words.join(", ")],[`Find ${c}. Draw it and label it.`,4,`Recognisable drawing labelled ${c}.`,"drawing"]],{pathway:"Green",diagram:pictures(words,true),coach:m1,intro:"Learn the words with an adult, then say them without help."}),
part("02 · Match and recall",[
[`Write the letter for each word: ${words.join(", ")}.`,4,match(rot)],[`Which word matches picture B?`,1,a],[`Which word matches picture D?`,1,b],[`Cover the word list and try spelling two picture words.`,2,"Accept any two correctly spelt picture words."]],{pathway:"Green",diagram:pictures(rot),intro:"Use the pictures and word list. Say the word before writing it."}),
part("03 · Build sentences",[
[`Copy this sentence: ${m1}`,2,m1],[`Copy this sentence: ${m2}`,2,m2],[`Say and write a new sentence about picture C.`,3,`Accept a meaningful sentence about ${d}.`]],{pathway:"Blue",diagram:pictures(rot,true),coach:m1+" "+m2,intro:"Find the capital letter, spaces and full stop. Say your sentence first."}),
part("04 · Listen and respond",[
["Ask an adult to read the four words from answer 1 in order. Write the picture letters you hear.",2,`${d}, ${a}, ${c}, ${b}: B, C, D, A.`],[`Ask an adult to read: ${question} Say or write an answer.`,3,"Accept a relevant spoken or written response."],[`Say two words from the pictures without looking at the answer guide.`,2,"Accept two correct picture names."]],{pathway:"Blue",diagram:pictures(rot2),intro:"An adult reads from the answer guide. Keep it out of sight."}),
part("05 · Read and understand",[
[`Read: ${example} Which picture words appear in this sentence?`,2,`Accept the relevant target word(s) in the sentence (${words.filter(w=>example.toLowerCase().includes(w.toLowerCase())).join(", ")||"adult checks meaning"}).`],[`Write the word for picture D.`,1,c],[`Draw a scene that matches the sentence.`,5,"Accept a drawing consistent with the sentence.","drawing"]],{pathway:"Blue",diagram:pictures(rot2),coach:example,intro:"Read the sentence together and use the pictures to discuss what it means."}),
part("06 · Talk with a partner",[
[`Ask your partner: ${question} Write their answer.`,3,"Accept a meaningful response to the question."],[`Choose picture A or B and ask your partner a new question about it.`,3,"Accept a relevant question."],[`Write a complete sentence about picture D.`,3,`Accept a sentence about ${b}.`]],{pathway:"Red",diagram:pictures(rot),coach:question,intro:"Take turns speaking and listening; try not to translate every word."}),
part("07 · Independent mini-check",[
["Name all four pictures without a word bank.",3,match(rot2)],[`Write one sentence about picture A and one about picture C.`,4,`Accept understandable sentences about ${b} and ${a}.`],[`Choose one word to practise and write it twice.`,2,"Accept an accurate self-selected word." ]],{pathway:"Red",diagram:pictures(rot2),intro:"Do this page without the dictionary first. Check after finishing."})
];
add("depth-eal-workbook-"+id,"EAL",col,"Extended visual workbook · "+col,"Worksheet pack",`Seven pages of illustrated vocabulary, matching, oral language, listening, reading, writing and independent retrieval.`,practice,{halfTerm,minutes:65,guideId:"language-eal-guide-"+id,listen:{words,example,mode:"eal"}});
}
// 4.5: genuine scored, adult-led diagnostic checks. Score observations, not grade or official RWI group.
function check(id,subject,col,title,guideId,sections,action){
let pages=[],all=[],refs=[],marks=0;
sections.forEach((section,i)=>{const [label,questions,diagram]=section;const items=questions.map((q,j)=>{marks+=q[2];refs.push(String.fromCharCode(65+i)+(j+1));return [q[0],q[1],q[2]]});pages.push({label,intro:"Adult reads instructions only. Record responses; do not teach during the check. Stop if the learner becomes distressed.",items,objectives:questions.map(q=>q[4]||"Independent response"),...(diagram?{diagram}:{})});all.push(questions.map((q,j)=>`${j+1}. [${q[2]} mark${q[2]===1?"":"s"}] ${q[3]}`))});
pages.push({kind:"feedback",label:"After marking · my next steps",items:[],objectives:[],feedback:[{guideId,title:"Revisit the starting guide",action,marks,refs}]});all.push([]);
add(id,subject,col,title,"Assessment","Informally identify next practice needs; adult observation is essential. Not a standardised or official placement test.",[],{guideId,level:"Adult-led",assessmentKind:"Informal placement check",minutes:15,marks,pages,answers:all,parentTip:"Record which sounds, words or language tasks are secure. A total score is not a placement threshold. Recheck gaps individually before selecting the next resource."});
}
check("depth-placement-set1","Phonics",path[1],"Placement check · Set 1", "language-guide-set-1",[
["A · Say the sounds",[["Say the sounds: m a s d t i n p g o.",2,10,"Award 1 per accurately produced sound; do not require a letter name.","Sound recognition"],["Say the sounds: c k u b f e l h sh r.",2,10,"Award 1 per accurately produced sound.","Sound recognition"],["Say the sounds: j v y w th z ch qu x ng nk.",3,11,"Award 1 per accurate taught sound or sound combination. Accept the taught pronunciation of voiced or unvoiced th.","Sound recognition"]]],
["B · Blend and spell",[["Read aloud: mat, sit, shop, ring, pink.",2,5,"1 each for accurate reading.","Blending"],["Adult dictates the five words in the answer guide. Write each word.",4,5,"1 each: dog, pen, chat, cup, duck (supplementary ck).","Spelling"]]]
],"Revisit each missed sound separately, then check blending using only secure graphemes.");
check("depth-placement-set2","Phonics",path[2],"Placement check · Set 2","language-guide-set-2",[
["A · Read the words",[["Read aloud: day, see, night, snow, moon, book.",2,6,"1 each for accurate reading.","Set 2 blending"],["Read aloud: car, fork, hair, bird, out, boy.",2,6,"1 each for accurate reading.","Set 2 blending"]]],
["B · Spell and read",[["Adult dictates six words from answer 1.",4,6,"1 each: play, feet, light, grow, food, look.","Set 2 spelling"],["Read: A boy sat on a chair. A bird sprang up. (Adult may help with the article a.)",2,2,"1 each for reading boy and chair correctly.","Application"]]]
],"Use the corresponding sound pack for each error; recheck Set 1 if blending is insecure.");
check("depth-placement-set3","Phonics",path[3],"Placement check · Set 3","language-guide-set-3",[
["A · Alternative spellings",[["Read aloud: leaf, coin, cake, bike, home, cube.",2,6,"1 each for accurate reading.","Set 3 blending"],["Read aloud: saw, care, turn, fern, cow, rain, boat, grew.",3,8,"1 each for accurate reading.","Set 3 blending"],["Read aloud: fire, hear, pure, me.",2,4,"1 each for accurate reading (accept consistent accent variation).","Set 3 blending"]]],
["B · Spell",[["Adult dictates six words from the guide. Write them.",4,6,"1 each: team, join, name, time, rope, train.","Alternative spellings"]]]
],"Identify specific alternative spellings to reteach. Use the extension packs only after core sounds are secure.");
check("depth-placement-eal","EAL","School vocabulary","Placement check · Everyday English","language-eal-guide-school",[
["A · Listen and point",[["Adult says the four words from answer 1. Point to each matching picture.",2,4,"1 each: book (B), bag (D), pencil (A), ruler (C).","Listening"],["Name all four pictures aloud.",2,4,"1 each: pencil, book, ruler, bag.","Speaking"]],pictures(["pencil","book","ruler","bag"])],
["B · Read and write",[["Match A–D to these words: cat, dog, bird, fish.",3,4,"1 each: A fish, B bird, C cat, D dog.","Reading"],["Say one sentence about a picture.",2,2,"1 for relevant meaning; 1 for understandable complete sentence.","Speaking"],["Write one sentence about a different picture.",3,2,"1 for relevant meaning; 1 for an understandable complete sentence. Note spelling separately.","Writing"]],pictures(["fish","bird","cat","dog"])]
],"Consider listening, speaking, reading and writing separately. Learners may have different strengths; choose practice by skill.");
// 4.6: printable picture cards and bingo with picture-only boards, plus sound cards.
for(const [id,col,words,m1,m2,question,example,halfTerm] of topics){
const [a,b,c,d]=words;
const activities=[
part("Cut-out picture cards",[],{intro:"Cut around the four outlined picture cards. Say each word, then match each picture to the word cards on page 2.",diagram:pictures(words)}),
part("Cut-out word cards",words.map(w=>[w,1,`Match to the ${w} picture.`]),{kind:"cards",intro:"Cut these word cards apart. Shuffle and match to the pictures."}),
part("Picture bingo · board A",[],{diagram:pictures([a,b,c,d]),intro:"Use counters or pencil marks. Adult calls words in random order; cover the matching picture. First to cover two neighbouring pictures says Bingo!"}),
part("Picture bingo · board B",[],{diagram:pictures([c,a,d,b]),intro:"Swap boards or play with a partner. Adult calls each of the four words once in random order. First to cover two neighbouring pictures wins; ties are allowed."}),
part("Memory and speaking",[
["Turn the picture and word cards face down. Find matching pairs.",1,"Four correct picture-word pairs."],[`Choose a card and say a sentence about it.`,2,"Accept a meaningful sentence."],[`Ask your partner to choose a picture. Ask a question about it.`,2,"Accept a relevant question."]],{diagram:pictures(words,true),intro:"Play again with a partner, then try the speaking challenge."})
];
add("depth-eal-game-"+id,"EAL",col,"Picture cards, bingo and memory · "+col,"Activity cards",`Cut, match and play with ${words.join(", ")}; practise spoken vocabulary.`,activities,{halfTerm,level:"Support",minutes:20,guideId:"language-eal-guide-"+id});
}
const phonicsCardGroups=[
[1,["m","a","s","d","t","i","n","p","g","o","c","k","u","b","f","e","l","h","sh","r","j","v","y","w","th","z","ch","qu","x","ng","nk","ck"]],
[2,["ay","ee","igh","ow (snow)","oo (moon)","oo (book)","ar","or","air","ir","ou","oy"]],
[3,["ea","oi","a-e","i-e","o-e","u-e","aw","are","ur","er","ow (cow)","ai","oa","ew","ire","ear","ure","e (me)","tion","tious","cious"]]];
for(const [set,graphemes] of phonicsCardGroups){
const parts=[];for(let i=0;i<graphemes.length;i+=6){const cards=graphemes.slice(i,i+6);parts.push(part(`Sound cards · ${i+1}–${i+cards.length}`,cards.map(g=>[g,1,`Adult models the taught sound for ${g}; accept accurate pronunciation.`]),{kind:"cards",intro:"Cut apart. Adult says a taught sound; find a matching card. For spellings with several sounds, use the example word to identify the sound."}))}
parts.push(part("Play · sound hunt",[
["Shuffle only the sounds you have already learnt. Say each sound.",2,"Adult checks accurate sounds."],["Ask an adult for a word containing a known sound. Choose the correct spelling card.",2,"Accept a spelling that matches the dictated example."],["Choose two cards and write one word for each.",3,"Accept words using the intended sound-spelling correspondences."]],{intro:"Practise for five minutes. Put uncertain cards in a separate pile and revisit with an adult."}));
add("depth-phonics-cards-"+set,"Phonics",path[set],`Sound flashcards and games · Set ${set}`,"Flashcards","Review previously taught sound spellings through retrieval and word building.",parts,{guideId:"language-guide-set-"+set,minutes:15,level:"Support"});
}
const ids=new Set(catalog.map(r=>r.id));for(const r of added){if(ids.has(r.id))throw Error("Duplicate "+r.id);ids.add(r.id);if(r.pages.length!==r.answers.length||r.pages.some((p,i)=>p.items.length!==r.answers[i].length))throw Error("Answer mismatch "+r.id)}
catalog.push(...added);return added;
}
addLanguageDepth(RESOURCE_CATALOG);

// Phase 5: structured phonics catalogue and combined set workbooks.
function buildPhonicsAcademy(catalog){
 const sets=[["set-1","Set 1","Foundation sounds","RWI Set 1 · Foundations"],["set-2","Set 2","Vowel sounds","RWI Set 2 · Vowels"],["set-3","Set 3","Alternative spellings","RWI Set 3 · Alternatives"],["extended","Extension","Extended spelling","RWI extended spelling"]];
 const metadata=[];
 for(const [key,label,title,collection] of sets){
  const records=catalog.filter(r=>new RegExp("^language-"+key+"-\\d+$").test(r.id)).sort((a,b)=>Number(a.id.split("-").at(-1))-Number(b.id.split("-").at(-1)));
  const sounds=records.map(r=>{
   const soundInfo=r.phonics;
   if(!soundInfo)throw Error("Missing audited phonics metadata "+r.id);
   return soundInfo;
  });
  const guideId="language-guide-"+key;
  const readerIds=catalog.filter(r=>(r.id.startsWith("depth-phonics-reader-")||r.id.startsWith("quality-reader-"))&&r.collection===collection).map(r=>r.id);
  const cardId=key==="extended"?null:"depth-phonics-cards-"+key.at(-1);
  const placementId=key==="extended"?null:"depth-placement-set"+key.at(-1);
  const workbookId="academy-workbook-"+key;
  const pages=[{kind:"cover",label:"Front cover",subtitle:label+" · "+title,intro:"Work through one taught sound at a time. Say, blend, read and spell. Use the answer booklet with an adult; choose only the pages you need.",diagram:"lang-sound|"+sounds[0].grapheme+"|"+sounds[0].example,items:[]},{kind:"contents",label:"Contents · Part 1",entries:[],items:[]}],answers=[[],[]];
  // Split long contents over two pages so a full Set 1 workbook remains printable.
  if(sounds.length>18){pages.push({kind:"contents",label:"Contents · Part 2",entries:[],items:[]});answers.push([])}
  const contents=pages.filter(p=>p.kind==="contents");
  const entries=[];
  for(const [i,info] of sounds.entries()){
   const r=records[i];entries.push({title:(i+1)+". "+info.sound,page:pages.length+1});
   r.pages.forEach((p,j)=>{pages.push({...p,sourceTitle:info.sound+" · "+label,sourceLabel:p.label,items:p.items.map(x=>[...x])});answers.push([...r.answers[j]])});
   if((i+1)%6===0||i===sounds.length-1){
    const recent=sounds.slice(Math.floor(i/6)*6,i+1),q=[
     ["Say the sound or spelling pattern for each: "+recent.map(x=>x.sound).join(", ")+".",2],
     ["Read these words aloud: "+recent.filter(x=>!x.letterOnly).map(x=>x.example).join(", ")+". Ask an adult to help with any other untaught sound.",2],
     ["Cover the word list. Ask an adult to dictate two words from answer 3.",3],
     ["Choose one sound to practise again. Explain what you find difficult.",2]
    ];
    pages.push({label:"Revision checkpoint · sounds "+(Math.floor(i/6)*6+1)+"–"+(i+1),sourceTitle:label+" · Review",intro:"Try independently if the sounds have been taught. An adult can read the instructions.",items:q});
    answers.push(["1. Adult checks the taught sounds, including the example-specific pronunciation.","2. Adult checks accurate blending and reading.","3. Dictate "+recent.filter(x=>!x.letterOnly)[0]?.example+" and "+recent.at(-1).example+".","4. Accept a specific difficulty and revisit the matching sound page."]);
   }
  }
  entries.push({title:"Independent check · new questions",page:pages.length+1});
  const fresh=sounds.filter(x=>!x.letterOnly).filter((x,i)=>i%Math.max(1,Math.floor(sounds.length/5))===0).slice(0,5);
  pages.push({label:"Independent check · new questions",sourceTitle:label+" · Final check",intro:"Ask an adult to record reading and spelling accurately. This is a practice check, not an official placement assessment.",items:[["Read these words aloud: "+fresh.map(x=>x.words[1]||x.words[0]).join(", ")+".",2],["Ask an adult to dictate the words in answer 2 without showing you.",4],["Write or say one meaningful sentence using a word you read.",3]]});
  answers.push(["1. Adult checks each word read accurately.","2. Dictate "+fresh.map(x=>x.words.at(-1)).join(", ")+".","3. Accept a meaningful sentence."]);
  entries.push({title:"My revision plan",page:pages.length+1});
  pages.push({label:"Reflect and plan",sourceTitle:"My revision plan",intro:"Choose what to practise next with your adult.",items:[["Which three spellings can you recognise quickly?",3],["Which two spellings do you need to revisit?",3],["Choose a sound pack or reading booklet for your next session.",2]]});
  answers.push(["1. Accept three relevant spellings.","2. Identify specific gaps.","3. Choose a suitable resource with an adult."]);
  contents.forEach((p,i)=>p.entries=entries.slice(i*18,i===contents.length-1?entries.length:(i+1)*18));
  catalog.push({id:workbookId,subject:"Phonics",topic:collection,collection,term:"Anytime & holidays",halfTerm:"Anytime & holidays",type:"Revision workbook",title:label+" · Complete "+title+" workbook",description:"Combined sound practice, worked examples, revision checkpoints and a final independent check. Print the whole book or selected sound packs.",objective:"Practise every taught sound in this set in sequence.",level:"Green / blue / red",minutes:sounds.length*20,updated:"2026-12-16",premium:true,designVersion:3,guideId,sourcePacks:records.map(r=>r.id),equipment:"Pencil and adult guidance.",parentTip:"Print selected sound packs for shorter sessions. Use the workbook only when the relevant sounds have been taught.",curriculum:{status:"flexible",unit:collection,aim:"Practise each taught sound and identify gaps.",lessons:[],note:"Original supplementary materials; not an official RWI workbook."},pages,answers});
  metadata.push({key,label,title,collection,sounds,guideId,readerIds,cardId,placementId,workbookId,teacherId:key==="extended"?null:"quality-teacher-"+key.at(-1)});
 }
 return metadata;
}
function phonicsModel(ctx,key,x,y,w){
 const [kind,raw,word]=key.split("|");ctx.save();ctx.translate(x,y);ctx.strokeStyle="#42534c";ctx.fillStyle="#25362f";ctx.lineWidth=1.5;ctx.textAlign="center";
 const chunks=raw.split(",");const cw=Math.min(95,(w-24)/chunks.length),start=(w-cw*chunks.length)/2;
 if(kind==="phonics-segment"){for(const [i,g] of chunks.entries()){const cx=start+(i+.5)*cw;ctx.strokeRect(cx-cw/2+3,4,cw-6,48);ctx.font="bold 24px Arial";ctx.fillText(g,cx,35);ctx.beginPath();if(g.length===1){ctx.arc(cx,63,3,0,Math.PI*2);ctx.stroke()}else{ctx.moveTo(cx-14,63);ctx.lineTo(cx+14,63);ctx.stroke()}}ctx.font="bold 15px Arial";ctx.fillText("Blend: "+word,w/2,91);ctx.restore();return 101}
 if(kind==="phonics-bank"){for(const [i,g] of chunks.entries()){const cx=(i+.5)*w/chunks.length;ctx.font="bold 22px Arial";ctx.fillText(g,cx,33);ctx.beginPath();ctx.moveTo(cx-w/chunks.length*.36,48);ctx.lineTo(cx+w/chunks.length*.36,48);ctx.stroke()}ctx.restore();return 60}
 ctx.restore();throw Error("Unknown phonics model");
}
function strengthenPhonics(catalog){
 // Each word is explicitly segmented into graphemes. A slash separates letter groups, not syllables.
 const foundation=[
 ["m",[],["m","a","s"]],["a",[],["a","m","s"]],["s",["a/m","s/a/m"],["s","m","a"]],["d",["d/a/d","s/a/d","a/d"],[]],["t",["m/a/t","s/a/t","t/a/m"],[]],
 ["i",["s/i/t","d/i/m","m/i/d"],[]],["n",["n/a/p".replace("/p",""),"n/i/t","t/i/n"],[]],["p",["p/i/n","p/a/t","n/a/p"],[]],["g",["g/a/p","p/i/g","d/i/g"],[]],["o",["d/o/g","p/o/t","t/o/p"],[]],["c",["c/a/t","c/o/t","c/a/p"],[]],["k",["k/i/t","k/i/d","s/k/i/p"],[]],["u",["c/u/p","p/u/p","m/u/d"],[]],["b",["b/a/t","b/i/n","b/u/d"],[]],["f",["f/a/n","f/i/t","f/u/n"],[]],["e",["p/e/n","n/e/t","b/e/d"],[]],["l",["l/i/d","l/a/p","l/e/g"],[]],["h",["h/a/t","h/e/n","h/o/p"],[]],["sh",["sh/o/p","sh/i/p","sh/e/d"],[]],["r",["r/a/t","r/i/p","r/u/n"],[]],["j",["j/a/m","j/e/t","j/u/g"],[]],["v",["v/a/n","v/e/t","v/a/t"],[]],["y",["y/e/s","y/e/t","y/u/m"],[]],["w",["w/e/t","w/i/g","w/i/n"],[]],["th",["th/i/n","th/i/k".replace("/k","/k"),"m/o/th"],[]],["z",["z/i/p","z/a/p","z/i/g"],[]],["ch",["ch/a/t","ch/i/n","ch/o/p"],[]],["qu",["qu/i/t","qu/i/z","qu/i/p"],[]],["x",["b/o/x","f/o/x","s/i/x"],[]],["ng",["r/i/ng","s/o/ng","b/a/ng"],[]],["nk",["p/i/nk","s/i/nk","b/a/nk"],[]],["ck",["b/a/ck","n/e/ck","s/o/ck"],[]]
 ];
 // Remove questionable or nonstandard early words; retain only actual taught spellings.
 foundation[2][1]=[];foundation[3][1]=["d/a/d","s/a/d"];foundation[4][1]=["m/a/t","s/a/t","a/t"];foundation[6][1]=["n/i/t","t/i/n","a/n"];foundation[24][1]=["th/i/n","m/o/th","th/u/d"];
 const second=[
 ["d/ay","p/l/ay","s/t/ay"],["s/ee","f/ee/t","g/r/ee/n"],["n/igh/t","l/igh/t","b/r/igh/t"],["s/n/ow","g/r/ow","s/l/ow"],["m/oo/n","f/oo/d","p/oo/l"],["b/oo/k","l/oo/k","f/oo/t"],["c/ar","p/ar/k","f/ar/m"],["f/or/k","s/or/t","s/t/or/m"],["h/air","f/air","ch/air"],["b/ir/d","sh/ir/t","f/ir/s/t"],["ou/t","l/ou/d","r/ou/n/d"],["b/oy","t/oy","e/n/j/oy"]
 ];
 const third=[
 ["l/ea/f","t/ea/m","s/ea/t"],["c/oi/n","j/oi/n","p/oi/n/t"],["c/a-e/k","n/a-e/m","g/a-e/m"],["b/i-e/k","t/i-e/m","s/l/i-e/d"],["h/o-e/m","b/o-e/n","r/o-e/p"],["c/u-e/b","t/u-e/n","m/u-e/l"],["s/aw","c/l/aw","d/r/aw"],["c/are","sh/are","s/c/are"],["t/ur/n","b/ur/n","c/ur/l"],["f/er/n","t/er/m","h/er"],["c/ow","t/ow/n","d/ow/n"],["r/ai/n","t/r/ai/n","p/ai/n/t"],["b/oa/t","c/oa/t","r/oa/d"],["g/r/ew","b/l/ew","f/l/ew"],["f/ire","w/ire","h/ire"],["h/ear","n/ear","d/ear"],["p/ure","c/ure","l/ure"],["m/e","h/e","w/e"]
 ];
 const extension=[["a/c/tion","s/t/a/tion","m/o/tion"],["c/au/tious","a/m/b/i/tious","n/u/t/r/i/tious"],["p/r/e/cious","d/e/l/i/cious","s/p/a/cious"]];
 // Suffix word stress and syllables are modelled orally, not misrepresented as phoneme segmentation.
 const sets=[["set-1",foundation.map(r=>r[1])],["set-2",second],["set-3",third],["extended",extension]];
 const flatten=chunks=>{const p=chunks.split("/"),i=p.findIndex(x=>x.includes("-"));if(i>=0){const [a,b]=p[i].split("-");return p.slice(0,i).join("")+a+p.slice(i+1).join("")+b}return p.join("")};
 const seen=[];
 const contrasts={"ay":["day","rain","play","train"],"ee":["see","leaf","feet","team"],"igh":["night","bike","light","time"],"ow as in snow":["snow","boat","grow","coat"],"oo as in moon":["moon","book","food","foot"],"oo as in book":["book","moon","look","pool"],"ar":["car","cat","park","pat"],"or":["fork","fog","sort","sit"],"air":["hair","car","chair","chat"],"ir":["bird","burn","shirt","turn"],"ou":["out","cow","loud","down"],"oy":["boy","coin","toy","join"],"ea":["leaf","see","team","feet"],"oi":["coin","boy","join","toy"],"a-e":["cake","rain","name","train"],"i-e":["bike","night","time","light"],"o-e":["home","boat","bone","coat"],"u-e":["cube","cup","mule","mud"],"aw":["saw","fork","draw","storm"],"are":["care","hair","share","chair"],"ur":["turn","bird","burn","shirt"],"er":["fern","bird","term","shirt"],"ow as in cow":["cow","snow","down","grow"],"ai":["rain","day","train","play"],"oa":["boat","snow","coat","grow"],"ew":["grew","moon","blew","food"],"ire":["fire","far","wire","war"],"ear":["hear","hair","near","chair"],"ure":["pure","cure"],"e as in me":["me","see","he","feet"]};
 const p=(label,pathway,intro,items,extra={})=>({label,pathway,intro,items:items.map(q=>[q[0],q[1],...(q[3]?[0,q[3]]:[])]),...extra});
 const a=items=>items.map((q,i)=>`${i+1}. ${q[2]}`);
 for(const [group,banks] of sets)for(const [i,bank] of banks.entries()){
  const r=catalog.find(x=>x.id===`language-${group}-${i+1}`),sound=r.title.match(/^\d+ · (.+) —/)[1],g=sound.split(" as in ")[0],early=group==="set-1",suffix=group==="extended",split=g.includes("-");
  const chunks=bank.map(x=>x.split("/")),words=bank.map(flatten),hasWords=words.length>0;
  if(early){seen.push(g);for(const seg of chunks)if(seg.some(x=>!seen.includes(x)))throw Error("Untaught grapheme "+r.id+" "+seg.join("/"))}
  const sample=hasWords?words[0]:g,model=hasWords?(suffix?`Say ${sample} naturally. Notice the ending ${g}; say the word again and discuss its meaning.`:split?`In ${sample}, ${g} is a split spelling. The vowel letters work together across the consonant. Blend the word from left to right.`:`Say the sound for each spelling: ${chunks[0].join(" · ")}. Blend to read ${sample}.`):`An adult says ${g} as a pure sound. Watch the letter being formed. Copy it, then say it without adding an extra vowel sound.`;
  const alt=contrasts[sound]||[],odd=alt.find(w=>!words.includes(w))|| (early?(seen.find(x=>x!==g)||""):"");
  const gq=[["Say the target sound or spelling pattern. Copy "+g+" three times.",2,"Adult checks recognition and recognisable letter formation."],["Find the target spelling in: "+(hasWords?words.join(", "):[g,seen.find(x=>x!==g)||g,g,seen.find(x=>x!==g)||g,g].join("  "))+". Underline each target.",2,"Underline the target spelling only."],hasWords?["Read the model word, then write it from memory.",2,sample]:["An adult says the target sound. Point to the matching letter, then repeat the sound.",1,"Adult checks oral recognition; do not expect independent reading yet."]];
  const bq=hasWords?[
   ["Read each word aloud. Mark one sound button per grapheme, using a line for a multi-letter spelling.",2,"Adult checks the taught grapheme groups: "+chunks.map(x=>x.join(" · ")).join("; ")+"."],
   ["Ask an adult to say the words from answer 2. Write them without looking.",3,"Dictate "+words.slice(0,3).join(", ")+"."],
   ["Choose one word and change one known sound to make another real word, with adult help.",2,"Accept a valid one-phoneme substitution using taught spellings; oral response is acceptable. If no suitable change is found, reread the original word."]
  ]:[["Copy the target letter. Cover it and try writing it from memory.",3,"Accept recognisable copies."],["An adult models the target sound, then says it mixed with other sounds. Tap when you hear it.",1,"Adult records accurate listening."],["Look at the letter and say the sound without adult prompting.",1,"Adult records accuracy."]];
  if(suffix){bq[0]=["Read each word aloud. Underline the ending "+g+".",2,"Underline the ending in each word: "+words.join(", ")+"."];bq[2]=["Say each word naturally. Clap its syllables, then discuss the meaning of one word.",2,"Accept accurate syllable counts and a meaningful explanation."]}
  if(early&&i===2&&!hasWords)bq.push(["With an adult, blend a and m to read am. Say each sound first.",1,"Adult models a · m, then blends am."]);if(split)bq[0]=["Read each word aloud. Draw a curved line linking the two letters of the split spelling.",2,"Link the two vowel letters in each word."];
  if(["qu","x","nk"].includes(g)&&early)bq[0]=["Read each word aloud. Mark the taught spelling groups. Ask an adult about the two sounds represented by "+g+".",2,"Accept the grouping shown; "+g+" represents two phonemes in these examples."];
  const rq=hasWords?[
   alt.length>=4?["Sort these words by their target and contrasting spelling: "+alt.join(", ")+". Say them aloud first.",4,"Target: "+alt.filter((_,j)=>j%2===0).join(", ")+"; contrast: "+alt.filter((_,j)=>j%2===1).join(", ")+"."]:["Read two words from the word bank without help, then tell an adult what they mean.",2,"Adult checks reading and meaning."],
   ["Choose a word from the bank. "+(early?"Say a sentence using it. An adult may scribe the sentence.":"Write a meaningful sentence using it; check the target spelling."),3,"Accept a meaningful sentence using a target word."],
   ["Ask an adult to dictate the word in answer 3. Write it or build it using letter cards.",2,words.at(-1)]
  ]:[["Find the target letter among letter cards. Ask an adult to mix them and try again.",1,"Adult checks independent recognition."],["Form the letter from memory, then compare it with the model.",3,"Accept accurate formation appropriate to the learner."],["Say the sound to an adult. Ask them what to practise next.",1,"Record recognition or formation gaps."]];
  const diagram=hasWords&&!suffix&&!split?"phonics-segment|"+chunks[0].join(",")+"|"+sample:"lang-sound|"+g+"|"+sample;
  const intro=early?(hasWords?"Only previously introduced spellings appear in the word bank. An adult reads instructions.":"This is letter and sound practice, not independent word reading. An adult models oral language."):"Review earlier sets first. An adult models any unfamiliar word or accent-dependent pronunciation.";
  r.pages=[p("Green · Recognise and form","Green",intro,gq,{coach:model,diagram}),p("Blue · Read and spell","Blue",hasWords?"Read accurately before increasing speed. Cover the words before dictation.":"Practise recognition, formation and recall.",bq,hasWords&&!suffix&&!split?{diagram:"phonics-bank|"+words.join(",")}:hasWords?{diagram:"lang-sound|"+g+"|"+sample}:{}),p("Red · Apply and check","Red",early?"Use oral language when independent writing is not yet secure.":"Compare spellings or apply the pattern in a sentence.",rq,{})];
  r.answers=[a(gq),a(bq),a(rq)];
  r.phonics={id:r.id,sound,grapheme:g,example:sample,words,segments:chunks,distractor:odd,coach:model,letterOnly:!hasWords,prerequisites:early?[...seen]:null};
  // A model for an adult, not an invented letter formation mnemonic.
  r.description=early?"Cumulative recognition, formation, reading and spelling practice using taught graphemes.":"Worked models, reading, dictation and application of "+sound+".";
  r.parentTip=early?"Do not require independent reading of untaught sounds. Model the pure sound; separate oral language from decoding.":"Model the target pronunciation, then practise accurate reading and spelling. Accept consistent accent differences.";
 }
}
strengthenPhonics(RESOURCE_CATALOG);
function enrichReading(catalog){
 const stories=[
 [1,"First word cards","d, a, s, m, t","am, dad, sad, mat, sat, at","", "Dad sat. Sam sat.", "Who sat?","Dad and Sam.","Say one word you can read.","Any of the words."],
 [1,"Tin and pin","Through p; short a and i","pin, tin, tap, pat","", "A tin. A pin. A tin and a pin.", "Name the two things.","A tin and a pin.","Which word begins with p?","pin."],
 [1,"A cat on a mat","Through c","cat, mat, sat, nap","a, on","A cat sat on a mat. A cat can nap.", "Where did the cat sit?","On a mat.","What can the cat do?","Nap."],
 [1,"A dog in a tub","Through b","dog, tub, mud, pup","a","A pup sat in a tub. A dog got in. Mud got on a dog.", "What did the pup sit in?","A tub.","What got on a dog?","Mud."],
 [1,"The red hen","Through r","red, hen, pen, ran","the","A red hen ran. The hen ran in a pen. The hen had a rest.", "What colour was the hen?","Red.","Where did it run?","In a pen."],
 [1,"A vet and a cat","Through v","vet, cat, leg, rub","the","A cat had a bad leg. A vet sat with it. The vet did not rub it.", "What was wrong with the cat?","It had a bad leg.","Who sat with the cat?","A vet."],
 [1,"A ship at dusk","Through ch; short vowels","ship, dock, dusk, chat","the; ck in dock","A ship sat at a dock. A man had a chat. The sun set. The ship did not sail.", "Where was the ship?","At a dock.","What happened to the sun?","It set."],
 [1,"A pink shell","All Set 1 plus ck","pink, shell, rock, sand","the; ll in shell","A pink shell sat on a rock. A crab ran past. The shell did not move.", "What colour was the shell?","Pink.","What ran past?","A crab."],
 [2,"Play in the park","ay, ee, ar","play, park, green, day","the, we","We can play in the park. A green bag sat on a bench. Jay ran to get it. Jay had a fun day.", "Where did Jay play?","In the park.","What colour was the bag?","Green."],
 [2,"The moon and the pool","oo (moon), oo (book), igh","moon, pool, look, night","the, was","The moon was up. A bright light fell on a pool. A cat sat at the pool. It had a look, then ran off.", "What shone above the pool?","The moon.","What animal looked at the pool?","A cat."],
 [2,"A chair in the yard","air, ar, ir","chair, yard, bird, shirt","the, was","A chair was in the yard. A bird sat on the chair. It had a bit of string. Mark sat still. The bird sang.", "What did the bird hold?","A bit of string.","What did the bird do at the end?","It sang."],
 [2,"A round toy","ou, oy, or","round, toy, boy, storm","the, was","A boy had a round toy. A storm hit the park. The boy ran in with his toy. He sat on a rug.", "What shape was the toy?","Round.","Why did the boy run in?","A storm hit the park."],
 [3,"A boat and a coat","oa, ai, a-e","boat, coat, rain, lake","the, was","The rain fell on the lake. Jane had a coat. A boat came in. Jane got in the boat and sat still.", "What did Jane wear?","A coat.","What came in?","A boat."],
 [3,"A coin in the sand","oi, ea, i-e","coin, beach, time, seat","the, was","A coin lay in the sand. Mike sat on a seat at the beach. He saw the coin. He ran to pick it up.", "Where was the coin?","In the sand.","What did Mike do?","Ran to pick it up."],
 [3,"A fern in the garden","er, ur, aw","fern, turn, draw, saw","the, was","A fern grew in a pot. Sam saw it in the sun. He sat to draw the fern. He did not turn the pot.", "What did Sam draw?","A fern.","Why might he sit in the sun?","Accept a sensible explanation, such as to see the plant clearly."],
 [3,"A fire at the campsite","ire, ear, ow","fire, near, down, cow","the, was","A fire was near a camp. A cow ran down a hill. Ben did not go near the fire. He told an adult.", "What ran down the hill?","A cow.","Why did Ben tell an adult?","The fire could be dangerous."]
 ];
 const cols=["","RWI Set 1 · Foundations","RWI Set 2 · Vowels","RWI Set 3 · Alternatives"];
 // Explicitly mark help words rather than pretending all stories are fully decodable.
 const help=["a (article); Sam (capital letter)","a (article), and","a (article), on; cat and mat use only the listed spellings","a (article)","the; rest includes a consonant cluster","a (article), the, with (th not yet introduced)","a, the, sail (ai), dock (ck); ship and chat use taught digraphs","a, the, shell (ll), move (o-e pronounced differently), rock (ck)","we, the, a, to; capital Jay","the, was, a, off (ff)","a, the, was, of; bit and string require taught Set 1","a, the, he","the, a, came, in; Jane (capital letter)","a, the, he, to; lay and saw (earlier taught patterns), pick (ck)","a, the, he, to; grew (ew), saw (aw), draw (aw)","a, the, was, he, go, told, adult; adult support for multisyllable words"];
 stories.forEach((st,i)=>{
  const [set,title,focus,bank,unused,story,q1,a1,q2,a2]=st,collection=cols[set],id="quality-reader-"+(i+1);
  const words=bank.split(", ");
  const items=[["Read the word bank with an adult: "+bank+".",2],["Tell an adult the meaning of one word.",2]];
  const pages=[{label:"Green · Prepare to read",pathway:"Green",intro:"Prerequisite: "+focus+". Adult-help words: "+help[i]+". This is supported controlled reading, not an independently decodable assessment.",coach:"Say the known sounds, blend the word, then reread it naturally. An adult models unfamiliar spellings separately.",items},{label:"Blue · Read and understand",pathway:"Blue",readingText:story,intro:"Read the text twice. Adult helps only where needed; ask the questions orally if writing is a barrier.",items:[[q1,2],[q2,2],["Read one sentence again with expression.",2]]},{label:"Red · Retell and write",pathway:"Red",readingText:story,intro:"Say your answer before writing. An adult may scribe if writing is not secure.",items:[["Retell the text in your own words.",3],["Choose a word from the bank and use it in a new spoken sentence.",3],["Cover the text. Adult dictates the word in answer 3.",2]]}];
  const answers=[["1. Adult checks each word read accurately.","2. Accept a correct meaning."],["1. "+a1,"2. "+a2,"3. Adult checks accurate rereading."],["1. Accept an accurate retelling.","2. Accept a meaningful sentence.","3. "+words.at(-1)]];
  catalog.push({id,subject:"Phonics",topic:collection,collection,term:"Anytime & holidays",halfTerm:"Anytime & holidays",type:"Worksheet pack",title:"Supported reader "+String(i+1).padStart(2,"0")+" · "+title,description:"Controlled reading, comprehension and oral retelling. Check prerequisite sounds and adult-help words.",objective:"Read accurately and discuss meaning using known spellings.",level:"Green / blue / red",minutes:20,equipment:"Pencil; adult guidance.",parentTip:"Model listed help words before the child reads. Do not use pictures to guess words.",updated:"2026-12-16",premium:true,designVersion:3,guideId:"language-guide-set-"+set,curriculum:{status:"flexible",unit:collection,aim:"Read accurately and discuss meaning.",lessons:[],note:"Original supplementary controlled reading; not official RWI storybooks."},pages,answers,listen:{words,example:story,mode:"after-reading"}});
 });
 const parts=[
 ["Session structure","2 min review: show previously taught graphemes and record hesitation. 3 min model: say the sound, show its spelling and demonstrate formation. 5 min guided blending and segmentation. 5 min independent practice using taught sounds. 2 min review and next step."],
 ["Respond to errors","If a child guesses a word, cover any picture and direct attention to the graphemes. Model the sounds, blend, then ask the child to repeat. If a child cannot hear a phoneme, use adult-led oral blending and segmenting before writing."],
 ["Check and plan","Record the specific sound, blending or spelling error. Revisit that skill before introducing the next sound. Practised does not mean mastered. Use the informal placement checks with observation, not a total-score threshold."]
 ];
 for(const [set,collection] of cols.entries()){if(!set)continue;const pages=parts.map(([label,content])=>({kind:"guide",label,intro:content,items:[["Record one observation and the next practice step.",3]]}));catalog.push({id:"quality-teacher-"+set,subject:"Phonics",topic:collection,collection,term:"Anytime & holidays",halfTerm:"Anytime & holidays",type:"Knowledge organiser",title:"Adult intervention guide · Set "+set,description:"Short session routine, error correction and observation notes.",objective:"Support consistent adult-led intervention.",level:"Adult-led",minutes:17,equipment:"Sound cards and selected pupil pack.",parentTip:"Select according to assessed sound knowledge.",updated:"2026-12-16",premium:true,designVersion:3,curriculum:{status:"flexible",unit:collection,aim:"Support adult-led intervention.",lessons:[],note:"Original guidance, not official RWI training."},pages,answers:pages.map(()=>["1. Note the specific observation and a realistic next step."])});}
}
enrichReading(RESOURCE_CATALOG);
function qualityEalDraw(ctx,key,x,y,w){
 const [kind,mode,topic,raw]=key.split("|"),words=raw.split(","),cw=w/words.length;ctx.save();ctx.translate(x,y);ctx.strokeStyle="#33474e";ctx.fillStyle="#25343c";ctx.lineWidth=1.6;
 const line=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()};
 const rect=(a,b,c,d)=>ctx.strokeRect(a,b,c,d);
 const circle=(a,b,r)=>{ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.stroke()};
 const poly=(pts)=>{ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.stroke()};
 const txt=(v,a,b,n=12)=>{ctx.font="bold "+n+"px Arial";ctx.textAlign="center";ctx.fillText(v,a,b)};
 const arrow=(a,b,c,d)=>{line(a,b,c,d);const t=Math.atan2(d-b,c-a);line(c,d,c-10*Math.cos(t-.5),d-10*Math.sin(t-.5));line(c,d,c-10*Math.cos(t+.5),d-10*Math.sin(t+.5))};
 const person=(legs="stand",arms="down")=>{circle(0,-24,9);line(0,-15,0,11);if(legs==="run"){line(0,11,-24,30);line(0,11,21,19);line(21,19,27,31)}else if(legs==="sit"){line(0,11,18,11);line(18,11,18,30);rect(-13,12,23,4)}else{line(0,11,-11,34);line(0,11,11,34)}if(arms==="up"){line(0,-9,-19,-23);line(0,-9,19,-23)}else{line(0,-9,-17,7);line(0,-9,17,7)}};
 function art(word){
 if(topic==="numbers"){const n=["one","two","three","four","five","six","seven","eight"].indexOf(word)+1;for(let j=0;j<n;j++)circle(-27+(j%4)*18,-12+Math.floor(j/4)*24,6);return}
 if(topic==="positions"){
  const pos={"in":[0,8],"on":[0,-11],"under":[0,33],"next to":[35,10],"above":[0,-29],"below":[0,39],"behind":[-19,-8],"between":[0,8]}[word];
  if(word==="between"){rect(-44,-4,26,29);rect(18,-4,26,29);circle(0,8,7);return}
  if(word==="behind"){circle(-19,-8,12);ctx.fillStyle="#fff";ctx.fillRect(-22,-4,44,29);ctx.fillStyle="#25343c";rect(-22,-4,44,29);return}
  rect(-22,-4,44,29);circle(pos[0],pos[1],7);return
 }
 if(topic==="directions"){if(word==="stop"){poly([[-15,-30],[15,-30],[30,-15],[30,15],[15,30],[-15,30],[-30,15],[-30,-15]]);txt("!",0,12,30)}else if(word==="start"){circle(0,0,28);poly([[-9,-16],[16,0],[-9,16]])}else if(word==="turn"){line(-25,23,-25,-15);arrow(-25,-15,26,-15)}else{const ends={"left":[30,0,-30,0],"right":[-30,0,30,0],"up":[0,30,0,-30],"down":[0,-30,0,30],"straight":[0,30,0,-30]}[word];arrow(...ends);if(word==="straight"){line(-13,30,-13,-30);line(13,30,13,-30)}}return}
 if(topic==="maths"){if(word==="circle")circle(0,0,28);else if(word==="square")rect(-25,-25,50,50);else if(word==="triangle")poly([[0,-32],[-33,28],[33,28]]);else if(word==="rectangle")rect(-38,-20,76,40);else if(word==="half"){circle(0,0,27);line(0,-27,0,27);for(let a=-18;a<=18;a+=9)line(0,a,Math.sqrt(27*27-a*a)-2,a)}else if(word==="whole")circle(0,0,27);else {for(let j=0;j<3;j++)circle(-24+j*24,-15,6);for(let j=0;j<(word==="equal"?3:1);j++)circle(-24+j*24,15,6)}return}
 if(topic==="body"){if(word==="head"){circle(0,-5,28);circle(-10,-9,2);circle(10,-9,2);line(-8,10,8,10)}else if(word==="eye"){ctx.beginPath();ctx.ellipse(0,0,34,17,0,0,Math.PI*2);ctx.stroke();circle(0,0,10);circle(0,0,4)}else if(word==="ear"){ctx.beginPath();ctx.ellipse(0,0,18,30,0,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.ellipse(0,-3,8,17,0,0,Math.PI*2);ctx.stroke()}else if(word==="nose"){poly([[0,-29],[-17,14],[-7,22],[14,20],[20,14],[4,-29]]);circle(-7,15,2);circle(9,15,2)}else if(word==="mouth"){ctx.beginPath();ctx.ellipse(0,0,32,12,0,0,Math.PI*2);ctx.stroke();line(-32,0,32,0)}else if(word==="hand"){poly([[-20,32],[-28,4],[-33,-4],[-28,-12],[-17,-3],[-16,-27],[-9,-27],[-7,-6],[-5,-34],[2,-34],[4,-6],[7,-30],[14,-30],[15,-4],[20,-20],[26,-20],[25,12],[15,32]])}else if(word==="foot"){poly([[-13,-26],[8,-26],[11,0],[30,10],[35,20],[30,26],[-18,26],[-20,8]])}else{line(-27,-23,-4,0);line(-4,0,26,-18);line(-20,-30,3,-7);line(3,-7,23,-27);circle(27,-23,6)}return}
 if(topic==="science"){if(word==="solid"||word==="freeze"||word==="melt"){const cube=(xx)=>{rect(xx-15,-15,30,30);poly([[xx-15,-15],[xx-7,-23],[xx+23,-23],[xx+15,-15]]);poly([[xx+15,-15],[xx+23,-23],[xx+23,7],[xx+15,15]])};const water=(xx)=>{ctx.beginPath();ctx.ellipse(xx,10,16,7,0,0,Math.PI*2);ctx.stroke()};if(word==="solid")cube(0);else if(word==="melt"){cube(-27);arrow(-4,0,8,0);water(27)}else{water(-27);arrow(-8,0,4,0);cube(21)}}else if(word==="liquid"){poly([[-24,-30],[-20,29],[20,29],[24,-30]]);line(-22,0,22,0);for(let j=0;j<3;j++)line(-15,j*7,15,j*7)}else if(word==="gas"){for(let j=0;j<8;j++)circle(-25+(j%4)*17,-24+Math.floor(j/4)*35,3)}else{line(0,24,0,-27);ctx.beginPath();ctx.ellipse(-13,-8,14,7,-.5,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.ellipse(13,-18,14,7,.5,0,Math.PI*2);ctx.stroke();line(-35,24,35,24);for(let j=-1;j<=1;j++)line(0,24,j*19,38);if(word==="root")arrow(31,34,8,30);if(word==="leaf")arrow(36,-30,20,-19)}return}
 // Actions and routines: original simple pictograms. Use adult oral modelling alongside.
 if(word==="read"){person("sit");poly([[5,-5],[25,-9],[25,7],[5,10]]);line(15,-7,15,8)}
 else if(word==="write"){person("sit");rect(11,0,26,20);line(15,6,30,14);line(18,2,32,-13)}
 else if(word==="eat"||word==="drink"){person("sit");if(word==="eat"){circle(25,1,12);line(12,-18,25,1)}else{rect(18,-20,13,22);line(7,-18,18,-12)}}
 else if(word==="run"||word==="walk"||word==="play"){person(word==="walk"?"stand":"run");if(word==="walk"){line(-12,34,-22,34);line(11,34,22,34);arrow(22,28,38,28)}if(word==="play")circle(32,22,8);if(word==="run")for(let j=0;j<3;j++)line(-43,-8+j*8,-28,-8+j*8)}
 else if(word==="sleep"||word==="wake up"){rect(-40,5,80,20);circle(-24,-5,9);line(-40,25,-40,34);line(40,25,40,34);if(word==="wake up"){arrow(4,1,4,-29);circle(30,-24,8)}else txt("z z",12,-14,15)}
 else if(word==="sit")person("sit");else if(word==="wash"){person("stand");rect(14,-1,25,17);for(let j=0;j<3;j++)line(19+j*7,-16,19+j*7,-5)}else if(word==="dress"){person("stand","up");poly([[-9,-13],[-18,-6],[-10,1],[-7,-3],[-7,13],[7,13],[7,-3],[10,1],[18,-6],[9,-13]])}else person();
 }
 words.forEach((word,i)=>{ctx.save();ctx.translate((i+.5)*cw,48);rect(-cw/2+4,-45,cw-8,94);art(word);ctx.restore();txt(String.fromCharCode(65+i)+(mode==="label"?" · "+word:""),(i+.5)*cw,112,11)});
 ctx.restore();return 120;
}
function expandVisualEal(catalog){
 const topics=[
 [1,"body","Body and health",["head","hand","foot","eye","ear","nose","mouth","arm"],"This is my hand.","I can see with my eyes.","Point to your nose, then your ear.","Name a body part you use to walk."],
 [1,"numbers","Numbers and quantities",["one","two","three","four","five","six","seven","eight"],"I have three pencils.","There are five apples.","Show me four.","How many objects are in picture C?"],
 [1,"actions","Everyday actions",["read","write","eat","drink","run","walk","sit","sleep"],"I read a book.","I drink water.","Show me how you walk.","What action do you do before going to bed?"],
 [2,"positions","Prepositions and positions",["in","on","under","next to","above","below","behind","between"],"The ball is in the box.","The ball is under the box.","Draw a ball on a box.","Where is the ball in picture C?"],
 [2,"directions","Directions and movement",["left","right","up","down","straight","turn","stop","start"],"Turn left.","Go straight, then stop.","Point to the arrow going down.","What does the stop sign tell you to do?"],
 [2,"routines","Daily routines",["wake up","wash","dress","eat","walk","read","play","sleep"],"I wake up in the morning.","I read before I sleep.","Act out a morning routine.","What do you do before going to school?"],
 [3,"maths","Maths language",["circle","square","triangle","rectangle","half","whole","equal","more"],"A triangle has three sides.","Two halves make a whole.","Point to a square.","Which picture shows two equal groups?"],
 [3,"science","Science language",["solid","liquid","gas","melt","freeze","plant","root","leaf"],"Ice is a solid.","Ice melts when it warms.","Point to a liquid.","What happens to water when it freezes?"]
 ];
 const term="Anytime & holidays";
 for(const [level,id,title,words,m1,m2,instruction,question] of topics){
  const col=title,guideId="quality-eal-guide-"+id;const make=(rid,type,name,parts,extra={})=>({id:rid,subject:"EAL",topic:col,collection:col,term,halfTerm:term,type,title:name,description:"Visual vocabulary, speaking, listening, reading and sentence practice for "+title+".",objective:"Understand and communicate the eight target words or phrases.",level:"Green / blue / red",minutes:35,equipment:"Pencil; adult or partner.",parentTip:"Model the word, point or act it out, then rehearse a sentence orally. Allow home-language discussion.",updated:"2026-12-16",premium:true,designVersion:3,curriculum:{status:"flexible",unit:col,aim:"Understand and use the target vocabulary.",lessons:[],note:"Original EAL support; select by language readiness."},ealLevel:level,pages:parts.map(p=>({label:p.label,pathway:p.pathway,intro:p.intro,diagram:p.diagram,coach:p.coach,kind:p.kind,items:p.q.map(q=>[q[0],q[1]])})),answers:parts.map(p=>p.q.map((q,i)=>`${i+1}. ${q[2]}`)),...extra});
  const pic=(w,labeled)=>"quality-eal|"+(labeled?"label":"blank")+"|"+id+"|"+w.join(",");
  const first=words.slice(0,4),second=words.slice(4),mixed=[words[5],words[0],words[6],words[2]],review=[words[1],words[7],words[3],words[4]];
  const part=(label,pathway,intro,diagram,q,coach,kind)=>({label,pathway,intro,diagram,q,coach,kind});
  const matching=(w)=>w.map((x,i)=>String.fromCharCode(65+i)+" — "+x).join("; ");
  const q1=[["Point to each picture and repeat its word or phrase.",1,"Adult checks comprehension and pronunciation."],["Copy the four words or phrases.",3,first.join(", ")],["Say one short sentence about a picture.",2,"Accept an understandable sentence."]];
  const q2=[["Point to each picture and say its word or phrase.",1,"Adult checks each response."],["Copy the four words or phrases.",3,second.join(", ")],["Act out or describe one picture.",2,"Accept a relevant response."]];
  const q3=[["Match the picture letters to the eight words in your dictionary. Write the four matches.",3,matching(mixed)],[`Which picture shows "${mixed[2]}"?`,1,"C."],["Cover the dictionary and recall two words.",2,"Accept any two correct target words."]];
  const q4=[["Ask an adult to say the words in answer 1. Write the letters in that order.",2,`${review[3]}, ${review[1]}, ${review[0]}, ${review[2]}: D, B, A, C.`],["Listen to this instruction from your adult: "+instruction,2,"Adult checks an appropriate action or response."],["Say the four picture words without looking at labels.",2,matching(review)]];
  const q5=[["Read and copy: "+m1,2,m1],["Read and copy: "+m2,2,m2],["Say and write a new sentence using a target word.",3,"Accept an understandable sentence with a relevant word."]];
  const q6=[["Ask your partner: "+question,2,"Accept a relevant spoken response."],["Ask a new question about a picture.",2,"Accept a relevant question."],["Write a sentence describing or explaining one picture.",3,"Accept an understandable sentence."]];
  const q7=[["Name all four pictures without a word bank.",2,matching(review)],["Choose four other words from the topic and say what they mean.",3,"Adult checks four other target words."],["Write two sentences using different topic words.",3,"Accept two meaningful sentences."]];
  const parts=[part("01 · Picture dictionary A","Green","Point, say, copy and use.",pic(first,true),q1,m1),part("02 · Picture dictionary B","Green","Learn four more words or phrases.",pic(second,true),q2,m2),part("03 · Picture matching","Blue","Use your dictionary, then cover it.",pic(mixed,false),q3),part("04 · Listening and responding","Blue","Adult reads the answer guide; do not show the words first.",pic(review,false),q4),part("05 · Sentence building","Blue","Say each sentence before writing it.",pic(first,true),q5,m1+" "+m2),part("06 · Talk with a partner","Red","Listen carefully and respond in English.",pic(mixed,true),q6,question),part("07 · Independent recall","Red","Try without a word bank. Revisit any uncertain words.",pic(review,false),q7)];
  catalog.push(make(guideId,"Knowledge organiser","Picture dictionary · "+title,[part("Vocabulary A","Green","Say the words and point.",pic(first,true),[["Name the four pictures.",2,matching(first)]],m1,"guide"),part("Vocabulary B","Green","Say the words and point.",pic(second,true),[["Name the four pictures.",2,matching(second)]],m2,"guide")]));
  catalog.push(make("quality-eal-"+id,"Worksheet pack","Visual English workbook · "+title,parts,{guideId,minutes:55,listen:{words,example:m1+" "+m2,mode:"eal"}}));
 }
}
expandVisualEal(RESOURCE_CATALOG);
const PHONICS_ACADEMY=buildPhonicsAcademy(RESOURCE_CATALOG);

function publishTerm2A(catalog){
 const draft=[];
 const rename=x=>typeof x==="string"?x.replace(/Term 2B/g,"Term 2A").replace(/TERM 2B/g,"TERM 2A"):Array.isArray(x)?x.map(rename):x&&typeof x==="object"?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,rename(v)])):x;
 for(let i=catalog.length-1;i>=0;i--){
  const r=catalog[i];if(r.halfTerm!=="Term 2B"&&r.term!=="Term 2B")continue;
  if(r.subject==="English"){draft.unshift(...catalog.splice(i,1));continue}
  if(r.subject==="EAL"){r.term=r.halfTerm="Anytime & holidays";if(r.curriculum){r.curriculum.status="flexible";r.curriculum.note="Flexible English-language practice; no fixed teaching date."}continue}
  const revised=rename(r);revised.term=revised.halfTerm="Term 2A";
  if(revised.id==="workbook-maths-t2b")revised.title="Term 2A Maths · Geometry, fractions and angles workbook";
  if(revised.id==="workbook-science-t2b")revised.title="Term 2A Science · Materials workbook";
  if(revised.id==="assessment-maths-t2b-30")revised.title="Geometry, fractions and angles · 30-mark practice";
  if(revised.id==="assessment-science-t2b-30")revised.title="Materials · 30-mark practice";
  if(revised.curriculum?.status==="term-overview")revised.curriculum.note="Practice for selected Term 2A topics, not a complete end-of-term assessment.";
  if(revised.type==="Revision workbook")revised.description=revised.description.replace("Complete ","").replace("complete ","")+" Covers selected topics; additional Term 2A content may be taught separately.";
  catalog[i]=revised;
 }
 const add=(id,subject,topic,title,description,sections,guideId)=>{
  const pages=sections.map(([label,intro,items],i)=>({label,pathway:label.split(" · ")[0],intro:i===0?"Read the worked example, then try the questions.":intro,...(i===0?{coach:intro}:{}),items:items.map(([q,m])=>[q,m])}));
  const answers=sections.map(([, ,items])=>items.map(([, ,answer],i)=>(i+1)+". "+answer));
  catalog.push({id,subject,topic,collection:topic,term:"Term 2A",halfTerm:"Term 2A",type:"Worksheet pack",title,description,objective:description,level:"Green / blue / red",minutes:25,equipment:"Pencil and paper.",parentTip:"Read the model, try the tasks independently, then check the separate answers.",updated:"2026-12-16",premium:true,provisional:false,designVersion:3,guideId:guideId||(subject==="Maths"?"guide-t2a-maths":subject==="Science"?"guide-t2b-materials":topic==="Reading & inference"?"guide-t1b-reading":topic==="Spelling, punctuation and grammar"?"guide-t2a-english":"guide-t2a-english"),curriculum:{status:"topic-aligned",unit:topic,aim:description,lessons:[],note:subject==="English"?"General revision for Term 2A; not an assigned new English unit.":"Supplementary practice for the planned Term 2A topic; not an official Cambridge paper."},pages,answers});
 };
 const math="Comparing, rounding & dividing";
 add("term2a-compare-numbers","Maths",math,"Compare and order whole numbers","Use place value to compare and order whole numbers.",[
 ["Green · Build confidence","Compare digits from the highest place value. 4,582 > 4,528 because 8 tens is greater than 2 tens.",[["Write <, > or =: 3,406 ___ 3,460.",1,"<"],["Write <, > or =: 5,208 ___ 5,028.",1,">"],["Order 2,904, 2,490 and 2,940 from smallest to largest.",2,"2,490; 2,904; 2,940."]]],
 ["Blue · Apply","Use the first different digit to compare.",[["Order 8,045, 8,540, 8,054 and 8,450 from greatest to least.",2,"8,540; 8,450; 8,054; 8,045."],["Choose a digit to make 6,□42 > 6,542.",2,"6, 7, 8 or 9."],["Write two different numbers between 7,890 and 7,900.",2,"Any two integers from 7,891 to 7,899."]]],
 ["Red · Explain","Justify your comparison using place value.",[["Use 2, 4, 6 and 8 once each to make the largest and smallest four-digit numbers.",2,"8,642 and 2,468."],["A pupil says 4,099 > 4,100 because 99 > 0. Explain the error.",3,"The hundreds digit decides: 4,099 has 0 hundreds and 4,100 has 1 hundred. Therefore 4,099 < 4,100."],["Create a pair of four-digit numbers that differ by exactly 100.",2,"Any valid pair, e.g. 3,456 and 3,556."]]]]);
 add("term2a-rounding","Maths",math,"Rounding number workshop","Round whole numbers to the nearest 10, 100 and 1,000.",[
 ["Green · Build confidence","Round 347 to the nearest ten: 350, because the ones digit is 7.",[["Round 63 to the nearest 10.",1,"60."],["Round 476 to the nearest 100.",1,"500."],["Round 2,340 to the nearest 1,000.",1,"2,000."]]],
 ["Blue · Apply","Look at the digit immediately to the right of the rounding place.",[["Round 4,685 to the nearest 10.",1,"4,690."],["Round 4,685 to the nearest 100.",1,"4,700."],["Round 4,685 to the nearest 1,000.",1,"5,000."],["Round 9,950 to the nearest 100.",2,"10,000."]]],
 ["Red · Explain","A whole number can round to different values depending on the place.",[["Give the smallest and largest whole numbers that round to 600 to the nearest 100.",3,"550 and 649."],["A pupil rounds 3,249 to 3,300 to the nearest hundred. Explain.",2,"The tens digit is 4, so round down to 3,200."],["Estimate 398 + 612 by rounding each to the nearest 100.",2,"400 + 600 = 1,000."]]]]);
 add("term2a-division","Maths",math,"Division and inverse operations","Use known multiplication facts to divide and interpret remainders.",[
 ["Green · Build confidence","If 7 × 6 = 42, then 42 ÷ 7 = 6 and 42 ÷ 6 = 7.",[["36 ÷ 4",1,"9."],["56 ÷ 7",1,"8."],["72 ÷ 8",1,"9."],["Write the two division facts for 9 × 5 = 45.",2,"45 ÷ 9 = 5; 45 ÷ 5 = 9."]]],
 ["Blue · Apply","Partition a dividend into known multiples where helpful.",[["84 ÷ 4",2,"21."],["96 ÷ 6",2,"16."],["Find the quotient and remainder when 75 is divided by 8.",2,"9 remainder 3."]]],
 ["Red · Explain","Read the context before deciding what a remainder means.",[["There are 53 pupils and each bus has 8 seats. How many buses are needed?",2,"7 buses."],["Divide 95 stickers equally among 6 children. How many each and how many left?",2,"15 each, 5 left."],["Check 87 ÷ 4 using multiplication and addition.",3,"21 remainder 3; 4 × 21 + 3 = 87."]]]]);
 add("term2a-inference","English","Reading & inference","Reading detective · Evidence and inference","Retrieve information, infer feelings and support answers with textual evidence.",[
 ["Green · Retrieve","The classroom was empty when Mina arrived. A wet umbrella stood beside the door. A note on her desk read, 'Meet us in the hall.' Mina tucked the note into her pocket.",[["Where did Mina find the note?",1,"On her desk."],["What was beside the door?",1,"A wet umbrella."],["Where did the note ask her to go?",1,"The hall."]]],
 ["Blue · Infer","Mina paused outside the hall. She heard whispers and a chair scraping. Her hands felt cold. She opened the door slowly and saw her classmates smiling.",[["How might Mina be feeling before she opens the door? Use a clue.",2,"Nervous or unsure; she pauses, her hands feel cold or she opens the door slowly."],["What suggests the classmates are pleased to see her?",1,"They are smiling."],["Why might she open the door slowly?",2,"She is uncertain or nervous about what is inside; accept a plausible inference with a clue."]]],
 ["Red · Explain","Use an answer, a clue and an explanation.",[["Compare Mina’s feelings before and after entering the hall. Support your answer.",3,"Before, she may be nervous (cold hands/slow movement); afterwards she may feel relieved or welcome (classmates smiling). Accept evidence-based alternatives."],["Predict what might happen next and explain using one clue.",3,"Accept a plausible prediction linked to the note, whispers or smiling classmates."]]]]);
 add("term2a-sentence-edit","English","Spelling, punctuation and grammar","Sentence repair workshop","Practise sentence boundaries, capital letters, punctuation and tense.",[
 ["Green · Build confidence","A sentence begins with a capital letter and ends with suitable punctuation.",[["Correct: on monday we visited the library",2,"On Monday we visited the library."],["Correct: where is my pencil",2,"Where is my pencil?"],["Correct: mia has a red bag",2,"Mia has a red bag."]]],
 ["Blue · Apply","Keep the tense consistent. Use commas to separate items in a list.",[["Rewrite in the past tense: I walk to school and carry my bag.",2,"I walked to school and carried my bag."],["Add punctuation: We packed apples bananas and sandwiches.",2,"We packed apples, bananas and sandwiches."],["Join the sentences using because: I wore a coat. It was cold.",2,"I wore a coat because it was cold."]]],
 ["Red · Edit","Reread each sentence aloud and check meaning.",[["Correct: yesterday tom go to the park he played football",4,"Yesterday Tom went to the park. He played football."],["Write two sentences about a school day, using a question and a statement.",3,"Accept a meaningful question and statement with appropriate punctuation."],["Explain why a full stop is needed between two independent ideas in your corrected text.",2,"It marks the end of one complete sentence and makes the next idea clear."]]]]);
 add("term2a-paragraph-writing","English","Reading & writing readiness","From notes to a clear paragraph","Develop a coherent paragraph using precise vocabulary and supporting detail.",[
 ["Green · Plan","Topic: a school garden. Notes: sunny, plants, watering, butterflies.",[["Write a topic sentence introducing the garden.",2,"Example: Our school garden is a colourful place to explore."],["Write two adjectives that could describe the garden.",2,"E.g. sunny, peaceful, colourful."],["Write a sentence explaining how pupils care for the plants.",2,"E.g. Pupils water the plants regularly."]]],
 ["Blue · Develop","Add specific details rather than repeating the same idea.",[["Write four connected sentences about the garden using the notes.",4,"Accept four relevant, connected sentences."],["Underline one descriptive word and one conjunction in your paragraph.",2,"Accept accurate identification."],["Improve one sentence by adding a specific detail.",2,"Accept a meaningful improvement."]]],
 ["Red · Edit and publish","Check clarity, sentence punctuation and spelling.",[["Rewrite your paragraph after checking the order of ideas.",4,"Accept a coherent revised paragraph."],["Explain one change you made and why it improves your writing.",2,"Accept a specific, relevant explanation."],["Add a closing sentence that links to the topic.",2,"Accept a relevant closing sentence."]]]]);
 add("term2a-chemical-reactions","Science","Materials","Chemical changes · Observe and explain","Distinguish changes of state from changes that form new substances.",[
 ["Green · Build confidence","Melting ice does not form a new substance. When iron rusts, a new substance forms.",[["Does melting ice form a new substance?",1,"No."],["Name the change when water becomes ice.",1,"Freezing or solidifying."],["Is rusting an example of a chemical change?",1,"Yes."]]],
 ["Blue · Apply","A colour change or gas may be evidence of a reaction, but a single clue is not proof.",[["Compare melting chocolate and rusting iron. Which forms a new substance?",2,"Rusting iron."],["An adult mixes vinegar and bicarbonate of soda. Bubbles appear. What might the bubbles indicate?",2,"A gas is produced; evidence of a chemical reaction."],["Why are bubbles in boiling water not evidence on their own of a chemical reaction?",2,"Boiling is a change of state: water vapour is still water."]]],
 ["Red · Explain","Use observations and scientific reasoning. Discuss examples with an adult; no practical is required.",[["A pupil says every change of colour is a chemical reaction. Explain why this is not always true.",3,"A colour change can result from mixing or other physical changes; more evidence is needed that a new substance formed."],["Explain one difference between a physical change and a chemical change.",2,"A physical change does not form a new substance; a chemical change does."],["Give a real-life example of each type of change.",2,"Physical: melting ice. Chemical: rusting iron; accept accurate alternatives."]]]]);
 return draft;
}
const UNPUBLISHED_TERM_RESOURCES=publishTerm2A(RESOURCE_CATALOG);
