// Ported from waterline-fx.html.

export function initUi(scope) {
  const { $, $$, calm, clamp, bind, requestAnimationFrame, ResizeObserver } = scope;
  function spring(value, stiffness, damping, onUpdate){
    let x = value, v = 0, target = value, raf = 0, prev = 0;
    const step = now => {
      let dt = Math.min((now - prev) / 1000, .05); prev = now;
      while (dt > 0){ const h = Math.min(dt, 1/240); v += (-stiffness * (x - target) - damping * v) * h; x += v * h; dt -= h; }
      if (Math.abs(v) < .01 && Math.abs(x - target) < .001){ x = target; v = 0; raf = 0; onUpdate(x); return; }
      onUpdate(x); raf = requestAnimationFrame(step);
    };
    return { to(t){ target = t; if (calm.matches) return this.jump(t); if (!raf){ prev = performance.now(); raf = requestAnimationFrame(step); } },
             jump(t){ cancelAnimationFrame(raf); raf = 0; x = target = t; v = 0; onUpdate(x); } };
  }
  $$('.btn').forEach(b => {
    const s = spring(1, 550, 30, v => b.style.transform = v === 1 ? '' : `scale(${v})`);
    bind(b, 'pointerdown', () => s.to(.97));
    ['pointerup','pointerleave','pointercancel'].forEach(e => bind(b, e, () => s.to(1)));
  });
  function segmented(el, onPick){
    const ind = el.querySelector('.ind'), btns = [...el.querySelectorAll('button')];
    let cur = btns.find(b => b.getAttribute('aria-pressed') === 'true') || btns[0];
    const sx = spring(0,500,38,v => ind.style.left = v + 'px'), sy = spring(0,500,38,v => ind.style.top = v + 'px'), sw = spring(0,500,38,v => ind.style.width = v + 'px');
    const place = go => { ind.style.height = cur.offsetHeight + 'px'; const m = go ? 'to' : 'jump'; sx[m](cur.offsetLeft); sy[m](cur.offsetTop); sw[m](cur.offsetWidth); };
    const select = b => { cur = b; btns.forEach(o => o.setAttribute('aria-pressed', o === b)); place(true); };
    btns.forEach(b => bind(b, 'click', () => { select(b); onPick(b.dataset.v); }));
    new ResizeObserver(() => place(false)).observe(el);
    return { set(v){ const b = btns.find(o => o.dataset.v === String(v)); if (b && b !== cur) select(b); } };
  }
  const tip = $('#tip');
  function showTip(text, x, y){ tip.textContent = text; tip.classList.add('on'); tip.style.left = clamp(x + 14, 8, innerWidth - tip.offsetWidth - 8) + 'px'; tip.style.top = clamp(y - tip.offsetHeight - 10, 8, innerHeight) + 'px'; }
  const hideTip = () => tip.classList.remove('on');
  bind(document, 'pointermove', e => { const t = e.target.closest?.('[data-tip]'); if (t) showTip(t.dataset.tip, e.clientX, e.clientY); else if (!e.target.closest?.('#sim')) hideTip(); });
  bind(document, 'focusin', e => { const t = e.target.closest?.('[data-tip]'); if (t){ const r = t.getBoundingClientRect(); showTip(t.dataset.tip, r.left, r.top); } });
  bind(document, 'focusout', hideTip);
  bind(window, 'scroll', hideTip, {passive:true});
  return { spring, segmented, showTip, hideTip };
}
