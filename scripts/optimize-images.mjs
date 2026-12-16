// Builds every image the site uses from the client's originals. Run: pnpm images
//  • photos: public/images/portrait (mobile) + public/images/landscape (desktop) → small WebP files in public/images
//  • brand: monogram, couple-name lettering, wax seal, corner flowers, envelope liner/bouquet, arches background
//  • icons: favicon.ico, app/icon.png, app/apple-icon.png, public/icon-192.png / icon-512.png (from the monogram)
// Edit MAP and THUMBS to change which photo goes where.
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const EXTS = ['jpg', 'jpeg', 'png', 'webp'];
const find = (dir, n) => {
  for (const ext of EXTS) {
    const file = `${dir}/couples (${n}).${ext}`;
    if (fs.existsSync(file)) return file;
  }
  console.error(`Missing photo: ${dir}/couples (${n}).{${EXTS.join(',')}}`);
  process.exit(1);
};
const M = (n) => find('public/images/portrait', n);
const D = (n) => find('public/images/landscape', n);
const log = (f) => console.log(f, Math.round(fs.statSync(f).size / 1024) + 'K');

// name -> { m: mobile (portrait) source, d: desktop (landscape) source }
// Page order: hero → save the date → (film, playlist, story) → venues → stay → explore → dress code → entourage →
// gallery → snap & share (collage c1–c6) → invitation → rsvp → wishes (gallery) → faqs → thanks.
// Unique photos: portrait 1–5, 7 (P6 = P2, P8 = P7) and landscape 1–8 (L9 = L1); with so few, some repeat.
const MAP = {
  hero:      { m: M(4), d: D(9) },   // the embrace (slides: lib/wedding.ts heroSlides)
  savedate:  { m: M(3), d: D(7) },   // piggyback laugh
  ceremony:  { d: D(2) },            // white arch / colonnade
  reception: { d: D(8) },            // twirl on the lawn
  dresscode: { m: M(5), d: D(4) },   // dressed up; barong & filipiniana
  entourage: { m: M(7), d: D(5) },
  rsvp:      { m: M(6), d: D(7) },
  thanks:    { m: M(1), d: D(5) },
  card:      { d: D(4) },            // opening card
  // gallery: the 6 unique portraits + 6 landscapes (some also appear in nearby sections)
  g1: { m: M(1) }, g2: { d: D(8) }, g3: { m: M(5) }, g4: { d: D(3) },
  g5: { m: M(3) }, g6: { d: D(6) }, g7: { m: M(7) }, g8: { d: D(1) },
  g9: { m: M(4) }, g10: { d: D(2) }, g11: { m: M(2) }, g12: { d: D(4) },
};

const out = 'public/images';
fs.mkdirSync(out, { recursive: true });

for (const [name, src] of Object.entries(MAP)) {
  for (const [kind, file] of Object.entries(src)) {
    const width = kind === 'm' ? 1080 : 2000;
    const dest = path.join(out, `${name}-${kind}.webp`);
    await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(dest);
    log(dest);
  }
}

// Small prints for the opening-screen collage (c1..c12). c1–c6 also show in Snap & Share (after the gallery), so
// they stay out of the gallery; none repeat the opening card (L4) or envelope photos (P1, P6, P9).
const THUMBS = [M(5), D(7), M(7), D(5), M(2), D(8), M(3), D(3), D(6), D(2), M(4), D(1)];
for (const [i, file] of THUMBS.entries()) {
  const dest = path.join(out, `c${i + 1}.webp`);
  await sharp(file).rotate().resize({ width: 520, withoutEnlargement: true }).webp({ quality: 70 }).toFile(dest);
  log(dest);
}

// ───────── brand artwork ─────────
const dec = 'public/decoration', mono = 'public/monogram';
const webp = async (src, dest, width, quality = 80, trim = false) => {
  if (!fs.existsSync(src)) return console.warn(`Skipped ${dest}: source missing (${src})`);
  let img = sharp(src);
  if (trim) img = sharp(await img.trim().toBuffer());
  await img.resize({ width, withoutEnlargement: true }).webp({ quality, alphaQuality: 90 }).toFile(dest);
  log(dest);
};

