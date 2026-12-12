import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");

if (!fs.existsSync(outDir)) {
  console.log("Placeholder check: out/ does not exist yet — skipping prebuild HTML scan.");
  process.exit(0);
}

const forbiddenPatterns = ["{{TODO", "TODO:"];
const findings = [];

function scanDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath);
    } else if (entry.name.endsWith(".html")) {
      const html = fs.readFileSync(fullPath, "utf8");
      for (const pattern of forbiddenPatterns) {
        if (html.includes(pattern)) {
          findings.push({
            file: path.relative(outDir, fullPath),
            pattern,
          });
        }
      }
    }
  }
}

scanDir(outDir);

if (findings.length > 0) {
  console.error("ERROR: Visible developer placeholder(s) found in exported HTML:");
  for (const f of findings) {
    console.error(` - ${f.file} contains "${f.pattern}"`);
  }
  process.exit(1);
}

console.log("Placeholder check passed: zero {{TODO or TODO: strings in exported HTML.");
