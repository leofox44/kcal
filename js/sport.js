const SPORTS={course:{n:'🏃 Course à pied',met:9.8,dist:true},velo:{n:'🚴 Vélo',met:7.5,dist:true},natation:{n:'🏊 Natation',met:7,dist:true},muscu:{n:'🏋️ Renfo muscu',met:5,dist:false},ski:{n:'🎿 Ski',met:7,dist:true},rando:{n:'🥾 Randonnée',met:6,dist:true}};
function renderSportCard(){const ss=day().sports;return `<div class="card"><div class="eyebrow">Mouvement</div><h2>Sport du jour <button class="mini" onclick="openSport()">＋ Ajouter</button></h2>${ss.length?ss.map((s,i)=>`<div class="item"><div>${SPORTS[s.type]?.n||s.type}<small>${s.min} min${s.type!=='muscu'&&s.km?' · '+s.km+' km':''}${s.desc?' · '+esc(s.desc):''}</small></div><div><b>${s.kcal} kcal</b><button class="mini" onclick="openSport(${i})">Modifier</button><button class="del" onclick="delSport(${i})">×</button></div></div>`).join(''):'<p class="note">Aucune séance enregistrée.</p>'}</div>`}
function openSport(index=null){const s=index===null?{type:'course',min:40,km:5,kcal:0,desc:''}:day().sports[index];openM(`<h3>${index===null?'Nouvelle séance':'Modifier la séance'}</h3><label>Type d’activité</label><select id="spT" onchange="spToggle()">${Object.entries(SPORTS).map(([k,v])=>`<option value="${k}" ${s.type===k?'selected':''}>${v.n}</option>`).join('')}</select><div class="row"><div><label>Durée (min)</label><input id="spM" type="number" min="1" value="${s.min}" oninput="spEst()" inputmode="numeric"></div><div id="spDW"><label>Distance (km)</label><input id="spD" type="number" step="0.1" min="0" value="${s.km||''}" inputmode="decimal"></div></div><label>Calories estimées · modifiables</label><input id="spK" type="number" value="${s.kcal||''}" inputmode="numeric"><label>Description (facultatif)</label><textarea id="spDesc" placeholder="Parcours, séance, intensité…">${esc(s.desc||'')}</textarea><button class="btn" onclick="saveSport(${index===null?'null':index})">${index===null?'Enregistrer':'Enregistrer les modifications'}</button>${index!==null?`<button class="btn danger" onclick="delSport(${index});closeM()">Supprimer la séance</button>`:''}<p class="note">Estimation MET × poids × durée. Valeur indicative.</p>`);spToggle()}
function spToggle(){const t=document.getElementById('spT').value,wrap=document.getElementById('spDW');wrap.style.display=SPORTS[t].dist?'block':'none';spEst()}function spEst(){const t=document.getElementById('spT').value;document.getElementById('spK').value=Math.round(SPORTS[t].met*DB.profile.weight*(+document.getElementById('spM').value||0)/60)}
function saveSport(i=null){const t=document.getElementById('spT').value,s={type:t,min:+document.getElementById('spM').value||0,km:SPORTS[t].dist?(+document.getElementById('spD').value||0):0,kcal:+document.getElementById('spK').value||0,desc:document.getElementById('spDesc').value.trim()};if(s.min<=0)return alert('La durée doit être supérieure à zéro.');if(i===null)day().sports.push(s);else day().sports[i]=s;save();closeM();refresh()}
function delSport(i){day().sports.splice(i,1);save();refresh()}
// MET approximatifs ; dist:true = champ distance (km)
const SPORTS={
  running:{n:'🏃 Running',met:9.8,dist:true},
  velo:{n:'🚴 Vélo',met:7.5,dist:true},
  natation:{n:'🏊 Natation',met:7,dist:true},
  muscu:{n:'🏋️ Renfo muscu',met:5},
  ski:{n:'⛷️ Ski',met:7,dist:true},
  rando:{n:'🥾 Rando',met:6,dist:true}
};
// anciennes séances (sports retirés) : affichage uniquement
const OLD_SPORTS={marche:'🚶 Marche',foot:'⚽ Football',yoga:'🧘 Yoga',autre:'✨ Autre'};
const sportName=t=>SPORTS[t]?.n||OLD_SPORTS[t]||esc(t);

function renderSportCard(){
  const S=day().sports;
  return `<div class="card"><h2>🏃 Sport du jour <button class="mini" onclick="openSport()">+ Ajouter</button></h2>
  ${S.length?S.map((s,x)=>`<div class="item"><div>${sportName(s.type)}
   <small>${s.min} min${s.km?' · '+s.km+' km · '+(s.km/(s.min/60)).toFixed(1)+' km/h':''}${s.desc?' · '+esc(s.desc):''}</small></div>
   <div><b>${s.kcal}</b> kcal<button class="del" onclick="delSport(${x})">✕</button></div></div>`).join('')
  :'<p class="note">Aucune séance aujourd’hui.</p>'}</div>`;
}
function openSport(){
  openM(`<h3>Ajouter une séance</h3>
  <label>Type de sport</label><select id="spT" onchange="spToggle()">${Object.entries(SPORTS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('')}</select>
  <div class="row"><div><label>Durée (min)</label><input id="spM" type="number" inputmode="numeric" value="45" oninput="spEst()"></div>
  <div id="spDW"><label>Distance (km)</label><input id="spD" type="number" inputmode="decimal" step="0.1" placeholder="ex : 10"></div></div>
  <label>Calories brûlées (auto, modifiable)</label><input id="spK" type="number">
  <label>Description (facultatif)</label><textarea id="spDesc" placeholder="Fractionné, sortie longue, parcours…"></textarea>
  <button class="btn" onclick="saveSport()">Enregistrer</button>`);
  spToggle();
}
function spToggle(){document.getElementById('spDW').style.display=SPORTS[spT.value].dist?'':'none';spEst()}
function spEst(){spK.value=Math.round(SPORTS[spT.value].met*DB.profile.weight*(+spM.value||0)/60)}
function saveSport(){
  const t=spT.value;
  day().sports.push({type:t,min:+spM.value||0,km:SPORTS[t].dist?(+spD.value||0):0,kcal:+spK.value||0,desc:spDesc.value.trim()});
  save();closeM();refresh();
}
function delSport(x){day().sports.splice(x,1);save();refresh()}