// corner flowers for light sections
for (const c of ['top-left', 'top-right', 'bottom-left', 'bottom-right']) await webp(`${dec}/${c}.png`, `${dec}/${c}.webp`, 600, 82, true);
// envelope bouquet (bottom-left corner of the envelope), envelope liner, classical arches background
await webp(`${dec}/envelope.png`, `${dec}/envelope-deco.webp`, 900, 82, true);
fs.mkdirSync('public/images/details', { recursive: true });
// passport security paper inside the envelope: burgundy with a fine gold guilloche (drawn here, no source file)
{
  const W = 1200, H = 828, rings = [];
  for (let k = 0; k < 26; k++) {
    const r = 40 + k * 26, pts = [];
    for (let t = 0; t <= 720; t++) {
      const a = (t / 720) * Math.PI * 2, w = r + 9 * Math.sin(a * 18 + k * 0.6);
      pts.push(`${(W / 2 + w * Math.cos(a)).toFixed(1)},${(H / 2 + w * 0.62 * Math.sin(a)).toFixed(1)}`);
    }
    rings.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="#d9b779" stroke-opacity="${(0.32 - k * 0.008).toFixed(3)}" stroke-width="1.1"/>`);
  }
  const waves = Array.from({ length: 40 }, (_, i) => {
    const y = i * 22, pts = [];
    for (let x = 0; x <= W; x += 8) pts.push(`${x},${(y + 6 * Math.sin(x / 34 + i)).toFixed(1)}`);
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="#c99a5b" stroke-opacity=".12" stroke-width=".9"/>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#7d2236"/><stop offset="1" stop-color="#4a0f1d"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>${waves}${rings.join('')}</svg>`;
  fs.mkdirSync('public/images/details', { recursive: true });
  await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile('public/images/details/envelope-liner.webp');
  log('public/images/details/envelope-liner.webp');
}
// aged parchment behind the light sections
await webp('public/images/details/background.png', 'public/images/details/background.webp', 1200, 78);

// wax seal, couple name (brown lettering + a white copy for dark photos), monogram mask.
// Sources may be gone once the WebPs are made: the existing WebP/PNG outputs are then kept as they are.
const coupleName = [`${mono}/coupleName.png`, `${mono}/couplename.png`].find((f) => fs.existsSync(f));
await webp(`${mono}/seal.png`, `${mono}/seal.webp`, 560, 85, true);
if (coupleName) {
  await webp(coupleName, `${mono}/couple-name.webp`, 1400, 88, true);
  const trimmed = await sharp(coupleName).trim().resize({ width: 1400 }).toBuffer();
  const alpha = await sharp(trimmed).extractChannel(3).toBuffer();
  const { width, height } = await sharp(trimmed).metadata();
  await sharp({ create: { width, height, channels: 3, background: '#ffffff' } }).joinChannel(alpha)
    .webp({ quality: 88, alphaQuality: 90 }).toFile(`${mono}/couple-name-light.webp`);
  log(`${mono}/couple-name-light.webp`);
}
// passport cover art (baroque frame + monogram, painted white through a CSS mask) and the passport photo
if (fs.existsSync(`${mono}/frontpage.png`)) {
  await sharp(await sharp(`${mono}/frontpage.png`).trim().toBuffer()).resize({ width: 760 }).png({ compressionLevel: 9 }).toFile(`${mono}/frontpage-web.png`);
  log(`${mono}/frontpage-web.png`);
}
await webp('public/images/details/passport.png', 'public/images/details/passport.webp', 640, 80);
let monoTrim;
if (fs.existsSync(`${mono}/monogram.png`)) {
  monoTrim = await sharp(`${mono}/monogram.png`).trim().toBuffer();
  await sharp(monoTrim).resize({ width: 640 }).png({ compressionLevel: 9 }).toFile(`${mono}/monogram-web.png`);
  log(`${mono}/monogram-web.png`);
} else monoTrim = await sharp(`${mono}/monogram-web.png`).trim().toBuffer();

// ───────── icons: white monogram on the passport's coral ─────────
const BLUSH = '#e3745e';
const ICON_INK = '#fffaf6';
const icon = async (size, pad) => {
  const inner = Math.round(size * (1 - pad * 2));
  const shape = await sharp(monoTrim).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).ensureAlpha().toBuffer();
  const { width: mw, height: mh } = await sharp(shape).metadata();
  const a = await sharp(shape).extractChannel(3).toBuffer();
  const m = await sharp({ create: { width: mw, height: mh, channels: 3, background: ICON_INK } }).joinChannel(a).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: BLUSH } }).composite([{ input: m, gravity: 'center' }]).png().toBuffer();
};
const save = (buf, f) => { fs.writeFileSync(f, buf); log(f); };
save(await icon(192, 0.2), 'public/icon-192.png'); // maskable: keep the art inside the safe zone
save(await icon(512, 0.2), 'public/icon-512.png');
save(await icon(512, 0.1), 'app/icon.png');
save(await icon(180, 0.14), 'app/apple-icon.png');
{ // favicon.ico holding 16/32/48 PNGs
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map((s) => icon(s, 0.04)));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((s, i) => {
    const e = 6 + i * 16;
    head.writeUInt8(s, e); head.writeUInt8(s, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(pngs[i].length, e + 8); head.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  save(Buffer.concat([head, ...pngs]), 'app/favicon.ico');
}
