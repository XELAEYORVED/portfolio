const ico=CARTES.ico;
document.getElementById('list').innerHTML=CARTES.liste();
document.querySelectorAll('[data-r]').forEach(g=>g.innerHTML=CARTES.rubrique(g.dataset.r));
{
// ---------- Écrans du téléphone (canvas 2D) ----------
const W=600,H=1300,F='-apple-system,BlinkMacSystemFont,Inter,system-ui,sans-serif';
const screen=draw=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const k={g,rect(x,y,w,h,r,f){g.fillStyle=f;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()},
   text(s,x,y,z,f,w=600,a='left',fam=F){g.fillStyle=f;g.font=`${w} ${z}px ${fam}`;g.textAlign=a;g.fillText(s,x,y)},
   grad(y0,y1,...cs){const q=g.createLinearGradient(0,y0,0,y1);cs.forEach((v,i)=>q.addColorStop(i/(cs.length-1),v));return q},
   ring(x,y,r,w,p,f,b){g.lineWidth=w;g.lineCap='round';g.strokeStyle=b;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.strokeStyle=f;g.beginPath();g.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*p);g.stroke()},
   bar(f){this.text('9:41',62,68,28,f,600);this.rect(465,46,62,28,9,f);k.rect(215,30,170,48,24,'#000')}};
  draw(k,g);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const SCREENS=[
 (k)=>{k.rect(0,0,W,H,0,'#07080c');k.bar('#fff');k.text('StudyPulse',300,660,64,'#fff',700,'center')},
 (k)=>{k.rect(0,0,W,H,0,'#f2f2f7');k.bar('#000');k.text('Candidats',44,190,62,'#000',700);k.text('Développeur full-stack',46,238,28,'#8e8e93',500);
  [['Profil A','TypeScript, React',.92,'#34c759'],['Profil B','Python, FastAPI',.81,'#34c759'],['Profil C','Java, Spring',.64,'#ff9f0a'],['Profil D','PHP, MySQL',.47,'#ff9f0a']].forEach(([n,s,p,c],i)=>{const y=285+i*166;k.rect(36,y,528,148,34,'#fff');k.text(n,66,y+66,34,'#000');k.text(s,66,y+106,25,'#8e8e93',400);k.ring(490,y+74,42,10,p,c,'#e5e5ea');k.text(Math.round(p*100),490,y+84,28,'#000',700,'center')});
  k.rect(36,975,410,112,34,'#e5e5ea');k.text('Pourquoi le profil A ?',66,1041,29,'#000',400);k.rect(120,1105,444,130,34,'#007aff');k.text('Il couvre 11 des 12',150,1161,29,'#fff',500);k.text('compétences demandées.',150,1200,29,'#fff',500)},
 (k)=>{k.rect(0,0,W,H,0,'#0b0d12');k.bar('#fff');const m='ui-monospace,Menlo,Consolas,monospace';k.rect(0,100,W,64,0,'#1b1f29');[['#ff5f57',44],['#febc2e',80],['#28c840',116]].forEach(([c,x])=>k.rect(x-11,121,22,22,11,c));k.text('root@alma',330,142,24,'#9aa4b8',500,'center',m);
  [['# useradd user1','#fff'],['# verifier 1','#fff'],['Question 1 : 50 %','#ffd479'],['  Il manque : user2','#ff8a80'],['',''],['# useradd user2','#fff'],['# verifier 1','#fff'],['Question 1 : 100 %','#7ee0a1'],['  Mission réussie.','#7ee0a1'],['',''],['# corriger','#fff'],['Note : 14.55 / 20','#ffd479'],['À revoir : étape 8','#8fc7ff'],['  Disques et LVM','#8fc7ff'],['',''],['',''],['#','#fff']].forEach(([s,c],i)=>k.text(s,34,230+i*57,29,c,500,'left',m));k.rect(62,1118,17,34,2,'#fff')},
 (k,g)=>{k.rect(0,0,W,H,0,k.grad(0,640,'#2b2d6e','#c2477f','#ff9a5a','#ffd98a'));g.fillStyle='#fff3c9';g.beginPath();g.arc(210,560,86,0,7);g.fill();k.rect(0,600,W,140,0,k.grad(600,740,'#ff9f6b','#51406f'));for(let i=0;i<8;i++)k.rect(210-60+i*4,612+i*15,120-i*8,5,2,'rgba(255,243,201,.75)');
  g.fillStyle='#3a2348';g.beginPath();g.moveTo(W,430);g.lineTo(520,470);g.lineTo(470,560);g.lineTo(390,620);g.lineTo(360,740);g.lineTo(W,740);g.fill();g.fillStyle='#5b3a3f';g.fillRect(0,736,W,H);
  g.fillStyle='#2c2a3a';g.beginPath();g.moveTo(275,736);g.lineTo(345,736);g.lineTo(720,H);g.lineTo(-100,H);g.fill();g.fillStyle='#ffd98a';[[745,20,4],[800,38,8],[885,64,13],[1010,100,20],[1180,150,30]].forEach(([y,h,w])=>g.fillRect(310-w/2,y,w,h));
  g.fillStyle='#e8544a';k.rect(385,850,112,66,16,'#e8544a');k.rect(400,824,82,48,14,'#ffb4a3');g.fillStyle='#111';g.fillRect(396,910,22,18);g.fillRect(466,910,22,18);
  k.rect(206,1108,150,24,12,'#f4e6c8');g.strokeStyle='#17131f';g.lineWidth=34;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(236,1096);g.lineTo(256,1030);g.lineTo(280,968);g.moveTo(326,1096);g.lineTo(318,1036);g.lineTo(280,968);g.stroke();g.strokeStyle='#f2f2f7';g.lineWidth=50;g.beginPath();g.moveTo(280,955);g.lineTo(296,880);g.stroke();g.lineWidth=19;g.beginPath();g.moveTo(292,880);g.lineTo(212,922);g.moveTo(300,880);g.lineTo(376,900);g.stroke();g.fillStyle='#c98a63';g.beginPath();g.arc(304,824,31,0,7);g.fill();
  k.bar('#fff');k.text('2 480 m',300,205,74,'#fff',700,'center');k.text('Malibu',300,250,30,'#ffe7c4',500,'center')},
 (k,g)=>{k.rect(0,0,W,H,0,k.grad(0,H,'#f7e9e4','#e9c9c4','#b98a95'));k.bar('#3a1f2a');k.text('Votre accord',44,190,60,'#3a1f2a',700);
  g.save();g.shadowColor='rgba(80,30,45,.4)';g.shadowBlur=60;g.shadowOffsetY=36;k.rect(165,430,270,350,46,k.grad(430,780,'#fbd9cf','#d98f8d'));g.restore();k.rect(188,560,224,198,30,k.grad(560,760,'#e9a08f','#b4566a'));k.rect(262,372,76,62,8,'#d9b98a');k.rect(240,270,120,112,20,'#2b1820');k.rect(180,448,16,300,8,'rgba(255,255,255,.55)');k.rect(232,610,136,84,8,'#fff6f0');k.text('N° 07',300,663,32,'#3a1f2a',600,'center');
  k.rect(36,860,440,104,34,'rgba(255,255,255,.72)');k.text('Plutôt frais ou boisé ?',66,922,29,'#3a1f2a',500);k.rect(330,984,234,92,34,'#3a1f2a');k.text('Boisé, doux',447,1040,29,'#fff',500,'center');k.rect(36,1096,500,104,34,'rgba(255,255,255,.72)');k.text('Santal, figue et iris alors.',66,1158,29,'#3a1f2a',500)},
 (k)=>{k.rect(0,0,W,H,0,'#000');k.bar('#fff');k.text('Aujourd’hui',44,190,62,'#fff',700);k.rect(36,235,528,420,44,'#1c1c1e');k.ring(215,445,140,34,.78,'#ff375f','#4a1220');k.ring(215,445,98,34,.6,'#a4f03f','#2f4310');k.ring(215,445,56,34,.9,'#40dcff','#0d3f49');
  [['Kihon','#ff375f','24 min'],['Kata','#a4f03f','3 / 5'],['Kumite','#40dcff','6 rounds']].forEach(([a,c,b],i)=>{k.text(a,395,345+i*102,27,c,600);k.text(b,395,384+i*102,32,'#fff',700)});
  k.rect(36,680,528,190,44,'#1c1c1e');k.text('Coach IA',70,742,28,'#a4f03f',600);k.text('Ajoute 2 séries de',70,790,32,'#fff',500);k.text('mae geri, jambe gauche.',70,832,32,'#fff',500);k.rect(36,895,528,190,44,'#1c1c1e');k.text('Saison',70,955,28,'#8e8e93',600);for(let i=0;i<17;i++)for(let j=0;j<3;j++)k.rect(70+i*27,975+j*27,21,21,5,['#2c2c2e','#3d5a1c','#6fa52c','#a4f03f'][(i*7+j*5+i*j)%4]);k.rect(36,1115,528,104,52,'#a4f03f');k.text('Commencer',300,1180,36,'#000',700,'center')},
 (k)=>{k.rect(0,0,W,H,0,'#f2f2f7');k.bar('#000');k.text('Ma carte',44,190,62,'#000',700);k.rect(36,235,528,700,48,k.grad(235,935,'#1f2a63','#3f56c9'));k.text('Club Mitsumine',76,315,38,'#fff',700);k.text('Membre',76,358,27,'#c5cdf7',500);k.rect(130,415,340,340,34,'#fff');
  const n=21,s=14;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=(a,b)=>i>=a&&i<a+7&&j>=b&&j<b+7;const q=(a,b)=>{const x=i-a,y=j-b,m=Math.max(Math.abs(x-3),Math.abs(y-3));return m!==2};const on=f(0,0)?q(0,0):f(14,0)?q(14,0):f(0,14)?q(0,14):((i*13+j*7+i*j*3)%5)<2;if(on)k.rect(153+i*s,438+j*s,s,s,1,'#111')}
  k.text('Présentez ce code au cours',300,820,27,'#dfe4ff',500,'center');k.text('Solde : 8 cours',300,880,36,'#fff',700,'center');k.rect(36,965,528,220,40,'#fff');k.text('Prochain cours',70,1025,27,'#8e8e93',500);k.text('Mardi, 19 h',70,1075,40,'#000',700);k.rect(70,1105,460,50,25,'#e5e5ea');k.rect(70,1105,310,50,25,'#34c759')}];

