const fs = require('fs');
const src = fs.readFileSync('app.js', 'utf8');
function grab(name) {
  const start = src.indexOf(`const ${name} = {`);
  if (start < 0) throw new Error('no ' + name);
  let i = src.indexOf('{', start), depth = 0, inStr = null, esc = false;
  for (; i < src.length; i++) {
    const c = src[i];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
    if (c === '{') depth++;
    if (c === '}') { depth--; if (depth === 0) break; }
  }
  return eval('(' + src.slice(src.indexOf('{', start), i + 1) + ')');
}
global.window = {};
require(process.cwd() + '/recupera-i18n.js');
const translations = grab('translations');
for (const l of ['es','en']) Object.assign(translations[l], window.EXTRA_TRANSLATIONS[l]);
const out = { translations, teamBios: grab('teamBios'), areas: grab('practiceAreasDetails') };
fs.writeFileSync(process.cwd() + '/tools/sitedata.json', JSON.stringify(out, null, 1));
console.log(Object.keys(out.teamBios), Object.keys(out.areas), Object.keys(translations.es).length, Object.keys(translations.en).length);
