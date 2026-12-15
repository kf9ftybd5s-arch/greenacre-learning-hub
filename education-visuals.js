"use strict";
// All practice diagrams are derived from the existing question wording/options.
// Existing answer indices, lesson IDs, and stored question counts are unchanged.
const eduInk="#244f40",eduGreen="#9dd4b4",eduGold="#efca79";
const eduEscape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const eduText=(x,y,t,size=15)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="'+eduInk+'">'+eduEscape(t)+'</text>';
const eduLine=(x,y,a,b,color=eduInk,w=2)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const eduRect=(x,y,w,h,color=eduGreen)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'" stroke="'+eduInk+'" stroke-width="0.8"/>';
const eduCircle=(x,y,r,color=eduGreen)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="'+eduInk+'" stroke-width="1"/>';
const eduSvg=(body,label,view="0 0 400 150")=>'<figure class="skillDiagram" style="max-width:640px;margin:12px auto"><svg role="img" aria-label="'+eduEscape(label)+'" viewBox="'+view+'" style="display:block;width:100%;max-height:330px">'+body+'</svg></figure>';
function eduPlaceValue(h,t,o){
 const unit=8,flat=unit*10;let b=eduText(148,22,"Hundreds",18)+eduText(358,22,"Tens",18)+eduText(527,22,"Ones",18);
 for(let i=0;i<h;i++){let x=16+(i%3)*88,y=40+Math.floor(i/3)*88;b+=eduRect(x,y,flat,flat,"#a9d4b7");for(let k=1;k<10;k++)b+=eduLine(x+k*unit,y,x+k*unit,y+flat,"#739d84",0.6)+eduLine(x,y+k*unit,x+flat,y+k*unit,"#739d84",0.6)}
 for(let i=0;i<t;i++){let x=305+(i%3)*26,y=40+Math.floor(i/3)*88;b+=eduRect(x,y,unit,flat,"#b8d9f1");for(let k=1;k<10;k++)b+=eduLine(x,y+k*unit,x+unit,y+k*unit,"#648aa3",0.6)}
 for(let i=0;i<o;i++)b+=eduRect(500+(i%3)*12,40+Math.floor(i/3)*12,unit,unit,"#f0cf86");
 return b+eduText(320,320,100*h+10*t+o,24);
}
function eduAngle(x,y,a,r=49,base=r,show=true){let rad=a*Math.PI/180;return eduLine(x,y,x+base,y)+eduLine(x,y,x+r*Math.cos(rad),y-r*Math.sin(rad))+(a>0&&a<180?'<path d="M'+(x+17)+' '+y+' A17 17 0 0 0 '+(x+17*Math.cos(rad))+' '+(y-17*Math.sin(rad))+'" fill="none" stroke="#ab772e" stroke-width="2"/>':'')+(show?eduText(x,y+25,a+"°",15):'')}
function eduBar(x,y,w,h,n,k){return Array.from({length:n},(_,i)=>eduRect(x+i*w/n,y,w/n,h,i<k?eduGreen:"#fff")).join("")}
function eduPolygon(n,x,y,r){let pts=Array.from({length:n},(_,i)=>[x+r*Math.cos(-Math.PI/2+2*Math.PI*i/n),y+r*Math.sin(-Math.PI/2+2*Math.PI*i/n)].join(",")).join(" ");return '<polygon points="'+pts+'" fill="'+eduGreen+'" stroke="'+eduInk+'" stroke-width="2"/>'}
function eduNumberLine(n,k){let b=eduLine(28,65,372,65);for(let i=0;i<=n;i++)b+=eduLine(28+344*i/n,57,28+344*i/n,73);return b+eduText(28,93,"0")+eduText(372,93,"1")+eduCircle(28+344*k/n,65,5,eduGold)}
function eduProtractor(a){let x=200,y=178,r=144,b='<path d="M56 178 A144 144 0 0 1 344 178 Z" fill="#eaf5ee" stroke="'+eduInk+'"/>';for(let k=0;k<=180;k+=5){let t=k*Math.PI/180,rr=r-(k%10===0?10:5);b+=eduLine(x+r*Math.cos(t),y-r*Math.sin(t),x+rr*Math.cos(t),y-rr*Math.sin(t),eduInk,0.8);if(k===a||(k%20===0&&Math.abs(k-a)>=15)){b+=eduText(x+117*Math.cos(t),y-117*Math.sin(t)+3,k,11)+eduText(x+95*Math.cos(t),y-95*Math.sin(t)+3,180-k,10)}}return b+eduLine(x,y,365,y,"#3c79a5",3)+eduLine(x,y,x+157*Math.cos(a*Math.PI/180),y-157*Math.sin(a*Math.PI/180),"#287b50",3)+eduCircle(x,y,3,eduInk)+eduText(200,210,"Read from the zero aligned with the blue ray.",13)}
function eduParticlePanel(state,x,y){let b=eduRect(x,y,108,100,"#eef5f0");for(let i=0;i<12;i++){let col=i%4,row=Math.floor(i/4),xx,yy;if(state==="solid"){xx=x+28+col*17;yy=y+45+row*17}else if(state==="liquid"){xx=x+22+col*18+(row%2)*5;yy=y+44+row*19+(col%2)*3}else{xx=x+13+col*27+(row%2)*3;yy=y+13+row*35+(col%2)*3}b+=eduCircle(xx,yy,7)}return b}
function eduQuestionSpec(q){
 let s=String(q.q||""),opts=q.a||[],m;
 if((m=s.match(/^(?:How many vertices does a |How many vertices has a )(pentagon|hexagon|octagon|nonagon)\b/i))){let n={pentagon:5,hexagon:6,octagon:8,nonagon:9}[m[1].toLowerCase()];return {body:eduPolygon(n,200,70,54),label:n+"-sided closed polygon, with all corners visible.",answer:String(n)}}
 if((m=s.match(/^(\d+) of (\d+) equal parts shaded/i))){let k=+m[1],n=+m[2];if(n>0&&k>=0&&k<=n)return {body:eduBar(30,42,340,48,n,k),label:k+" of "+n+" equal sections shaded.",answer:k+"/"+n}}
 if((m=s.match(/^Five of nine equal parts are shaded/i)))return {body:eduBar(30,42,340,48,9,5),label:"Five of nine equal sections shaded.",answer:"5/9"};
 if((m=s.match(/^Split 0 to 1 into (\d+) equal spaces\. What is the second mark after zero/i))){let n=+m[1];return {body:eduNumberLine(n,2),label:"Number line from 0 to 1 with "+n+" equal intervals; second tick after zero highlighted.",answer:"2/"+n}}
 if(/^Which fraction lies at the halfway point between 0 and 1/i.test(s))return {body:eduNumberLine(2,1),label:"Number line from zero to one, midpoint highlighted.",answer:"1/2"};
 if(/^Which (?:is|angle is) (?:acute|obtuse|an acute angle|an obtuse angle|closest to a right angle|smallest opening|smallest)\??$/i.test(s)&&opts.length===3&&opts.every(a=>/^\d+(?:\.\d+)?°$/.test(a))){let values=opts.map(parseFloat),kind=/acute/i.test(s)?"acute":/obtuse/i.test(s)?"obtuse":/closest/i.test(s)?"closest":"smallest";let matches=values.filter(a=>kind==="acute"?a>0&&a<90:kind==="obtuse"?a>90&&a<180:kind==="closest"?Math.abs(a-90)===Math.min(...values.map(v=>Math.abs(v-90))):a===Math.min(...values));if(matches.length===1)return {body:values.map((a,i)=>eduAngle(67+i*133,90,a,45,45)).join(""),label:"Three angles in answer-choice order: "+opts.join(", "),answer:matches[0]+"°"}}
 if((m=s.match(/^An (acute|obtuse) (?:angle|opening) (?:reaches|meets) (\d+)° and (\d+)° marks/i))){let nums=[+m[2],+m[3]],a=m[1]==="acute"?Math.min(...nums):Math.max(...nums);if(nums[0]+nums[1]===180&&a!==90)return {body:eduProtractor(a),label:"Two-scale protractor showing a "+m[1]+" opening at the paired "+nums.join(" and ")+" degree marks; blue starting ray points right.",view:"0 0 400 222",answer:a+"°"}}
 if(/^Which particle model best represents a solid/i.test(s)||/^Which represents a liquid\?/i.test(s)||/^(Solid|Liquid) particle model\?/i.test(s)){return {body:["solid","liquid","gas"].map((state,i)=>eduParticlePanel(state,12+i*134,12)+eduText(66+i*134,132,["Ordered","Close, irregular","Spread out"][i],11)).join(""),label:"Three simplified particle arrangements: close and ordered; close and irregular; spread apart."}}
 if(/^Which is (greater|smaller)\??$/i.test(s)&&opts.filter(a=>/^\d+\/\d+$/.test(a)).length===2){let f=opts.filter(a=>/^\d+\/\d+$/.test(a)).map(a=>{let [k,n]=a.split("/").map(Number);return {k,n,a}});if(f.every(x=>x.n>0&&x.k<=x.n)){let [a,b]=f,cmp=a.k*b.n-b.k*a.n;if(cmp===0)return null;let greater=/greater/i.test(s),expected=(greater?cmp>0:cmp<0)?a:b;return {body:f.map((x,i)=>eduText(25,36+i*58,x.a,12)+eduBar(48,15+i*58,325,38,x.n,x.k)).join(""),label:"Equal-sized fraction bars showing "+f.map(x=>x.a).join(" and ")+".",answer:expected.a}}}
 return null;
}
function eduQuestionVisual(q){let spec=eduQuestionSpec(q);if(!spec)return "";if(spec.answer!==undefined&&q.a[q.correct]!==spec.answer)return "";return eduSvg(spec.body,spec.label,spec.view)}
function eduWorkedVisual(u){let b="",label="";
 switch(u.id){
 case "m61":{let r=37,cx=200,cy=84;for(let i=0;i<3;i++){let t=i*2*Math.PI/3-Math.PI/2,x=cx+r*Math.cos(t),y=cy+r*Math.sin(t);let pts=Array.from({length:6},(_,j)=>{let a=t+Math.PI+j*Math.PI/3;return (x+r*Math.cos(a))+","+(y+r*Math.sin(a))}).join(" ");b+='<polygon points="'+pts+'" fill="'+[eduGreen,eduGold,"#c2ddeb"][i]+'" stroke="'+eduInk+'" stroke-width="1.5"/>'}b+=eduCircle(cx,cy,3,eduInk)+eduText(200,164,"3 × 120° = 360°");return eduSvg(b,"Three regular hexagons meeting at a common vertex.","0 0 400 180")}
 case "m62": b=eduRect(45,25,90,90,eduGreen)+eduRect(238,40,120,60,eduGold);for(let [x,y,a,z] of [[90,25,90,115],[45,70,135,70],[45,25,135,115],[135,25,45,115],[298,40,298,100],[238,70,358,70]])b+=eduLine(x,y,a,z,"#92552b",1.8);b+=eduText(90,140,"4 lines")+eduText(298,140,"2 lines");label="Square with four symmetry lines and non-square rectangle with two.";break;
 case "m71": for(let i=0;i<3;i++){let x=80+i*120,y=65;b+=eduCircle(x,y,43,eduGold)+eduLine(x-43,y,x+43,y)+eduLine(x,y-43,x,y+43);b+='<path d="M'+x+' '+y+' L'+x+' '+(y-43)+' A43 43 0 0 1 '+(x+43)+' '+y+' Z" fill="'+eduGreen+'" stroke="'+eduInk+'"/>'}b+=eduText(200,135,"One quarter from each pizza = 3/4");label="Three identical pizzas each divided into four equal quarters, one quarter highlighted on each.";break;
 case "m72": for(let i=0;i<5;i++){let x=15+i*76;b+=eduRect(x,20,64,89,i===0?"#d8f1df":"#fff");for(let j=0;j<7;j++)b+=eduCircle(x+12+j%3*19,39+Math.floor(j/3)*23,7,i===0?eduGreen:eduGold)}b+=eduText(200,138,"35 ÷ 5 = 7");label="35 counters arranged in five groups of seven; first group highlighted.";break;
 case "m81":b=eduAngle(65,110,40,95,100)+eduAngle(300,110,100,55,55);label="40 degree angle with longer rays compared with 100 degree angle with shorter rays.";break;
 case "m82":b=[40,90,130].map((a,i)=>eduAngle(65+i*135,100,a,48,48)).join("");label="40 degrees acute, 90 degrees right, 130 degrees obtuse.";break;
 case "m83":b=[90,135,180].map((a,i)=>eduAngle(65+i*135,100,a,48,48)).join("");label="135 degrees is halfway between 90 degrees and 180 degrees.";break;
 default:return "";
 }return eduSvg(b,label);
}
