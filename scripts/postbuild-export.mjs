import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const outDir = path.resolve("out");

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith("__next.")) {
      const collectTxtFiles = (currentDir, parts) => {
        for (const inner of fs.readdirSync(currentDir, { withFileTypes: true })) {
          const innerPath = path.join(currentDir, inner.name);
          if (inner.isDirectory()) {
            collectTxtFiles(innerPath, [...parts, inner.name]);
          } else if (inner.name.endsWith(".txt")) {
            const flatName = [...parts, inner.name].join(".");
            const destPath = path.join(dir, flatName);
            if (!fs.existsSync(destPath)) {
              fs.copyFileSync(innerPath, destPath);
            }
          }
        }
      };
      collectTxtFiles(fullPath, [entry.name]);
    } else {
      walk(fullPath);
    }
  }
}

if (fs.existsSync(outDir)) {
  walk(outDir);
  // Ensure unapproved pending archives are never exported into publishable out/
  const exportedZip = path.join(outDir, "images", "nozzle-photos-pending.zip");
  if (fs.existsSync(exportedZip)) {
    fs.rmSync(exportedZip, { force: true });
  }
  console.log("Post-build export segment paths flattened successfully.");
  execSync("node scripts/check-placeholders.mjs", { stdio: "inherit" });
}
