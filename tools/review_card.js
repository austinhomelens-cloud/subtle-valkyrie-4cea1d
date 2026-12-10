// Make Instagram-ready review graphics (1080x1350) from reviews/reviews.json.
// Usage: node tools/review_card.js            -> writes reviews/cards/<id>.png for every review missing a card
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const root=path.join(__dirname,'..');const list=JSON.parse(fs.readFileSync(path.join(root,'reviews/reviews.json'),'utf8'));
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const page=r=>{const n=r.text.length;const fs_=n<120?76:n<220?66:n<360?56:n<520?46:38;
return `<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300;1,400&family=Jost:wght@300;400&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;background:#F8F6F2;font-family:Jost;color:#2B2926;display:flex;flex-direction:column;padding:110px 100px 90px}
.q{font-family:'Cormorant Garamond';font-size:220px;line-height:.6;color:#BDB2A3;height:110px}
.stars{color:#B8955A;font-size:40px;letter-spacing:8px;margin:20px 0 40px}
.t{font-family:'Cormorant Garamond';font-style:italic;font-weight:300;font-size:${fs_}px;line-height:1.32;flex:1}
.who{font-size:22px;letter-spacing:.2em;text-transform:uppercase;margin-top:40px}.who span{display:block;color:#857B6F;letter-spacing:.08em;text-transform:none;font-size:24px;margin-top:8px}
.foot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #BDB2A3;padding-top:34px;margin-top:50px;font-size:20px;letter-spacing:.36em;text-transform:uppercase}
.foot b{font-weight:300;letter-spacing:.12em;font-size:34px}</style></head><body>
<div class="q">“</div><div class="stars">${'★'.repeat(r.rating||5)}</div><div class="t">${esc(r.text)}</div>
<div class="who">${esc(r.name)}<span>${esc(r.brokerage||(r.source==="google"?"Google review":"Verified client"))}</span></div>
<div class="foot"><span>Austin Home Lens</span><b>AHL</b></div></body></html>`};
(async()=>{const b=await chromium.launch();let made=0;
for(const r of list){const out=path.join(root,'reviews/cards',r.id+'.png');if(fs.existsSync(out))continue;
 const p=await b.newPage({viewport:{width:1080,height:1350}});await p.setContent(page(r));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
 await p.screenshot({path:out});await p.close();made++;console.log('card',out);}
await b.close();console.log('cards made:',made)})();
