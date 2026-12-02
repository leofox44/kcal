/* ===== Onglet Profil : données personnelles, objectifs, clé API ===== */

function loadProfile(){
  const p=S.profile;
  $('apiKey').value=S.key||'';
  if(!p)return;
  $('pSex').value=p.sex;$('pAge').value=p.age;$('pW').value=p.w;$('pH').value=p.h;
  $('pAct').value=p.act;$('pGoal').value=p.goal;$('pReg').value=p.reg;
  $('calcInfo').textContent=`Ton objectif actuel : ${target()} kcal/jour.`;
}

function saveProfile(){
  const p={
    sex:$('pSex').value,age:+$('pAge').value,w:+$('pW').value,h:+$('pH').value,
    act:+$('pAct').value,goal:+$('pGoal').value,reg:$('pReg').value
  };
  if(!p.age||!p.w||!p.h)return alert('Merci de remplir âge, poids et taille');
  S.profile=p;save();
  $('calcInfo').textContent=`✅ Enregistré ! Ton objectif : ${target()} kcal/jour.`;
  render();
}

function saveKey(){
  S.key=$('apiKey').value.trim();save();
  alert(S.key?'Clé enregistrée ✅':'Clé supprimée');
}