const PROD = {
  gchoc:{n:"جرانولا مجففة شيكولاتة 350 جم",c:"جرانولا",p:160,o:220,i:"granola-choc.jpg",r:4.8,rc:36},
  gcin:{n:"جرانولا مجففة بالتمر والعسل والقرفة 350 جم",c:"جرانولا",p:140,o:180,i:"granola-cin.jpg",r:4.7,rc:24},
  gclass:{n:"جرانولا كلاسيك بالعسل وجوز الهند 350 جم",c:"جرانولا",p:140,o:180,i:"granola-classic.jpg",r:4.9,rc:41},
  oats500:{n:"رقائق الشوفان الذهبية 500 جم",c:"شوفان",p:70,o:100,i:"oats-500.jpg",r:4.6,rc:18},
  oats1k:{n:"شوفان مجفف ذهبي 1 كجم",c:"شوفان",p:150,o:null,i:"oats-1kg.jpg",r:4.8,rc:22},
  fiber:{n:"فايبر بي — نخالة الشوفان 400 جم",c:"فايبر",p:110,o:140,i:"fiberb.jpg",r:4.7,rc:15},
  whey:{n:"Recovery واي بروتين + شوفان شيكولاتة 900 جم",c:"واي بروتين",p:549,o:699,i:"whey.jpg",r:4.9,rc:52},
  pina:{n:"Recovery واي بروتين + شوفان بيناكولادا 900 جم",c:"واي بروتين",p:549,o:699,i:"pina.jpg",r:4.6,rc:19}
};
function pcard(k){
  const p=PROD[k], off=p.o?Math.round((1-p.p/p.o)*100):0;
  return `<article class="pcard">
    <div class="ph"><img src="${p.i}" alt=""><span class="fav">♡</span>${off?`<span class="off">-${off}%</span>`:''}</div>
    <div class="body">
      <span class="cat-chip">${p.c}</span>
      <h3>${p.n}</h3>
      <div class="stars"><i>★★★★★</i> ${p.r} (${p.rc})</div>
      <div class="foot">
        <div class="price">${p.p}<span class="cur"> جنيه</span>${p.o?`<s>${p.o}</s>`:''}</div>
        <button class="addbtn g">+</button>
      </div>
    </div></article>`;
}
function pmini(k){
  const p=PROD[k];
  return `<div class="pcard" style="border-radius:16px"><div class="ph" style="height:150px"><img style="height:120px" src="${p.i}"></div>
  <div class="body" style="padding:12px"><h3 style="font-size:13.5px;min-height:38px">${p.n}</h3><div class="price" style="font-size:16px">${p.p}<span class="cur"> جنيه</span></div></div></div>`;
}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-list]').forEach(el=>{
    const fn=el.dataset.list==='mini'?pmini:pcard;
    el.innerHTML=el.dataset.ids.split(',').map(k=>fn(k)).join('');
  });
});
