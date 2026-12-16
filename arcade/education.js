"use strict";
// Browser-local learning evidence. Practice pathways are not attainment grades.
const ARC_REVIEW_GAPS=[1,3,7,14];
const ARC_CURRICULUM=[
["Number and calculation","Recall multiplication and division facts; use inverse operations and scaling."],
["Number and place value","Read, compare, order, partition and round numbers; identify patterns."],
["Calculation","Apply addition, subtraction and inverse operations; estimate and solve word problems."],
["Number properties","Identify factors, multiples, odd and even numbers; explain relationships."],
["Fractions","Represent, compare and find equivalent fractions; calculate fractions of quantities. Percentages are extension practice."],
["Geometry and measure","Describe shapes, symmetry and reflection; classify angles; calculate perimeter and area."],
["Measure and position","Read clocks and timetables, convert measures and interpret coordinates."],
["Statistics and probability","Compare likelihood, investigate fairness and interpret tables and charts."],
["Spelling","Apply plurals, prefixes, suffixes, silent letters and homophones."],
["Grammar","Recognise word classes and use verb tense and conjunctions in context."],
["Punctuation","Use sentence punctuation, apostrophes, commas and direct speech."],
["Reading","Retrieve information, infer meaning, identify purpose and support ideas with evidence."],
["Vocabulary","Explore meanings, antonyms, alphabetical order and expressive vocabulary."],
["Sentence organisation","Build coherent sentences, choose conjunctions and order ideas."],
["Writing","Plan, draft and edit for different purposes; compare with a model without automatic grading."]
];
function arcReviewDay(day,gap){let date=new Date(day+"T00:00:00Z");date.setUTCDate(date.getUTCDate()+gap);return date.toISOString().slice(0,10)}
function arcReviewMeta(state,q,day){return state.review[qkey(q)]||{stage:0,due:day,misses:1}}
function arcReviewOutcome(state,q,correct,day,independent=true){
 if(q.mode==="open"||q.modelOrder)return;
 const key=qkey(q),old=state.review[key];
 if(!correct){state.review[key]={stage:0,due:arcReviewDay(day,1),misses:Math.min(999,(old?.misses||0)+1)};if(!state.mistakes.some(x=>qkey(x)===key))state.mistakes.push(cleanQ(q))}
 else if(independent&&state.mistakes.some(x=>qkey(x)===key)){let m=arcReviewMeta(state,q,day);if(day>=m.due){let next=m.stage+1;if(next>=ARC_REVIEW_GAPS.length){delete state.review[key];state.mistakes=state.mistakes.filter(x=>qkey(x)!==key);if(state.motivation)state.motivation.reviewed=Math.min(1e6,state.motivation.reviewed+1)}else state.review[key]={stage:next,due:arcReviewDay(day,ARC_REVIEW_GAPS[next]),misses:m.misses}}}
 if(state.mistakes.length>200){let removed=state.mistakes.splice(0,state.mistakes.length-200);removed.forEach(x=>delete state.review[qkey(x)])}
}
function arcDue(state,day){return state.mistakes.filter(q=>!q.modelOrder&&q.mode!=="open"&&arcReviewMeta(state,q,day).due<=day).sort((a,b)=>arcReviewMeta(state,a,day).due.localeCompare(arcReviewMeta(state,b,day).due)||arcReviewMeta(state,b,day).misses-arcReviewMeta(state,a,day).misses)}
function arcEvidence(state,q,correct,independent=true){if(q.mode==="open"||q.modelOrder||!independent)return;if(typeof dailyArcRecord==="function"&&typeof S!=="undefined"&&state===S)dailyArcRecord(q,!!correct);let rows=state.evidence[q.gid]||(state.evidence[q.gid]=[]);rows.push({level:q.level,correct:!!correct,topic:q.topic});if(rows.length>18)rows.splice(0,rows.length-18)}
function arcSuggestedLevel(state,id,base){let recent=(state.evidence[id]||[]).filter(x=>x.level===base).slice(-5);if(recent.length<4)return base;let n=recent.filter(x=>x.correct).length;return n/recent.length>=.8?Math.min(2,base+1):n/recent.length<=.4?Math.max(0,base-1):base}
function arcNextLevel(level,results){let recent=[];for(let i=results.length-1;i>=0&&results[i].level===level&&recent.length<3;i--)recent.push(results[i]);if(recent.length<3)return level;let n=recent.filter(x=>x.correct).length;return n===3?Math.min(2,level+1):n<=1?Math.max(0,level-1):level}
function arcChooseLearning(id,level,used,state,day){
 let due=arcDue(state,day).filter(q=>q.gid===id&&q.level===level);
 let list=unique([...due,...pool(id,level),...dynamicMath(id,level),...arcReasoning(id,level)],500).filter(q=>!used.some(x=>qkey(x)===qkey(q)));
 if(!list.length)return null;
 let counts={};used.forEach(q=>counts[q.topic]=(counts[q.topic]||0)+1);
 let priority=q=>(due.some(x=>qkey(x)===qkey(q))?6:due.some(x=>x.topic===q.topic)?3:0)-(counts[q.topic]||0)*2;
 list.sort((a,b)=>priority(b)-priority(a));return list[0]
}
function arcLearningRound(id,level,count,state,day){let items=[];for(let i=0;i<count;i++){let q=arcChooseLearning(id,level,items,state,day);if(!q)break;items.push(q)}return items}
function arcReasoning(id,l){
 if(id>=8)return [];
 let out=[],r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),add=(topic,prompt,answer,hint,visual)=>out.push({gid:id,level:l,topic,prompt,answer:String(answer),hint,...(visual?{visual}:{})});
 for(let i=0;i<6;i++){let a=r(2,l===0?5:10),b=r(2,10),c=r(2,l===0?5:9),n=r(12,l===0?40:200);
 if(id===0)add("Missing factors",a+" × ? = "+a*b,b,"Use the inverse operation: divide the product by the known factor.");
 if(id===1){let step=l===0?5:l===1?25:100;add("Sequences","Continue the pattern: "+n+", "+(n+step)+", "+(n+2*step)+", ?",n+3*step,"Find the difference between neighbouring terms.")}
 if(id===2)add("Multi-step problems","There are "+(a*b+c)+" counters. "+c+" are removed. The rest fill "+a+" equal boxes. How many in each box?",b,"Subtract first, then divide into equal groups.");
 if(id===3)add("Factor pairs","A rectangle has "+a*b+" squares and "+a+" equal rows. How many squares are in each row?",b,"Find the missing factor of the product.");
 if(id===4){let d=[2,3,4,5,6,8,10][r(0,6)],x=r(1,d-1);add("Fractions of quantities","If "+x+"/"+d+" of a collection is "+x*b+", how many are in the whole collection?",d*b,"Find one equal part, then multiply by the denominator.")}
 if(id===5)add("Area","A rectangle has "+a+" rows of "+b+" unit squares, each 1 cm by 1 cm. What is its area in square cm?",a*b,"Count the unit squares or multiply length by width.",["rect",b,a]);
 if(id===6){let hour=r(1,10),minute=5*r(0,9),duration=5*r(1,12),start=hour*60+minute,end=start+duration,fmt=t=>Math.floor(t/60)+":"+String(t%60).padStart(2,"0");add("Elapsed time","A journey starts at "+fmt(start)+" and ends at "+fmt(end)+". How many minutes does it take?",duration,"Count forward from the starting time to the finishing time.")}
 if(id===7){let v=[a,b,c,r(1,10)];add("Data interpretation","How many more votes does the most popular choice have than the least popular choice?",Math.max(...v)-Math.min(...v),"Find the highest and lowest bars, then subtract.",["chart",v])}
 }return out
}
const ARC_VOCAB={"Place value":"The position of a digit determines its value.","Rounding":"Replacing a number with a nearby multiple of a stated place value.","Factors":"Whole numbers that divide another whole number exactly.","Multiples":"Results of multiplying a number by whole numbers.","Factor pairs":"Two whole numbers whose product is a given number.","Missing factors":"A factor is a number multiplied by another number.","Equivalent fractions":"Fractions that represent the same amount.","Fractions of quantities":"The denominator gives the number of equal parts; the numerator tells how many parts.","Comparing fractions":"Compare how much of the same whole each fraction represents.","Perimeter":"The total distance around a shape.","Area":"The space inside a flat shape, measured in square units.","Reflection":"A mirror image across a line.","Symmetry":"Matching halves fold onto one another.","Angles":"An angle measures the turn between two rays.","Coordinates":"An ordered pair (x, y) describes a position.","Elapsed time":"Time between a start and an end.","Likelihood":"How likely an event is to happen.","Fairness":"In a two-outcome game, fairness means both outcomes have the same chance.","Bar charts":"Bars show quantities on a labelled scale.","Homophones":"Words that sound alike but have different meanings or spellings.","Plurals":"Words naming more than one thing.","Suffixes":"Letters added at the end of a word.","Prefixes":"Letters added at the start of a word.","Verb tense":"A verb form showing when something happens.","Word classes":"Groups of words with similar grammatical jobs.","Possession":"Showing that something belongs to someone or something.","Contractions":"Shortened forms of words, often using an apostrophe.","Inference and purpose":"Use clues from a text to work out meaning or why it was written.","Retrieval":"Find information stated in the text.","Evidence and written response":"Use details from the text to support your own answer.","Antonyms":"Words with opposite meanings.","Word order":"The arrangement of words in a sentence.","Paragraph sequence":"The order in which ideas are organised.","Text features":"Typical parts of a text that help it achieve its purpose."};
function arcClue(q){if(q.mode==="open")return "Read the task. Plan what you want to say before writing.";if(q.passage)return "Read the question again. Find a detail in the text that supports your answer.";if(q.mode==="order")return "Look for the first item, then check how each next item fits.";if(q.visual)return "Look closely at the labels and equal parts in the diagram. What is the question asking?";if(q.gid<8)return "Identify what you know, what you need to find and which operation will help.";return "Read the whole prompt aloud. Think about meaning and the rule before choosing."}
function arcWorked(q){
 const p=q.prompt,v=q.visual||[],n=(p.match(/\d+/g)||[]).map(Number),ans=q.answer;let calc=null,m=p.match(/^(\d+) ([+−×÷]) (\d+) = \?$/);
 if(m){let x=+m[1],y=+m[3],op=m[2],value=op==="+"?x+y:op==="−"?x-y:op==="×"?x*y:x/y;if(String(value)===ans){if(op==="×"){let tens=Math.floor(x/10)*10,ones=x%10;calc=[tens?"Partition "+x+" into "+tens+" + "+ones+".":"Use "+x+" equal groups.",tens?tens+" × "+y+" = "+tens*y+"; "+ones+" × "+y+" = "+ones*y:"Each group has "+y+".",tens?tens*y+" + "+ones*y+" = "+value:x+" × "+y+" = "+value]}else calc=["Start with "+x+".",op==="+"?"Add "+y+".":op==="−"?"Subtract "+y+".":"Share into "+y+" equal groups.",x+" "+op+" "+y+" = "+value]}}
 if(v[0]==="rect"&&q.topic==="Perimeter"&&String(2*(v[1]+v[2]))===ans)calc=["Opposite sides are equal: "+v[1]+" cm and "+v[2]+" cm.","Add all four sides: "+v[1]+" + "+v[2]+" + "+v[1]+" + "+v[2]+".","Perimeter = "+ans+" cm."];
 if(v[0]==="rect"&&q.topic==="Area"&&String(v[1]*v[2])===ans)calc=["Length and width are "+v[1]+" cm and "+v[2]+" cm.","Multiply the two dimensions.","Area = "+ans+" square cm."];
 if(q.topic==="Fractions of quantities"&&/^What is \d+\/\d+ of \d+\?/.test(p)&&String(n[0]*n[2]/n[1])===ans)calc=["Divide "+n[2]+" by "+n[1]+" to find one equal part.",n[2]+" ÷ "+n[1]+" = "+n[2]/n[1]+".","Multiply by "+n[0]+": "+ans+"."];
 if(v[0]==="chart"&&q.topic==="Bar charts"&&String(v[1].reduce((a,b)=>a+b,0))===ans)calc=["Read all four bars on the scale.",v[1].join(" + ")+".","Total = "+ans+"."];
 return calc||[arcClue(q),q.explain||q.hint,"Answer: "+ans]
}
function arcWorkedMarkup(q){return '<div class="arcWorked"><strong>Worked solution</strong><ol>'+arcWorked(q).map((s,i)=>'<li style="--step:'+i+'">'+esc(s)+'</li>').join("")+'</ol><p>Explain the method in your own words.</p></div>'}
function arcVocabMarkup(q){let v=ARC_VOCAB[q.topic];return v?'<details class="arcVocab"><summary>Word help · '+esc(q.topic)+'</summary><p>'+esc(v)+'</p><button type="button" onclick="speak(this.previousElementSibling.textContent)">Read word help</button></details>':""}

