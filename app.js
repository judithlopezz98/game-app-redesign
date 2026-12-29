const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const games=[
 {id:'elden',name:'Elden Ring:<br>Shadow Edition',meta:'PS5 • Pre-owned €34.95',catMeta:'PS5 • Pre-owned €34.95',price:49.99,img:'assets/elden.jpg',badge:'-20%',plat:'PS5',pre:true,view:'detail'},
 {id:'astro',name:'Astro Bot:<br>Cosmic Tour',meta:'PS5 • Tested &<br>Guaranteed',catMeta:'PS5 • In stock Callao',price:44.95,img:'assets/astro.jpg',badge:'PRE-OWNED',brown:true,plat:'PS5',pre:true},
 {id:'fc27',name:'EA Sports FC 27',meta:'PS5 • Pre-owned €39.95',catMeta:'PS5 • Pre-owned €39.95',price:59.99,img:'assets/fc27.jpg',badge:'-25%',plat:'PS5',pre:true},
 {id:'ghost',name:'Ghost of Yōtei',meta:'PS5 • New Release',catMeta:'PS5 • New Release',price:74.99,img:'assets/ghost.jpg',plat:'PS5'},
 {id:'kart',name:'Hyper Kart Galaxy',meta:'Switch 2 • New & Pre-owned',catMeta:'Switch 2 • New & Pre-owned',price:54.99,img:'assets/kart.jpg',plat:'Switch 2',pre:true},
];
const money=n=>'€'+n.toFixed(2);
function card(g,cat){return `<article class="game" data-open="${g.view||''}">
 <div class="art"><img src="${g.img}" alt="${g.name.replace(/<br>/g,' ')} artwork">${g.badge?`<span class="${g.brown?'badge-brown':'badge-mag'}">${g.badge}</span>`:''}</div>
 <h3>${g.name}</h3><p>${cat?g.catMeta:g.meta}</p>
 <div class="buyrow"><span class="price">${money(g.price)}</span>
 <button class="addbtn" data-add aria-label="Add to cart"><svg><use href="#i-bag"/></svg></button></div></article>`}
$('#home-grid').innerHTML=games.slice(0,4).map(g=>card(g)).join('');
function renderCatalog(f='PS5'){
 const list=games.filter(g=>f==='Pre-owned'?g.pre:g.plat===f);
 $('#catalog-grid').innerHTML=(list.length?list:games.slice(0,2)).map(g=>card(g,true)).join('');
 bindDynamic();
}
const head=`<div class="headrow"><div class="brand">GAME <span class="es">ES</span></div>
<button class="store-pill" data-go="stores"><svg><use href="#i-store"/></svg>Madrid Callao</button>
<button class="bellbtn" aria-label="Notifications"><svg><use href="#i-bell"/></svg></button></div>
<label class="searchbar"><svg><use href="#i-search"/></svg><input placeholder="Search PS5, Switch 2, pre-owned..." aria-label="Search games"><span class="qr"><svg><use href="#i-qr"/></svg></span></label>`;
$$('.apphead').forEach(h=>h.innerHTML=head);

let cart=[{...games[0],name:'Elden Ring: Shadow Edition',meta:'PS5 • Brand New',qty:1},
          {...games[1],name:'Astro Bot: Cosmic Tour',meta:'PS5',preBadge:true,qty:1}];
