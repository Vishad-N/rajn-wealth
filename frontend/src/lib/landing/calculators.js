// Ported from waterline-fx.html.
import { losingStreak, positionSize, validSizeInput } from './calc.mjs';

export function initCalculators(scope, { bars }) {
  const { $, usd, bind } = scope;
  const CALC = [['EUR/USD',1.1,.0001],['GBP/USD',1.3,.0001],['AUD/USD',.66,.0001],['NZD/USD',.58,.0001],['USD/JPY',150,.01],['USD/CHF',.8,.0001],['USD/CAD',1.38,.0001]];
  $('#cPair').innerHTML = CALC.map((c,i) => `<option value="${i}">${c[0]}</option>`).join('');
  const val = id => parseFloat($(id).value.replace(/,/g,'')) || 0;
  function sizeCalc(){
    const [code,, pip] = CALC[+$('#cPair').value], price = val('#cPrice'), bal = val('#cBal'), risk = val('#cRisk'), stop = val('#cStop'), lev = val('#cLev');
    const ok = validSizeInput({ price, balance: bal, riskPct: risk, stopPips: stop, leverage: lev });
    const { lots: L, perPip, margin } = positionSize({ code, pip, price, balance: bal, riskPct: risk, stopPips: stop, leverage: lev });
    $('#oLots').textContent = ok ? L.toFixed(2) : '—'; $('#oRisk').textContent = ok ? usd(L*stop*perPip) : '—'; $('#oPip').textContent = ok ? usd(L*perPip) : '—'; $('#oMargin').textContent = ok ? usd(margin) : '—';
    $('#calcNote').textContent = !ok ? 'Enter positive numbers in every box. Risk cannot be more than 100%.' : L < .01 ? 'The size is below 0.01 lot. Use a tighter stop or accept no trade.' : margin > bal ? 'This needs more margin than the account holds. Reduce risk or widen the stop.' : risk > 2 ? 'Risk above 2% per trade makes losing streaks much more damaging.' : 'Lots are rounded down. The price is a sample, so enter the live one from your broker.';
  }
  bind($('#cPair'), 'change', () => { $('#cPrice').value = CALC[+$('#cPair').value][1]; sizeCalc(); });
  ['#cPrice','#cBal','#cRisk','#cStop','#cLev'].forEach(i => bind($(i), 'input', sizeCalc));
  $('#cPrice').value = CALC[0][1];
  const fillRange = el => el.style.setProperty('--p', (el.value - el.min)/(el.max - el.min)*100 + '%');
  function streak(){
    const r = +$('#sRisk').value, n = +$('#sStreak').value, { down, gainToRecover } = losingStreak(r, n);
    $('#oS1').textContent = r + '%'; $('#oS2').textContent = n; $('#oDown').textContent = (down*100).toFixed(1) + '%'; $('#oBack').textContent = (gainToRecover*100).toFixed(1) + '%';
    [$('#sRisk'),$('#sStreak')].forEach(fillRange);
  }
  bind($('#sRisk'), 'input', streak); bind($('#sStreak'), 'input', streak);
  bars('#recBars', [10,20,30,40,50].map(l => [`Lose ${l}%`, l/(100-l)*100, `After losing ${l}%, you need ${(l/(100-l)*100).toFixed(1)}% to get back`]), 128, v => 'need ' + v.toFixed(1).replace('.0','') + '%');
  sizeCalc(); streak();
}
