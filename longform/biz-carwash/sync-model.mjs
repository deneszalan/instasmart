// Copy the model's numbers into scene.js, between the MODEL-BEGIN and MODEL-END markers: node sync-model.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { sceneData } from './model.mjs';
const f = new URL('./scene.js', import.meta.url).pathname;
const s = readFileSync(f, 'utf8');
const a = s.indexOf('// MODEL-BEGIN'), b = s.indexOf('// MODEL-END');
if (a < 0 || b < 0) throw new Error('markers missing in scene.js');
const block = `// MODEL-BEGIN (written by sync-model.mjs from model.mjs; do not edit by hand)\nconst M = ${JSON.stringify(sceneData())};\n`;
writeFileSync(f, s.slice(0, a) + block + s.slice(b));
console.log('scene.js: model numbers updated');
