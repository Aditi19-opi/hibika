import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const htmlFiles = fs.readdirSync(root).filter((f) => f.endsWith(".html"));

let errors = 0;

for (const file of htmlFiles) {
  const content = fs.readFileSync(path.join(root, file), "utf8");

  // 1. Check relative asset & stylesheet & script links exist
  const refRegex = /(?:src|href)="([^"]+)"|url\((?:&quot;|"|')?([^)"']+)(?:&quot;|"|')?\)/g;
  let match;
  while ((match = refRegex.exec(content)) !== null) {
    const rawTarget = (match[1] || match[2] || "").trim();
    if (
      !rawTarget ||
      rawTarget.startsWith("#") ||
      rawTarget.startsWith("http://") ||
      rawTarget.startsWith("https://") ||
      rawTarget.startsWith("tel:") ||
      rawTarget.startsWith("mailto:") ||
      rawTarget.startsWith("data:")
    ) {
      continue;
    }
    const cleanPath = rawTarget.split("#")[0].split("?")[0].replace(/^\//, "");
    const resolved = path.join(root, cleanPath);
    if (!fs.existsSync(resolved)) {
      console.error(`[MISSING TARGET] ${file}: "${rawTarget}" -> ${resolved}`);
      errors++;
    }
  }

  // 2. Check stray angle brackets or broken class typos
  const badPatterns = [
    { name: "stray '>' after quote", regex: /">\s*>/g },
    { name: "invalid class text-[[", regex: /text-\[\[/g },
    { name: "typo grid-cols-1-col", regex: /grid-cols-1-col/g },
    { name: "typo w-ull", regex: /\bw-ull\b/g },
    { name: "typo tex-[", regex: /\btex-\[/g },
  ];

  for (const bp of badPatterns) {
    if (bp.regex.test(content)) {
      console.error(`[HTML/CSS DEFECT] ${file}: matched ${bp.name}`);
      errors++;
    }
  }

  // 3. Check shared stylesheet & script inclusion
  if (!content.includes("./dist/output.css")) {
    console.error(`[MISSING CSS] ${file}: ./dist/output.css not linked`);
    errors++;
  }
  if (!content.includes("./src/js/main.js")) {
    console.error(`[MISSING JS] ${file}: ./src/js/main.js not linked`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`\nVerification failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Verified ${htmlFiles.length} HTML pages successfully (0 broken links or markup defects).`);
