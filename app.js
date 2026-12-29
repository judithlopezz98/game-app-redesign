const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const games=[
 {id:'elden',name:'Elden Ring:<br>Shadow Edition',meta:'PS5 • Pre-owned €34.95',catMeta:'PS5 • Pre-owned €34.95',price:49.99,img:'assets/elden.jpg',badge:'-20%',plat:'PS5',pre:true,view:'detail'},
 {id:'astro',name:'Astro Bot:<br>Cosmic Tour',meta:'PS5 • Tested &<br>Guaranteed',catMeta:'PS5 • In stock Callao',price:44.95,img:'assets/astro.jpg',badge:'PRE-OWNED',brown:true,plat:'PS5',pre:true},
 {id:'fc27',name:'EA Sports FC 27',meta:'PS5 • Pre-owned €39.95',catMeta:'PS5 • Pre-owned €39.95',price:59.99,img:'assets/fc27.jpg',badge:'-25%',plat:'PS5',pre:true},
 {id:'ghost',name:'Ghost of Yōtei',meta:'PS5 • New Release',catMeta:'PS5 • New Release',price:74.99,img:'assets/ghost-v2.jpg',plat:'PS5'},
 {id:'cyber',name:'Cyberpunk<br>2077 Ultimate',meta:'PS5 - Xbox - PC',catMeta:'PS5 - Winter drop',price:39.99,img:'assets/cyberpunk.jpg',badge:'-30%',plat:'PS5',pre:true,view:'detail'},
 {id:'witcher',name:'The Witcher IV:<br>Polaris',meta:'PS5 - Pre-order',catMeta:'PS5 - 14 Nov 2027',price:79.99,img:'assets/witcher.jpg',badge:'PRE-ORDER',plat:'PS5',view:'preorder'},
 {id:'switch2',name:'Nintendo Switch 2<br>Mario Kart Bundle',meta:'Switch 2 - Sold out',catMeta:'Switch 2 - Sold out',price:469.99,img:'assets/switch2.jpg',badge:'SOLD OUT',plat:'Switch 2',view:'outofstock'},
 {id:'mariokart',name:'Mario Kart World',meta:'Switch 2 - In stock',catMeta:'Switch 2 - In stock Callao',price:69.99,img:'assets/mariokart.jpg',plat:'Switch 2',view:'detail'},
 {id:'kart',name:'Hyper Kart Galaxy',meta:'Switch 2 • New & Pre-owned',catMeta:'Switch 2 • New & Pre-owned',price:54.99,img:'assets/kart.jpg',plat:'Switch 2',pre:true},
];
const money=n=>'€'+n.toFixed(2);
function card(g,cat){return `<article class="game" data-open="${g.view||''}" ${g.view?`role="button" tabindex="0" aria-label="${g.name.replace(/<br>/g,' ')}, view details"`:``}>
 <div class="art"><img src="${g.img}" alt="${g.name.replace(/<br>/g,' ')} cover artwork">${g.badge?`<span class="${g.brown?'badge-brown':'badge-mag'}">${g.badge}</span>`:''}</div>
 <h3>${g.name}</h3><p>${cat?g.catMeta:g.meta}</p>
 <div class="buyrow"><span class="price">${money(g.price)}</span>
 <button class="addbtn" data-add aria-label="Add ${g.name.replace(/<br>/g,' ')} to cart"><svg><use href="#i-bag"/></svg></button></div></article>`}
$('#home-grid').innerHTML=games.slice(0,4).map(g=>card(g)).join('');
function renderCatalog(f='PS5'){
 const list=games.slice(0,5).filter(g=>f==='Pre-owned'?g.pre:g.plat===f);
 $('#catalog-grid').innerHTML=(list.length?list:games.slice(0,2)).map(g=>card(g,true)).join('');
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
 if(focus){const s=document.querySelector(`[data-view="${v}"]`);if(s)s.focus({preventScroll:true});}
}
function bindDynamic(){
 $$('[data-go]').forEach(b=>b.onclick=e=>{e.stopPropagation();go(b.dataset.go)});
 $$('[data-open]').forEach(c=>{c.onclick=()=>{if(c.dataset.open)go(c.dataset.open)};
  c.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&c.dataset.open){e.preventDefault();go(c.dataset.open)}}});
 $$('[data-add]').forEach(b=>b.onclick=e=>{e.stopPropagation();addToCart(b)});
}
renderCatalog();renderCart();bindDynamic();go('onboarding',false);

