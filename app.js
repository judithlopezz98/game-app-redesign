const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const games=[
 {id:'elden',name:'Elden Ring:<br>Shadow Edition',meta:'PS5 • Pre-owned €34.95',catMeta:'PS5 • Pre-owned €34.95',price:49.99,img:'assets/elden-official.jpg',badge:'-20%',plat:'PS5',pre:true,view:'detail'},
 {id:'astro',name:'Astro Bot:<br>Cosmic Tour',meta:'PS5 • Tested &<br>Guaranteed',catMeta:'PS5 • In stock Callao',price:44.95,img:'assets/astro-official.jpg',badge:'PRE-OWNED',brown:true,plat:'PS5',pre:true},
 {id:'fc27',name:'EA Sports FC 27',meta:'PS5 • Pre-owned €39.95',catMeta:'PS5 • Pre-owned €39.95',price:59.99,img:'assets/fc27-official.jpg',badge:'-25%',plat:'PS5',pre:true},
 {id:'ghost',name:'Ghost of Yōtei',meta:'PS5 • New Release',catMeta:'PS5 • New Release',price:74.99,img:'assets/ghost-official.jpg',plat:'PS5'},
 {id:'cyber',name:'Cyberpunk<br>2077 Ultimate',meta:'PS5 - Xbox - PC',catMeta:'PS5 - Winter drop',price:39.99,img:'assets/cyber-official.jpg',badge:'-30%',plat:'PS5',pre:true,view:'detail'},
 {id:'witcher',name:'The Witcher IV:<br>Polaris',meta:'PS5 - Pre-order',catMeta:'PS5 - 14 Nov 2027',price:79.99,img:'assets/witcher-official.jpg',badge:'PRE-ORDER',plat:'PS5',view:'preorder'},
 {id:'switch2',name:'Nintendo Switch 2<br>Mario Kart Bundle',meta:'Switch 2 - Sold out',catMeta:'Switch 2 - Sold out',price:469.99,img:'assets/switch2-official.jpg',badge:'SOLD OUT',plat:'Switch 2',view:'outofstock'},
 {id:'mariokart',name:'Mario Kart World',meta:'Switch 2 - In stock',catMeta:'Switch 2 - In stock Callao',price:69.99,img:'assets/mariokart-v3.jpg',plat:'Switch 2',view:'detail'},
 {id:'kart',name:'Hyper Kart Galaxy',meta:'Switch 2 • New & Pre-owned',catMeta:'Switch 2 • New & Pre-owned',price:54.99,img:'assets/kart-v2.jpg',plat:'Switch 2',pre:true},
 {id:'spiderman2',name:"Marvel's<br>Spider-Man 2",meta:'PS5 • New Release',catMeta:'PS5 • In stock Callao',price:69.99,img:'assets/spiderman2-official.jpg',badge:'NEW',plat:'PS5',view:'detail'},
 {id:'granturismo7',name:'Gran Turismo 7',meta:'PS5 • Pre-owned €34.95',catMeta:'PS5 • Pre-owned, tested',price:34.95,img:'assets/granturismo7-official.jpg',badge:'PRE-OWNED',brown:true,plat:'PS5',pre:true,view:'detail'},
 {id:'ff7rebirth',name:'Final Fantasy VII<br>Rebirth',meta:'PS5 • Pre-owned €44.95',catMeta:'PS5 • In stock Callao',price:59.99,img:'assets/ff7rebirth-official.jpg',badge:'-15%',plat:'PS5',pre:true,view:'detail'},
 {id:'silenthillf',name:'Silent Hill f',meta:'PS5 • Sold out',catMeta:'PS5 • Sold out',price:69.99,img:'assets/silenthillf-official.jpg',badge:'SOLD OUT',plat:'PS5',view:'detail'},
 {id:'donkeykong',name:'Donkey Kong<br>Bananza',meta:'Switch 2 • New Release',catMeta:'Switch 2 • In stock Callao',price:69.99,img:'assets/donkeykong-official.jpg',badge:'NEW',plat:'Switch 2',view:'detail'},
 {id:'pokemonza',name:'Pokemon<br>Legends: Z-A',meta:'Switch 2 • Pre-order',catMeta:'Switch 2 • Pre-order',price:59.99,img:'assets/pokemonza-official.jpg',badge:'PRE-ORDER',plat:'Switch 2',view:'detail'},
 {id:'kirbyair',name:'Kirby Air Riders',meta:'Switch 2 • New Release',catMeta:'Switch 2 • In stock Callao',price:64.99,img:'assets/kirbyair-official.jpg',badge:'NEW',plat:'Switch 2',view:'detail'},
 {id:'forza5',name:'Forza Horizon 5',meta:'Xbox • Pre-owned €29.95',catMeta:'Xbox • Pre-owned, tested',price:29.95,img:'assets/forza5-official.jpg',badge:'PRE-OWNED',brown:true,plat:'Xbox',pre:true,view:'detail'},
 {id:'starfield',name:'Starfield',meta:'Xbox / PC • In stock',catMeta:'Xbox • In stock Callao',price:49.99,img:'assets/starfield-official.jpg',plat:'Xbox',view:'detail'},
 {id:'baldursgate3',name:"Baldur's Gate 3",meta:'PC • In stock',catMeta:'PC • In stock Callao',price:59.99,img:'assets/baldursgate3-official.jpg',plat:'PC',view:'detail'},
 {id:'hades2',name:'Hades II',meta:'PC • Pre-order',catMeta:'PC • Pre-order',price:29.99,img:'assets/hades2-official.jpg',badge:'PRE-ORDER',plat:'PC',view:'detail'},
 {id:'minecraft',name:'Minecraft',meta:'All platforms • Pre-owned €19.95',catMeta:'PS5 • Switch 2 • Xbox • PC',price:29.99,img:'assets/minecraft-official.jpg',badge:'-25%',plat:'PS5',pre:true,view:'detail'},
];
const money=n=>'€'+n.toFixed(2);
function card(g,cat){return `<article class="game" data-game="${g.id}" data-open="${g.view||''}" ${g.view?`role="button" tabindex="0" aria-label="${g.name.replace(/<br>/g,' ')}, view details"`:``}>
 <div class="art"><img src="${g.img}" alt="${g.name.replace(/<br>/g,' ')} cover artwork">${g.badge?`<span class="${g.brown?'badge-brown':'badge-mag'}">${g.badge}</span>`:''}</div>
 <h3>${g.name}</h3><p>${cat?g.catMeta:g.meta}</p>
 <div class="buyrow"><span class="price">${money(g.price)}</span>
 <button class="addbtn" data-add aria-label="Add ${g.name.replace(/<br>/g,' ')} to cart"><svg><use href="#i-bag"/></svg></button></div></article>`}
