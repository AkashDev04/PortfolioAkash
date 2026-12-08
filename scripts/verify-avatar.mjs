import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const path = fileURLToPath(new URL('../public/models/character.glb', import.meta.url));
const bytes = readFileSync(path);
if (bytes.length < 12 || bytes.toString('ascii', 0, 4) !== 'glTF') {
  throw new Error('Invalid character.glb: expected the real binary, not a Git LFS pointer or HTML response.');
}
if (bytes.readUInt32LE(4) !== 2 || bytes.readUInt32LE(8) !== bytes.length) {
  throw new Error('Invalid GLB version or length. Restore the complete original model.');
}
console.log(`Avatar asset verified: GLB v2, ${bytes.length.toLocaleString('en-US')} bytes.`);