// ---------- Écrans de l'ordinateur ----------
const PW=1440,PH=900,PQ=innerWidth<760?.6:1,wide=draw=>{const c=document.createElement('canvas');c.width=PW*PQ;c.height=PH*PQ;const g=c.getContext('2d');g.scale(PQ,PQ);
  const k={g,rect(x,y,w,h,r,f){g.fillStyle=f;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()},text(s,x,y,z,f,w=600,a='left',fam=F){g.fillStyle=f;g.font=`${w} ${z}px ${fam}`;g.textAlign=a;g.fillText(s,x,y)},grad(y0,y1,...cs){const q=g.createLinearGradient(0,y0,0,y1);cs.forEach((v,i)=>q.addColorStop(i/(cs.length-1),v));return q},
   side(bg,on,list,ink,name){this.rect(0,0,290,PH,0,bg);this.text(name,40,84,34,ink,700);list.forEach((t,i)=>{if(!i)this.rect(22,126,246,58,14,on);this.text(t,46,164+i*66,25,ink,i?500:600)})}};
  draw(k,g);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const PCS=[
 k=>{k.rect(0,0,PW,PH,0,'#07080c');k.text('StudyPulse',720,470,84,'#fff',700,'center')},
 k=>{k.rect(0,0,PW,PH,0,'#f5f5f7');k.side('#fff','#e5f0ff',['Candidats','Offres','Chatbot','Réglages'],'#1d1d1f','RecruitMatch');k.text('Développeur full-stack',340,96,48,'#1d1d1f',700);k.rect(330,136,700,720,28,'#fff');[['Profil A','TypeScript, React, API',92,'#34c759'],['Profil B','Python, FastAPI',81,'#34c759'],['Profil C','Java, Spring',64,'#ff9f0a'],['Profil D','PHP, MySQL',47,'#ff9f0a'],['Profil E','C#, .NET',38,'#ff453a']].forEach(([n,s,p,c],i)=>{const y=170+i*134;k.rect(362,y+8,76,76,38,['#0a84ff','#5e5ce6','#ff9f0a','#ff375f','#30b0c7'][i]);k.text(n.slice(-1),400,y+59,36,'#fff',700,'center');k.text(n,464,y+42,29,'#1d1d1f');k.text(s,464,y+78,23,'#8e8e93',400);k.rect(770,y+38,150,14,7,'#e5e5ea');k.rect(770,y+38,150*p/100,14,7,c);k.text(p+' %',1002,y+54,27,'#1d1d1f',700,'right')});
  k.rect(1056,136,350,720,28,'#fff');k.text('Pourquoi A ?',1088,196,30,'#1d1d1f',700);[['TypeScript',1],['React',.95],['API REST',.9],['Tests',.72],['Docker',.3]].forEach(([t,v],i)=>{k.text(t,1088,262+i*78,24,'#6e6e73',500);k.rect(1088,276+i*78,286,16,8,'#e5e5ea');k.rect(1088,276+i*78,286*v,16,8,'#0a84ff')});k.rect(1088,690,286,130,24,'#0a84ff');k.text('Il couvre 11 des',1112,744,25,'#fff');k.text('12 compétences.',1112,782,25,'#fff')},
 k=>{k.rect(0,0,PW,PH,0,k.grad(0,PH,'#0b1c3a','#123b5e','#0c6a6a'));const m='ui-monospace,Menlo,Consolas,monospace';k.rect(57,47,1326,806,24,'rgba(255,255,255,.14)');k.rect(60,50,1320,800,22,'#0b0d12');['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>k.rect(88+i*34,74,22,22,11,c));k.text('python3 simulateur.py',720,94,25,'#8a93a6',500,'center',m);[['Roadmap : ███░░░░░░░░░░░ 3/14 étapes','#7ee0a1'],['Dernière note : 14.50/20      Erreurs notées : 12','#ffd479'],['',''],['┌─ MENU PRINCIPAL ─────────────────────────────','#8fc7ff'],['  1  Roadmap d’apprentissage','#fff'],['  2  Examen AVEC assistance','#fff'],['  3  Examen SANS assistance      2 h, oral, /20','#fff'],['  4  Entraînement par mission','#fff'],['  5  Mode oral','#fff'],['  6  Progression','#fff'],['  7  Reprendre la session','#fff'],['  8  Carnet d’erreurs','#fff'],['└──────────────────────────────────────────────','#8fc7ff'],['menu> _','#7ee0a1']].forEach(([s,c],i)=>k.text(s,110,168+i*49,31,c,500,'left',m))},
 (k,g)=>{k.rect(0,0,PW,PH,0,k.grad(0,470,'#2b2d6e','#c2477f','#ff9a5a','#ffd98a'));g.fillStyle='#fff3c9';g.beginPath();g.arc(520,400,100,0,7);g.fill();k.rect(0,440,PW,130,0,k.grad(440,570,'#ff9f6b','#51406f'));for(let i=0;i<8;i++)k.rect(445+i*5,452+i*14,150-i*10,6,3,'rgba(255,243,201,.75)');g.fillStyle='#3a2348';g.beginPath();g.moveTo(PW,190);g.lineTo(1280,240);g.lineTo(1180,350);g.lineTo(1010,430);g.lineTo(900,570);g.lineTo(PW,570);g.fill();g.fillStyle='#5b3a3f';g.fillRect(0,566,PW,PH);g.fillStyle='#2c2a3a';g.beginPath();g.moveTo(690,566);g.lineTo(790,566);g.lineTo(1420,PH);g.lineTo(60,PH);g.fill();g.fillStyle='#ffd98a';[[576,16,6],[616,34,12],[682,52,20],[778,96,34]].forEach(([y,h,w])=>g.fillRect(742-w/2,y,w,h));
  k.rect(930,628,150,84,20,'#e8544a');k.rect(950,596,110,58,18,'#ffb4a3');k.rect(940,704,30,24,4,'#111');k.rect(1040,704,30,24,4,'#111');k.rect(500,838,190,26,13,'#f4e6c8');g.strokeStyle='#17131f';g.lineWidth=36;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(538,824);g.lineTo(562,762);g.lineTo(590,706);g.moveTo(652,824);g.lineTo(640,766);g.lineTo(590,706);g.stroke();g.strokeStyle='#f2f2f7';g.lineWidth=54;g.beginPath();g.moveTo(590,690);g.lineTo(608,616);g.stroke();g.lineWidth=20;g.beginPath();g.moveTo(604,612);g.lineTo(516,660);g.moveTo(612,612);g.lineTo(698,634);g.stroke();g.fillStyle='#c98a63';g.beginPath();g.arc(618,554,34,0,7);g.fill();
  k.text('2 480 m',60,100,70,'#fff',700);k.text('Malibu',62,146,30,'#ffe7c4',500);k.rect(1180,52,200,64,32,'rgba(255,255,255,.24)');k.text('× 4 combo',1280,95,29,'#fff',700,'center')},
 (k,g)=>{k.rect(0,0,PW,PH,0,k.grad(0,PH,'#f9eeea','#ecd0ca'));k.text('Fragrance Lab',60,84,34,'#3a1f2a',700);['Collection','Mes accords','Chatbot'].forEach((t,i)=>k.text(t,980+i*160,84,24,'#7a5460',500));k.text('Votre accord',60,210,78,'#3a1f2a',700);k.text('se compose ici.',60,292,78,'#3a1f2a',700);k.rect(60,350,430,88,30,'#fff');k.text('Plutôt frais ou boisé ?',92,405,28,'#3a1f2a',500);k.rect(270,458,280,82,30,'#3a1f2a');k.text('Boisé, doux',410,509,28,'#fff',500,'center');k.rect(60,560,500,88,30,'#fff');k.text('Santal, figue et iris alors.',92,615,28,'#3a1f2a',500);k.rect(60,730,280,84,42,'#b4566a');k.text('Créer mon parfum',200,782,28,'#fff',600,'center');[[690,'#e9a08f','#b4566a','07',.82],[920,'#f0c27a','#b86f2e','12',1],[1180,'#b9c7e8','#5a6ca8','03',.82]].forEach(([x,a,b,n,z])=>{const h=400*z,w=230*z,y=690-h;g.save();g.shadowColor='rgba(80,30,45,.35)';g.shadowBlur=50;g.shadowOffsetY=30;k.rect(x,y,w,h,34,'#fff');g.restore();k.rect(x+16,y+h*.28,w-32,h*.68,24,k.grad(y+h*.28,y+h,a,b));k.rect(x+w*.36,y-56*z,w*.28,60*z,6,'#d9b98a');k.rect(x+w*.27,y-140*z,w*.46,92*z,12,'#2b1820');k.rect(x+w*.24,y+h*.52,w*.52,66*z,8,'#fff6f0');k.text('N° '+n,x+w/2,y+h*.52+44*z,28*z,'#3a1f2a',600,'center')})},
 k=>{k.rect(0,0,PW,PH,0,'#000');k.side('#111113','#2c2c2e',['Aujourd’hui','Syllabus','Examen blanc','Journal'],'#fff','Osu');k.rect(330,48,520,430,36,'#1c1c1e');k.ring=(x,y,r,w,p,f,b)=>{const g=k.g;g.lineWidth=w;g.lineCap='round';g.strokeStyle=b;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.strokeStyle=f;g.beginPath();g.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*p);g.stroke()};k.ring(520,263,140,34,.78,'#ff375f','#4a1220');k.ring(520,263,98,34,.6,'#a4f03f','#2f4310');k.ring(520,263,56,34,.9,'#40dcff','#0d3f49');[['Kihon','#ff375f'],['Kata','#a4f03f'],['Kumite','#40dcff']].forEach(([t,c],i)=>k.text(t,705,205+i*66,30,c));
  k.rect(880,48,520,430,36,'#1c1c1e');k.text('Coach IA',920,112,28,'#a4f03f');k.text('Séance du jour',920,170,42,'#fff',700);['Mae geri, 4 × 20','Pinan sono ichi, 5 fois','Kumite souple, 6 rounds','Étirements, 10 min'].forEach((t,i)=>{k.rect(920,214+i*62,440,1,0,'#38383a');k.text(t,920,256+i*62,27,'#d1d1d6',500)});k.rect(330,508,1070,344,36,'#1c1c1e');k.text('Saison',370,572,30,'#8e8e93');for(let i=0;i<34;i++)for(let j=0;j<6;j++)k.rect(370+i*29.6,604+j*36,24,28,6,['#2c2c2e','#3d5a1c','#6fa52c','#a4f03f'][(i*7+j*5+i*j)%4])},
 k=>{k.rect(0,0,PW,PH,0,'#f5f5f7');k.side('#1b2560','#3f56c9',['Membres','Cours','Cartes','Scanner'],'#fff','Mitsupass');k.text('Espace instructeur',340,96,48,'#1d1d1f',700);[['Présents','18','#34c759'],['À recharger','4','#ff9500'],['En négatif','1','#ff3b30']].forEach(([t,v,c],i)=>{k.rect(330+i*364,136,340,170,26,'#fff');k.text(t,362+i*364,188,25,'#6e6e73',500);k.text(v,362+i*364,276,76,c,700)});k.rect(330,334,1068,520,26,'#fff');[['Membre 1','12 cours','À jour','#34c759'],['Membre 2','8 cours','À jour','#34c759'],['Membre 3','2 cours','À recharger','#ff9500'],['Membre 4','-2 cours','En négatif','#ff3b30'],['Membre 5','5 cours','À jour','#34c759']].forEach(([n,s,e,c],i)=>{const y=354+i*98;if(i)k.rect(362,y,1004,2,0,'#ececf0');k.rect(362,y+20,58,58,29,'#d5dbf7');k.text(n,446,y+59,29,'#1d1d1f');k.text(s,800,y+59,28,'#6e6e73',500);k.rect(1130,y+24,226,50,25,c);k.text(e,1243,y+58,24,'#fff',600,'center')})}];
const canvas=document.getElementById('gl');let renderer;let sheetOpen=false;
try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true})}catch(e){canvas.remove()}
if(renderer){
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<760,touch=matchMedia('(hover:none)').matches;
let ratio=Math.min(devicePixelRatio||1,small?2:1.75);renderer.setPixelRatio(ratio);
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),FOV=26,VH=10,DIST=VH/2/Math.tan(FOV*Math.PI/360);
const cam=new THREE.PerspectiveCamera(FOV,1,1,80);cam.position.z=DIST;

