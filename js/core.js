/* ===== Noyau : données, calculs, sauvegarde, utilitaires ===== */

/* Base d'aliments (kcal, protéines, glucides, lipides pour 100 g ; s = portion type en g) */
const FOOD_CATS={
"🍝 Féculents":[
["Pâtes cuites",158,5.8,30.9,0.9,180],["Pâtes crues",355,12.5,70,1.5,80],["Riz blanc cuit",130,2.7,28,0.3,180],["Riz complet cuit",123,2.7,25.6,1,180],
["Semoule cuite",112,3.8,23,0.2,180],["Quinoa cuit",120,4.4,21.3,1.9,170],["Pommes de terre cuites",86,1.8,20,0.1,200],["Frites",312,3.4,41,15,150],
["Purée",88,2,15,2.5,200],["Boulgour cuit",83,3,18,0.2,180],["Patate douce cuite",90,2,21,0.1,200],["Gnocchis",165,4,34,1,150]],
"🫘 Légumineuses":[
["Lentilles cuites",116,9,20,0.4,170],["Pois chiches cuits",164,8.9,27,2.6,150],["Haricots rouges cuits",127,8.7,22,0.5,150],
["Haricots blancs cuits",139,9.7,25,0.5,150],["Flageolets cuits",110,7,18,0.5,150],["Edamame",121,12,9,5,100],["Pois cassés cuits",118,8,21,0.4,170]],
"🍞 Pains & petit-déj":[
["Pain baguette",270,9,55,1.2,60],["Pain complet",247,10,41,3.5,60],["Pain de mie",265,8,49,3.5,30],["Biscotte",390,11,72,6,10],
["Flocons d'avoine",372,13,60,7,40],["Céréales petit-déj",380,7,78,3,40],["Muesli",360,9,66,6,50],["Croissant",406,8,45,21,60],["Pain au chocolat",414,7,45,23,70],
["Pancakes",227,6,28,10,100],["Crêpe",190,6,27,6,60],["Granola",450,10,64,17,40]],
"🌱 Protéines végétales":[
["Tofu nature",120,12,2,7,100],["Tofu fumé",170,17,2,10,100],["Steak végétal",200,18,8,10,100],["Seitan",120,25,4,1.5,100],
["Tempeh",192,20,8,11,100],["Protéines de soja texturées (hydratées)",120,16,8,1,100],["Falafels",333,13,32,18,80],["Houmous",230,8,14,17,40],["Nuggets végétaux",230,14,19,11,100]],
"🥚 Oeufs":[
["Oeuf entier",143,12.6,0.7,9.5,55],["Omelette (2 oeufs)",154,11,0.6,12,110],["Oeuf dur",155,13,1.1,11,55],["Blanc d'oeuf",52,11,0.7,0.2,33]],
"🥛 Produits laitiers":[
["Lait demi-écrémé",46,3.3,4.8,1.6,200],["Yaourt nature",59,4,5,3,125],["Yaourt grec",97,9,4,5,125],["Fromage blanc 0%",45,8,4,0.2,100],["Skyr",63,11,4,0.2,150],
["Emmental",380,28,0,30,30],["Camembert",300,20,0.5,24,30],["Mozzarella",250,18,2,19,60],["Chèvre",270,18,1,22,30],["Parmesan",431,38,0,29,15],
["Feta",264,14,4,21,40],["Ricotta",174,11,3,13,60],["Cottage cheese",98,11,3.4,4.3,100]],
"🧈 Matières grasses & sauces":[
["Beurre",717,0.9,0.1,81,10],["Huile d'olive",884,0,0,100,10],["Crème fraîche",292,2.4,2.8,30,30],["Mayonnaise",680,1,1,75,15],["Ketchup",100,1,25,0.1,15],
["Pesto",450,5,6,45,20],["Sauce tomate",35,1.5,6,0.5,100]],
"🥦 Légumes":[
["Salade verte",15,1.3,2,0.2,80],["Tomate",18,0.9,3.9,0.2,120],["Concombre",15,0.7,3.6,0.1,100],["Carotte",41,0.9,10,0.2,80],["Courgette cuite",17,1.2,3,0.2,200],
["Brocoli cuit",35,2.4,7,0.4,150],["Haricots verts cuits",35,1.9,7,0.3,150],["Épinards cuits",23,3,3.6,0.4,150],["Champignons",22,3,3.3,0.3,100],["Ratatouille",60,1.3,7,3,200],
["Poivron",31,1,6,0.3,100],["Avocat",160,2,9,15,100],["Maïs en boîte",86,3.3,19,1.4,80],["Aubergine cuite",35,0.8,8.7,0.2,150],["Chou-fleur cuit",23,1.8,4,0.5,150],["Petits pois",81,5,14,0.4,100]],
"🍎 Fruits":[
["Pomme",52,0.3,14,0.2,150],["Banane",89,1.1,23,0.3,120],["Orange",47,0.9,12,0.1,150],["Fraises",32,0.7,8,0.3,150],["Raisin",69,0.7,18,0.2,120],["Kiwi",61,1.1,15,0.5,80],
["Poire",57,0.4,15,0.1,150],["Pêche",39,0.9,10,0.3,150],["Mangue",60,0.8,15,0.4,150],["Ananas",50,0.5,13,0.1,150],["Compote sans sucre",45,0.3,10,0.1,100],
["Framboises",52,1.2,12,0.7,100],["Clémentine",47,0.8,12,0.2,80]],
"🥜 Oléagineux & graines":[
["Amandes",579,21,22,50,25],["Noix",654,15,14,65,25],["Noisettes",628,15,17,61,25],["Beurre de cacahuète",588,25,20,50,20],["Cacahuètes",567,26,16,49,30],
["Graines de chia",486,17,42,31,15],["Graines de courge",559,30,11,49,20],["Noix de cajou",553,18,30,44,25]],
"🍫 Sucré":[
["Chocolat noir",546,5,60,31,20],["Chocolat au lait",535,7,57,30,20],["Biscuit sec",450,6,70,16,30],["Gâteau",380,5,50,18,80],["Glace",207,3.5,24,11,70],
["Confiture",250,0.4,60,0.1,20],["Nutella",539,6,58,31,20],["Miel",304,0.3,82,0,15],["Sucre",400,0,100,0,5]],
"🍕 Plats végétariens":[
["Pizza margherita",250,11,33,9,250],["Pizza 4 fromages",290,13,30,13,250],["Quiche aux légumes",230,7,18,14,150],["Sandwich fromage-crudités",260,10,33,9,200],
["Sushi végétarien (maki avocat/concombre)",130,3,27,1,150],["Soupe de légumes",35,1,6,1,300],["Pâtes sauce tomate",130,4.5,24,2,300],
["Gratin de légumes",110,4,9,6,250],["Chili sin carne",110,6,14,3,300],["Curry de pois chiches",140,6,18,5,300],["Couscous aux légumes",160,6,22,5,400],["Burger végétarien",250,12,28,10,200]],
"🥤 Boissons":[
["Coca-Cola",42,0,10.6,0,330],["Jus d'orange",45,0.7,10,0.2,200],["Bière",43,0.5,3.6,0,250],["Vin rouge",85,0.1,2.6,0,125],
["Café sans sucre",2,0.1,0,0,150],["Lait de soja",33,3,0.5,1.8,200],["Lait d'amande",24,1,3,1,200],["Lait d'avoine",46,1,7,1.5,200]]
};

