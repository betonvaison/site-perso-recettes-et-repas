const s=require('fs').readFileSync('index.html','utf8'),a=s.indexOf('const $=i'),z=s.indexOf('/* Dessin');
eval(s.slice(a,z)+`;const fs=require('fs');const R=JSON.parse(fs.readFileSync('ids.json')).map(i=>JSON.parse(fs.readFileSync('recettes/'+i+'.json')));
for(const c of ['plat','encas','petit-déj'])console.log(c,rg(1,12).map(m=>R.filter(r=>r.c==c&&inS(r,m)).length).join(' '));
R.forEach(r=>{if(months(r).length<3)console.log(r.n,months(r))});
const g={};R.forEach(r=>r.i.forEach(l=>{const p=parse(l);(g[aisle(p.n)]??=new Set).add(line(p))}));for(const k in g)console.log(k,'=>',[...g[k]].join(' ; '))`);