function arcWrongFeedback(q,value){
 const v=q.visual||[],n=Number(value),p=q.prompt;let m=p.match(/^(\d+) × (\d+) = \?$/);
 if(m&&Number.isFinite(n)&&n===+m[1]+ +m[2]&&String(n)!==q.answer)return "You may have added the factors. Multiplication means equal groups, not adding the two factors once.";
 if(v[0]==="rect"&&q.topic==="Perimeter"&&n===v[1]*v[2]&&String(n)!==q.answer)return "That calculation finds the area. Perimeter measures the distance around all four sides.";
 if(v[0]==="rect"&&q.topic==="Area"&&n===2*(v[1]+v[2])&&String(n)!==q.answer)return "That calculation finds the perimeter. Area counts square units inside the rectangle.";
 if(q.topic==="Comparing fractions")return "Compare the size of the equal parts as well as how many parts are shaded.";
 if(q.topic==="Fractions of quantities")return "Find the value of one equal part before multiplying or reconstructing the whole.";
 if(q.topic==="24-hour time")return "Check whether the time is before or after midday, then keep the minutes unchanged.";
 if(q.topic==="Possession")return "Identify the owner first. Check whether it is one owner or more than one, then position the apostrophe.";
 if(q.topic==="Homophones")return "Say the complete sentence aloud. Words may sound the same but have different meanings.";
 if(q.passage)return "Look for evidence in the passage rather than guessing from the answer choices.";
 return arcClue(q)
}
function arcExtensionPrompt(q){
 if(q.level!==2||q.mode==="open")return "";
 let p=q.gid<8?"Can you explain why your method works, or find a different method?":q.gid===11?"Which detail from the text supports your answer? Could another interpretation be reasonable?":"Explain the rule or meaning, then make a new example of your own.";
 return '<p class="arcExtension"><strong>Think deeper:</strong> '+esc(p)+' <span class="small">Optional · discuss or explain aloud.</span></p>'
}
