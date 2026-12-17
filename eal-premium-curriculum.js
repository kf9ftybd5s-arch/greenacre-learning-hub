"use strict";
// Phase 11: fill every existing EAL collection to ten printable packs.
function expandEalAcademy2026(catalog){
 const topics=[
 {id:"school",name:"School vocabulary",level:1,words:["pencil","book","ruler","bag","desk","chair","board","eraser"],definitions:["used for writing","has pages to read","measures length","holds school things","a table for working","a seat","a surface the teacher writes on","removes pencil marks"],model:"I put my pencil in my bag.",gap:["I put my ___ in my bag to write with.","pencil"],text:"Mina arrives at school. She puts her bag under her desk. She takes out a pencil and a ruler. Her teacher asks her to open her book. Mina sits on her chair and reads.",qa:[["Where does Mina put her bag?","Under her desk."],["What two things does she take out?","A pencil and a ruler."],["Who asks Mina to open her book?","Her teacher."],["What does Mina do on her chair?","She reads."]],talk:["Can I borrow a ruler, please?","Yes. Here you are.","Ask for a different classroom item."],write:"Describe a classroom. Say where three items are and what you use one of them for."},
 {id:"food",name:"Food and drink",level:1,words:["apple","banana","bread","milk","rice","water","egg","orange"],definitions:["a round fruit that may be red or green","a long yellow fruit","food often sliced for sandwiches","a drink often white in colour","small grains cooked for meals","a clear drink","food with a shell laid by a hen","a round citrus fruit"],model:"I eat bread and drink water.",gap:["I drink ___ when I am thirsty.","water"],text:"At lunch, Arun has rice, an egg and an apple. Lina has bread and a banana. Both children drink water. After lunch, Lina puts an orange in her bag for later.",qa:[["Who has rice?","Arun."],["What fruit does Lina eat at lunch?","A banana."],["What do both children drink?","Water."],["What does Lina save for later?","An orange."]],talk:["Can I have some water, please?","Of course. Here you are.","Ask politely for a different food or drink."],write:"Plan an imaginary lunch. Name three foods and a drink, then say what you like."},
 {id:"clothes",name:"Clothes and weather",level:2,words:["shirt","trousers","hat","shoes","coat","socks","shorts","scarf"],definitions:["clothing for the upper body","clothing covering both legs","something worn on the head","footwear worn outside","outer clothing that keeps you warm","clothing worn inside shoes","clothing covering the upper legs","something worn around the neck"],model:"I wear a coat when it is cold.",gap:["I wear a ___ around my neck.","scarf"],text:"It is cool in the morning. Noah puts on a shirt, trousers, socks and shoes. He takes a coat to school. At lunchtime the sun comes out. He takes off his coat and puts on his hat.",qa:[["When is it cool?","In the morning."],["What does Noah take to school?","A coat."],["What happens at lunchtime?","The sun comes out."],["What does he put on at lunchtime?","His hat."]],talk:["What do you wear when it is cold?","I wear a coat and a scarf.","Ask what someone wears on a warm day."],write:"Describe clothes for a warm day and a cool day. Explain one choice using because."},
 {id:"travel",name:"Travel vocabulary",level:2,words:["bus","car","boat","bike","train","plane","ticket","station"],definitions:["a large road vehicle carrying passengers","a small motor vehicle","a vehicle that travels on water","a vehicle with two wheels and pedals","a vehicle running on rails","a vehicle that flies","something showing permission to travel","a place where trains stop"],model:"We travel by train to the city.",gap:["A ___ travels on rails.","train"],text:"Pim and her aunt travel to the city. First, they walk to the station. Her aunt buys two tickets. They travel by train. At the city station, they catch a bus to the museum. They return home by train.",qa:[["Where do they walk first?","To the station."],["How many tickets does her aunt buy?","Two."],["How do they reach the city?","By train."],["How do they get from the city station to the museum?","By bus."]],talk:["How do you travel to school?","I travel by bus.","Ask how to get to an imaginary museum."],write:"Plan an imaginary journey with two or more kinds of transport. Use first, next and finally."},
 {id:"weather",name:"Weather and seasons",level:2,words:["sun","cloud","rain","snow","wind","storm","hot","cold"],definitions:["the star that gives Earth light","a visible mass of tiny water droplets or ice crystals in the sky","water droplets falling from clouds","ice crystals falling from clouds","moving air","very strong or rough weather","a high temperature","a low temperature"],model:"It is cold and windy today.",gap:["Moving air is called ___.","wind"],text:"On Monday, the sky is clear and the sun shines. On Tuesday, dark clouds appear and rain falls. On Wednesday, the wind is strong. The class records the weather each morning. They notice that the weather can change from day to day.",qa:[["What shines on Monday?","The sun."],["When does rain fall?","On Tuesday."],["What is strong on Wednesday?","The wind."],["What does the class notice?","The weather can change from day to day."]],talk:["What is the weather like today?","It is cloudy and cool.","Describe imaginary weather tomorrow."],write:"Write a three-day imaginary weather diary. Use two weather words and one temperature word."},
 {id:"animals",name:"Animals and habitats",level:1,words:["fish","bird","cat","dog","frog","duck","nest","pond"],definitions:["an animal with fins that lives in water","an animal with feathers","a pet that often meows","a pet that often barks","an animal that often jumps and has moist skin","a water bird with a broad bill","a place some animals build for eggs or young","a small area of still water"],model:"A frog lives near a pond.",gap:["A bird may lay eggs in a ___.","nest"],text:"Ben visits a pond with his class. He sees a duck swimming and a fish under the water. A frog jumps onto a rock. A bird sits in a nest in a nearby tree. The children watch quietly.",qa:[["Where does Ben go?","To a pond."],["What is swimming on the water?","A duck."],["What jumps onto a rock?","A frog."],["Where is the bird?","In a nest in a tree."]],talk:["Which animal can you see?","I can see a duck.","Ask a partner where a different animal lives."],write:"Describe an imaginary pond or garden. Name three animals and say where they are."},
 {id:"home",name:"Home vocabulary",level:1,words:["bed","chair","table","door","window","kitchen","bathroom","lamp"],definitions:["furniture used for sleeping","a seat for one person","furniture with a flat top","an opening you can open or close to enter a room","an opening that lets in light, often with glass","a room for preparing food","a room for washing","an object that gives light"],model:"There is a lamp on the table.",gap:["I sleep in a ___.","bed"],text:"In an imaginary home, there is a table and a chair near the window. A lamp stands on the table. The kitchen is next to the bathroom. A bed is in the bedroom. The front door is blue.",qa:[["What is near the window?","A table and a chair."],["Where is the lamp?","On the table."],["Which room is next to the kitchen?","The bathroom."],["What colour is the front door?","Blue."]],talk:["Where is the lamp?","It is on the table.","Ask where another object is in an imaginary room."],write:"Describe an imaginary room. Use there is or there are and two position words. Do not share your address."},
 {id:"feelings",name:"Feelings and wellbeing",level:2,words:["happy","sad","angry","worried","calm","excited","tired","proud"],definitions:["feeling pleased","feeling unhappy","feeling strong annoyance","feeling concerned about something","feeling peaceful","feeling very eager or enthusiastic","needing rest","pleased about an achievement"],model:"I feel proud when I finish a difficult task.",gap:["After a long day, I may feel ___.","tired"],text:"Ella has a class presentation. At first she feels worried. Her friend listens while she practises. Ella takes her time and feels calmer. After she finishes, she feels proud of her effort. Her friend is happy for her.",qa:[["How does Ella feel at first?","Worried."],["What does her friend do?","Listens while she practises."],["How does Ella feel after she finishes?","Proud."],["Why might Ella feel proud?","She completed her presentation after practising; accept a supported inference."]],talk:["How might the character feel?","She might feel worried.","Ask how an imaginary character could get support."],write:"Write about a fictional character who feels two different emotions. Explain what happens. You do not need to share personal feelings."},
 {id:"space",name:"Earth and beyond",level:3,words:["sun","moon","star","rocket","Earth","planet","orbit","astronaut"],definitions:["the star at the centre of our solar system","Earth’s natural satellite","a huge sphere of hot glowing gas that produces light","a vehicle propelled by engines that expel exhaust","the planet we live on","a large rounded object orbiting a star","the path an object follows around another object","a person trained to travel or work in space"],model:"The Moon orbits Earth.",gap:["Earth is a ___ that orbits the Sun.","planet"],text:"A class makes a model of the Sun, Earth and Moon. The Sun is a star. Earth is a planet that orbits the Sun. The Moon orbits Earth. An astronaut may travel into space in a spacecraft launched by a rocket. The class discusses why models cannot show all the real distances accurately.",qa:[["What is the Sun?","A star."],["What does Earth orbit?","The Sun."],["What does the Moon orbit?","Earth."],["Why is the class model limited?","It cannot represent all the real distances accurately."]],talk:["What does the Moon orbit?","The Moon orbits Earth.","Ask a question about Earth or the Sun."],write:"Write a short fact file about Earth, the Sun and the Moon. Use the words star, planet and orbit accurately."},
 {id:"nature",name:"Natural world",level:3,words:["tree","flower","mountain","river","forest","waterfall","rock","lake"],definitions:["a plant with a woody trunk","the part of a plant that often has petals","a very high area of land","a natural stream of flowing water","a large area of trees","water falling from a height","a naturally occurring solid material","a large body of water surrounded by land"],model:"The river flows through the forest.",gap:["A ___ is a large area of trees.","forest"],text:"A group follows a path through a forest. Tall trees grow beside a river. The river flows over rocks and forms a waterfall. Far away, a mountain rises above a lake. The children sketch the landscape and label its features.",qa:[["Where does the group walk?","Through a forest."],["What grows beside the river?","Tall trees."],["How does the waterfall form in the text?","The river flows over rocks and drops from a height."],["What rises above the lake?","A mountain."]],talk:["What can you see in the landscape?","I can see a waterfall.","Ask where a different natural feature is."],write:"Describe a fictional natural landscape. Include three natural features, two adjectives and a sentence using flows or grows."},
 {id:"body",name:"Body and health",level:1,words:["head","hand","foot","eye","ear","nose","mouth","arm"],definitions:["the top part of the body","the part at the end of an arm","the part at the end of a leg","a body part used for seeing","a body part used for hearing","a body part used for smelling","the opening used for eating and speaking","the limb between the shoulder and hand"],model:"I use my eyes to see.",gap:["I use my ears to ___.","hear"],text:"Lina plays a listening game. She uses her ears to hear a bell. She uses her eyes to find a card. She lifts her arm and points with her hand. Then she takes a step with her foot.",qa:[["What does Lina hear?","A bell."],["What does she use to find the card?","Her eyes."],["What does she lift?","Her arm."],["What does she point with?","Her hand."]],talk:["Which body part helps you hear?","My ears help me hear.","Ask what another body part helps you do."],write:"Draw or imagine a person. Label four body parts and write two sentences about what body parts help people do."},
 {id:"numbers",name:"Numbers and quantities",level:1,words:["one","two","three","four","five","six","seven","eight"],definitions:["1","2","3","4","5","6","7","8"],model:"There are five pencils.",gap:["There are ___ pencils. (4)","four"],text:"A classroom has eight books on a shelf. Mei takes three books to a table. Five books stay on the shelf. There are two pencils and one ruler on the table. Mei gives one pencil to her partner.",qa:[["How many books are on the shelf at first?","Eight."],["How many books does Mei take?","Three."],["How many books stay on the shelf?","Five."],["How many pencils are on the table at first?","Two."]],talk:["How many books are there?","There are three books.","Ask how many objects a partner can see."],write:"Draw three groups of one to eight objects. Write a sentence saying how many objects are in each group."},
 {id:"actions",name:"Everyday actions",level:1,words:["read","write","eat","drink","run","walk","sit","sleep"],definitions:["understand written words","make letters or words on a surface","take food into your mouth","swallow a liquid","move quickly on foot","move on foot at a steady pace","rest on a seat","rest with your eyes closed"],model:"I read a book after lunch.",gap:["I ___ water when I am thirsty.","drink"],text:"Kai walks to school. He sits on a chair and reads a book. He writes a word in his notebook. At lunch, he eats rice and drinks water. After school, he runs in the park. At night, he sleeps.",qa:[["How does Kai go to school?","He walks."],["What does he read?","A book."],["What does he drink?","Water."],["When does he sleep?","At night."]],talk:["What do you do after lunch?","I read a book.","Ask a partner about an everyday action."],write:"Write four sentences about a fictional child's actions during a day. Begin each with the child's name or he/she/they."},
 {id:"positions",name:"Prepositions and positions",level:2,words:["in","on","under","next to","above","below","behind","between"],definitions:["inside","touching and supported by the top of something","beneath something","beside something","higher than something","lower than something","at the back of something","in the space separating two things"],model:"The ball is under the chair.",gap:["The book rests ___ the table top.","on"],text:"A ball is under a chair. A book is on the table. A pencil is in a box. The box is between two bags. A clock is above the door. A small plant stands next to the window.",qa:[["Where is the ball?","Under the chair."],["What is on the table?","A book."],["What is between the two bags?","The box."],["Where is the clock?","Above the door."]],talk:["Where is the pencil?","It is in the box.","Ask a partner to place an object in a different position."],write:"Draw a room with five objects. Write four sentences using four different position words."},
 {id:"directions",name:"Directions and movement",level:2,words:["left","right","up","down","straight","turn","stop","start"],definitions:["the side opposite right","the side opposite left","towards a higher place","towards a lower place","forward without turning","change direction","cease moving","begin an action"],model:"Go straight, then turn left.",gap:["When you reach the red sign, ___ moving.","stop"],text:"At the start of a classroom trail, Nita walks straight to a blue cone. She turns left and walks to a green cone. Then she turns right. At the red cone, she stops. Her partner reads the instructions aloud.",qa:[["What colour is the first cone?","Blue."],["Which way does Nita turn at the blue cone?","Left."],["Which way does she turn after the green cone?","Right."],["What does she do at the red cone?","She stops."]],talk:["How do I get to the blue cone?","Go straight.","Give two safe directions for an imaginary trail."],write:"Make a simple imaginary route on paper. Mark a start and finish. Write four directions that a partner can follow with a pencil."},
 {id:"routines",name:"Daily routines",level:2,words:["wake up","wash","dress","eat","walk","read","play","sleep"],definitions:["stop sleeping","clean using water","put on clothes","have food","move on foot","understand written words","take part in a game","rest at night"],model:"First I wake up, then I wash.",gap:["Before going to bed, I may ___ a book.","read"],text:"On a school day, Mali wakes up at seven. She washes and gets dressed. She eats breakfast and walks to school with an adult. In the afternoon, she plays with a friend. At night, she reads a book before she sleeps.",qa:[["When does Mali wake up?","At seven."],["What does she do before breakfast?","She washes and gets dressed."],["Who walks to school with her?","An adult."],["What does she do before sleeping?","She reads a book."]],talk:["What do you do first in the morning?","First, I wake up.","Ask about the next part of an imaginary routine."],write:"Describe a fictional school day using first, next, then and finally. Include four routine actions."},
 {id:"maths",name:"Maths language",level:3,words:["circle","square","triangle","rectangle","half","whole","equal","more"],definitions:["a round shape with a curved boundary and no corners","a quadrilateral with four equal sides and four right angles","a polygon with three straight sides","a quadrilateral with four right angles","one of two equal parts","all of something","the same in number, amount or value","a greater number or amount"],model:"Two equal halves make one whole.",gap:["A shape with three straight sides is a ___.","triangle"],text:"A pupil sorts shapes. A triangle has three sides. A square has four equal sides and four right angles. A rectangle has four right angles, so a square is a special rectangle. The pupil folds a paper circle into two equal parts. Each part is one half.",qa:[["How many sides does a triangle have?","Three."],["How many right angles does a square have?","Four."],["Why is a square a special rectangle?","It has four right angles, and all its sides are equal."],["What is each equal part of the folded circle called?","One half."]],talk:["How do you know this is a triangle?","It has three straight sides.","Ask a partner to explain another shape or quantity."],write:"Draw a triangle, a square and a rectangle that is not a square. Describe their properties. Explain what two equal halves make."},
 {id:"science",name:"Science language",level:3,words:["solid","liquid","gas","melt","freeze","plant","root","leaf"],definitions:["matter that usually keeps its own shape","matter that flows and takes the shape of its container","matter that spreads out to fill available space","change from solid to liquid","change from liquid to solid","a living organism such as a tree or grass","a plant part that often anchors the plant and absorbs water","a plant part that usually captures light to make food"],model:"Ice melts when it gains enough energy from its surroundings.",gap:["When liquid water changes into ice, it begins to ___.","freeze"],text:"The class observes a piece of ice in a bowl. The ice is a solid. As it gains energy from the warmer surroundings, it melts into liquid water. Later, the teacher shows a plant. Its roots absorb water and its leaves capture light.",qa:[["What state is ice?","Solid."],["What happens as the ice gains enough energy?","It melts into liquid water."],["What do the plant's roots absorb?","Water."],["Which plant parts capture light?","Leaves."]],talk:["What happens when ice melts?","It changes from a solid to a liquid.","Ask what happens when liquid water freezes."],write:"Write a short explanation of melting and freezing. Then draw a plant, label a root and a leaf, and explain their roles."}
 ];
 const term="Anytime & holidays", added=[];
 const existingIds=new Set(catalog.map(r=>r.id));
 const eal=catalog.filter(r=>r.subject==="EAL");
 const unknown=[...new Set(eal.map(r=>r.collection))].filter(c=>!topics.some(t=>t.name===c));
 if(unknown.length)throw Error("Unrecognised EAL topics: "+unknown.join(", "));
 const part=(label,pathway,intro,qs,extra={})=>({page:{kind:"activity",label,pathway,intro,items:qs.map(q=>q[3]?[q[0],q[1],0,q[3]]:[q[0],q[1]]),...extra},answers:qs.map((q,i)=>(i+1)+". "+q[2])});
 const formats=[
 ["reading","Illustrated reading","Read and understand",t=>{
 const w=t.words;return [
 part("Read · find the facts","Green","Read the short text with an adult if needed. Point to familiar words.",t.qa.slice(0,3).map(([q,a])=>[q,2,a]),{readingText:t.text,diagram:picture(t,w.slice(0,4),true)}),
 part("Read again · explain","Blue","Find evidence in the text before answering.",[[t.qa[3][0],2,t.qa[3][1]],["Find and copy two topic words or phrases from the text.",2,"Accept two target words or recognisable inflected forms appearing in the text."],["Retell two events or facts from the text in your own words.",3,"Accept two accurate details from the text."],["Write one new question about the text and its answer.",3,"Accept a relevant answerable question and an accurate answer."]],{readingText:t.text})]}],
 ["writing","Worksheet pack","Write with confidence",t=>[
 part("Plan · say it first","Green","Say your ideas to a partner. Use the word bank if needed: "+t.words.join(", ")+".",[[`Copy this model sentence: ${t.model}`,2,t.model],["Choose four useful words for your own writing.",3,"Accept four relevant words."],["Say two sentences about your planned writing, then write them.",4,"Accept two relevant understandable sentences."]]),
 part("Write · review","Red",t.write,[["Write your response in complete sentences. Try to use the topic vocabulary.",9,"Accept a meaningful response meeting the prompt. Give feedback on clarity and relevant vocabulary, not accent."],["Check capital letters, punctuation and word order. Rewrite one improved sentence.",3,"Accept a relevant revision with clear meaning."]])]],
 ["listening","Worksheet pack","Listen, point and respond",t=>{
 const w=t.words,order=[w[2],w[0],w[3],w[1]];return [
 part("Listen · identify words","Green","Adult reads answer guide aloud, one word at a time. Learner may point before writing. Keep the guide hidden.",[["Listen to four words in order. Write their picture letters.",2,`Read aloud: ${w[0]}, ${w[3]}, ${w[1]}, ${w[2]}. Correct letters: B, C, D, A.`],["Listen again. Say the words back.",2,`Adult checks understanding of ${w.slice(0,4).join(", ")}; accept understandable pronunciation.`],["Draw one word an adult says and label it.",4,"Accept a recognisable drawing with a relevant label.","drawing"]],{diagram:picture(t,order,false)}),
 part("Listen · understand a message","Blue","Adult reads the short passage in answer 1 twice. Learner listens without reading it.",[[t.qa[0][0],2,"Adult script: "+t.text+" Answer: "+t.qa[0][1]],[t.qa[1][0],2,t.qa[1][1]],[t.qa[2][0],2,t.qa[2][1]],["Say one fact you remember. Ask the adult to repeat if needed.",2,"Accept an accurate detail from the passage."]])]}],
 ["sentences","Worksheet pack","Build and improve sentences",t=>{
 const words=t.model.replace(/\.$/,"").split(" ");const jumble=[...words.slice(2),...words.slice(0,2)].map(w=>w.replace(/^[A-Z]/,c=>c.toLowerCase())).join(" / ");
 return [
 part("Build · word order","Green","Say each answer aloud first. Use spaces between words and a full stop.",[[`Complete the sentence: ${t.gap[0]}`,2,t.gap[1]],[`Put these words into the model sentence: ${jumble}`,3,t.model],["Copy the sentence, then underline one topic word or phrase.",3,t.model+" Accept an appropriate target word or phrase."]],{coach:t.model}),
 part("Extend · ask and answer","Blue","Use the topic words to make clear sentences.",[[`Write a question that matches this answer: ${t.talk[1]}`,3,"Example: "+t.talk[0]+" Accept equivalent questions."],[`Write a sentence using "${t.words[4]}".`,3,"Accept a meaningful sentence containing the word or an appropriate inflected form."],[`Write a sentence using "${t.words[6]}". Add a detail if you can.`,3,"Accept a meaningful sentence with the target word."],["Read your sentences to a partner and improve one.",2,"Accept an understandable improved sentence."]])]}],
 ["speaking","Activity cards","Talk together",t=>[
 part("Speak · conversation cards","Green","Cut apart the prompts or take turns pointing to each one. Adult or partner models the response.",[[t.talk[0],1,"Example: "+t.talk[1]],[t.talk[2],1,"Accept a relevant question or direction."],[`Explain or show the meaning of "${t.words[2]}".`,1,t.definitions[2]+"."],[`Explain or show the meaning of "${t.words[5]}".`,1,t.definitions[5]+"."],["Choose a word and ask your partner to use it in a sentence.",1,"Accept a meaningful sentence."],["Ask your partner to repeat something politely.",1,"E.g. Could you say that again, please?"]],{kind:"cards"}),
 part("Speak · record your ideas","Blue","Do the conversation aloud first. Write short notes afterwards.",[["Write one question you asked and your partner’s answer.",4,"Accept a relevant question and response."],["Explain two topic words in your own words or draw them.",4,"Accept two accurate meanings or representations."],["Write one useful phrase to remember.",2,"Accept a relevant phrase."]])]],
 ["vocabulary","Worksheet pack","Vocabulary and word meanings",t=>{
 const w=t.words,defs=t.definitions;return [
 part("Learn · match the pictures","Green","Point to each picture and say its word. Use this word bank: "+w.slice(0,4).join(", ")+".",[["Write the letter and word for each picture.",3,w.map((x,i)=>i<4?String.fromCharCode(65+i)+" — "+x:null).filter(Boolean).join("; ")],["Choose one picture. Draw and label it.",4,"Accept a relevant drawing and label.","drawing"],["Say a sentence using one picture word.",2,"Accept a meaningful sentence."]],{diagram:picture(t,w.slice(0,4),false)}),
 part("Extend · match meanings","Blue","Word bank: "+w.slice(4).join(", ")+". Match a word to each meaning.",[...defs.slice(4).map((d,i)=>[d.charAt(0).toUpperCase()+d.slice(1)+".",1,w[i+4]]),["Choose two words and write a sentence with each.",4,"Accept two understandable sentences using the target words."]])]}],
 ["puzzle","Puzzle","Word detective",t=>{
 const w=t.words;const scrambled=w.slice(0,4).map(x=>x.split(" ").map(p=>p.split("").reverse().join("")).join(" "));
 return [
 part("Puzzle · decode the words","Green","The letters in each word are reversed. Use the word bank: "+w.slice(0,4).join(", ")+". Say each word when you find it.",[...scrambled.map((x,i)=>[x,1,w[i]]),["Write a short sentence using one decoded word.",3,"Accept a meaningful sentence."]]),
 part("Puzzle · clue challenge","Blue","Use the clues to find the four other words: "+w.slice(4).join(", ")+".",[...t.definitions.slice(4).map((d,i)=>[d.charAt(0).toUpperCase()+d.slice(1)+".",1,w[i+4]]),["Invent a clue for one topic word. Ask a partner to solve it.",3,"Accept an accurate clue and matching answer."]])]}],
 ["review","Worksheet pack","Independent language review",t=>[
 part("Check · what can I remember?","Blue","Try independently. Afterwards, ask an adult to help review any unfamiliar words.",[[`Write the topic word that means: ${t.definitions[0]}.`,1,t.words[0]],[`Write the topic word that means: ${t.definitions[3]}.`,1,t.words[3]],[`Complete: ${t.gap[0]}`,2,t.gap[1]],[`Use "${t.words[5]}" in a complete sentence.`,3,"Accept a meaningful sentence."],["Say one question about this topic.",2,"Accept a relevant question."]]),
 part("Check · read and respond","Red","Read the text and answer in your own words. This is practice, not a formal proficiency test.",[...t.qa.slice(2).map(([q,a])=>[q,2,a]),["Write two sentences explaining what you have learnt about this topic.",4,"Accept two accurate, relevant statements."],["Choose one word to practise again. Write it and explain its meaning.",2,"Accept an accurate word and meaning."]],{readingText:t.text})]]
 ];
 function picture(t,order,label){
  return ["body","numbers","actions","positions","directions","routines","maths","science"].includes(t.id)?"quality-eal|"+(label?"label":"blank")+"|"+t.id+"|"+order.join(","):"lang-pics|"+(label?"label":"blank")+"|"+order.join(",");
 }
 for(const t of topics){
  const current=eal.filter(r=>r.collection===t.name);
  const need=10-current.length;
  if(need<0||need>formats.length)throw Error("Unexpected count for "+t.name+": "+current.length);
  const guide=current.find(r=>r.type==="Knowledge organiser");
  if(!guide)throw Error("Missing guide: "+t.name);
  for(const [key,type,label,build] of formats.slice(0,need)){
   const id="eal-academy-10-"+t.id+"-"+key;
   if(existingIds.has(id))throw Error("Duplicate "+id);
   const sections=build(t);
   const r={id,subject:"EAL",topic:t.name,collection:t.name,term,halfTerm:term,ealLevel:t.level,type,title:label+" · "+t.name,description:label+" using topic-specific English vocabulary and communication tasks.",objective:"Understand and use English for "+t.name.toLowerCase()+".",level:"Green / blue / red",minutes:key==="writing"?25:20,equipment:key==="speaking"?"Pencil; partner; scissors optional.":"Pencil; adult support where needed.",parentTip:"Let the child point, speak or rehearse in their home language before writing. Accept equivalent meaningful answers. Do not require personal information.",updated:"2026-12-17",premium:true,designVersion:3,guideId:guide.id,curriculum:{status:"flexible",unit:t.name,aim:"Build receptive and expressive English through familiar topics.",lessons:[],note:"Original supplementary EAL practice; choose by language confidence."},pages:sections.map(x=>x.page),answers:sections.map(x=>x.answers)};
   if(key==="listening")r.listen={words:t.words,example:t.text,mode:"eal"};
   if(r.pages.some((p,i)=>!p.items.length||p.items.length!==r.answers[i].length))throw Error("Answer mismatch "+id);
   existingIds.add(id);added.push(r);
  }
 }
 catalog.push(...added);
 for(const t of topics)if(catalog.filter(r=>r.subject==="EAL"&&r.collection===t.name).length!==10)throw Error("EAL count failed: "+t.name);
 redesignPremiumEal(catalog,topics);
 return added;
}
function redesignPremiumEal(catalog,topics){
 const examples={"school":["I write with a pencil.","I read a book.","I measure with a ruler.","I put my book in my bag.","I work at my desk.","I sit on a chair.","The teacher writes on the board.","I use a rubber (eraser) to remove pencil marks."],"food":["I eat an apple.","This banana is yellow.","I make toast with bread.","I drink milk.","We eat rice at lunch.","I drink water when I am thirsty.","There is an egg on the plate.","I peel an orange."],"clothes":["I wear a shirt.","These are my trousers.","I wear a hat on my head.","I put on my shoes.","I wear a coat when it is cold.","I wear socks inside my shoes.","I wear shorts on a warm day.","I wrap a scarf around my neck."],"travel":["I go to school by bus.","The car stops at the crossing.","The boat travels on water.","I ride my bike with a helmet.","The train travels on rails.","A plane flies in the sky.","I show my ticket before travelling.","We wait at the station."],"weather":["The sun gives us light.","A cloud is in the sky.","Rain falls from clouds.","Snow falls as ice crystals.","The wind moves the leaves.","A storm can bring strong winds.","It is hot today.","It is cold today."],"animals":["A fish swims in water.","A bird has feathers.","A cat can meow.","A dog can bark.","A frog jumps onto a rock.","A duck can swim.","A bird may lay eggs in a nest.","The pond has still water."],"home":["I sleep in a bed.","I sit on a chair.","The book is on the table.","I open the door.","Light comes through the window.","Food is prepared in the kitchen.","We wash in the bathroom.","The lamp gives us light."],"feelings":["The character feels happy.","The character feels sad.","The character feels angry.","The character feels worried.","The character feels calm.","The character feels excited.","The character feels tired.","The character feels proud."],"space":["The Sun is a star.","The Moon orbits Earth.","A star gives out light.","A rocket can launch a spacecraft.","Earth is our home planet.","A planet orbits a star.","Earth follows an orbit around the Sun.","An astronaut may work in space."],"nature":["A tree has a trunk.","A flower may have petals.","A mountain is high.","A river flows.","A forest has many trees.","Water falls over a waterfall.","A rock is a natural solid material.","A lake is surrounded by land."],"body":["My head is at the top of my body.","I hold a pencil in my hand.","I stand on one foot.","I use my eyes to see.","I use my ears to hear.","I use my nose to smell.","I use my mouth to speak.","I lift my arm to point."],"numbers":["There is one ruler.","There are two bags.","There are three books.","There are four pencils.","There are five apples.","There are six cups.","There are seven stars.","There are eight balls."],"actions":["I read a book.","I write a word.","I eat an apple.","I drink water.","I run in the park.","I walk to school.","I sit on a chair.","I sleep at night."],"positions":["The pencil is in the box.","The book is on the table.","The ball is under the chair.","The bag is next to the desk.","The clock is above the door.","The bag is below the shelf.","The ball is behind the box.","The box is between two bags."],"directions":["Turn left.","Turn right.","Move up the page.","Move down the page.","Go straight ahead.","Turn at the cone.","Stop at the red cone.","Start at the blue cone."],"routines":["I wake up in the morning.","I wash my hands.","I dress for school.","I eat breakfast.","I walk to school.","I read a book.","I play a game.","I sleep at night."],"maths":["A circle has no corners.","A square has four equal sides and four right angles.","A triangle has three straight sides.","A rectangle has four right angles.","One half is one of two equal parts.","Two halves make one whole.","Two equal groups have the same number.","Five is more than three."],"science":["Ice is a solid.","Water at room temperature is a liquid.","Water vapour is a gas.","Ice can melt into liquid water.","Liquid water can freeze into ice.","A plant is a living organism.","A root often absorbs water.","A leaf usually captures light to help make food."]};
 const term="Anytime & holidays",levels={1:"Foundations",2:"Developing confidence",3:"Extending English"};
 const pic=(t,words,labels=false)=>"eal-premium|"+(labels?"label":"blank")+"|"+t.id+"|"+words.join(",");
 const letters=words=>words.map((w,i)=>String.fromCharCode(65+i)+" — "+w).join("; ");
 const open="Accept a relevant, understandable response; discuss improvements without penalising accent.";
 const part=(label,pathway,intro,qs,extra={})=>({page:{kind:"activity",label,pathway,intro,items:qs.map(q=>q[3]?[q[0],q[1],0,q[3]]:[q[0],q[1]]),...extra},answers:qs.map((q,i)=>(i+1)+". "+q[2])});
 const frame=t=>t.level===1?"Say one short sentence at a time.":t.level===2?"Use a complete sentence and add a detail.":"Use precise vocabulary and explain your ideas.";
 const specs=[
 ["01","Picture dictionary","Knowledge organiser","See and say",t=>{
  const w=t.words;return [0,4].map((offset,i)=>part("See and say · words "+(offset+1)+"–"+(offset+4),"Green","Point to each picture. Say the word, listen to an adult if needed, then say it again.",[
   ["Copy the four words under the pictures.",3,w.slice(offset,offset+4).join(", ")+"."],
   ["Cover the labels. Point to a picture and name it.",1,"Adult checks all four words; accept pointing first."],
   ["Choose one picture. Say a sentence or show what the word means.",2,open]
  ],{diagram:pic(t,w.slice(offset,offset+4),true),coach:examples[t.id].slice(offset,offset+4).join("\n"),reflect:"I can recognise and say these four words."})).concat(t.id==="school"?[part("Extra classroom words","Blue","Learn two more useful school words. Ask an adult to model them.",[["Copy pen and teacher.",2,"pen; teacher."],["Say who helps you learn at school.",2,"A teacher."],["Say or write a sentence about a pen.",3,open]],{diagram:pic(t,["pen","teacher"],true),coach:"I write with a pen. A teacher helps me learn."})]:[])
 }],
 ["02","Match, label and spell","Worksheet pack","Recognise and recall",t=>{
  const w=t.words,a=[w[2],w[0],w[3],w[1]],b=[w[6],w[4],w[7],w[5]];
  return [part("Match the pictures","Green","Word bank: "+w.slice(0,4).join("  •  ")+". Say each word before writing it.",[
   ["Write the letter and the matching word for each picture.",4,letters(a)],
   [`Which letter shows "${w[0]}"?`,1,"B."],
   ["Choose a picture. Draw it or show its meaning and label it.",4,"Accept a recognisable representation and correct label.","drawing"]
  ],{diagram:pic(t,a),reflect:"I can match words to pictures."}),part("Label and spell","Blue","Word bank: "+w.slice(4).join("  •  ")+". Use it once, then cover it.",[
   ["Write the four picture labels.",4,letters(b)],
   [`Look, cover, write and check: ${w[4]}.`,2,w[4]+"."],
   [`Look, cover, write and check: ${w[7]}.`,2,w[7]+"."],
   ["Choose two different words and spell them from memory.",2,"Accept two correctly spelt target words."]
  ],{diagram:pic(t,b)})]
 }],
 ["03","Talk together","Activity cards","Speak and listen",t=>[
  part("Conversation cards","Green","Cut out the cards or point to one at a time. Take turns asking and answering. An adult can model first.",[
   [t.talk[0],1,"Example: "+t.talk[1]],
   [t.talk[2],1,open],
   [`Show or explain "${t.words[0]}".`,1,t.definitions[0]+"."],
   [`Show or explain "${t.words[3]}".`,1,t.definitions[3]+"."],
   [`Use "${t.words[5]}" in a sentence.`,1,open],
   ["Ask your partner to repeat something politely.",1,"Example: Could you say that again, please?"]
  ],{kind:"cards",diagram:pic(t,t.words.slice(0,4),true)}),
  part("Make a conversation","Blue","Practise aloud before writing. "+frame(t),[
   ["Write one question you asked.",3,open],
   ["Write your partner’s answer.",3,open],
   ["Choose a picture and say two things about it.",3,open],
   ["Write one phrase you want to remember.",2,open]
  ],{diagram:pic(t,t.words.slice(4),true),coach:t.talk[0]+" "+t.talk[1]})
 ]],
 ["04","Build sentences","Worksheet pack","Speak, build and write",t=>{
  const tokens=t.model.replace(/\.$/,"").split(" "),j=[...tokens.slice(2),...tokens.slice(0,2)].map((w,i)=>w==="I"||["Earth","Moon","Sun"].includes(w)?w:w.replace(/^[A-Z]/,c=>c.toLowerCase())).join(" / ");
  return [part("Model and build","Green","Say the model aloud. Notice the capital letter, spaces and full stop.",[
   ["Copy the model sentence.",2,t.model],
   ["Complete: "+t.gap[0],2,t.gap[1]+"."],
   ["Put these words in a sensible order: "+j,3,"Example: "+t.model+" Accept any grammatically correct equivalent using the words."]
  ],{diagram:pic(t,t.words.slice(0,4),true),coach:t.model}),part("Add your own ideas","Blue",frame(t),[
   [`Write a sentence using "${t.words[4]}".`,3,open],
   [`Write a sentence using "${t.words[6]}".`,3,open],
   ["Write a question that matches this answer: "+t.talk[1],3,"Example: "+t.talk[0]],
   ["Read your sentences to a partner. Improve one.",3,open]
  ],{diagram:pic(t,t.words.slice(4),true),coach:t.talk[0]+" "+t.talk[1]})]
 }],
 ["05","Listen and understand","Worksheet pack","Listen and respond",t=>{
  const w=t.words,a=[w[2],w[0],w[3],w[1]],b=[w[6],w[4],w[7],w[5]];
  return [part("Listen and point","Green","Adult: read the words from the answer guide. Keep the guide hidden. The learner can point before writing.",[
   ["Listen to four words. Write their picture letters in order.",2,`Read aloud: ${w[0]}, ${w[3]}, ${w[1]}, ${w[2]}. Answers: B, C, D, A.`],
   ["Listen again. Say each word back.",2,"Adult checks recognition and understandable pronunciation."],
   ["Listen to one word of your adult’s choice. Draw or act it out, then label it.",4,"Accept a relevant drawing or action and label.","drawing"]
  ],{diagram:pic(t,a)}),part("Listen and remember","Blue","Adult: read the four words for question 1, then the passage in answer 2 twice. Learner: listen without looking at the guide.",[
   ["Write the letters for the four words you hear.",2,`Read aloud: ${w[5]}, ${w[7]}, ${w[4]}, ${w[6]}. Answers: D, C, B, A.`],
   [t.qa[0][0],2,"Adult reads: "+t.text+" Answer: "+t.qa[0][1]],
   [t.qa[1][0],2,t.qa[1][1]],
   [t.qa[2][0],2,t.qa[2][1]]
  ],{diagram:pic(t,b)})]
 }],
 ["06","Read and understand","Illustrated reading","Read and retrieve",t=>[
  part("Read with picture support","Green","Look at the pictures and read the passage. Ask an adult for help with unfamiliar words.",t.qa.slice(0,2).map(([q,a])=>[q,2,a]),{diagram:pic(t,t.words.slice(0,4),true),readingText:t.text}),
  part("Read again and respond","Blue","Read the passage again. Find the evidence before answering.",[
   ...t.qa.slice(2).map(([q,a])=>[q,2,a]),
   ["Copy two target words or phrases from the text.",2,"Accept two target words or inflected forms found in the passage."],
   ["Retell two facts or events from the passage.",3,"Accept two accurate details from the passage."]
  ],{readingText:t.text,reflect:"I can find answers in a text."})
 ]],
 ["07","Play with words","Puzzle","Recall and explore",t=>{
  const w=t.words,a=[w[2],w[0],w[3],w[1]],b=[w[1],w[3],w[0],w[2]];
  return [part("Picture bingo · board A","Green","Adult calls the four words in random order. Cover the matching picture. First to cover two pictures in one row or column says Bingo! Swap boards and play again. Ties are allowed.",[
   ["Write the words for any two pictures after playing.",2,"Accept two correct picture labels."],
   ["Say a sentence about one of the pictures.",2,open]
   ],{diagram:pic(t,a).replace("|blank|","|grid|")}),part("Picture bingo · board B","Green","Play with a partner using board A, or use this board for a second round. Adult calls the same four words in random order.",[
   ["Write the words for any two pictures after playing.",2,"Accept two correct picture labels."],
   ["Choose a word. Give a clue for your partner to guess.",2,"Accept an accurate clue."]
   ],{diagram:pic(t,b).replace("|blank|","|grid|")}),part("Word detective","Blue","Match the definitions to this word bank: "+w.slice(4).join("  •  ")+".",[
   ...t.definitions.slice(4).map((d,i)=>[d.charAt(0).toUpperCase()+d.slice(1)+".",1,w[i+4]+"."]),
   ["Invent a clue for a different word.",3,"Accept an accurate clue with the matching answer."],
   ["Cover the word bank. Write two more topic words from memory.",3,"Accept two accurately spelt target words."],
   ["Write a sentence using one word you found.",3,open]
  ])]
 }],
 ["08","Write with confidence","Worksheet pack","Plan, write and edit",t=>[
  part("Plan and rehearse","Green","Use the picture bank. Say your ideas before writing. "+frame(t),[
   ["Copy the model sentence.",2,t.model],
   ["Write four words or phrases you want to use.",3,"Accept four relevant words or phrases."],
   ["Say two sentences to a partner and write them.",4,open]
  ],{diagram:pic(t,t.words.slice(0,4),true),coach:t.model}),part("Write and improve","Red",t.write,[
   ["Write your response. Use the vocabulary you practised.",14,"Accept a relevant response meeting the prompt; for beginners accept short meaningful sentences."],
   ["Reread your work. Check capital letters, full stops and meaning. Rewrite one improved sentence.",3,open]
  ],{reflect:"I can write a clear message using topic words."})
 ]],
 ["09","My independent project","Independent project","Apply your English",t=>[
  part("Create a mini poster","Blue","Make an original poster about "+t.name.toLowerCase()+". Use pictures, labels and short explanations. You may invent a scene; no personal details are needed.",[
   ["Draw four pictures or symbols that show four target words. Label each one.",15,"Accept four relevant pictures or symbols with accurate labels.","drawing"],
   ["Write one sentence explaining a picture.",2,open]
  ],{coach:t.model}),part("Present your work","Red","Use your poster to talk to an adult or partner. "+frame(t),[
   ["Write three short facts, instructions or sentences about your poster.",9,"Accept three relevant, accurate statements or instructions."],
   ["Write one question your partner could answer using the poster.",3,"Accept a relevant answerable question."],
   ["What can you now say in English that you could not say before?",3,"Accept a meaningful reflection."]
  ])]
 ],
 ["10","My end-of-topic check","Worksheet pack","Review and celebrate",t=>{
  const w=t.words,a=[w[3],w[1],w[0],w[2]];
  return [part("Check · recognise and say","Blue","Try without the dictionary first. This is an informal confidence check, not a formal language assessment.",[
   ["Write or say the four picture words.",3,letters(a)],
   ["Listen to a word from your adult and point to its picture.",1,`Adult says "${w[1]}". Correct picture: B.`],
   [`What does "${w[4]}" mean?`,2,t.definitions[4]+"."],
   [`What does "${w[7]}" mean?`,2,t.definitions[7]+"."],
   ["Complete: "+t.gap[0],2,t.gap[1]+"."]
  ],{diagram:pic(t,a)}),part("Check · read, respond and reflect","Red","Read the passage. Ask an adult to note any skills you want to practise again.",[
   [t.qa[0][0],2,t.qa[0][1]],
   [t.qa[3][0],2,t.qa[3][1]],
   ["Write two new sentences using different topic words.",4,open],
   ["Choose one skill to practise again: see, say, listen, read or write.",2,"Accept the learner’s own choice; revisit the matching resource."]
  ],{readingText:t.text,reflect:"I am ready to revisit any words or skills I found difficult."})]
 }]
 ];
 const originalIds=new Set(catalog.filter(r=>r.subject==="EAL").map(r=>r.id));
 const result=[];
 for(const t of topics){
  const existing=catalog.filter(r=>r.subject==="EAL"&&r.collection===t.name);
  if(existing.length!==10)throw Error("Expected ten EAL resources: "+t.name);
  const choose=(patterns)=>{for(const pred of patterns){const r=existing.find(x=>!used.has(x.id)&&pred(x));if(r){used.add(r.id);return r}}return null};
  const used=new Set(), slots=[];
  const has=s=>r=>r.id.endsWith(s),prefix=s=>r=>r.id.startsWith(s),type=s=>r=>r.type===s;
  const preferred=[
   [prefix("quality-eal-guide-"),prefix("language-eal-guide-"),type("Knowledge organiser")],
   [has("-vocabulary"),prefix("language-eal-"),prefix("quality-eal-"),type("Worksheet pack")],
   [has("-speaking"),prefix("cards-"),type("Activity cards")],
   [has("-sentences"),prefix("depth-eal-workbook-"),type("Worksheet pack")],
   [has("-listening")],
   [has("-reading"),type("Illustrated reading")],
   [prefix("depth-eal-game-"),has("-puzzle"),type("Puzzle")],
   [has("-writing")],
   [type("Independent project")],
   [has("-review"),prefix("depth-placement-")]
  ];
  for(let i of [0,5,7,4,6,9,2,3,1,8])slots[i]=choose(preferred[i]);
  for(let i=0;i<10;i++)if(!slots[i])slots[i]=choose([()=>true]);
  const guideId=slots[0].id;
  for(let i=0;i<specs.length;i++){
   const [num,label,type,skill,build]=specs[i],old=slots[i],sections=build(t);
   const record={id:old.id,subject:"EAL",topic:t.name,collection:t.name,term,halfTerm:term,ealLevel:t.level,ealSequence:i+1,ealPremium:true,ealSkill:skill,ealLevelName:levels[t.level],ealTopicId:t.id,title:num+" · "+label+" · "+t.name,type,level:"Green / blue / red",description:skill+" through "+t.name.toLowerCase()+" with picture support, oral rehearsal and clear next steps.",objective:"Use English vocabulary and communication skills for "+t.name.toLowerCase()+".",minutes:i===8?30:20,equipment:i===2?"Pencil; adult or partner; scissors optional.":"Pencil and paper; adult or partner where needed.",parentTip:"Let the learner point, say or rehearse first. Accept meaningful equivalent answers; model clearer English gently. Do not require personal details.",updated:"2026-12-17",premium:true,designVersion:4,curriculum:{status:"flexible",unit:t.name,aim:skill,lessons:[],note:"Original supplementary EAL learning; choose by language readiness."},pages:sections.map(s=>s.page),answers:sections.map(s=>s.answers)};
   if(i!==0)record.guideId=guideId;
   if(i===0||i===4||i===5)record.listen={words:t.words,example:i===0?t.model:t.text,mode:"eal"};
   const index=catalog.indexOf(old);if(index<0)throw Error("Lost EAL ID");catalog[index]=record;result.push(record);
  }
 }
 if(result.length!==180||result.some(r=>r.pages.length!==r.answers.length||r.pages.some((p,i)=>p.items.length!==r.answers[i].length))||result.some(r=>!originalIds.has(r.id)))throw Error("EAL redesign validation failed");
 return result;
}
expandEalAcademy2026(RESOURCE_CATALOG);
