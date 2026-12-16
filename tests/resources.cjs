"use strict";
// Run from the repository root: node tests/resources.cjs
const fs=require("node:fs"),assert=require("node:assert/strict"),vm=require("node:vm");
const read=p=>fs.readFileSync(p,"utf8");
const ctx=vm.createContext({console});
for(const path of ["resources-data.js","resources-diagrams.js","resources.js"])vm.runInContext(read(path),ctx,{filename:path});
const {RESOURCE_CATALOG,RESOURCE_TERMS,resourceMatches,resourceRenderPage,resourceFilename}=vm.runInContext("({RESOURCE_CATALOG,RESOURCE_TERMS,resourceMatches,resourceRenderPage,resourceFilename})",ctx);
function mockDoc(mult=1){
 const ctx={font:"14px Arial",setTransform(){},fillRect(){},fillText(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},save(){},restore(){},translate(){},arc(){},ellipse(){},closePath(){},strokeRect(){},measureText(s){const size=Number(this.font.match(/([0-9.]+)px/)[1]);let width=0;for(const ch of String(s))width+=/[ilI1.,'!:;| ]/.test(ch)?.29:/[MW@%]/.test(ch)?.85:/[A-Z0-9]/.test(ch)?.64:.53;return {width:width*size*mult*(this.font.startsWith("bold")?1.06:1)}}};
 return {createElement(){return {getContext(){return ctx}}}};
}
const ids=new Set(),termNames=new Set(RESOURCE_TERMS.map(x=>x[0]));let pages=0,questions=0,compact=0,marks=0;
for(const r of RESOURCE_CATALOG){
 assert(!ids.has(r.id),r.id);ids.add(r.id);assert(termNames.has(r.halfTerm),r.id);
 assert(resourceMatches(r,{term:r.halfTerm}));assert(!resourceMatches(r,{term:"invalid term"}));
 assert.equal(r.pages.length,r.answers.length,r.id);
 assert(resourceFilename(r,"pupil").endsWith(".pdf"));
 if(r.marks){assert.equal(r.pages.reduce((n,p)=>n+p.items.reduce((s,q)=>s+q[2],0),0),r.marks);marks+=r.marks}
 for(let i=0;i<r.pages.length;i++){
  assert.equal(r.pages[i].items.length,r.answers[i].length,r.id);assert(!r.pages[i].objectives||r.pages[i].objectives.length===r.pages[i].items.length,r.id);questions+=r.pages[i].items.length;
  for(const kind of ["pupil","answers"]){resourceRenderPage(r,kind,i,mockDoc(1.13),{audit:a=>{assert(a.bottom<=a.limit);if(a.density<1)compact++}});pages++}
 }
}
console.log({packs:ids.size,pages,questions,marks,compact});
