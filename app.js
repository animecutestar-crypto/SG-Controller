"use strict";
(async function(){
 const status=document.getElementById("release-status");
 try {
  const r=await fetch("release.json",{cache:"no-store"});if(!r.ok)throw Error("unavailable");
  const data=await r.json();
  if(data.product!=="SG Controller"||data.schema!==1||data.published!==true)throw Error("not published");
  if(!Number.isInteger(data.versionCode)||data.versionCode<=0||typeof data.version!=="string"||data.version.length>32||!/^[0-9]+([.][0-9]+){1,3}$/.test(data.version))throw Error("invalid release");
  const paths=[["apk-link","apk-sha",data.apkUrl,data.apkSha256],["pc-link","pc-sha",data.pcUrl,data.pcSha256]];
  const names=["SG-Controller.apk","SG-Controller-Setup.exe"];
  const base="https://github.com/animecutestar-crypto/SG-Controller/releases/download/v";
   const pcRelease=/^https:\/\/github\.com\/animecutestar-crypto\/SG-Controller\/releases\/download\/v[0-9]+(?:\.[0-9]+){1,3}\/SG-Controller-Setup\.exe$/;
  for(let i=0;i<paths.length;i++){
   const [, ,path,sha]=paths[i];
   const publishedPath=i===0?path===base+data.version+"/"+names[i]:typeof path==="string"&&pcRelease.test(path)&&!/[\r\n]/.test(path);
    if((!publishedPath&&path!=="downloads/"+names[i])||typeof sha!=="string"||!/^[a-f0-9]{64}$/i.test(sha))throw Error("invalid paths");
  }
  for(const [id,shaId,path,sha] of paths){
   const link=document.getElementById(id);link.href=path;link.download="";link.textContent="Download";link.classList.remove("unavailable");link.removeAttribute("aria-disabled");
   document.getElementById(shaId).textContent="SHA-256: "+sha;
  }
  status.textContent="Release "+data.version+" · build "+data.versionCode;
 }catch(e){status.textContent="No verified release has been staged for this website yet. Check back after the developer publishes the files.";}
})();
