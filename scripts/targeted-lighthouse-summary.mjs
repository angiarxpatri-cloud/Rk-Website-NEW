import {readFileSync} from 'node:fs';
for (const n of [1, 2, 3]) {
  const j = JSON.parse(readFileSync(`docs/evidence/targeted-blocker-closure/lighthouse-mobile-${n}.json`, 'utf8'));
  const keys = Object.keys(j.audits).filter(id => /largest|lcp|layout-shift/i.test(id));
  console.log('RUN', n, keys.join(', '));
  for (const id of keys) {
    const audit = j.audits[id];
    const snippet = JSON.stringify(audit.details || {}).slice(0, 500);
    console.log(id, audit.displayValue || audit.score, snippet);
  }
  const seo = j.categories.seo.auditRefs.map(r => r.id).filter(id => j.audits[id] && j.audits[id].score !== null && j.audits[id].score < 1);
  console.log('seo fail', seo.join(', '));
}
