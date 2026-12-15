"use strict";
// The icon sprite contains original, locally hosted vector art.
function hubIcon(name,size="small",prefix=""){
 const safe=/^[a-z]+$/.test(name)?name:"star",s=["small","medium","large","hero"].includes(size)?size:"small",p=prefix==="../"?"../":"";
 return '<svg class="hub3d hub3d-'+s+'" viewBox="0 0 96 96" aria-hidden="true" focusable="false"><use href="'+p+'ui-icons.svg?v=1#'+safe+'"></use></svg>';
}
const UI_ICON_MAP={"🏠":"home","📚":"subjects","🔢":"calculator","📖":"book","🔬":"science","📅":"calendar","🎓":"cap","✏️":"pencil","⚡":"clock","🌍":"globe","✍️":"writing","🧪":"lab","🏆":"trophy","🔴":"trophy","📝":"assessment","🎮":"arcade","📊":"progress","📈":"progress","📄":"report","👪":"parents","▶":"presentation","🐘":"elephant","⬇":"download","✉":"mail","🔊":"speaker","🌟":"star","⭐":"star","⚙️":"settings","🪙":"coin","🛍️":"bag","🎯":"target","💡":"bulb","🎲":"die","🏎️":"race","🏰":"castle","🗺️":"map","🤖":"robot","🍕":"pizza","🏗️":"geometry","⏰":"clock","🎡":"fair","🌴":"tree","🚀":"rocket","🔍":"search","🌋":"volcano","🧱":"blocks","🪄":"wand","🌱":"tree","💯":"target","🏁":"race"};
function hubMappedIcon(value,size="small",prefix=""){
 const id=UI_ICON_MAP[value];return id?hubIcon(id,size,prefix):"";
}
