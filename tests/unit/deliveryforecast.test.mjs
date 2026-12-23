import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../../PMO_Compass_v2.html', import.meta.url), 'utf8');
const Forecast = new Function(html.match(/<script data-module="services\/delivery-forecast">([\s\S]*?)<\/script>/)[1] + '\nreturn DeliveryForecast;')();
const today = '2026-12-22';
const ago = n => { const d = new Date(today + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
const steady = (weeks, per) => Array.from({ length: weeks }, (_, w) => Array(per).fill(ago(w * 7 + 3))).flat();

test('ritmo constante: todas as chances dão a mesma data', () => {
  const f = Forecast.run({ today, open: 10, done: steady(8, 2) });
  assert.equal(f.ok, true);
  assert.equal(f.avg, 2);
  assert.deepEqual(f.dates.map(d => d.weeks), [5, 5, 5, 5]);
  assert.equal(f.dates[2].date, '2027-01-26');
  assert.equal(f.confidence, 'boa');
});

test('semana sem entrega conta como zero; hoje não entra', () => {
  assert.deepEqual(Forecast.weekly([ago(1), ago(20), ago(21), today], today), [2, 0, 1]);
});

test('sem histórico suficiente ou sem nada aberto não há previsão', () => {
  assert.equal(Forecast.run({ today, open: 5, done: steady(3, 4) }).why, 'historico');
  assert.equal(Forecast.run({ today, open: 5, done: steady(6, 0) }).why, 'historico');
  assert.equal(Forecast.run({ today, open: 0, done: steady(8, 2) }).why, 'vazio');
});

test('data desejada: chance e quantos cards cabem; datas não recuam com mais confiança e não mudam ao redesenhar', () => {
  const done = [...steady(8, 1), ...steady(3, 3)];
  const a = Forecast.run({ today, open: 30, done, target: '2027-02-16' }), b = Forecast.run({ today, open: 30, done, target: '2027-02-16' });
  assert.deepEqual(a, b);
  assert.ok(a.dates.every((d, i) => !i || d.weeks >= a.dates[i - 1].weeks));
  assert.equal(a.target.weeks, 8);
  assert.ok(a.target.chance < 50 && a.target.fits < 30);
  assert.equal(Forecast.run({ today, open: 4, done: steady(8, 2), target: '2027-02-16' }).target.chance, 100);
});
