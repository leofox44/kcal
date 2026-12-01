/* ===== Onglet Journal : affichage, ajout de repas, sport, photo ===== */

function render(){
  const tg=target(),t=totals(),budget=tg+t.sport,rem=budget-t.k;
  $('dateLbl').textContent=dk(curDate)===dk(new Date())?"Aujourd'hui":curDate.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  $('remain').textContent=r(rem);
  $('sObj').textContent=tg;
  $('sEat').textContent=r(t.k);
  $('sSport').textContent='+'+r(t.sport);
  $('ringC').style.strokeDashoffset=351.9*(1-Math.min(Math.max(t.k/budget,0),1));
  $('ringC').style.stroke=rem<0?'#ef4444':'#16a34a';
  $('hdrK').textContent=r(t.k)+' / '+r(budget)+' kcal';

  const m=macroT();
  $('macros').innerHTML=[['Protéines',t.p,m.p,'#3b82f6'],['Glucides',t.c,m.c,'#f59e0b'],['Lipides',t.l,m.l,'#ef4444']]
    .map(x=>`<div class="macro">${x[0]}<b>${r(x[1])} / ${r(x[2])} g</b><div class="bar"><i style="width:${Math.min(x[1]/x[2]*100,100)}%;background:${x[3]}"></i></div></div>`).join('');

  const d=day(),sn=snack();
  $('meals').innerHTML=MEALS.filter(ml=>ml.id!=='sn'||sn.yes||d.items.some(i=>i.meal==='sn')).map(ml=>{
    const its=d.items.filter(i=>i.meal===ml.id),k=its.reduce((a,i)=>a+i.k,0);
    return `<div class="card"><div class="mh"><div><b>${ml.n}</b><small>Conseillé : ~${mealBudget(ml.id,budget)} kcal</small></div><div class="kc">${r(k)} kcal</div></div>
    ${its.map(i=>`<div class="item"><div>${i.n}<small>${i.g?i.g+' g · ':''}P${r(i.p||0)} G${r(i.c||0)} L${r(i.l||0)}</small></div><div><b>${r(i.k)}</b><button class="del" onclick="delItem('${i.id}')">🗑</button></div></div>`).join('')}
    <button class="addbtn" onclick="openAdd('${ml.id}')">+ Ajouter</button></div>`;
  }).join('');

  renderAdvice(budget,t,sn,rem);
  $('sportList').innerHTML=d.sport.map((s,i)=>`${s.n} — ${s.min} min (+${r(s.k)} kcal) <a href="#" onclick="delSport(${i});return false">✕</a>`).join('<br>');
}

function renderAdvice(budget,t,sn,rem){
  let h='';
  if(!S.profile){
    h+=`<div class="tip">👋 Commence par remplir ton <b>profil</b> pour obtenir un objectif calorique personnalisé.</div>`;
  }else{
    if(rem<0){
      h+=`<div class="tip">⚠️ Tu dépasses ton objectif de <b>${r(-rem)} kcal</b>. Privilégie légumes et protéines maigres, et une marche peut aider.</div>`;
    }else{
      const nx=nextMeal();
      if(nx){
        const left=['bf','lu','sn','di'].filter(i=>(i!=='sn'||sn.yes)&&ord(i)>=ord(nx));
        const wsum=left.reduce((a,i)=>a+mealBudget(i,budget),0),share=r(rem*mealBudget(nx,budget)/wsum);
        h+=`<div class="tip ok">💡 Prochain repas : <b>${MEALS.find(x=>x.id===nx).n}</b> — vise environ <b>${share} kcal</b>.</div>`;
      }else h+=`<div class="tip ok">✅ Journée complète ! Il te reste ${r(rem)} kcal.</div>`;
    }
    h+=`<div class="tip ${sn.yes?'ok':''}">🍎 <b>Goûter ${sn.yes?'conseillé':'optionnel'}</b> — ${sn.why}</div>`;
  }
  $('advice').innerHTML=h;
}

