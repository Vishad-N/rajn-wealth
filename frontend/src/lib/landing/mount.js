// Starts every interactive part of the landing page and returns a function that stops them all.
import { createScope } from './scope';
import { initUi } from './ui';
import { initDecor } from './decor';
import { initPlanner } from './planner';
import { initSessions } from './sessions';
import { initMarket } from './market';
import { initCalculators } from './calculators';
import { initExpectancy } from './expectancy';
import { initOrders } from './orders';
import { initSea } from './sea';

export function mountLanding() {
  const scope = createScope();
  const { $, calm, setTimeout, clearTimeout, setInterval, ResizeObserver } = scope;

  const ui = initUi(scope);
  const { sessions, span, clock } = initSessions(scope);
  const { bars, calendar } = initMarket(scope, ui, { span, clock });
  initCalculators(scope, { bars });
  const { simulate } = initExpectancy(scope, ui);
  const { drawSeams, drawBackgrounds } = initDecor(scope);
  initOrders(scope, ui);
  initPlanner(scope, ui);
  initSea(scope);

  sessions(); calendar();
  setInterval(() => { if (!$('#tip').classList.contains('on')) { sessions(); calendar(); } }, 30000);

  const h1 = $('#headline');
  function fitHeadline(){
    h1.style.fontSize = ''; const st = h1.style.fontStretch; h1.style.fontStretch = '';
    const widest = Math.max(...[...h1.children].map(el => el.offsetWidth));
    if (widest > h1.clientWidth) h1.style.fontSize = parseFloat(getComputedStyle(h1).fontSize) * h1.clientWidth / widest * .97 + 'px';
    h1.style.fontStretch = st;
  }
  let rz = 0, lastW = 0, lastH = 0;
  /* redraw decoration when the page changes size */
  new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { const w = document.body.clientWidth, h = document.body.scrollHeight; if (w === lastW && Math.abs(h - lastH) < 8) return; if (w !== lastW){ fitHeadline(); drawSeams(); simulate(); } lastW = w; lastH = h; drawBackgrounds(); }, 120); }).observe(document.body);
  fitHeadline(); drawSeams(); drawBackgrounds(); lastW = document.body.clientWidth; lastH = document.body.scrollHeight;
  document.fonts && document.fonts.ready.then(() => { fitHeadline(); });
  if (!calm.matches){ const s = ui.spring(72,90,13, v => h1.style.fontStretch = v + '%'); s.jump(72); s.to(118); }

  return () => scope.destroy();
}