const MEALS=[{id:'bf',n:'🌅 Petit-déjeuner'},{id:'lu',n:'☀️ Déjeuner'},{id:'sn',n:'🍎 Goûter'},{id:'di',n:'🌙 Dîner'}];
const SPORTS=[["🏃 Course",10],["🚴 Vélo",8],["🏊 Natation",9],["🏋️ Muscu",6],["⚽ Sport co.",9],["🚶 Marche",4],["🧘 Yoga",3],["💃 Fitness",7]];

/* Données persistantes (clé 'ns', comme la version index (9)) */
let S=JSON.parse(localStorage.getItem('ns')||'null')||{profile:null,days:{},key:''};
if(!S.foodHidden)S.foodHidden=[];
if(!S.foodEdits)S.foodEdits={};
if(!S.foodAdded)S.foodAdded=[];

let FOODS=[];
function refreshFoods(){
  const base=Object.entries(FOOD_CATS).flatMap(([cat,list])=>list.map(a=>({id:'b:'+cat+':'+a[0],cat,n:a[0],k:a[1],p:a[2],c:a[3],l:a[4],s:a[5]})));
  FOODS=base.filter(f=>S.foodHidden.indexOf(f.id)<0).map(f=>Object.assign({},f,S.foodEdits[f.id]||{}));
  S.foodAdded.forEach(f=>FOODS.push(f));
}
refreshFoods();

