const t = await (await fetch('http://127.0.0.1:3050/')).text();
const metas = [...t.matchAll(/<meta[^>]+>/g)].map(m => m[0]);
console.log(metas.filter(m => /description|robots|og:|canonical/i.test(m)).join('\n'));
const headEnd = t.indexOf('</head>');
const desc = t.indexOf('name="description"');
console.log('headEnd', headEnd, 'descriptionAt', desc, 'descriptionInsideHead', desc > -1 && desc < headEnd);
console.log('link', [...t.matchAll(/<link[^>]+>/g)].map(m => m[0]).filter(m => /canonical|icon/i.test(m)).join('\n'));
