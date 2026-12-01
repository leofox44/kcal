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
