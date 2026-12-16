"use strict";
/* Resource library: printable packs are generated locally, or supplied as approved static PDFs. */
const RESOURCE_TERMS=[["Term 1A","First half · revise"],["Term 1B","Second half · revise"],["Term 2A","Preparation · practise"],["Term 2B","Confirmed units · learn"],["Term 1 overview","Combined revision"],["Anytime & holidays","Extra practice"]];
const RESOURCE_SUBJECTS=[["Maths","calculator","maths"],["English","book","english"],["Science","science","science"],["Phonics","pencil","practice"],["EAL","globe","progress"]];
function resourceEsc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function resourceFile(r,kind){const f=r[kind==="answers"?"answerPdf":"pupilPdf"];return typeof f==="string"&&/^resources\/pdfs\/[a-zA-Z0-9_-]+\.pdf$/.test(f)?f:""}
function resourceAvailable(r,kind){return !!resourceFile(r,kind)||(kind==="answers"?Array.isArray(r.answers)&&r.answers.length>0:Array.isArray(r.pages)&&r.pages.length>0)}
function resourceFilename(r,kind){return "greenacre-"+r.id+(kind==="answers"?(r.marks?"-marking-scheme":"-answers"):(r.marks?"-assessment-paper":"-pupil-pack"))+".pdf"}
function resourceMatches(r,f){
 return (!f.subject||r.subject===f.subject)&&(!f.topic||r.topic===f.topic)&&(!f.term||r.halfTerm===f.term||r.term===f.term)&&(!f.level||r.level===f.level)&&(!f.type||r.type===f.type)&&(!f.search||[r.title,r.description,r.subject,r.topic,r.term,r.halfTerm,r.level,r.type].join(" ").toLowerCase().includes(f.search.trim().toLowerCase()));
}
function resourceOptions(values,label){return '<option value="">'+resourceEsc(label)+'</option>'+[...new Set(values.filter(Boolean))].sort().map(v=>'<option value="'+resourceEsc(v)+'">'+resourceEsc(v)+'</option>').join("")}
function resourceLibraryPage(){
 const featured=RESOURCE_CATALOG.filter(r=>r.featured);
 const termShelf='<section class="section resourceTermShelf"><h2>Choose a term</h2><p class="muted">Choose your term first, then a subject. You can also browse all terms or find extra practice.</p><div class="resourceTermGrid">'+RESOURCE_TERMS.map(([term,sub],i)=>'<button type="button" class="resourceTerm termTone-'+(i+1)+'" data-resource-term="'+resourceEsc(term)+'" aria-pressed="false"><strong>'+resourceEsc(term)+'</strong><small>'+resourceEsc(sub)+'</small><span>'+RESOURCE_CATALOG.filter(r=>r.halfTerm===term).length+' resources</span></button>').join("")+'</div><button type="button" class="alt resourceAllTerms" id="resourceAllTerms">Browse all terms</button></section>';
 const summary='<section class="card resourceFeatured"><h2>Start here</h2><p>Choose a structured revision workbook, a practice assessment or an optional holiday pack.</p><div class="resourceQuickGrid">'+[["Revision workbook","book","Revision workbooks"],["Assessment","assessment","Practice assessments"],["Worksheet pack","pencil","Topic worksheets"]].map(([type,icon,label])=>'<button type="button" class="alt resourceQuick" data-resource-type-shortcut="'+type+'">'+hubIcon(icon,"medium")+'<span><strong>'+label+'</strong><small>'+RESOURCE_CATALOG.filter(r=>r.type===type).length+' available</small></span></button>').join("")+'</div><div class="resourcePathways"><span><b>Green</b> · Build confidence</span><span><b>Blue</b> · Apply independently</span><span><b>Red</b> · Reason and challenge</span></div></section>';
 return '<div class="resourceLibrary"><a href="#home">← Home</a><section class="hero resourceHero"><div><p class="eyebrow">Year 4 · Independent learning</p><h1>Learning Resources</h1><p>Choose a printable worksheet, revision workbook or practice assessment. Complete it on paper and check your learning afterwards.</p></div>'+hubIcon("book","hero")+'</section>'+termShelf+summary+'<section aria-labelledby="resourceSubjectsHeading" class="section"><h2 id="resourceSubjectsHeading">Choose a subject</h2><div class="resourceSubjects">'+RESOURCE_SUBJECTS.map(([s,icon,tone])=>'<button type="button" class="resourceSubject homeTone-'+tone+'" data-resource-subject="'+resourceEsc(s)+'" aria-pressed="false">'+hubIcon(icon,"large")+'<span><strong>'+s+'</strong><small data-resource-subject-count>'+RESOURCE_CATALOG.filter(r=>r.subject===s).length+' resource'+(RESOURCE_CATALOG.filter(r=>r.subject===s).length===1?"":"s")+'</small></span></button>').join("")+'</div></section><section class="card resourceFilters" aria-label="Filter resources"><div class="resourceFilterTitle"><h2>Find a resource</h2><button type="button" class="alt" id="resourceReset">Clear filters</button></div><label for="resourceSearch">Search topics or titles</label><input type="search" id="resourceSearch" placeholder="e.g. geometry or reading" autocomplete="off"><div class="resourceFilterGrid">'+[["Subject","subject",RESOURCE_SUBJECTS.map(x=>x[0])],["Topic","topic",RESOURCE_CATALOG.map(r=>r.topic)],["Term","term",RESOURCE_TERMS.map(x=>x[0])],["Difficulty","level",RESOURCE_CATALOG.map(r=>r.level)],["Resource type","type",RESOURCE_CATALOG.map(r=>r.type)]].map(([label,key,values])=>'<label>'+label+'<select id="resourceFilter-'+key+'">'+resourceOptions(values,label==="Difficulty"?"All levels":label==="Resource type"?"All resource types":"All "+label.toLowerCase()+"s")+'</select></label>').join("")+'</div></section><p class="muted resourceHelp">These original revision resources revisit selected Stage 4 skills and provide Phonics and EAL support. Print in black and white. Parents: keep the marking scheme separate until an assessment is finished. These are home practice assessments, not official Cambridge papers.</p><section class="card resourceParentGuide"><h2>For parents and carers</h2><p>Choose a subject or resource type. Download the pupil PDF, open it and print it on A4 paper in black and white. Download the separate answers or marking scheme to review afterwards. For assessments, give the child the stated time and encourage independent work; keep the answers out of sight.</p><div class="resourceFileActions"><button type="button" class="alt" data-resource-type-shortcut="Worksheet pack">Worksheets</button><button type="button" class="alt" data-resource-type-shortcut="Revision workbook">Revision workbooks</button><button type="button" class="alt" data-resource-type-shortcut="Assessment">Assessments</button></div></section><p id="resourceCount" role="status" aria-live="polite"></p><div class="resourceSort"><label for="resourceSort">Sort resources</label><select id="resourceSort"><option value="featured">Featured first</option><option value="recent">Recently updated</option><option value="title">Title A–Z</option><option value="subject">Subject</option></select></div><div class="resourceGrid" id="resourceResults"></div><section class="card resourceFuture"><h2>More resources will be added</h2><p>Find topic worksheets, combined revision workbooks and practice assessments here. More topics and holiday learning packs can be added throughout the year.</p><a class="btn alt" href="#lessons">Back to my lessons</a></section></div>';
}
function resourceCard(r){
 const s=RESOURCE_SUBJECTS.find(x=>x[0]===r.subject)||RESOURCE_SUBJECTS[0],pupilCount=r.pupilPages||r.pages?.length,answerCount=r.answerPages||r.answers?.length;
 const controls=(kind,label,count)=>!resourceAvailable(r,kind)?"":'<div class="resourceFileRow"><div><strong>'+label+'</strong><small>'+(count?count+' page'+(count===1?"":"s")+" · ":"")+'PDF</small></div><div class="resourceFileActions"><button type="button" class="alt" data-resource-action="preview" data-resource-kind="'+kind+'">Preview</button><button type="button" data-resource-action="download" data-resource-kind="'+kind+'">'+hubIcon("download","small")+' Download</button></div></div>';
 return '<article class="card resourceCard" data-resource-id="'+resourceEsc(r.id)+'"><div class="resourceCardTop homeTone-'+s[2]+'">'+hubIcon(s[1],"large")+'<div><p class="eyebrow">'+resourceEsc(r.subject)+' · '+resourceEsc(r.topic)+'</p><h2>'+resourceEsc(r.title)+'</h2></div></div><div class="resourceCardBody"><button type="button" class="resourcePaperPreview" data-resource-action="preview" data-resource-kind="pupil" aria-label="Preview pupil pack"><span class="resourceThumb" data-resource-thumb aria-hidden="true"></span><span><strong>Look inside</strong><small>Preview the real printable pages before downloading</small></span></button><p>'+resourceEsc(r.description)+'</p><div class="resourceTags"><span>'+resourceEsc(r.halfTerm||r.term)+'</span><span>'+resourceEsc(r.level)+'</span><span>'+resourceEsc(r.type)+'</span><span>'+resourceEsc(r.minutes>90?Math.round(r.minutes/60*10)/10+' hours total':r.minutes+' min')+'</span>'+(r.marks?'<span>'+r.marks+' marks</span>':'')+'</div>'+(r.provisional?'<p class="resourcePreviewLabel">Preparation / revision · curriculum placement provisional</p>':'')+(r.featured?'<p class="resourceFeaturedLabel">Recommended starting point</p>':'')+(r.sourcePacks?'<p class="resourceCombinedNote">Includes '+r.sourcePacks.length+' individual topic packs. Print this workbook or the separate worksheets, not both.</p>':'')+'<details class="resourceParentDetails"><summary>Learning objectives and parent guidance</summary><p><strong>Learning aim:</strong> '+resourceEsc(r.objective||r.description)+'</p><p><strong>Equipment:</strong> '+resourceEsc(r.equipment||"Pencil and paper.")+'</p><p><strong>Parent tip:</strong> '+resourceEsc(r.parentTip||"Encourage independent practice.")+'</p></details>'+controls("pupil",r.marks?"Assessment paper":"Pupil pack",pupilCount)+controls("answers",r.marks?"Marking scheme":"Answer booklet",answerCount)+'<p class="muted resourceAnswerNote">'+(r.marks?"Parents: keep the marking scheme separate until the assessment is finished.":"Check the answers after you have tried the activities.")+'</p><p class="resourceStatus" role="status" aria-live="polite"></p><div class="resourcePreview" hidden></div></div></article>';
}
/* A4 page layout. The same rendered pages are used for preview and PDF export. */
function resourceRenderPage(r,kind,index,doc=document,opts={}){
 const W=620,H=877,M=39,limit=H-53,scale=opts.scale||2;
 const canvas=doc.createElement("canvas");canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
 const ctx=canvas.getContext("2d");if(!ctx)throw Error("Printable page rendering unavailable");
 const fontStack='"Comic Sans MS","Comic Sans","Chalkboard SE","Chalkboard","Comic Neue","Arial Rounded MT Bold",Arial,sans-serif';
 const answer=kind==="answers",p=r.pages?.[index],total=answer?r.answers.length:r.pages.length;
 if(!p)throw Error("Worksheet page is missing");
 const accent=({Maths:"#315d85",English:"#72528d",Science:"#357359",Phonics:"#a05b34",EAL:"#37777b"})[r.subject]||"#357359";
 const tint=answer?"#f1f2f2":({Green:"#e7f1e8",Blue:"#e6eef6",Red:"#f8e9e8"})[p.pathway]||"#eef2f1";
 function attempt(density){
  ctx.setTransform(scale,0,0,scale,0,0);ctx.fillStyle="#fff";ctx.fillRect(0,0,W,H);ctx.textAlign="left";
  let y=M;
  function font(size,bold){ctx.font=(bold?"bold ":"")+(size*density)+"px "+fontStack}
  function line(text,x,baseline,size,bold=false,color="#202020"){font(size,bold);ctx.fillStyle=color;ctx.fillText(text,x,baseline)}
  function wrap(text,size,bold=false,width=W-2*M){
   font(size,bold);const rows=[];
   for(const para of String(text??"").split("\n")){let row="";for(const word of para.trim().split(/\s+/)){if(!word)continue;const next=row?row+" "+word:word;if(row&&ctx.measureText(next).width>width){rows.push(row);row=word}else row=next}rows.push(row)}
   return rows;
  }
  function paragraph(text,size=14,bold=false,gap=9,indent=0,color="#202020"){
   const rows=wrap(text,size,bold,W-2*M-indent);
   for(const row of rows){line(row,M+indent,y+size*density,size,bold,color);y+=size*1.38*density}y+=gap*density;
  }
  function rule(x1,x2,yy){ctx.strokeStyle="#a0a0a0";ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x1,yy);ctx.lineTo(x2,yy);ctx.stroke()}
  ctx.fillStyle=accent;ctx.fillRect(M,22,W-2*M,4);
  paragraph("GREENACRE LEARNING HUB  |  YEAR 4  |  "+(r.halfTerm||r.term||"").toUpperCase(),10,true,7,0,accent);
  paragraph(p.sourceTitle||r.title,23,true,5);
  const sub=r.subject+" · "+(answer?(r.marks?"Marking scheme":"Answer guidance"):(p.sourceLabel||p.label));
  const subRows=wrap(sub,14,true,W-2*M-10);
  ctx.fillStyle=tint;ctx.fillRect(M-4,y-2,W-2*M+8,subRows.length*14*1.38*density+7*density);
  paragraph(sub,14,true,9,7);
  if(!answer){line("Name: __________________________",M,y+13*density,13);line("Date: ______________",W-M-165,y+13*density,13);y+=25*density;}
  rule(M,W-M,y);y+=12*density;
  if(r.marks)paragraph("Total: "+r.marks+" marks · "+r.minutes+" minutes · "+(answer?"Parent marking copy":"Independent practice"),12,true,7,0,accent);
  if(answer){
   paragraph(r.marks?"Award marks as shown. Accept equivalent correct answers. Keep this copy separate from the pupil paper.":"Check your learning after attempting the pupil pack. Accept equivalent correct explanations and drawings.",12,false,10);
   paragraph(p.sourceLabel||p.label,16,true,8,0,accent);
   for(const text of r.answers[index]){const row=String(text);paragraph(row,14,false,11)}
   if(r.marks){
    paragraph("Section total: _____ / "+p.items.reduce((s,q)=>s+q[2],0),13,true,7);
    if(index===total-1){paragraph("Overall score: _____ / "+r.marks,13,true,6);paragraph("Topic review: "+r.pages.map(p=>p.label.replace(/^Section [A-Z] · /,"")+" _____ / "+p.items.reduce((n,q)=>n+q[2],0)).join("  |  "),11,false,5);paragraph("Next step: revisit the topics where marks were missed.",11,false,5)}
   }
  }else{
   if(p.intro){
    const rows=wrap(p.intro,14,false,W-2*M-14);
    const ih=rows.length*14*1.38*density+5*density;
    ctx.fillStyle=accent;ctx.fillRect(M,y,3,ih);
    paragraph(p.intro,14,false,11,12);
   }
   if(p.diagram){y+=resourceDrawModel(ctx,p.diagram,M,y,W-2*M)+9*density;}
   for(let i=0;i<p.items.length;i++){
    const [question,lines,marks,format]=p.items[i],n=Math.max(1,Math.min(16,Number(lines)||1));
    ctx.fillStyle=tint;ctx.fillRect(M,y+1,20*density,19*density);
    line(String(i+1),M+4*density,y+14*density,12,true,accent);
    paragraph(question+(marks?" ["+marks+"]":""),14.5,true,5,27);
    if(format||/^Draw\b/i.test(question)){
     const mode=format||"drawing",height=mode==="venn"?Math.max(142,n*20*density):mode==="carroll"?Math.max(112,n*20*density):mode==="investigation"?Math.max(100,n*19*density):n*20*density;
     resourceDrawAnswerArea(ctx,mode,M+27,y,W-2*M-27,height);y+=height+9*density;
    }else{
     for(let j=0;j<n;j++){y+=20*density;rule(M+27,W-M-3,y)}y+=9*density;
    }
   }
  }
  if(!answer&&r.marks){paragraph("Section total: _____ / "+p.items.reduce((s,q)=>s+q[2],0),12,true,4);if(index===total-1)paragraph("Overall score: _____ / "+r.marks,12,true,4)}
  if(y>limit)return false;
  rule(M,W-M,H-43);
  line(answer?(r.marks?"Marking scheme":"Answer booklet"):(r.type==="Revision workbook"?"Revision workbook":r.marks?"Practice assessment":"Independent practice"),M,H-25,10,false,accent);
  const foot="Page "+(index+1)+" of "+total;font(10,false);line(foot,W-M-ctx.measureText(foot).width,H-25,10);
  if(opts.audit)opts.audit({density,bottom:y,limit});
  return true;
 }
 for(const d of [1,.95,.90,.86])if(attempt(d))return canvas;
 throw Error("Worksheet page exceeds its printable area: "+r.id+" "+kind+" "+(index+1));
}
function resourceRenderImages(r,kind,maxPages=Infinity){
 const length=Math.min(maxPages,kind==="answers"?r.answers?.length:r.pages?.length);
 if(!length)throw Error("No printable pages");
 const pages=[];let width=0,height=0;
 for(let i=0;i<length;i++){const canvas=resourceRenderPage(r,kind,i);width=canvas.width;height=canvas.height;pages.push(canvas.toDataURL("image/jpeg",.90));canvas.width=0;canvas.height=0}
 return {pages,width,height};
}
function resourceDownload(r,kind,open=false){
 const file=resourceFile(r,kind),a=document.createElement("a");let url="";
 try{if(file)a.href=file;else{const rendered=resourceRenderImages(r,kind);url=URL.createObjectURL(assembleReportPdf(rendered.pages,rendered.width,rendered.height));a.href=url}if(open){a.target="_blank";a.rel="noopener"}else a.download=resourceFilename(r,kind);document.body.appendChild(a);a.click();a.remove();if(url)setTimeout(()=>URL.revokeObjectURL(url),120000);}
 catch(e){if(url)URL.revokeObjectURL(url);a.remove();throw e}
}
function resourcePreviewText(r,kind){
 return kind==="answers"?r.answers.map((p,i)=>'<section><h4>Page '+(i+1)+'</h4><ul>'+p.map(x=>'<li>'+resourceEsc(x)+'</li>').join("")+'</ul></section>').join(""):r.pages.map((p,i)=>'<section><h4>Page '+(i+1)+' · '+resourceEsc(p.label)+'</h4><p style="white-space:pre-line">'+resourceEsc(p.intro)+'</p><ol>'+p.items.map(x=>'<li>'+resourceEsc(x[0])+(x[2]?" ["+x[2]+"]":"")+'</li>').join("")+'</ol></section>').join("");
}
function wireResourceLibrary(){
 const root=document.querySelector(".resourceLibrary");if(!root)return;
 const result=root.querySelector("#resourceResults"),count=root.querySelector("#resourceCount"),search=root.querySelector("#resourceSearch"),keys=["subject","topic","term","level","type"],selects=Object.fromEntries(keys.map(k=>[k,root.querySelector("#resourceFilter-"+k)]));
 selects.term.value="Term 2B";
 let thumbObserver;
 const loadThumbnails=()=>{thumbObserver?.disconnect();const targets=[...result.querySelectorAll("[data-resource-thumb]")];const render=t=>{const r=RESOURCE_CATALOG.find(x=>x.id===t.closest("[data-resource-id]")?.dataset.resourceId);if(!r||!r.pages?.length||resourceFile(r,"pupil"))return;try{const canvas=resourceRenderPage(r,"pupil",0,document,{scale:.8});const img=document.createElement("img");img.alt="";img.width=124;img.height=175;img.src=canvas.toDataURL("image/jpeg",.78);t.replaceChildren(img);canvas.width=0;canvas.height=0}catch(e){console.warn("Resource thumbnail unavailable",r.id)}};if("IntersectionObserver" in window){thumbObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){thumbObserver.unobserve(e.target);render(e.target)}},{rootMargin:"100px"});targets.forEach(t=>thumbObserver.observe(t))}else targets.slice(0,6).forEach(render)};
 const draw=()=>{const f=Object.fromEntries(keys.map(k=>[k,selects[k].value]));f.search=search.value;const mode=root.querySelector("#resourceSort").value;const matches=RESOURCE_CATALOG.filter(r=>resourceMatches(r,f)).sort((a,b)=>mode==="title"?a.title.localeCompare(b.title):mode==="subject"?a.subject.localeCompare(b.subject)||a.title.localeCompare(b.title):mode==="recent"?String(b.updated||"").localeCompare(String(a.updated||""))||a.title.localeCompare(b.title):Number(!!b.featured)-Number(!!a.featured)||a.subject.localeCompare(b.subject)||a.title.localeCompare(b.title));count.textContent=(f.term?f.term+" · ":"All terms · ")+matches.length+" resource"+(matches.length===1?"":"s")+" found";result.innerHTML=matches.length?(f.term?matches.map(resourceCard).join(""):RESOURCE_TERMS.map(([term])=>{const group=matches.filter(r=>r.halfTerm===term);return group.length?'<h2 class="resourceGroupHeading">'+resourceEsc(term)+' <small>'+group.length+' resources</small></h2>'+group.map(resourceCard).join(""):""}).join("")):'<section class="card resourceEmpty"><h2>No matching resources yet</h2><p>Try another subject, topic or difficulty, or clear the filters.</p></section>';root.querySelectorAll("[data-resource-subject]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.resourceSubject===f.subject)));root.querySelectorAll("[data-resource-term]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.resourceTerm===f.term)));root.querySelectorAll("[data-resource-subject]").forEach(b=>{const n=RESOURCE_CATALOG.filter(r=>r.subject===b.dataset.resourceSubject&&(!f.term||r.halfTerm===f.term)).length;const label=b.querySelector("[data-resource-subject-count]");if(label)label.textContent=n+" resource"+(n===1?"":"s")});root.querySelectorAll(".resourceQuick[data-resource-type-shortcut]").forEach(b=>{const n=RESOURCE_CATALOG.filter(r=>r.type===b.dataset.resourceTypeShortcut&&(!f.term||r.halfTerm===f.term)&&(!f.subject||r.subject===f.subject)).length;const label=b.querySelector("small");if(label)label.textContent=n+" available"});loadThumbnails()};
 const topics=()=>{const current=selects.topic.value;const list=RESOURCE_CATALOG.filter(r=>(!selects.subject.value||r.subject===selects.subject.value)&&(!selects.term.value||r.halfTerm===selects.term.value)).map(r=>r.topic);selects.topic.innerHTML=resourceOptions(list,"All topics");if(list.includes(current))selects.topic.value=current};
 root.querySelectorAll("[data-resource-subject]").forEach(b=>b.addEventListener("click",()=>{selects.subject.value=selects.subject.value===b.dataset.resourceSubject?"":b.dataset.resourceSubject;topics();draw()}));
 root.querySelectorAll("[data-resource-term]").forEach(b=>b.addEventListener("click",()=>{selects.term.value=b.dataset.resourceTerm;for(const k of ["subject","topic","level","type"])selects[k].value="";search.value="";topics();draw()}));
 selects.subject.addEventListener("change",()=>{topics();draw()});selects.term.addEventListener("change",()=>{topics();draw()});for(const k of keys.filter(k=>k!=="subject"&&k!=="term"))selects[k].addEventListener("change",draw);
 search.addEventListener("input",draw);root.querySelector("#resourceSort").addEventListener("change",draw);
 root.querySelectorAll("[data-resource-type-shortcut]").forEach(b=>b.addEventListener("click",()=>{for(const k of ["topic","level"])selects[k].value="";search.value="";selects.type.value=b.dataset.resourceTypeShortcut;topics();draw();count.scrollIntoView({block:"nearest"})}));
 root.querySelector("#resourceAllTerms").addEventListener("click",()=>{for(const k of keys)selects[k].value="";search.value="";topics();draw()});
 root.querySelector("#resourceReset").addEventListener("click",()=>{for(const k of keys)selects[k].value="";search.value="";topics();draw()});
 result.addEventListener("click",e=>{
  const b=e.target.closest("[data-resource-action]");if(!b)return;
  const card=b.closest("[data-resource-id]"),r=RESOURCE_CATALOG.find(x=>x.id===card?.dataset.resourceId);if(!r)return;
  const kind=b.dataset.resourceKind,action=b.dataset.resourceAction;if(!["pupil","answers"].includes(kind)||!resourceAvailable(r,kind))return;
  const status=card.querySelector(".resourceStatus"),preview=card.querySelector(".resourcePreview");
  if(action==="close"){preview.hidden=true;preview.innerHTML="";card.querySelector('[data-resource-action="preview"][data-resource-kind="'+kind+'"]')?.focus();return}
  try{
   if(action==="download"||action==="open"){resourceDownload(r,kind,action==="open");status.textContent=action==="open"?"PDF requested in a new tab. Use your browser’s save or share menu.":"PDF download requested. Check your downloads folder.";return}
   if(action!=="preview")return;
   result.querySelectorAll(".resourcePreview").forEach(p=>{p.hidden=true;p.innerHTML=""});
   const file=resourceFile(r,kind),label=kind==="answers"?(r.marks?"Marking scheme":"Answer booklet"):(r.marks?"Assessment paper":"Pupil pack");
   let body;
   if(file){body='<p><a class="btn" href="'+resourceEsc(file)+'" target="_blank" rel="noopener">Open PDF preview in a new tab ↗</a></p><p class="muted">If your device cannot display the PDF, download it instead.</p>';}
   else{const rendered=resourceRenderImages(r,kind,Math.min(4,kind==="answers"?r.answers.length:r.pages.length));body='<div class="resourcePreviewPages">'+rendered.pages.map((url,i)=>'<img src="'+url+'" alt="'+resourceEsc(r.title+" · "+label+" · page "+(i+1))+'" width="1240" height="1754">').join("")+'</div>'+((kind==="answers"?r.answers.length:r.pages.length)>rendered.pages.length?'<p class="muted">Preview shows the first '+rendered.pages.length+' pages. Download the full PDF for all pages.</p>':'')+'<details><summary>Read the worksheet as text</summary>'+resourcePreviewText(r,kind)+'</details>';}
   preview.innerHTML='<div class="resourcePreviewHeader"><h3 tabindex="-1">'+label+' preview</h3><button type="button" class="alt" data-resource-action="close" data-resource-kind="'+kind+'">Close</button></div>'+body+'<button type="button" data-resource-action="download" data-resource-kind="'+kind+'">'+hubIcon("download","small")+' Download '+label.toLowerCase()+'</button><button type="button" class="alt resourceOpenPdf" data-resource-action="open" data-resource-kind="'+kind+'">Open PDF in new tab</button>';
   preview.hidden=false;preview.querySelector("h3").focus();status.textContent="";
  }catch(err){status.textContent="The PDF could not be prepared on this device. Please try again in another browser.";console.error(err)}
 });
 topics();draw();
}
