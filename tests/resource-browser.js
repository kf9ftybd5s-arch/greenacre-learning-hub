"use strict";
(async()=>{
const output=document.getElementById("qa-result"),root=document.getElementById("fixture");
let checks=0,pages=0;
const assert=(condition,label)=>{if(!condition)throw Error(label);checks++};
try{
 root.innerHTML=resourceLibraryPage();wireResourceLibrary();
 const $=s=>root.querySelector(s),click=s=>{const el=$(s);assert(el,"Missing control "+s);el.click()};
 assert($("#resourceCollectionGrid [data-resource-collection]"),"Initial topic folders");
 click('[data-resource-subject="Maths"]');
 click('[data-resource-collection="Fractions"]');
 assert($("#resourceResults [data-resource-id]"),"Topic results visible");
 click('[data-resource-type-shortcut="Activities"]');
 assert(root.querySelectorAll("#resourceResults [data-resource-id]").length===3,"Fraction activities count");
 click('[data-resource-type-shortcut="Knowledge organiser"]');
 assert(root.querySelectorAll("#resourceResults [data-resource-id]").length===1,"Guide count");
 click('[data-resource-id="guide-t2b-fractions"] [data-resource-action="preview"][data-resource-kind="pupil"]');
 assert($("#resourceResults .resourcePreview img"),"Actual page image preview");
 assert($(".resourceCurriculum"),"Curriculum mapping shown");
 click('[data-resource-id="guide-t2b-fractions"] [data-resource-action="close"]');
 click("#p9BackTopics");
 click('[data-resource-collection="Mixed revision"]');
 click('[data-resource-type-shortcut="Revision workbook"]');
 assert($("#resourceResults [data-resource-id='workbook-maths-t2b']"),"Current-term workbook available");
 click("#p9BackTopics");
 const search=$("#resourceSearch");search.value="library rescue";$("#resourceSearchAll").checked=true;search.dispatchEvent(new Event("input",{bubbles:true}));
 assert($("#resourceResults [data-resource-id='reading-library-rescue']"),"Cross-term search");
 click("#p9BackTopics");
 click('[data-resource-term="Term 1A"]');
 click('[data-resource-subject="English"]');
 click('[data-collection-subject="English"][data-resource-collection="Reading & sentence skills"]');
 assert($("#resourceResults [data-resource-id='reading-library-rescue']"),"Global search collection transition");
 for(const r of RESOURCE_CATALOG)for(let i=0;i<r.pages.length;i++)for(const kind of ["pupil","answers"]){let audited=false;const c=resourceRenderPage(r,kind,i,document,{scale:1,audit:a=>{if(a.bottom>a.limit)throw Error("Overflow "+r.id);audited=true}});if(!audited||c.width!==620||c.height!==877)throw Error("Canvas "+r.id);pages++;c.width=0;c.height=0}
 const sample=RESOURCE_CATALOG.find(r=>r.id==="workbook-maths-t2b"),rendered=resourceRenderImages(sample,"pupil",3,0,{scale:1});
 assert(rendered.pages.every(s=>s.startsWith("data:image/jpeg;base64,")),"Actual JPEG creation");
 const blob=assembleReportPdf(rendered.pages,rendered.width,rendered.height),txt=new TextDecoder("latin1").decode(await blob.arrayBuffer());
 assert(blob.type==="application/pdf"&&txt.startsWith("%PDF-1.4")&&txt.includes("/Count 3 /Kids"),"PDF creation using actual canvas images");
 const xref=Number(txt.match(/startxref\n(\d+)\n/)[1]);assert(txt.slice(xref,xref+4)==="xref","PDF cross reference");
 root.innerHTML="";output.dataset.status="pass";output.textContent=JSON.stringify({status:"PASS",checks,pages,width:innerWidth});
}catch(e){output.dataset.status="fail";output.textContent=JSON.stringify({status:"FAIL",error:String(e),checks,pages});console.error(e)}
})();