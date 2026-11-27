import assert from 'node:assert/strict';
import { test } from 'node:test';
import { losingStreak, positionSize, validSizeInput } from '../src/lib/landing/calc.mjs';

const base = { code: 'EUR/USD', pip: 0.0001, price: 1.1, balance: 10000, riskPct: 1, stopPips: 25, leverage: 30 };
const near = (a, b, eps = 0.005) => assert.ok(Math.abs(a - b) < eps, `${a} is not near ${b}`);

test('USD-quoted pair: $100 risk over 25 pips at $10 a pip is 0.40 lots', () => {
  const r = positionSize(base);
  assert.equal(r.lots, 0.4);
  near(r.perPip, 10);
  near(r.margin, (0.4 * 100000 * 1.1) / 30);
});

test('USD/JPY: pip value depends on the price and margin is in dollars', () => {
  const r = positionSize({ ...base, code: 'USD/JPY', pip: 0.01, price: 150 });
  near(r.perPip, 6.6667);
  assert.equal(r.lots, 0.6);
  near(r.margin, 2000);
});

test('lots round down, so the loss never exceeds the chosen risk', () => {
  const r = positionSize({ ...base, stopPips: 30 });
  assert.equal(r.lots, 0.33);
  assert.ok(r.lots * 30 * r.perPip <= 100);
});

test('zero stop, risk above 100% and leverage below 1 are refused', () => {
  for (const bad of [{ stopPips: 0 }, { riskPct: 101 }, { leverage: 0 }, { balance: 0 }, { price: 0 }]) {
    assert.equal(validSizeInput({ ...base, ...bad }), false);
    assert.equal(positionSize({ ...base, ...bad }).lots, 0);
  }
});

test('a losing streak compounds, and recovery needs more than the loss', () => {
  const r = losingStreak(2, 8);
  near(r.down, 0.1492, 0.0005);
  near(r.gainToRecover, 0.1754, 0.0005);
  assert.ok(r.gainToRecover > r.down);
});
