let CAL=new Date();CAL.setDate(1);
function calMove(n){CAL.setMonth(CAL.getMonth()+n);renderAgenda()}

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