// ---------- Studio photo : panneaux lumineux pour les reflets ----------
{const s=new THREE.Scene(),box=(x,y,z,w,h,d,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i)}));m.position.set(x,y,z);s.add(m)};
 s.add(new THREE.Mesh(new THREE.SphereGeometry(30,16,12),new THREE.MeshBasicMaterial({color:0x34363c,side:THREE.BackSide})));
 box(0,14,2,16,.5,10,7);box(-14,3,4,.5,14,5,5);box(14,1,6,.5,16,2.5,8);box(0,-13,0,20,.5,20,.5);box(3,4,16,5,2,.5,3);
 const p=new THREE.PMREMGenerator(renderer);scene.environment=p.fromScene(s,.03).texture}
const key=new THREE.DirectionalLight(0xffffff,1.35);key.position.set(-5,9,10);key.castShadow=true;key.shadow.mapSize.set(small?1024:2048,small?1024:2048);
Object.assign(key.shadow.camera,{left:-9,right:9,top:7,bottom:-7,near:1,far:30});key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.radius=5;scene.add(key);

// ---------- Le filet de métal : une courbe recalculée à chaque image ----------
const N=small?240:340,belt=new THREE.Object3D();
// Formes : centre du ruban (x,y,z) + direction de sa largeur
const T=Math.PI*2;
const SHAPES={
 vague(u,t,o){const s=(u-.5)*T*2.5;o[0]=s*.27-.62*Math.sin(s);o[1]=.62*Math.cos(s)+.1*Math.sin(s*.7+t*.7);o[2]=.42*Math.sin(s*.5+t*.45);o[3]=.18;o[4]=.5+.12*Math.sin(s*.6+t*.6);o[5]=.85},
 noeud(u,t,o){const s=u*T+.3,b=.07*Math.sin(t*.7);o[0]=(Math.sin(s)+2*Math.sin(2*s))*.4;o[1]=(Math.cos(s)-2*Math.cos(2*s))*.4;o[2]=-Math.sin(3*s)*(.42+b);const l=Math.hypot(o[0],o[1])||1;o[3]=o[0]/l*.75;o[4]=o[1]/l*.75;o[5]=.72},
 helice(u,t,o){const a=Math.PI/2+(u-.2)*T*1.17+.16*Math.sin(t*.5),r=.9+.05*Math.sin(u*9+t);o[0]=Math.cos(a)*r;o[1]=(u-.5)*1.7-.1;o[2]=Math.sin(a)*r;o[3]=0;o[4]=1;o[5]=0},
 cercle(u,t,o){const a=u*T*.93-1.3,r=1+(u-.5)*.09;o[0]=Math.cos(a)*r;o[1]=Math.sin(a)*r;o[2]=(u-.5)*.3+.04*Math.sin(a*2+t*.6);o[3]=Math.cos(a)*.4;o[4]=Math.sin(a)*.4;o[5]=.92}};
