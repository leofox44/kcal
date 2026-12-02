/* ===== Onglet Portions : calcul, gestion des aliments, saisie IA ===== */

let portMeal='lu',portSel=null,foodFormNew=false,foodFormEditing=false;

function renderPortion(){
  portMeal=nextMeal()||guessMeal();
  $('v-portion').innerHTML=`
    <div class="card">
      <h2>⚖️ Quelle portion puis-je manger ?</h2>
      <div class="note">Je calcule la quantité idéale d'un aliment selon ce qu'il te reste à manger.</div>
      <label>Repas</label><div class="chips" id="portChips"></div>
      <label>Catégorie</label><select id="portCat" onchange="fillPortFoods()"></select>
      <label>Aliment</label><select id="portFood" onchange="onPortFoodChange()"></select>
      <div id="portRes"></div>
    </div>
    <div class="card">
      <h2>🛠 Gérer les aliments</h2>
      <label for="foodAIAsk">Demander à l’IA</label>
      <input id="foodAIAsk" placeholder="ex. tranche de pain complet, banane">
      <div class="row">
        <button id="foodAICalc" class="btn" onclick="calculateFoodAI()">Calculer</button>
        <button class="btn sec" onclick="copyFoodAIPrompt()">Copier le prompt</button>
      </div>
      <div id="foodAIStatus" class="note" role="status" aria-live="polite"></div>
      <hr>
      <label>Nom</label><input id="foodName" readonly>
      <label>Catégorie</label><select id="foodCat" disabled></select>
      <label>Mode</label>
      <select id="foodMode" onchange="foodModeChange()" disabled>
        <option value="g">Pour 100 g</option>
        <option value="unit">À l’unité</option>
      </select>
      <div id="foodUnitWrap" style="display:none">
        <label>Nom de l’unité</label><input id="foodUnit" placeholder="tranche, œuf, pot…" readonly>
      </div>
      <label>Valeurs (<span id="foodValueHint">pour 100 g</span>)</label>
      <input id="foodValues" placeholder="200kcal 10p 30g 20l" readonly>
      <div class="row">
        <button id="foodEditBtn" class="btn sec" onclick="editFood()">Modifier</button>
        <button id="foodSaveBtn" class="btn" onclick="saveFood()" style="display:none">Enregistrer</button>
      </div>
      <div class="row">
        <button class="btn sec" style="border-color:var(--rd);color:var(--rd)" onclick="removeFood()">Supprimer</button>
        <button class="btn sec" onclick="newFood()">Ajouter</button>
      </div>
    </div>`;
  portChips();
  fillPortCats();
}

function portChips(){
  $('portChips').innerHTML=MEALS.map(x=>`<button class="chip ${x.id===portMeal?'act':''}" onclick="portMeal='${x.id}';portChips();calcPortion()">${x.n}</button>`).join('');
}

function fillPortCats(preferredCat,preferredId){
  const cats=[...new Set(FOODS.map(f=>f.cat))];
  $('portCat').innerHTML=cats.map(c=>`<option value="${c}">${c}</option>`).join('');
  if(preferredCat&&cats.indexOf(preferredCat)>=0)$('portCat').value=preferredCat;
  fillPortFoods(preferredId);
}

function fillPortFoods(preferredId){
  const cat=$('portCat').value;
  const list=FOODS.map((f,i)=>({f,i})).filter(o=>o.f.cat===cat).sort((a,b)=>a.f.n.localeCompare(b.f.n,'fr'));
  $('portFood').innerHTML=list.map(o=>`<option value="${o.i}">${o.f.n}</option>`).join('');
  if(preferredId){
    const found=list.find(o=>o.f.id===preferredId);
    if(found)$('portFood').value=String(found.i);
  }
  foodFormNew=false;foodFormEditing=false;
  syncFoodForm();calcPortion();
}

function onPortFoodChange(){
  foodFormNew=false;foodFormEditing=false;
  syncFoodForm();calcPortion();
}

function selectedPortFood(){
  const value=$('portFood').value;
  return value===''?null:FOODS[+value]||null;
}

function foodModeChange(){
  const unit=$('foodMode').value==='unit';
  $('foodUnitWrap').style.display=unit?'block':'none';
  $('foodValueHint').textContent=unit?'pour 1 unité':'pour 100 g';
}

function foodValues(f){return `${f.k}kcal ${f.p}p ${f.c}g ${f.l}l`}

function syncFoodForm(){
  const f=selectedPortFood();
  $('foodCat').innerHTML='<option value="">Choisir une catégorie</option>'+Object.keys(FOOD_CATS).map(c=>`<option value="${c}">${c}</option>`).join('');
  if(foodFormNew){
    $('foodEditBtn').style.display='none';$('foodSaveBtn').style.display='block';return;
  }
  if(!f){
    $('foodName').value='';$('foodCat').value='';$('foodMode').value='g';
    $('foodUnit').value='';$('foodValues').value='';foodModeChange();
    setFoodFieldsEditable(false);
    $('foodEditBtn').style.display='none';$('foodSaveBtn').style.display='none';
    return;
  }
  $('foodName').value=f.n;$('foodCat').value=f.cat;
  $('foodMode').value=f.unitName?'unit':'g';
  $('foodUnit').value=f.unitName||'';
  $('foodValues').value=foodValues(f);
  foodModeChange();
  setFoodFieldsEditable(foodFormEditing);
  $('foodEditBtn').style.display=foodFormEditing?'none':'block';
  $('foodSaveBtn').style.display=foodFormEditing?'block':'none';
}

