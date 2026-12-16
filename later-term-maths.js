"use strict";
// Later-term original supplementary Maths and English lessons. Existing lesson IDs remain unchanged.
const LATER_UNITS=[],LATER_LESSONS=[];
const laterQ=(q,a,b,c,i=0,why="")=>{const choices=[String(b),String(c)];const correct=i%3;choices.splice(correct,0,String(a));if(new Set(choices).size!==3)throw Error("Duplicate options: "+q);return {q,a:choices,correct,why:why||"Correct answer: "+a+"."}};
function laterUnit(id,term,s,title,rows,old=[]){
 const g={id,term,s,title,hours:"10 supplementary home-learning lessons",number:0,lessons:[]};
 rows.forEach((r,i)=>{
  if(typeof r==="string"){g.lessons.push(r);return}
  const [title,goal,example,qs,challenge,model,extension,extensionModel,readingText]=r;
  const u={id:id+"-"+(i+1),s,topic:g.title,term,termUnit:id,title,goal,lesson:goal,example,qs,challenge,model,extension,extensionModel,later:true,...(readingText?{readingText,readingQuestions:[[challenge,model],[extension,extensionModel]]}:{} )};
  g.lessons.push(u.id);LATER_LESSONS.push(u);
 });
 if(g.lessons.length!==10)throw Error("Ten lessons required: "+id);
 LATER_UNITS.push(g);
}
const calc=(title,goal,example,fn,explain)=>{const questions=Array.from({length:10},(_,i)=>{const [prompt,a,b,c]=fn(i+1);return laterQ(prompt,a,b,c,i,explain+" Answer: "+a+".")});const [q,a,b,c]=fn(13),[q2,a2,b2,c2]=fn(17);const prompt=(q,a,b,c)=>/^Which\b/i.test(q)?q+" Choose from: "+[b,a,c].join(", ")+".":q;return [title,goal,example,questions,prompt(q,a,b,c)+" Show your working.",String(a)+". "+explain,prompt(q2,a2,b2,c2)+" Explain your method and check your result.",String(a2)+". "+explain]};
const mc=(title,goal,example,items,task,model,red,redModel,reading)=>[title,goal,example,items.map((x,i)=>{const [q,a,b,c]=x.split("|");return laterQ(q,a,b,c,i,goal)}),task,model,red,redModel,reading];
const a=(title,goal,example,op,base,step,other)=>calc(title,goal,example,i=>{let x=base+i*step,y=other(i),z=op==="+"?x+y:x-y;return [x+" "+op+" "+y+" =",z,z+10,z-1]},op==="+"?"Add matching place values, exchanging when needed.":"Subtract matching place values, exchanging when needed.");
laterUnit("badd","Term 1B","Maths","Addition & subtraction",[
calc("Adding without exchanging","Add whole numbers by aligning place values.","234 + 125 = 359.",i=>{let x=200+Math.floor(i/5)*100+20+i%5,y=132,z=x+y;return [x+" + "+y+" =",z,z+10,z-1]},"Add matching place values without exchanging."),
a("Addition with exchanging","Exchange ten ones for one ten and ten tens for one hundred when needed.","478 + 365 = 843.","+",467,23,i=>286+i*11),
a("Adding four-digit numbers","Align thousands, hundreds, tens and ones.","2,486 + 1,728 = 4,214.","+",2180,137,i=>1034+i*54),
calc("Subtracting without exchanging","Subtract digits in matching place-value columns.","865 − 243 = 622.",i=>{let x=600+Math.floor(i/10)*100+80+i%10,y=140+Math.min(i%10,3),z=x-y;return [x+" − "+y+" =",z,z+10,z-1]},"Subtract matching place values without exchanging."),
a("Subtraction with exchanging","Exchange from the next place-value column when needed.","702 − 468 = 234.","−",701,101,i=>267+i*13),
a("Subtracting four-digit numbers","Use place-value columns and check by addition.","4,302 − 1,765 = 2,537.","−",4102,113,i=>1518+i*31),
calc("Missing addends","Find a missing addend using subtraction.","? + 248 = 600, so 600 − 248 = 352.",i=>{let x=500+i*47,y=135+i*12,z=x-y;return ["□ + "+y+" = "+x,z,z+10,z-10]},"Subtract the known addend from the total."),
calc("Inverse operations","Check subtraction by adding the difference and the amount subtracted.","815 − 326 = 489; 489 + 326 = 815.",i=>{let x=700+i*29,y=120+i*7,z=x-y;return ["Which total checks "+x+" − "+y+" = "+z+"? "+z+" + "+y+" =",x,x+10,x-10]},"Addition and subtraction undo each other."),
calc("Estimating calculations","Round to the nearest hundred before estimating a total.","382 + 417 ≈ 400 + 400 = 800.",i=>{let x=214+i*83,y=153+i*41,z=Math.round(x/100)*100+Math.round(y/100)*100;return ["Estimate "+x+" + "+y+" by rounding both to the nearest 100.",z,z+100,z-100]},"Round each number separately, then add."),
calc("Multi-step word problems","Identify the operations and solve them in order.","A library has 540 books, gains 125 and lends 80: 585 remain.",i=>{let x=400+i*35,y=120+i*7,z=50+i*3,k=x+y-z;return ["A library has "+x+" books, receives "+y+" and lends "+z+". How many remain?",k,k+z,k-10]},"Add the new books then subtract the books lent.")
]);
const mul=(title,goal,example,mode,n)=>calc(title,goal,example,i=>{let a=2+(i%11),b=n||3+i%9,p=a*b;if(mode==="divide")return [p+" ÷ "+b+" =",a,a+1,a+2];if(mode==="missing")return [a+" × □ = "+p,b,b+1,b+2];if(mode==="multiple")return ["Which is a multiple of "+b+"?",p,p+1,p-1];if(mode==="factor")return ["Which is a factor of "+p+"?",b,p+1,p+2];if(mode==="double")return ["Double "+(p*2),p*4,p*2,p*4+2];return [a+" × "+b+" =",p,p+b,p-b]},"Use equal groups, known facts and inverse operations.");
laterUnit("bmul","Term 1B","Maths","Multiplication & factors",[
mul("Equal groups","Multiply the number of groups by the number in each group.","4 groups of 6 = 4 × 6 = 24.","times",6),
mul("Times tables","Recall and apply multiplication facts.","7 × 8 = 56.","times",8),
mul("Commutative multiplication","Swapping factors does not change a product.","6 × 9 = 9 × 6 = 54.","times",9),
mul("Division and inverse facts","Use related multiplication facts to divide.","56 ÷ 7 = 8.","divide",7),
mul("Multiples","Recognise multiples in counting sequences.","Multiples of 6 include 6, 12 and 18.","multiple",6),
mul("Factors","Recognise whole numbers that divide exactly into another number.","4 is a factor of 20 because 4 × 5 = 20.","factor",4),
mul("Missing factors","Use division to identify an unknown factor.","8 × □ = 56, so □ = 7.","missing",0),
calc("Factor pairs","A factor pair multiplies to make a given number.","3 and 8 form a factor pair of 24.",i=>{let x=i+3,y=i%5+2,z=x*y;return ["Complete the factor pair: "+x+" × □ = "+z,y,y+1,y+2]},"Divide the product by the known factor."),
calc("Multiplying by partitioning","Split a two-digit factor into tens and ones.","23 × 4 = 20 × 4 + 3 × 4 = 92.",i=>{let x=12+i*3,y=2+i%7,z=x*y;return [x+" × "+y+" =",z,z+y,z-y]},"Multiply each part and add the products."),
calc("Multiplication word problems","Identify equal groups and multiply to find the total.","6 boxes of 14 pencils contain 84 pencils.",i=>{let x=3+i%8,y=12+i*2,z=x*y;return ["There are "+x+" packs of "+y+" cards. How many cards?",z,z+x,z-y]},"Multiply packs by cards per pack.")
]);
const parity=(title,goal,example,fn)=>calc(title,goal,example,i=>{let [q,n]=fn(i);return [q,n%2===0?"Even":"Odd",n%2===0?"Odd":"Even","Neither"]},"Even numbers have a ones digit of 0, 2, 4, 6 or 8; odd numbers have 1, 3, 5, 7 or 9.");
laterUnit("bodd","Term 1B","Maths","Odd & even",[
parity("Recognising even and odd numbers","Use the ones digit to determine parity.","27 is odd; 34 is even.",i=>["Is "+(13+i*7)+" odd or even?",13+i*7]),
parity("Odd and even in larger numbers","The ones digit determines parity even for large numbers.","5,236 is even.",i=>["Is "+(1240+i*137)+" odd or even?",1240+i*137]),
parity("Adding two even numbers","Two even numbers always add to an even number.","8 + 12 = 20.",i=>["Is "+(2*i+4)+" + "+(4*i+2)+" odd or even?",6*i+6]),
parity("Adding two odd numbers","Two odd numbers always add to an even number.","7 + 9 = 16.",i=>["Is "+(2*i+1)+" + "+(4*i+3)+" odd or even?",6*i+4]),
parity("Adding odd and even","An odd and an even number add to an odd number.","9 + 6 = 15.",i=>["Is "+(2*i+1)+" + "+(4*i+2)+" odd or even?",6*i+3]),
parity("Subtracting and parity","Same parity gives an even difference; different parity gives odd.","18 − 7 = 11.",i=>["Is "+(24+i*5)+" − "+(i*2+1)+" odd or even?",23+i*3]),
parity("Multiplying by even numbers","An even factor makes the product even.","7 × 4 = 28.",i=>["Is "+(2*i)+" × "+(i+3)+" odd or even?",2*i*(i+3)]),
parity("Multiplying odd numbers","Two odd factors give an odd product.","5 × 7 = 35.",i=>["Is "+(2*i+1)+" × "+(2*i+3)+" odd or even?",(2*i+1)*(2*i+3)]),
parity("Patterns in sequences","Adding an odd step alternates parity; adding an even step keeps parity.","4, 7, 10, 13 alternates.",i=>["Is the next term odd or even: "+i+", "+(i+3)+", "+(i+6)+", ...?",i+9]),
parity("Proving parity patterns","Use pairs of counters or algebraic reasoning to justify parity.","Two odd groups each have one unpaired counter; together they form a pair.",i=>["Predict the parity of "+(i*2+1)+" + "+(i*2+3)+" + "+(i*2+5)+".",6*i+9])
]);
const chance=(title,goal,example,mode)=>calc(title,goal,example,i=>{let r=i+1,b=i+2;if(mode==="certain")return ["A bag contains "+r+" red and "+b+" blue counters only. Chance of green?","Impossible","Certain","Even chance"];if(mode==="likely")return ["A bag has "+(b+3)+" blue and "+b+" red counters. Which colour is more likely?","Blue","Red","Equally likely"];if(mode==="equal")return ["A bag has "+r+" red and "+r+" blue counters. How do their chances compare?","Equal","Red more likely","Blue more likely"];if(mode==="fair")return ["A spinner has "+r+" equal red sectors and "+r+" equal blue sectors. Red wins for one player and blue for the other. Is it fair?","Yes, equal chances","No, red is more likely","No, blue is more likely"];if(mode==="fraction")return ["A bag has "+r+" red and "+b+" blue counters. What fraction of counters is red? (No simplifying needed.)",r+"/"+(r+b),(r+1)+"/"+(r+b),r+"/"+(r+b+1)];if(mode==="outcomes")return ["A spinner has "+(r+b)+" equal sectors numbered 1 to "+(r+b)+". How many possible numbers?",r+b,r+b+1,r+b+2];if(mode==="results")return ["A coin is tossed "+(r+b+12)+" times. Heads occurs "+(r+6)+" times. How many tails?",b+6,b+5,b+7];if(mode==="unfair")return ["A game wins on "+(r+2)+" red sectors and loses on "+r+" blue equal sectors. Is it fair?","No, winning is more likely","Yes, equally likely","No, losing is more likely"];return ["A coin landed heads "+r+" times and tails "+b+" times. How many trials were recorded?",r+b,r+b+1,r+b+2]},"Compare the number of equally likely outcomes; experimental results may vary.");
laterUnit("bprob","Term 1B","Maths","Probability",[
chance("Impossible events","Impossible events cannot happen in the stated situation.","A red-only bag cannot give a green counter.","certain"),
chance("Possible outcomes","List all outcomes of a simple chance experiment.","A numbered spinner can land on any labelled sector.","outcomes"),
chance("Likely and unlikely","Compare counts to decide which outcome is more likely.","7 blue and 2 red counters: blue is more likely.","likely"),
chance("Equal likelihood","Equal numbers of equally likely outcomes give equal chances.","A fair coin has equally likely heads and tails.","equal"),
chance("Chance as a fraction","Describe a chance using favourable outcomes over total equally likely outcomes.","3 red of 8 counters gives 3/8.","fraction"),
chance("Recording trials","Use tallies and totals to record chance experiments.","12 heads and 8 tails gives 20 tosses.","total"),
chance("Interpreting experiment results","Subtract known results from the number of trials.","20 tosses, 9 heads: 11 tails.","results"),
chance("Fair games","A fair two-outcome game gives both players equal chances.","A spinner with equal red and blue sectors is fair.","fair"),
chance("Unfair games","Unequal winning and losing sectors can make a game unfair.","Three equal red and one blue sector favour red.","unfair"),
chance("Predicting and explaining","Use theoretical chances to make predictions without claiming certainty.","More blue counters make blue more likely, not certain.","likely")
]);
const geometry=(title,goal,example,mode)=>calc(title,goal,example,i=>{let n=3+i%6;const names={3:"Triangle",4:"Quadrilateral",5:"Pentagon",6:"Hexagon",7:"Heptagon",8:"Octagon"};if(mode==="names")return ["A closed polygon has "+n+" straight sides. Name it.",names[n],names[n===8?3:n+1],names[n===3?8:n-1]];if(mode==="vertices")return ["How many vertices has a simple polygon with "+n+" sides?",n,n+1,n-1];if(mode==="right")return ["How many right angles in "+(i+1)+" separate rectangles?",4*(i+1),4*(i+1)+2,2*(i+1)];if(mode==="parallel")return ["How many pairs of opposite parallel sides in "+(i+1)+" separate rectangles?",2*(i+1),i+1,3*(i+1)];if(mode==="sort")return ["Which shape belongs to the set: exactly "+n+" sides?",names[n],names[n===8?3:n+1],names[n===3?8:n-1]];if(mode==="carroll")return ["A shape has "+n+" sides. Which Carroll heading fits?",n%2===0?"Even number of sides":"Odd number of sides",n%2===0?"Odd number of sides":"Even number of sides","No sides"];if(mode==="venn"){const shapes=[["square","In both sets"],["non-square rectangle","In both sets"],["non-square rhombus","Only 4 sides"],["right-angled triangle","Outside both"],["regular pentagon","Outside both"],["regular hexagon","Outside both"],["parallelogram with no right angles","Only 4 sides"],["trapezium with no right angles","Only 4 sides"],["equilateral triangle","Outside both"],["kite with no right angles","Only 4 sides"]];const [shape,correct]=shapes[(i-1)%shapes.length],other=["In both sets","Only 4 sides","Outside both"].filter(x=>x!==correct);return ["Where does "+(/^[aeiou]/i.test(shape)?"an ":"a ")+shape+" belong in a Venn diagram with sets ‘4 sides’ and ‘4 right angles’?",correct,...other]}if(mode==="sym")return ["How many lines of symmetry has a regular polygon with "+n+" sides?",n,n+1,n-1];if(mode==="combine"){const n=2+Math.floor((i-1)/3),mode=(i-1)%3;if(mode===0)return [n+" equal squares in one straight row share full sides. How many outer corners, ignoring points along straight edges?",4,6,8];if(mode===1)return ["A "+n+" by 2 rectangle of equal squares has one corner square removed. How many outer corners, ignoring points along straight edges?",6,4,8];return ["A row of "+n+" equal squares has one more square attached above its leftmost square. How many unit squares altogether?",n+1,n,n+2]}return ["How many right angles in "+(i+1)+" quarter turns?",i+1,i+2,i+3]},"Use the defining properties of the shape or diagram, not its orientation.");
laterUnit("bshape","Term 1B","Maths","2D shapes & sorting",[
geometry("Naming polygons","Name polygons using their number of straight sides.","A hexagon has six sides.","names"),
geometry("Counting vertices","A vertex is a corner where two sides meet.","A pentagon has five vertices.","vertices"),
geometry("Right angles","A right angle is one quarter turn.","A rectangle has four right angles.","right"),
geometry("Parallel sides","Parallel lines stay the same distance apart.","A rectangle has two pairs of opposite parallel sides.","parallel"),
geometry("Sorting by side count","Classify polygons using their properties.","A triangle has exactly three sides.","sort"),
geometry("Carroll diagrams","Use mutually exclusive headings to sort shapes.","A pentagon belongs in the odd number of sides column.","carroll"),
mc("Two-way Carroll diagrams","Sort using two properties at once.","A square has four sides and four right angles.",["A rectangle belongs in which cell?|4 sides and 4 right angles|3 sides and no right angles|5 sides and 4 right angles","A regular pentagon has which properties?|5 sides and no right angles|4 sides and 4 right angles|3 sides and 1 right angle","A right-angled triangle fits which cell?|3 sides and 1 right angle|4 sides and 4 right angles|5 sides and no right angles"],"Draw a Carroll diagram with headings four sides/not four sides and has a right angle/no right angle. Sort a square, right triangle and regular pentagon.","Square: four sides/has right angle; right triangle: not four sides/has right angle; pentagon: not four sides/no right angle.","Add a non-square rhombus with no right angles and explain its position.","Four sides/no right angle."),
geometry("Venn diagrams","Place shapes in the overlap when both properties apply.","A square has four sides and four right angles.","venn"),
geometry("Symmetry","A line of symmetry divides a shape into reflected halves.","A regular hexagon has six lines of symmetry.","sym"),
geometry("Combining shapes","Recognise the outside boundary of joined shapes.","Two equal squares sharing a full side form a rectangle.","combine")
]);
// Current-term existing skill IDs are retained, and new lessons complete each unit.
laterUnit("m6","Term 2A","Maths","2D shapes",["m6p","m6q","m6l","m6sort","m6join","m61","m62",
geometry("Regular polygons","Regular polygons have equal sides and equal angles.","A regular pentagon has five equal sides and angles.","names"),
geometry("Investigating symmetry","Count all reflection lines in a regular polygon.","A regular octagon has eight reflection lines.","sym"),
mc("Shape reasoning and classification","Explain shape membership using properties.","A square is a rectangle and a rhombus.",["Which is always a quadrilateral?|Square|Triangle|Circle","Which statement is true?|All squares are rectangles|All rectangles are squares|All polygons have four sides","A non-square rectangle has how many lines of symmetry?|2|4|0"],"Draw a square and a non-square rectangle and list two shared properties.","Four sides and four right angles; opposite sides parallel.","Explain why a square can be in both the rectangle and rhombus groups.","It has four right angles and four equal sides.")]);
const frac=(title,goal,example,mode)=>calc(title,goal,example,i=>{let d=3+i%7,n=1+i%(d-1),whole=d*(i+3);if(mode==="unit")return ["Find 1/"+d+" of "+whole,i+3,i+4,i+2];if(mode==="nonunit")return ["Find "+n+"/"+d+" of "+whole,n*(i+3),n*(i+3)+1,n*(i+3)+2];if(mode==="equiv")return ["Complete: "+n+"/"+d+" = □/"+(d*2),n*2,n*2+1,n*2+2];if(mode==="whole")return ["1/"+d+" of a number is "+(i+3)+". Find the whole.",whole,whole+d,whole-d];return ["Which fraction is larger?",(n+1)+"/"+(d+1),n+"/"+(d+1),Math.max(0,n-1)+"/"+(d+1)]},"Use equal parts of the same whole; divide by the denominator and multiply by the numerator for quantities.");
laterUnit("m7","Term 2A","Maths","Fractions",["m71","m7eq","m7compare","m7order","m72","m7part","m7whole",
frac("Unit fractions of quantities","Divide a quantity into equal groups to find a unit fraction.","1/5 of 35 = 7.","unit"),
frac("Equivalent fraction puzzles","Scale numerator and denominator by the same factor.","2/3 = 4/6.","equiv"),
frac("Fraction problem solving","Find a non-unit fraction of a quantity using two steps.","3/5 of 40 = 24.","nonunit")]);
const angle=(title,goal,example,mode)=>calc(title,goal,example,i=>{let n=[15,25,40,65,75,90,105,120,135,155][(i-1)%10];if(mode==="class")return ["Classify an angle of "+n+"°.",n<90?"Acute":n===90?"Right":"Obtuse",n<90?"Right":n===90?"Acute":"Right",n<90?"Obtuse":n===90?"Obtuse":"Acute"];let x=10+i*5;return ["An angle of "+x+"° is part of a right angle. How many degrees are missing?",90-x,90-x+5,90-x+10]},"A right angle is 90°; acute angles are smaller and obtuse angles are between 90° and 180°.");
laterUnit("m8","Term 2A","Maths","Angles",["m8turn","m81","m82","m8bench","m83","m8measure","m8draw","m8dir",
angle("Classifying measured angles","Use the measured size to classify angles.","120° is obtuse.","class"),
calc("Angle and turn challenges","Use 90° quarter turns and 360° full turns.","Three quarter turns = 270°.",i=>{let x=i;return ["How many degrees in "+x+" quarter turns?",x*90,x*90+45,x*90-45]},"Multiply the number of quarter turns by 90 degrees.")]);
const round=(title,goal,example,unit)=>calc(title,goal,example,i=>{let x=1240+i*137,z=Math.round(x/unit)*unit;return ["Round "+x+" to the nearest "+unit+".",z,z+unit,z-unit]},"Locate the two nearest multiples and choose the closer one; halfway rounds up.");
laterUnit("m9","Term 2A","Maths","Comparing, rounding & dividing",[
calc("Place value to thousands","Identify a digit's value from its place.","In 3,624 the 6 represents 600.",i=>{let digit=i%10,x=1000+digit*100+24;return ["What is the value of the hundreds digit in "+x+"?",digit*100,digit===0?10:digit*10,digit===0?100:digit]},"Hundreds digits represent multiples of 100."),
calc("Comparing whole numbers","Compare digits from left to right.","4,269 is greater than 4,196.",i=>{let x=1200+i*137;return ["Which number is greatest?",x+100,x,x-10]},"Compare the highest place-value digit first."),
calc("Ordering whole numbers","Order numbers using place value.","1,045 < 1,405 < 1,450.",i=>{let x=1000+i*129;return ["Which number is smallest?",x,x+100,x+10]},"Compare thousands, hundreds, tens and ones."),
round("Rounding to ten","Round to the nearest multiple of ten.","1,247 rounds to 1,250.",10),
round("Rounding to hundred","Round to the nearest multiple of one hundred.","1,247 rounds to 1,200.",100),
round("Rounding to thousand","Round to the nearest multiple of one thousand.","1,747 rounds to 2,000.",1000),
calc("Estimating with rounding","Estimate sums by rounding both values.","1,247 + 735 ≈ 1,200 + 700 = 1,900.",i=>{let x=1430+i*37,y=520+i*23,z=Math.round(x/100)*100+Math.round(y/100)*100;return ["Estimate "+x+" + "+y+" to the nearest hundred for each number.",z,z+100,z-100]},"Round each addend and add."),
mul("Division facts","Use multiplication to find the quotient.","72 ÷ 8 = 9.","divide",8),
calc("Dividing by partitioning","Partition a dividend into useful multiples.","84 ÷ 4 = 80 ÷ 4 + 4 ÷ 4 = 21.",i=>{let d=3+i%5,n=12+i*3;return [d*n+" ÷ "+d+" =",n,n+1,n-1]},"Split the dividend into multiples of the divisor, divide and add."),
calc("Division word problems","Share equally and use multiplication to check.","96 pencils shared among 6 groups gives 16 each.",i=>{let d=4+i%6,n=10+i*4;return [d*n+" counters are shared equally among "+d+" children. How many each?",n,n+1,n-1]},"Divide the total by the number of equal groups.")
]);