const FW=new Float32Array((N+1)*3),FN=new Float32Array((N+1)*3);const A=new Float64Array(6),B=new Float64Array(6),C=new Float64Array((N+1)*6);
const weave=(fa,fb,m,t)=>{
 for(let i=0;i<=N;i++){const u=i/N;fa(u,t,A);if(m>0)fb(u,t,B);for(let j=0;j<6;j++)C[i*6+j]=m>0?A[j]+(B[j]-A[j])*m:A[j]}
 // entre deux formes, le ruban s'ouvre en profondeur au lieu de se plier
 if(m>0&&m<1){const k=-3*Math.sin(Math.PI*m);for(let i=0;i<=N;i++)C[i*6+2]+=k*(i/N-.5)}
 // la largeur suit le ruban de proche en proche : aucune torsion brutale possible
 let wx=C[3],wy=C[4],wz=C[5];
 for(let i=0;i<=N;i++){const a=Math.max(0,i-1)*6,b=Math.min(N,i+1)*6,f=i*3;
  let tx=C[b]-C[a],ty=C[b+1]-C[a+1],tz=C[b+2]-C[a+2],l=Math.hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;
  const d=wx*tx+wy*ty+wz*tz;wx-=d*tx;wy-=d*ty;wz-=d*tz;l=Math.hypot(wx,wy,wz)||1;wx/=l;wy/=l;wz/=l;
  FW[f]=wx;FW[f+1]=wy;FW[f+2]=wz;FN[f]=ty*wz-tz*wy;FN[f+1]=tz*wx-tx*wz;FN[f+2]=tx*wy-ty*wx}};