function setFoodFieldsEditable(on){
  $('foodName').readOnly=!on;$('foodUnit').readOnly=!on;$('foodValues').readOnly=!on;
  $('foodCat').disabled=!on;$('foodMode').disabled=!on;
}

function editFood(){
  if(!selectedPortFood())return;
  foodFormEditing=true;syncFoodForm();
}

function newFood(){
  foodFormNew=true;foodFormEditing=false;
  $('foodName').value='';$('foodCat').value='';$('foodMode').value='g';
  $('foodUnit').value='';$('foodValues').value='';foodModeChange();
  setFoodFieldsEditable(true);
  $('foodEditBtn').style.display='none';$('foodSaveBtn').style.display='block';
}

function saveFood(){
  const n=$('foodName').value.trim(),cat=$('foodCat').value;
  const unit=$('foodMode').value==='unit'?$('foodUnit').value.trim():'';
  const v=$('foodValues').value.toLowerCase().match(/^\s*(\d+(?:[.,]\d+)?)\s*kcal\s+(\d+(?:[.,]\d+)?)\s*p\s+(\d+(?:[.,]\d+)?)\s*g\s+(\d+(?:[.,]\d+)?)\s*l\s*$/);
  if(!n||!v||!cat||($('foodMode').value==='unit'&&!unit)){
    alert('Saisis le nom, le mode/unité et les valeurs au format 200kcal 10p 30g 20l');return;
  }
  const selected=selectedPortFood();
  const id=foodFormNew?'x:'+Date.now()+Math.random().toString(36).slice(2,6):selected&&selected.id;
  if(!id)return;
  const f={id,cat,n,
    k:+v[1].replace(',','.'),p:+v[2].replace(',','.'),
    c:+v[3].replace(',','.'),l:+v[4].replace(',','.'),
    s:unit?1:100};
  if(unit)f.unitName=unit;
  if(foodFormNew)S.foodAdded.push(f);
  else if(id.indexOf('b:')===0)S.foodEdits[id]=f;
  else S.foodAdded=S.foodAdded.map(x=>x.id===id?f:x);
  refreshFoods();save();
  foodFormNew=false;foodFormEditing=false;
  fillPortCats(cat,id);
}

function removeFood(){
  const f=selectedPortFood();if(!f)return;
  if(!confirm('Supprimer « '+f.n+' » de la liste des aliments ?'))return;
  const cat=f.cat;
  const list=FOODS.filter(x=>x.cat===cat).sort((a,b)=>a.n.localeCompare(b.n,'fr'));
  const index=list.findIndex(x=>x.id===f.id);
  const next=list.length>1?list[(index+1)%list.length]:null;
  if(f.id.indexOf('b:')===0){
    if(S.foodHidden.indexOf(f.id)<0)S.foodHidden.push(f.id);
    delete S.foodEdits[f.id];
  }else{
    S.foodAdded=S.foodAdded.filter(x=>x.id!==f.id);
  }
  refreshFoods();save();
  foodFormNew=false;foodFormEditing=false;
  fillPortCats(cat,next&&next.id);
}

/* ---- Calcul de la portion conseillée ---- */
function calcPortion(){
  const f=selectedPortFood();if(!f)return;
  const tg=target(),t=totals(),budget=tg+t.sport,rem=budget-t.k;
  const sn=snack().yes;
  const left=['bf','lu','sn','di'].filter(i=>(i!=='sn'||sn)&&ord(i)>=ord(portMeal));
  const wsum=left.reduce((a,i)=>a+mealBudget(i,budget),0);
  const already=day().items.filter(i=>i.meal===portMeal).reduce((a,i)=>a+i.k,0);
  let mealK=wsum?Math.max(rem*mealBudget(portMeal,budget)/wsum,0):0;
  if(!left.includes(portMeal))mealK=Math.max(mealBudget(portMeal,budget)-already,0);
  const starch=/pâtes|riz|semoule|quinoa|pommes de terre|purée|lentilles|pois chiches|haricots rouges|frites|couscous/i.test(f.n);
  const prot=/poulet|dinde|steak|boeuf|porc|saumon|thon|cabillaud|crevettes|sardines|oeuf|œuf|omelette|tofu|jambon/i.test(f.n);
  const share=starch?.4:prot?.3:1;
  const k=mealK*share;
  const qty=f.unitName?Math.max(0,r(k/(f.k||1)*2)/2):r(k/(f.k||1)*100/5)*5;
  const amount=f.unitName?`${qty} ${f.unitName}${qty===1?'':'s'}`:`${qty} g`;
  const actual=f.unitName?r(f.k*qty):r(k);
  const mealName=MEALS.find(x=>x.id===portMeal).n.replace(/^\S+\s/,'').toLowerCase();
  const explain=starch?"Calculé pour que le féculent occupe environ 40 % de ton repas (le reste : légumes + protéines).":prot?"Calculé pour que la protéine occupe environ 30 % de ton repas.":"Calculé sur l'ensemble du budget du repas.";
  $('portRes').innerHTML=`
    <div class="card" style="background:var(--gl);margin-top:14px;text-align:center">
      <div class="note" style="margin:0">Pour ton ${mealName}</div>
      <b style="font-size:34px">${amount}</b>
      <div>de ${f.n.toLowerCase()} ≈ <b>${actual} kcal</b></div>
    </div>
    <div class="note">Budget restant pour ce repas : ~${r(mealK)} kcal. ${explain}</div>
    ${rem<=0?'<div class="tip">⚠️ Tu as déjà atteint ton objectif du jour : prends une petite portion ou privilégie des légumes.</div>':''}`;
}

