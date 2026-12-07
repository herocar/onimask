/* ONIMASK · elementos comunes: header, footer, carrito */
const ICON = {
  bag:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  close:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  wa:'<svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2s-1 .2-3.3-.7a11.4 11.4 0 0 1-4.6-4.1 5.2 5.2 0 0 1-1.1-2.8 3 3 0 0 1 1-2.2.9.9 0 0 1 .7-.3h.5c.2 0 .4 0 .6.5l.9 2.1a.6.6 0 0 1 0 .5l-.4.6-.5.5c-.1.2-.3.3-.1.6a8.6 8.6 0 0 0 1.6 2 7.8 7.8 0 0 0 2.3 1.4c.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3a2.4 2.4 0 0 1-.1 1.3z"/></svg>',
  arrow:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};
const PAGE = document.body.dataset.page || '';
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

/* ---------- Header ---------- */
document.body.insertAdjacentHTML('afterbegin', `
<div class="topbar">Combos desde $40 &nbsp;·&nbsp; Tallas XXS a XXL &nbsp;·&nbsp; 3 locales en Quito</div>
<header class="header">
  <div class="wrap">
    <nav class="nav" id="nav">
      <a href="index.html" class="${PAGE==='inicio'?'on':''}">Inicio</a>
      <a href="tienda.html" class="${PAGE==='tienda'||PAGE==='producto'?'on':''}">Tienda</a>
      <a href="promociones.html" class="${PAGE==='promos'?'on':''}">Promociones</a>
      <a href="locales.html" class="${PAGE==='locales'?'on':''}">Locales</a>
      <a href="nosotros.html" class="${PAGE==='nosotros'?'on':''}">Nosotros</a>
    </nav>
    <button class="icon-btn burger" id="burger" aria-label="Menú">${ICON.menu}</button>
    <a href="index.html" class="logo"><img src="logo.png" alt=""><div><b>ONIMASK</b><small>streetwear</small></div></a>
    <div class="actions">
      <button class="icon-btn" id="cartBtn" aria-label="Carrito">${ICON.bag}<span class="badge-count" id="cartCount">0</span></button>
    </div>
  </div>
</header>`);

/* ---------- Footer, carrito, toast ---------- */
document.body.insertAdjacentHTML('beforeend', `
<footer class="footer">
  <div class="wrap">
    <div class="cols">
      <div class="f-brand">
        <a href="index.html" class="logo"><img src="logo.png" alt=""><div><b>ONIMASK</b><small>streetwear</small></div></a>
        <p class="about-f">Camisetas, jeans y streetwear con calidad importada. Tres locales en Quito.</p>
        <a href="#" class="btn btn-wa f-wa" data-wa="Hola ONIMASK, tengo una consulta.">${ICON.wa} 099 663 5477</a>
      </div>
      <div><h4>Tienda</h4><ul>
        <li><a href="tienda.html?cat=camisetas">Camisetas</a></li>
        <li><a href="tienda.html?cat=jeans">Jeans</a></li>
        <li><a href="tienda.html?cat=pantalones">Pantalones</a></li>
        <li><a href="tienda.html?cat=chompas">Chompas</a></li>
        <li><a href="promociones.html">Promociones</a></li>
      </ul></div>
      <div class="f-loc"><h4>Locales</h4><ul>
        <li><a href="locales.html">Quito Norte<span>6 de Diciembre y Gaspar de Villarroel</span></a></li>
        <li><a href="locales.html">Quito Sur<span>C.C. Atahualpa</span></a></li>
        <li><a href="locales.html">Valle de los Chillos<span>Plaza San Rafael</span></a></li>
      </ul></div>
      <div><h4>Ayuda</h4><ul>
        <li><a href="locales.html#como-comprar">Cómo comprar</a></li>
        <li><a href="nosotros.html">Nosotros</a></li>
      </ul></div>
    </div>
    <div class="bottom"><span>© ${new Date().getFullYear()} ONIMASK Streetwear · Quito, Ecuador</span><span>Precios en dólares (USD)</span></div>
  </div>
</footer>
<a href="#" class="wa-float" data-wa="Hola ONIMASK, quiero información." aria-label="WhatsApp">${ICON.wa}</a>
<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Carrito">
  <div class="hd"><b>Tu carrito</b><button class="icon-btn" id="cartClose" aria-label="Cerrar">${ICON.close}</button></div>
  <div class="items" id="cartItems"></div>
  <div class="ft" id="cartFoot">
    <div class="tot"><span>Subtotal</span><span id="cartTotal">$0</span></div>
    <button class="btn btn-wa full" id="checkout">${ICON.wa} Finalizar pedido por WhatsApp</button>
    <small>Confirmamos stock, envío y forma de pago por chat.</small>
  </div>
</aside>
<div class="toast" id="toast"><span id="toastTxt"></span><button id="toastBtn">Ver carrito</button></div>`);