const tube=(strands,R)=>{const g=new THREE.BufferGeometry(),V=strands*(N+1)*(R+1),p=new Float32Array(V*3),n=new Float32Array(V*3),a=new Float32Array(V*2),I=[];
 for(let s=0;s<strands;s++)for(let i=0;i<=N;i++)for(let k=0;k<=R;k++){const o=(s*(N+1)+i)*(R+1)+k;a[o*2]=i/N;a[o*2+1]=s;if(i<N&&k<R)I.push(o,o+R+1,o+1,o+1,o+R+1,o+R+2)}
 g.setAttribute('position',new THREE.BufferAttribute(p,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('normal',new THREE.BufferAttribute(n,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('uv',new THREE.BufferAttribute(a,2));g.setIndex(I);
 const CO=[],SI=[];for(let k=0;k<=R;k++){CO.push(Math.cos(k/R*Math.PI*2));SI.push(Math.sin(k/R*Math.PI*2))}
 return{g,p,n,strands,R,lay(rad){for(let s=0;s<strands;s++)for(let i=0;i<=N;i++){const c=i*6,f=i*3,r=rad(i/N),cx=C[c],cy=C[c+1],cz=C[c+2];
  for(let k=0;k<=R;k++){const co=CO[k],si=SI[k],o=((s*(N+1)+i)*(R+1)+k)*3,ax=FW[f]*co+FN[f]*si,ay=FW[f+1]*co+FN[f+1]*si,az=FW[f+2]*co+FN[f+2]*si;p[o]=cx+ax*r;p[o+1]=cy+ay*r;p[o+2]=cz+az*r;n[o]=ax;n[o+1]=ay;n[o+2]=az}}
  g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}}};
const mk=(g,m,sh=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=sh;o.frustumCulled=false;o.visible=false;scene.add(o);return o};
const taper=u=>Math.min(1,Math.max(.02,Math.sin(Math.PI*Math.min(1,Math.max(0,u)))*1.7))**.8;
const chrome=(()=>{const q=new THREE.Scene(),b=(x,y,z,w,h,d,i)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i*1.04)}));o.position.set(x,y,z);q.add(o)};q.add(new THREE.Mesh(new THREE.SphereGeometry(40,16,12),new THREE.MeshBasicMaterial({color:0x08090b,side:THREE.BackSide})));b(0,16,0,30,.5,9,5);b(0,15,16,30,.5,5,2.4);b(-16,2,4,.5,22,3,6);b(-15,0,13,.5,22,1.2,3);b(16,4,2,.5,20,6,3.4);b(5,-1,22,2.2,16,.5,2.2);b(-7,3,22,.8,20,.5,3.5);b(0,-16,4,34,.5,14,.55);return new THREE.PMREMGenerator(renderer).fromScene(q,0).texture})();
// Métal liquide : un filet de chrome dont l'épaisseur ondule
const mT=tube(1,small?20:28),metalL=mk(mT.g,new THREE.MeshPhysicalMaterial({color:0xdfe2e8,metalness:1,roughness:.045,envMap:chrome,envMapIntensity:1.15}));
const habille=(t,grow,w,clair)=>{metalL.material.emissive.setRGB(.06*clair,.062*clair,.067*clair);metalL.visible=true;metalL.position.copy(belt.position);metalL.rotation.copy(belt.rotation);metalL.scale.copy(belt.scale);const e=grow*1.02;mT.lay(u=>w*(.078+.03*Math.sin(u*15-t*.7)+.012*Math.sin(u*37+t*.5))*taper(u)*Math.min(1,Math.max(0,(e-u)*30)))};
// ---------- Le téléphone ----------
const phone=new THREE.Group();scene.add(phone);
const rr=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const metal=new THREE.MeshPhysicalMaterial({color:0x8d8a86,metalness:1,roughness:.28}),back=new THREE.MeshPhysicalMaterial({color:0x2a2b2f,metalness:.35,roughness:.42,clearcoat:.7,clearcoatRoughness:.25}),lens=new THREE.MeshPhysicalMaterial({color:0x050507,metalness:.2,roughness:.06,clearcoat:1});
const add=(g,m,x=0,y=0,z=0,p=phone)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
{const g=new THREE.ExtrudeGeometry(rr(.93,1.96,.145),{depth:.07,bevelSize:.02,bevelThickness:.02,bevelSegments:5,curveSegments:20});g.translate(0,0,-.035);add(g,metal)}
add(new THREE.ShapeGeometry(rr(.945,1.975,.15),20),new THREE.MeshBasicMaterial({color:0x000000}),0,0,.0565).castShadow=false;
{const b=add(new THREE.ShapeGeometry(rr(.93,1.96,.145),20),back,0,0,-.0565);b.rotation.y=Math.PI;b.castShadow=false}
const aCharger=[];const texs=SCREENS.map(screen);const vrai=(t,u)=>{const q=new Image();q.src='img/projets/'+u;q.decode().then(()=>{t.image=q;t.needsUpdate=true;aCharger.push(t);if(calm)requestAnimationFrame(n=>frame(n))}).catch(()=>{})};vrai(texs[0],'studypulse-tel.jpg');vrai(texs[4],'fragrance-tel.jpg');vrai(texs[5],'osu-main.jpg');
const sg=new THREE.ShapeGeometry(rr(.9,1.93,.128),24);{const p=sg.attributes.position,u=sg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/.9+.5,p.getY(i)/1.93+.5)}
const sm=new THREE.MeshBasicMaterial({map:texs[0],toneMapped:false});add(sg,sm,0,0,.058).castShadow=false;
{const m=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:1,roughness:.08,transparent:true,opacity:.07,depthWrite:false});const o=add(new THREE.ShapeGeometry(rr(.9,1.93,.128),24),m,0,0,.06);o.castShadow=false;o.receiveShadow=false}
{const g=new THREE.ExtrudeGeometry(rr(.2,.56,.1),{depth:.018,bevelSize:.012,bevelThickness:.012,bevelSegments:4,curveSegments:16});add(g,back,.28,.62,-.092)}
for(const y of[.76,.48]){const r=add(new THREE.CylinderGeometry(.088,.088,.03,40),metal,.28,y,-.108),l=add(new THREE.CylinderGeometry(.074,.074,.034,40),lens,.28,y,-.109);r.rotation.x=l.rotation.x=Math.PI/2}
add(new THREE.BoxGeometry(.016,.2,.03),metal,.487,.35,0);add(new THREE.BoxGeometry(.016,.13,.03),metal,-.487,.5,0);add(new THREE.BoxGeometry(.016,.13,.03),metal,-.487,.32,0);

