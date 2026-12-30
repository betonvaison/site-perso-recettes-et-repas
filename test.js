const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch(),docs={recipes:{},days:{},items:{},checks:{},settings:{},profiles:{},notes:{a:{t:'Premier exemple',c:0,pin:true,at:2},b:{t:'Second exemple',c:2,pin:false,at:1}}};
for(const i of JSON.parse(fs.readFileSync('ids.json')))docs.recipes[i]=JSON.parse(fs.readFileSync(`recettes/${i}.json`));
const mock=D=>{localStorage.setItem('nt-quiz','vu');const L={};const em=c=>L[c]?.forEach(f=>f({metadata:{fromCache:false},docs:Object.entries(D[c]).map(([id,d])=>({id,data:()=>d}))}));window.D=D;window.claude={use:async()=>({collection:c=>({onSnapshot:f=>{(L[c]=L[c]||[]).push(f);setTimeout(()=>em(c),20)}}),doc:p=>{const[c,i]=p.split('/');return{set:async d=>{D[c][i]=JSON.parse(JSON.stringify(d));em(c)},delete:async()=>{delete D[c][i];em(c)}}}})}};
const T=process.argv[2];const mk=async(w,h)=>{const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(4000);p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&!/ERR_|Failed/.test(m.text())&&console.log(m.text()));await p.addInitScript(mock,docs);await p.goto('file://'+__dirname+'/index.html');await p.waitForTimeout(400);return p};
if(T=='d'){const p=await mk(1200,900);
const comp=async()=>{await p.click('[data-a=compose]');await p.click('[data-a=doit]');await p.waitForTimeout(200)};
await comp();await p.click('[data-a=next]');await comp();await p.click('[data-a=today]');
docs.days=await p.evaluate(()=>D.days);
for(const[d,x]of Object.entries(docs.days))console.log(d,JSON.stringify(x.m));
await p.screenshot({path:'captures/a.png'});
await p.click('.sp >> nth=0');await p.click('.day .m >> nth=0');await p.selectOption('#sw',{index:2});await p.waitForTimeout(100);
await p.click('.day .m >> nth=0');await p.fill('#ftq','Resto');await p.click('#ft button');console.log(await p.innerText('.day >> nth=0'));
await p.click('nav a >> nth=2');await p.click('#fut');await p.fill('#aiq','couches');await p.click('#ai button');await p.click('.ck input >> nth=0');await p.waitForTimeout(200);console.log((await p.innerText('#cl')).replace(/\n+/g,' | '));console.log(JSON.stringify(await p.evaluate(()=>D.checks)));
await p.screenshot({path:'captures/b.png'});
await p.click('nav a >> nth=1');await p.waitForTimeout(100);await p.click('[data-a=newr]');await p.fill('#e-n','Test');await p.fill('#e-i','1 kg tomates\n2 œufs');await p.click('#rf2 .p');await p.waitForTimeout(100);console.log(await p.innerText('#dlg'));await p.click('[data-a=edit]');await p.click('[data-a=delr]');await p.click('[data-a=delr]');
await p.screenshot({path:'captures/c.png'});
await p.click('nav a >> nth=3');await p.waitForTimeout(100);await p.screenshot({path:'captures/d.png'});
await p.click('nav a >> nth=4');await p.waitForTimeout(100);await p.locator('.note textarea').first().fill('Bonjour');await p.waitForTimeout(800);console.log(Object.values(await p.evaluate(()=>D.notes)).map(n=>n.t.slice(0,20)));
}else{const q=await mk(390,844);await q.click('[data-a=compose]');await q.click('[data-a=doit]');await q.waitForTimeout(200);let i=0;const s=async()=>{const o=await q.evaluate(()=>document.documentElement.scrollWidth);console.log('w',o);await q.screenshot({path:`captures/m${i++}.png`})};
await s();await q.click('[data-v=mois]');await s();await q.click('.mo .now');await q.waitForTimeout(100);await s();await q.click('[data-a=recipe] >> nth=0');await s();await q.click('[data-a=close]');for(const k of[1,2,3,4]){await q.click(`nav a >> nth=${k}`);await q.waitForTimeout(150);await s()}
}await b.close();
// couverture saison
})()
