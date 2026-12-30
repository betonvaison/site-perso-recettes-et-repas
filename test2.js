// Questionnaire, matériel et adaptation, avec base et Claude simulés : node test2.js [largeur]
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const W=+process.argv[2]||1100,b=await chromium.launch(),D={recipes:{},days:{},items:{},checks:{},settings:{},notes:{},profiles:{a:{n:'Alix',role:['allaite'],done:false},b:{n:'Sacha',role:['sport'],done:false}}};
for(const i of JSON.parse(fs.readFileSync('ids.json')))D.recipes[i]=JSON.parse(fs.readFileSync(`recettes/${i}.json`));
const mock=D=>{const L={},em=c=>L[c]?.forEach(f=>f({metadata:{fromCache:false},docs:Object.entries(D[c]).map(([id,d])=>({id,data:()=>d}))}));window.D=D;window.calls=0;
const db={collection:c=>({onSnapshot:f=>{(L[c]=L[c]||[]).push(f);setTimeout(()=>em(c),20)}}),doc:p=>{const[c,i]=p.split('/');return{set:async d=>{D[c][i]=JSON.parse(JSON.stringify(d));em(c)},delete:async()=>{delete D[c][i];em(c)}}}};
const sample=()=>{};sample.json=async p=>{calls++;window.prompt1=p;const o=JSON.parse(p.match(/\n(\{.*\})\n/)[1]);return Object.fromEntries(Object.keys(o).map((k,i)=>[k,i%3==2?{utile:false}:{utile:true,etapes:['Étape <b>A</b>','Étape B']}]))};
window.claude={use:async n=>n=='db'?db:n=='user'?{id:async()=>'u1',can:async()=>true}:n=='sample'?sample:null}};
const p=await b.newPage({viewport:{width:W,height:900}});p.setDefaultTimeout(4000);p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(mock,D);await p.goto('file://'+__dirname+'/index.html');
const shot=async n=>{await p.waitForTimeout(150);const w=await p.evaluate(()=>document.documentElement.scrollWidth);if(w>W)console.log('DÉBORDE',n,w);await p.screenshot({path:`captures/${n}-${W}.png`})};
const nx=()=>p.click('[data-a=qn]'),is=(c,m)=>console.log(c?'ok ':'KO ',m);
await p.click('[data-a=iam] >> text=Sacha');is(1,'accueil : qui es-tu');await p.fill('#q-n','');await nx();is(await p.locator('#q-n').count(),'prénom exigé');
await p.fill('#q-n','Test');await p.click('#qz >> text=Plus de protéines');is(await p.inputValue('#q-n')=='Test','prénom gardé');await p.click('#qz >> text=Jeudi');await shot('q1');await nx();await p.click('#qz >> text=Goûter');await p.click('#qz >> text=Café déca');await shot('q1b');await nx();
await p.click('#qz >> text=Pâtes');await nx();for(let i=0;i<2;i++)await p.click('#qz >> text=Champignons');await p.click('#qz >> text=Courge >> nth=0');await shot('q2');await nx();
await p.click('#qz >> text=Fruits à coque');await p.fill('#q-x','fenouil');await nx();await p.locator('#qz [data-s=tm][data-v="15"]').click();await shot('q3');await nx();
await p.click('#qz >> text=Machine à pâtes');await p.fill('#eqq','Four à pizza');await p.click('#eqf button');await p.waitForTimeout(100);is(await p.locator('#qz >> text=Four à pizza').count(),'appareil libre ajouté');await shot('q4');await nx();await shot('q5');
let prof=await p.evaluate(()=>D.profiles.b);is(prof&&prof.no[0]=='Champignons'&&prof.days[0]===3&&prof.alx=='fenouil'&&prof.uid=='u1'&&!prof.meals.includes('encas')&&prof.dr[0]=='Café déca','profil enregistré');
await p.click('[data-a=qgo]');await p.click('[data-a=opt][data-v=keep]');await p.click('[data-a=doit]');await p.waitForTimeout(200);
const R=await p.evaluate(()=>Object.entries(D.days).flatMap(([d,x])=>Object.entries(x.m).map(([s,m])=>[d,s,m.rest,D.recipes[m.r]])));
is(R.length==21,'21 repas');const t=r=>(r.n+r.i.join(' ')).toLowerCase();is(!R.some(x=>/champignon|fenouil|noix|amande|noisette|granola/.test(t(x[3]))),'interdits respectés');is(!R.some(x=>x[3].e?.includes('machine-pates')),'matériel absent exclu');
is(await p.locator('.sp[aria-pressed=true]').count()==1,'jour de sport repris');console.log(R.filter(x=>x[1]=='midi').map(x=>x[3].t+(x[2]?' restes':'')).join(', '));
await p.click('#nu');await shot('nous');await p.click('[data-a=adaptN] >> nth=0');await p.waitForTimeout(300);is(await p.evaluate(()=>calls)==1,'un seul appel par lot');console.log(await p.innerText('#toast'));
await p.goto('file://'+__dirname+'/index.html#recettes');await p.waitForTimeout(300);is(!await p.locator('#dlg[open]').count(),'pas de second questionnaire (déjà vu)');
await p.click('[data-a=rf][data-v=tout]');await p.fill('#rq','dahl');await p.click('.card');await p.waitForTimeout(100);is(/vitesse mijotage/.test(await p.innerText('#dlg')),'version Thermomix affichée');await shot('rec');
await p.click('#dlg [data-a=adapt] >> nth=0');await p.waitForTimeout(200);is(/<b>A<\/b>/.test(await p.innerText('#dlg')),'texte de Claude échappé');
await p.click('#dlg [data-a=close] >> nth=0');await p.click('nav a >> nth=2');await p.waitForTimeout(100);is(/décaféiné/.test(await p.innerText('#cl')),'boisson dans les courses');await shot('courses');
const n0=+await p.innerText('#cnt');await p.click('[data-a=drive]');await shot('drive');console.log(await p.getAttribute('#dl','href'));await p.click('[data-a=dok]');await p.click('[data-a=dno]');await p.waitForTimeout(100);is(+await p.innerText('#cnt')==n0-1,'mode drive coche un article');
await b.close()})().catch(e=>{console.log('KO',e.message.slice(0,300));process.exit(1)})
