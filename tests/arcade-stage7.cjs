"use strict";
// Stage 7: current adventure regression suite. Node 18+; run from repo root.
// Simulates state, marking and rendered markup; real browser interaction is a separate test.
const fs=require("node:fs");
const assert=require("node:assert/strict");
const read=p=>fs.readFileSync(p,"utf8");
const games=[
["times-table-turbo","turbo","turbo","races",12,"turboChoose(q.options.indexOf(q.answer))"],
["number-kingdom","kingdom","kingdom","regions",12,"kingdomModel(q,r);kingdomBuild()"],
["calculation-quest","quest","quest","runs",12,"questEntry(q.answer);questDig()"],
["factor-factory","factory","factory","lines",12,"q.correct.forEach(factorySelect);factoryWeld()"],
["fraction-chef","chef","chef","shifts",8,"let m=chefModel(q);chefCut(m.cut);m.slices.forEach((v,i)=>{if(v)chefSlice(i,v,true)});if(q.quantity)chefQuantity(m.quantity);chefServe()"],
["geometry-architect","geo","geometry","sites",12,"geoModel(q,r);geoBuild()"],
["time-traveller","time","timeTravel","runs",12,"timeModel(q,r);timeLaunch()"],
["probability-park","park","park","parks",12,"parkModel(q,r);r.hint=false;parkSubmit()"],
["spelling-survivor","spell","spelling","runs",12,"spellModel(q,r);spellSubmit()"],
["grammar-galaxy","gram","grammar","runs",12,"gramChoose(q.options.indexOf(q.answer));gramSubmit()"],
["punctuation-police","punc","punctuation","runs",12,"q.correct.forEach((v,i)=>puncSelect(i,q.slots[i].indexOf(v)));puncSubmit()"],
["reading-detective","rd","reading","runs",12,"rdChoose(q.options.indexOf(q.answer));r.evidence=q.evidence;rdSubmit()"],
["vocabulary-volcano","vol","vocabulary","runs",12,"volModelAnswer(q,r);volSubmit()"],
["sentence-builder","sent","sentences","runs",12,"sentModelAnswer(q,r);sentSubmit()"],
["writing-wizard","wiz","wizard","runs",12,"if(q.kind==='writing'){wizDraft('The bright moon shone over the quiet forest.');for(let i=0;i<3;i++)wizCheck(i,true)}else wizChoose(q.options.indexOf(q.answer));wizSubmit()"]
];
const a=read("arcade/index.html"),helper=["reliability.js","worlds.js","education.js","motivation.js",...games.map(g=>g[0]+".js")].map(p=>read("arcade/"+p)).join("\n");
const src=a.slice(a.indexOf("const BANKS="),a.indexOf("function openRequestedGame()"));
const extra='let lastHtml="";page=function(html){lastHtml=html};header=function(){};toast=function(){};sound=function(){};confetti=function(){};return {get state(){return S},get html(){return lastHtml},get view(){return view},go,arcPlayAdventure,arcGameModes,arcadeHomeEntries,arcPupilProgressModel,arcPupilOpen,arcChooseAdventureLevel,save,run:(str)=>eval(str)};';
const fn=new Function("localStorage","document","window","confirm","hubIcon","hubAccessStop","resumeArcade","rewardDate","UI_ICON_MAP","location","history","requestAnimationFrame","arcHubNext","arcTeacherLinks","arcTeacherLinkUpdate","arcLinkedRound","linkFind","arcLinkMarkup","arcLinkedSkill",helper+"\n"+src+"\n"+extra);
function env(mem={}){
 const els=new Map();
 const doc={getElementById(id){if(!els.has(id))els.set(id,{value:"",innerHTML:"",textContent:"",focus(){},addEventListener(){},querySelectorAll(){return []},querySelector(){return null},closest(){return null},setAttribute(){},insertAdjacentHTML(){},classList:{add(){},remove(){},toggle(){}},style:{}});return els.get(id)},querySelectorAll(){return []},querySelector(){return null},addEventListener(){},body:{classList:{toggle(){}}}};
 return fn({getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v}},doc,{addEventListener(){},scrollTo(){}},()=>true,()=>"icon",()=>{},()=>{},()=>"2026-12-15",{}, {search:""}, {},cb=>cb(),()=>"",()=>"",()=>{},()=>{},()=>null,()=>"",null);
}
let checks=0,marked=0,reloads=0,levels=0;
const ok=(v,m)=>{checks++;assert.ok(v,m)};
for(let id=0;id<games.length;id++){
 const [name,p,key,group,n,solve]=games[id];
 for(let l=0;l<3;l++){
  let mem={},x=env(mem);x.arcPlayAdventure(id,l);
  ok(x.html.includes("arcAdventureNav")&&x.html.includes("arcAdventureLevels")&&x.html.includes("arcQuickSteps"),name+" navigation");
  ok(x.html.includes("arcGameModes("+id+")")&&x.html.includes("arcChooseAdventureLevel("+id+","+l+")"),name+" routes");
  ok((x.html.match(/class="arcAdventureSelected"/g)||[]).length===1,name+" level marker");
  x.arcGameModes(id);ok(x.view==="brief"&&x.html.includes("arcPlayAdventure("+id+")"),name+" modes");x.arcPlayAdventure(id,l);
  for(let i=0;i<n;i++){
   const qfn=p==="chef"?"chefCurrentOrder":p+"Question",action="(()=>{let q="+qfn+"(),r="+p+"Current();"+solve+"})()";
   x.run(action);const result=x.run(p==="quest"?"questCurrent().sites[questCurrent().selected].result":p+"Current().results.at(-1)");
   ok(result==="independent"||(id===14&&result==="written"),name+" level "+l+" question "+i+": "+result);marked++;
   const snapshot=JSON.stringify(x.state);x.run(action);ok(JSON.stringify(x.state)===snapshot,name+" duplicate response");
   if(i===0||i===n-1){const prior=JSON.stringify(x.state[key][group][l]);x.go("home");x=env(mem);x.arcPlayAdventure(id,l);ok(JSON.stringify(x.state[key][group][l])===prior,name+" reload");reloads++}
   x.run(p+"Next()");
  }
  ok(x.state[key].completed[l]===1,name+" completion");
  ok(x.state[key].best[l]===(id===14?6:n),name+" personal best");
  const m=x.arcPupilProgressModel(x.state);ok(m.stars===1&&m.finished===1,name+" star");x.go("dashboard");ok(x.html.includes("1 / 45"),name+" dashboard");x.go("home");ok(x.html.includes("Maths")&&x.html.includes("English"),name+" home");levels++;
 }
}
const x=env();
x.arcPlayAdventure(1,0);x.run('kingdomCurrent().digits=["3","",""];save()');x.arcPlayAdventure(4,1);ok(x.arcadeHomeEntries(x.state).some(r=>r.id===1&&r.level===0),"partially entered place value is discoverable");
x.arcPlayAdventure(2,0);x.run("questSelect(5)");x.arcPlayAdventure(0,1);ok(x.arcadeHomeEntries(x.state).some(r=>r.id===2&&r.level===0),"selected quest site is discoverable");
const y=env();y.state.turbo.completed[1]=1;y.arcPupilOpen(0);ok(y.state.turbo.level===0,"map chooses unfinished level");
y.arcChooseAdventureLevel(0,2);ok(y.state.turbo.level===2&&y.html.includes('id="arcAdventureLevel2"'),"difficulty focus target");
y.go("dashboard");ok(y.html.includes("Blue: collected")&&y.html.includes("Red: not yet collected"),"star accessibility labels");
y.go("adult");ok(y.html.includes("Export progress backup")&&y.html.includes("Restore or reset progress"),"adult tools");
let records=0,choices=0;
for(const bank of y.run("BANKS"))for(const q of bank){records++;ok(q.prompt&&q.answer&&q.hint&&[0,1,2].includes(q.level),"question record");if(q.options){choices+=q.options.length;ok(new Set(q.options).size===q.options.length&&q.options.includes(q.answer),"answer option record")}}
console.log(JSON.stringify({checks,levels,marked,reloads,records,choices},null,2));
