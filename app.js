const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const games=[
 {id:'elden',name:'Elden Ring:<br>Shadow Edition',meta:'PS5 • Pre-owned €34.95',catMeta:'PS5 • Pre-owned €34.95',price:49.99,img:'assets/elden.jpg',badge:'-20%',plat:'PS5',pre:true,view:'detail'},
 {id:'astro',name:'Astro Bot:<br>Cosmic Tour',meta:'PS5 • Tested &<br>Guaranteed',catMeta:'PS5 • In stock Callao',price:44.95,img:'assets/astro.jpg',badge:'PRE-OWNED',brown:true,plat:'PS5',pre:true},
 {id:'fc27',name:'EA Sports FC 27',meta:'PS5 • Pre-owned €39.95',catMeta:'PS5 • Pre-owned €39.95',price:59.99,img:'assets/fc27.jpg',badge:'-25%',plat:'PS5',pre:true},
 {id:'ghost',name:'Ghost of Yōtei',meta:'PS5 • New Release',catMeta:'PS5 • New Release',price:74.99,img:'assets/ghost.jpg',plat:'PS5'},
 {id:'cyber',name:'Cyberpunk<br>2077 Ultimate',meta:'PS5 - Xbox - PC',catMeta:'PS5 - Winter drop',price:39.99,img:'assets/cyberpunk.jpg',badge:'-30%',plat:'PS5',pre:true,view:'detail'},
 {id:'witcher',name:'The Witcher IV:<br>Polaris',meta:'PS5 - Pre-order',catMeta:'PS5 - 14 Nov 2027',price:79.99,img:'assets/witcher.jpg',badge:'PRE-ORDER',plat:'PS5',view:'preorder'},
 {id:'switch2',name:'Nintendo Switch 2<br>Mario Kart Bundle',meta:'Switch 2 - Sold out',catMeta:'Switch 2 - Sold out',price:469.99,img:'assets/switch2.jpg',badge:'SOLD OUT',plat:'Switch 2',view:'outofstock'},
 {id:'mariokart',name:'Mario Kart World',meta:'Switch 2 - In stock',catMeta:'Switch 2 - In stock Callao',price:69.99,img:'assets/mariokart.jpg',plat:'Switch 2',view:'detail'},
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
 const list=games.slice(0,5).filter(g=>f==='Pre-owned'?g.pre:g.plat===f);
 $('#catalog-grid').innerHTML=(list.length?list:games.slice(0,2)).map(g=>card(g,true)).join('');
 bindDynamic();
}
const head=`<div class="headrow"><div class="brand">GAME <span class="es">ES</span></div>
<button class="store-pill" data-go="stores"><svg><use href="#i-store"/></svg>Madrid Callao</button>
<button class="bellbtn" aria-label="Notifications"><svg><use href="#i-bell"/></svg><em class="bell-badge-n">3</em></button></div>
<label class="searchbar"><svg><use href="#i-search"/></svg><input class="head-search" placeholder="Search PS5, Switch 2, pre-owned..." aria-label="Search games"><span class="qr"><svg><use href="#i-qr"/></svg></span></label>`;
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
 $('#checkout-btn').textContent='Proceed to checkout - '+money(total);
 $('#cart-items').innerHTML=cart.map((i,x)=>`<div class="cart-item"><img src="${i.img}" alt="">
  <div class="info"><h3>${i.name}</h3><p class="meta">${i.preBadge?'<span class="badge-brown">PRE-OWNED</span>':''}${i.meta}</p>
  <span class="qty"><button data-qty="${x},-1" aria-label="Decrease">−</button>${i.qty}<button data-qty="${x},1" aria-label="Increase">+</button></span></div>
  <div class="right"><button class="trash" data-del="${x}" aria-label="Remove"><svg><use href="#i-trash"/></svg></button>
  <span class="price">${money(i.price*i.qty)}</span></div></div>`).join('')||'<p class="muted" style="margin-top:18px">Your cart is empty.</p>';
 $$('[data-qty]').forEach(b=>b.onclick=()=>{const[x,d]=b.dataset.qty.split(',').map(Number);
   cart[x].qty+=d;if(cart[x].qty<1)cart.splice(x,1);renderCart()});
 $$('[data-del]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.del,1);renderCart()});
}
const tabFor={home:'home',catalog:'catalog',cart:'cart',account:'account',detail:'catalog',preorder:'catalog',outofstock:'catalog',checkout:'cart',stores:'home',search:'home'};
function go(v){
 $$('.view').forEach(s=>s.classList.toggle('active',s.dataset.view===v));
 $('#tabbar').style.display=v==='onboarding'?'none':'flex';
 $$('#tabbar button').forEach(b=>b.classList.toggle('active',b.dataset.go===tabFor[v]));
 $('.views').scrollTop=0;
}
function bindDynamic(){
 $$('[data-go]').forEach(b=>b.onclick=e=>{e.stopPropagation();go(b.dataset.go)});
 $$('[data-open]').forEach(c=>c.onclick=()=>{if(c.dataset.open)go(c.dataset.open)});
 $$('[data-add]').forEach(b=>b.onclick=e=>{e.stopPropagation();addToCart(b)});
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
$('#notify-btn').onclick=e=>{e.currentTarget.innerHTML='Alert set - we will notify you';};
$('#pay-btn').onclick=e=>{e.currentTarget.textContent='Demo only - no payment made';};
$$('.set-store').forEach(b=>b.onclick=()=>{b.textContent='My store';});
$('#theme-btn').onclick=()=>{const l=$('#screen').classList.toggle('light');
 $('#theme-label').textContent=l?'Light':'Dark';};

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
 $('#notif-list').innerHTML=notifs.map((x,i)=>`<button class="notif ${x.read?'read':''}" data-notif="${i}">
  <span class="nicon"><svg><use href="#${x.icon}"/></svg></span>
  <span style="flex:1"><b>${x.title}</b><small>${x.body}</small><time>${x.time} ago</time></span>
  <span class="dot"></span></button>`).join('');
 $$('[data-notif]').forEach(b=>b.onclick=()=>{const x=notifs[+b.dataset.notif];x.read=true;renderNotifs();closeNotifs();go(x.go);});
}
function openNotifs(){$('#notif-scrim').hidden=false;requestAnimationFrame(()=>$('#notif-scrim').classList.add('show'));
 $('#notif-panel').classList.add('open');$('#notif-panel').setAttribute('aria-hidden','false');}
