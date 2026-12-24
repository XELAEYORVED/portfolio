// Les cartes projets de la page, dessinées à partir de projets.js.
// Utilisé par le navigateur ET par outils/generer.mjs, qui écrit les mêmes cartes en dur dans index.html pour Google.
window.CARTES={
 ico:p=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p.g}</svg>`,
 liste:()=>PROJETS.filter(p=>p.f).map(p=>`<article><p class="st">${p.s}</p><h3>${p.n}</h3><p>${p.d}</p><button class="pill go" data-p="${p.id}">Voir le projet et la démo</button></article>`).join(''),
 rubrique:r=>PROJETS.filter(p=>p.r===r).map(p=>`<button class="app" data-p="${p.id}" style="--a:${p.c[0]};--b:${p.c[1]}">${CARTES.ico(p)}<small${p.u?' style="margin-bottom:22px"':''}>${p.s}</small><strong>${p.n}</strong>${p.u?`<span style="margin-bottom:0;font-weight:600">${p.u}</span>`:''}<span>${p.d}</span><em>${DEMOS[p.id]?'Ouvrir la démo':'En savoir plus'}</em></button>`).join('')
};
