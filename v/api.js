// The one way pages talk to the server: lpApi(method, path, body, keepalive) -> Response.
// On GitHub (data-api is set) the server is another site, where Safari blocks cookies. So the browser keeps its own random key and sends it inside
// one plain POST: no preflight, one request each time. Without data-api the page is on the server itself, and the key is in its HttpOnly cookie.
// Some networks close Chrome's connections to Cloudflare. data-api2 is a bridge to the same server at another company:
// when the direct way fails, the bridge is tried, and used first for the rest of that day.
(()=>{const D=document.currentScript.dataset,TO=D.api||'',T2=D.api2||'',K='lp-key',WAY='lp-way',day=new Date().toLocaleDateString('sv-SE');let mem='',alt=false;
try{alt=localStorage.getItem(WAY)===day}catch(e){}
const key=()=>{try{return localStorage.getItem(K)||mem}catch(e){return mem}},put=k=>{mem=k;try{k?localStorage.setItem(K,k):localStorage.removeItem(K)}catch(e){}};
const say=o=>Promise.resolve(new Response(JSON.stringify(o)));
// a connection that broke usually works on the second try, because the browser opens a new one
const go=(u,o)=>fetch(u,o).catch(e=>{if(o.keepalive)throw e;return new Promise(ok=>setTimeout(ok,400)).then(()=>fetch(u,o))});
// a page that is closing gets one try only, by the way that worked last
const both=async o=>{const a=alt&&T2?[T2,TO]:[TO,T2];if(o.keepalive||!T2)return go(a[0],o);
for(const[i,u]of a.entries()){const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(u,{...o,signal:c.signal});if(u===T2&&r.status>=500)throw 0;if((u===T2)!==alt){alt=u===T2;try{alt?localStorage.setItem(WAY,day):localStorage.removeItem(WAY)}catch(e){}}return r}catch(e){if(i)throw e}finally{clearTimeout(t)}}};
window.lpApi=async(m,p,b,keep)=>{
if(!TO)return go('/api/'+p,{method:m,headers:b?{'Content-Type':'application/json'}:{},body:b?JSON.stringify(b):undefined,keepalive:!!keep});
let k=key();
if(!k){if(m==='PUT'||p==='pair'){k=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');put(k);if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
else if(p==='all')return say({me:false,courses:{}});else if(m==='GET')return say({rev:0,doc:null});else if(p==='me')return say({ok:true})}
const r=await both({method:'POST',body:JSON.stringify({m,p,k,b}),keepalive:!!keep});
if(r.ok&&p==='join'){const j=await r.clone().json();if(j.k)put(j.k)}
if(r.ok&&p==='me'&&m==='DELETE')put('');
return r};
// counts that this page was opened: once a day for each page on each device, without who. lp-mine: the owner's own devices are not counted
window.lpHit=c=>{try{const L=localStorage,g='limud-hit-';if(L.getItem('lp-mine')||L.getItem(g+c)===day)return;L.setItem(g+c,day);const f=L.getItem(g+'all')!==day;if(f)L.setItem(g+'all',day);
const n=navigator,i=/iPhone|iPad|iPod/.test(n.userAgent)||n.platform==='MacIntel'&&n.maxTouchPoints>1;
lpApi('POST','hit',{c,w:'open',...(f?{f:1,t:matchMedia('(pointer:coarse)').matches?'ph':'pc',i:+i,a:+!!(n.standalone||matchMedia('(display-mode:standalone)').matches)}:{})}).catch(()=>{})}catch(e){}}})();