/* ---- Ajout de plat ---- */
function openAdd(m,photo){
  curMeal=m;mealChips();
  $('aiRes').innerHTML='';$('prev').style.display='none';
  $('search').value='';$('searchRes').innerHTML='';
  $('mAdd').classList.add('show');
  if(photo)setTimeout(()=>$('photoIn').click(),250);
}
function mealChips(){
  $('mealChips').innerHTML=MEALS.map(x=>`<button class="chip ${x.id===curMeal?'act':''}" onclick="curMeal='${x.id}';mealChips()">${x.n}</button>`).join('');
}
function doSearch(){
  const q=$('search').value.toLowerCase().trim();
  if(!q){$('searchRes').innerHTML='';return}
  const res=FOODS.map((f,i)=>({f,i})).filter(o=>o.f.n.toLowerCase().includes(q)).slice(0,12);
  $('searchRes').innerHTML=res.map(o=>`<div class="res"><div>${o.f.n}<br><small>${o.f.k} kcal / 100 g</small></div><button onclick="pickFood(${o.i})">Choisir</button></div>`).join('')
    ||'<div class="note">Aucun résultat : utilise la saisie libre ou la photo.</div>';
}
function pickFood(i){
  const f=FOODS[i];pending=f;
  $('qName').textContent=f.n;
  $('qBase').textContent=`Pour 100 g : ${f.k} kcal · P ${f.p} · G ${f.c} · L ${f.l}`;
  $('qG').value=f.s;
  $('qQuick').innerHTML=[.5,1,1.5,2].map(x=>`<button class="chip" onclick="$('qG').value=${r(f.s*x)};updQ()">${r(f.s*x)} g</button>`).join('');
  updQ();$('mQty').classList.add('show');
}
function updQ(){
  const g=+$('qG').value||0,f=pending,x=g/100;
  $('qKcal').textContent=r(f.k*x);
  $('qMac').textContent=`P ${r(f.p*x)} g · G ${r(f.c*x)} g · L ${r(f.l*x)} g`;
}
function confirmQty(){
  const g=+$('qG').value||0;if(!g)return;
  const f=pending,x=g/100;
  pushItem({n:f.n,g,k:f.k*x,p:f.p*x,c:f.c*x,l:f.l*x});
  closeM('mQty');closeM('mAdd');
}
function addCustom(){
  const n=$('cName').value.trim(),k=+$('cKcal').value;
  if(!n||!k)return alert('Nom et calories requis');
  pushItem({n,g:+$('cG').value||0,k,p:0,c:0,l:0});
  $('cName').value='';$('cKcal').value='';$('cG').value='';
  closeM('mAdd');
}

