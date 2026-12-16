"use strict";
// Run from repository root: node tests/reliability.cjs
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),vm=require("node:vm");
const read=p=>fs.readFileSync(p,"utf8");
const files=fs.readdirSync(".").filter(p=>p.endsWith(".js"));
for(const p of files)new vm.Script(read(p),{filename:p});
const pages=["index.html","teach.html","arcade/index.html","portal/index.html"];
for(const p of pages){const html=read(p);for(const s of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))if(s[1].trim())new vm.Script(s[1],{filename:p});for(const match of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="([^"]+)"/gi)){const src=match[1].split(/[?#]/)[0];if(src&&!/^(?:https?:|data:|\/\/)/.test(src))assert(fs.existsSync(path.resolve(path.dirname(p),src)),p+" missing "+src)}}
const index=read("index.html"),arc=read("arcade/index.html"),block=index.slice(index.indexOf("const DATA="),index.indexOf("const S="));
const {DATA,GROUPS}=new Function(read("maths-skills.js")+"\n"+read("extension-data.js")+"\n"+block+"\nreturn {DATA,GROUPS}")();
assert.equal(new Set(DATA.map(x=>x.id)).size,DATA.length);
for(const g of GROUPS){for(const id of [...g.lessons,g.id+"r"])assert(DATA.some(u=>u.id===id),id)}
const banks=new Function(arc.slice(arc.indexOf("const BANKS="),arc.indexOf("const G="))+"\nreturn BANKS")();
const norm=arc.match(/const norm=x=>[^;\n]+/)[0],correct=new Function(norm+";\n"+arc.slice(arc.indexOf("function correctAnswer("),arc.indexOf("function cleanQ("))+"\nreturn correctAnswer")();
let count=0,choices=0;
for(const bank of banks)for(const q of bank){count++;assert(q.prompt&&q.answer&&q.hint);assert([0,1,2].includes(q.level));if(q.options){assert.equal(new Set(q.options).size,q.options.length);assert(q.options.includes(q.answer));for(const opt of q.options){choices++;assert.equal(correct(q,opt),opt===q.answer,q.prompt)}}if(q.mode==="order"){assert.equal(q.answerParts.join(q.join??","),q.answer);assert.deepEqual(q.items.slice().sort(),q.answerParts.slice().sort())}}
for(const [answer,value,want] of [["10","10",true],["10","0xA",false],["10","1e1",false],["1000","1,000",true],["1000","10,00",false],["1000","1000.0",true],["-7","-7",true],["0","",false]])assert.equal(correct({answer},value),want);
const centre=read("centres.js"),units=new Function(centre.slice(0,centre.indexOf("const CENTRE_KEY"))+"\nreturn EAL_UNITS")(),eq=new Function(centre.slice(centre.indexOf("function ealQuestions"),centre.indexOf("function ealDetail"))+"\nreturn ealQuestions")();
let ealCount=0;for(const u of units)for(const level of ["beginner","intermediate"])for(const [i,q] of eq(u,level).entries()){ealCount++;assert.equal(q.a[q.correct],u.words[i].word);assert.equal(new Set(q.a).size,q.a.length)}
const mission=read("daily-mission.js"),f=new Function("localStorage",mission.slice(0,mission.indexOf("function missionDayIndex"))+"\nreturn {missionRead,missionWrite}")({getItem:()=>null,setItem:()=>{throw Error("quota")}});
assert.equal(f.missionWrite({"2026-12-15":{answers:[1,0]}}),false);assert.equal(f.missionRead()["2026-12-15"].answers.length,2);
console.log("PASS: "+files.length+" JS files, "+pages.length+" HTML entry points, "+count+" arcade records, "+choices+" answer choices, "+ealCount+" EAL questions, navigation integrity and storage failure recovery.");
