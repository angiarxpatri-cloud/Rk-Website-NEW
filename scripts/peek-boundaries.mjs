import {readFileSync} from 'node:fs';
const s=readFileSync('components/QualityStory.tsx','utf8');
const start=s.indexOf('className="quality-hero"');
const end=s.indexOf('</section>', start);
console.log(s.slice(end-200, end+220));
