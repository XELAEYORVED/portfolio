// Écrit les cartes projets en dur dans index.html, pour que Google les lise sans exécuter le JavaScript.
// À lancer après chaque modification de projets.js :  node outils/generer.mjs
import {readFileSync,writeFileSync} from 'node:fs';
import vm from 'node:vm';
const racine=new URL('../',import.meta.url),lire=f=>readFileSync(new URL(f,racine),'utf8');
const ctx=vm.createContext({});ctx.window=ctx;
for(const f of['logos.js','projets.js','demos.js','cartes.js'])vm.runInContext(lire(f),ctx,{filename:f});
const {CARTES}=ctx;
let n=0;
const html=lire('index.html').replace(/<!--cartes:(\w+)-->[\s\S]*?<!--\/cartes-->/g,(_,r)=>{n++;return `<!--cartes:${r}-->${r==='liste'?CARTES.liste():CARTES.rubrique(r)}<!--/cartes-->`});
writeFileSync(new URL('index.html',racine),html);
console.log(`${n} blocs de cartes écrits dans index.html`);
