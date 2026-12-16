"use strict";
// Original, monochrome teaching diagrams for A4 resource PDFs.
function resourceDrawModel(ctx,key,x,y,w){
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
 ctx.restore();return h;
}
function resourceDrawAnswerArea(ctx,format,x,y,w,h){
 ctx.save();ctx.translate(x,y);ctx.strokeStyle="#aaa";ctx.fillStyle="#222";ctx.lineWidth=.75;
 const L=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()};
 const T=(s,x,y)=>{ctx.font="11px Arial, sans-serif";ctx.textAlign="center";ctx.fillText(s,x,y)};
 if(format==="grid"){const size=20,cols=Math.min(12,Math.floor(w/size)),ww=cols*size;ctx.strokeRect(0,0,ww,h);for(let i=1;i<cols;i++)L(i*size,0,i*size,h);for(let yy=size;yy<h;yy+=size)L(0,yy,ww,yy)}
 else if(format==="investigation"){const cols=4,rows=4;ctx.strokeRect(0,0,w,h);for(let i=1;i<cols;i++)L(i*w/cols,0,i*w/cols,h);for(let i=1;i<rows;i++)L(0,i*h/rows,w,i*h/rows);["Height (cm)","Trial 1 (cm)","Trial 2 (cm)","Trial 3 (cm)"].forEach((s,i)=>T(s,(i+.5)*w/4,16))}
 else if(format==="carroll"){const cw=w/3,rh=h/3;ctx.strokeRect(0,0,w,h);for(let i=1;i<3;i++){L(i*cw,0,i*cw,h);L(0,i*rh,w,i*rh)}T("Multiple of 3",cw*1.5,rh*.6);T("Not a multiple of 3",cw*2.5,rh*.6);T("Even",cw*.5,rh*1.6);T("Not even",cw*.5,rh*2.6)}
 else if(format==="venn"){ctx.strokeRect(0,0,w,h);let r=Math.min(h*.36,w*.18),cy=h*.55,cx=w/2;for(const c of [cx-r*.65,cx+r*.65]){ctx.beginPath();ctx.arc(c,cy,r,0,2*Math.PI);ctx.stroke()}T("Even",cx-r,13);T("Multiple of 3",cx+r,13);T("Outside both",w-53,h-8)}
 else ctx.strokeRect(0,0,w,h);
 ctx.restore();
}
