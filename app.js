"use strict";
(async function(){
 const status=document.getElementById("release-status");
 try {
  const r=await fetch("release.json",{cache:"no-store"});if(!r.ok)throw Error("unavailable");
  const data=await r.json();
  if(data.product!=="SG Controller"||data.schema!==1||data.published!==true)throw Error("not published");
  if(!Number.isInteger(data.versionCode)||data.versionCode<=0||typeof data.version!=="string")throw Error("invalid release");
  const paths=[["apk-link","apk-sha",data.apkUrl,data.apkSha256],["pc-link","pc-sha",data.pcUrl,data.pcSha256]];
  for(const [, ,path,sha] of paths){
   if(typeof path!=="string"||!/^downloads\/[\w.-]+$/.test(path)||!/^[a-f0-9]{64}$/i.test(sha))throw Error("invalid paths");
  }
  for(const [id,shaId,path,sha] of paths){
   const link=document.getElementById(id);link.href=path;link.download="";link.textContent="Download";link.classList.remove("unavailable");link.removeAttribute("aria-disabled");
   document.getElementById(shaId).textContent="SHA-256: "+sha;
  }
  status.textContent="Release "+data.version+" · build "+data.versionCode;
 }catch(e){status.textContent="No verified release has been staged for this website yet. Check back after the developer publishes the files.";}
})();