/* ---- Photo + IA (Mammouth.ai) ---- */
function resizeImg(file,max=1024){
  return new Promise(res=>{
    const img=new Image();
    img.onload=()=>{
      const s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');
      c.width=img.width*s;c.height=img.height*s;
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      res(c.toDataURL('image/jpeg',.8));
    };
    img.src=URL.createObjectURL(file);
  });
}
async function onPhoto(inp){
  const f=inp.files[0];if(!f)return;
  const data=await resizeImg(f);
  $('prev').src=data;$('prev').style.display='block';
  const box=$('aiRes');
  if(!S.key){box.innerHTML='<div class="tip">🔑 Ajoute ta clé API dans <b>Profil → Réglages IA</b> pour analyser les photos.</div>';return}
  box.innerHTML='<div class="loader"><div class="spin"></div><br>Analyse du plat en cours…</div>';
  try{
    const resp=await fetch('https://api.mammouth.ai/v1/chat/completions',{
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+S.key},
      body:JSON.stringify({
        model:'gpt-4.1-mini',max_tokens:1000,
        messages:[{role:'user',content:[
          {type:'image_url',image_url:{url:data}},
          {type:'text',text:'Tu es nutritionniste. Identifie chaque aliment visible dans cette assiette, estime la quantité en grammes et les valeurs nutritionnelles pour cette quantité. Réponds UNIQUEMENT avec du JSON valide, sans texte autour, au format : {"items":[{"nom":"...","grammes":0,"kcal":0,"proteines":0,"glucides":0,"lipides":0}]}'}
        ]}]
      })
    });
    const j=await resp.json();
    if(j.error)throw new Error(j.error.message||JSON.stringify(j.error));
    const out=JSON.parse(j.choices[0].message.content.match(/\{[\s\S]*\}/)[0]);
    window._ai=out.items;
    const tot=out.items.reduce((a,i)=>a+i.kcal,0);
    box.innerHTML=`<h3 style="margin-top:12px">Résultat : ~${r(tot)} kcal</h3>`
      +out.items.map(i=>`<div class="res"><div>${i.nom}<br><small>~${i.grammes} g · P${r(i.proteines)} G${r(i.glucides)} L${r(i.lipides)}</small></div><b>${r(i.kcal)} kcal</b></div>`).join('')
      +`<button class="btn" onclick="addAI()">✅ Tout ajouter (${r(tot)} kcal)</button><div class="note">Estimation indicative.</div>`;
  }catch(e){
    box.innerHTML=`<div class="tip">❌ Erreur d'analyse : ${e.message}<br>Vérifie ta clé API et ta connexion.</div>`;
  }
  inp.value='';
}
function addAI(){
  (window._ai||[]).forEach(i=>pushItem({n:i.nom,g:i.grammes,k:i.kcal,p:i.proteines,c:i.glucides,l:i.lipides}));
  closeM('mAdd');
}

/* ---- Sport ---- */
let selSport=null;
function renderSportChips(){
  $('sportChips').innerHTML=SPORTS.map((s,i)=>`<button class="chip ${selSport===i?'act':''}" onclick="selSport=${i};renderSportChips()">${s[0]}</button>`).join('');
}
function addSport(){
  const min=+$('sportMin').value;
  if(selSport===null||!min)return alert('Choisis un sport et saisis la durée en minutes');
  const s=SPORTS[selSport],w=S.profile?S.profile.w:70;
  const k=s[1]*3.5*w/200*min;
  day().sport.push({n:s[0],min,k});
  $('sportMin').value='';selSport=null;
  renderSportChips();save();render();
}
function delSport(i){day().sport.splice(i,1);save();render()}

/* ---- Stats ---- */
function renderStats(){
  const days=[];
  for(let i=6;i>=0;i--){
    const d=new Date();d.setDate(d.getDate()-i);
    const e=S.days[dk(d)];
    days.push({l:d.toLocaleDateString('fr-FR',{weekday:'short'}).slice(0,3),k:e?e.items.reduce((a,x)=>a+x.k,0):0});
  }
  const max=Math.max(...days.map(d=>d.k),target());
  $('hist').innerHTML=days.map(d=>`<div><span>${r(d.k)}</span><i style="height:${d.k/max*90}px"></i>${d.l}</div>`).join('');
  const filled=days.filter(d=>d.k>0);
  $('histAvg').textContent=filled.length?`Moyenne : ${r(filled.reduce((a,d)=>a+d.k,0)/filled.length)} kcal/jour (objectif : ${target()} kcal)`:'Pas encore de données.';
  const p=S.profile;
  if(!p){$('bmiInfo').innerHTML='Remplis ton profil pour voir ton suivi.';return}
  const imc=p.w/Math.pow(p.h/100,2);
  const cat=imc<18.5?'Insuffisance pondérale':imc<25?'Poids normal':imc<30?'Surpoids':'Obésité';
  $('bmiInfo').innerHTML=`IMC : <b>${imc.toFixed(1)}</b> (${cat})<br>Métabolisme de base : <b>${r(bmr(p))} kcal</b><br>Dépense quotidienne estimée : <b>${r(bmr(p)*p.act)} kcal</b><br>Objectif calorique : <b>${target()} kcal</b>`;
}

/* ---- Démarrage du journal ---- */
renderSportChips();
mealChips();
render();