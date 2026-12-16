"use strict";
// Run from repository root: node tests/educational-accuracy.cjs
const fs=require("node:fs"),assert=require("node:assert/strict"),vm=require("node:vm");
const read=p=>fs.readFileSync(p,"utf8");
const index=read("index.html");
const source=index.slice(index.indexOf("const DATA="),index.indexOf("const S="));
const ctx=vm.createContext({});
vm.runInContext(read("maths-skills.js")+"\n"+read("extension-data.js")+"\n"+source+"\n"+read("reading-data.js")+"\n"+read("education-visuals.js"),ctx);
const data=vm.runInContext("DATA",ctx),assessments=vm.runInContext("ASSESSMENTS",ctx),reading=vm.runInContext("READING",ctx);
const engine=vm.runInContext("({eduQuestionSpec,eduQuestionVisual,eduWorkedVisual,eduPlaceValue,eduParticlePanel})",ctx);
let count=0,visuals=0;
for(const u of [...data,...assessments,...reading])for(const q of u.qs){
 assert(q.q && q.a.length>=2);
 assert(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.a.length,q.q);
 assert.equal(new Set(q.a).size,q.a.length,q.q);
 count++;
 const s=engine.eduQuestionSpec(q);
 if(s){if(s.answer!==undefined)assert.equal(q.a[q.correct],s.answer,q.q);assert.match(engine.eduQuestionVisual(q),/<svg /);assert.doesNotMatch(engine.eduQuestionVisual(q),/NaN|Infinity|undefined/);visuals++}
}
for(let h=0;h<=9;h++)for(let t=0;t<=9;t++)for(let o=0;o<=9;o++){
 const svg=engine.eduPlaceValue(h,t,o);
 const rects=[...svg.matchAll(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/g)].map(m=>m.slice(1).map(Number));
 assert.equal(rects.length,h+t+o);
 rects.forEach(([x,y,w,z],i)=>{assert(x>=0&&y>=0&&x+w<=640&&y+z<=330);assert.equal(w,i<h?80:8);assert.equal(z,i<h+t?80:8)});
}
for(const state of ["solid","liquid","gas"]){
 const circles=[...engine.eduParticlePanel(state,12,12).matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="([^"]+)"/g)].map(m=>m.slice(1).map(Number));
 assert.equal(circles.length,12);
 circles.forEach(([x,y,r],i)=>{assert.equal(r,7);assert(x-r>=12&&x+r<=120&&y-r>=12&&y+r<=112);for(let j=0;j<i;j++)assert(Math.hypot(x-circles[j][0],y-circles[j][1])>=14)});
}
console.log(count+" question records checked; "+visuals+" derived visuals verified; 1000 place-value combinations and three particle states checked.");
