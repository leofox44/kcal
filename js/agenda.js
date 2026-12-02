let CAL=new Date();CAL.setDate(1);let AGENDA_DAY=null;const SPORT_ICONS={course:'🏃',velo:'🚴',natation:'🏊',muscu:'🏋️',ski:'🎿',rando:'🥾'};
function calMove(n){CAL.setMonth(CAL.getMonth()+n);renderAgenda()}
function renderAgenda(){const y=CAL.getFullYear(),m=CAL.getMonth(),offset=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate(),g=goalKcal();let cells='',kSum=0,pSum=0,logged=0,sportCount=0,bySport={};for(let i=0;i<offset;i++)cells+='<div></div>';for(let n=1;n<=days;n++){const ds=iso(new Date(y,m,n)),t=totals(ds),ss=DB.days[ds]?.sports||[];if(t.k||t.p){kSum+=t.k;pSum+=t.p;logged++}sportCount+=ss.length;ss.forEach(s=>{bySport[s.type]??={count:0,km:0,min:0};bySport[s.type].count++;bySport[s.type].km+=+s.km||0;bySport[s.type].min+=+s.min||0});const icons=[...new Set(ss.map(s=>SPORT_ICONS[s.type]||'•'))].join('');cells+=`<div class="d ${ds===iso(new Date())?'today':''} ${ds===curISO()?'sel':''} ${t.k>g+t.s?'over':''}" onclick="showAgendaDay('${ds}')"><div class="n">${n}</div>${t.k?`<div class="k">${t.k}</div><div class="p">${t.p}g P</div>`:''}<div>${icons}</div></div>`}
const sums=Object.entries(bySport).map(([type,x])=>`<div class="sportline"><span>${SPORTS[type]?.n||type} · ${x.count} séance${x.count>1?'s':''}</span><b>${Math.round(x.min)} min${x.km?` · ${x.km.toFixed(1)} km`:''}</b></div>`).join('')||'<p class="note">Aucune activité ce mois-ci.</p>';
document.getElementById('v-agenda').innerHTML=`<div class="card"><div style="display:flex;align-items:center;justify-content:space-between"><button class="mini" onclick="calMove(-1)">‹ Mois précédent</button><h2>${CAL.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</h2><button class="mini" onclick="calMove(1)">Mois suivant ›</button></div><div class="cal">${['L','M','M','J','V','S','D'].map(x=>`<div class="h">${x}</div>`).join('')}${cells}</div><div class="legend">Touchez une date pour le détail. Vert : apports · bleu : protéines · icône : sport. En rouge : objectif dépassé.</div></div><div class="card"><div class="eyebrow">Synthèse mensuelle</div><h2>Un mois en perspective</h2><div class="summary"><div><b>${logged?Math.round(kSum/logged):0}</b>kcal · moyenne jours renseignés</div><div><b>${logged?Math.round(pSum/logged):0} g</b>protéines · moyenne</div><div><b>${sportCount}</b>séances au total</div></div><h2 style="margin-top:16px">Activités par discipline</h2>${sums}</div>${AGENDA_DAY?agendaDetail(AGENDA_DAY):''}`}
function showAgendaDay(ds){AGENDA_DAY=ds;renderAgenda()}function agendaDetail(ds){const D=DB.days[ds]||{meals:{},sports:[]},date=new Date(ds+'T12:00:00'),t=totals(ds),meals=Object.entries(MEALS).map(([k,label])=>{const a=D.meals?.[k]||[];return a.length?`<h3 style="font:600 15px Georgia">${label}</h3>${a.map(x=>`<div class="item"><span>${esc(x.n)}<small>P ${Math.round(x.p||0)} · ${Math.round(x.k)} kcal</small></span></div>`).join('')}`:''}).join(''),sports=(D.sports||[]).map(s=>`<div class="item"><span>${SPORTS[s.type]?.n||s.type}<small>${s.min} min${s.km?` · ${s.km} km`:''}${s.desc?' · '+esc(s.desc):''}</small></span><b>${s.kcal} kcal</b></div>`).join('');return `<div class="card"><div class="eyebrow">Détail du jour</div><h2>${date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</h2><div class="summary"><div><b>${t.k}</b>kcal consommées</div><div><b>${t.p} g</b>protéines</div><div><b>${(D.sports||[]).length}</b>séances</div></div>${meals||'<p class="note">Aucun repas noté.</p>'}<h3 style="font:600 16px Georgia;margin-top:15px">Sport</h3>${sports||'<p class="note">Aucune séance.</p>'}<button class="btn" onclick="setDay('${ds}');go('journal')">Ouvrir ce jour dans le journal</button></div>`}

function renderAgenda(){
  const y=CAL.getFullYear(),m=CAL.getMonth();
  const first=(new Date(y,m,1).getDay()+6)%7,nb=new Date(y,m+1,0).getDate();
  const today=iso(new Date()),sel=curISO(),g=goalKcal();
  let cells='';for(let i=0;i<first;i++)cells+='<div></div>';
  let mK=0,mP=0,mS=0,mKm=0,nbJ=0;

  for(let d=1;d<=nb;d++){
    const ds=iso(new Date(y,m,d)),t=totals(ds),S=DB.days[ds]?.sports||[];
    if(t.k){mK+=t.k;mP+=t.p;nbJ++}
    mS+=S.length;mKm+=S.reduce((a,s)=>a+(+s.km||0),0);
    const ic=[...new Set(S.map(s=>sportName(s.type).split(' ')[0]))].join('');
    const kmJ=S.reduce((a,s)=>a+(+s.km||0),0);
    cells+=`<div class="d ${ds===today?'today':''} ${ds===sel?'sel':''} ${t.k>g+t.s?'over':''}" onclick="setDay('${ds}');go('journal')">
      <div class="n">${d}</div>
      ${t.k?`<div class="k">${t.k} kcal</div><div class="p">${t.p} g P</div>`:''}
      ${S.length?`<div class="s">${ic}${kmJ?' '+kmJ.toFixed(1)+'km':''}</div>`:''}
    </div>`;
  }

  document.getElementById('v-agenda').innerHTML=`<div class="card">
    <h2><button class="mini" onclick="calMove(-1)">‹</button>${CAL.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}<button class="mini" onclick="calMove(1)">›</button></h2>
    <div class="cal">${['L','M','M','J','V','S','D'].map(x=>`<div class="h">${x}</div>`).join('')}${cells}</div>
    <div class="legend"><span style="color:var(--g)">■</span> kcal (rouge = au-dessus de l’objectif) · <span style="color:var(--bl)">■</span> protéines · icône = sport. Touche un jour pour l’ouvrir.</div>
  </div>
  <div class="card"><h2>Bilan du mois</h2><div class="stats">
    <div><b>${nbJ?Math.round(mK/nbJ):0}</b>kcal / jour</div>
    <div><b>${nbJ?Math.round(mP/nbJ):0}</b>g prot. / jour</div>
    <div><b>${mS}</b>séances</div>
    <div><b>${mKm.toFixed(1)}</b>km</div>
  </div></div>`;
}
