"use strict";
// Fill genuinely unused printable space with useful, matched, unscored practice.
// Existing questions, response areas, assessment marks, and page references are retained.
const RESOURCE_DENSITY_DONE=new WeakSet();
const RESOURCE_EXTRA_BANK={
 "place value":[["Partition 6,308 into thousands, hundreds, tens and ones.",2,"6,000 + 300 + 8."],["Write a number between 4,720 and 4,730. Round it to the nearest hundred.",2,"Any integer 4,721–4,729; 4,700."],["Compare 5,082 and 5,208 using <, > or =.",1,"5,082 < 5,208."]],
 "numbers":[["Continue the sequence: 14, 21, 28, __, __.",1,"35, 42."],["Write a number smaller than −2 but greater than −6.",1,"−5, −4 or −3."],["Find the next square number after 25.",1,"36."]],
 "time":[["How many minutes are in 1 hour and 25 minutes?",1,"85 minutes."],["A lesson starts at 09:45 and lasts 35 minutes. When does it finish?",2,"10:20."],["Write 7:15 pm in 24-hour time.",1,"19:15."]],
 "addition":[["Calculate 436 + 287. Check using the inverse operation.",3,"723; 723 − 287 = 436."],["Calculate 802 − 368.",2,"434."],["Estimate 387 + 214 by rounding each number to the nearest hundred.",2,"400 + 200 = 600."]],
 "multiplication":[["Find the first five positive multiples of 8.",1,"8, 16, 24, 32, 40."],["List all positive factor pairs of 30.",2,"1 × 30, 2 × 15, 3 × 10, 5 × 6."],["Work out 24 × 6.",2,"144."]],
 "odd":[["Predict whether 39 + 26 is odd or even. Explain before calculating.",2,"Odd + even = odd; 65."],["Write two odd numbers whose sum is 24.",1,"E.g. 11 and 13."],["Is the product of 7 and 8 odd or even?",1,"Even; 56."]],
 "probability":[["A bag contains 2 red and 6 blue counters. Which colour is more likely to be drawn?",1,"Blue."],["Give an example of an impossible outcome when rolling a standard six-sided die.",1,"E.g. rolling 7."],["A fair coin lands heads five times. Is tails guaranteed next? Explain.",2,"No; each toss remains equally likely."]],
 "shape":[["Name a polygon with six sides and give its number of vertices.",1,"Hexagon; six."],["Sketch a quadrilateral with four right angles. Label two parallel sides.",3,"A rectangle or square with opposite sides labelled."],["Explain one property that a square and a non-square rectangle share.",2,"Four right angles, four sides, or two pairs of parallel sides."]],
 "fraction":[["Find 3/4 of 28.",2,"21."],["Complete: 2/3 = __/9.",1,"6."],["Compare 3/8 and 5/8 using <, > or =.",1,"3/8 < 5/8."]],
 "angle":[["Classify an angle of 125°.",1,"Obtuse."],["How many degrees are in three quarter turns?",1,"270°."],["Explain why two angles with equally wide openings are equal even if their arms have different lengths.",2,"An angle measures the turn/opening, not the length of its arms."]],
 "round":[["Round 2,647 to the nearest hundred.",1,"2,600."],["Share 96 counters equally among 8 groups.",2,"12 in each group."],["Compare 4,305 and 4,350.",1,"4,305 < 4,350."]],
 "diary":[["Rewrite in the first person and past tense: She discovers a tiny cave.",2,"I discovered a tiny cave."],["Write a sentence beginning 'Later that afternoon,' which shows the writer's feelings through an action.",2,"E.g. Later that afternoon, I gripped the rail with trembling hands."],["Write a reflective closing sentence for a diary about a surprising discovery.",2,"Accept a first-person reflection, e.g. I realised I was braver than I had thought."]],
 "persuasi":[["Write a polite request for a quieter reading area. Include a reason.",2,"Accept a polite request and relevant reason."],["Write a sentence using 'Furthermore' to add a second reason for a school improvement.",2,"Accept a coherent additional reason introduced by Furthermore."],["Distinguish fact from opinion: 'There are three benches.' / 'The benches are wonderful.'",1,"First: fact if verified. Second: opinion."]],
 "reading":[["Read: The door creaked. Sam froze, then tiptoed away. How might Sam feel? Give a clue.",2,"Nervous or frightened; froze or tiptoed away."],["Read: The path was slippery after the rain. What does slippery mean here?",1,"Difficult to walk on without sliding."],["Read: A tiny shoot appeared after days of rain. Predict what might happen next and explain.",2,"It may grow into a larger plant; rain supplies water."]],
 "spag":[["Correct the sentence: on tuesday we found a book",2,"On Tuesday we found a book."],["Join using because: I put on my coat. It was cold.",2,"I put on my coat because it was cold."],["Choose the correct word: The children collected their / there bags.",1,"Their."]],
 "skeleton":[["Name two functions of a skeleton.",2,"Any two: support, protection, movement."],["Which bones protect the heart and lungs?",1,"Rib cage."],["Explain how a joint helps a body move.",2,"A joint is where bones meet; movable joints allow movement."]],
 "health":[["Describe one way to reduce the spread of infection.",2,"E.g. wash hands with soap and water."],["Why should children ask a trusted adult before taking medicine?",2,"To make sure it is the correct medicine and dose and is safe."],["Explain why covering a cough with a tissue or elbow can help others.",2,"It reduces the spread of droplets."]],
 "energy":[["Name the useful output of a battery-powered fan.",1,"Movement of air."],["What causes sound when a guitar string is plucked?",1,"Vibration."],["Explain what happens to energy when a moving toy slows down.",2,"Energy transfers to surroundings, including by heating and sound; it is not destroyed."]],
 "material":[["Explain one difference between the particles in a solid and a liquid.",2,"Solid particles vibrate around fixed positions; liquid particles can move past one another."],["What is melting? Give an example.",2,"A solid changes to a liquid, e.g. ice to water."],["Why is glass useful for windows?",2,"It is usually transparent and rigid."]],
 "working scientifically":[["Name one thing to keep the same when comparing how quickly identical ice cubes melt in two locations.",1,"E.g. starting cube size or container type."],["Why repeat a measurement?",2,"To check consistency and reduce the effect of random variation."],["Explain the difference between a prediction and a result.",2,"Prediction is what you expect; a result is what you observe or measure."]]
};
function resourceExtraKey(r,p){
 const t=((p.sourceTitle||"")+" "+(p.label||"")).toLowerCase();
 const fallback=(r.title+" "+r.topic+" "+(r.collection||"")).toLowerCase();
 return resourceMatchKey(r.subject,t)||resourceMatchKey(r.subject,fallback);
}
function resourceMatchKey(subject,t){
 if(subject==="Maths"){
  if(/round|divid/.test(t))return "round";if(/place value|partition/.test(t))return "place value";if(/addition|subtract/.test(t))return "addition";if(/multiplication|multiple|factor/.test(t))return "multiplication";if(/odd|even/.test(t))return "odd";if(/probability|chance/.test(t))return "probability";if(/fraction/.test(t))return "fraction";if(/angle|turn/.test(t))return "angle";if(/shape|geometry|polygon|symmetry/.test(t))return "shape";if(/time|timetable/.test(t))return "time";if(/number system|sequence|negative|square number/.test(t))return "numbers";
 }
 if(subject==="English"){if(/diary/.test(t))return "diary";if(/persuasi/.test(t))return "persuasi";if(/spelling|punctuation|grammar|sentence skills/.test(t))return "spag";if(/reading|inference|comprehension/.test(t))return "reading";}
 if(subject==="Science"){if(/energy|sound|heat/.test(t))return "energy";if(/skeleton|bone|joint/.test(t))return "skeleton";if(/health|disease|medicine|infection/.test(t))return "health";if(/material|particle|melting|solid|liquid/.test(t))return "material";if(/working scientifically|investigat|fair test/.test(t))return "working scientifically";}
 return "";
}
function resourceExtraCandidates(r,p,index){
 const result=[],add=(q,lines,a)=>{if(q&&a)result.push({q,lines,a})};
 const original=p.items.map(q=>String(q[0]));
 // For precise lesson packs, work directly with their own taught questions and concepts.
 const lessonId=r.id.startsWith("later-worksheet-")?r.id.slice("later-worksheet-".length):null;
 const lesson=lessonId&&typeof DATA!=="undefined"?DATA.find(u=>u.id===lessonId):null;
 const qs=lesson?.qs||[];
 if(lesson){
  const k=(index*3)%qs.length,q=qs[k],next=qs[(k+1)%qs.length];
  if(q&&q.a?.length>1){
   if(r.subject==="Maths"||r.subject==="SPaG"||r.subject==="Science"){
    add("Explain your choice: "+q.q+" Options: "+q.a.join(" / ")+". Why does your answer work?",2,q.a[q.correct]+". "+(q.why||lesson.lesson));
    if(next)add("Spot the mistake: for '"+next.q+"', a pupil chose '"+next.a[(next.correct+1)%next.a.length]+"'. Correct the answer.",2,next.a[next.correct]+". "+(next.why||lesson.lesson));
   }else if(r.subject==="English"&&!lesson.readingText)add("Write your own example that demonstrates today's skill: "+lesson.title+".",3,"Accept an accurate example applying the rule: "+lesson.lesson);
  }
  if(r.subject==="SPaG")add("Write a new sentence or example using today's rule. Underline the relevant word or punctuation.",2,"Accept a correct example demonstrating "+lesson.title+". "+lesson.lesson);
 }
 // Text-based work is tied to its own source, never to an unrelated passage.
 if((r.subject==="English"||r.subject==="EAL"||r.subject==="Phonics")&&(p.readingText||lesson?.readingText||(/reading|inference|comprehension/i.test(r.topic)&&p.intro?.length>155))){
  add("Choose an important detail from the text. Write it in your own words.",2,"Accept an accurate detail supported by the printed text.");
  add("Choose a word from the text. Explain its meaning or use it in a new sentence.",2,"Accept a meaning appropriate to the context or a correctly used word.");
 }
 const key=resourceExtraKey(r,p),bank=RESOURCE_EXTRA_BANK[key]||[];
 if(!lesson||r.subject==="Maths"||r.subject==="Science"){for(let i=0;i<bank.length;i++){const [q,lines,a]=bank[(i+index)%bank.length];add(q,lines,a)}}
 if(r.subject==="Phonics"){
  add("Choose two words from this page. Say the sounds, cover the words, then write them from memory.",2,"Check the spellings against the chosen words on this page.");
  add("Underline the target sound or spelling in the two words you wrote.",1,"Check the target spelling shown in the original examples.");
 }else if(r.subject==="EAL"){
  add("Choose two words from this page. Use each in a short sentence or label a drawing.",2,"Accept two meaningful sentences or correctly labelled drawings using words from this page.");
  add("Write a question using one of today's words. Say it to a partner.",2,"Accept a meaningful question using the target vocabulary.");
 }else if(r.subject==="SPaG"&&!lesson){
  for(const [q,n,a] of RESOURCE_EXTRA_BANK.spag)add(q,n,a);
 }
 if(!r.marks&&r.subject!=="Phonics"&&r.subject!=="EAL"){
  if(r.subject==="Maths")add("Create a new question similar to one on this page. Solve it and show your method.",3,"Accept a correctly solved question testing the same skill; check the method and result.");
  else if(r.subject==="Science")add("Write one scientific question about today's topic and give a possible answer or a way to investigate it safely.",3,"Accept a relevant scientific question with an accurate answer or a safe, sensible method.");
  else add("Write one new example applying the skill from this page. Explain what makes it successful.",3,"Accept an example that follows the skill or model on this page, with a relevant explanation.");
 }
 // Distinct page-specific recall/application tasks, useful when the shared bank is exhausted.
 const anchor=p.items.find(q=>typeof q[0]==="string"&&q[0].length>8&&q[0].length<180&&!/^(?:draw|colour|cut|copy|trace|match)\b/i.test(q[0]))?.[0];
 if(anchor){
  const label="Question 1";
  const n=p.items.findIndex(q=>q[0]===anchor)+1;
  const ref="question "+n;
  if(r.subject==="Maths"){
   add("Revisit "+ref+": "+anchor+" Show a different way to check your answer.",2,"Use a suitable inverse, calculation, diagram or explanation to check the original answer.");
   add("Create a similar problem to "+ref+" using different numbers or shapes. Solve it.",3,"Accept a valid new problem and correct solution using the same mathematical skill.");
  }else if(r.subject==="Science"){
   add("Revisit "+ref+": "+anchor+" Explain the science in your own words.",2,"Accept an accurate explanation consistent with the original answer and learning objective.");
   add("Give a real-life example that helps explain your answer to "+ref+".",2,"Accept a relevant example linked accurately to the science in the question.");
  }else if(r.subject==="English"||r.subject==="SPaG"){
   add("Revisit "+ref+": "+anchor+" Explain what makes your response successful.",2,"Accept a clear explanation consistent with the original question's skill and answer guidance.");
   add("Improve one of your written responses by adding a precise word or useful detail. Write the improved version.",3,"Accept a meaningful improvement to an existing response, with accurate punctuation and grammar.");
  }else if(r.subject==="Phonics"){
   add("Choose three words from "+ref+" or its example. Read them, cover them and write them from memory.",2,"Check the chosen spellings against the source words.");
   add("Read one of the words you have practised and write a short phrase containing it.",2,"Accept an accurately spelled target word in a meaningful phrase.");
  }else if(r.subject==="EAL"){
   add("Use a word from "+ref+" to write a new short sentence. Read it aloud.",2,"Accept a meaningful sentence using the target vocabulary.");
   add("Write a short question and answer using one word you have learnt on this page.",3,"Accept a relevant question and response; allow beginner-level sentences.");
  }
 }
 return result.filter(x=>!original.includes(x.q));
}
function resourcePrepareDensity(r,doc=document){
 if(!r||RESOURCE_DENSITY_DONE.has(r)||r.marks||r.type==="Assessment"||r.pupilPdf||r.answerPdf||!Array.isArray(r.pages)||!Array.isArray(r.answers)||r.pages.length!==r.answers.length)return;
 // Do not turn adult guidance, game boards, covers or cut-out cards into worksheets.
 if(!["Worksheet pack","Knowledge organiser","Revision workbook","Holiday pack","Illustrated reading","Investigation","Puzzle","Independent project"].includes(r.type)||/adult|teacher|intervention guide/i.test(r.title))return;
 RESOURCE_DENSITY_DONE.add(r);
 const used=new Set(r.pages.flatMap(p=>(p.items||[]).map(q=>q[0]+"|shared")));let added=0;
 const measure=(kind,i)=>{let info=null;try{const c=resourceRenderPage(r,kind,i,doc,{scale:0.5,audit:x=>info=x});c.width=0;c.height=0;return info}catch{return null}};
 for(let i=0;i<r.pages.length;i++){
  const p=r.pages[i];if(["cover","contents","feedback","cards","board"].includes(p.kind)||!Array.isArray(p.items)||!p.items.length||!Array.isArray(r.answers[i]))continue;
  const before=measure("pupil",i);if(!before||before.density<1||before.limit-before.bottom<115)continue;
  const candidates=resourceExtraCandidates(r,p,i);
  let count=0;
  for(const x of candidates){
   if(count>=4||used.has(x.q+"|"+( /\b(?:this page|on this page|question \d+|your written responses|one of the words you have practised)\b/i.test(x.q)?i:"shared")))continue;
   const n=p.items.length+1;
   p.items.push([x.q,x.lines]);r.answers[i].push(n+". "+x.a);
   const after=measure("pupil",i),answer=measure("answers",i);
   if(!after||after.density<1||after.limit-after.bottom<18||!answer||answer.density<.95){p.items.pop();r.answers[i].pop();continue}
   used.add(x.q+"|"+( /\b(?:this page|on this page|question \d+|your written responses|one of the words you have practised)\b/i.test(x.q)?i:"shared"));count++;added++;
   if(after.limit-after.bottom<100)break;
  }
 }
 if(added)r.extraPracticeCount=added;
}
