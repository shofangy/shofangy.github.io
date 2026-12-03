const WA = "201090822180";
const I = {
  cart:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2 3h3l2.6 12.4A2 2 0 0 0 9.6 17h8.8a2 2 0 0 0 2-1.6L22 7H6"/></svg>',
  search:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  user:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.4-3.6 4-5.2 7.5-5.2s6.1 1.6 7.5 5.2"/></svg>',
  phone:'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .7-.2 1l-2.2 2.2z"/></svg>',
  mail:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>',
  wa:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1-1.2-.4-2.8-1.3-4.1-2.7-1.1-1.2-1.9-2.6-2.2-3.5-.2-.6-.2-1.2 0-1.6.2-.4.8-1 1.1-1.2.2-.1.5-.2.7 0 .2.1 1 1.4 1.1 1.6.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .5.4.6 1 1.2 1.6 1.6.4.3.8.5 1 .4.2-.1.6-.7.8-.9.2-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.4s0 .7-.1 1z"/></svg>',
  truck:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h12v10H1z"/><path d="M13 9h5l4 3.5V16h-9z"/><circle cx="5" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/></svg>',
  cash:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.8"/><path d="M6 12h.01M18 12h.01"/></svg>',
  leaf:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M20 4C10 4 4 8.5 4 16c0 2 .6 3.4.6 3.4S8 12 20 9"/><path d="M4 20c3-6 8-9 16-11"/></svg>',
  shield:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2.5l8 3v6.2c0 5-3.3 8.6-8 10-4.7-1.4-8-5-8-10V5.5z"/><path d="M8.5 12l2.4 2.4 4.6-4.8"/></svg>',
  headset:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2.5" y="13" width="4" height="6" rx="1.6"/><rect x="17.5" y="13" width="4" height="6" rx="1.6"/><path d="M20 19a4 4 0 0 1-4 3h-3"/></svg>',
  star:'★', plus:'+', heart:'♡', arrow:'←', check:'✓'
};
const nav = [["index","الرئيسية"],["shop","منتجاتنا"],["packages","الباقات"],["recipes","وصفات"],["story","قصتنا"],["tracking","تتبع طلبك"],["contact","تواصل معنا"]];
function header(active){
  return `
  <div class="topbar"><div class="wrap">
    <div class="row tb1"><span>${I.truck}</span><span>توصيل لكل محافظات مصر — <b>الدفع عند الاستلام</b></span></div>
    <div class="row">
      <span class="row" style="gap:6px">${I.phone} <b>01090822180</b></span><span class="sep"></span>
      <span class="row" style="gap:6px">${I.mail} info@shofangy.com</span><span class="sep"></span>
      <span>${I.user} حسابي</span>
    </div>
  </div></div>
  <header class="hdr"><div class="wrap">
    <a class="logo" href="index.html"><img src="logo.jpg" alt="شوفانجي"><span class="lg-txt">شوفانجي<span>SHOFANGY</span></span></a>
    <nav class="nav">${nav.map(n=>`<a href="${n[0]}.html" class="${n[0]===active?'on':''}">${n[1]}</a>`).join('')}</nav>
    <div class="tools">
      <div class="searchbar">${I.search}<input placeholder="دوّر على منتج أو وصفة…"><span class="k">ذكي</span></div>
      <a class="iconbtn" href="checkout.html">${I.cart}<span class="dot">2</span></a>
      <a class="btn btn-wa" href="https://wa.me/${WA}">${I.wa} اطلب على واتساب</a>
    </div>
  </div></header>`;
}
function footer(){
  return `<footer class="foot"><div class="wrap">
    <div class="cols">
      <div>
        <div class="brandline"><img src="logo.jpg" alt=""><div><div style="font-family:'Cairo';font-weight:900;font-size:20px;color:#fff">شوفانجي</div><div style="font-size:10px;letter-spacing:3px;color:#C9A87F">SHOFANGY</div></div></div>
        <p>مكملات غذائية وشوفان وجرانولا طبيعية، متصنعة في مصر. فطارك وتمرينك يبدأ من عندنا.</p>
        <div class="pay"><span>الدفع عند الاستلام</span><span>VISA</span><span>MASTERCARD</span><span>FAWRY</span></div>
      </div>
      <div><h4>تسوّق</h4><ul><li><a href="shop.html">كل المنتجات</a></li><li><a href="packages.html">الباقات والعروض</a></li><li><a href="shop.html">جرانولا</a></li><li><a href="shop.html">شوفان</a></li><li><a href="shop.html">واي بروتين</a></li></ul></div>
      <div><h4>المتجر</h4><ul><li><a href="story.html">قصتنا</a></li><li><a href="recipes.html">وصفات</a></li><li><a href="tracking.html">تتبع طلبك</a></li><li><a href="#">سياسة الشحن</a></li><li><a href="#">الاسترجاع والاستبدال</a></li></ul></div>
      <div><h4>تواصل معنا</h4><ul><li>01090822180</li><li>info@shofangy.com</li><li>القاهرة، مصر</li><li>من السبت للخميس — 10ص لـ 8م</li></ul>
        <a class="btn btn-wa btn-sm" style="margin-top:12px" href="https://wa.me/${WA}">${I.wa} كلّمنا واتساب</a></div>
    </div>
    <div class="copy"><span>© 2026 شوفانجي — كل الحقوق محفوظة</span><span>نموذج تصميم مقترح — الصفحات دي للعرض فقط</span></div>
  </div></footer>
  <a class="wa-float" href="https://wa.me/${WA}"><span class="w">${I.wa}</span> اطلب في دقيقة</a>`;
}
document.addEventListener('DOMContentLoaded',()=>{
  const h=document.getElementById('hdr'); if(h) h.innerHTML=header(document.body.dataset.page||'');
  const f=document.getElementById('ftr'); if(f) f.innerHTML=footer();
});
