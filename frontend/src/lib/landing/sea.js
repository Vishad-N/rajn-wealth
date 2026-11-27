// Ported from waterline-fx.html.

export function initSea(scope) {
  const { $, calm, clamp, bind, requestAnimationFrame, IntersectionObserver } = scope;
  const sea = $('#sea'); let seaOn = false, pointer = 600, stir = 0;
  function tide(t){
    const r = sea.getBoundingClientRect(), level = 178 - clamp((innerHeight - r.top)/r.height, 0, 1)*78, amp = calm.matches ? 0 : 6; let d = '';
    for (let x=0;x<=1200;x+=20){ const y = level + Math.sin(x/95 + t/700)*amp + Math.exp(-(((x-pointer)/90)**2))*stir*Math.sin(t/110); d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`; }
    $('#clipA').setAttribute('d', d + 'L1200 -20L0 -20Z'); $('#clipB').setAttribute('d', d + 'L1200 240L0 240Z'); $('#seaFill').setAttribute('d', d + 'L1200 220L0 220Z'); $('#seaLine').setAttribute('d', d);
    $('#under').setAttribute('transform', `translate(${calm.matches ? 8 : Math.sin(t/900)*9} 0)`); stir *= .97;
  }
  bind(sea, 'pointermove', e => { const r = sea.getBoundingClientRect(); pointer = (e.clientX - r.left)/r.width*1200; stir = calm.matches ? 0 : 20; });
  const seaLoop = t => { if (!seaOn) return; tide(t); requestAnimationFrame(seaLoop); };
  new IntersectionObserver(([e]) => { const was = seaOn; seaOn = e.isIntersecting; if (seaOn && !was) requestAnimationFrame(seaLoop); }).observe(sea);
  tide(0);
}
