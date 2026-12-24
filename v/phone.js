// iPhone and iPad (and Safari on a Mac): Safari deletes what a page saved after a week of use without a visit. Opened from an icon on the home screen, it does not.
// So before learning there, the page shows how to add the icon. Not in the way: "later" closes it, and it comes back the next day. Other phones and computers never see it.
(()=>{const U=navigator.userAgent,mac=/Macintosh/.test(U),ios=/iPhone|iPad|iPod/.test(U)||(mac&&navigator.maxTouchPoints>1),saf=mac&&!ios&&/Safari\//.test(U)&&!/Chrome|Chromium|Edg|Firefox/.test(U);
if(!(ios||saf)||navigator.standalone||matchMedia('(display-mode: standalone)').matches)return;
const K='lp-home',day=new Date().toLocaleDateString('sv-SE'),get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const share='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="ריבוע עם חץ למעלה"><path d="M12 15V3M8 6.5 12 3l4 3.5M7 10H5.5A1.5 1.5 0 0 0 4 11.5v8A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H17"/></svg>';
const css=`#hs{border:0;padding:0;margin:0;width:100%;max-width:none;height:100%;max-height:none;background:light-dark(#fff,#14161f);color:light-dark(#1b1f3b,#e6e9f5);font:18px/1.55 Assistant,Arial,sans-serif;color-scheme:light dark}
:root[data-theme=light] #hs{color-scheme:light}:root[data-theme=dark] #hs{color-scheme:dark}
#hs>div{max-width:480px;margin:auto;padding:max(26px,env(safe-area-inset-top)) 22px max(26px,env(safe-area-inset-bottom));box-sizing:border-box;min-height:100%;display:flex;flex-direction:column;justify-content:center;gap:20px}
#hs h2{font:400 32px/1.15 "Secular One",Arial,sans-serif;margin:0;outline:0}#hs p{margin:0}#hs .im{width:76px;height:76px;display:block}
#hs ol{list-style:none;counter-reset:a;margin:0;padding:0;display:grid;gap:14px}#hs li{counter-increment:a;display:grid;grid-template-columns:38px 1fr;gap:12px;align-items:start}
#hs li::before{content:counter(a);width:38px;height:38px;border-radius:50%;background:#2d3475;color:#fff;font-weight:700;display:grid;place-items:center}
#hs li>div{padding-top:5px}#hs li b{font-weight:700}#hs li svg{vertical-align:-6px;margin-inline:3px;color:light-dark(#2f4cc4,#a9b9ff)}#hs li small{display:block;font-size:16px;color:light-dark(#555c78,#a5acc6)}
#hs .hsc{background:light-dark(#f4f6fb,#1b1e2a);border-radius:14px;padding:16px;display:grid;gap:10px}#hs .hsc strong{font:700 30px/1.1 "JetBrains Mono",monospace;letter-spacing:.06em}
#hs button{font:700 17px/1.2 Assistant,Arial,sans-serif;min-height:50px;border-radius:12px;border:1.5px solid light-dark(#d9dded,#343a52);background:transparent;color:inherit;padding:10px 18px;cursor:pointer}#hs button:focus-visible{outline:3px solid light-dark(#2f4cc4,#a9b9ff);outline-offset:3px}
#hm{font:600 16px/1.4 Assistant,Arial,sans-serif;background:none;border:0;color:inherit;text-decoration:underline;padding:12px 4px;min-height:44px;cursor:pointer}`;
const learned=()=>{if(get('lp-key'))return true;for(let i=0;i<localStorage.length;i++)if(/-v\d+$/.test(localStorage.key(i)))try{const s=JSON.parse(localStorage.getItem(localStorage.key(i)));if(Object.keys(s).some(k=>k[0]!=='$')||Object.keys(s.$idea||{}).length)return true}catch(e){}return false};
let d;
const open=()=>{if(!d){const st=document.createElement('style');st.textContent=css;document.head.append(st);d=document.createElement('dialog');d.id='hs';d.setAttribute('aria-labelledby','hs-t');
let had=false;try{had=learned()}catch(e){}
d.innerHTML=`<div><img class="im" src="/v/b/logo.svg" alt=""><h2 id="hs-t" tabindex="-1">${ios?'קודם מוסיפים למסך הבית':'רגע לפני שלומדים בספארי'}</h2>
<p>${ios?`ב${/iPad/.test(U)||mac?'אייפד':'אייפון'}, הדפדפן עלול למחוק את ההתקדמות אם לא נכנסים לאתר שבוע. כשנכנסים מאייקון במסך הבית, היא נשמרת.`:'ספארי עלול למחוק את ההתקדמות אם לא נכנסים לאתר שבוע. הכי פשוט לפתוח את האתר בכרום. רוצים להישאר בספארי? מוסיפים אותו ל־Dock.'}</p>
<ol>${ios?`<li><div>לוחצים על <b>שיתוף</b> ${share}<small>לא רואים אותו? לוחצים קודם על שלוש הנקודות.</small></div></li><li><div>גוללים למטה ובוחרים <b>הוספה למסך הבית</b></div></li><li><div>משאירים את <b>פתיחה ביישום רשת</b> דלוק, אם זה מופיע, ולוחצים <b>הוסף</b>.</div></li>`:`<li><div>לוחצים על <b>שיתוף</b> ${share} למעלה</div></li><li><div>בוחרים <b>הוספה ל־Dock</b></div></li>`}<li><div>סוגרים את הדף הזה, ומהיום <b>פותחים את LomedPro מהאייקון החדש</b>.</div></li></ol>
${had?'<div class="hsc"><p>כבר למדתם כאן? האייקון החדש מתחיל ריק. עם קוד, ההתקדמות עוברת אליו.</p><button type="button" id="hs-c">להכין לי קוד</button><p id="hs-o" role="status" hidden></p></div>':''}
<button type="button" id="hs-x">אחר כך, להמשיך כאן</button></div>`;
document.body.append(d);const shut=()=>{try{localStorage.setItem(K,day)}catch(e){}d.close()};d.querySelector('#hs-x').onclick=shut;d.addEventListener('cancel',shut);d.addEventListener('close',()=>{document.documentElement.style.overflow=''});
const c=d.querySelector('#hs-c');if(c)c.onclick=async()=>{const o=d.querySelector('#hs-o');o.hidden=false;o.textContent='רגע...';try{const r=await lpApi('POST','pair'),j=await r.json();if(!r.ok)throw 0;c.hidden=true;o.innerHTML='<strong dir="ltr"></strong><br>פותחים את האייקון החדש, יורדים ל"להמשיך ממכשיר אחר", לוחצים "יש לי קוד" וכותבים אותו. הקוד עובד 10 דקות.';o.querySelector('strong').textContent=j.code.slice(0,3)+' '+j.code.slice(3)}catch(e){o.textContent='אין חיבור לשרת. מנסים שוב בעוד רגע.'}}}
document.documentElement.style.overflow='hidden';d.showModal();d.scrollTop=0;d.querySelector('h2').focus({preventScroll:true})};
addEventListener('DOMContentLoaded',()=>{const at=document.querySelector('#devices .act2,#devices'),b=document.createElement('button');b.id='hm';b.type='button';b.textContent=ios?'איך מוסיפים למסך הבית':'למה לא כדאי ללמוד בספארי';b.onclick=open;if(at)at.append(b);
if(/^#c=/.test(location.hash)||get(K)===day)return;open()})})();
