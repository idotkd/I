/* build-single.mjs — inline everything into one portable HTML file.
 *
 * The multi-file version needs a web server (browsers block module/script
 * loads over file://). The single file does not: it opens from a downloads
 * folder, an AirDrop, or a hosted page with no setup, which is what makes it
 * usable on a phone.
 *
 *   node tools/build-single.mjs > dist/ces-study.html
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

let html = read('index.html');

// <link rel=stylesheet href="..."> -> <style>
html = html.replace(
  /<link rel="stylesheet" href="([^"]+)">/g,
  (_, href) => `<style>\n${read(href)}\n</style>`
);

// <script src="..."></script> -> <script>
html = html.replace(
  /<script src="([^"]+)"><\/script>/g,
  (_, src) => `<script>\n${read(src)}\n</script>`
);

if (/<script src=|<link rel="stylesheet"/.test(html)) {
  console.error('build-single: an external reference survived inlining');
  process.exit(1);
}

/* --fragment: emit just the page contents, for hosts that supply their own
 * document skeleton and reject a nested <html>/<head>/<body>. */
if (process.argv.includes('--fragment')) {
  const head = html.match(/<head>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  const body = html.match(/<body>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const styles = head.match(/<style>[\s\S]*?<\/style>/gi)?.join('\n') ?? '';
  html = styles + '\n' + body;
}

process.stdout.write(html);