$('#home-grid').innerHTML=games.slice(0,4).map(g=>card(g)).join('');
/* --- catalog filters: real state, panel, active chips --- */
const CATALOG_META={
 elden:{prePrice:34.95,plats:['PS5'],status:['new','preowned'],genre:'RPG'},
 astro:{plats:['PS5'],status:['preowned'],genre:'Platformer'},
 fc27:{prePrice:39.95,plats:['PS5'],status:['preowned'],genre:'Sports'},
 ghost:{plats:['PS5'],status:['new'],genre:'Action-adventure'},
 cyber:{prePrice:29.95,plats:['PS5','Xbox','PC'],status:['new','preowned'],genre:'RPG'},
 witcher:{plats:['PS5'],status:['preorder'],genre:'RPG'},
 switch2:{plats:['Switch 2'],status:['outofstock'],genre:'Console'},
 mariokart:{plats:['Switch 2'],status:['new'],genre:'Racing'},
 kart:{plats:['Switch 2'],status:['new','preowned'],genre:'Racing'},
 spiderman2:{plats:['PS5'],status:['new'],genre:'Action-adventure'},
 granturismo7:{plats:['PS5'],status:['preowned'],genre:'Racing'},
 ff7rebirth:{prePrice:44.95,plats:['PS5'],status:['new','preowned'],genre:'RPG'},
 silenthillf:{plats:['PS5'],status:['outofstock'],genre:'Horror'},
 donkeykong:{plats:['Switch 2'],status:['new'],genre:'Platformer'},
 pokemonza:{plats:['Switch 2'],status:['preorder'],genre:'RPG'},
 kirbyair:{plats:['Switch 2'],status:['new'],genre:'Racing'},
 forza5:{plats:['Xbox','PC'],status:['preowned'],genre:'Racing'},
 starfield:{plats:['Xbox','PC'],status:['new'],genre:'RPG'},
 baldursgate3:{plats:['PC'],status:['new'],genre:'RPG'},
 hades2:{plats:['PC'],status:['preorder'],genre:'Action-adventure'},
 minecraft:{prePrice:19.95,plats:['PS5','Switch 2','Xbox','PC'],status:['new','preowned'],genre:'Sandbox'}};
games.forEach(g=>Object.assign(g,CATALOG_META[g.id]));
const FILTER_GROUPS={
 platforms:[['PS5','PS5'],['Switch 2','Switch 2'],['Xbox','Xbox'],['PC','PC']],
 status:[['new','New'],['preowned','Pre-owned'],['preorder','Pre-order'],['outofstock','Out of stock']],
 prices:[['under40','Under €40'],['40to60','€40 - €60'],['over60','Over €60']],
 genres:[['RPG','RPG'],['Action-adventure','Action-adventure'],['Platformer','Platformer'],['Sports','Sports'],['Racing','Racing'],['Horror','Horror'],['Sandbox','Sandbox'],['Console','Console']]};
const SORTS=[['best','Best sellers'],['low','Price: low to high'],['high','Price: high to low'],['name','Name: A to Z']];
const sortLabel=id=>(SORTS.find(x=>x[0]===id)||SORTS[0])[1];
/* initial state matches Judith catalog screen: PS5 chip + Under 60 chip */
let appliedFilters={platforms:new Set(['PS5']),status:new Set(),prices:new Set(['under40','40to60']),genres:new Set()};
let catalogSort='best';
const cloneFilters=f=>({platforms:new Set(f.platforms),status:new Set(f.status),prices:new Set(f.prices),genres:new Set(f.genres)});
function normalizeFilters(f){if(f.prices.size===3)f.prices.clear();return f;}
function priceMatch(price,bucket){return bucket==='under40'?price<40:bucket==='40to60'?price>=40&&price<=60:price>60;}
function filteredGames(f,sort){
 let list=games.filter(g=>
  (!f.platforms.size||g.plats.some(x=>f.platforms.has(x)))&&
  (!f.status.size||g.status.some(x=>f.status.has(x)))&&
  (!f.genres.size||f.genres.has(g.genre))&&
  (!f.prices.size||[...f.prices].some(b=>priceMatch(g.price,b))));
 if(sort==='low')list=[...list].sort((a,b)=>a.price-b.price);
 else if(sort==='high')list=[...list].sort((a,b)=>b.price-a.price);
 else if(sort==='name')list=[...list].sort((a,b)=>a.name.replace(/<br>/g,' ').localeCompare(b.name.replace(/<br>/g,' ')));
 return list;
}
function activeFilterCount(f){
 const priceCount=(f.prices.size===2&&f.prices.has('under40')&&f.prices.has('40to60'))?1:f.prices.size;
 return f.platforms.size+f.status.size+f.genres.size+priceCount;
}
function activeChips(f){
 const chips=[];
 const label=(group,value)=>(FILTER_GROUPS[group].find(x=>x[0]===value)||[value,value])[1];
 f.platforms.forEach(v=>chips.push({label:label('platforms',v),group:'platforms',values:[v]}));
 f.status.forEach(v=>chips.push({label:label('status',v),group:'status',values:[v]}));
 if(f.prices.size===2&&f.prices.has('under40')&&f.prices.has('40to60'))
  chips.push({label:'Under €60',group:'prices',values:['under40','40to60']});
 else f.prices.forEach(v=>chips.push({label:label('prices',v),group:'prices',values:[v]}));
 f.genres.forEach(v=>chips.push({label:label('genres',v),group:'genres',values:[v]}));
 return chips;
}
function syncCatalogChrome(){
 const n=activeFilterCount(appliedFilters);
 const badge=$('#filters-count');badge.textContent=n;badge.hidden=n===0;
 $('#filters-btn').setAttribute('aria-label','Filters'+(n?', '+n+' active':''));
 $('#filters-btn').classList.toggle('sel',n>0);
 $$('#filters .chip[data-filter]').forEach(c=>{
  const v=c.dataset.filter;
  const on=v==='Pre-owned'?appliedFilters.status.has('preowned'):appliedFilters.platforms.has(v);
  c.classList.toggle('sel',on);c.setAttribute('aria-pressed',on);});
 const chips=activeChips(appliedFilters);
 $('#active-filters').innerHTML=chips.length?chips.map((c,i)=>
  `<span class="chip dark-mag">${c.label} <button type="button" data-remove-chip="${i}" aria-label="Remove ${c.label} filter">×</button></span>`).join('')
  :'<span class="muted small">All games</span>';
 $$('[data-remove-chip]').forEach(b=>b.onclick=()=>{
  const c=chips[+b.dataset.removeChip];
  c.values.forEach(v=>appliedFilters[c.group].delete(v));
  renderCatalog();});
 const sb=$('#sort-btn');
 sb.textContent='⇅ '+sortLabel(catalogSort);
 sb.setAttribute('aria-label','Sort catalog, currently '+sortLabel(catalogSort));
}
function renderCatalog(){
 normalizeFilters(appliedFilters);
 const list=filteredGames(appliedFilters,catalogSort);
 $('#catalog-grid').innerHTML=list.map(g=>card(g,true)).join('');
 $('#catalog-count').textContent=list.length+(list.length===1?' result':' results');
 $('#catalog-empty').hidden=list.length>0;
 $$('.catalog-promo').forEach(el=>el.hidden=list.length===0);
 syncCatalogChrome();
 bindDynamic();
}
const head=`<div class="headrow"><div class="brand">GAME <span class="es">ES</span></div>
<button class="store-pill" data-go="stores"><svg><use href="#i-store"/></svg>Madrid Callao</button>
<button class="bellbtn" aria-label="Notifications, 3 unread" aria-haspopup="dialog" aria-expanded="false"><svg><use href="#i-bell"/></svg><em class="bell-badge-n">3</em></button></div>
<label class="searchbar"><svg><use href="#i-search"/></svg><input class="head-search" placeholder="Search PS5, Switch 2, pre-owned..." aria-label="Search games"><button type="button" class="qr" aria-label="Scan QR code in store"><svg aria-hidden="true"><use href="#i-qr"/></svg></button></label>`;
$$('.apphead').forEach(h=>h.innerHTML=head);

