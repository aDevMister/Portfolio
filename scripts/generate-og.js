/* Generates public/og-abdulqudus-ajape-v3.jpg (1200x630) at build time. */
const path = require('path');
const sharp = require('sharp');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f7f2e7"/>
      <stop offset="0.58" stop-color="#f1e8d8"/>
      <stop offset="1" stop-color="#e9dcc4"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#d96f4e" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#d96f4e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1050" cy="70" r="360" fill="url(#glow)"/>
  <circle cx="1028" cy="300" r="238" fill="none" stroke="#173f35" stroke-opacity="0.14" stroke-width="1.5"/>
  <circle cx="1028" cy="300" r="178" fill="none" stroke="#d96f4e" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="3 9"/>
  <rect x="42" y="42" width="1116" height="546" rx="28" fill="none" stroke="#173f35" stroke-opacity="0.16" stroke-width="1.5"/>
  <g font-family="Georgia, 'Times New Roman', serif">
    <text x="1028" y="382" text-anchor="middle" font-size="210" fill="#173f35">A</text>
  </g>
  <circle cx="1104" cy="382" r="13" fill="#d96f4e"/>
  <g font-family="Arial, Helvetica, sans-serif">
    <rect x="84" y="92" width="46" height="5" rx="2.5" fill="#d96f4e"/>
    <text x="146" y="106" font-size="21" font-weight="700" letter-spacing="5" fill="#b65336">FRONTEND &amp; PRODUCT ENGINEER</text>
    <text x="82" y="214" font-family="Georgia, 'Times New Roman', serif" font-size="88" fill="#173f35">AbdulQudus</text>
    <text x="82" y="306" font-family="Georgia, 'Times New Roman', serif" font-size="88" fill="#173f35">Ajape<tspan fill="#d96f4e">.</tspan></text>
    <text x="86" y="372" font-size="29" fill="#4c554e">I build polished, fast and accessible</text>
    <text x="86" y="412" font-size="29" fill="#4c554e">web products people love to use.</text>
    <g font-size="19" font-weight="700" fill="#173f35">
      <rect x="86" y="452" width="112" height="44" rx="22" fill="#ffffff" fill-opacity="0.55" stroke="#173f35" stroke-opacity="0.18"/>
      <text x="142" y="481" text-anchor="middle">React</text>
      <rect x="214" y="452" width="128" height="44" rx="22" fill="#ffffff" fill-opacity="0.55" stroke="#173f35" stroke-opacity="0.18"/>
      <text x="278" y="481" text-anchor="middle">Next.js</text>
      <rect x="358" y="452" width="156" height="44" rx="22" fill="#ffffff" fill-opacity="0.55" stroke="#173f35" stroke-opacity="0.18"/>
      <text x="436" y="481" text-anchor="middle">TypeScript</text>
    </g>
    <text x="86" y="552" font-size="20" font-weight="700" letter-spacing="2" fill="#173f35">ABDULQUDUSAJAPE.VERCEL.APP</text>
    <g transform="translate(548 526)" fill="none" stroke="#d96f4e" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 24 C14 22 24 13 27 4"/>
      <path d="M15 4 H27 V16"/>
    </g>
  </g>
</svg>`;

async function main() {
  const out = path.join(__dirname, '..', 'public', 'og-abdulqudus-ajape-v3.jpg');
  const info = await sharp(Buffer.from(svg))
    .jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(out);
  console.log(`OG image written: ${out} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
