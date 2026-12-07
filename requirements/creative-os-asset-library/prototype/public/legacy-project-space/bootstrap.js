// Initialize only an empty browser profile; existing project-space drafts remain untouched.
if(!Object.keys(localStorage).some(key=>key.startsWith('ps-demo-'))){
 try{const seed=await fetch('/legacy-project-space/seed.json').then(r=>r.json());for(const [key,value] of Object.entries(seed)){if(key.startsWith('ps-demo-')&&typeof value==='string')localStorage.setItem(key,value)}}catch(error){console.warn('示例资料未载入',error)}
}
const read=key=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}};
function report(){
 const m=location.hash.match(/^#\/brand\/([^/]+)\/project\/([^/]+)\//);
 if(!m){parent.postMessage({type:'legacy-project-route',project:null},location.origin);return}
 const [,brandId,projectId]=m;
 const heading=document.querySelector('h1 input')?.value||document.querySelector('h1')?.textContent||projectId;
 parent.postMessage({type:'legacy-project-route',project:{brandId,projectId,projectName:heading,brand:read('ps-demo-brand-'+brandId),handbook:read('ps-demo-handbook-'+projectId),products:read('ps-demo-products-'+projectId)}},location.origin);
}
for(const method of ['pushState','replaceState']){const original=history[method].bind(history);history[method]=(...args)=>{const value=original(...args);requestAnimationFrame(report);return value}}
window.addEventListener('hashchange',()=>requestAnimationFrame(report));
window.addEventListener('storage',()=>requestAnimationFrame(report));
window.addEventListener('message',event=>{if(event.origin===location.origin&&event.source===parent&&event.data?.type==='legacy-request-snapshot')report()});
await import('/legacy-project-space/demo.js');
requestAnimationFrame(report);