/* ---------- Menú móvil ---------- */
$('#burger').onclick = () => $('#nav').classList.toggle('open');

/* ---------- WhatsApp ---------- */
function openWA(text){ window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); }
document.addEventListener('click', e => {
  const a = e.target.closest('[data-wa]');
  if (a){ e.preventDefault(); openWA(a.dataset.wa); }
});

/* ---------- Carrito ---------- */
const store = {
  get(){ try{ return JSON.parse(localStorage.getItem('onimask-cart') || '[]'); }catch(e){ return this.mem || []; } },
  set(v){ this.mem = v; try{ localStorage.setItem('onimask-cart', JSON.stringify(v)); }catch(e){} }
};
let cart = store.get();
const byId = id => PRODUCTOS.find(p => p.id === id);

function addToCart(id, talla, corte, qty=1){
  const key = [id, talla, corte].join('|');
  const ex = cart.find(i => i.key === key);
  ex ? ex.qty += qty : cart.push({key, id, talla, corte, qty});
  store.set(cart); renderCart();
  toast(`${byId(id).nombre} agregado al carrito`);
}
function renderCart(){
  const n = cart.reduce((a,i)=>a+i.qty, 0);
  $('#cartCount').textContent = n; $('#cartCount').classList.toggle('show', n>0);
  const box = $('#cartItems');
  $('#cartFoot').style.display = cart.length ? '' : 'none';
  if (!cart.length){
    box.innerHTML = `<div class="empty">Tu carrito está vacío.<br><a href="tienda.html" class="btn btn-light">Ir a la tienda</a></div>`;
    return;
  }
  let total = 0;
  box.innerHTML = cart.map((i,idx) => {
    const p = byId(i.id); total += p.precio * i.qty;
    return `<div class="ci">
      <a href="producto.html?id=${p.id}"><img src="${p.imgs[0]}" alt=""></a>
      <div><h5>${p.nombre}</h5>
        <small>Talla ${i.talla}${i.corte ? ' · ' + i.corte : ''} · ${p.color}</small>
        <div class="q"><button data-q="${idx}" data-d="-1">−</button>${i.qty}<button data-q="${idx}" data-d="1">+</button></div>
        <button class="rm" data-rm="${idx}">Quitar</button></div>
      <div class="p">${precio(p.precio * i.qty)}</div></div>`;
  }).join('');
  $('#cartTotal').textContent = precio(total);
}
$('#cartItems').addEventListener('click', e => {
  const q = e.target.dataset.q, rm = e.target.dataset.rm;
  if (q !== undefined){ cart[q].qty += +e.target.dataset.d; if (cart[q].qty <= 0) cart.splice(q,1); }
  else if (rm !== undefined) cart.splice(rm,1);
  else return;
  store.set(cart); renderCart();
});
function openCart(o=true){ $('#drawer').classList.toggle('open',o); $('#overlay').classList.toggle('open',o); }
$('#cartBtn').onclick = () => openCart(true);
$('#cartClose').onclick = $('#overlay').onclick = () => openCart(false);
$('#toastBtn').onclick = () => { openCart(true); $('#toast').classList.remove('show'); };
$('#checkout').onclick = () => {
  let total = 0;
  const lines = cart.map(i => { const p = byId(i.id); total += p.precio*i.qty;
    return `• ${i.qty} x ${p.nombre} (${p.color}) · Talla ${i.talla}${i.corte?' · '+i.corte:''} · ${precio(p.precio*i.qty)}`; });
  openWA(`Hola ONIMASK, quiero hacer este pedido:\n\n${lines.join('\n')}\n\nSubtotal: ${precio(total)}`);
};
renderCart();

let tt;
function toast(t){ $('#toastTxt').textContent = t; $('#toast').classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>$('#toast').classList.remove('show'), 3000); }

/* ---------- Tarjeta de producto ---------- */
function card(p){
  return `<a class="card" href="producto.html?id=${p.id}">
    <div class="ph">
      ${p.tag ? `<span class="tag ${p.tag==='Nuevo'?'red':''}">${p.tag}</span>` : ''}
      <img src="${p.imgs[0]}" alt="${p.nombre}" loading="lazy">
      ${p.imgs[1] ? `<img class="alt" src="${p.imgs[1]}" alt="" loading="lazy">` : ''}
      <span class="quick">Ver detalle</span>
    </div>
    <div class="info">
      <div><h3>${p.nombre}</h3><div class="meta"><span class="dot" style="background:${p.hex}"></span>${p.color}</div></div>
    </div></a>`;
}
