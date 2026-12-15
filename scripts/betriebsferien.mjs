// Betriebsferien-Hinweisbalken (Patch-Entwurf, 15.12.2026).
// EINE zentrale Stelle fuer Text und Datum: Konstanten unten aendern, dann
// `node scripts/build-site.mjs` ausfuehren. Der Build schreibt den Balken in alle
// HTML-Seiten und erzeugt assets/js/betriebsferien.js mit dem Ausblendzeitpunkt.
import fs from 'node:fs';
import path from 'node:path';

// Text und Datum laut Robin 15.12. 10:39 (ueber Mark).
export const BETRIEBSFERIEN_TEXT = 'Ab dem 21.12.2026 sind wir in Betriebsferien. Ab dem 04.01.2027 sind wir wieder für Sie da.';
// Ab diesem Zeitpunkt (Europe/Berlin, Winterzeit +01:00) blendet das Skript den Balken aus.
export const BETRIEBSFERIEN_ENDE = '2027-01-04T00:00:00+01:00';

export const BANNER_ID = 'heku-betriebsferien';
const START = '<!-- betriebsferien:start -->';
const END = '<!-- betriebsferien:ende -->';
const HEAD_START = '<!-- betriebsferien-kopf:start -->';
const HEAD_END = '<!-- betriebsferien-kopf:ende -->';
export const cssFile = 'assets/css/betriebsferien.css';
export const jsFile = 'assets/js/betriebsferien.js';
// Technische Vorlage ohne sichtbaren Seiteninhalt; Test "conversion stub has no executable code" verbietet dort jedes <script>.
export const excluded = new Set(['heku-conversion-block.html']);

const escapeHTML = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderJs() {
  return `/* Erzeugt von scripts/betriebsferien.mjs. Nicht von Hand aendern. */
(function () {
  var root = document.documentElement;
  var ende = Date.parse('${BETRIEBSFERIEN_ENDE}');
  function vorbei() {
    return Date.now() >= ende;
  }
  function ausblenden() {
    root.classList.add('heku-betriebsferien-vorbei');
    root.style.setProperty('--ferien-h', '0px');
  }
  // Vor dem ersten Zeichnen: nach Ablauf sofort ausblenden.
  if (vorbei()) {
    ausblenden();
    return;
  }
  function messen() {
    if (vorbei()) {
      ausblenden();
      return;
    }
    var balken = document.getElementById('${BANNER_ID}');
    if (!balken) return;
    var hoehe = balken.getBoundingClientRect().height;
    if (hoehe > 0) root.style.setProperty('--ferien-h', hoehe + 'px');
  }
  function start() {
    var balken = document.getElementById('${BANNER_ID}');
    if (!balken) return;
    messen();
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(messen).observe(balken);
    } else {
      window.addEventListener('resize', messen);
    }
    window.addEventListener('resize', messen);
    window.addEventListener('load', messen);
    // Bleibt die Seite ueber den Ablaufzeitpunkt hinaus offen, wird der Balken dann entfernt.
    var rest = ende - Date.now();
    if (rest > 0 && rest < 2147483647) setTimeout(ausblenden, rest + 50);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
`;
}

function lineEol(html, index) {
  const end = html.indexOf('\n', index);
  if (end > 0) return html[end - 1] === '\r' ? '\r\n' : '\n';
  const prev = html.lastIndexOf('\n', index);
  return prev > 0 && html[prev - 1] === '\r' ? '\r\n' : '\n';
}

function strip(html) {
  const block = (a, b) => new RegExp('[ \\t]*' + a.replace(/[-]/g, '\\-') + '[\\s\\S]*?' + b.replace(/[-]/g, '\\-') + '\\r?\\n', 'g');
  return html.replace(block(START, END), '').replace(block(HEAD_START, HEAD_END), '');
}

export function applyToHtml(original) {
  // Zeilenende der Zeile mit </head> bzw. <body> uebernehmen (Dateien haben teils gemischte Zeilenenden).
  let html = strip(original);
  const body = /<body[^>]*>/.exec(html);
  const headEnd = html.indexOf('</head>');
  if (!body || headEnd < 0) return original;
  const head = [
    HEAD_START,
    '  <link rel="stylesheet" href="/' + cssFile + '">',
    '  <script src="/' + jsFile + '"></script>',
    '  ' + HEAD_END,
    ''
  ].join('\n');
  const headEol = lineEol(html, headEnd);
  html = html.slice(0, headEnd) + head.replace(/\n/g, headEol) + html.slice(headEnd);
  const bodyAfter = /<body[^>]*>/.exec(html);
  let at = bodyAfter.index + bodyAfter[0].length;
  // Fuehrende HTML-Kommentare (z. B. THESIS-Block der Artikelseiten) bleiben direkt nach <body>.
  const lead = /^(?:\s*<!--[\s\S]*?-->)+/.exec(html.slice(at));
  if (lead) at += lead[0].length;
  const banner = [
    '',
    START,
    '<div class="heku-betriebsferien" id="' + BANNER_ID + '" role="note" aria-label="Betriebsferien"><p>' + escapeHTML(BETRIEBSFERIEN_TEXT) + '</p></div>',
    END
  ].join('\n');
  const bodyEol = lineEol(html, bodyAfter.index);
  return html.slice(0, at) + banner.replace(/\n/g, bodyEol) + html.slice(at);
}

function walk(dir, root, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, root, out);
    else if (entry.name.endsWith('.html')) out.push(path.relative(root, full).split(path.sep).join('/'));
  }
  return out;
}

function writeIfChanged(file, content, changed) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) { fs.writeFileSync(file, content); changed.push(file); }
}

export function applyBetriebsferien(root) {
  const changed = [];
  writeIfChanged(path.join(root, jsFile), renderJs(), changed);
  for (const rel of walk(root, root, []).sort()) {
    if (excluded.has(rel)) continue;
    const file = path.join(root, rel);
    const original = fs.readFileSync(file, 'utf8');
    const next = applyToHtml(original);
    if (next !== original) { fs.writeFileSync(file, next); changed.push(rel); }
  }
  return changed;
}