let cart=[{...games[0],name:'Elden Ring: Shadow Edition',meta:'PS5 • Brand New',qty:1},
          {...games[1],name:'Astro Bot: Cosmic Tour',meta:'PS5',preBadge:true,qty:1}];
let usePoints=false;
const DELIVERY={
 collect:{label:'Click & Collect (Madrid Callao)',cost:0},
 express:{label:'Express Home Delivery (SEUR)',cost:3.99},
 standard:{label:'Standard Delivery (48-72h)',cost:0}};
let deliveryId='collect';
function orderTotals(){
 const subtotal=cart.reduce((a,i)=>a+i.qty*i.price,0);
 const discount=usePoints?Math.min(6,subtotal):0;
 const shipping=cart.length?DELIVERY[deliveryId].cost:0;
 const total=Math.max(0,subtotal-discount+shipping);
 return{subtotal,discount,shipping,total,earned:Math.round(subtotal*5),
  count:cart.reduce((a,i)=>a+i.qty,0),delivery:DELIVERY[deliveryId]};
}
function setRow(prefix,t){
 $('#'+prefix+'-subtotal').textContent=money(t.subtotal);
 const row=$('#'+prefix+'-points-row');
 row.hidden=!(t.discount>0);
 $('#'+prefix+'-points-discount').textContent='-'+money(t.discount);
 $('#'+prefix+'-delivery-label').textContent=t.delivery.label;
 const cost=$('#'+prefix+'-delivery-cost');
 cost.textContent=t.shipping?money(t.shipping):'Free';
 cost.classList.toggle('green',!t.shipping);
 $('#'+prefix+'-total').textContent=money(t.total);
}
function renderTotals(){
 const t=orderTotals();
 $('#subtotal').textContent=money(t.subtotal);
 const prow=$('#cart-points-row');prow.hidden=!(t.discount>0);
 $('#cart-points-discount').textContent='-'+money(t.discount);
 $('#cart-delivery-label').textContent=t.delivery.label;
 const ccost=$('#cart-delivery-cost');
 ccost.textContent=t.shipping?money(t.shipping):'Free';
 ccost.classList.toggle('green',!t.shipping);
 $('#total').textContent=money(t.total);
 $('#checkout-btn').textContent='Proceed to checkout - '+money(t.total);
 $('#checkout-btn').disabled=!cart.length;
 setRow('shipping',t);setRow('checkout',t);
 $('#shipping-cta').disabled=!cart.length;
 $('#checkout-summary-title').textContent='Order Summary ('+t.count+(t.count===1?' item':' items')+')';
 $('#checkout-items').innerHTML=cart.map(i=>
  `<div class="row-between muted"><span>${i.name}${i.qty>1?' x'+i.qty:''}</span><span class="price">${money(i.price*i.qty)}</span></div>`).join('');
 $('#checkout-points-earned').textContent='+'+t.earned+' pts';
 $('#pay-btn').innerHTML='<svg aria-hidden="true" focusable="false"><use href="#i-lock"/></svg> Pay '+money(t.total);
 $('#pay-btn').disabled=!cart.length;
 return t;
}
function renderCart(){
 const n=cart.reduce((a,i)=>a+i.qty,0);
 $('#cart-badge').textContent=n;
 $('#cart-count-label').textContent=n+(n===1?' item':' items');
 renderTotals();
 $('#cart-items').innerHTML=cart.map((i,x)=>`<div class="cart-item"><img src="${i.img}" alt="${i.name} cover artwork">
  <div class="info"><h3>${i.name}</h3><p class="meta">${i.preBadge?'<span class="badge-brown">PRE-OWNED</span>':''}${i.meta}</p>
  <span class="qty" role="group" aria-label="Quantity for ${i.name}"><button data-qty="${x},-1" aria-label="Decrease quantity of ${i.name}">−</button>${i.qty}<button data-qty="${x},1" aria-label="Increase quantity of ${i.name}">+</button></span></div>
  <div class="right"><button class="trash" data-del="${x}" aria-label="Remove ${i.name} from cart"><svg><use href="#i-trash"/></svg></button>
  <span class="price">${money(i.price*i.qty)}</span></div></div>`).join('')||'<p class="muted" style="margin-top:18px">Your cart is empty.</p>';
 $$('[data-qty]').forEach(b=>b.onclick=()=>{const[x,d]=b.dataset.qty.split(',').map(Number);
   cart[x].qty+=d;if(cart[x].qty<1)cart.splice(x,1);renderCart()});
 $$('[data-del]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.del,1);renderCart()});
}
const tabFor={home:'home',catalog:'catalog',cart:'cart',account:'account',detail:'catalog',preorder:'catalog',outofstock:'catalog',checkout:'cart',stores:'home',search:'catalog',edit:'account',shipping:'cart',confirmation:'cart'};
let currentView='onboarding';
function go(v,focus=true){
 currentView=v;
 $$('.view').forEach(s=>s.classList.toggle('active',s.dataset.view===v));
 $('#tabbar').style.display=v==='onboarding'?'none':'flex';
 $$('#tabbar button').forEach(b=>{const on=b.dataset.go===tabFor[v];b.classList.toggle('active',on);
  if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 $('.views').scrollTop=0;
 $('.views').classList.remove('scrolled');
 if(focus){const s=document.querySelector(`[data-view="${v}"]`);if(s)s.focus({preventScroll:true});}
}
/* sticky header shadow once content scrolls underneath it */
$('.views').addEventListener('scroll',e=>{
 e.currentTarget.classList.toggle('scrolled',e.currentTarget.scrollTop>4);
},{passive:true});

/* generic game detail: every catalog game opens its own ficha */
let currentDetail=null;
function openDetail(g){
 const view=document.querySelector('[data-view="detail"]');
 const plain=g.name.replace(/<br>/g,' ');
 const isPre=g.status.includes('preorder'),isOut=g.status.includes('outofstock');
 const hasNew=g.status.includes('new'),hasPreOwned=g.status.includes('preowned');
 const img=view.querySelector('.detail-art img');
 img.src=g.img;img.alt=plain+' cover artwork';
 const badge=view.querySelector('.detail-art .badge-mag');
 badge.textContent=isPre?'PRE-ORDER':isOut?'SOLD OUT':(g.badge||'');
 badge.style.display=badge.textContent?'':'none';
 const pegi=view.querySelector('.badge-dark');
 pegi.textContent=g.genre==='Horror'?'PEGI 18':g.genre==='Racing'||g.genre==='Platformer'||g.genre==='Sandbox'?'PEGI 3':g.genre==='Sports'?'PEGI 3':'PEGI 16';
 view.querySelector('.kicker').textContent=(g.plats.join(' - ')+' • '+g.genre).toUpperCase();
 view.querySelector('.detail-title').textContent=plain;
 view.querySelector('.rating').innerHTML='<svg class="yellow" aria-hidden="true"><use href="#i-star"/></svg>'+(4.5+(g.id.length%5)/10).toFixed(1)+' <span class="muted">('+(210+g.id.length*37)+')</span>';
 const priceRow=view.querySelector('.price-row');
 priceRow.innerHTML='<span class="price">'+money(g.price)+'</span><span class="pink small">+'+Math.round(g.price*5)+' GAME Points</span>';
 /* editions */
 const editions=[];
 if(isPre){editions.push({label:'Pre-order deposit today',price:5,note:'Rest on launch day'});
  editions.push({label:'Pay in full today',price:g.price,note:'Charged now'});}
 else if(isOut){editions.push({label:'Out of stock',price:g.price,note:'Restock alert available'});}
 else{
  if(hasNew)editions.push({label:'Brand New',price:g.price});
  if(hasPreOwned)editions.push({label:'Pre-owned',price:g.prePrice||(Math.round(g.price*.7*100)/100-.04),badge:'-30%'});
  if(!editions.length)editions.push({label:'Brand New',price:g.price});}
 const two=view.querySelector('.two');
 two.innerHTML=editions.map((e,i)=>'<button class="option'+(i===0?' sel':'')+'" role="radio" aria-checked="'+(i===0)+'" data-edition="'+i+'"><span>'+e.label
  +(e.badge?' <em class="badge-brown">'+e.badge+'</em>':'')
  +' <svg class="tick" aria-hidden="true"><use href="#i-check"/></svg></span><b class="pink price">'+money(e.price)+'</b>'
  +(e.note?'<small>'+e.note+'</small>':'')+'</button>').join('');
 currentDetail={game:g,edition:editions[0]};
 const cta=view.querySelector('[data-add]');
 const syncCta=()=>{cta.innerHTML=isOut
   ?'<svg aria-hidden="true"><use href="#i-bell"/></svg> Notify me when in stock'
   :isPre?'<svg aria-hidden="true"><use href="#i-tag"/></svg> Pre-order now - '+money(currentDetail.edition.price)+(currentDetail.edition.price===5?' deposit':'')
   :'<svg aria-hidden="true"><use href="#i-bag"/></svg> Add to cart - '+money(currentDetail.edition.price);};
 syncCta();
 two.querySelectorAll('.option').forEach(b=>b.onclick=()=>{
  two.querySelectorAll('.option').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-checked','false')});
  b.classList.add('sel');b.setAttribute('aria-checked','true');
  currentDetail.edition=editions[+b.dataset.edition];syncCta();});
 /* platforms */
 const chips=[...view.querySelectorAll('.chips')][0];
 chips.innerHTML=g.plats.map((pl,i)=>'<button class="chip'+(i===0?' sel':'')+'" aria-pressed="'+(i===0)+'">'+pl+'</button>').join('');
 chips.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{
  chips.querySelectorAll('.chip').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-pressed','false')});
  c.classList.add('sel');c.setAttribute('aria-pressed','true');
  if(currentDetail)currentDetail.platform=c.textContent;});
 currentDetail.platform=g.plats[0];
 /* stock */
 const stock=view.querySelector('.card .row-between');
 stock.innerHTML='<b><svg class="inline pink" aria-hidden="true"><use href="#i-store"/></svg> GAME Madrid Callao</b>'
  +(isOut?'<span class="badge-red" style="position:static">Out of stock</span>'
    :isPre?'<span class="badge-mag">Pre-order open</span>'
    :'<span class="badge-green">In stock ('+(3+g.id.length%7)+' left)</span>');
 const stockSub=view.querySelectorAll('.card .row-between')[1];
 if(stockSub)stockSub.innerHTML='<span>'+(isOut?'Sold out online &amp; Madrid Callao':isPre?'Day-1 pickup or free launch delivery':'Click &amp; Collect ready in 2 hours • Free')+'</span><button class="linkbtn pink" data-go="stores">Change store</button>';
 /* overview */
 const paras=[...view.querySelectorAll('p.muted')];
 if(paras.length)paras[paras.length-1].textContent=plain+' for '+g.plats.join(', ')+'. '
  +(hasPreOwned&&!isPre?'Pre-owned copies are tested in store and covered by a 1-year warranty. ':'')
  +(isPre?'Reserve today and pick it up on launch day at Madrid Callao, or get free launch delivery. '
    :isOut?'Set a restock alert and we will notify you the moment new units arrive. '
    :'Order now for Click & Collect in 2 hours at Madrid Callao, or express home delivery.');
 bindDynamic();
}
function bindDynamic(){
 $$('[data-go]').forEach(b=>b.onclick=e=>{e.stopPropagation();go(b.dataset.go)});
 $$('[data-open]').forEach(c=>{const open=()=>{if(!c.dataset.open)return;
   const g=games.find(x=>x.id===c.dataset.game);
   if(g&&c.dataset.open==='detail')openDetail(g);
   go(c.dataset.open);};
  c.onclick=open;
  c.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&c.dataset.open){e.preventDefault();open()}}});
 $$('[data-add]').forEach(b=>b.onclick=e=>{e.stopPropagation();addToCart(b)});
}
renderCatalog();renderCart();bindDynamic();go('onboarding',false);

