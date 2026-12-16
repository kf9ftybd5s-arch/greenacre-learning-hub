"use strict";
// Phase 7 source-level presentation regressions; run from the repository root.
const fs=require("node:fs"),assert=require("node:assert/strict"),vm=require("node:vm");
const read=p=>fs.readFileSync(p,"utf8"),ctx=vm.createContext({assert,hubIcon:()=>"<svg/>"});
for(const p of ["resources-data.js","resources-diagrams.js","resources.js"])vm.runInContext(read(p),ctx,{filename:p});
vm.runInContext("\nconst root=resourceLibraryPage(),academy=resourceLibraryPage(true),eal=resourceLibraryPage(\"eal\");\nassert(root.indexOf('resourceSubjectShelf')<root.indexOf('resourceTermShelf'),\"Subject-first ordering\");\nassert(root.includes('href=\"#phonics-academy\"')&&root.includes('href=\"#eal-academy\"'));\nassert(academy.includes('id=\"phonicsAcademy\"')&&eal.includes('id=\"ealAcademy\"'));\nfor(const r of RESOURCE_CATALOG){\n const html=resourceCard(r);\n assert(html.includes(\"p7ResourceCover\"),r.id);\n assert(html.includes('data-resource-id=\"'+resourceEsc(r.id)+'\"'),r.id);\n assert(html.includes('data-resource-action=\"preview\" data-resource-kind=\"pupil\"'),r.id);\n assert(html.includes('data-resource-action=\"download\" data-resource-kind=\"pupil\"'),r.id);\n if(resourceAvailable(r,\"answers\")){\n  assert(html.includes('data-resource-action=\"preview\" data-resource-kind=\"answers\"'),r.id);\n  assert(html.includes('data-resource-action=\"download\" data-resource-kind=\"answers\"'),r.id);\n }\n assert(!html.includes(\"undefined\"),r.id);\n}\nfor(const g of PHONICS_ACADEMY){\n assert(academyMarkup(g.key,\"\",{},\"sounds\").includes(\"p7SetNav\"),g.key);\n assert(resourceCard(RESOURCE_CATALOG.find(r=>r.id===g.workbookId)).includes(\"p7CoverArtSound\"),g.key);\n for(const sound of g.sounds)assert(academyMarkup(g.key,sound.id,{},\"sounds\").includes(\"p7AcademyLayout\"),sound.id);\n}\nfor(const level of [\"all\",\"1\",\"2\",\"3\"])assert(ealAcademyMarkup(level).includes(\"p7EalTopic\"),level);\n",ctx);
vm.runInContext(read("shared-navigation.js")+"\n"+"\nassert.equal(SHARED_NAV_ITEMS.length,8);\nfor(const r of [\"academies\",\"phonics-academy\",\"eal-academy\",\"eal/eal1/beginner\"])assert.equal(sharedHubGroup(r),\"academies\");\nfor(const r of [\"resources\",\"resources/Maths\",\"resources/English\",\"resources/Science\"])assert.equal(sharedHubGroup(r),\"resources\");\nfor(const area of [\"hub\",\"arcade\"]){const html=sharedNavLinks(area,\"academies\");assert.equal((html.match(/data-nav-group=/g)||[]).length,8);assert.equal((html.match(/aria-current=/g)||[]).length,1);assert(html.includes(area===\"arcade\"?'href=\"../index.html#academies\"':'href=\"#academies\"'));}\n",vm.createContext({assert,hubIcon:()=>"<svg/>"}));
const hub=read("index.html"),arcade=read("arcade/index.html"),css=read("phase7-design.css");

for(const source of [hub,arcade]){
 assert(source.includes("phase7-design.css?v=3"));
 assert(source.includes("shared-navigation.js?v=5"));
 for(const m of source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi))if(m[1]){new Function(m[1]);assert(true);}
}
assert(hub.includes('r==="academies"')&&hub.includes('r==="phonics-academy"')&&hub.includes('r==="eal-academy"'));
assert(hub.includes('wireResourceLibrary(false,r.split("/")[1]||"")'));
assert(hub.includes("p7AreaGrid")&&hub.includes("p7SubjectHero")&&hub.includes("p7Unit"));
assert(arcade.includes("p7ArcadeHeading"));
assert(css.includes("prefers-reduced-motion")&&css.includes("focus-visible")&&css.includes("max-width:700px"));

const homeSource=hub.slice(hub.indexOf("function home(){"),hub.indexOf("function sharedLessonsPage(){"));
vm.runInContext(homeSource+"\n"+"\nconst html=home();\nfor(const link of [\"#Maths\",\"#English\",\"#Science\",\"#phonics-academy\",\"#eal-academy\",\"arcade/\",\"#resources\",\"#progress\",\"#rewards\",\"#daily-report\",\"#parents\",\"#report\"])assert(html.includes('href=\"'+link+'\"'),link);\nassert.equal((html.match(/class=\"p7Area p7Tone-/g)||[]).length,6);\nassert(html.includes('id=\"homeContinueSlot\"'));\nfor(const subject of [\"Maths\",\"English\",\"Science\"]){const m=p7SubjectActions(subject);assert(m.includes(\"#resources/\"+subject));assert(m.includes('data-p7-scroll=\"p7-units\"'))}\n",vm.createContext({assert,hubIcon:()=>"<svg/>",esc:x=>x,count:()=>3,DATA:[1,2,3,4],homeTile:(label,description,href)=>'<a href="'+href+'">'+label+'</a>',resumeCard:()=>"",dailyFinishCard:()=>"",missionCard:()=>"",rewardDashboard:()=>""}));
console.log("Phase 7 source presentation checks passed.");
