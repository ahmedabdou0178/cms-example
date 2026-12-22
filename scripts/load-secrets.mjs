// Loaded before Next.js by `npm start`. Hosts such as Docker Swarm deliver a secret as a file and
// set NAME_FILE=/run/secrets/NAME: this puts its content in NAME, unless NAME is already set.
import { readFileSync } from 'node:fs';

for (const [key, path] of Object.entries(process.env)) {
  if (!key.endsWith('_FILE') || !path?.startsWith('/run/secrets/')) continue;
  const name = key.slice(0, -'_FILE'.length);
  if (!process.env[name]) process.env[name] = readFileSync(path, 'utf8').trim();
}
