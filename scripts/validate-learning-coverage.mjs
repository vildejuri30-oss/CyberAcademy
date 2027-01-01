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

const diagramAssignments = [...(deep + "\n" + architecture).matchAll(/^\s*"([a-z0-9-]+)":\s*window\.CA_DEEP_THEORY\["[^"]+"\]\.replace\("<\/section>",\s*'([^']*)'\)/gm)].map(match => ({ id: match[1], html: match[2] }));
const diagramIds = unique(diagramAssignments.filter(item => /<img\b[^>]*src="assets\/diagrams\/[^"]+\.svg"/.test(item.html)).map(item => item.id));
const missingDiagramFiles = diagramAssignments
  .filter(item => /<img\b[^>]*src="(assets\/diagrams\/[^"]+\.svg)"/.test(item.html))
  .map(item => item.html.match(/<img\b[^>]*src="(assets\/diagrams\/[^"]+\.svg)"/)[1])
  .filter(path => !fs.existsSync(path));

const registries = {
  "curated visual maps": unique([...visual.matchAll(/"([^"]+)":\s*\[\s*\[/g)].map(match => match[1])),
  "dedicated SVG diagrams": diagramIds,
  "expanded theory": unique([
    ...[...deep.matchAll(/"([a-z0-9-]+)":\s*"/g)].map(match => match[1]),
    ...[...architecture.matchAll(/"([a-z0-9-]+)":\s*[\x60]/g)].map(match => match[1])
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

if (missingDiagramFiles.length) {
  failed = true;
  console.error("  Missing SVG files: " + missingDiagramFiles.join(", "));
}

if (failed) process.exit(1);
console.log("Learning coverage validation: PASS (100 lessons, 100 theory blocks, 100 curated maps, 100 question banks, 100 lab scenarios).");
