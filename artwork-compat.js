"use strict";
// Mobile-safe, same-document symbols. Keep original external artwork as a fallback.
(function(){
 const ns="http://www.w3.org/2000/svg",xlink="http://www.w3.org/1999/xlink",available=new Set();
 const libraries=window.greenacreLocalArtwork||{};
 const libraryFor={"ui-icons":"hub",illustrations:"illustrations",artwork:"arcade"};
 function localReference(value){
  const m=String(value||"").match(/(?:^|\/)(ui-icons|illustrations|artwork)\.svg(?:\?[^#]*)?#([A-Za-z0-9_-]+)$/);
  if(!m)return null;
  const id="ga-local-"+libraryFor[m[1]]+"-"+m[2];
  return available.has(id)?"#"+id:null;
 }
 function fix(use){
  if(use.namespaceURI!==ns||use.localName!=="use")return;
  const href=use.getAttribute("href")||use.getAttributeNS(xlink,"href");
  const local=localReference(href);
  if(!local)return;
  use.setAttribute("href",local);
  use.setAttributeNS(xlink,"xlink:href",local);
 }
 function scan(root){
  if(root.nodeType!==1)return;
  if(root.namespaceURI===ns&&root.localName==="use")fix(root);
  for(const use of root.querySelectorAll("use"))if(use.namespaceURI===ns)fix(use);
 }
 function install(){
  const sprite=document.createElementNS(ns,"svg");
  sprite.setAttribute("id","greenacreLocalSprite");sprite.setAttribute("width","0");sprite.setAttribute("height","0");sprite.setAttribute("aria-hidden","true");sprite.setAttribute("focusable","false");
  sprite.style.cssText="position:absolute;left:0;top:0;width:0;height:0;overflow:hidden;pointer-events:none";
  const parser=new DOMParser();
  for(const [key,markup] of Object.entries(libraries)){
   try{
    const parsed=parser.parseFromString(markup,"image/svg+xml");
    if(parsed.querySelector("parsererror")||parsed.documentElement.namespaceURI!==ns)continue;
    for(const child of parsed.documentElement.children){
     const node=document.importNode(child,true);
     if(node.localName==="symbol"&&node.id)available.add(node.id);
     sprite.appendChild(node);
    }
   }catch(error){/* Keep external reference if this artwork library cannot be read. */}
  }
  if(!available.size)return;
  document.body.insertBefore(sprite,document.body.firstChild);
  scan(document.body);
  if(typeof MutationObserver!=="undefined"){
   new MutationObserver(records=>{
    for(const record of records){
     if(record.type==="attributes"){fix(record.target);continue}
     for(const node of record.addedNodes)scan(node);
    }
   }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]});
  }
 }
 if(document.body)install();else document.addEventListener("DOMContentLoaded",install,{once:true});
})();