function closeNotifs(){$('#notif-panel').classList.remove('open');$('#notif-panel').setAttribute('aria-hidden','true');
 const sc=$('#notif-scrim');sc.classList.remove('show');setTimeout(()=>sc.hidden=true,300);}
$$('.bellbtn').forEach(b=>b.onclick=openNotifs);
$('#notif-close').onclick=closeNotifs;$('#notif-scrim').onclick=closeNotifs;
$('#notif-read-all').onclick=()=>{notifs.forEach(x=>x.read=true);renderNotifs();toast('All notifications marked as read');};
renderNotifs();
/* search */
const popular=['Elden Ring','PS5','Switch 2','Pre-owned','Cyberpunk','Witcher','Mario Kart'];
$('#popular-chips').innerHTML=popular.map(q=>`<button class="chip" data-q="${q}">${q}</button>`).join('');
function renderSearch(q=''){
 const needle=q.trim().toLowerCase();
 const list=games.filter(g=>!needle||(g.name.replace(/<br>/g,' ')+' '+g.plat+' '+(g.pre?'pre-owned':'new')).toLowerCase().includes(needle));
 $('#search-grid').innerHTML=list.map(g=>card(g,true)).join('');
 $('#search-empty').hidden=list.length>0;
 $('#search-count').textContent=list.length+(list.length===1?' result':' results');
 $('#search-title').textContent=needle?('Results for "'+q.trim()+'"'):'All games';
 bindDynamic();
}
$('#search-input').addEventListener('input',e=>renderSearch(e.target.value));
$('#search-clear').onclick=()=>{$('#search-input').value='';renderSearch('');$('#search-input').focus();};
$$('#popular-chips .chip').forEach(c=>c.onclick=()=>{$('#search-input').value=c.dataset.q;renderSearch(c.dataset.q);});
$$('.head-search').forEach(inp=>{inp.addEventListener('focus',()=>{go('search');
 setTimeout(()=>$('#search-input').focus(),60);});
 inp.addEventListener('input',()=>{$('#search-input').value=inp.value;renderSearch(inp.value);});});
renderSearch('');
/* theme: real toggle, persisted */
function applyTheme(light){$('#screen').classList.toggle('light',light);
 $('#theme-label').textContent=light?'Light':'Dark';
 try{localStorage.setItem('game-theme',light?'light':'dark')}catch(e){}}
$('#theme-btn').onclick=()=>{const l=!$('#screen').classList.contains('light');applyTheme(l);
 toast(l?'Light mode on':'Dark mode on');};
try{if(localStorage.getItem('game-theme')==='light')applyTheme(true);}catch(e){}
/* remaining buttons do something */
$('#settings-btn').onclick=()=>toast('Settings: appearance is below in Account');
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
