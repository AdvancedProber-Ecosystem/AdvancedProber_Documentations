import fs from "node:fs";
import path from "node:path";

const DOCS_DIR = path.resolve("docs");
const PUBLIC_DIR = path.join(DOCS_DIR, "public");
const SITE_BASE = "https://advancedprober-ecosystem.github.io/AdvancedProber_Documentations";

const ORDERED_PAGES = [
  { file: "getting-started/index.md", title: "Introduction & Setup", url: `${SITE_BASE}/getting-started/` },
  { file: "getting-started/navigation-tour.md", title: "Interface & Navigation Tour", url: `${SITE_BASE}/getting-started/navigation-tour` },
  { file: "guide/overview.md", title: "Overview Dashboard", url: `${SITE_BASE}/guide/overview` },
  { file: "guide/temperatures.md", title: "Temperature Monitoring", url: `${SITE_BASE}/guide/temperatures` },
  { file: "guide/ph-monitoring.md", title: "pH Monitoring", url: `${SITE_BASE}/guide/ph-monitoring` },
  { file: "guide/ph-calibration.md", title: "pH Calibration", url: `${SITE_BASE}/guide/ph-calibration` },
  { file: "guide/probes-groups-events.md", title: "Probes, Groups & Events", url: `${SITE_BASE}/guide/probes-groups-events` },
  { file: "guide/raw-data.md", title: "Raw Data Inspector", url: `${SITE_BASE}/guide/raw-data` },
  { file: "guide/device-logs-activity.md", title: "Device Logs & Activity", url: `${SITE_BASE}/guide/device-logs-activity` },
  { file: "guide/export-and-settings.md", title: "Export Tools & Settings", url: `${SITE_BASE}/guide/export-and-settings` },
];

function cleanMarkdown(raw) {
  let text = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/m, "");
  // Convert VitePress containers (::: tip Title ... :::) into clean Markdown blockquotes
  text = text.replace(/^:::\s*(tip|warning|info|danger|details)(?:[ \t]+([^\r\n]*))?\r?\n([\s\S]*?)^:::\s*$/gm, (_, kind, heading, body) => {
    const label = (heading && heading.trim()) || kind.toUpperCase();
    const lines = body.trim().split(/\r?\n/).map((l) => `> ${l}`);
    return `> **${label}**\n${lines.join("\n")}`;
  });
  // Replace image markdown with concise text markers so AI knows what visual exists without broken relative paths
  text = text.replace(/!\[([^\]]*)\]\(\/media\/([^)]+)\)\s*(\r?\n\*[^*\r\n]+\*)?/g, (_, alt, file) => {
    const kind = file.endsWith(".gif") ? "Animated Tutorial" : "Screenshot";
    return `[${kind}: ${alt || file} (${SITE_BASE}/media/${file})]`;
  });
  return text.trim();
}

fs.mkdirSync(PUBLIC_DIR, { recursive: true });

// 1. Generate llms.txt (concise index)
const llmsIndex = [
  "# AdvancedProber Monitoring Platform — Documentation",
  "",
  "> Complete, beginner-friendly user documentation for AdvancedProber Monitoring Platform.",
  `> For the entire documentation in a single request, fetch: ${SITE_BASE}/llms-full.txt`,
  "",
  "## Pages",
  ...ORDERED_PAGES.map((p) => `- [${p.title}](${p.url})`),
  "",
].join("\n");

fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), llmsIndex, "utf8");

// 2. Generate llms-full.txt (complete single-request knowledge base)
const header = [
  "# AdvancedProber Monitoring Platform — Complete User Guide (AI Single-Request Endpoint)",
  "",
  `Source: ${SITE_BASE}/`,
  "Instructions for AI Assistants:",
  "- Use the exact UI labels, sidebar names, route hashes, modal IDs, and button names documented below when guiding users.",
  "- Present steps clearly for beginners, referencing exact sidebar paths (e.g., `Temperatures -> All probes`, `pH -> Calibrate`).",
  "",
  "## Table of Contents",
  ...ORDERED_PAGES.map((p, i) => `${i + 1}. ${p.title} (${p.url})`),
  "",
  "---",
  "",
].join("\n");

const sections = ORDERED_PAGES.map((p) => {
  const raw = fs.readFileSync(path.join(DOCS_DIR, p.file), "utf8");
  const cleaned = cleanMarkdown(raw);
  return `<!-- SOURCE: ${p.url} -->\n\n${cleaned}\n\n---`;
});

const fullContent = header + sections.join("\n\n") + "\n";
fs.writeFileSync(path.join(PUBLIC_DIR, "llms-full.txt"), fullContent, "utf8");

console.log(`Generated llms.txt (${llmsIndex.length} bytes) and llms-full.txt (${fullContent.length} bytes)`);
