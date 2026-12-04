# Builds the standalone web-app index.html from the artifact source (../concept-sim/index.html).
import re,sys
src=open('../concept-sim/index.html').read()
shim=r'''<script>
/* Web-app runtime: same API surface the artifact page uses, backed by this site's own server. */
window.claude={use:async function(n){
 if(n==='sample'){var f=async function(){return {}};
  f.limits=async function(){return {images:true}};
  f.json=async function(prompt,o){
   var body={prompt:prompt};
   if(o&&o.images&&o.images[0]){body.image=await new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1])};r.onerror=rej;r.readAsDataURL(o.images[0])})}
   var code=sessionStorage.getItem('xcs-code');if(code)body.code=code;
   var r=await fetch('api/sample.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   var j=null;try{j=await r.json()}catch(e){}
   if(r.status===401&&j&&j.error==='code'){var c=prompt('Enter the access code for this app');if(c){sessionStorage.setItem('xcs-code',c);return f.json(prompt,o)}throw {code:'not_granted'}}
   if(r.status===429)throw {code:'rate_limited'};
   if(r.status===503)throw {code:'unavailable'};
   if(!r.ok||!j||!j.text)throw {code:'error'};
   var t=j.text.replace(/^\s*```(?:json)?/i,'').replace(/```\s*$/,'');var a=t.indexOf('{'),b=t.lastIndexOf('}');
   return JSON.parse(t.slice(a,b+1))};
  return f}
 if(n==='downloads')return {save:async function(o){var d=o.data,b=d instanceof Blob?d:new Blob([d],{type:/\.html$/.test(o.filename)?'text/html':'application/octet-stream'});var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=o.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}}
 return null}};
</script>'''
html=src.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>',shim+'\n<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>',1)
assert shim in html
html=html.replace("const SHARE_URL='https://claude.ai/artifact/1ZNkrVx6R3ie6JHfzNfgMM';","const SHARE_URL=location.origin+location.pathname;")
html=html.replace("An artifact","A web app") if False else html
# hide Google Drive button (not available outside Claude) and fix share copy
html=html.replace('<button class="pill" id="saveDrive" type="button">Save to Google Drive</button>','')
html=html.replace("$('saveDrive').onclick=saveDrive;","")
html=html.replace("opens in this app for anyone who has access to this artifact.","opens in this app for anyone you send it to.")
html=html.replace("Pages cannot publish new links by themselves, so there are two ways to share. ","Two ways to share. ")
html=html.replace("sign in as a contributor to keep them in your account","clear your browser data and they are gone")
html=html.replace("I need the Ask Claude permission, which is only available when this page is open inside Claude.","The AI service is not set up yet. The site owner needs to add the API key on the server.")
html=html.replace("Downloads arrive as .zip because Claude only allows certain download file types.","Files are packaged as .zip so slicers and CAD tools can import each one.")
open('index.html','w').write(html)
print(len(html))
