"use strict";
// Reuse the established slide controls and accessible animation framework.
const laterPreviousSlides=earlySlides,laterPreviousMarkup=earlyMarkup;
earlySlides=function(d){
 if(!d.later)return laterPreviousSlides(d);
 const u=d.source,q=(i,tag,title)=>({type:"quiz",tag,title,q:earlyQuiz({...u.qs[i],q:u.readingText?u.readingText+"\n\n"+u.qs[i].q:u.qs[i].q})}),task=(title,tag,question,answer)=>({type:"transfer",tag,title,task:u.readingText?u.readingText+"\n\n"+question:question,answer});
 const slides=[
 {type:"intro",tag:"Welcome",title:u.title},
 {type:"laterIdea",tag:"Learn",title:"The key idea"},
 ...(u.readingText?[{type:"laterRead",tag:"Read",title:"Read the text carefully"}]:[]),
 {type:"laterModel",tag:"I do",title:"Watch the worked example",step:0},
 {type:"laterModel",tag:"I do",title:"Explain the example",step:1},
 q(0,"We do · Check","Try the first question"),
 {type:"laterDiscuss",tag:"Think · Pair · Share",title:"Explain your thinking"},
 q(1,"We do · Practise","Apply the skill"),
 task("Try it independently","You do · Green",u.challenge,u.model),
 q(2,"Check understanding","Check your answer"),
 ...(u.qs.length>=10?[q(4,"We do · Apply","Another example"),q(7,"You do · Practise","Work independently")]:u.qs.length>=5?[q(3,"We do · Apply","Another example")]:[]),
 task("Reason and explain","You do · Red",u.extension,u.extensionModel),
 {type:"earlyChecklist",tag:"Review",title:"Check your work"},
 ...(u.qs.length>=10?[q(9,"Exit ticket","One final question")]:u.qs.length>=5?[q(4,"Exit ticket","One final question")]:[]),
 {type:"finish",tag:"Ready",title:"Return to independent practice"}
 ];
 return slides;
};
const laterStyle='<style>.laterArt{background:linear-gradient(135deg,#edf7ed,#e9efff);border:1px solid #c5d9ca;border-radius:20px;padding:18px;overflow:hidden}.laterArt svg{width:100%;max-height:260px;display:block}.laterCards{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}.laterCard{border:1px solid #c4d7cc;border-radius:12px;background:#fff;padding:15px;animation:laterReveal .55s ease both;animation-delay:var(--delay,0ms)}.laterCard b{display:block;color:#22654c;font-size:.8em}.laterExample{font-size:clamp(19px,3vw,32px);line-height:1.5;white-space:pre-wrap;font-weight:700;animation:laterReveal .65s ease both}.laterRead{font-size:clamp(19px,2.7vw,27px);line-height:1.7;border-left:5px solid #73a989;background:#f2f8f2;padding:18px;border-radius:12px}.laterDot{animation:laterReveal .6s both;animation-delay:var(--delay,0ms)}@keyframes laterReveal{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){.laterArt *,.laterCard,.laterExample{animation:none!important}}</style>';
function laterArt(d){
 const u=d.source,title=d.unit,unit=u.termUnit,ink="#21453a",green="#86c6a0",gold="#f3d183",blue="#a6d4ea";
 const dots=(n,x,y,c)=>Array.from({length:n},(_,i)=>'<circle class="laterDot" style="--delay:'+i*55+'ms" cx="'+(x+(i%5)*23)+'" cy="'+(y+Math.floor(i/5)*23)+'" r="9" fill="'+c+'" stroke="'+ink+'"/>').join("");
 const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="18" font-weight="700" fill="'+ink+'">'+esc(t)+'</text>';
 const line=(x,y,X,Y)=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+ink+'" stroke-width="3"/>';
 let b="",label="";
 if(d.subject==="SPaG"){const words=u.example.split(/\s+/);return laterStyle+'<div class="laterArt"><div class="laterCards"><div class="laterCard"><b>Spot the skill</b>'+esc(u.title)+'</div><div class="laterCard" style="--delay:120ms"><b>Remember the rule</b>'+esc(u.lesson)+'</div></div><p class="laterExample">'+words.map((w,i)=>'<span class="laterCard" style="display:inline-block;padding:3px 7px;margin:3px;--delay:'+Math.min(i*65,650)+'ms">'+esc(w)+'</span>').join(" ")+'</p><p>Read the example and explain how it follows the rule.</p></div>';}
 if(unit==="bodd"){b=dots(8,95,65,green)+dots(9,370,65,gold)+txt(140,185,"8 · even")+txt(415,185,"9 · odd");label="Pair the counters. An odd number has one left over."}
 else if(unit==="bmul"){b=Array.from({length:3},(_,i)=>dots(4,90+i*160,85,[green,blue,gold][i])).join("")+txt(310,165,"3 groups of 4 = 12");label="Equal groups show a multiplication fact."}
 else if(unit==="bprob"){b='<circle cx="170" cy="105" r="75" fill="'+blue+'" stroke="'+ink+'" stroke-width="3"/><path d="M170 105 L170 30 A75 75 0 0 1 245 105 Z" fill="'+gold+'" stroke="'+ink+'"/>'+line(170,105,135,55)+txt(420,80,"More blue")+txt(420,115,"Blue is more likely");label="A spinner with a larger blue region is more likely to land on blue."}
 else if(unit==="bshape"||unit==="m6"){b='<path d="M55 160 L120 45 L185 160 Z" fill="'+gold+'" stroke="'+ink+'" stroke-width="3"/><rect x="255" y="55" width="105" height="105" fill="'+green+'" stroke="'+ink+'" stroke-width="3"/><path d="M430 105 L465 48 L535 48 L570 105 L535 162 L465 162 Z" fill="'+blue+'" stroke="'+ink+'" stroke-width="3"/>'+txt(120,194,"3 sides")+txt(308,194,"4 sides")+txt(500,194,"6 sides");label="Compare shapes by their defining properties."}
 else if(unit==="m7"){for(let j=0;j<2;j++){let n=j?6:3;for(let i=0;i<n;i++)b+='<rect class="laterDot" style="--delay:'+i*100+'ms" x="'+(80+i*480/n)+'" y="'+(35+j*85)+'" width="'+480/n+'" height="48" fill="'+(i<(j?4:2)?green:"#fff")+'" stroke="'+ink+'" stroke-width="2"/>';}b+=txt(320,205,"2/3 = 4/6");label="Equal-sized fraction bars show equivalent fractions."}
 else if(unit==="m8"){b=line(100,160,235,160)+line(100,160,170,90)+line(395,160,530,160)+line(395,160,395,55)+txt(175,192,"Acute")+txt(465,192,"Right angle");label="Angles measure the amount of turn between two rays."}
 else if(unit==="badd"||unit==="m9"){const labels=["Thousands","Hundreds","Tens","Ones"];b=labels.map((s,i)=>'<rect class="laterDot" style="--delay:'+i*100+'ms" x="'+(30+i*148)+'" y="45" width="140" height="110" rx="9" fill="'+[green,blue,gold,"#fff"][i]+'" stroke="'+ink+'"/>'+txt(100+i*148,77,s)+txt(100+i*148,127,[3,6,2,4][i])).join("")+txt(320,194,"3,624");label="Place-value columns help us organise digits and calculations."}
 else return laterStyle+'<div class="laterArt"><div class="laterCards">'+(unit==="bread"||unit==="eready"?["Read carefully","Find evidence","Explain clearly"]:unit==="bdiary"?["First person","Past tense","Personal reflection"]:["Clear viewpoint","Relevant reasons","Polite request"]).map((v,i)=>'<div class="laterCard" style="--delay:'+i*130+'ms"><b>Step '+(i+1)+'</b>'+esc(v)+'</div>').join("")+'</div></div>';
 return laterStyle+'<div class="laterArt"><svg viewBox="0 0 640 220" role="img" aria-label="'+esc(label)+'">'+b+'</svg><p>'+esc(label)+'</p></div>';
}
earlyMarkup=function(d,s,heading){
 if(!d.later)return laterPreviousMarkup(d,s,heading);
 const u=d.source;
 if(s.type==="intro")return '<p class="eyebrow">'+esc(d.term)+' · '+esc(d.unit)+' · Lesson '+d.number+'</p><h1>'+esc(u.title)+'</h1><p class="goal"><strong>Learning objective</strong><br>'+esc(u.goal)+'</p>'+laterArt(d)+'<p>Watch, think, practise and check your answers.</p>';
 if(s.type==="laterIdea")return heading+laterArt(d)+'<p class="conceptText">'+esc(u.lesson)+'</p>';
 if(s.type==="laterRead")return heading+laterStyle+'<div class="laterRead">'+esc(u.readingText)+'</div><p>Read the whole passage before answering. Look for specific details.</p>';
 if(s.type==="quiz"&&u.readingText){return null}
 if(s.type==="laterModel")return heading+laterStyle+'<div class="laterArt"><p class="laterExample">'+esc(u.example)+'</p>'+(s.step===1?'<div class="laterCard"><b>Why this works</b>'+esc(u.lesson)+'</div>':'')+'</div><p>Read the example aloud. Explain how it uses the key idea.</p>';
 if(s.type==="earlyChecklist"&&d.subject==="SPaG")return heading+'<div class="engChecklist">'+["I read the sentence carefully.","I applied the spelling, punctuation or grammar rule.","I checked meaning and accuracy.","I explained my choice."].map(x=>'<label><input type="checkbox"> '+esc(x)+'</label>').join("")+'</div>';
 if(s.type==="laterDiscuss")return heading+(u.readingText?laterStyle+'<div class="laterRead">'+esc(u.readingText)+'</div>':laterArt(d))+'<p>'+esc(u.challenge)+'</p><p>Discuss with a partner, then explain your answer in a full sentence.</p>';
 return laterPreviousMarkup(d,s,heading);
};
