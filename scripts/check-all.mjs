#!/usr/bin/env node
// Roda a bateria completa mostrando o andamento: passo, percentual (pelo tempo da última rodada), decorrido, previsão e sinal de vida.
// O mesmo texto fica em .progresso-testes.txt, para acompanhar de outra janela.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const STEPS = ['lint', 'check:version', 'check:secrets', 'check:vendor', 'check:intel', 'check:public-build', 'check:sql', 'check:schema', 'test:unit', 'test:smoke', 'test:dist', 'test:xss', 'test:kind', 'test:a11y'];
const TIMES = root + '.tempos-testes.json', LOG = root + '.progresso-testes.txt';
let times = {}; try { times = JSON.parse(readFileSync(TIMES, 'utf8')); } catch (e) {}
const weight = s => times[s] || (s === 'test:a11y' ? 300 : s.startsWith('test:') ? 60 : 5);
const total = STEPS.reduce((a, s) => a + weight(s), 0);
const fmt = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + 'm' + String(s % 60).padStart(2, '0') + 's'; };
const say = t => { console.log(t); appendFileSync(LOG, t + '\n'); };

writeFileSync(LOG, '');
const t0 = Date.now(); let doneWeight = 0, failed = '';
for (let i = 0; i < STEPS.length && !failed; i++) {
  const step = STEPS[i], start = Date.now(), w = weight(step);
  let lines = 0, last = '';
  const status = () => {
    const run = (Date.now() - start) / 1000, pct = Math.min(99, Math.floor((doneWeight + Math.min(run, w * 0.95)) / total * 100));
    return `▶ [${i + 1}/${STEPS.length}] ${pct}% ${step} · decorrido ${fmt((Date.now() - t0) / 1000)} · falta ~${fmt(total - doneWeight - Math.min(run, w))}`;
  };
  say(status());
  const beat = setInterval(() => say(status() + (last ? ` · ${lines} linhas, agora: ${last.slice(0, 80)}` : '')), 30000);
  const code = await new Promise(res => {
    const p = spawn(`npm run --silent ${step}`, { cwd: root, shell: true });
    const read = d => String(d).split(/\r?\n/).forEach(l => { if (l.trim()) { lines++; last = l.trim(); console.log('    ' + l); } });
    p.stdout.on('data', read); p.stderr.on('data', read);
    p.on('close', res);
  });
  clearInterval(beat);
  const secs = (Date.now() - start) / 1000;
  doneWeight += w;
  if (code) { failed = step; say(`✖ ${step} falhou em ${fmt(secs)}: ${last.slice(0, 160)}`); }
  else { times[step] = Math.round(secs); say(`✔ ${step} em ${fmt(secs)}`); }
}
writeFileSync(TIMES, JSON.stringify(times, null, 1) + '\n');
say(failed ? `PAROU em ${failed} depois de ${fmt((Date.now() - t0) / 1000)}.` : `100% · tudo certo em ${fmt((Date.now() - t0) / 1000)}.`);
process.exit(failed ? 1 : 0);
