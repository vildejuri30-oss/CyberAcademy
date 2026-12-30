import fs from "node:fs";

const read = path => fs.readFileSync(path, "utf8");
const app = read("app.js");
const deep = read("deep-theory.js");
const architecture = read("architecture-theory.js");
const visual = read("visual-learning-core.js");
const questions = read("question-expansion.js");
const platforms = read("lab-platforms.js");

const unique = values => [...new Set(values)];
const lessonIds = unique([...app.matchAll(/(?:\bid\s*:\s*|"id"\s*:\s*)"([^"]+)"\s*,\s*(?:title\s*:\s*|"title"\s*:\s*)"([^"]+)"\s*,\s*(?:duration\s*:\s*|"duration"\s*:\s*)"[^"]+"/g)].map(match => match[1]));

const registries = {
  "curated visual maps": unique([...visual.matchAll(/"([^"]+)":\s*\[\s*\[/g)].map(match => match[1])),
  "expanded theory": unique([
    ...[...deep.matchAll(/^\s*"([^"]+)":\s*"/gm)].map(match => match[1]),
    ...[...architecture.matchAll(/^\s*"([^"]+)":\s*[\x60]/gm)].map(match => match[1])
  ]),
  "question banks": unique([...questions.matchAll(/^\s{2}"([^"]+)":\s*\[/gm)].map(match => match[1])),
  "platform lab scenarios": unique([...platforms.matchAll(/^\s{2}"([^"]+)":\s*\[/gm)].map(match => match[1]))
};

if (lessonIds.length !== 100) {
  throw new Error("Expected 100 unique lesson IDs; found " + lessonIds.length);
}

let failed = false;
for (const [name, ids] of Object.entries(registries)) {
  const missing = lessonIds.filter(id => !ids.includes(id));
  const extra = ids.filter(id => !lessonIds.includes(id));
  console.log(name + ": " + ids.length + "/100");
  if (missing.length || extra.length || ids.length !== 100) {
    failed = true;
    console.error("  Missing: " + (missing.join(", ") || "none"));
    console.error("  Extra: " + (extra.join(", ") || "none"));
  }
}

if (failed) process.exit(1);
console.log("Learning coverage validation: PASS (100 lessons, 100 theory blocks, 100 curated maps, 100 question banks, 100 lab scenarios).");