$$('#filters .chip[data-filter]').forEach(c=>c.onclick=()=>{
 const v=c.dataset.filter;
 const set=v==='Pre-owned'?appliedFilters.status:appliedFilters.platforms;
 const key=v==='Pre-owned'?'preowned':v;
 if(set.has(key))set.delete(key);else set.add(key);
 renderCatalog();});
$('#catalog-clear').onclick=()=>{
 appliedFilters={platforms:new Set(),status:new Set(),prices:new Set(),genres:new Set()};
 renderCatalog();toast('All filters cleared');};
$$('.plat,.stockrow').forEach(b=>b.onclick=()=>{b.classList.toggle('sel');b.setAttribute('aria-pressed',b.classList.contains('sel'));
 const cb=b.querySelector('.checkbox');if(cb)cb.classList.toggle('on',b.classList.contains('sel'));
});
$$('.option:not(.wide)').forEach(b=>b.onclick=()=>{
 b.parentElement.querySelectorAll('.option').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-checked','false')});
 b.classList.add('sel');b.setAttribute('aria-checked','true');});
$$('.option.wide:not([data-delivery])').forEach(b=>b.onclick=()=>{
 let s=b.previousElementSibling;const group=[b];
 while(s&&s.classList.contains('option')){group.push(s);s=s.previousElementSibling}
 s=b.nextElementSibling;while(s&&s.classList.contains('option')){group.push(s);s=s.nextElementSibling}
 group.forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-checked','false');const d=x.querySelector('.radio-dot');if(d)d.classList.remove('on')});
 b.classList.add('sel');b.setAttribute('aria-checked','true');const d=b.querySelector('.radio-dot');if(d)d.classList.add('on');});
$$('.chips .chip:not([data-filter])').forEach(c=>c.onclick=()=>{if(c.closest('.fav-plats')){c.classList.toggle('sel');c.setAttribute('aria-pressed',c.classList.contains('sel'));return;}
 c.parentElement.querySelectorAll('.chip').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-pressed','false')});
 c.classList.add('sel');c.setAttribute('aria-pressed','true');});
