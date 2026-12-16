"use strict";
function englishDeck(d){return ENGLISH_WRITING_DECKS.find(e=>e.id===d.id)}
function englishSlides(d,e){
 const w=e.tasks,write=(t,tag)=>({type:"engWrite",tag,title:t.title,task:t,extra:e});
 return [
 {type:"intro",tag:"Welcome",title:d.title,extra:e},
 {type:"quiz",tag:"Retrieval starter",title:"Let's remember",q:d.recall},
 {type:"engVocab",tag:"Vocabulary",title:"Words to explore",extra:e},
 write(w[0],"Vocabulary · Your turn"),
 {type:"engRule",tag:"Grammar and language",title:"Your writer's toolkit",extra:e},
 write(w[1],"Grammar · Your turn"),
 {type:"concept",tag:"Learn",title:"The key idea"},
 ...d.steps.map((_,i)=>({type:"worked",tag:"I do · Modelled writing",title:"Step "+(i+1)+" of 3",step:i})),
 write(w[2],"We do · Guided writing"),
 write(w[3],"We do · Guided writing"),
 {type:"engRead",tag:"Reading",title:e.title,extra:e},
 write(e.retrieval,"Reading · Retrieval"),
 write(e.inference,"Reading · Inference"),
 {type:"engSentence",tag:"Sentence building",title:"Make the writing stronger",extra:e},
 write(w[4],"You do · Improve"),
 {type:"quiz",tag:"Check understanding",title:"Your turn",q:d.guided},
 write(w[5],"You do · Plan"),
 write(w[6],"You do · Extended writing"),
 write(w[7],"You do · Develop"),
 {type:"mistake",tag:"Think carefully",title:"Watch out for this!"},
 {type:"engCompare",tag:"WAGOLL · Compare",title:"Read like a writer",extra:e,task:w[6]},
 {type:"engEdit",tag:"Edit and improve",title:"Polish your draft",extra:e,task:w[6]},
 {type:"finish",tag:"Ready",title:"Now practise independently"}
 ];
}
function englishScene(e){
 const ink="#25483b",sky="#d9eff7",grass="#b8dfc2",gold="#edc66f",brick="#dca283",blue="#87b8dd";
 const rect=(x,y,w,h,c,r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="1.4"/>';
 const circ=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="1.4"/>';
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'" stroke="'+ink+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
 const person=(x,y,c)=>circ(x,y-26,9,"#f1cba5")+path("M"+x+" "+(y-16)+" l-12 27 h24 Z",c)+path("M"+(x-5)+" "+(y+11)+" v15 M"+(x+5)+" "+(y+11)+" v15","none");
 const tree=(x,y)=>rect(x-4,y,8,30,"#9c7353")+circ(x,y-5,20,grass);
 let art=rect(2,2,316,148,sky,14),label="";
 switch(e.scene){
 case "library":
 art+=rect(12,18,180,119,"#f4e6cf");for(let row=0;row<3;row++){for(let i=0;i<8;i++)art+=rect(22+i*20,25+row*35,12,25,[brick,blue,gold,grass][i%4],1);art+=rect(15,51+row*35,175,4,"#ac8056",0)}art+=person(250,94,blue)+rect(211,120,84,14,"#ac8056");label="A library full of books";break;
 case "hero":
 art+=rect(2,104,316,46,grass,0)+path("M160 14 L208 32 V76 Q206 110 160 135 Q114 110 112 76 V32 Z",blue)+path("M160 34 L169 57 L194 57 L175 72 L182 96 L160 82 L138 96 L145 72 L126 57 L151 57 Z",gold);label="A superhero's star badge";break;
 case "trail":
 art+=rect(2,98,316,52,grass,0)+tree(42,74)+tree(277,79)+path("M135 150 Q184 107 148 72 L188 72 Q226 111 208 150 Z","#efd9b7")+person(107,103,blue)+path("M212 56 l35 -9 9 40 -35 9 Z","#fff3d9")+path("M224 65 l20 12 M244 65 l-20 12","none");label="A path and a folded map";break;
 case "bridge":
 art+=rect(2,83,316,67,"#83c6df",0)+path("M2 84 L55 64 L87 84 V150 H2 Z",grass)+path("M318 84 L265 64 L233 84 V150 H318 Z",grass)+path("M57 65 Q160 99 263 65 M57 49 Q160 80 263 49","none");for(let i=0;i<8;i++)art+=path("M"+(64+i*27)+" "+(52+Math.sin(i/7*Math.PI)*22)+" v17","none");art+=person(100,61,brick);label="A rope bridge across a river";break;
 case "comic":
 art=rect(2,2,316,148,"#fff6df",14);for(let i=0;i<4;i++){let x=12+(i%2)*154,y=12+Math.floor(i/2)*67;art+=rect(x,y,142,59,i%2?sky:grass,4);art+=person(x+35,y+28,blue);art+=rect(x+58,y+6,73,22,"#fff",8);art+='<text x="'+(x+94)+'" y="'+(y+21)+'" font-size="11" text-anchor="middle" fill="'+ink+'">'+["Missing!","Search","Found it!","Thanks!"][i]+'</text>'}label="Four comic panels with speech bubbles";break;
 case "transport":
 art+=rect(2,112,316,38,"#9caca5",0)+rect(127,50,167,71,gold,8)+rect(143,62,43,29,sky)+rect(194,62,43,29,sky)+rect(245,62,38,29,sky)+circ(160,123,12,ink)+circ(265,123,12,ink)+person(68,101,blue);label="A pedestrian and a bus";break;
 case "road":
 art+=rect(2,90,316,60,"#788b87",0);for(let i=0;i<5;i++)art+=rect(124+i*13,92,8,55,"#fff",0);art+=rect(62,18,8,83,ink)+rect(46,10,40,70,"#42534c",7)+circ(66,24,9,"#e88e80")+circ(66,44,9,gold)+circ(66,64,9,grass)+person(230,69,blue);label="A crossing and traffic lights";break;
 case "map":
 if(e.id==="e66"){art=rect(2,2,316,148,"#eaf4e6",14)+rect(94,94,83,40,blue)+rect(94,15,83,40,grass)+rect(225,15,83,40,gold)+path("M135 94 V55 M177 35 H225","none");for(let [x,y,t] of [[135,118,"Library · 9:00"],[135,39,"Garden · 10:00"],[266,39,"Café · 11:00"]])art+='<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="10" fill="'+ink+'">'+t+'</text>';art+=path("M30 56 V17 L25 25 M30 17 L35 25","none")+'<text x="30" y="13" text-anchor="middle" font-size="11">N</text>';label="Fictional itinerary: library, garden to the north, café to the east";break;}
 art=rect(2,2,316,148,"#eaf4e6",14)+rect(127,55,66,42,grass)+rect(127,10,66,29,blue)+rect(237,55,68,42,gold)+rect(127,113,66,26,brick)+path("M160 39 V55 M193 76 H237 M160 97 V113","none");for(let [x,y,t] of [[160,28,"Library"],[160,80,"Park"],[271,80,"Café"],[160,130,"School"]])art+='<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="11" fill="'+ink+'">'+t+'</text>';art+=path("M30 56 V17 L25 25 M30 17 L35 25","none")+'<text x="30" y="13" text-anchor="middle" font-size="11">N</text>';label="An illustrated fictional town map";break;
 case "boat":
 art+=rect(2,77,316,73,"#7bbbd9",0)+path("M50 94 H215 L188 122 H81 Z",brick)+path("M135 24 V94 M135 25 L190 80 H135 Z","#fff8df")+path("M135 35 L91 83 H135 Z",gold);for(let i=0;i<5;i++)art+=path("M"+(12+i*62)+" 137 q12 -7 24 0","none");label="A sailing boat on blue water";break;
 case "desert":
 art=rect(2,2,316,148,"#f5dba4",14)+circ(261,30,19,gold)+path("M2 102 Q79 37 159 97 Q249 51 318 92 V150 H2 Z","#e6bb80")+path("M195 105 L245 61 L295 105 Z","#c39367")+rect(218,105,54,39,"#efd6af")+person(80,114,blue)+person(125,114,brick);label="A desert trail and shelter";break;
 default: art+=rect(40,40,240,80,grass);label=e.title;
 }
 return '<svg class="engScene" viewBox="0 0 320 152" role="img" aria-label="'+esc(label)+'"><g class="engSceneIn">'+art+'</g></svg>';
}
function englishHint(t,e){
 if(t.id==="read1")return "Reread the passage. Find the exact detail that answers the question.";
 if(t.id==="read2")return "Start with: I think… because the text says… This suggests…";
 const hints={w1:"Say the new word aloud. Write a complete sentence that shows its meaning.",w2:"Check the capital letter, verb forms and end punctuation.",w3:"Read the writer's toolkit again. Start with a short, clear sentence.",w4:"Use the lesson's language focus. Reread your sentence aloud.",w5:"Keep the original meaning. Replace vague words or add a precise detail.",w6:"Jot down short ideas in the order you will use them.",w7:"Look back at your plan. Write one idea at a time and follow the instructions.",w8:"Build on your earlier writing and check that your new sentence fits."};
 return hints[t.id]||e.tip;
}
function englishWritingField(d,t,e,edit=false){
 let r=readEnglishWriting(d.id,t.id),long=["w6","w7","w8","read2"].includes(t.id);
 return '<div class="engWriteBox" data-eng-task="'+esc(t.id)+'"><label for="engResponse"><strong>'+ (edit?"Your earlier draft · improve it here":"Your written answer")+'</strong></label><textarea id="engResponse" maxlength="6000" rows="'+(long?7:4)+'" placeholder="'+esc(englishHint(t,e))+'">'+esc(r.text)+'</textarea><div class="engWriteTools"><span id="engWordCount" class="engCount"></span><button id="engSave" class="secondary" type="button">Save answer</button><button id="engModel" class="primary" type="button" '+(r.text.trim()?"":"disabled")+'>Compare with WAGOLL</button></div><p id="engSaveStatus" class="help" role="status" aria-live="polite">'+(r.text.trim()?"Saved response restored from this browser.":"Type your answer. It saves on this browser as you write, when storage is available.")+'</p><details class="engHint"><summary>Need a hint?</summary><p>'+esc(englishHint(t,e))+'</p></details><div id="engModelAnswer" class="selfAnswer" hidden><strong>'+(d.early?'Model answer or writing guidance':'WAGOLL · What a good one looks like')+'</strong><p class="engPreserve">'+esc(t.model)+'</p><p>There can be other correct answers. Compare your meaning, vocabulary, grammar and punctuation. Make improvements to your own writing.</p></div></div>';
}
const ENGLISH_EVIDENCE={"e51":"A floorboard creaked behind her","e52":"Asha stopped to help collect the pencils","e53":"they returned the map to a younger pupil","e54":"checked the bench and asked a friend for help","e55":"She gripped the rope and paused","e56":"A friend spotted a blue scarf beside the classroom door","e61":"Leo likes the bus because he can sit down","e62":"follow local road rules","e63":"Nia starts at the park facing north","e64":"Warm wind brushed Imani's cheeks","e65":"When visibility improved, the guide checked the route","e66":"At 10:00, visit the garden north of the library"};
function englishEvidence(e){const cue=ENGLISH_EVIDENCE[e.id],i=e.passage.indexOf(cue);return i<0?esc(e.passage):esc(e.passage.slice(0,i))+'<mark>'+esc(cue)+'</mark>'+esc(e.passage.slice(i+cue.length))}
function englishMarkup(d,s,heading){
 let e=s.extra,t=s.task;
 if(s.type==="engVocab")return heading+englishScene(e)+'<div class="engVocabGrid">'+e.words.map(([w,meaning],i)=>'<article class="engVocabCard" style="--eng-delay:'+(i*180)+'ms"><span class="engWord">'+esc(w)+'</span><p>'+esc(meaning)+'</p></article>').join("")+'</div><p>Read each word aloud. Explain one meaning in your own words.</p>';
 if(s.type==="engRule")return heading+'<div class="notice"><strong>'+esc(e.focus)+'</strong><p>'+esc(e.tip)+'</p></div><p>Read the example below. Notice what has changed.</p><div class="engSentence"><span>Before</span><p>'+esc(e.before)+'</p><span>After</span><p class="engAfter">'+esc(e.after)+'</p></div>';
 if(s.type==="engRead")return heading+englishScene(e)+'<div class="engPassage"><p class="engPreserve">'+esc(e.passage)+'</p></div><p>Read the whole text twice. On the next slides, look back at the passage to find your evidence.</p>';
 if(s.type==="engSentence")return heading+'<div class="engSentence"><span>Before</span><p>'+esc(e.before)+'</p><span>After</span><p class="engAfter">'+esc(e.after)+'</p></div><p>'+esc(e.tip)+'</p><p>Say what improved before trying your own sentence.</p>';
 if(s.type==="engWrite")return heading+(t.id.startsWith("read")?'<div class="engPassage"><strong>'+esc(e.title)+'</strong><p class="engPreserve">'+esc(e.passage)+'</p>'+(t.id==="read2"?'<details class="engHint"><summary>Show an evidence clue</summary><p class="engPreserve">'+englishEvidence(e)+'</p><p>Explain in your own words how the highlighted detail supports your answer.</p></details>':'')+'</div>':"")+(t.id==="w7"&&readEnglishWriting(d.id,"w6").text.trim()?'<details class="engHint"><summary>Look back at your saved plan</summary><p class="engPreserve">'+esc(readEnglishWriting(d.id,"w6").text)+'</p></details>':"")+'<p class="question">'+esc(t.prompt)+'</p>'+englishWritingField(d,t,e);
 if(s.type==="engCompare")return heading+'<p>Compare the model with your own extended writing. Notice how the writer follows the task.</p><div class="engPassage"><strong>'+(d.early?'Model answer or writing guidance':'WAGOLL')+'</strong><p class="engPreserve">'+esc(t.model)+'</p></div>'+(readEnglishWriting(d.id,t.id).text.trim()?'<div class="engPassage"><strong>Your saved draft</strong><p class="engPreserve">'+esc(readEnglishWriting(d.id,t.id).text)+'</p></div>':"<p>You have not saved an extended draft yet. Return to the extended writing slide or write it on the next slide.</p>")+'<p>What is one thing you could improve?</p>';
 if(s.type==="engEdit")return heading+'<p>Reread and edit the same extended writing response. Check that you have followed the original task:</p><p><strong>'+esc(t.prompt)+'</strong></p><div class="engChecklist">'+["I answered the task and included the requested features.","My sentences make sense and are in a logical order.","I checked capital letters, punctuation, spelling and verb tense.","I improved at least one word, sentence or detail."].map(x=>'<label><input type="checkbox"> '+esc(x)+'</label>').join("")+'</div>'+englishWritingField(d,t,e,true);
 return "";
}
function wireEnglishWriting(root,d,s){
 const field=root.querySelector("#engResponse");if(!field)return;
 const count=root.querySelector("#engWordCount"),status=root.querySelector("#engSaveStatus"),save=root.querySelector("#engSave"),model=root.querySelector("#engModel"),answer=root.querySelector("#engModelAnswer");
 const updateCount=()=>{const text=field.value.trim();count.textContent=(text?text.split(/\s+/).length:0)+" words";model.disabled=!text;if(!text){answer.hidden=true;model.textContent="Compare with WAGOLL"}};
 const persist=()=>{updateCount();const ok=saveEnglishWriting(d.id,s.task.id,field.value);status.textContent=ok?(field.value.trim()?"Saved on this browser ✓":"Empty answer removed from saved work."):"Unable to save on this browser. Keep this tab open or copy your answer elsewhere.";return ok};
 field.addEventListener("input",persist);save.onclick=persist;model.onclick=()=>{if(!field.value.trim())return;persist();answer.hidden=!answer.hidden;model.textContent=answer.hidden?"Compare with WAGOLL":"Hide WAGOLL"};
 updateCount();
}
