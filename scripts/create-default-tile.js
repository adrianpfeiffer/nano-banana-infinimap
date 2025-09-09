const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

async function createDefaultTile() {
  // Create a checkers board pattern like Photoshop transparency
  const svg = Buffer.from(`
    <svg width="256" height="256">
      <defs>
        <pattern id="checkers" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#ffffff"/>
          <rect x="16" y="0" width="16" height="16" fill="#cccccc"/>
          <rect x="0" y="16" width="16" height="16" fill="#cccccc"/>
          <rect x="16" y="16" width="16" height="16" fill="#ffffff"/>
        </pattern>
      </defs>
      <rect width="256" height="256" fill="url(#checkers)"/>
    </svg>
  `);

  const finalTile = await sharp(svg).webp({ quality: 90 }).toBuffer();

  const publicDir = path.join(__dirname, "..", "public");
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
  }

  fs.writeFileSync(path.join(publicDir, "default-tile.webp"), finalTile);
  console.log("Default tile created at public/default-tile.webp");
}

createDefaultTile().catch(console.error);
