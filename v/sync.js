// Gives a course page the same small save interface it has as a claude.ai artifact (claude.use('db'|'user')), backed by our own server.
// So one course file works in both places. data-c = the course's folder name, data-k = the page's localStorage key.
(()=>{const me=document.currentScript,C=me.dataset.c,K=me.dataset.k,GAP=60000,QUICK=6;
// how often to save: the first QUICK saves go out within seconds, so another device sees them right away. after that one more is allowed every GAP,
// because the free daily limit is shared by everyone
let left=QUICK,since=Date.now();const wait=()=>{const n=Date.now(),k=Math.floor((n-since)/GAP);if(k){left=Math.min(QUICK,left+k);since+=k*GAP}return left>0?Math.max(0,last+4000-n):since+GAP-n};
const today=new Date().toLocaleDateString('sv-SE');
const api=lpApi;
try{if(localStorage.getItem('limud-hit-'+C)!==today){localStorage.setItem('limud-hit-'+C,today);api('POST','hit',{c:C,w:'open'}).catch(()=>{})}}catch(e){}
if(window.claude&&claude.use)return;
let rev=0,cb=null,last=0,pend=null,timer=0,seen=false,sent='',bye='',pulled=0,dev='';
const snap=d=>cb&&cb({metadata:{fromCache:false,hasPendingWrites:false},exists:!!d,data:()=>d});
// what the page has saved on this device right now, in the form the page itself sends
const cur=()=>{let S={};try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){}const o={};for(const k in S)if(!k.startsWith('$t'))o[k]=S[k];return{s:JSON.stringify(o),ts:S.$ts||0,dev,p:S.$sum?S.$sum.p:null}};
// opening a page and looking around is not progress, and does not create anything on the server
const real=d=>{try{const o=JSON.parse(d.s);return Object.keys(o).some(k=>k[0]!=='$'&&o[k]&&(typeof o[k]!=='object'||Object.values(o[k]).some(Boolean)))||['$fin','$idea','$known','$exam'].some(k=>o[k]&&Object.keys(o[k]).length)||!!o.$rst}catch(e){return false}};
async function pull(){pulled=Date.now();const r=await api('GET','p/'+C);if(!r.ok)throw 0;const j=await r.json();if(!seen||j.rev!==rev){rev=j.rev;seen=true;snap(j.doc)}}
async function send(d,keep,leaving){const r=await api('PUT','p/'+C,leaving?{rev,doc:d,bye:1}:{rev,doc:d},keep),j=await r.json();
if(r.status===409){rev=j.rev;snap(j.doc);return send(cur())}   // another device saved meanwhile: the page merged both, save the result
if(!r.ok)throw r.status;rev=j.rev;sent=d.s;last=Date.now();if(left===QUICK)since=last;left=Math.max(0,left-1);if(j.doc){sent=j.doc.s;snap(j.doc)}}   // j.doc: the server joined this save with another device's
async function flush(){clearTimeout(timer);const p=pend;if(!p)return;pend=null;try{await send(cur());p.ok()}catch(e){if(!pend)pend=p;else p.ok();timer=setTimeout(flush,60000)}}
const doc={onSnapshot(f,bad){cb=f;const go=n=>pull().catch(()=>{if(n>5)return bad&&bad();setTimeout(()=>go(n+1),4000*n)});go(1);return()=>{cb=null}},
set(d){dev=d.dev;if(!real(d)||d.s===sent)return Promise.resolve();return new Promise(ok=>{if(pend)pend.ok();pend={ok};clearTimeout(timer);timer=setTimeout(flush,wait())})}};
// leaving the page (another app, another page, closing): save right now, because there may be no later
const leave=()=>{const d=cur();if(!seen||!real(d)||d.s===sent||d.s===bye)return;bye=d.s;const small=new Blob([JSON.stringify(d)]).size<60000;send(d,small,1).then(()=>{if(pend){clearTimeout(timer);pend.ok();pend=null}}).catch(()=>{bye=''})};
addEventListener('pagehide',leave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)leave();else if(seen&&Date.now()-pulled>4000)pull().catch(()=>{})});
addEventListener('online',()=>{if(pend)flush();else if(seen)pull().catch(()=>{})});
window.claude={use:async n=>n==='db'?{doc:()=>doc}:n==='user'?{id:async()=>'me'}:null};
})();
// the way back to the front page, under every course page
addEventListener('DOMContentLoaded',()=>{const f=document.createElement('footer');f.style.cssText='display:flex;flex-wrap:wrap;gap:4px 22px;justify-content:center;padding:18px 16px calc(96px + env(safe-area-inset-bottom));font:600 16px/1.4 Assistant,Arial,sans-serif';f.innerHTML='<a href="/" style="color:inherit;padding:10px 4px">כל הקורסים</a><a href="/#devices" style="color:inherit;padding:10px 4px">להמשיך ממכשיר אחר</a>';document.body.append(f)});
