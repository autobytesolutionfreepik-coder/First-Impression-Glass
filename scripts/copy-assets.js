const fs = require("fs");
const path = require("path");

const brainDir = "/home/munib-ahmed/.gemini/antigravity/brain/1566fbfb-4238-4cc0-ab8c-cbdc08e50ef9";
const targetDir = path.join(__dirname, "../public/images/configurator");

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const map = {
  "block_wave_clear": "block_wave_clear.png",
  "block_cobalt_wave": "block_cobalt_wave.png",
  "block_diamond_cut": "block_diamond_cut.png",
  "block_ice_frosted": "block_ice_frosted.png",
  "block_emerald_ice": "block_emerald_ice.png",
  "block_bronze_diamond": "block_bronze_diamond.png",
  "studio_emerald_ice": "studio_emerald_ice.png",
  "studio_bronze_diamond": "studio_bronze_diamond.png",
  "studio_diamond_cut": "studio_diamond_cut.png",
  "room_wave_clear": "room_wave_clear.png",
  "room_cobalt_wave": "room_cobalt_wave.png",
};

const files = fs.readdirSync(brainDir);
for (const f of files) {
  for (const prefix of Object.keys(map)) {
    if (f.startsWith(prefix) && f.endsWith(".png")) {
      fs.copyFileSync(path.join(brainDir, f), path.join(targetDir, map[prefix]));
      console.log(`Successfully copied ${f} -> ${map[prefix]}`);
    }
  }
}

