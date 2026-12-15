"use strict";
// Render the full report preview locally into print-quality A4 pages, with no third-party scripts.
function pdfReportFilename(name){
  let n=String(name||"Pupil").trim().replace(/[<>:"/\\|?*\u0000-\u001f]/g," ").replace(/\s+/g," ").replace(/[. ]+$/g,"").slice(0,100)||"Pupil";
  return n+" - Learning Report.pdf";
}
function reportPdfBlocks(article){
  const out=[];
  const walk=node=>{
    if(node.nodeType===3){let t=node.textContent.trim();if(t)out.push({kind:"p",text:t});return}
    if(node.nodeType!==1)return;
    let tag=node.tagName.toLowerCase();
    if(tag==="table"){let rows=Array.from(node.rows).map(r=>Array.from(r.cells).map(c=>c.innerText||c.textContent||""));if(rows.length)out.push({kind:"table",rows});return}
    if(/^h[1-6]$/.test(tag)){out.push({kind:tag,text:node.innerText||node.textContent});return}
    if(tag==="p"||node.classList.contains("answerText")){let t=node.innerText||node.textContent||"";if(t.trim())out.push({kind:"p",text:t,small:node.classList.contains("muted")||node.classList.contains("reportNote")||node.classList.contains("eyebrow")});return}
    Array.from(node.childNodes).forEach(walk)
  };
  walk(article);return out;
}
function renderReportPages(blocks){
  const W=620,H=877,margin=40,bottom=H-44,content=W-2*margin,scale=2;
  const stack='"Comic Sans MS","Comic Sans","Chalkboard SE","Chalkboard","Comic Neue","Arial Rounded MT Bold",ui-rounded,system-ui,sans-serif';
  let pages=[],canvas,ctx,y,page=0;
  const logo=document.getElementById("hubSchoolLogo"),hasLogo=!!(logo&&logo.complete&&logo.naturalWidth>0);
  function font(size,bold=false){ctx.font=(bold?"bold ":"")+size+"px "+stack}
  function ink(col="#172e26"){ctx.fillStyle=col}
  function line(text,x,y,size=12,bold=false,col="#172e26"){font(size,bold);ink(col);ctx.fillText(text,x,y)}
  function newPage(){
    if(canvas){line("Elephant Learning Hub  •  Independent practice report",margin,H-22,9,false,"#53675b");line("Page "+page,W-margin-42,H-22,9,false,"#53675b");pages.push(canvas.toDataURL("image/jpeg",.91))}
    canvas=document.createElement("canvas");canvas.width=W*scale;canvas.height=H*scale;ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas unavailable");ctx.scale(scale,scale);ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,H);page++;y=34;
    if(page>1){if(hasLogo){ctx.drawImage(logo,margin,24,42,42);line("Elephant Learning Report",margin+54,49,12,true,"#24654e");y=71}else{line("Elephant Learning Report",margin,y,12,true,"#24654e");y+=12}ctx.fillStyle="#cddbd1";ctx.fillRect(margin,y,content,1);y+=17}else{y=margin;if(hasLogo){ctx.drawImage(logo,margin,y,76,76);y+=88}}
  }
  function ensure(h){if(y+h>bottom)newPage()}
  function wrap(text,width,size,bold=false){
    font(size,bold);let result=[];
    for(let paragraph of String(text??"").replace(/\r\n?/g,"\n").split("\n")){
      if(!paragraph.trim()){result.push("");continue}
      let words=paragraph.trim().split(/\s+/u),s="";
      for(let word of words){
        if(ctx.measureText(word).width>width){
          if(s){result.push(s);s=""}
          let chunk="";for(let ch of Array.from(word)){if(chunk&&ctx.measureText(chunk+ch).width>width){result.push(chunk);chunk=""}chunk+=ch}s=chunk;continue
        }
        let next=s?s+" "+word:word;
        if(s&&ctx.measureText(next).width>width){result.push(s);s=word}else s=next
      }
      if(s)result.push(s)
    }
    return result.length?result:[""];
  }
  function paragraph(b){
    let heading=/^h[1-6]$/.test(b.kind),major=b.kind==="h1",size=major?24:b.kind==="h2"?16:heading?13:b.small?10.5:12,step=size*1.48,lines=wrap(b.text,content,size,heading);
    if(heading)ensure(Math.min(lines.length,3)*step+35);
    if(b.kind==="h2"){y+=7;ctx.fillStyle="#d8e7dd";ctx.fillRect(margin,y,content,1);y+=15}
    for(let t of lines){ensure(step+2);line(t,margin,y+size,size,heading,heading?"#174b35":b.small?"#4a5f54":"#172e26");y+=step}
    y+=heading?8:7;
  }
  function table(rows){
    let count=Math.max(...rows.map(r=>r.length));if(!count)return;
    let widths=Array(count).fill(content/count);if(count>=3){widths[0]=content*.36;for(let i=1;i<count;i++)widths[i]=content*.64/(count-1)}
    let size=count>=5?9.3:10.5,step=size*1.42,pad=6;
    const formatted=(r,bold)=>widths.map((w,i)=>wrap(r[i]||"",w-2*pad,size,bold));
    const header=formatted(rows[0],true);
    function drawPart(cells,offset,n,bold){let height=n*step+2*pad;ctx.fillStyle=bold?"#e7f1e9":"#ffffff";ctx.fillRect(margin,y,content,height);let x=margin;for(let i=0;i<count;i++){for(let j=0;j<n;j++){let t=cells[i][offset+j];if(t!==undefined)line(t,x+pad,y+pad+size+j*step,size,bold)}x+=widths[i]}ctx.fillStyle="#ccd9cf";ctx.fillRect(margin,y+height-1,content,1);y+=height}
    let headLines=Math.max(...header.map(c=>c.length));ensure(headLines*step+2*pad+step+2*pad);drawPart(header,0,headLines,true);
    for(let r of rows.slice(1)){
      let cells=formatted(r,false),n=Math.max(...cells.map(c=>c.length)),offset=0;
      while(offset<n){let room=Math.floor((bottom-y-2*pad)/step);if(room<1||(offset===0&&n<=Math.floor((bottom-116-headLines*step-4*pad)/step)&&n>room)){newPage();drawPart(header,0,headLines,true);room=Math.floor((bottom-y-2*pad)/step)}if(room<1)throw Error("Table page too small");let take=Math.min(n-offset,room);drawPart(cells,offset,take,false);offset+=take}
    }
    y+=12;
  }
  newPage();for(let b of blocks){if(b.kind==="table")table(b.rows);else paragraph(b)}
  line("Elephant Learning Hub  •  Independent practice report",margin,H-22,9,false,"#53675b");line("Page "+page,W-margin-42,H-22,9,false,"#53675b");pages.push(canvas.toDataURL("image/jpeg",.91));return {pages,width:W*scale,height:H*scale}
}
// Embed JPEG pages in a standards-compliant PDF. All offsets refer to byte positions.
function assembleReportPdf(images,width,height){
  const enc=new TextEncoder(),chunks=[],offsets=[0];let length=0;
  const add=b=>{let a=typeof b==="string"?enc.encode(b):b;chunks.push(a);length+=a.length};
  function object(id,body){offsets[id]=length;add(id+" 0 obj\n");for(let b of body)add(b);add("\nendobj\n")}
  add("%PDF-1.4\n");add(new Uint8Array([37,226,227,207,211,10]));
  object(1,["<< /Type /Catalog /Pages 2 0 R >>"]);
  object(2,["<< /Type /Pages /Count "+images.length+" /Kids ["+images.map((_,i)=>(3+3*i)+" 0 R").join(" ")+"] >>"]);
  for(let i=0;i<images.length;i++){let id=3+3*i,bin=atob(images[i].split(",")[1]),bytes=Uint8Array.from(bin,c=>c.charCodeAt(0)),drawing="q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n";
    object(id,["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 "+(id+1)+" 0 R >> >> /Contents "+(id+2)+" 0 R >>"]);
    object(id+1,["<< /Type /XObject /Subtype /Image /Width "+width+" /Height "+height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+bytes.length+" >>\nstream\n",bytes,"\nendstream"]);
    object(id+2,["<< /Length "+enc.encode(drawing).length+" >>\nstream\n",drawing,"endstream"])
  }
  const xref=length;add("xref\n0 "+offsets.length+"\n0000000000 65535 f \n");for(let i=1;i<offsets.length;i++)add(String(offsets[i]).padStart(10,"0")+" 00000 n \n");add("trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
  return new Blob(chunks,{type:"application/pdf"})
}
function createLearningReportPdf(article){let b=reportPdfBlocks(article);if(!b.length)throw Error("Report unavailable");let p=renderReportPages(b);return assembleReportPdf(p.pages,p.width,p.height)}
function downloadLearningPdf(blob,name){let url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=pdfReportFilename(name);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
