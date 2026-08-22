#!/usr/bin/env bun

import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const distFile = path.join(distDir, "index.js");

console.log("📦 Building Stali CLI package with Bun...\n");

const startTime = Date.now();

try {
  // 1. Ensure dist directory exists
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }

  // 2. Build with bun
  console.log("1️⃣  Bundling TypeScript source with Bun...");
  execSync("bun build src/index.ts --outfile dist/index.js --target bun", {
    cwd: rootDir,
    stdio: "inherit",
  });

  // 3. Ensure shebang exists in dist/index.js
  if (fs.existsSync(distFile)) {
    let content = fs.readFileSync(distFile, "utf8");
    if (!content.startsWith("#!/usr/bin/env bun")) {
      content = "#!/usr/bin/env bun\n" + content;
      fs.writeFileSync(distFile, content, "utf8");
    }
    // Make executable
    try {
      fs.chmodSync(distFile, 0o755);
    } catch {}
  }

  const duration = Date.now() - startTime;
  const stat = fs.statSync(distFile);
  const sizeKb = (stat.size / 1024).toFixed(2);
  const sizeMb = (stat.size / (1024 * 1024)).toFixed(2);
  const displaySize = Number(sizeMb) >= 1 ? `${sizeMb} MB` : `${sizeKb} KB`;

  console.log("\n✨ Stali CLI build completed successfully!");
  console.log(`⏱️  Duration: ${duration}ms`);
  console.log(`📁 Output: dist/index.js (${displaySize})\n`);
} catch (error) {
  console.error("❌ Stali CLI build failed:", error);
  process.exit(1);
}