$$('.fav').forEach(b=>b.onclick=()=>{const on=b.classList.toggle('on');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Remove from favourites':'Add to favourites');toast(on?'Added to favourites':'Removed from favourites')});
$$('.alert-row.toggle').forEach(b=>b.onclick=()=>{const on=b.classList.toggle('on');b.setAttribute('aria-checked',on);});
$('#points-row').onclick=()=>{usePoints=!usePoints;$('#points-row').setAttribute('aria-checked',usePoints);
 $('#points-row .checkbox').classList.toggle('on',usePoints);renderTotals();};
$$('[data-delivery]').forEach(b=>b.onclick=()=>{
 deliveryId=b.dataset.delivery;
 $$('[data-delivery]').forEach(x=>{const on=x.dataset.delivery===deliveryId;
  x.classList.toggle('sel',on);x.setAttribute('aria-checked',on);
  const d=x.querySelector('.radio-dot');if(d)d.classList.toggle('on',on);});
 renderTotals();});
$('#notify-btn').onclick=e=>{e.currentTarget.innerHTML='Alert set - we will notify you';};
$('#pay-btn').onclick=()=>{
 const t=orderTotals();
 $('#confirm-paid').textContent='Paid '+money(t.total)+' via Visa •••• 4821';
 $('#confirm-points-earned').textContent='+'+t.earned+' pts';
 $('#confirm-delivery-text').innerHTML=deliveryId==='collect'
  ?'Your Click &amp; Collect order is being prepared at<br><b>GAME Madrid Callao</b>.'
  :'Your order is on its way with<br><b>'+t.delivery.label+'</b>.';
 $('#confirm-items').innerHTML=cart.map(i=>`<div class="confirm-item"><img src="${i.img}" alt="${i.name} cover artwork"><span><b>${i.name}</b><small>${i.meta} • Qty ${i.qty}</small></span><b class="price">${money(i.price*i.qty)}</b></div>`).join('');
 $('#confirm-totals').innerHTML=
  `<div class="row-between muted"><span>Subtotal</span><span class="price">${money(t.subtotal)}</span></div>`
  +(t.discount>0?`<div class="row-between muted"><span>GAME Points (2,450 pts)</span><b class="green price">-${money(t.discount)}</b></div>`:'')
  +`<div class="row-between muted"><span>${t.delivery.label}</span><b class="${t.shipping?'price':'green'}">${t.shipping?money(t.shipping):'Free'}</b></div>`
  +`<div class="row-between total"><b>Total paid</b><b class="price pink">${money(t.total)}</b></div>`;
 cart=[];usePoints=false;$('#points-row').setAttribute('aria-checked','false');$('#points-row .checkbox').classList.remove('on');renderCart();
 go('confirmation');toast('Order confirmed - demo, no payment made');};
$$('.set-store').forEach(b=>b.onclick=()=>{b.textContent='My store';});

/* --- functional layer: toast, cart, search, notifications, theme --- */
let toastTimer;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600);}
function addToCart(btn){
 const cardEl=btn.closest('.game');
 let item;
 if(cardEl){const g=games.find(x=>cardEl.querySelector('h3').textContent.replace(/\s+/g,' ').trim()
   .startsWith(x.name.replace(/<br>/g,' ').split(' ').slice(0,2).join(' ')))||games[0];
  item={...g,name:g.name.replace(/<br>/g,' '),meta:g.plat+' - Brand New',qty:1};}
 else if(btn.closest('[data-view=preorder]')){
  item={...games.find(g=>g.id==='witcher'),name:'The Witcher IV: Polaris (deposit)',meta:'PS5 - Pre-order deposit',price:5,qty:1};}
 else if(btn.closest('[data-view=detail]')&&currentDetail){
  const g=currentDetail.game;
  if(g.status.includes('outofstock')){toast('Restock alert set for '+g.name.replace(/<br>/g,' '));return;}
  item={...g,name:g.name.replace(/<br>/g,' ')+(currentDetail.edition.price===5?' (deposit)':''),
   meta:(currentDetail.platform||g.plat)+' - '+currentDetail.edition.label,
   price:currentDetail.edition.price,qty:1};}
 else item={...games[0],name:'Elden Ring: Shadow Edition',meta:'PS5 - Brand New',qty:1};
 const ex=cart.find(i=>i.name===item.name);
 if(ex)ex.qty++;else cart.push(item);
 renderCart();
 const badge=$('#cart-badge');badge.classList.remove('pulse');void badge.offsetWidth;badge.classList.add('pulse');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){toast(item.name+' added to cart');return;}
 const scr=$('#screen'),r1=btn.getBoundingClientRect(),r2=badge.getBoundingClientRect(),rs=scr.getBoundingClientRect();
 const dot=document.createElement('span');dot.className='fly-dot';
 dot.style.left=(r1.left-rs.left+r1.width/2-8)+'px';dot.style.top=(r1.top-rs.top+r1.height/2-8)+'px';
 scr.appendChild(dot);
 requestAnimationFrame(()=>{dot.style.left=(r2.left-rs.left+2)+'px';dot.style.top=(r2.top-rs.top+2)+'px';
  dot.style.transform='scale(.35)';dot.style.opacity='.4';});
 setTimeout(()=>dot.remove(),600);
 toast(item.name+' added to cart');
}
/* notifications */
let notifs=[
 {icon:'i-store',title:'Ready for pickup',body:'Ghost of Yotei is waiting at GAME Madrid Callao.',time:'2h',read:false,go:'account'},
 {icon:'i-bell',title:'Restock alert active',body:'We will ping you when Switch 2 Mario Kart Bundle is back.',time:'5h',read:false,go:'outofstock'},
 {icon:'i-tag',title:'2,450 points available',body:'Your GAME Points are worth 6.00 in store and online.',time:'1d',read:false,go:'account'},
 {icon:'i-cal',title:'Pre-order reminder',body:'The Witcher IV: Polaris launches 14 Nov 2027.',time:'2d',read:true,go:'preorder'},
];
function renderNotifs(){
 const n=notifs.filter(x=>!x.read).length;
 $$('.bell-badge-n').forEach(b=>{b.textContent=n;b.style.display=n?'flex':'none'});
 $$('.bellbtn').forEach(b=>b.setAttribute('aria-label',n?`Notifications, ${n} unread`:'Notifications'));
 $('#notif-list').innerHTML=notifs.map((x,i)=>`<button class="notif ${x.read?'read':''}" data-notif="${i}">
  <span class="nicon"><svg><use href="#${x.icon}"/></svg></span>
  <span style="flex:1"><b>${x.title}</b><small>${x.body}</small><time>${x.time} ago</time></span>
  <span class="dot" aria-hidden="true"></span></button>`).join('');
 $$('[data-notif]').forEach(b=>{const x=notifs[+b.dataset.notif];
  b.setAttribute('aria-label',(x.read?'':'Unread. ')+x.title+'. '+x.body)});
 $$('[data-notif]').forEach(b=>b.onclick=()=>{const x=notifs[+b.dataset.notif];x.read=true;renderNotifs();closeNotifs(false);go(x.go);});
}
let lastBell=null;
function openNotifs(e){lastBell=e&&e.currentTarget?e.currentTarget:document.activeElement;
 $('#notif-scrim').hidden=false;requestAnimationFrame(()=>$('#notif-scrim').classList.add('show'));
 const p=$('#notif-panel');p.classList.add('open');p.setAttribute('aria-hidden','false');p.removeAttribute('inert');
 $$('.bellbtn').forEach(b=>b.setAttribute('aria-expanded','true'));
 setTimeout(()=>$('#notif-close').focus(),60);}
function closeNotifs(returnFocus=true){const p=$('#notif-panel');
 if(!p.classList.contains('open'))return;
 p.classList.remove('open');p.setAttribute('aria-hidden','true');p.setAttribute('inert','');
 $$('.bellbtn').forEach(b=>b.setAttribute('aria-expanded','false'));
 const sc=$('#notif-scrim');sc.classList.remove('show');setTimeout(()=>sc.hidden=true,300);
 if(returnFocus&&lastBell&&document.contains(lastBell))lastBell.focus();}
