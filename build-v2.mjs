import { access, cp, rm, writeFile, appendFile } from 'node:fs/promises';

const source = new URL('./v2/dist/', import.meta.url);
const output = new URL('./dist/', import.meta.url);

for (const entry of ['product/index.html', 'engineering/index.html']) {
  await access(new URL(entry, source));
}

await rm(output, { recursive: true, force: true });
// Keep the original directory and archived versions out of public builds.
const published = new Set([
  'product', 'engineering', 'assets', 'style.css', 'app.js', 'architecture.js',
  'case-en.js', 'curation.js', 'data.js', 'enterprise.js', 'interactive-en.js',
  'interface-en.js', 'locale.js',
]);
for (const name of published) {
  await cp(new URL(name, source), new URL(name, output), { recursive: true });
}

await writeFile(new URL('404.html', output),
  '<!doctype html><meta charset="utf-8"><title>404</title><h1>404</h1>');
await cp(new URL('./public/_headers', import.meta.url), new URL('_headers', output));
await appendFile(new URL('_headers', output), '\n/*\n  X-Robots-Tag: noindex, nofollow\n');
