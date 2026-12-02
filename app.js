const ICONS = {
 cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.7"/><circle cx="17" cy="20" r="1.7"/><path d="M3 3h2.2l2.5 12.2a1.6 1.6 0 0 0 1.6 1.3h7.6a1.6 1.6 0 0 0 1.6-1.3L20 7H6"/></svg>',
 bowl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M8 8c0-2 1.5-2 1.5-4M13 8c0-2 1.5-2 1.5-4M18 9c0-1.5 1-1.5 1-3"/></svg>',
 dumbbell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>',
 wheat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V8"/><path d="M12 8C12 5 10 3 7 3c0 3 2 5 5 5zM12 8c0-3 2-5 5-5 0 3-2 5-5 5zM12 14c0-3-2-5-5-5 0 3 2 5 5 5zM12 14c0-3 2-5 5-5 0 3-2 5-5 5z"/></svg>',
 shaker:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8M9 2v3h6V2M7 5h10l-1 15a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/><path d="M7.5 12h9"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c1 .3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/></svg>',
 factory:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
 wa:null
};
ICONS.wa = null;
function hydrateIcons(){
  document.querySelectorAll('[data-ic]').forEach(e=>{
    const k = e.getAttribute('data-ic');
    if(ICONS[k]) e.innerHTML = ICONS[k];
  });
}

const PRODUCTS = [
 {id:'whey-pina', name:'Recovery – واي بروتين وشوفان طعم بيناكولادي 900 جرام', cat:'واي بروتين', price:549, was:699, img:'img/whey-pina.jpg'},
 {id:'whey-choc2', name:'Recovery – واي بروتين وشوفان شيكولاته 900 جرام', cat:'واي بروتين', price:499, was:600, img:'img/whey-choc2.jpg'},
 {id:'whey-choc', name:'Recovery – واي بروتين وشوفان شيكولاته 900 جرام (عبوة)', cat:'واي بروتين', price:549, was:699, img:'img/whey-choc.jpg'},
 {id:'granola-classic', name:'جرانولا كلاسيك بالعسل وجوز الهند 350 جرام', cat:'جرانولا', price:140, was:180, img:'img/granola-classic.jpg'},
 {id:'granola-cinnamon', name:'جرانولا بالتمر والعسل والقرفة 350 جرام', cat:'جرانولا', price:140, was:180, img:'img/granola-cinnamon.jpg'},
 {id:'granola-choc', name:'جرانولا شيكولاته 350 جرام', cat:'جرانولا', price:160, was:220, img:'img/granola-choc.jpg'},
 {id:'oats-500', name:'رقائق الشوفان الذهبية 500 جرام', cat:'شوفان', price:70, was:100, img:'img/oats-500.jpg'},
 {id:'oats-1000', name:'شوفان مجفف ذهبي 1000 جرام', cat:'شوفان', price:130, was:150, img:'img/oats-1000.jpg'},
 {id:'fiber-b', name:'فايبر بي – ألياف نخالة الشوفان 400 جرام', cat:'شوفان', price:110, was:140, img:'img/fiber-b.jpg'},
 {id:'shaker-blue', name:'شيكر رياضي من شوفانجي – أزرق', cat:'إكسسوارات', price:100, was:150, img:'img/shaker-blue.jpg'},
 {id:'shaker-black', name:'شيكر رياضي من شوفانجي – أسود', cat:'إكسسوارات', price:100, was:150, img:'img/shaker-black.jpg'},
];

function money(n){return n + ' EGP'}

function productCard(p){
  return `<div class="product-card">
    <a class="product-thumb" href="product.html">
      <span class="sale-badge">خصم</span>
      <img src="${p.img}" alt="${p.name}" loading="lazy">
    </a>
    <div class="product-body">
      <div class="product-cat">${p.cat}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-price"><span class="now">${money(p.price)}</span><span class="was">${money(p.was)}</span></div>
      <button class="btn" onclick="addToCart('${p.id}')"><i class="icn" data-ic="cart"></i> عرض الخيارات</button>
    </div>
  </div>`;
}

function renderProducts(sel, list){
  const el = document.querySelector(sel);
  if(el) el.innerHTML = list.map(productCard).join('');
}

function getCart(){try{return JSON.parse(localStorage.getItem('shofangy_cart')||'[]')}catch(e){return[]}}
function setCart(c){localStorage.setItem('shofangy_cart',JSON.stringify(c));updateCartCount()}
function addToCart(id){
  const c = getCart(); const f = c.find(i=>i.id===id);
  if(f) f.qty++; else c.push({id,qty:1});
  setCart(c);
}
function updateCartCount(){
  const n = getCart().reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('.cart-count').forEach(e=>e.textContent=n);
}

document.addEventListener('DOMContentLoaded',()=>{
  updateCartCount();
  hydrateIcons();
  // mobile menu
  const t = document.querySelector('.menu-toggle');
  if(t) t.addEventListener('click',()=>document.querySelector('.main-nav').classList.toggle('open'));
  // chips
  document.querySelectorAll('.chips').forEach(g=>{
    g.addEventListener('click',e=>{
      if(e.target.classList.contains('chip')){
        g.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
        e.target.classList.add('on');
      }
    });
  });
  // tabs
  const th = document.querySelector('.tabs-head');
  if(th) th.addEventListener('click',e=>{
    if(e.target.dataset.tab){
      th.querySelectorAll('button').forEach(b=>b.classList.remove('on'));
      e.target.classList.add('on');
      document.querySelectorAll('.tab-panel').forEach(p=>p.style.display='none');
      document.getElementById(e.target.dataset.tab).style.display='block';
    }
  });
  // qty
  document.querySelectorAll('.qty').forEach(q=>{
    const inp = q.querySelector('input');
    q.querySelector('.plus').addEventListener('click',()=>inp.value=+inp.value+1);
    q.querySelector('.minus').addEventListener('click',()=>{if(+inp.value>1)inp.value=+inp.value-1});
  });
  // gallery
  const main = document.querySelector('.gallery-main img');
  document.querySelectorAll('.gallery-thumbs img').forEach(th2=>{
    th2.addEventListener('click',()=>{
      document.querySelectorAll('.gallery-thumbs img').forEach(x=>x.classList.remove('on'));
      th2.classList.add('on'); if(main) main.src = th2.dataset.full || th2.src;
    });
  });
});

const WA_SVG = `<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.9c0 5.44-4.45 9.87-9.89 9.87m8.42-18.3A11.8 11.8 0 0 0 12.04 0C5.46 0 .1 5.35.1 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.8 1.48c6.58 0 11.94-5.35 11.94-11.93 0-3.19-1.24-6.19-3.5-8.41"/></svg>`;
document.addEventListener('DOMContentLoaded',()=>{
  const w = document.querySelector('.wa-float');
  if(w) w.innerHTML = WA_SVG;
});