$$('.bellbtn').forEach(b=>b.onclick=openNotifs);
$('#notif-close').onclick=()=>closeNotifs();$('#notif-scrim').onclick=()=>closeNotifs();
document.addEventListener('keydown',e=>{
 const p=$('#notif-panel');
 if(e.key==='Escape'&&p.classList.contains('open')){e.preventDefault();closeNotifs();return;}
 if(e.key==='Escape'&&currentView==='search'){e.preventDefault();go('home');return;}
 if(e.key==='Tab'&&p.classList.contains('open')){
  const f=[...p.querySelectorAll('button:not([disabled])')].filter(el=>el.offsetParent!==null);
  if(!f.length)return;const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
$('#notif-read-all').onclick=()=>{notifs.forEach(x=>x.read=true);renderNotifs();toast('All notifications marked as read');};
renderNotifs();
/* search results, as Judith screen */
const searchGames=[
 {...games[0],smeta:'PS5 • In stock at Madrid Callao',spre:'Pre-owned from €34.95',act:'Add',actCls:''},
 {id:'nightreign',name:'Elden Ring: Nightreign',smeta:'PS5 / Xbox • Pre-order available',price:54.99,img:'assets/elden-official.jpg',plat:'PS5',act:'Reserve',actCls:'dark',view:'preorder'},
 {id:'helmet',name:"Shadow Collector's Helmet Edition",kw:'elden ring shadow',smeta:'',sout:'Out of stock online & in store',price:199.99,img:'assets/elden-official.jpg',plat:'PS5',act:'Notify me',actCls:'ghostb',view:'outofstock'},
 {...games[1],name:'Astro Bot: Cosmic Tour',smeta:'PS5 • In stock at Madrid Callao',spre:'Pre-owned - tested & guaranteed',act:'Add',actCls:''},
 {...games[4],name:'Cyberpunk 2077 Ultimate',smeta:'PS5 • Winter drop -30%',spre:'Pre-owned from €29.95',act:'Add',actCls:''},
 {...games[5],name:'The Witcher IV: Polaris',smeta:'PS5 • Pre-order - 14 Nov 2027',price:5,act:'Reserve',actCls:'dark'},
 {...games[6],name:'Nintendo Switch 2 Mario Kart Bundle',smeta:'',sout:'Sold out online & Madrid Callao',act:'Notify me',actCls:'ghostb'},
 {...games[7],name:'Mario Kart World',smeta:'Switch 2 • In stock at Madrid Callao',act:'Add',actCls:''},
 {...games[8],name:'Hyper Kart Galaxy',smeta:'Switch 2 • New & pre-owned',act:'Add',actCls:''},
 {...games[2],name:'EA Sports FC 27',smeta:'PS5 • In stock at Madrid Callao',spre:'Pre-owned €39.95',act:'Add',actCls:''},
];
games.slice(9).forEach(g=>{
 const isPre=g.status.includes('preorder'),isOut=g.status.includes('outofstock');
 searchGames.push({...g,name:g.name.replace(/<br>/g,' '),
  smeta:isOut?'':g.plats.join(' / ')+' • '+(isPre?'Pre-order available':'In stock at Madrid Callao'),
  spre:g.status.includes('preowned')?'Pre-owned - tested & guaranteed':undefined,
  sout:isOut?'Out of stock online & in store':undefined,
  act:isPre?'Reserve':isOut?'Notify me':'Add',actCls:isPre?'dark':isOut?'ghostb':''});});
let recent=['Switch 2','DualSense Edge','Pre-owned PS5'];
function renderRecent(){
 $('#recent-chips').innerHTML=recent.map(q=>`<button class="chip" data-q="${q}"><svg><use href="#i-clock"/></svg>${q}</button>`).join('');
 $$('#recent-chips .chip').forEach(c=>c.onclick=()=>{$('#search-input').value=c.dataset.q;renderSearch(c.dataset.q);});
}
function renderSearch(q=''){
 const needle=q.trim().toLowerCase();
 const list=searchGames.filter(g=>!needle||(g.name+' '+(g.kw||'')+' '+g.plat+' '+(g.plats?g.plats.join(' '):'')+' '+(g.genre||'')+' '+(g.status?g.status.join(' '):'')+' '+(g.spre?'pre-owned':'')).toLowerCase().includes(needle)
   ||(needle==='pre-owned ps5'&&g.spre)||(needle==='switch 2'&&g.plat==='Switch 2'));
 $('#search-list').innerHTML=list.map(g=>`<article class="result" data-game="${g.id}" data-open="${g.view||'detail'}" role="button" tabindex="0" aria-label="${g.name}, view details">
  <div class="art"><img src="${g.img}" alt="${g.name} cover artwork">${g.badge&&g.id==='elden'?`<span class="badge-mag">${g.badge}</span>`:''}</div>
  <div class="info"><h3>${g.name}</h3>
  ${g.smeta?`<p>${g.smeta}</p>`:''}${g.spre?`<p class="pre">${g.spre}</p>`:''}${g.sout?`<p class="out">${g.sout}</p>`:''}
  <div class="buyrow"><span class="price pink">${money(g.price)}</span>
  <button class="act ${g.actCls}" data-act="${g.act}" data-name="${g.name}" aria-label="${g.act} ${g.name}">${g.act}</button></div></div></article>`).join('');
 $('#search-empty').hidden=list.length>0;
 $('#search-count').textContent=list.length+(list.length===1?' match':' matches');
 $('#search-title').textContent=needle?('Results for "'+q.trim()+'"'):'All games';
 bindDynamic();
 $$('#search-list .act').forEach(b=>b.onclick=e=>{e.stopPropagation();
   if(b.dataset.act==='Add'){const g=searchGames.find(x=>x.name===b.dataset.name);
     const ex=cart.find(i=>i.name===g.name);if(ex)ex.qty++;else cart.push({...g,meta:g.plat+' - Brand New',qty:1});
     renderCart();const bd=$('#cart-badge');bd.classList.remove('pulse');void bd.offsetWidth;bd.classList.add('pulse');
     toast(g.name+' added to cart');}
   else if(b.dataset.act==='Reserve'){const g=games.find(x=>x.name.replace(/<br>/g,' ')===b.dataset.name);
     if(g&&g.id!=='witcher'){openDetail(g);go('detail');}else go('preorder');}
   else{go('outofstock');toast('Restock alert set for '+b.dataset.name);}});
}
$('#search-input').addEventListener('input',e=>renderSearch(e.target.value));
$('#search-clear').onclick=()=>{$('#search-input').value='';renderSearch('');$('#search-input').focus();};
$('#recent-clear').onclick=()=>{recent=[];renderRecent();toast('Recent searches cleared');};
$$('.head-search').forEach(inp=>{inp.addEventListener('focus',()=>{go('search');
 setTimeout(()=>$('#search-input').focus(),60);});
 inp.addEventListener('input',()=>{$('#search-input').value=inp.value;renderSearch(inp.value);});});
renderRecent();renderSearch('Elden Ring');
/* theme: real toggle, persisted */
function applyTheme(light){$('#screen').classList.toggle('light',light);
 $('#theme-label').textContent=light?'Light':'Dark';
 const mb=$('#theme-btn');
 if(mb){mb.setAttribute('aria-pressed',light);
  const u=mb.querySelector('use');if(u)u.setAttribute('href',light?'#i-moon':'#i-sun');}
 try{localStorage.setItem('game-theme',light?'light':'dark')}catch(e){}}
function toggleTheme(){const l=!$('#screen').classList.contains('light');applyTheme(l);
 toast(l?'Light mode on':'Dark mode on');}
$('#theme-btn').onclick=toggleTheme;
try{if(localStorage.getItem('game-theme')==='light')applyTheme(true);}catch(e){}
/* remaining buttons do something */
$('#save-profile').onclick=()=>{const n=$('#edit-name').value.trim()||'Carlos Mendoza';
 document.querySelector('.profile h2').textContent=n;go('account');toast('Profile saved');};
$('#new-address').onclick=()=>toast('New address form - demo');
$('#show-pass').onclick=()=>toast('Socio GAME pass #ES-849201 - 2,450 pts');
$('#tradein-btn').onclick=()=>toast('Trade-in estimate: up to 35.00 for recent PS5 titles');
/* --- filters panel: draft, apply, clear, accessible dialog --- */
let draftFilters=null,draftSort='best';
function buildFilterOptions(){
 Object.entries(FILTER_GROUPS).forEach(([group,opts])=>{
  const box=document.querySelector(`.filter-opts[data-group="${group}"]`);
  box.innerHTML=opts.map(([value,label])=>
   `<button type="button" class="filter-opt" data-group="${group}" data-value="${value}" aria-pressed="false"><span class="checkbox" aria-hidden="true"></span><span>${label}</span></button>`).join('');});
 const sortBox=document.querySelector('.filter-opts[data-group="sort"]');
 sortBox.innerHTML=SORTS.map(([value,label])=>
  `<button type="button" class="filter-opt" role="radio" data-group="sort" data-value="${value}" aria-checked="false"><span class="radio-dot" aria-hidden="true"></span><span>${label}</span></button>`).join('');
 $$('.filter-opt').forEach(b=>b.onclick=()=>{
  if(b.dataset.group==='sort'){draftSort=b.dataset.value;}
  else{const set=draftFilters[b.dataset.group];
   if(set.has(b.dataset.value))set.delete(b.dataset.value);else set.add(b.dataset.value);
   normalizeFilters(draftFilters);}
  syncDraftUI();});
}
function syncDraftUI(){
 $$('.filter-opt').forEach(b=>{
  const on=b.dataset.group==='sort'?draftSort===b.dataset.value:draftFilters[b.dataset.group].has(b.dataset.value);
  b.classList.toggle('sel',on);
  if(b.dataset.group==='sort'){b.setAttribute('aria-checked',on);
   b.querySelector('.radio-dot').classList.toggle('on',on);}
  else{b.setAttribute('aria-pressed',on);
   b.querySelector('.checkbox').classList.toggle('on',on);}});
 const n=filteredGames(draftFilters,draftSort).length;
 $('#filter-apply').textContent='Show '+n+(n===1?' result':' results');
}
let filterReturnFocus=null;
function openFilters(){
 draftFilters=cloneFilters(appliedFilters);draftSort=catalogSort;
 filterReturnFocus=$('#filters-btn');
 syncDraftUI();
 $('#filter-scrim').hidden=false;
 requestAnimationFrame(()=>$('#filter-scrim').classList.add('show'));
 const panel=$('#filter-panel');
 panel.classList.add('open');panel.setAttribute('aria-hidden','false');panel.removeAttribute('inert');
 $('#filters-btn').setAttribute('aria-expanded','true');
 setTimeout(()=>$('#filter-close').focus(),60);
}
function closeFilters(returnFocus=true){
 const panel=$('#filter-panel');
 if(!panel.classList.contains('open'))return;
 panel.classList.remove('open');panel.setAttribute('aria-hidden','true');panel.setAttribute('inert','');
 $('#filters-btn').setAttribute('aria-expanded','false');
 const sc=$('#filter-scrim');sc.classList.remove('show');setTimeout(()=>sc.hidden=true,300);
 if(returnFocus&&filterReturnFocus)filterReturnFocus.focus();
}
buildFilterOptions();
$('#filters-btn').onclick=openFilters;
$('#filter-close').onclick=()=>closeFilters();
$('#filter-scrim').onclick=()=>closeFilters();
$('#filter-clear').onclick=()=>{
 draftFilters={platforms:new Set(),status:new Set(),prices:new Set(),genres:new Set()};
 syncDraftUI();};
$('#filter-apply').onclick=()=>{
 appliedFilters=normalizeFilters(cloneFilters(draftFilters));
 catalogSort=draftSort;
 renderCatalog();closeFilters();
 const n=filteredGames(appliedFilters,catalogSort).length;
 toast(n+(n===1?' game':' games')+' shown');};
document.addEventListener('keydown',e=>{
 const panel=$('#filter-panel');
 if(!panel.classList.contains('open'))return;
 if(e.key==='Escape'){e.preventDefault();closeFilters();return;}
 if(e.key==='Tab'){
  const f=[...panel.querySelectorAll('button:not([disabled])')].filter(el=>el.offsetParent!==null);
  if(!f.length)return;const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
$('#sort-btn').onclick=()=>{
 const order=['best','low','high'];
 catalogSort=order[(order.indexOf(catalogSort)+1)%order.length];
 renderCatalog();toast('Sorted by '+sortLabel(catalogSort).toLowerCase());};
$$('.qr').forEach(q=>q.onclick=()=>toast('Scan in store to use your Socio GAME pass'));

/* accessibility init: decorative icons, radio groups, pressed states */
$$('svg').forEach(s=>{s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false')});
$$('.option').forEach(b=>{b.setAttribute('role','radio');b.setAttribute('aria-checked',b.classList.contains('sel'))});
$$('.chips .chip:not([data-filter])').forEach(c=>c.setAttribute('aria-pressed',c.classList.contains('sel')));
$$('.checkbox,.radio-dot,.tick,.chev').forEach(el=>el.setAttribute('aria-hidden','true'));

/* header buttons that looked tappable now work */
const locateBtn=$('#locate-btn');
if(locateBtn)locateBtn.onclick=()=>toast('Showing 3 stores near Madrid, 28013');
const photoBtn=$('#change-photo'),photoInput=$('#photo-input');
if(photoBtn&&photoInput){photoBtn.onclick=()=>photoInput.click();
 photoInput.onchange=()=>{const f=photoInput.files&&photoInput.files[0];if(!f)return;
  const url=URL.createObjectURL(f);
  document.querySelectorAll('.edit-avatar img,.profile img').forEach(im=>im.src=url);
  toast('Profile photo updated');};}

/* onboarding: 4 steps, one thing per step, preferences saved */
(function(){
 let step=1;const total=4;
 const dots=[...document.querySelectorAll('#ob-dots i')];
 const next=document.querySelector('#ob-next'),back=document.querySelector('#ob-back'),skip=document.querySelector('#ob-skip'),live=document.querySelector('#ob-live');
 const storeInput=document.querySelector('#ob-store-input'),storeResults=document.querySelector('#ob-store'),storeHint=document.querySelector('#ob-store-hint'),locateBtn=document.querySelector('#ob-locate');
 /* Sample of the hundreds of GAME stores in Spain, searchable by city, postcode or name */
 const stores=[
  {name:'GAME Madrid Callao',city:'Madrid',area:'Plaza del Callao, 2',postcode:'28013',lat:40.4203,lon:-3.7058},
  {name:'GAME Gran Vía',city:'Madrid',area:'Calle Gran Vía, 48',postcode:'28013',lat:40.4200,lon:-3.7085},
  {name:'GAME Puerta del Sol',city:'Madrid',area:'Calle Preciados, 19',postcode:'28013',lat:40.4169,lon:-3.7035},
  {name:'GAME Barcelona Diagonal',city:'Barcelona',area:'Avinguda Diagonal',postcode:'08019',lat:41.4036,lon:2.1744},
  {name:'GAME Barcelona Sants',city:'Barcelona',area:'Estació de Sants',postcode:'08014',lat:41.3790,lon:2.1400},
  {name:'GAME Mataró',city:'Mataró',area:'Centre',postcode:'08301',lat:41.5381,lon:2.4447},
  {name:'GAME Valencia Colón',city:'Valencia',area:'Carrer de Colom',postcode:'46004',lat:39.4699,lon:-0.3763},
  {name:'GAME Sevilla Nervión',city:'Sevilla',area:'Nervión',postcode:'41018',lat:37.3828,lon:-5.9732},
  {name:'GAME Bilbao Gran Vía',city:'Bilbao',area:'Gran Vía de Don Diego',postcode:'48001',lat:43.2630,lon:-2.9350},
  {name:'GAME Zaragoza Centro',city:'Zaragoza',area:'Paseo Independencia',postcode:'50004',lat:41.6488,lon:-0.8891},
  {name:'GAME Málaga Centro',city:'Málaga',area:'Centro histórico',postcode:'29015',lat:36.7213,lon:-4.4214},
  {name:'GAME Alicante Centro',city:'Alicante',area:'Avenida Maisonnave',postcode:'03003',lat:38.3452,lon:-0.4810},
  {name:'GAME Palma Centre',city:'Palma',area:'Centre',postcode:'07002',lat:39.5696,lon:2.6502},
  {name:'GAME A Coruña',city:'A Coruña',area:'Centro',postcode:'15003',lat:43.3623,lon:-8.3960},
  {name:'GAME Vigo Centro',city:'Vigo',area:'Príncipe',postcode:'36202',lat:42.2366,lon:-8.7207},
  {name:'GAME Gijón Centro',city:'Gijón',area:'Centro',postcode:'33206',lat:43.5322,lon:-5.6611},
  {name:'GAME Murcia Centro',city:'Murcia',area:'Gran Vía',postcode:'30005',lat:37.9922,lon:-1.1307},
  {name:'GAME Granada Centro',city:'Granada',area:'Centro',postcode:'18001',lat:37.1773,lon:-3.5986},
  {name:'GAME Córdoba Centro',city:'Córdoba',area:'Centro',postcode:'14001',lat:37.8882,lon:-4.7794},
  {name:'GAME Valladolid Centro',city:'Valladolid',area:'Centro',postcode:'47001',lat:41.6523,lon:-4.7245}
 ];
 let selectedStore=stores[0].name,userPos=null;
 function selected(sel){return [...document.querySelectorAll(sel+' .sel')].map(b=>b.dataset.value)}
 function save(){
  const prefs={platforms:selected('#ob-platforms'),localStock:document.querySelector('#ob-stock').classList.contains('sel'),genres:selected('#ob-genres'),store:selectedStore,alerts:selected('#ob-alerts'),done:true};
  try{localStorage.setItem('game-onboarding',JSON.stringify(prefs))}catch(e){}
  return prefs;
 }
 function norm(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
 function distanceKm(a,b){
  const r=6371,dLa=(b.lat-a.lat)*Math.PI/180,dLo=(b.lon-a.lon)*Math.PI/180;
  const h=Math.sin(dLa/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLo/2)**2;
  return 2*r*Math.asin(Math.sqrt(h));
 }
 function renderStores(){
  const q=norm(storeInput.value.trim());
  let list=stores.filter(s=>!q||norm(s.name+' '+s.city+' '+s.area+' '+s.postcode).includes(q));
  if(userPos)list=list.map(s=>({...s,dist:distanceKm(userPos,s)})).sort((a,b)=>a.dist-b.dist);
  else if(!q)list=list.slice(0,4);
  if(!list.length){
   storeResults.innerHTML='<p class="ob-store-empty">No stores match that search. Try another city or postcode.</p>';
   storeHint.textContent='No stores found';
   return;
  }
  storeResults.innerHTML=list.map(s=>{
   const sel=s.name===selectedStore;
   const dist=s.dist!=null?'<span class="dist">'+(s.dist<10?s.dist.toFixed(1):Math.round(s.dist))+' km</span>':'';
   return '<button class="ob-store'+(sel?' sel':'')+'" role="radio" aria-checked="'+sel+'" data-value="'+s.name+'"><svg aria-hidden="true"><use href="#i-store"/></svg><span><b>'+s.name+'</b><small>'+s.area+' · '+s.postcode+' '+s.city+'</small></span>'+dist+'<svg class="tick" aria-hidden="true"><use href="#i-check"/></svg></button>';
  }).join('');
  storeResults.querySelectorAll('.ob-store').forEach(b=>b.onclick=()=>{
   selectedStore=b.dataset.value;renderStores();save();
   storeHint.textContent='Favourite store: '+selectedStore.replace(/^GAME /,'');
  });
 }
 storeInput.addEventListener('input',()=>{
  renderStores();
  const q=storeInput.value.trim();
  storeHint.textContent=q?storeResults.querySelectorAll('.ob-store').length+' store(s) matching "'+q+'"':(userPos?'Nearest stores to you':'Suggested stores near Madrid Centro');
 });
 locateBtn.onclick=()=>{
  if(!navigator.geolocation){storeHint.textContent='Location is not available here. Search by city or postcode.';storeInput.focus();return;}
  locateBtn.setAttribute('aria-busy','true');locateBtn.querySelector('span').textContent='Locating';
  storeHint.textContent='Finding stores near you...';
  navigator.geolocation.getCurrentPosition(pos=>{
   userPos={lat:pos.coords.latitude,lon:pos.coords.longitude};
   locateBtn.removeAttribute('aria-busy');locateBtn.querySelector('span').textContent='Near me';
   renderStores();storeHint.textContent='Nearest stores to you, closest first';
  },()=>{
   locateBtn.removeAttribute('aria-busy');locateBtn.querySelector('span').textContent='Near me';
   storeHint.textContent='We could not get your location. Search by city or postcode.';
   storeInput.focus();
  },{timeout:8000,maximumAge:300000});
 };
 renderStores();
 function show(n){
  step=Math.min(total,Math.max(1,n));
  document.querySelectorAll('.ob-step').forEach(s=>s.hidden=+s.dataset.step!==step);
  dots.forEach((d,i)=>d.classList.toggle('on',i===step-1));
  document.querySelector('#ob-dots').setAttribute('aria-label','Step '+step+' of '+total);
  back.hidden=step===1;
  next.innerHTML=step===total?'Start exploring GAME <span aria-hidden="true">→</span>':'Continue <span aria-hidden="true">→</span>';
  live.textContent='Step '+step+' of '+total;
  document.querySelector('.views').scrollTop=0;
 }
 document.querySelectorAll('#ob-platforms .plat,#ob-genres .plat').forEach(b=>b.onclick=()=>{
  b.classList.toggle('sel');b.setAttribute('aria-pressed',b.classList.contains('sel'));save();});
 document.querySelectorAll('#ob-stock,.ob-alert').forEach(b=>b.onclick=()=>{
  b.classList.toggle('sel');const on=b.classList.contains('sel');
  b.setAttribute('aria-pressed',on);b.querySelector('.checkbox').classList.toggle('on',on);save();});
 next.onclick=()=>{save();if(step<total)show(step+1);else go('home')};
 back.onclick=()=>show(step-1);
 skip.onclick=()=>{save();go('home')};
 show(1);
})();
