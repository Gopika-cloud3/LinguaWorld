import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function resolveGitBinary() {
  const candidates = ["git", "C:\\Program Files\\Git\\cmd\\git.exe"];
  for (const bin of candidates) {
    try {
      execFileSync(bin, ["--version"], { stdio: "ignore" });
      return bin;
    } catch {
      // Try next candidate
    }
  }
  return null;
}

function runGit(bin, args) {
  try {
    return execFileSync(bin, args, { cwd: root, encoding: "utf8" }).trim();
  } catch (err) {
    return `(unavailable: ${err instanceof Error ? err.message : String(err)})`;
  }
}

function collectFiles(dir, predicate) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath, predicate));
    } else if (predicate(fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

function readMatches(filePath, regex) {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf8");
  return [...content.matchAll(regex)].map((m) => m[1]);
}

console.log("=== LinguaWorld Project Status ===\n");

// 1. Git status & recent commits
const gitBin = resolveGitBinary();
if (!gitBin) {
  console.log("Git: not found on PATH\n");
} else {
  const statusOut = runGit(gitBin, ["status", "--short"]);
  const logOut = runGit(gitBin, ["log", "-n", "5", "--oneline"]);
  console.log("Git Status:");
  console.log(statusOut || "  (clean working tree)");
  console.log("\nRecent Commits:");
  console.log(logOut || "  (no commits yet)");
  console.log("");
}

// 2. Routes in src/app
const routeFiles = collectFiles(path.join(root, "src", "app"), (p) =>
  p.endsWith("page.tsx")
);
const routes = routeFiles.map((file) => {
  const rel = path.relative(path.join(root, "src", "app"), path.dirname(file));
  return rel ? `/${rel.replace(/\\/g, "/")}` : "/";
});
console.log(`Routes (${routes.length}): ${routes.join(", ")}`);

// 3. 3D Locations in src/data/locations.ts
const locations = readMatches(
  path.join(root, "src", "data", "locations.ts"),
  /id:\s*"([^"]+)"/g
);
console.log(`3D Locations (${locations.length}): ${locations.join(", ")}`);

// 4. Languages in src/data/languages.ts
const languages = readMatches(
  path.join(root, "src", "data", "languages.ts"),
  /\{\s*code:\s*"([^"]+)"/g
);
console.log(`Languages (${languages.length}): ${languages.join(", ")}`);

// 5. Learning & World Components in src/components
const learningComponents = collectFiles(
  path.join(root, "src", "components", "learning"),
  (p) => p.endsWith(".tsx")
).map((p) => path.basename(p));

const worldComponents = collectFiles(
  path.join(root, "src", "components", "world"),
  (p) => p.endsWith(".tsx")
).map((p) => path.basename(p));

console.log(
  `Learning Components (${learningComponents.length}): ${learningComponents.join(", ")}`
);
console.log(
  `World / 3D Components (${worldComponents.length}): ${worldComponents.join(", ")}`
);
