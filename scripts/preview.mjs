import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { createConnection } from 'node:net';

const require = createRequire(import.meta.url);
const origin = 'http://127.0.0.1:3017';
const busy = await new Promise(resolve => {
  const socket = createConnection({ host: '127.0.0.1', port: 3017 });
  socket.once('connect', () => { socket.destroy(); resolve(true); });
  socket.once('error', () => resolve(false));
});
if (busy) {
  console.error(`Port 3017 is already in use. Open ${origin} if the preview is already running, or stop that server first.`);
  process.exit(1);
}
const server = spawn(process.execPath, [
  require.resolve('next/dist/bin/next'), 'dev', '-H', '127.0.0.1', '-p', '3017'
], {
  stdio: 'inherit',
  env: {
    ...process.env,
    SITE_URL: origin,
    ADMIN_ORIGIN: origin,
    CMS_ENABLED: 'false',
    ENQUIRY_ENABLED: 'false',
    SMTP_ENABLED: 'false'
  }
});
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.on('exit', code => { process.exitCode = code ?? 1; });
