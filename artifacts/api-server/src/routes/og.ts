import { Router, type IRouter } from "express";
import sharp from "sharp";

const router: IRouter = Router();

function clamp(str: string, max: number): string {
  return str.length > max ? str.slice(0, max - 1) + "…" : str;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word.length > maxChars ? word.slice(0, maxChars - 1) + "…" : word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildSvg(title: string, description: string): string {
  const safeTitle = clamp(title, 80);
  const safeDesc = clamp(description, 120);

  const titleLines = wrapText(safeTitle, 38);
  const descLines = wrapText(safeDesc, 72).slice(0, 2);

  const TITLE_FONT_SIZE = 72;
  const TITLE_LINE_HEIGHT = 84;
  const TITLE_Y_START = 260;

  const AMBER = "hsl(25, 95%, 53%)";
  const AMBER_HEX = "#f97316";

  const titleSvgLines = titleLines
    .slice(0, 3)
    .map(
      (line, i) =>
        `<text x="72" y="${TITLE_Y_START + i * TITLE_LINE_HEIGHT}"
          font-family="system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif"
          font-size="${TITLE_FONT_SIZE}" font-weight="800" fill="white">${escXml(line)}</text>`
    )
    .join("\n  ");

  const descY = TITLE_Y_START + titleLines.slice(0, 3).length * TITLE_LINE_HEIGHT + 36;
  const descSvgLines = descLines
    .map(
      (line, i) =>
        `<text x="72" y="${descY + i * 38}"
          font-family="system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif"
          font-size="28" font-weight="400" fill="#a0a0b0">${escXml(line)}</text>`
    )
    .join("\n  ");

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="g" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0L0 0 0 64" fill="none" stroke="#ffffff" stroke-width="0.4" opacity="0.06"/>
    </pattern>
    <radialGradient id="glow1" cx="90%" cy="0%" r="60%">
      <stop offset="0%" stop-color="${AMBER_HEX}" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="${AMBER_HEX}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0%" cy="100%" r="50%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="#0a0a0f"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>

  <!-- Top amber accent bar -->
  <rect x="72" y="0" width="100" height="5" rx="2.5" fill="${AMBER_HEX}"/>

  <!-- Logo mark (amber square with F) -->
  <rect x="72" y="60" width="56" height="56" rx="13" fill="${AMBER_HEX}"/>
  <text x="100" y="103"
    font-family="system-ui, -apple-system, sans-serif"
    font-size="36" font-weight="800" fill="white" text-anchor="middle">F</text>

  <!-- Studio name -->
  <text x="144" y="100"
    font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"
    font-size="26" font-weight="700" fill="white">Forge Studio</text>

  <!-- Divider -->
  <rect x="72" y="150" width="1056" height="1" fill="#ffffff" opacity="0.08"/>

  <!-- Title -->
  ${titleSvgLines}

  <!-- Description -->
  ${descSvgLines}

  <!-- Bottom bar bg -->
  <rect x="0" y="580" width="1200" height="50" fill="#ffffff" opacity="0.03"/>

  <!-- URL -->
  <text x="72" y="614"
    font-family="system-ui, -apple-system, sans-serif"
    font-size="20" font-weight="600" fill="${AMBER_HEX}">forgestudio.io</text>

  <!-- Tag pill -->
  <rect x="1060" y="596" width="68" height="26" rx="13" fill="${AMBER_HEX}" opacity="0.18"/>
  <text x="1094" y="614"
    font-family="system-ui, -apple-system, sans-serif"
    font-size="13" font-weight="700" fill="${AMBER_HEX}" text-anchor="middle">INDIA</text>
</svg>`;
}

function escXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

router.get("/og", async (req, res) => {
  const title = typeof req.query["title"] === "string" ? req.query["title"] : "Forge Studio";
  const description =
    typeof req.query["description"] === "string"
      ? req.query["description"]
      : "We build digital products that move the needle.";

  try {
    const svg = buildSvg(title, description);
    const png = await sharp(Buffer.from(svg))
      .resize(1200, 630)
      .jpeg({ quality: 90 })
      .toBuffer();

    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate=3600");
    res.send(png);
  } catch (err) {
    req.log.error({ err }, "OG image generation failed");
    res.status(500).json({ error: "Failed to generate image" });
  }
});

export default router;
