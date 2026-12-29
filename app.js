const GAMES=[
{id:'elden',title:'Elden Ring: Shadow Edition',platforms:['PS5','Xbox Series X','PC Steam'],price:49.99,was:59.99,preowned:34.95,points:250,img:'assets/elden.jpg',badge:'-20%',genre:'BANDAI NAMCO · ACTION RPG',rating:'4.9 (842)',stock:6,desc:'Includes the full base game plus the Shadow of the Erdtree expansion on disc. Explore the Land of Shadow with 60 FPS performance mode on PS5.'},
{id:'astro',title:'Astro Bot: Cosmic Tour',platforms:['PS5'],price:44.95,preowned:29.95,points:220,img:'assets/astro.jpg',badge:'PRE-OWNED',brown:true,genre:'TEAM ASOBI · PLATFORMER',rating:'4.8 (517)',stock:4,desc:'A cosmic platforming tour across handcrafted planets, tested and guaranteed in pre-owned condition.'},
{id:'fc27',title:'EA Sports FC 27',platforms:['PS5','Xbox Series X','Switch 2'],price:59.99,was:79.99,preowned:39.95,points:300,img:'assets/fc27.jpg',badge:'-25%',genre:'EA SPORTS · FOOTBALL',rating:'4.6 (1,204)',stock:9,desc:'The new season with updated squads, career mode and Ultimate Team, ready for kick-off.'},
{id:'kart',title:'Hyper Kart Galaxy',platforms:['Switch 2'],price:54.99,preowned:37.95,points:270,img:'assets/kart.jpg',genre:'RACING · MULTIPLAYER',rating:'4.7 (388)',stock:0,desc:'Anti-gravity kart racing across neon galaxies, with local multiplayer for up to four players.'},
{id:'cyberpunk',title:'Cyberpunk 2077 Ultimate',platforms:['PS5','Xbox Series X','PC Steam'],price:39.99,was:59.99,preowned:29.95,points:200,img:'assets/cyberpunk.jpg',badge:'-30%',genre:'CD PROJEKT RED · RPG',rating:'4.7 (2,031)',stock:7,desc:'Includes Phantom Liberty. Pre-owned from €29.95.'}
];
const STORES=[
{name:'GAME Madrid Callao',distance:'0.4 km',stock:6,ready:'Click & Collect ready in 2 hours · Free'},
{name:'GAME Gran Vía 32',distance:'0.9 km',stock:3,ready:'Click & Collect ready today · Free'},
{name:'GAME La Vaguada',distance:'6.2 km',stock:0,ready:'Out of stock · Order for tomorrow'}
];
let cart=[],view='onboarding',history=[],selected=null,platform='PS5',condition='new',filter='All',delivery='collect',alertSet=false;
const $=s=>document.querySelector(s), viewEl=$('#view');
const money=n=>'€'+n.toFixed(2);
const game=id=>GAMES.find(g=>g.id===id);
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function cartQty(){return cart.reduce((a,i)=>a+i.qty,0)}
function cartTotal(){return cart.reduce((a,i)=>a+i.qty*i.price,0)}
function syncCart(){const c=$('#cartCount');c.textContent=cartQty();c.hidden=cartQty()===0}
function go(next,push=true){if(push&&view!==next)history.push(view);view=next;render();viewEl.scrollTop=0}
function card(g){return `<article class="card" data-open="${g.id}" tabindex="0" aria-label="${g.title}">
<div class="cover"><img src="${g.img}" alt="${g.title} cover art">${g.badge?`<span class="badge ${g.brown?'brown':''}">${g.badge}</span>`:''}</div>
<h3>${g.title}</h3><div class="muted small">${g.platforms[0]} · Pre-owned ${money(g.preowned)}</div>
<div class="row"><span class="price">${money(g.price)}</span><button class="add-btn" data-add="${g.id}" aria-label="Add ${g.title} to cart">🛍</button></div></article>`}
function searchBar(){return `<button class="searchbar" data-go="search">⌕&nbsp; Search PS5, Switch 2, pre-owned…</button>`}
const VIEWS={
onboarding(){return `<section class="onboard"><img src="assets/cyberpunk.jpg" alt="Cyberpunk 2077 artwork">
<h1>Your games, points and stores. One app.</h1>
<p class="muted">Check real stock near you, reserve with Click &amp; Collect in 2 hours and earn GAME Points on every order, new or pre-owned.</p>
<div class="dots"><i class="on"></i><i></i><i></i></div>
<button class="btn" data-go="home">Start exploring</button>
<button class="btn secondary" data-go="account" style="margin-top:12px">I already have an account</button></section>`},
home(){return `${searchBar()}
<section class="hero"><img src="assets/cyberpunk.jpg" alt=""><div class="hero-body">
<span class="badge">-30% WINTER DROP</span> <span class="small muted">PS5 · XBOX · PC</span>
<h1>Cyberpunk 2077 Ultimate</h1><p class="muted small">Includes Phantom Liberty. Pre-owned from €29.95.</p>
<p class="price magenta">€39.99 <s>€59.99</s></p>
<button class="btn" data-open="cyberpunk" style="width:auto;padding:13px 22px">See offer</button></div></section>
<div class="row-between"><h2>Browse by platform</h2><button class="chip" data-go="catalog">View all</button></div>
<div class="platforms">${['PS5','Switch 2','Xbox','Pre-owned'].map(p=>`<button class="platform" data-filter="${p}"><span>${p==='Pre-owned'?'♻':'🎮'}</span>${p}</button>`).join('')}</div>
<div class="row-between"><h2>Best sellers in Spain</h2><button class="chip" data-go="catalog">See catalog</button></div>
<div class="grid">${GAMES.slice(0,4).map(card).join('')}</div>`},
catalog(){const list=GAMES.filter(g=>filter==='All'||filter==='Pre-owned'||g.platforms.some(p=>p.startsWith(filter)));
return `${searchBar()}<div class="row-between"><h1>Game Catalog</h1><span class="muted small">${list.length*37} results</span></div>
<div class="chips">${['All','PS5','Switch 2','Xbox','Pre-owned'].map(f=>`<button class="chip ${filter===f?'on':''}" data-filter="${f}">${f}</button>`).join('')}</div>
<p class="small muted">Under €60 · Sorted by best sellers</p>
<div class="grid">${list.map(card).join('')||'<p class="empty">No games for this filter yet.</p>'}</div>`},
search(){return `<h1>Search</h1>
<input class="searchbar" id="q" type="search" placeholder="Search PS5, Switch 2, pre-owned…" aria-label="Search games" autocomplete="off">
<h2>Popular right now</h2><div class="chips">${['Elden Ring','FC 27','Astro Bot','Kart','Cyberpunk'].map(t=>`<button class="chip" data-query="${t}">${t}</button>`).join('')}</div>
<div id="results" style="margin-top:18px"><div class="grid">${GAMES.map(card).join('')}</div></div>`},
detail(){const g=selected,price=condition==='new'?g.price:g.preowned;
return `<div class="detail-cover"><img src="${g.img}" alt="${g.title} cover art"><div class="badges">${g.badge?`<span class="badge ${g.brown?'brown':''}">${g.badge}</span>`:''}<span class="badge dark">PEGI 16</span></div></div>
<div class="row-between" style="margin-top:16px"><span class="magenta small" style="font-weight:800">${g.genre}</span><span>★ ${g.rating}</span></div>
<h1>${g.title}</h1>
<div class="row-between"><span class="price">${money(price)} ${g.was&&condition==='new'?`<s>${money(g.was)}</s>`:''}</span><span class="magenta small" style="font-weight:700">+${g.points} GAME Points</span></div>
<h2>Edition &amp; Condition</h2><div class="option-row">
<button class="option ${condition==='new'?'on':''}" data-condition="new"><strong>Brand New ${condition==='new'?'✓':''}</strong><br>${money(g.price)}</button>
<button class="option ${condition==='preowned'?'on':''}" data-condition="preowned"><strong>Pre-owned</strong> <span class="badge brown">-30%</span><br>${money(g.preowned)}</button></div>
<h2>Platform</h2><div class="chips">${g.platforms.map(p=>`<button class="chip ${platform===p?'on':''}" data-platform="${p}">${p}</button>`).join('')}</div>
<h2>Stock in GAME Stores</h2>
${g.stock>0?`<div class="panel"><div class="row-between"><strong>🏪 GAME Madrid Callao</strong><span class="badge green">In stock (${g.stock} left)</span></div>
<p class="small muted">Click &amp; Collect ready in 2 hours · Free</p>
<button class="chip" data-go="stores">Change store</button></div>
<button class="btn" data-add-detail="${g.id}">🛍 Add to cart — ${money(price)}</button>`
:`<div class="panel"><div class="row-between"><strong>🏪 GAME Madrid Callao</strong><span class="badge brown">Out of stock</span></div>
<p class="small muted">This title sold out near you. We can email you the moment it is back.</p></div>
<button class="btn" id="alertBtn">${alertSet?'✓ Restock alert on':'🔔 Notify me when available'}</button>
<button class="btn secondary" data-go="stores" style="margin-top:12px">Check other stores</button>`}
<h2>Overview</h2><p class="muted">${g.desc}</p>`},
stores(){return `<h1>Stores near you</h1><p class="muted">Real stock for Click &amp; Collect, updated minutes ago.</p>
${STORES.map(s=>`<div class="panel"><div class="row-between"><strong>🏪 ${s.name}</strong><span class="muted small">${s.distance}</span></div>
<p class="small ${s.stock?'':'muted'}">${s.stock?`<span class="badge green">In stock (${s.stock} left)</span>`:''} ${s.ready}</p>
<button class="btn ${s.stock?'':'secondary'}" data-store="${s.name}" ${s.stock?'':'disabled'}>${s.stock?'Collect here':'Unavailable'}</button></div>`).join('')}`},
cart(){if(!cart.length)return `<h1>Your cart</h1><div class="empty"><p style="font-size:44px">🛍</p><p>Your cart is empty.</p><button class="btn" data-go="catalog">Browse best sellers</button></div>`;
return `<h1>Your cart</h1>${cart.map((i,idx)=>{const g=game(i.id);return `<div class="line-item"><img src="${g.img}" alt="">
<div style="flex:1"><strong>${g.title}</strong><div class="muted small">${i.platform} · ${i.condition==='new'?'Brand New':'Pre-owned'} · +${g.points*i.qty} points</div>
<div class="price">${money(i.price*i.qty)}</div></div>
<div class="qty"><button data-dec="${idx}" aria-label="Decrease quantity">−</button><strong>${i.qty}</strong><button data-inc="${idx}" aria-label="Increase quantity">+</button></div></div>`}).join('')}
<div class="panel"><div class="row-between"><span>Subtotal</span><strong>${money(cartTotal())}</strong></div>
<div class="row-between"><span class="muted">GAME Points you earn</span><span class="magenta" style="font-weight:800">+${cart.reduce((a,i)=>a+game(i.id).points*i.qty,0)}</span></div>
<div class="row-between"><span class="muted">Click &amp; Collect</span><strong>Free</strong></div></div>
<button class="btn" data-go="checkout">Go to checkout — ${money(cartTotal())}</button>`},
checkout(){return `<h1>Checkout</h1><h2>How do you want it?</h2>
<label class="radio-card ${delivery==='collect'?'on':''}"><input type="radio" name="delivery" value="collect" ${delivery==='collect'?'checked':''}><span><strong>Click &amp; Collect · Free</strong><br><span class="muted small">GAME Madrid Callao · Ready in 2 hours</span></span></label>
<label class="radio-card ${delivery==='ship'?'on':''}"><input type="radio" name="delivery" value="ship" ${delivery==='ship'?'checked':''}><span><strong>Home delivery · €3.99</strong><br><span class="muted small">Tomorrow before 14:00 · Free over €60</span></span></label>
<div class="field"><label for="name">Full name</label><input id="name" value="Judith Lopez" autocomplete="name"></div>
<div class="field"><label for="email">Email</label><input id="email" type="email" value="judith@example.com" autocomplete="email"></div>
<div class="field"><label for="card">Card</label><input id="card" inputmode="numeric" placeholder="4242 4242 4242 4242" autocomplete="cc-number"></div>
<div class="panel"><div class="row-between"><span>Total</span><strong>${money(cartTotal()+(delivery==='ship'&&cartTotal()<60?3.99:0))}</strong></div>
<p class="small muted">Demo checkout. No payment is taken and no data leaves your browser.</p></div>
<button class="btn" id="payBtn">Confirm order</button>`},
confirmation(){return `<section class="success"><div class="tick">✓</div><h1>Order confirmed</h1>
<p class="muted">Order <strong>#GAME-2027-1042</strong> is being prepared at GAME Madrid Callao.<br>Ready for Click &amp; Collect in about 2 hours. We emailed your receipt and pickup code.</p>
<div class="panel" style="text-align:left"><div class="row-between"><span>Pickup code</span><strong>482 913</strong></div>
<div class="row-between"><span class="muted">GAME Points added</span><span class="magenta" style="font-weight:800">+250</span></div></div>
<button class="btn" data-go="home">Keep exploring</button>
<button class="btn secondary" data-go="account" style="margin-top:12px">See my account</button></section>`},
account(){return `<h1>Hola, Judith</h1>
<section class="points-card"><div class="small">GAME POINTS · LEVEL GOLD</div><div class="big">1,840</div>
<p class="small" style="margin:4px 0 0">160 points away from a €10 voucher. Points never expire while you stay active.</p></section>
<button class="menu-item" data-go="preorders"><span>📦 My pre-orders</span><span>›</span></button>
<button class="menu-item" data-go="stores"><span>🏪 My store · Madrid Callao</span><span>›</span></button>
<button class="menu-item" data-go="cart"><span>🛍 My cart</span><span>${cartQty()} ›</span></button>
<button class="menu-item" id="themeMenu"><span>🌙 Appearance · Light / Dark</span><span>›</span></button>
<p class="small muted">Personal concept prototype. No real account, orders or payments.</p>`},
preorders(){return `<h1>My pre-orders</h1>
<div class="line-item"><img src="assets/kart.jpg" alt=""><div style="flex:1"><strong>Hyper Kart Galaxy</strong>
<div class="muted small">Switch 2 · Launch 14 March 2027</div><span class="badge green">Reserved</span>
<div class="small muted" style="margin-top:6px">Deposit paid €5.00 · Balance at pickup €49.99</div></div></div>
<div class="panel"><strong>Launch day pickup</strong><p class="small muted">GAME Madrid Callao opens at 10:00. Your copy is held for 48 hours.</p></div>
<button class="btn secondary" data-go="catalog">Pre-order something else</button>`}
};
function render(){
  viewEl.innerHTML=VIEWS[view]();
  $('#backBtn').hidden=history.length===0||view==='onboarding';
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===view||(view==='detail'&&t.dataset.tab==='catalog')||(view==='checkout'&&t.dataset.tab==='cart')||(view==='preorders'&&t.dataset.tab==='account')));
  syncCart();
  const q=$('#q');
  if(q){q.addEventListener('input',()=>{const term=q.value.toLowerCase();const list=GAMES.filter(g=>(g.title+' '+g.platforms.join(' ')).toLowerCase().includes(term));
    $('#results').innerHTML=list.length?`<div class="grid">${list.map(card).join('')}</div>`:'<p class="empty">No results. Try “Elden” or “PS5”.</p>';bindDynamic()})}
  bindDynamic();
}
function addToCart(id,plat,cond,price){
  const found=cart.find(i=>i.id===id&&i.platform===plat&&i.condition===cond);
  if(found)found.qty++;else cart.push({id,platform:plat,condition:cond,price,qty:1});
  syncCart();toast('Added to cart 🛍');
}
function bindDynamic(){
  viewEl.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>go(el.dataset.go));
  viewEl.querySelectorAll('[data-open]').forEach(el=>el.onclick=e=>{if(e.target.closest('[data-add]'))return;selected=game(el.dataset.open);platform=selected.platforms[0];condition='new';go('detail')});
  viewEl.querySelectorAll('[data-add]').forEach(el=>el.onclick=e=>{e.stopPropagation();const g=game(el.dataset.add);addToCart(g.id,g.platforms[0],'new',g.price)});
  viewEl.querySelectorAll('[data-filter]').forEach(el=>el.onclick=()=>{filter=el.dataset.filter;go('catalog')});
  viewEl.querySelectorAll('[data-platform]').forEach(el=>el.onclick=()=>{platform=el.dataset.platform;render()});
  viewEl.querySelectorAll('[data-condition]').forEach(el=>el.onclick=()=>{condition=el.dataset.condition;render()});
  viewEl.querySelectorAll('[data-add-detail]').forEach(el=>el.onclick=()=>{const g=game(el.dataset.addDetail);addToCart(g.id,platform,condition,condition==='new'?g.price:g.preowned);go('cart')});
  viewEl.querySelectorAll('[data-query]').forEach(el=>el.onclick=()=>{const q=$('#q');q.value=el.dataset.query;q.dispatchEvent(new Event('input'))});
  viewEl.querySelectorAll('[data-inc]').forEach(el=>el.onclick=()=>{cart[+el.dataset.inc].qty++;render()});
  viewEl.querySelectorAll('[data-dec]').forEach(el=>el.onclick=()=>{const i=+el.dataset.dec;cart[i].qty--;if(cart[i].qty<1)cart.splice(i,1);render()});
  viewEl.querySelectorAll('[data-store]').forEach(el=>el.onclick=()=>{toast('Collect at '+el.dataset.store);go(cart.length?'checkout':'home')});
  viewEl.querySelectorAll('input[name=delivery]').forEach(el=>el.onchange=()=>{delivery=el.value;render()});
  const alertBtn=$('#alertBtn');if(alertBtn)alertBtn.onclick=()=>{alertSet=!alertSet;render();toast(alertSet?'Restock alert on 🔔':'Alert off')};
  const pay=$('#payBtn');if(pay)pay.onclick=()=>{cart=[];syncCart();go('confirmation')};
  const tm=$('#themeMenu');if(tm)tm.onclick=toggleTheme;
}
function toggleTheme(){const html=document.documentElement;const dark=html.dataset.theme!=='dark';html.dataset.theme=dark?'dark':'light';$('#themeBtn').textContent=dark?'☀️':'🌙';toast(dark?'Dark mode':'Light mode')}
$('#themeBtn').onclick=toggleTheme;
$('#backBtn').onclick=()=>{view=history.pop()||'home';render()};
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>go(t.dataset.tab));
render();
