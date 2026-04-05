import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "fs";
import { join, relative, extname } from "path";

const ROOT = new URL("..", import.meta.url).pathname;
const OUTPUT = join(ROOT, "codebase-export.txt");

const SOURCE_DIRS = [
  join(ROOT, "artifacts/web/src"),
  join(ROOT, "artifacts/api-server/src"),
  join(ROOT, "lib"),
];

const EXTRA_FILES = [
  join(ROOT, "replit.md"),
];

const SKIP_DIRS = new Set(["node_modules", "dist", "build", ".git", ".local", "screenshots"]);

const BINARY_EXTENSIONS = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".svg", ".ico", ".webp", ".avif",
  ".woff", ".woff2", ".ttf", ".eot", ".otf",
  ".mp4", ".mp3", ".wav", ".ogg",
  ".zip", ".tar", ".gz", ".rar",
  ".pdf", ".docx", ".xlsx",
  ".lock",
]);

const SKIP_FILENAMES = new Set([
  "pnpm-lock.yaml", "yarn.lock", "package-lock.json",
  ".env", ".env.local", ".env.production", ".env.development",
]);

function shouldSkipFile(filename) {
  if (SKIP_FILENAMES.has(filename)) return true;
  const ext = extname(filename).toLowerCase();
  if (BINARY_EXTENSIONS.has(ext)) return true;
  if (filename.startsWith(".") && !filename.endsWith(".mjs") && !filename.endsWith(".ts")) return true;
  return false;
}

function walkDir(dir, results = []) {
  if (!existsSync(dir)) return results;
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath, results);
    } else if (entry.isFile()) {
      if (!shouldSkipFile(entry.name)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

const allFiles = [];

for (const dir of SOURCE_DIRS) {
  walkDir(dir, allFiles);
}

for (const file of EXTRA_FILES) {
  if (existsSync(file) && !shouldSkipFile(file.split("/").pop())) {
    allFiles.push(file);
  }
}

allFiles.sort();

const parts = [];
parts.push("# Codebase Export");
parts.push(`# Generated: ${new Date().toISOString()}`);
parts.push(`# Total files: ${allFiles.length}`);
parts.push("");

for (const file of allFiles) {
  const rel = relative(ROOT, file);
  let content;
  try {
    content = readFileSync(file, "utf-8");
  } catch {
    content = "[binary or unreadable file]";
  }
  parts.push(`${"=".repeat(80)}`);
  parts.push(`=== ${rel} ===`);
  parts.push(`${"=".repeat(80)}`);
  parts.push("");
  parts.push(content);
  parts.push("");
}

const output = parts.join("\n");
writeFileSync(OUTPUT, output, "utf-8");

const sizeKB = Math.round(output.length / 1024);
console.log(`Exported ${allFiles.length} files → codebase-export.txt (${sizeKB} KB)`);