// ---------- L'ordinateur portable ----------
const mac=new THREE.Group(),lid=new THREE.Group();scene.add(mac);mac.add(lid);
{const al=new THREE.MeshPhysicalMaterial({color:0xb9bbc0,metalness:.9,roughness:.34,envMapIntensity:.9}),slab=(w,h,d,q,m,p)=>{const g=new THREE.ExtrudeGeometry(rr(w,h,q),{depth:d,bevelSize:.012,bevelThickness:.012,bevelSegments:4,curveSegments:16});g.translate(0,0,-d/2);return add(g,m,0,0,0,p)};
 const base=slab(2.4,1.62,.045,.1,al,mac);base.rotation.x=-Math.PI/2;
 const kc=document.createElement('canvas');kc.width=1200;kc.height=800;const g=kc.getContext('2d');g.fillStyle='#a9abb0';g.fillRect(0,0,1200,800);g.fillStyle='#17181b';g.fillRect(90,70,1020,370);g.fillStyle='#2b2d32';for(let j=0;j<5;j++){let x=100;const n=j===4?9:14-(j>1?1:0);for(let i=0;i<n;i++){let w=1000/n;if(j===4)w=[70,70,70,90,380,90,70,80,80][i];g.beginPath();g.rect(x+4,82+j*70,w-8,58);g.fill();x+=w}}g.fillStyle='#9c9ea4';g.fillRect(400,480,400,270);g.strokeStyle='#85878d';g.lineWidth=3;g.strokeRect(400,480,400,270);
 const kt=new THREE.CanvasTexture(kc);kt.encoding=THREE.sRGBEncoding;kt.anisotropy=8;const kb=add(new THREE.PlaneGeometry(2.28,1.5),new THREE.MeshPhysicalMaterial({map:kt,metalness:.35,roughness:.5}),0,.0355,0,mac);kb.rotation.x=-Math.PI/2;kb.castShadow=false;
 lid.position.set(0,.036,-.79);const top=slab(2.4,1.56,.022,.1,al,lid);top.position.set(0,.8,0);const bz=add(new THREE.ShapeGeometry(rr(2.38,1.54,.09),16),new THREE.MeshBasicMaterial({color:0x060607}),0,.8,.0245,lid);bz.castShadow=false}
const pcT=PCS.map(wide);aCharger.push(...texs,...pcT);vrai(pcT[0],'studypulse-pc.jpg');vrai(pcT[4],'fragrance-pc.jpg');vrai(pcT[5],'osu-pc.jpg');const pcM=new THREE.MeshBasicMaterial({map:pcT[0],toneMapped:false});{const g=new THREE.PlaneGeometry(2.27,1.419);add(g,pcM,0,.815,.0265,lid).castShadow=false}
// ---------- Le portrait, en plaque 3D ----------
const card=new THREE.Group();scene.add(card);
{const g=new THREE.ExtrudeGeometry(rr(.9,1.69,.1),{depth:.05,bevelSize:.015,bevelThickness:.015,bevelSegments:4,curveSegments:16});g.translate(0,0,-.025);add(g,metal,0,0,0,card);
 const f=new THREE.ShapeGeometry(rr(.905,1.695,.1),24),p=f.attributes.position,u=f.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/.92*.658+.494,p.getY(i)/1.705+.5);
 const gris=new THREE.DataTexture(new Uint8Array([136,136,136,255]),1,1,THREE.RGBAFormat);gris.encoding=THREE.sRGBEncoding;gris.needsUpdate=true;const m=new THREE.MeshBasicMaterial({map:gris,toneMapped:false});add(f,m,0,0,.0405,card).castShadow=false;
 const b=add(new THREE.ShapeGeometry(rr(.905,1.695,.1),20),back,0,0,-.0405,card);b.rotation.y=Math.PI;
 const ph=document.querySelector('#apropos img'),pose=()=>{const t=new THREE.Texture(ph);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.needsUpdate=true;m.map=t;aCharger.push(t);document.documentElement.classList.add('gl');if(calm)requestAnimationFrame(n=>frame(n))};
 if(ph.complete&&ph.naturalWidth)pose();else{ph.addEventListener('load',pose,{once:true});ph.addEventListener('error',()=>card.visible=card.userData.off=false,{once:true})}}