let usePoints=false;
function renderCart(){
 const n=cart.reduce((a,i)=>a+i.qty,0),sub=cart.reduce((a,i)=>a+i.qty*i.price,0);
 const total=Math.max(0,sub-(usePoints?6:0));
 $('#cart-badge').textContent=n;
 $('#cart-count-label').textContent=n+(n===1?' item':' items');
 $('#subtotal').textContent=money(sub);$('#total').textContent=money(total);
 $('#checkout-btn').textContent='Proceed to checkout — '+money(total);
 $('#cart-items').innerHTML=cart.map((i,x)=>`<div class="cart-item"><img src="${i.img}" alt="">
  <div class="info"><h3>${i.name}</h3><p class="meta">${i.preBadge?'<span class="badge-brown">PRE-OWNED</span>':''}${i.meta}</p>
  <span class="qty"><button data-qty="${x},-1" aria-label="Decrease">−</button>${i.qty}<button data-qty="${x},1" aria-label="Increase">+</button></span></div>
  <div class="right"><button class="trash" data-del="${x}" aria-label="Remove"><svg><use href="#i-trash"/></svg></button>
  <span class="price">${money(i.price*i.qty)}</span></div></div>`).join('')||'<p class="muted" style="margin-top:18px">Your cart is empty.</p>';
 $$('[data-qty]').forEach(b=>b.onclick=()=>{const[x,d]=b.dataset.qty.split(',').map(Number);
   cart[x].qty+=d;if(cart[x].qty<1)cart.splice(x,1);renderCart()});
 $$('[data-del]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.del,1);renderCart()});
}
const tabFor={home:'home',catalog:'catalog',cart:'cart',account:'account',detail:'catalog',preorder:'catalog',outofstock:'catalog',checkout:'cart',stores:'home'};
function go(v){
 $$('.view').forEach(s=>s.classList.toggle('active',s.dataset.view===v));
 $('#tabbar').style.display=v==='onboarding'?'none':'flex';
 $$('#tabbar button').forEach(b=>b.classList.toggle('active',b.dataset.go===tabFor[v]));
 $('.views').scrollTop=0;
}
function bindDynamic(){
 $$('[data-go]').forEach(b=>b.onclick=e=>{e.stopPropagation();go(b.dataset.go)});
 $$('[data-open]').forEach(c=>c.onclick=()=>{if(c.dataset.open)go(c.dataset.open)});
 $$('[data-add]').forEach(b=>b.onclick=e=>{e.stopPropagation();
   const n=+$('#cart-badge').textContent+1;$('#cart-badge').textContent=n;
   b.animate([{transform:'scale(1)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:220});});
}
renderCatalog();renderCart();bindDynamic();go('onboarding');

$$('#filters .chip[data-filter]').forEach(c=>c.onclick=()=>{
 $$('#filters .chip').forEach(x=>x.classList.remove('sel'));c.classList.add('sel');
 renderCatalog(c.dataset.filter);bindDynamic();});
$$('.plat,.stockrow').forEach(b=>b.onclick=()=>{b.classList.toggle('sel');
 const cb=b.querySelector('.checkbox');if(cb)cb.classList.toggle('on',b.classList.contains('sel'));
 const t=b.querySelector('.tick');if(t)t.style.display=b.classList.contains('sel')?'':'none';});
$$('.option:not(.wide)').forEach(b=>b.onclick=()=>{
 b.parentElement.querySelectorAll('.option').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');});
$$('.option.wide').forEach(b=>b.onclick=()=>{
 let s=b.previousElementSibling;const group=[b];
 while(s&&s.classList.contains('option')){group.push(s);s=s.previousElementSibling}
 s=b.nextElementSibling;while(s&&s.classList.contains('option')){group.push(s);s=s.nextElementSibling}
 group.forEach(x=>{x.classList.remove('sel');const d=x.querySelector('.radio-dot');if(d)d.classList.remove('on')});
 b.classList.add('sel');const d=b.querySelector('.radio-dot');if(d)d.classList.add('on');});
$$('.chips .chip:not([data-filter])').forEach(c=>c.onclick=()=>{
 c.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.remove('sel'));c.classList.add('sel');});
$$('.fav').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
$$('.alert-row.toggle').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
$('#points-row').onclick=()=>{usePoints=!usePoints;
 $('#points-row .checkbox').classList.toggle('on',usePoints);renderCart();};
$('#notify-btn').onclick=e=>{e.currentTarget.innerHTML='Alert set — we will notify you';};
$('#pay-btn').onclick=e=>{e.currentTarget.textContent='Demo only — no payment made';};
$$('.set-store').forEach(b=>b.onclick=()=>{b.textContent='My store';});
$('#theme-btn').onclick=()=>{const l=$('#screen').classList.toggle('light');
 $('#theme-label').textContent=l?'Light':'Dark';};
