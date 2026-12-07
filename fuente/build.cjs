// Incrusta las fuentes en el HTML para que funcione sin internet.
const fs = require('fs'), path = require('path');
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString('base64');
const fonts = `@font-face{font-family:"Rye";src:url(data:font/ttf;base64,${b64('Rye-Regular.ttf')}) format("truetype");font-display:block}
@font-face{font-family:"Sancreek";src:url(data:font/ttf;base64,${b64('Sancreek-Regular.ttf')}) format("truetype");font-display:block}`;
const html = fs.readFileSync(path.join(dir, 'panel.src.html'), 'utf8').replace('/*FONTS*/', fonts);
const out = path.join(dir, '..', 'index.html');
fs.writeFileSync(out, html);

console.log('ok', (html.length / 1024 | 0) + ' KB');