// ---------- Étapes : chaque forme est accrochée à un bloc de la page ----------
const el=k=>document.querySelector(`[data-k=${k}]`),sRGB=h=>new THREE.Color(h).convertSRGBToLinear();
const show=document.getElementById('show'),stage=document.getElementById('stage'),arts=[...document.querySelectorAll('#list article')],way=document.getElementById('parcours'),dojo=document.getElementById('labo'),port=el('portrait');
let keys=[],vw=0,vh=0,px;
const measure=()=>{const nw=canvas.clientWidth,nh=canvas.clientHeight;if(nw!==vw||nh!==vh){vw=nw;vh=nh;px=VH/vh;renderer.setSize(vw,vh,false);cam.aspect=vw/vh;cam.updateProjectionMatrix();if(born!==null&&!vide)renderer.render(scene,cam)}
 const top=e=>e.getBoundingClientRect().top+scrollY,mid=e=>top(e)+e.offsetHeight/2-vh/2,wide=vw>=760;
 const h=stage.offsetHeight,s0=top(show),s1=s0+show.offsetHeight-h;
 keys=[
  {at:0,e:el('hero'),f:'vague',s:r=>Math.min(r.width*(wide?.24:.44),r.height*.66),r:[.35,-.3,.06]},
  {at:mid(port),e:port,f:'helice',w:.78,b:1,s:r=>r.height*.4,r:[.2,0,-.2]},
  {at:s0,e:stage,dy:.13,f:'helice',w:.78,b:1,s:r=>Math.min(r.height*.36,r.width*.5),r:[.2,0,-.24]},
  {at:s1,e:stage,dy:.13,f:'helice',w:.78,b:1,s:r=>Math.min(r.height*.36,r.width*.5),r:[.2,.12,-.24]},
  {at:s1+vh*.7,e:dojo,f:'vague',off:1,s:r=>vh*.4,r:[.3,-1,1.2]},
  {at:top(way),e:way,f:'vague',off:1,s:r=>vh*.4,r:[.3,1,0]},
  {at:top(el('noeud'))-vh*1.5,e:way,f:'vague',off:1,s:r=>vh*.4,r:[.3,1,0]},
  {at:mid(el('noeud')),e:el('noeud'),f:'vague',s:r=>Math.min(r.width*.27,r.height*.62),r:[.35,-.25,.03]},
  {at:mid(el('cercle')),e:el('cercle'),f:'cercle',w:.85,b:1,s:r=>Math.min(r.width*.47,r.height*.46),r:[-.2,.16,0]}];
};
const ease=x=>x<0?0:x>1?1:x*x*x*(x*(x*6-15)+10),mix=(a,b,m)=>a+(b-a)*m;
const place=k=>{const r=k.e.getBoundingClientRect();if(k.off)return{x:(vw/2+vh*1.1)*px,y:0,s:k.s(r)*px};return{x:(r.left+r.width/2-vw/2)*px,y:-(r.top+r.height*(.5+(k.dy||0))-vh/2)*px,s:k.s(r)*px}};
let mx=0,my=0,sx=0,sy=0,drag=null,dr=0,dv=0,born=null,sc=scrollY,last=0,flux=0,elan=0,lu=null,vide=false,yAvant=scrollY,file=0,saut=null,tour=0,qs=null,montre=0,vit=0;
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/vw-.5;my=e.clientY/vh-.5}if(drag!==null){dv=(e.clientX-drag)*.011;dr+=dv;drag=e.clientX}});
stage.addEventListener('pointerdown',e=>{drag=e.clientX;dv=0});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>drag=null);
const frame=now=>{
 const sway=calm?0:1,brut=Math.max(.004,(now-last)/1000||.016),dt=Math.min(.05,(now-last)/1000||.016),lisse=v=>1-Math.exp(-dt*v);last=now;if(born===null)born=now;
 // le métal coule plus vite et se tord quand on défile
 const ecart=Math.max(-1,Math.min(1,(scrollY-sc)/vh*3));elan+=(ecart-elan)*lisse(7);flux+=dt*(1+Math.abs(elan)*2.6);const t=calm?2:flux;
 if(touch){mx=Math.sin(now/1900)*.22;my=Math.cos(now/2500)*.2}
// défilement très rapide : le ruban s'efface tout de suite, puis se redessine à l'arrivée
 vit+=(Math.abs(scrollY-yAvant)/vh/brut-vit)*lisse(40);const vise=calm?0:Math.min(1,Math.max(0,(vit-2.5)/2));yAvant=scrollY;file+=(vise-file)*lisse(vise>file?45:4.5);if(vise>=1&&file>.6)file=1;
 sc+=(scrollY-sc)*(calm||file>.95?1:lisse(11));sx+=(mx-sx)*lisse(3.7);sy+=(my-sy)*lisse(3.7);
 let i=0;while(i<keys.length-2&&sc>=keys[i+1].at)i++;
 const a=keys[i],b=keys[i+1],m=ease((sc-a.at)/Math.max(1,b.at-a.at)),pa=place(a),pb=place(b);
 const cache=a.off&&b.off;metalL.visible=!cache;if(!cache){const trace=b.f==='cercle'&&a.f!=='cercle';if(trace)weave(SHAPES[m<.5?a.f:b.f],null,0,t);else weave(SHAPES[a.f],SHAPES[b.f],a.f===b.f?0:m,t);
 belt.position.set(mix(pa.x,pb.x,m),mix(pa.y,pb.y,m),0);belt.scale.setScalar(mix(pa.s,pb.s,m));
 belt.rotation.set(mix(a.r[0],b.r[0],m)+(sy*.35+elan*.4*(1-file))*sway,mix(a.r[1],b.r[1],m)+sx*.6*sway+Math.sin(t*.3)*.08*sway,mix(a.r[2],b.r[2],m));
 const grow=(calm?1:1-(1-Math.min(1,Math.max(0,(now-born)/2200)))**3)*(trace?Math.abs(1-2*m):1)*(1-file)**2;habille(t,grow,mix(a.w||1,b.w||1,m),mix(a.b||0,b.b||0,m))}
 {const q=port.getBoundingClientRect(),v=q.top<vh*1.1&&q.bottom>-vh*.1&&card.userData.off!==false;card.visible=v;if(v){const k=(q.top+q.height/2-vh/2)/vh;card.position.set((q.left+q.width/2-vw/2)*px,-(q.top+q.height/2-vh/2)*px,0);card.scale.setScalar(q.height*px*.88/1.72);card.rotation.set(sy*.2*sway+k*.25*sway,-.3+sx*.6*sway+(calm?0:k*1.1),.03)}}
 // téléphone : un demi-tour cache le changement d'écran
 const r=stage.getBoundingClientRect(),seen=r.top<vh*1.1&&r.bottom>-vh*.1;phone.visible=seen;
 if(seen){const c=vh*(vw<760?.72:.5);let p=0;arts.forEach((x,j)=>{const q=x.getBoundingClientRect(),y=q.top+q.height/2;if(j<arts.length-1){const n=arts[j+1].getBoundingClientRect(),y2=n.top+n.height/2;if(c>=y&&c<y2)p=j+(c-y)/(y2-y)}else if(c>=y)p=j});
   // les crans de la molette et du doigt sont lissés ; un grand saut ne fait qu'un seul tour, jamais une toupie
   const net=Math.min(texs.length-1,Math.max(0,Math.round(p)));let n;
   if(lu===null||calm){lu=p;saut=null;montre=net}
   if(!saut&&!calm&&(Math.abs(p-lu)>.9||file>.5)&&net!==montre)saut={de:tour,vers:tour>Math.PI?T*2:T,k:0,n:net};
   if(saut){saut.k=Math.min(1,saut.k+dt/.6);tour=mix(saut.de,saut.vers,ease(saut.k));const dos=tour>=saut.vers-Math.PI;if(!dos)saut.n=net;n=dos?saut.n:montre;
    if(saut.k>=1){if(net!==saut.n)saut={de:0,vers:T,k:0,n:net};else{lu=saut.n;saut=null;tour=0}}}
   else{lu+=(p-lu)*lisse(13);const f=Math.floor(lu),z=ease((lu-f-.22)/.56);tour=calm?0:z*T;n=Math.min(texs.length-1,f+(z>.5?1:0))}
   if(!saut||tour>=saut.vers-Math.PI)montre=n;if(sm.map!==texs[n])sm.map=texs[n];
  if(drag===null){const f=dt*60;dr+=dv*f;dv*=.94**f;if(Math.abs(dv)<.01)dr*=.97**f}
  const e=lu-Math.round(lu),qv=calm?.5:ease((e+.3)/.56);qs=qs===null||calm?qv:qs+(qv-qs)*lisse(16);const q=qs,X=(r.left+r.width/2-vw/2)*px,Y=-(r.top+r.height/2-vh/2)*px,SW=r.width*px,SH=r.height*px,ph=mix(.44,.66,q)*SH,lw=Math.min(SW*.98,SH*.86)*mix(1,.74,q),sp=sway*Math.sin(t*.6)*.04;
  phone.position.set(X+mix(.2,.07,q)*SW,Y-mix(.2,.07,q)*SH,mix(lw*.62,lw*.95,q));phone.scale.setScalar(ph/2*(1-mix(lw*.62,lw*.95,q)/DIST));phone.rotation.set(.06+sy*.25*sway,tour+mix(-.5,-.3,q)+sx*.5*sway+sp+dr,.04);
  const shut=calm?0:Math.abs(Math.sin(tour/2))**.8;mac.visible=true;mac.scale.setScalar(lw/2.4);mac.position.set(X-mix(.03,.12,q)*SW,Y+mix(-.13,.06,q)*SH,mix(0,-1.6,q));mac.rotation.set(.3+sy*.15*sway,mix(.16,.42,q)+sx*.35*sway-sp+dr*.6,0);lid.rotation.x=mix(-.24,Math.PI/2-.015,shut);if(pcM.map!==pcT[n])pcM.map=pcT[n];}else{mac.visible=false;lu=qs=saut=null;tour=0}
 // rien à l'écran : la carte graphique se repose
 const plein=metalL.visible||seen||card.visible;
 if(plein||!vide)renderer.render(scene,cam);vide=!plein};
