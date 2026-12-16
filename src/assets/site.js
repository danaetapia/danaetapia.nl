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

/* background: five thin 45-degree lines in different reds, drifting slowly */
(() => {
  const bg = document.querySelector('.hero .bg');
  const reds = ['#e30613', '#9e000a', '#ff3b45', '#c4000f', '#ff7a80'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const base = 'translate(-50%,-50%) rotate(-45deg) ';
  reds.forEach((c, i) => {
    const t = (i + rnd(.2, .8)) / reds.length;     /* spread evenly along the band, bottom-left to top-right */
    const off = rnd(-12, 12);
    const el = document.createElement('i');
    el.className = 'bar45';
    el.style.cssText = `left:${20 + t * 80 + off * .7}%;top:${95 - t * 95 + off * .7}%;width:${rnd(30, 60)}vmax;height:${rnd(2, 5)}px;background:${c};opacity:${rnd(.75, 1)}`;
    bg.appendChild(el);
    /* Web Animations API: Safari does not apply CSS variables inside @keyframes */
    const d = rnd(3, 8), dur = rnd(30, 55) * 1000;
    if (el.animate) el.animate([{transform: base + `translateX(-${d}vmax)`}, {transform: base + `translateX(${d}vmax)`}],
      {duration: dur, delay: -rnd(0, dur), iterations: Infinity, direction: 'alternate', easing: 'ease-in-out'});
  });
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
