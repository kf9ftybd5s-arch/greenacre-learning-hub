"use strict";
// Fraction Chef: an untimed restaurant adventure. All orders use exact integer arithmetic.
const CHEF_CUTS=[2,3,4,5,6,8,10,12],CHEF_ING=[["tomato","Tomato","🍅","#df6754"],["olive","Olives","🫒","#789b51"],["mushroom","Mushrooms","🍄","#bb956e"],["pepper","Peppers","🫑","#e4ae40"]];
const CHEF_VENUES=[["Garden Pizzeria","Green · Confidence","🌿"],["Harbour Kitchen","Blue · Challenge","⚓"],["Festival Trattoria","Red · Master","🎪"]];
const CHEF_CUSTOMERS=["Mia","Leo","Ari","Sam","Pip","Jo","Kit","Rin"];
// Equal slice count, requested toppings [ingredient,numerator,denominator], optional quantity task.
const CHEF_MENU=[
 [[2,[["tomato",1,2]]],[4,[["olive",1,4]]],[3,[["mushroom",2,3]]],[4,[["pepper",3,4]]],[5,[["tomato",2,5]]],[6,[["olive",5,6]]],[8,[["mushroom",3,8]]],[6,[["pepper",1,3]],["part",12,"pepper"]]],
 [[4,[["tomato",1,2]]],[6,[["olive",2,3]]],[8,[["mushroom",3,4]]],[10,[["pepper",2,5]]],[12,[["tomato",1,3],["olive",1,4]]],[8,[["mushroom",3,8],["pepper",1,4]]],[6,[["olive",2,3]],["part",18,"olive"]],[8,[["tomato",3,4]],["part",32,"tomato"]]],
 [[12,[["tomato",5,6]]],[10,[["olive",3,5],["pepper",1,5]]],[8,[["mushroom",3,4],["tomato",1,8]]],[12,[["pepper",2,3]],["part",36,"pepper"]],[8,[["olive",5,8]],["part",40,"olive"]],[6,[["mushroom",2,3]],["whole",8,"mushroom"]],[10,[["tomato",3,5]],["whole",12,"tomato"]],[12,[["olive",1,2],["pepper",1,3]],["part",36,"pepper"]]]
];
function chefIngredient(id){return CHEF_ING.find(t=>t[0]===id)}
function chefOrder(level,index){
 if(!arcInt(level,0,2)||!arcInt(index,0,7))return null;
 let [cut,targets,qty]=CHEF_MENU[level][index],quantity=null;
 if(qty){let [type,known,id]=qty,t=targets.find(x=>x[0]===id);quantity={type,known,id,answer:type==="part"?known*t[1]/t[2]:known*t[2]/t[1]}}
 return {level,index,cut,targets,quantity,customer:CHEF_CUSTOMERS[index]};
}
function chefShift(){return {pos:0,cut:0,slices:[],tool:"tomato",quantity:"",tries:0,hint:0,results:[],done:false,first:false}}
function chefFresh(){return {version:1,level:1,shifts:[chefShift(),chefShift(),chefShift()],best:[null,null,null],completed:[0,0,0]}}
function chefValidShift(s,level){
 if(!s||!arcInt(s.pos,0,7)||typeof s.done!=="boolean"||!Array.isArray(s.results)||s.results.length!==s.pos+Number(s.done)||s.results.some(x=>!["independent","supported","retry","model"].includes(x))||!(s.cut===0||CHEF_CUTS.includes(s.cut))||!Array.isArray(s.slices)||s.slices.length!==s.cut||s.slices.some(x=>x!==""&&!chefIngredient(x))||!(s.tool===""||chefIngredient(s.tool))||typeof s.quantity!=="string"||s.quantity.length>12||!arcInt(s.tries,0,1000)||!arcInt(s.hint,0,2)||typeof s.first!=="boolean")return false;
 return !s.done||s.first&&chefEvaluate(chefOrder(level,s.pos),s).correct;
}
function chefValidate(raw){
 let out=chefFresh();if(!raw||raw.version!==1)return out;
 if(arcInt(raw.level,0,2))out.level=raw.level;
 for(let l=0;l<3;l++){if(chefValidShift(raw.shifts?.[l],l)){let s=raw.shifts[l];out.shifts[l]={pos:s.pos,cut:s.cut,slices:s.slices.slice(),tool:s.tool,quantity:s.quantity,tries:s.tries,hint:s.hint,results:s.results.slice(),done:s.done,first:s.first}}if(arcInt(raw.best?.[l],0,8))out.best[l]=raw.best[l];if(arcInt(raw.completed?.[l],0,1e6))out.completed[l]=raw.completed[l]}
 return out;
}
function chefCounts(s){return Object.fromEntries(CHEF_ING.map(([id])=>[id,s.slices.filter(x=>x===id).length]))}
function chefEvaluate(o,s){
 if(!o||s.cut!==o.cut||s.slices.length!==s.cut)return {correct:false,message:"Check the ticket. Cut into exactly "+(o?.cut||0)+" equal slices."};
 let counts=chefCounts(s);
 for(const [id,n,d] of o.targets)if(counts[id]*d!==n*s.cut)return {correct:false,message:"Check the "+chefIngredient(id)[1].toLowerCase()+": compare the topped slices with all "+s.cut+" equal slices."};
 if(CHEF_ING.some(([id])=>!o.targets.some(t=>t[0]===id)&&counts[id]))return {correct:false,message:"The customer did not order every topping you used. Remove the extras."};
 if(o.quantity&&(!/^\d+$/.test(s.quantity.trim())||Number(s.quantity)!==o.quantity.answer))return {correct:false,message:o.quantity.type==="part"?"Find one equal part of the full ingredient amount first, then multiply.":"Find the amount in one equal part, then work out the whole."};
 return {correct:true,message:"Order served! Your equal slices and toppings match the request."};
}
function chefPrompt(o){return "Cut into "+o.cut+" equal slices. Make "+o.targets.map(([id,n,d])=>n+"/"+d+" with "+chefIngredient(id)[1].toLowerCase()).join(" and ")+". Leave the other slices plain."}
function chefQuantityPrompt(o){let q=o.quantity;if(!q)return "";let [id,n,d]=o.targets.find(t=>t[0]===q.id),name=chefIngredient(id)[1].toLowerCase();return q.type==="part"?"A whole pizza would use "+q.known+" "+name+". How many are needed for "+n+"/"+d+"?":n+"/"+d+" of this pizza uses "+q.known+" "+name+". How many would the whole pizza use?"}
function chefQuestion(o){
 let counts=o.targets.map(([id,n,d])=>o.cut*n/d),topic=o.quantity?"Fractions of quantities":o.targets.some(t=>t[2]!==o.cut)?"Equivalent fractions":"Fraction models",nums=[...counts,...(o.quantity?[o.quantity.answer]:[])];
 return {gid:4,level:o.level,topic,chefOrder:true,prompt:chefPrompt(o)+" How many slices need each requested topping, in order? "+chefQuantityPrompt(o)+(nums.length>1?" Give the numbers in order, separated by commas.":""),answer:nums.join(", "),hint:"Divide the "+o.cut+" slices by each denominator, then multiply by its numerator."+(o.quantity?(o.quantity.type==="part"?" Divide the full ingredient amount into equal parts, then multiply.":" Divide the known amount by the numerator, then multiply by the denominator."):"")};
}
function chefHintText(o,stage){return stage<2?"The denominator shows how many equal parts make a whole. Compare the requested fraction with the number of slices.":chefQuestion(o).hint}
function chefModel(o){let s=chefShift();s.cut=o.cut;s.slices=Array(o.cut).fill("");let i=0;for(const [id,n,d] of o.targets)for(let k=0;k<o.cut*n/d;k++)s.slices[i++]=id;s.quantity=o.quantity?String(o.quantity.answer):"";return s}
function chefSteps(o){let lines=["Cut the pizza into "+o.cut+" equal slices."];for(const [id,n,d] of o.targets)lines.push(o.cut+" ÷ "+d+" × "+n+" = "+(o.cut*n/d)+" slices of "+chefIngredient(id)[1].toLowerCase()+".");if(o.quantity){let q=o.quantity,t=o.targets.find(t=>t[0]===q.id);lines.push(q.type==="part"?q.known+" ÷ "+t[2]+" × "+t[1]+" = "+q.answer:q.known+" ÷ "+t[1]+" × "+t[2]+" = "+q.answer)}return lines}
function chefScore(s){return s.results.filter(x=>x==="independent").length}
function chefServed(s){return s.results.filter(x=>x!=="model").length}
function chefRecord(state,o,s,correct,day){
 let q=chefQuestion(o),k=q.gid+"|"+q.topic,independent=s.hint<2,v=state.stats[k]||(state.stats[k]={a:0,c:0});v.a++;state.attempts++;if(correct){v.c++;state.correct++}arcEvidence(state,q,correct,independent);arcReviewOutcome(state,q,correct,day,independent)
}
function chefReward(state,o,s,day){return arcGrant(state,null,chefQuestion(o),s.tries?"retry":"correct",s.tries?7:12,s.tries?2:4,day,s.hint<2)}
function chefCurrent(){return S.chef.shifts[S.chef.level]}
function chefCurrentOrder(){return chefOrder(S.chef.level,chefCurrent().pos)}
function chefOpen(level=S.chef.level){
 if(!arcInt(level,0,2))return;if(view==="game"&&session&&!session.ended){arcTimerPause();save();session=null}
 view="chef";S.chef.level=level;resumeArcade(4);save();chefRender()
}
function chefLevel(level){if(view==="chef")chefOpen(level)}
function chefReplay(){if(view!=="chef")return;let s=chefCurrent();if(!s.done||s.pos!==7)return;S.chef.shifts[S.chef.level]=chefShift();save();chefRender()}
function chefCut(n){let s=chefCurrent();if(view!=="chef"||s.done||!CHEF_CUTS.includes(n))return;if(s.cut!==n){s.cut=n;s.slices=Array(n).fill("")}save();chefPaint("chefCut"+n)}
function chefTool(id){let s=chefCurrent();if(view!=="chef"||s.done||!(id===""||chefIngredient(id)))return;s.tool=id;save();chefPaint("chefTool"+(id||"erase"))}
function chefSlice(i,tool,drop=false){let s=chefCurrent();if(view!=="chef"||s.done||!arcInt(i,0,s.cut-1))return;let id=tool===undefined?s.tool:tool;if(!(id===""||chefIngredient(id)))return;s.slices[i]=drop?id:s.slices[i]===id?"":id;save();chefPaint("chefSlice"+i)}
function chefDrop(e,i){e.preventDefault();let id=e.dataTransfer?.getData("text/plain");if(chefIngredient(id))chefSlice(i,id,true)}
function chefQuantity(v){let s=chefCurrent();if(view==="chef"&&!s.done){s.quantity=String(v).slice(0,12);save()}}
function chefHint(){let s=chefCurrent();if(view!=="chef"||s.done)return;s.hint=Math.min(2,s.hint+1);save();chefPaint("chefHint")}
function chefFinishShift(s){
 if(s.pos!==7||!s.done)return;
 let l=S.chef.level;S.chef.completed[l]=Math.min(1e6,S.chef.completed[l]+1);S.chef.best[l]=Math.max(S.chef.best[l]??0,chefScore(s));S.played++;
 if(chefScore(s)>0){let j=arcJourney(S.motivation,4);j.rounds=Math.min(1e6,j.rounds+1)}
 if(chefServed(s)===8)badge("Pizza chef");
 if(S.chef.completed.every(v=>v>0)&&S.chef.best.every(v=>v>=1))badge("Restaurant explorer");
}
function chefServe(){
 if(view!=="chef")return;let s=chefCurrent(),o=chefCurrentOrder();if(s.done)return;
 if(!s.cut){$("chefFeedback").textContent="Choose how to cut your pizza first.";return}
 if(o.quantity&&!s.quantity.trim()){$("chefFeedback").textContent="Enter the ingredient amount first.";return}
 let result=chefEvaluate(o,s);if(!s.first){chefRecord(S,o,s,result.correct,rewardDate());s.first=true}
 if(!result.correct){s.tries=Math.min(1000,s.tries+1);save();sound(false);$("chefFeedback").textContent=result.message;return}
 s.results.push(s.tries?"retry":s.hint>=2?"supported":"independent");s.done=true;chefReward(S,o,s,rewardDate());
 if(s.tries)badge("Persistent learner");if(S.correct>=1)badge("First success");if(S.correct>=25)badge("25 correct");if(S.correct>=100)badge("100 correct");if(lvl()>=5)badge("Level 5");chefFinishShift(s);arcRefreshAwards();sound();save();chefPaint("chefNext")
}
function chefShowMethod(){
 if(view!=="chef")return;let s=chefCurrent(),o=chefCurrentOrder();if(s.done)return;
 if(!s.first){chefRecord(S,o,s,false,rewardDate());s.first=true}
 let model=chefModel(o);s.cut=model.cut;s.slices=model.slices;s.quantity=model.quantity;s.hint=2;s.results.push("model");s.done=true;chefFinishShift(s);save();chefPaint("chefNext")
}
function chefNext(){if(view!=="chef")return;let s=chefCurrent();if(!s.done)return;if(s.pos===7){chefRender();return}S.chef.shifts[S.chef.level]={...chefShift(),pos:s.pos+1,results:s.results.slice()};save();chefRender();$("chefTicket")?.focus({preventScroll:true})}
function chefPizzaSVG(s){
 let n=s.cut||1,c=150,r=119,pt=(r,a)=>[c+r*Math.cos(a),c+r*Math.sin(a)],art='<defs><radialGradient id="chefCheese"><stop stop-color="#ffdf88"/><stop offset="1" stop-color="#efb858"/></radialGradient></defs><circle cx="150" cy="150" r="140" fill="#244c46"/><circle cx="150" cy="150" r="130" fill="#c47b3e"/><circle cx="150" cy="150" r="119" fill="url(#chefCheese)"/>';
 if(s.cut)for(let i=0;i<n;i++){let start=-Math.PI/2+i*2*Math.PI/n,end=start+2*Math.PI/n,mid=(start+end)/2,p=pt(r,start),q=pt(r,end),label=pt(96,mid),t=chefIngredient(s.slices[i]),topping=pt(61,mid),path="M150 150L"+p.join(" ")+" A119 119 0 "+(end-start>Math.PI?1:0)+" 1 "+q.join(" ")+"Z";
 art+='<g '+(!s.done?'class="chefWedge" onclick="chefSlice('+i+')" ondragover="event.preventDefault()" ondrop="chefDrop(event,'+i+')"':'')+'><path d="'+path+'" fill="'+(t?t[3]:"#f8cc71")+'" stroke="#774527" stroke-width="2"/>'+(t?'<circle cx="'+topping[0]+'" cy="'+topping[1]+'" r="15" fill="#fff1c8"/><text x="'+topping[0]+'" y="'+(topping[1]+7)+'" font-size="20" text-anchor="middle">'+t[2]+'</text>':"")+'<circle cx="'+label[0]+'" cy="'+label[1]+'" r="11" fill="#fff2cf"/><text x="'+label[0]+'" y="'+(label[1]+4)+'" font-size="12" font-weight="bold" text-anchor="middle" fill="#3b291b">'+(i+1)+'</text></g>'}
 return '<svg viewBox="0 0 300 300" class="chefPizza" role="img" aria-label="'+(s.cut?"Pizza cut into "+s.cut+" equal slices. Use numbered slice buttons for an accessible alternative.":"Uncut pizza")+'">'+art+'</svg>'
}
function chefBoard(){
 let s=chefCurrent(),o=chefCurrentOrder(),counts=chefCounts(s),done=s.done,model=done&&s.results.at(-1)==="model";
 return '<div class="chefCutRow" role="group" aria-label="Cut into equal slices">'+CHEF_CUTS.map(n=>'<button id="chefCut'+n+'" '+(done?"disabled":"")+' aria-pressed="'+(s.cut===n)+'" onclick="chefCut('+n+')">'+n+'</button>').join("")+'</div><div class="chefCounter"><div class="chefPizzaWrap">'+chefPizzaSVG(s)+'</div><div><h3>Ingredients</h3><p class="small">Select a topping, then tap a slice, or drag an ingredient onto the pizza.</p><div class="chefToppings">'+CHEF_ING.map(([id,name,icon])=>'<button id="chefTool'+id+'" '+(done?"disabled":"")+' draggable="'+(!done)+'" ondragstart="event.dataTransfer.setData(\'text/plain\',\''+id+'\')" aria-pressed="'+(s.tool===id)+'" onclick="chefTool(\''+id+'\')"><span aria-hidden="true">'+icon+'</span> '+name+'</button>').join("")+'<button id="chefToolerase" '+(done?"disabled":"")+' aria-pressed="'+(s.tool==="")+'" onclick="chefTool(\'\')">Erase topping</button></div><h3>Slice controls</h3><div class="chefSliceGrid">'+s.slices.map((id,i)=>'<button id="chefSlice'+i+'" '+(done?"disabled":"")+' onclick="chefSlice('+i+')" aria-label="Slice '+(i+1)+', '+(chefIngredient(id)?.[1]||"plain")+'">'+(i+1)+' '+(chefIngredient(id)?.[2]||"○")+'</button>').join("")+'</div><p class="small">'+(s.cut?CHEF_ING.map(([id,name])=>name+': '+counts[id]+'/'+s.cut).join(' · '):"Choose a number of equal slices.")+'</p></div></div>'+(o.quantity?'<div class="chefQuantity"><label for="chefQuantityInput">'+esc(chefQuantityPrompt(o))+'</label><input id="chefQuantityInput" inputmode="numeric" maxlength="12" autocomplete="off" '+(done?"disabled":"")+' value="'+esc(s.quantity)+'" oninput="chefQuantity(this.value)"></div>':"")+'<p id="chefFeedback" class="chefFeedback" role="status" aria-live="polite">'+(done?(model?"Worked example shown. This order earns no coins or independent score.":"Order served! Brilliant kitchen work."):"Prepare the pizza, then serve your customer.")+'</p>'+(s.hint&&!done?'<p class="chefHint">'+esc(chefHintText(o,s.hint))+'</p>':"")+(done?'<div class="chefSolution"><strong>Kitchen method</strong><ol>'+chefSteps(o).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div><button class="primary" id="chefNext" onclick="chefNext()">'+(s.pos===7?"See shift results":"Next customer →")+'</button>':'<div class="actions chefServeRow"><button class="primary" onclick="chefServe()">Serve customer</button><button id="chefHint" onclick="chefHint()">'+(s.hint?"More specific clue":"Help me")+'</button><button onclick="chefShowMethod()">Show method / skip</button></div>')
}
function chefPaint(focus){let el=$("chefBoard");if(el)el.innerHTML=chefBoard();let progress=$("chefProgress");if(progress){let s=chefCurrent();progress.value=s.results.length;let text=$("chefCount");if(text)text.textContent=s.results.length+" / 8 orders reviewed · "+chefServed(s)+" served"}if(focus)$(focus)?.focus({preventScroll:true});header()}
function chefRender(){
 let l=S.chef.level,s=chefCurrent(),o=chefCurrentOrder(),venue=CHEF_VENUES[l],finished=s.done&&s.pos===7,unlocked=S.chef.completed.filter(x=>x>0).length;
 const top='<div class="chefTop"><button onclick="go(\'home\')">← Save &amp; exit</button><button onclick="fullscreen()">⛶ Full screen</button><button onclick="arcGameModes(4)">More ways to play</button></div><section class="chefHero"><div><p class="eyebrow">Fraction Chef · Adventure Mode</p><h1>'+venue[0]+'</h1><p>Prepare equal portions, fill customer orders and explain the fractions.</p></div><span aria-hidden="true">'+venue[2]+'</span></section><div class="chefLevels" role="group" aria-label="Choose restaurant difficulty">'+CHEF_VENUES.map((v,i)=>'<button aria-pressed="'+(i===l)+'" onclick="chefLevel('+i+')">'+v[2]+' '+v[1]+'</button>').join("")+'</div>';
 if(finished){page('<div class="chefGame" data-kitchen="'+l+'">'+top+'<section class="chefTicket chefResults"><p class="eyebrow">Shift complete</p><h2>Kitchen review</h2><p>'+chefServed(s)+'/8 orders served · '+chefScore(s)+'/8 independent first-try orders</p><p>Personal best: '+(S.chef.best[l]??0)+'/8 independent · '+unlocked+'/3 kitchens completed</p><p>All kitchens are open. Keep practising without a time limit.</p><div class="actions"><button class="primary" onclick="chefReplay()">Play this shift again</button>'+(l<2?'<button onclick="chefLevel('+(l+1)+')">Try next kitchen</button>':"")+'<button onclick="go(\'dashboard\')">My progress</button></div><p><a href="../index.html#lesson/m7eq">Revise equivalent fractions</a> · <a href="../index.html#lesson/m7part">Revise fractions of quantities</a></p></section></div>');return}
 let targets=o.targets.map(([id,n,d])=>'<div class="chefOrderLine"><span class="chefIngredientIcon" aria-hidden="true">'+chefIngredient(id)[2]+'</span><span class="chefFraction" aria-label="'+n+' out of '+d+'"><span>'+n+'</span><span>'+d+'</span></span><strong>'+chefIngredient(id)[1]+'</strong></div>').join("");
 page('<div class="chefGame" data-kitchen="'+l+'">'+top+'<details class="chefTutorial"><summary>How to play · kitchen tutorial</summary><ol><li>Read the customer’s order.</li><li>Choose the number of equal slices on the ticket.</li><li>Select a topping and tap the slices, or drag onto a slice. Use numbered buttons as an alternative.</li><li>Enter ingredient amounts when asked. Serve when the pizza matches the order.</li></ol><p>Half of six equal slices is three slices. No timer, no loss of learning progress for using help.</p><div class="chefPractice"><strong>Try it: choose half of four equal slices.</strong><div class="chefSliceGrid">'+Array.from({length:4},(_,i)=>'<button aria-pressed="false" onclick="chefTutorialTap(this)">Slice '+(i+1)+'</button>').join("")+'</div><p class="chefTutorialStatus" role="status">Select two slices. This tutorial does not award points.</p></div></details><p id="chefCount">'+s.results.length+' / 8 orders reviewed · '+chefServed(s)+' served</p><progress class="chefProgress" id="chefProgress" max="8" value="'+s.results.length+'" aria-label="Shift progress"></progress><div class="chefKitchen"><section class="chefTicket" id="chefTicket" tabindex="-1"><div class="chefCustomer"><span aria-hidden="true">'+["🧑‍🌾","🧑‍🎨","🧑‍🚒","🧑‍🔧","🧑‍🏫","🧑‍🚀","🧑‍🍳","🧑‍🎤"][s.pos]+'</span><div><p class="eyebrow">Order '+(s.pos+1)+' of 8</p><h2>'+o.customer+'’s pizza</h2></div></div><p>“Please cut my pizza into <strong>'+o.cut+'</strong> equal slices.”</p><h3>Toppings requested</h3>'+targets+'<p>Leave remaining slices plain.</p>'+(o.quantity?'<p class="chefExtra">'+esc(chefQuantityPrompt(o))+'</p>':"")+'<button onclick="hubAccessSpeak(chefPrompt(chefCurrentOrder())+\' \'+chefQuantityPrompt(chefCurrentOrder()))">Read order aloud</button></section><section class="chefStation"><h2>Pizza preparation</h2><p>Choose equal slices</p><div id="chefBoard">'+chefBoard()+'</div></section></div><p class="small" id="arcadeSaveStatus">'+(storageOK?"Saved on this browser.":"Storage unavailable — export a backup before closing.")+'</p></div>');
}
function chefTutorialTap(b){if(!b)return;let on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));let box=b.closest(".chefPractice"),n=box.querySelectorAll("button[aria-pressed=true]").length;box.querySelector(".chefTutorialStatus").textContent=n===2?"Well done! Two of four equal slices is one half.":n>2?"Too many slices. Half of four is two.":"Select two slices. You have selected "+n+".";}
function chefResumeMarkup(){let s=S.chef.shifts[S.chef.level];return s.results.length||s.cut?'<section class="panel arcadeResume"><div><p class="eyebrow">Pizza restaurant</p><h2>Continue Fraction Chef</h2><p>'+esc(CHEF_VENUES[S.chef.level][0])+' · '+s.results.length+'/8 orders reviewed</p></div><button class="primary" onclick="chefOpen()">Open kitchen →</button></section>':""}