// ---------- Préparation pendant la signature : tout est envoyé à la carte graphique avant le premier défilement ----------
let pret=false;
const prepare=()=>{if(!pret){pret=true;const v=[phone,mac,card,metalL].map(o=>[o,o.visible]);v.forEach(([o])=>o.visible=true);renderer.shadowMap.needsUpdate=true;renderer.render(scene,cam);renderer.clear();v.forEach(([o,x])=>o.visible=x);return true}
 const x=aCharger.shift();if(x){renderer.initTexture(x);return true}return false};
const rideau=(()=>{const s=document.getElementById('sig'),a=s&&s.getAnimations&&s.getAnimations().find(x=>x.animationName==='out');return()=>a&&a.playState!=='finished'?+a.currentTime||0:1e9})();
// ---------- Finesse automatique : si l'appareil peine, on baisse la résolution, pas la fluidité ----------
let somme=0,nb=0,avant=0,fige=false,hier=0;
const regle=n=>{const d=n-hier;hier=n;if(fige||d>250||document.hidden)return;somme+=d;if(++nb<50)return;const moy=somme/nb;somme=nb=0;
 if(avant){if(moy>avant*.92){ratio=Math.min(ratio/.8,small?2:1.75);renderer.setPixelRatio(ratio);fige=true;return}avant=0}
 if(moy>19.5&&ratio>1){avant=moy;ratio=Math.max(1,ratio*.8);renderer.setPixelRatio(ratio)}};
measure();const ro=new ResizeObserver(measure);ro.observe(document.body);addEventListener('resize',measure);
window.pfFrame=frame;
if(calm){const once=()=>requestAnimationFrame(frame);addEventListener('scroll',once,{passive:true});addEventListener('resize',once);once()}
else if(!window.pfStill){const loop=n=>{requestAnimationFrame(loop);const r=rideau();if(r<2400)return;const occupe=prepare();if(r<2850)return;if(!sheetOpen){if(!occupe)regle(n);frame(n)}else hier=n};requestAnimationFrame(loop)}
}
// ---------- Fiche projet : démo, conception, technologies ----------
const sheet=document.getElementById('sheet'),sc=document.getElementById('sc');let stopDemo=null,from=null;
const openP=id=>{const p=PROJETS.find(x=>x.id===id);if(!p||sheet.open)return;clean();from=document.activeElement;
 sc.innerHTML=`<header style="--a:${p.c[0]};--b:${p.c[1]}"><div>${ico(p)}</div><div><h2 id="sh">${p.n}</h2>${p.u?`<p>${p.u}</p>`:''}<p>${p.s}</p></div></header><a class="pill gh" href="${p.l||GITHUB}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8a11.5 11.5 0 00-3.6 22.400c.6.100.8-.200.8-.600v-2c-3.200.700-3.900-1.500-3.900-1.500-.500-1.300-1.300-1.700-1.300-1.700-1-.700.100-.700.100-.700 1.200.100 1.800 1.200 1.800 1.200 1 1.800 2.700 1.300 3.300 1 .100-.800.400-1.300.700-1.600-2.500-.300-5.200-1.300-5.200-5.700 0-1.200.500-2.300 1.200-3.100-.100-.300-.500-1.500.100-3 0 0 1-.300 3.200 1.200a11 11 0 015.800 0c2.200-1.500 3.200-1.200 3.200-1.200.600 1.500.200 2.700.100 3 .700.800 1.200 1.900 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.400.400.800 1.100.800 2.200v3.200c0 .400.200.700.800.600A11.500 11.500 0 0012 .8z"/></svg>${p.l?'Voir le code':'Voir mon GitHub'}</a>${p.w?` <a class="pill gh web" href="${p.w}" target="_blank" rel="noopener">Ouvrir le site</a>`:''}${DEMOS[id]?'<div id="demo"></div>':''}${p.im?`<h3>En images</h3><div class="gal${/^osu/.test(p.im[0])?" tel":""}">${p.im.map((x,i)=>`<img src="img/projets/${x}" loading="lazy" alt="${p.n}, image ${i+1}">`).join('')}</div>`:''}<h3>L’idée</h3><p class="lead">${p.i}</p>${p.e.length?`<h3>Comment c’est conçu</h3><ol id="st" style="list-style:none">${p.e.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`:''}${p.k.length?`<h3>Les technologies</h3><div id="tech"><ul>${p.k.filter(k=>!LOGOS[k].n).map(k=>`<li><i><img src="img/logos/${k}.svg" alt=""></i>${LOGOS[k].t}</li>`).join('')}</ul>${p.k.filter(k=>LOGOS[k].n).map(k=>`<p>${LOGOS[k].n}</p>`).join('')}</div>`:''}`;
 sheet.showModal();sheetOpen=true;document.documentElement.style.overflow='hidden';sc.scrollTop=0;if(DEMOS[id])stopDemo=DEMOS[id](document.getElementById('demo'));history.replaceState(null,'','#'+id)};
const clean=()=>{stopDemo&&stopDemo();stopDemo=null;sc.innerHTML=''};
sheet.addEventListener('close',()=>{if(sheet.open)return;clean();sheetOpen=false;document.documentElement.style.overflow='';history.replaceState(null,'','#projets');from&&from.focus({preventScroll:true})});
document.getElementById('x').onclick=()=>sheet.close();sheet.onclick=e=>{if(e.target===sheet)sheet.close()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)openP(b.dataset.p)});
if(location.hash.length>1)openP(location.hash.slice(1));
window.pfOpen=openP;
}
