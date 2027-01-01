// Starts Next.js on the loopback port configured in SITE_URL so origin checks match.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const hasPort = args.some(a => a === '-p' || a === '--port' || a.startsWith('--port='));
let site = process.env.SITE_URL;
if (!site && existsSync('.env.local')) site = /^SITE_URL=(.*)$/m.exec(readFileSync('.env.local', 'utf8'))?.[1].trim().replace(/^["']|["']$/g, '');
let port = process.env.PORT || '3000';
if (!process.env.PORT && site) {
  try {
    const url = new URL(site);
    if (['127.0.0.1', 'localhost'].includes(url.hostname) && url.port) port = url.port;
  } catch {}
}
const server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'dev', '-H', '127.0.0.1', ...(hasPort ? [] : ['-p', port]), ...args], { stdio: 'inherit' });
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.on('exit', code => { process.exitCode = code ?? 1; });
