import fs from "node:fs";
import path from "node:path";

const outputDir = path.join(process.cwd(), "public", "showcase", "360", "demo-project");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Generate 36 SVG frames and save as frame_0.svg ... frame_35.svg / frame_0.webp fallback
for (let i = 0; i < 36; i++) {
  const angle = i * 10;
  const rad = (angle * Math.PI) / 180;
  const skew = Math.sin(rad) * 45;
  const highlightX = 400 + Math.cos(rad) * 250;
  const highlightY = 200 + Math.sin(rad) * 100;
  const glassShimmer = Math.abs(Math.sin(rad * 2));

  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1C2526"/>
      <stop offset="50%" stop-color="#2A3638"/>
      <stop offset="100%" stop-color="#121819"/>
    </linearGradient>
    <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="rgba(255,255,255,${0.4 + glassShimmer * 0.3})"/>
      <stop offset="50%" stop-color="rgba(229,200,131,${0.15 + glassShimmer * 0.25})"/>
      <stop offset="100%" stop-color="rgba(197,160,89,${0.3 + glassShimmer * 0.2})"/>
    </linearGradient>
    <radialGradient id="glow" cx="${highlightX}" cy="${highlightY}" r="300" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="rgba(245, 230, 180, 0.4)"/>
      <stop offset="100%" stop-color="rgba(28, 37, 38, 0)"/>
    </radialGradient>
    <filter id="glassBlur" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation="3" />
    </filter>
  </defs>

  <!-- Dark Architectural Background -->
  <rect width="800" height="600" fill="url(#bgGrad)"/>
  
  <!-- Subtle Floor Reflection Line -->
  <ellipse cx="400" cy="520" rx="260" ry="40" fill="rgba(197, 160, 89, 0.08)" />

  <!-- Lighting Highlight -->
  <rect width="800" height="600" fill="url(#glow)" />

  <!-- 360 Glass Block Model Rendering -->
  <g transform="translate(400, 300) rotate(${skew * 0.15}) scale(${0.9 + Math.cos(rad) * 0.05})">
    <!-- Outer Frame -->
    <rect x="-180" y="-180" width="360" height="360" rx="16" fill="rgba(28,37,38,0.7)" stroke="#C5A059" stroke-width="4"/>
    
    <!-- 3x3 Glass Block Sub-Grid with dynamic light rotation -->
    ${[ -110, 0, 110 ].map((y) => 
      [ -110, 0, 110 ].map((x) => `
        <rect x="${x - 45}" y="${y - 45}" width="90" height="90" rx="6" 
              fill="url(#glassGrad)" 
              stroke="rgba(255,255,255,0.6)" stroke-width="2"/>
        <line x1="${x - 45}" y1="${y - 45}" x2="${x + 45}" y2="${y + 45}" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
        <line x1="${x - 45 + skew * 0.2}" y1="${y + 45}" x2="${x + 45 + skew * 0.2}" y2="${y - 45}" stroke="rgba(229,200,131,0.3)" stroke-width="1"/>
      `).join('')
    ).join('')}

    <!-- Glass Reflection Streak -->
    <polygon points="${-160 + skew}, -170 ${-120 + skew}, -170 ${140 + skew}, 170 ${100 + skew}, 170" fill="rgba(255, 255, 255, ${0.15 + glassShimmer * 0.25})"/>
  </g>

  <!-- Frame Counter & Angle Label Overlay -->
  <text x="40" y="550" fill="#E5C883" font-family="sans-serif" font-size="14" font-weight="600" letter-spacing="1">
    FRAME ${String(i + 1).padStart(2, '0')} / 36 — ANGLE ${angle}°
  </text>
  <text x="760" y="550" text-anchor="end" fill="rgba(249, 248, 246, 0.5)" font-family="sans-serif" font-size="12">
    360° INTERACTIVE VIEW
  </text>
</svg>`;

  fs.writeFileSync(path.join(outputDir, `frame_${i}.svg`), svgContent);
}

// Write README.md in demo-project directory
const readmeContent = `# 360° Interactive Showcase Frame Assets

This directory contains 36 sequential frame images (\`frame_0.svg\` to \`frame_35.svg\`) covering a 360-degree rotation of a luxury glass block installation.

## How to Replace with High-Resolution Rendered WebP/JPG Frames:
1. Render or photograph 36 high-resolution images of your product from 0° to 360° at equal 10° increments.
2. Export as optimized WebP images named \`frame_0.webp\`, \`frame_1.webp\`, ..., \`frame_35.webp\`.
3. Place them in this folder: \`public/showcase/360/demo-project/\`.
4. Update file extension in \`Showcase360.tsx\` if changing from \`.svg\` to \`.webp\`.
`;

fs.writeFileSync(path.join(outputDir, "README.md"), readmeContent);
console.log("360 degree frame assets and README successfully generated!");