/* ---- Saisie des valeurs par IA ---- */
function foodAIPrompt(){
  const name=$('foodAIAsk').value.trim();
  const unitMode=$('foodMode').value==='unit';
  const unit=$('foodUnit').value.trim();
  const basis=unitMode?`pour 1 ${unit||'unité'}`:'pour 100 g';
  return `Estime les valeurs nutritionnelles moyennes de « ${name||'[aliment]'} » ${basis}. Réponds UNIQUEMENT par une seule ligne au format exact suivant : 200kcal 10p 30g 20l (kcal, protéines, glucides, lipides). Utilise uniquement des nombres entiers ou avec 1 décimale, avec un point décimal. Aucun texte, unité, commentaire ou mise en forme supplémentaire.`;
}

function setFoodAIStatus(message,error){
  const el=$('foodAIStatus');
  el.textContent=message;
  el.style.color=error?'var(--rd)':'var(--mu)';
}

function copyFoodAIPrompt(){
  const prompt=foodAIPrompt();
  if(!navigator.clipboard||!navigator.clipboard.writeText){
    setFoodAIStatus('Copie indisponible. Copie manuellement : '+prompt,true);return;
  }
  navigator.clipboard.writeText(prompt).then(
    ()=>setFoodAIStatus('Prompt copié. Colle-le dans ton IA, puis colle la réponse dans Valeurs.'),
    ()=>setFoodAIStatus('Impossible de copier. Copie manuellement : '+prompt,true)
  );
}

function parseFoodAIValues(text){
  const m=String(text||'').trim().match(/^(\d+(?:[.,]\d+)?)\s*kcal\s+(\d+(?:[.,]\d+)?)\s*p\s+(\d+(?:[.,]\d+)?)\s*g\s+(\d+(?:[.,]\d+)?)\s*l$/i);
  return m?`${m[1]}kcal ${m[2]}p ${m[3]}g ${m[4]}l`:null;
}

async function calculateFoodAI(){
  const key=S.key;
  const name=$('foodAIAsk').value.trim();
  if(!key){setFoodAIStatus('Clé API absente. Ajoute-la dans Profil → Réglages IA.',true);return}
  if(!name){setFoodAIStatus('Saisis d’abord le nom de l’aliment à estimer.',true);return}
  const button=$('foodAICalc');
  button.disabled=true;button.textContent='Calcul en cours…';
  setFoodAIStatus('Estimation nutritionnelle en cours…');
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),30000);
  try{
    const response=await fetch('https://api.mammouth.ai/v1/chat/completions',{
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({model:'gpt-6-luna',messages:[{role:'user',content:foodAIPrompt()}],temperature:0.1}),
      signal:controller.signal
    });
    let data={};
    try{data=await response.json()}catch(parseError){if(response.ok)throw parseError}
    if(!response.ok){
      const apiMessage=data&&data.error&&(data.error.message||data.error.status);
      if(response.status===401)throw new Error('Clé API invalide.');
      if(response.status===429)throw new Error('Quota ou crédit épuisé (erreur 429).');
      throw new Error(`Erreur HTTP ${response.status}${apiMessage?' : '+apiMessage:''}`);
    }
    const text=data&&data.choices&&data.choices[0]&&data.choices[0].message&&data.choices[0].message.content;
    const values=parseFoodAIValues(text);
    if(!values)throw new Error('Réponse invalide. Réessaie ou colle la réponse dans Valeurs.');
    $('foodValues').value=values;
    if(!$('foodName').value.trim())$('foodName').value=name;
    setFoodAIStatus('Valeurs proposées. Vérifie-les, puis enregistre.');
  }catch(e){
    if(e&&e.name==='AbortError')setFoodAIStatus('Délai dépassé après 30 s. Réessaie.',true);
    else if(e&&e.name==='TypeError')setFoodAIStatus('Erreur réseau. Désactive le VPN ou le relais privé iCloud, puis réessaie.',true);
    else setFoodAIStatus('Échec de l’estimation : '+(e&&e.message?e.message:'erreur inconnue'),true);
  }finally{
    clearTimeout(timeout);
    button.disabled=false;button.textContent='Calculer';
  }
}