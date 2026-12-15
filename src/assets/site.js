/* accordions: one open per level, opening and closing together */
document.querySelectorAll('.sec > button, .it:not(.static) > button').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const willOpen = !item.classList.contains('open');
    [...item.parentElement.children].forEach(sib => {
      if (sib !== item && sib.classList.contains('open')) {
        sib.classList.remove('open');
        sib.querySelector(':scope > button').setAttribute('aria-expanded', false);
      }
    });
    item.classList.toggle('open', willOpen);
    btn.setAttribute('aria-expanded', willOpen);
    if (willOpen) setTimeout(() => {
      const top = item.getBoundingClientRect().top;
      if (top < 40 || top > innerHeight * .65) window.scrollTo({top: scrollY + top - 70, behavior: 'smooth'});
    }, 820);
  });
});

/* background: 45-degree bars sliding along a diagonal band (after the DWI site) */
(() => {
  const bg = document.querySelector('.hero .bg');
  const reds = ['#e30613', '#e30613', '#c4000f', '#ff3b45', '#9e000a'];
  const greys = ['#555', '#8a8a8a', '#b9b9b9', '#b9b9b9'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const N = innerWidth < 760 ? 26 : 46;
  for (let i = 0; i < N; i++) {
    const t = Math.random();                       /* position along the band, bottom-left to top-right */
    const off = rnd(-18, 18);                       /* distance from the band's centre line */
    const el = document.createElement('i');
    el.className = 'bar45';
    const red = Math.random() < .72;
    el.style.cssText = [
      `left:${8 + t * 92 + off * .7}%`, `top:${100 - t * 105 + off * .7}%`,
      `width:${rnd(6, 34)}vmax`, `height:${rnd(.8, 7)}vmax`,
      `background:${red ? pick(reds) : pick(greys)}`,
      `--o:${red ? rnd(.75, 1) : rnd(.5, .85)}`, `opacity:var(--o)`,
    ].join(';');
    bg.appendChild(el);
    /* animated with the Web Animations API: Safari does not apply CSS variables inside @keyframes */
    const d = rnd(1.5, 7), o = red ? rnd(.75, 1) : rnd(.5, .85), dur = rnd(16, 34) * 1000;
    const base = 'translate(-50%,-50%) rotate(-45deg) ';
    if (el.animate) {
      el.animate([{transform: base + `translateX(-${d}vmax)`}, {transform: base + `translateX(${d}vmax)`}],
        {duration: dur, delay: -rnd(0, dur), iterations: Infinity, direction: 'alternate', easing: 'ease-in-out'});
      el.animate([{opacity: o, offset: 0}, {opacity: o, offset: .6}, {opacity: 0, offset: .64}, {opacity: o, offset: .72}, {opacity: o, offset: 1}],
        {duration: rnd(24, 48) * 1000, delay: -rnd(0, 34000), iterations: Infinity, easing: 'ease-in-out'});
    }
  }
  for (let i = 0; i < 5; i++) {
    const el = document.createElement('i');
    el.className = 'line45';
    el.style.cssText = `left:${rnd(30, 95)}%;top:${rnd(10, 90)}%;width:${rnd(40, 90)}vmax`;
    bg.appendChild(el);
    const dur = rnd(60, 110) * 1000, base = 'translate(-50%,-50%) rotate(-45deg) ';
    if (el.animate) el.animate([{transform: base + 'translateX(-30vw)'}, {transform: base + 'translateX(30vw)'}],
      {duration: dur, delay: -rnd(0, dur), iterations: Infinity, easing: 'linear'});
  }
})();

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {rootMargin: '0px 0px -10% 0px'});
document.querySelectorAll('.rv').forEach(s => io.observe(s));

// external links and files open in a new tab (also the Goodreads widget, which loads later)
(function(){
  function ext(root){
    root.querySelectorAll('a[href^="http"], a[href$=".pdf"]').forEach(function(a){
      a.target = '_blank'; a.rel = 'noopener';
    });
  }
  ext(document);
  window.addEventListener('load', function(){ ext(document); });
  var gr = document.getElementById('gr_custom_widget_6643025');
  if (gr && window.MutationObserver) new MutationObserver(function(){ ext(gr); }).observe(gr, {childList:true, subtree:true});
})();
