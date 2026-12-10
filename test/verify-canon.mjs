// 漂移校验：preset 内联正典必须与 style-source.md 逐行一致
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const preset = readFileSync(join(root, 'preset-momoi.patch.yml'), 'utf8').split('\n');
const src = readFileSync(join(root, 'assets/momoi-creative/style-source.md'), 'utf8').split('\n');
const s = preset.findIndex(l => l.includes('正典原文开始'));
const e = preset.findIndex(l => l.includes('正典原文结束'));
if (s < 0 || e < 0) { console.error('缺正典标记'); process.exit(1); }
const indented = preset.slice(s + 1, e).map(l => l.slice(16));
const norm = a => { const t = a.map(x => x.replace(/\s+$/, '')).filter((x, i, arr) => !(x === '' && (i === 0 || arr[i-1] === ''))); while (t[t.length-1] === '') t.pop(); return t; };
const inlined = norm(indented), original = norm(src);
if (inlined.length !== original.length || inlined.some((l, i) => l !== original[i])) {
  console.error('正典漂移：preset 内联内容 ≠ style-source.md');
  process.exit(1);
}
console.log('CANON OK: ' + inlined.length + ' 行内联正典与 style-source.md 一致');
