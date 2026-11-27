// LOCAL PREVIEW ONLY: a temporary Postgres + the built API on :3100. Data is erased when it stops.
// A new admin password is generated on every start and printed in this terminal.
// First run `npm install` and `npm run build` in backend/. Then: node scripts/local-api.mjs
import { spawn, execSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const backend = fileURLToPath(new URL('../backend', import.meta.url));
const require = createRequire(`${backend}/package.json`);
const { default: EmbeddedPostgres } = await import(pathToFileURL(require.resolve('embedded-postgres')).href);
const dir = mkdtempSync(path.join(tmpdir(), 'rw-dev-'));
const pg = new EmbeddedPostgres({ databaseDir: path.join(dir, 'db'), user: 'postgres', password: 'postgres', port: 5499, persistent: false });
await pg.initialise(); await pg.start(); await pg.createDatabase('rw');
const DATABASE_URL = 'postgresql://postgres:postgres@127.0.0.1:5499/rw';
execSync('npx prisma migrate deploy', { cwd: backend, stdio: 'inherit', env: { ...process.env, DATABASE_URL } });
const adminPassword = randomBytes(9).toString('base64url');
const api = spawn('node', ['dist/main.js'], {
  cwd: backend, stdio: 'inherit',
  env: { ...process.env, DATABASE_URL, PORT: '3100', NODE_ENV: 'development', JWT_SECRET: randomBytes(32).toString('hex'), FRONTEND_URL: 'http://localhost:3001', ADMIN_EMAIL: 'admin@rajn.test', ADMIN_PASSWORD: adminPassword, STORAGE_LOCAL_DIR: path.join(dir, 'storage'), CLOUDINARY_URL: '', CLOUDINARY_CLOUD_NAME: '', CLOUDINARY_API_KEY: '', CLOUDINARY_API_SECRET: '', STORAGE_BUCKET: '' },
});
console.log(`
Local admin sign-in: admin@rajn.test / ${adminPassword}
`);
const stop = async () => { api.kill(); await pg.stop().catch(() => {}); process.exit(0); };
process.on('SIGINT', stop); process.on('SIGTERM', stop);
