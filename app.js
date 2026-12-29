const balanceEl=document.getElementById('balance');
let balance=10000;
const games={
  Crash:{icon:'🚀',desc:'Une partie de Crash en crédits virtuels.',outcomes:['Le multiplicateur a stoppé. Réessaie en démo.','Belle manche de démonstration !','Fin de partie : mise virtuelle perdue.']},
  Mines:{icon:'💎',desc:'Choisis une mise virtuelle et découvre les cases.',outcomes:['Case bonus trouvée !','Une mine virtuelle : manche terminée.','Partie terminée en mode démo.']},
  Dice:{icon:'🎲',desc:'Lance un dé virtuel pour cette démonstration.',outcomes:['Résultat : 4.','Résultat : 2.','Résultat : 6.']},
  Roulette:{icon:'🎡',desc:'La roue tourne uniquement en mode démonstration.',outcomes:['La roue s’arrête sur 17 rouge.','La roue s’arrête sur 8 noir.','La roue s’arrête sur 0.']},
  Cases:{icon:'🎁',desc:'Ouvre une caisse virtuelle.',outcomes:['Tu as découvert un objet commun.','Caisse ouverte : objet rare de démo !']},
  Slots:{icon:'🎰',desc:'Fais tourner les rouleaux virtuels.',outcomes:['🍒 🍋 🍒 — belle tentative !','7️⃣ 7️⃣ ⭐ — combinaison démo !']},
  Coinflip:{icon:'🪙',desc:'Pile ou face, sans valeur réelle.',outcomes:['La pièce tombe sur PILE.','La pièce tombe sur FACE.']},
  Rewards:{icon:'🎁',desc:'Les récompenses sont désactivées dans cette maquette.',outcomes:['Aucune récompense réelle disponible.']},
  Affiliates:{icon:'♧',desc:'Espace affiliés de démonstration.',outcomes:['Les fonctions affiliés seront ajoutées dans une future version.']},
  Leaderboard:{icon:'🏆',desc:'Classement fictif de démonstration.',outcomes:['Le classement de démonstration est affiché sur la page d’accueil.']},
  History:{icon:'◴',desc:'Historique local de cette session.',outcomes:['Aucune autre activité dans cette session.']},
  Settings:{icon:'⚙',desc:'Paramètres de la maquette.',outcomes:['Paramètres de démonstration.']},
  Help:{icon:'ⓘ',desc:'Aide REDZONE.',outcomes:['Cette version fonctionne uniquement en crédits virtuels.']}
};
let current='Crash';
function money(n){return n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\u202f/g,' ')}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.style.display='block';setTimeout(()=>t.style.display='none',2300)}
function showPage(name){
  document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  const panel=document.getElementById('gamePanel');
  const isHome=name==='Casino';
  panel.classList.toggle('hidden',isHome);
  document.querySelector('.hero').classList.toggle('hidden',!isHome);
  document.querySelector('.game-grid').classList.toggle('hidden',!isHome);
  document.querySelector('.lower-grid').classList.toggle('hidden',!isHome);
  if(!isHome){current=games[name]?name:'Crash';document.getElementById('gameTitle').textContent=name;document.getElementById('gameDescription').textContent=games[name]?.desc||'Page de démonstration.';document.getElementById('playVisual').textContent=games[name]?.icon||'♛';document.getElementById('result').textContent='Choisis une mise et lance une partie.';document.getElementById('playBtn').textContent=(['Rewards','Affiliates','Leaderboard','History','Settings','Help'].includes(name))?'Voir la démo':'Jouer en démo';}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b)showPage(b.dataset.page)});
document.getElementById('playBtn').addEventListener('click',()=>{
 const bet=Math.floor(Number(document.getElementById('bet').value));
 const result=document.getElementById('result');
 if(!Number.isFinite(bet)||bet<1||bet>1000){result.textContent='Mise démo autorisée : entre 1 et 1 000 CR.';return}
 if(!['Crash','Mines','Dice','Roulette','Cases','Slots','Coinflip'].includes(current)){result.textContent=games[current]?.outcomes[0]||'Mode démo.';return}
 if(bet>balance){result.textContent='Crédits virtuels insuffisants.';return}
 balance-=bet;
 const won=Math.random()>.48;
 const gain=won?Math.floor(bet*(1.2+Math.random()*1.8)):0;
 if(won)balance+=bet+gain;
 balanceEl.textContent=money(balance);
 const outcomes=games[current].outcomes;
 result.textContent=won?`${outcomes[Math.floor(Math.random()*outcomes.length)]} +${gain} CR virtuels.`:`${outcomes[Math.floor(Math.random()*outcomes.length)]} -${bet} CR virtuels.`;
});
document.getElementById('walletBtn').addEventListener('click',()=>toast('Portefeuille démo : aucun dépôt ni retrait réel.'));
document.getElementById('communityBtn').addEventListener('click',()=>toast('Lien communautaire non configuré.'));
document.getElementById('chatForm').addEventListener('submit',e=>{
 e.preventDefault();const input=document.getElementById('chatText');const val=input.value.trim();if(!val)return;
 const msg=document.createElement('div');msg.className='message';
 const avatar=document.createElement('span');avatar.className='avatar';avatar.textContent='I';
 const body=document.createElement('div');const name=document.createElement('b');name.textContent='Invité';const p=document.createElement('p');p.textContent=val;
 body.append(name,p);msg.append(avatar,body);document.getElementById('messages').append(msg);input.value='';
 document.getElementById('messages').scrollTop=document.getElementById('messages').scrollHeight;
});
