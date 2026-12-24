{
// ---------- Parcours : l'année défile, l'étape lue est nette, les autres s'effacent ----------
const L=[...document.querySelectorAll('#way ol>li')],T=L.map(l=>l.firstElementChild),bar=document.querySelector('#rail b'),dig=document.querySelector('.od span:last-child i'),cap=document.getElementById('cap'),
 C=['Les bases','Premier stage','Deuxième stage','Diplôme attendu'],still=matchMedia('(prefers-reduced-motion:reduce)').matches;let cur=0,tm,H=innerHeight,LW=innerWidth,att=false;
const go=()=>{att=false;const c=H*(innerWidth>760?.5:.62),D=L.map(l=>{const r=l.getBoundingClientRect();return(r.top+r.height/2-c)/r.height});
 let n=0;D.forEach((d,i)=>{if(Math.abs(d)<Math.abs(D[n]))n=i;if(!still){const k=Math.min(1,Math.max(0,(Math.abs(d)-.22)/.5));T[i].style.opacity=1-k*.82;T[i].style.transform=`translateY(${Math.sign(d)*k*26}px)`}});
 bar.style.transform=`scaleX(${Math.min(1,Math.max(0,(n-D[n]+.5)/L.length))})`;
 if(n!==cur){cur=n;dig.style.transform=`translateY(-${n}em)`;cap.style.opacity=0;clearTimeout(tm);tm=setTimeout(()=>{cap.textContent=C[n];cap.style.opacity=1},280)}};
const plus=()=>{if(!att){att=true;requestAnimationFrame(go)}};
// sur téléphone, la barre d'adresse change la hauteur : on l'ignore pour éviter les sauts
addEventListener('scroll',plus,{passive:true});addEventListener('resize',()=>{if(innerWidth!==LW||innerWidth>760){LW=innerWidth;H=innerHeight}plus()});go();
}