$$('#filters .chip[data-filter]').forEach(c=>c.onclick=()=>{
 $$('#filters .chip[data-filter]').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-pressed','false')});
 c.classList.add('sel');c.setAttribute('aria-pressed','true');
 renderCatalog(c.dataset.filter);bindDynamic();});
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
 {id:'nightreign',name:'Elden Ring: Nightreign',smeta:'PS5 / Xbox • Pre-order available',price:54.99,img:'assets/elden.jpg',plat:'PS5',act:'Reserve',actCls:'dark',view:'preorder'},
 {id:'helmet',name:"Shadow Collector's Helmet Edition",kw:'elden ring shadow',smeta:'',sout:'Out of stock online & in store',price:199.99,img:'assets/switch2.jpg',plat:'PS5',act:'Notify me',actCls:'ghostb',view:'outofstock'},
 {...games[1],name:'Astro Bot: Cosmic Tour',smeta:'PS5 • In stock at Madrid Callao',spre:'Pre-owned - tested & guaranteed',act:'Add',actCls:''},
 {...games[4],name:'Cyberpunk 2077 Ultimate',smeta:'PS5 • Winter drop -30%',spre:'Pre-owned from €29.95',act:'Add',actCls:''},
 {...games[5],name:'The Witcher IV: Polaris',smeta:'PS5 • Pre-order - 14 Nov 2027',price:5,act:'Reserve',actCls:'dark'},
 {...games[6],name:'Nintendo Switch 2 Mario Kart Bundle',smeta:'',sout:'Sold out online & Madrid Callao',act:'Notify me',actCls:'ghostb'},
 {...games[7],name:'Mario Kart World',smeta:'Switch 2 • In stock at Madrid Callao',act:'Add',actCls:''},
 {...games[8],name:'Hyper Kart Galaxy',smeta:'Switch 2 • New & pre-owned',act:'Add',actCls:''},
 {...games[2],name:'EA Sports FC 27',smeta:'PS5 • In stock at Madrid Callao',spre:'Pre-owned €39.95',act:'Add',actCls:''},
];
let recent=['Switch 2','DualSense Edge','Pre-owned PS5'];
function renderRecent(){
 $('#recent-chips').innerHTML=recent.map(q=>`<button class="chip" data-q="${q}"><svg><use href="#i-clock"/></svg>${q}</button>`).join('');
 $$('#recent-chips .chip').forEach(c=>c.onclick=()=>{$('#search-input').value=c.dataset.q;renderSearch(c.dataset.q);});
}
function renderSearch(q=''){
 const needle=q.trim().toLowerCase();
 const list=searchGames.filter(g=>!needle||(g.name+' '+(g.kw||'')+' '+g.plat+' '+(g.spre?'pre-owned':'')).toLowerCase().includes(needle)
   ||(needle==='pre-owned ps5'&&g.spre)||(needle==='switch 2'&&g.plat==='Switch 2'));
 $('#search-list').innerHTML=list.map(g=>`<article class="result" data-open="${g.view||'detail'}" role="button" tabindex="0" aria-label="${g.name}, view details">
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
   else if(b.dataset.act==='Reserve')go('preorder');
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
$('#filters-btn').onclick=()=>toast('Filters: platform chips above, Under 60 active');
$('#remove-price').onclick=e=>{e.stopPropagation();$('#price-chip').style.display='none';toast('Price filter removed');};
let sortMode=0;
$('#sort-btn').onclick=()=>{sortMode=(sortMode+1)%3;
 const labels=['Best sellers','Price: low to high','Price: high to low'];
 $('#sort-btn').textContent='⇅ '+labels[sortMode];
 const grid=$('#catalog-grid'),cards=[...grid.children];
 cards.sort((a,b)=>{const pa=parseFloat(a.querySelector('.price').textContent.slice(1)),
  pb=parseFloat(b.querySelector('.price').textContent.slice(1));
  return sortMode===1?pa-pb:sortMode===2?pb-pa:0;});
 cards.forEach(c=>grid.appendChild(c));toast('Sorted by '+labels[sortMode].toLowerCase());};
$$('.qr').forEach(q=>q.onclick=()=>toast('Scan in store to use your Socio GAME pass'));

/* accessibility init: decorative icons, radio groups, pressed states */
$$('svg').forEach(s=>{s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false')});
$$('.option').forEach(b=>{b.setAttribute('role','radio');b.setAttribute('aria-checked',b.classList.contains('sel'))});
$$('.chips .chip:not([data-filter])').forEach(c=>c.setAttribute('aria-pressed',c.classList.contains('sel')));
$$('.checkbox,.radio-dot,.tick,.chev').forEach(el=>el.setAttribute('aria-hidden','true'));