let curDate=new Date(),curMeal='lu',pending=null;
const save=()=>localStorage.setItem('ns',JSON.stringify(S));
const dk=d=>{const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),j=String(d.getDate()).padStart(2,'0');return y+'-'+m+'-'+j};
const day=()=>{const k=dk(curDate);return S.days[k]=S.days[k]||{items:[],sport:[]}};
const r=Math.round;
const $=id=>document.getElementById(id);

/* ---- Calculs ---- */
function bmr(p){return p.sex==='m'?10*p.w+6.25*p.h-5*p.age+5:10*p.w+6.25*p.h-5*p.age-161}
function target(){const p=S.profile;if(!p)return 2000;return Math.max(r(bmr(p)*p.act+p.goal),p.sex==='m'?1500:1200)}
function macroT(){const t=target(),p=S.profile;const prot=p?(p.goal>0?2*p.w:1.6*p.w):75;const lip=t*.28/9;return{p:prot,l:lip,c:Math.max((t-prot*4-lip*9)/4,50)}}
function totals(){const d=day();const t={k:0,p:0,c:0,l:0};d.items.forEach(i=>{t.k+=i.k;t.p+=i.p||0;t.c+=i.c||0;t.l+=i.l||0});t.sport=d.sport.reduce((a,s)=>a+s.k,0);return t}
function guessMeal(){const h=new Date().getHours();return h<10?'bf':h<14?'lu':h<17?'sn':'di'}
const ord=id=>['bf','lu','sn','di'].indexOf(id);
function snack(){
  const p=S.profile,d=day(),sp=d.sport.length>0,reg=p?+p.reg:0;
  const yes=sp||reg>=2||(p&&p.goal>0);
  return{yes,why:sp?"Tu as fait du sport aujourd'hui : un goûter t'aide à récupérer.":reg>=2?"Tu t'entraînes souvent : un goûter protéiné évite le coup de pompe.":(p&&p.goal>0)?"Pour ta prise de muscle, un goûter apporte des calories utiles.":"Pas de sport aujourd'hui : le goûter est optionnel. Si tu as faim, prends un fruit ou un yaourt."};
}
function mealBudget(id,budget){const w=snack().yes?{bf:.25,lu:.35,sn:.1,di:.3}:{bf:.28,lu:.38,sn:0,di:.34};return r(budget*w[id])}
function nextMeal(){
  const d=day(),ids=['bf','lu','sn','di'].filter(i=>i!=='sn'||snack().yes);
  const todo=ids.filter(i=>!d.items.some(x=>x.meal===i));
  if(dk(curDate)!==dk(new Date()))return todo[0]||null;
  const g=guessMeal();return todo.find(i=>ord(i)>=ord(g))||todo[0]||null;
}

/* ---- Navigation ---- */
function go(v,btn){
  document.querySelectorAll('.view').forEach(e=>e.classList.remove('act'));
  $('v-'+v).classList.add('act');
  document.querySelectorAll('nav button').forEach(b=>b.classList.remove('act'));
  if(btn)btn.classList.add('act');
  if(v==='stats')renderStats();
  if(v==='profile')loadProfile();
  if(v==='portion')renderPortion();
  window.scrollTo(0,0);
}
function chDay(n){curDate.setDate(curDate.getDate()+n);render()}
function closeM(id){$(id).classList.remove('show')}

function pushItem(o){o.id=Date.now()+''+Math.random().toString(36).slice(2,5);o.meal=curMeal;day().items.push(o);save();render()}
function delItem(id){const d=day();d.items=d.items.filter(i=>i.id!==id);save();render()}