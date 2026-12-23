/* Generates public/og-abdulqudus-ajape-v4.jpg (1200x630) at build time. */
const path = require('path');
const sharp = require('sharp');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f8f3e9"/>
      <stop offset="0.55" stop-color="#f2e9d8"/>
      <stop offset="1" stop-color="#e7d8bc"/>
    </linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1d4a3d"/>
      <stop offset="1" stop-color="#102e26"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#d96f4e"/>
      <stop offset="1" stop-color="#e9a13b"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#d96f4e" stop-opacity="0.30"/>
      <stop offset="1" stop-color="#d96f4e" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.6" fill="#173f35" fill-opacity="0.10"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="700" y="0" width="500" height="300" fill="url(#dots)"/>
  <circle cx="1080" cy="40" r="380" fill="url(#glow)"/>
  <rect x="36" y="36" width="1128" height="558" rx="30" fill="none" stroke="#173f35" stroke-opacity="0.16" stroke-width="1.5"/>
  <rect x="36" y="36" width="1128" height="6" rx="3" fill="url(#accent)"/>
  <g>
    <rect x="872" y="118" width="244" height="318" rx="34" fill="url(#panel)"/>
    <rect x="872" y="118" width="244" height="318" rx="34" fill="none" stroke="#ffffff" stroke-opacity="0.14"/>
    <circle cx="994" cy="277" r="104" fill="none" stroke="#f2e9d8" stroke-opacity="0.22" stroke-dasharray="3 9" stroke-width="1.5"/>
    <text x="982" y="356" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="196" fill="#f7f2e7">A</text>
    <circle cx="1052" cy="356" r="12" fill="#d96f4e"/>
    <text x="994" y="404" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" letter-spacing="4" fill="#f2e9d8" fill-opacity="0.72">PORTFOLIO</text>
  </g>
  <g font-family="Arial, Helvetica, sans-serif">
    <rect x="84" y="86" width="46" height="5" rx="2.5" fill="url(#accent)"/>
    <text x="146" y="100" font-size="20" font-weight="700" letter-spacing="5" fill="#b65336">FRONTEND &amp; PRODUCT ENGINEER</text>
    <text x="82" y="202" font-family="Georgia, 'Times New Roman', serif" font-size="90" fill="#173f35">AbdulQudus</text>
    <text x="82" y="296" font-family="Georgia, 'Times New Roman', serif" font-size="90" fill="#173f35">Ajape<tspan fill="#d96f4e">.</tspan></text>
    <text x="86" y="356" font-size="29" fill="#4c554e">I build polished, fast and accessible</text>
    <text x="86" y="396" font-size="29" fill="#4c554e">web products people love to use.</text>
    <g font-size="18" font-weight="700" fill="#173f35">
      <rect x="86" y="434" width="150" height="46" rx="23" fill="#ffffff" fill-opacity="0.62" stroke="#173f35" stroke-opacity="0.18"/>
      <circle cx="112" cy="457" r="5" fill="#e9a13b"/>
      <text x="172" y="464" text-anchor="middle">JavaScript</text>
      <rect x="250" y="434" width="112" height="46" rx="23" fill="#ffffff" fill-opacity="0.62" stroke="#173f35" stroke-opacity="0.18"/>
      <circle cx="276" cy="457" r="5" fill="#2f8fa8"/>
      <text x="318" y="464" text-anchor="middle">React</text>
      <rect x="376" y="434" width="128" height="46" rx="23" fill="#ffffff" fill-opacity="0.62" stroke="#173f35" stroke-opacity="0.18"/>
      <circle cx="402" cy="457" r="5" fill="#173f35"/>
      <text x="452" y="464" text-anchor="middle">Next.js</text>
      <rect x="518" y="434" width="158" height="46" rx="23" fill="#ffffff" fill-opacity="0.62" stroke="#173f35" stroke-opacity="0.18"/>
      <circle cx="544" cy="457" r="5" fill="#2f6fb2"/>
      <text x="608" y="464" text-anchor="middle">TypeScript</text>
    </g>
    <circle cx="96" cy="530" r="7" fill="#2e9e62"/>
    <text x="116" y="538" font-size="20" font-weight="700" fill="#173f35">Open to remote roles</text>
    <text x="86" y="574" font-size="18" font-weight="700" letter-spacing="2" fill="#6a7268">ABDULQUDUSAJAPE.VERCEL.APP</text>
    <g transform="translate(500 548)" fill="none" stroke="#d96f4e" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 24 C14 22 24 13 27 4"/>
      <path d="M15 4 H27 V16"/>
    </g>
  </g>
</svg>`;

async function main() {
  const out = path.join(__dirname, '..', 'public', 'og-abdulqudus-ajape-v4.jpg');
  const info = await sharp(Buffer.from(svg))
    .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(out);
  console.log(`OG image written: ${out} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
