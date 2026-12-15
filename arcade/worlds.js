"use strict";
// Distinct, lightweight game worlds. All progress comes from the existing learning engine.
const ARC_WORLDS=[
 ["Raceway","Drive to the finish","Race checkpoint","Use groups, facts and inverse calculations to move along the track.","🏁","#64dbed"],
 ["Number Kingdom","Build a castle","Castle section","Use place value, ordering and patterns to build your kingdom.","🏰","#f3cb76"],
 ["Calculation Quest","Follow the treasure trail","Treasure waypoint","Calculate carefully to reach the hidden treasure.","🧭","#f5b27c"],
 ["Factor Factory","Assemble a robot crew","Robot part","Use factors, multiples and number properties to assemble robots.","⚙️","#88dfbd"],
 ["Fraction Chef","Fill the order counter","Order completed","Use equal parts and equivalent fractions to prepare orders.","🍕","#ffa995"],
 ["Geometry Architect","Construct a skyline","Building section","Use shape facts, measurements and transformations to build a city.","🏗️","#8abdf9"],
 ["Time Traveller","Complete the railway journey","Station reached","Read clocks, maps and timetables to guide your train.","🚂","#bfa9ff"],
 ["Probability Park","Open the funfair","Attraction opened","Investigate chance, fairness and data to open attractions.","🎡","#f4aadf"],
 ["Spelling Survivor","Cross the jungle bridge","Bridge plank","Build words and choose spellings to cross the river.","🌿","#a8e7a9"],
 ["Grammar Galaxy","Power the spacecraft","Power cell","Choose and arrange language to power the rocket.","🚀","#a9baff"],
 ["Punctuation Police","Unlock the evidence board","Case clue","Repair punctuation to collect evidence for the case.","🔑","#a4d7f5"],
 ["Reading Detective","Solve the library mystery","Evidence file","Read the passage and use its evidence to solve each clue.","🔎","#f5cd84"],
 ["Vocabulary Volcano","Reach the summit","Trail marker","Explore meanings, word order and expressive vocabulary.","💎","#ffbd95"],
 ["Sentence Builder","Build the word tower","Construction block","Arrange words and sentences to build a strong structure.","🧱","#b9dbe9"],
 ["Writing Wizard","Complete the spellbook","Spellbook page","Plan, write and compare your own responses with models.","✨","#d9b5ff"]
];
function arcWorld(id,completed,total,correct,theme="classic"){
 id=arcInt(id,0,14)?id:0;const w=ARC_WORLDS[id],p=Math.max(0,Math.min(1,completed/Math.max(1,total))),n=Math.min(10,Math.max(0,Math.floor(p*10))),c=w[5];
 const line=(x1,y1,x2,y2,stroke="#a6c9db",sw=2)=>'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linecap="round"/>';
 const rect=(x,y,width,height,fill,rx=5)=>'<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" rx="'+rx+'" fill="'+fill+'"/>';
 const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
 const poly=(pts,fill)=>'<polygon points="'+pts+'" fill="'+fill+'"/>';
 const label=(x,y,t,size=12,fill="#e9f4ff")=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" text-anchor="middle">'+t+'</text>';
 const worldObjects={"🏎":["arcade","art-racing-car"],"🏁":["arcade","art-chequered-flag"],"🚩":["arcade","art-triangular-flag"],"🧭":["arcade","art-compass"],"🎁":["arcade","art-wrapped-gift"],"🏗":["hub","geometry"],"🚂":["arcade","art-locomotive"],"🕰":["arcade","art-mantelpiece-clock"],"🦊":["arcade","pet-fox"],"🔥":["arcade","art-fire"],"✦":["arcade","star-gold"],"🔎":["hub","search"],"💎":["arcade","art-gem-stone"],"🔨":["arcade","art-hammer"],"✨":["arcade","art-sparkles"]};
 const emoji=(x,y,t,size=28)=>{
  const key=String(t).replace(/[\uFE0E\uFE0F]/g,""),d=worldObjects[key];
  if(!d)return label(x,y,t,size);
  const href=(d[0]==="hub"?"../ui-icons.svg?v=1#":"artwork.svg?v=1#")+d[1];
  return '<use href="'+href+'" x="'+(x-size/2)+'" y="'+(y-size*.85)+'" width="'+size+'" height="'+size+'" pointer-events="none"/>';
 };
 const tiles=(f)=>Array.from({length:10},(_,i)=>f(i,i<n)).join("");
 let art="";
 if(id===0){art=rect(16,68,288,47,"#36445b",16)+line(23,91,299,91,"#f5e7aa",2)+tiles((i,on)=>rect(25+i*27,107,22,5,on?c:"#52637c",2))+emoji(27+258*p,90,"🏎️",30)+emoji(292,57,"🏁",24)}
 if(id===1){art=rect(22,119,276,19,"#315944")+tiles((i,on)=>rect(38+(i%5)*49,84-Math.floor(i/5)*35,44,36,on?c:"#374663",2))+poly("33,84 60,53 87,84","#b47267")+poly("229,84 256,53 283,84","#b47267")+rect(145,105,30,32,"#25364c",12)+emoji(160,45,"🚩",24)}
 if(id===2){art=poly("0,137 0,85 40,40 90,68 145,28 212,67 275,24 320,54 320,137","#28584e")+tiles((i,on)=>circle(24+i*30,105-30*Math.sin(i*.8),9,on?c:"#455b69"))+emoji(24+270*p,73-30*Math.sin(9*p*.8),"🧭",26)+emoji(294,49,"🎁",28)}
 if(id===3){art=rect(26,23,268,105,"#253b56",12)+tiles((i,on)=>{let x=42+(i%5)*49,y=34+Math.floor(i/5)*49;return rect(x,y,39,39,on?c:"#354b65",6)+circle(x+12,y+14,3,"#17283f")+circle(x+27,y+14,3,"#17283f")+line(x+12,y+26,x+27,y+26,"#17283f")})}
 if(id===4){art=rect(15,30,290,105,"#69483d",10)+tiles((i,on)=>{let x=46+(i%5)*57,y=54+Math.floor(i/5)*52;return circle(x,y,22,on?"#e9b66b":"#3d4356")+(on?circle(x,y,17,"#f7d795")+circle(x-7,y-4,4,"#b75953")+circle(x+8,y+5,4,"#b75953")+circle(x-3,y+10,3,"#6e9f5a"):"")})}
 if(id===5){art=rect(0,122,320,20,"#35546a")+tiles((i,on)=>{let h=28+(i%4)*20,x=11+i*30;return rect(x,122-h,26,h,on?c:"#344860",2)+(on?rect(x+7,110-h,12,9,"#f8e8a0",1):"")})+emoji(270,34,"🏗️",30)}
 if(id===6){art=line(15,109,305,109,"#92a9c4",5)+tiles((i,on)=>rect(16+i*30,92,5,34,on?c:"#46556a",1))+emoji(30+254*p,99,"🚂",34)+emoji(290,56,"🕰️",24)+label(160,24,"RAILWAY JOURNEY",11)}
 if(id===7){art=poly("22,133 160,32 298,133","#334f69")+circle(160,67,49,"#253952")+tiles((i,on)=>{let angle=i*Math.PI/5;return line(160,67,160+49*Math.cos(angle),67+49*Math.sin(angle),"#9fb7cd",1)+circle(160+49*Math.cos(angle),67+49*Math.sin(angle),9,on?c:"#4b5874")})+circle(160,67,8,"#f7d78d")}
 if(id===8){art=rect(0,48,320,90,"#234e50")+poly("0,0 92,0 73,138 0,138","#3b6850")+poly("232,0 320,0 320,138 253,138","#3b6850")+line(68,76,253,76,"#b98a58",4)+tiles((i,on)=>rect(76+i*17,59,15,34,on?"#d5ac75":"#52695e",2))+emoji(72+180*p,58,"🦊",25)}
 if(id===9){art=tiles((i,on)=>rect(24+i*27,111,22,12,on?c:"#3e4a67",3))+poly("146,82 174,82 180,108 140,108","#996fba")+rect(146,35,28,62,"#e4edf8",14)+poly("146,47 160,16 174,47","#ef947e")+circle(160,59,7,"#598bd0")+(n?poly("152,99 168,99 160,116","#ffc56d"):"")+emoji(160,105,n?"🔥":"✦",25)}
 if(id===10){art=rect(35,16,250,119,"#735944",10)+tiles((i,on)=>{let x=48+i%5*47,y=28+Math.floor(i/5)*48;return rect(x,y,39,38,on?"#f6dfb2":"#4b5365",2)+ (on?label(x+19,y+24,"✓",18,"#234752"):"")})}
 if(id===11){art=rect(15,17,290,118,"#554b52",8)+tiles((i,on)=>{let x=28+i*27;return rect(x,38+(i%3)*10,22,76-(i%3)*10,on?c:"#39445f",2)+line(x+4,49+(i%3)*10,x+18,49+(i%3)*10,"#dde7e9",1)})+emoji(160,34,"🔎",22)}
 if(id===12){art=poly("12,135 108,56 142,25 178,25 216,63 308,135","#6d4c58")+poly("142,25 178,25 168,49 155,54","#e99475")+tiles((i,on)=>{let x=34+i*26,y=123-i*8;return poly((x-8)+","+y+" "+x+","+(y-9)+" "+(x+8)+","+y+" "+x+","+(y+9),on?c:"#7c6577")})+emoji(160,20,"💎",19)}
 if(id===13){art=rect(22,122,276,15,"#46566b")+tiles((i,on)=>{let row=Math.floor(i/4),x=56+(i%4)*54+row*8,y=101-row*30;return rect(x,y,49,25,on?c:"#3c4b63",3)+ (on?label(x+24,y+17,"✓",12,"#203951"):"")})+emoji(278,34,"🔨",24)}
 if(id===14){art=poly("20,36 154,25 160,48 166,25 300,36 300,123 166,114 160,132 154,114 20,123","#8e6b9d")+rect(28,40,125,78,"#e9ddf3",3)+rect(167,40,125,78,"#e9ddf3",3)+tiles((i,on)=>line(39+(i>=5?139:0),53+(i%5)*12,140+(i>=5?139:0),53+(i%5)*12,on?"#72529d":"#c7b9d5",3))+emoji(160,27,"✨",22)}
 const sky=theme==="forest"?["#547f69","#192f2b"]:theme==="sunset"?["#88658b","#352945"]:theme==="aurora"?["#526d9d","#182744"]:["#3b557e","#17263f"];
 const bgid="arcSceneBg"+id;
 const backdrop='<defs><linearGradient id="'+bgid+'" x1="0" y1="0" x2=".75" y2="1"><stop stop-color="'+sky[0]+'"/><stop offset="1" stop-color="'+sky[1]+'"/></linearGradient></defs><rect width="320" height="144" rx="13" fill="url(#'+bgid+')"/><circle cx="273" cy="24" r="37" fill="'+c+'" opacity=".08"/><circle cx="37" cy="23" r="25" fill="'+c+'" opacity=".06"/><path d="M0 125Q57 100 115 123T230 121T320 115V144H0Z" fill="#101c31" opacity=".26"/><rect x="1" y="1" width="318" height="142" rx="12" fill="none" stroke="'+c+'" stroke-opacity=".28"/>';
 return '<svg class="arcWorldArt" viewBox="0 0 320 144" width="320" role="img" aria-label="'+w[1]+': '+completed+' of '+total+' challenges completed">'+backdrop+art+'</svg>';
}
function arcWorldName(id){return ARC_WORLDS[id]||ARC_WORLDS[0]}
function arcTimeText(ms){let s=Math.floor(Math.max(0,ms)/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function arcRoundKind(s){return ["boss","timed","adaptive"].includes(s?.kind)?s.kind:"normal"}
function arcBestKey(id,level,kind){return id+"|"+level+"|"+kind}
function arcBestUpdate(records,s,ms){
 if(!s||s.id<0||!["boss","timed"].includes(arcRoundKind(s)))return;
 const kind=arcRoundKind(s),k=arcBestKey(s.id,s.level,kind),old=records[k];
 if(kind==="boss"){if(!s.items.some(q=>q.mode==="open"))records[k]={score:Math.max(old?.score||0,s.correct),total:5};return}
 if(s.correct===s.items.length&&s.open===0&&Number.isFinite(ms)&&ms>0){let duration=Math.min(86400000,Math.max(1,Math.round(ms)));records[k]={score:s.correct,total:5,ms:Math.min(old?.ms||Infinity,duration)}}
}
// Optional manipulatives supplement the answer entry; they never mark a question.
function arcWorkbench(q){
 const v=q.visual||[],t=v[0];let body="";
 if(t==="groups"){body='<p>Tap each group to keep track as you count.</p><div class="arcModelGrid">'+Array.from({length:v[1]},(_,i)=>'<button type="button" class="arcModelTile" aria-pressed="false" onclick="arcMarkTile(this)" aria-label="Group '+(i+1)+', '+v[2]+' counters">'+Array.from({length:v[2]},()=>'<span class="arcCounter"></span>').join("")+'</button>').join("")+'</div>'}
 else if(t==="rect"){body='<p>Trace the four sides for perimeter, or mark squares for area. Use the dimensions in the diagram.</p><div class="arcModelRect" style="--cols:'+v[1]+'">'+Array.from({length:v[1]*v[2]},(_,i)=>'<button type="button" aria-pressed="false" aria-label="Square '+(i+1)+'" onclick="arcMarkTile(this)"></button>').join("")+'</div><div class="actions">'+["Top","Right","Bottom","Left"].map(x=>'<button type="button" aria-pressed="false" onclick="arcMarkTile(this)">'+x+' side</button>').join("")+'</div>'}
 else if(t==="bars"){body='<p>Compare the two fraction bars. Tap pieces to mark what you have counted.</p>'+[v[1],v[2]].map((n,j)=>'<p>Bar '+(j+1)+'</p><div class="arcFractionStrip">'+Array.from({length:v[3]},(_,i)=>'<button type="button" class="'+(i<n?"shaded":"")+'" aria-pressed="false" aria-label="Bar '+(j+1)+', part '+(i+1)+(i<n?", shaded":", unshaded")+'" onclick="arcMarkTile(this)"></button>').join("")+'</div>').join("")}
 else if(t==="place"){body='<p>Tap a digit to highlight its position. The labels show place names, not the answer.</p><div class="actions">'+String(v[1]).split("").map((x,i)=>'<button type="button" aria-pressed="false" onclick="arcMarkTile(this)">'+x+' <span class="small">'+(["ones","tens","hundreds","thousands","ten thousands","hundred thousands","millions"][String(v[1]).length-i-1]||"")+'</span></button>').join("")+'</div>'}
 else if(t==="bag"||t==="spinner"){body='<p>Run a virtual trial, then compare the outcomes with the question. A short experiment does not prove the chances are equal.</p><div class="actions"><button type="button" onclick="arcTrial('+v[1]+','+v[2]+',1)">One trial</button><button type="button" onclick="arcTrial('+v[1]+','+v[2]+',20)">20 trials</button></div><p id="arcTrialOutput" aria-live="polite">No trials yet.</p>'}
 else if(q.gid===2&&/^\d+ [+\-−] \d+ = \?$/.test(q.prompt)){body='<p>Use a scratch space to partition numbers and show your working.</p><textarea aria-label="Calculation working space" rows="3" placeholder="My working…"></textarea>'}
 if(!body)return "";
 return '<details class="arcWorkbench"><summary>Open interactive working tool</summary>'+body+'<p class="small">Use the tool, then enter your own answer below. Working-tool marks reset when you move on.</p></details>'
}
function arcMarkTile(b){if(!b)return;let on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));b.classList.toggle("marked",on)}
function arcTrial(red,blue,n){if(!arcInt(red,0,30)||!arcInt(blue,0,30)||!red&&!blue||![1,20].includes(n))return;let r=0;for(let i=0;i<n;i++)if(Math.random()*(red+blue)<red)r++;let out=document.getElementById("arcTrialOutput");if(out)out.textContent="Red: "+r+" · Blue: "+(n-r)+" · "+n+" trials"}
