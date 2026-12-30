#!/usr/bin/env node
import fs from "node:fs";
import vm from "node:vm";

const fail = (message) => { console.error("QUESTION BANK QUALITY GATE: FAIL"); console.error(message); process.exit(1); };
const read = (path) => { try { return fs.readFileSync(path, "utf8"); } catch { fail(`Cannot read ${path}`); } };

function extractObject(source, declaration) {
  const marker = new RegExp("const\\s+" + declaration + "\\s*=");
  const match = marker.exec(source);
  if (!match) fail(`Missing declaration: ${declaration}`);
  const start = match.index;
  let depth = 0, quote = null, escaped = false, lineComment = false, blockComment = false, begun = false;
  const from = start + match[0].length;
  for (let i = from; i < source.length; i++) {
    const ch = source[i], next = source[i + 1];
    if (lineComment) { if (ch === "\n") lineComment = false; continue; }
    if (blockComment) { if (ch === "*" && next === "/") { blockComment = false; i++; } continue; }
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "/" && next === "/") { lineComment = true; i++; continue; }
    if (ch === "/" && next === "*") { blockComment = true; i++; continue; }
    if (ch === "'" || ch === '"' || ch === "`") { quote = ch; continue; }
    if (ch === "{" || ch === "[") { depth++; begun = true; }
    else if (ch === "}" || ch === "]") {
      depth--;
      if (begun && depth === 0) {
        try { return vm.runInNewContext("(" + source.slice(from, i + 1) + ")"); }
        catch (error) { fail(`Cannot parse ${declaration}: ${error.message}`); }
      }
    }
  }
  fail(`Unclosed declaration: ${declaration}`);
}

const app = read("app.js");
const expansionSource = read("question-expansion.js");
const courses = extractObject(app, "courses");
const quizzes = extractObject(app, "quizzes");
const extras = extractObject(app, "extraQuestionBank");
const competencies = extractObject(app, "lessonCompetencies");
const expansionMatch = expansionSource.match(/window\.CA_QUESTION_EXPANSION\s*=\s*([\s\S]*?)\s*;?\s*$/);
if (!expansionMatch) fail("Missing CA_QUESTION_EXPANSION assignment");
let expansion;
try { expansion = JSON.parse(expansionMatch[1]); }
catch (error) { fail("Expansion JSON is invalid: " + error.message); }

const lessonIds = courses.flatMap(course => (course.lessons || []).map(lesson => lesson.id));
const lessonIdSet = new Set(lessonIds);
const orphanBankIds = [...new Set([...Object.keys(quizzes), ...Object.keys(extras), ...Object.keys(expansion)])].filter(id => !lessonIdSet.has(id));
const bank = {};
for (const lessonId of lessonIds) {
  const competency = competencies[lessonId] || null;
  const base = quizzes[lessonId];
  bank[lessonId] = [
    ...(base ? [{ ...base, id: lessonId + "-base", type: "knowledge", difficulty: 1, competency, tags: [lessonId, "foundation"] }] : []),
    ...[...(extras[lessonId] || []), ...(expansion[lessonId] || [])].map((item, index) => ({
      ...item,
      id: item.id || lessonId + "-extra-" + (index + 1),
      type: item.type || "knowledge",
      difficulty: item.difficulty || 1,
      competency: item.competency || competency,
      tags: item.tags || [lessonId, "foundation"]
    }))
  ];
}

const allowedTypes = new Set(["knowledge", "application", "reasoning", "diagnosis"]);
const ids = new Set(), prompts = new Set(), errors = [];
if (orphanBankIds.length) errors.push("question banks without matching lessons: " + orphanBankIds.join(", "));
const typeCounts = {}, difficultyCounts = { 1: 0, 2: 0, 3: 0 };
const positionCounts = { 0: 0, 1: 0, 2: 0, 3: 0 };
const questions = [];
for (const lessonId of lessonIds) {
  const pool = bank[lessonId];
  if (pool.length !== 8) errors.push(`${lessonId}: expected 8 questions, found ${pool.length}`);
  if (!competencies[lessonId]) errors.push(`${lessonId}: missing lesson competency`);
  for (const q of pool) {
    const label = lessonId + ":" + (q?.id || "unknown");
    if (!q || typeof q.id !== "string" || !q.id.trim()) { errors.push(label + ": missing id"); continue; }
    if (ids.has(q.id)) errors.push(label + ": duplicate id " + q.id);
    ids.add(q.id);
    if (typeof q.q !== "string" || q.q.trim().length < 8) errors.push(label + ": stem is empty or implausibly short");
    if (!Array.isArray(q.a) || q.a.length !== 4 || q.a.some(option => typeof option !== "string" || !option.trim())) errors.push(label + ": expected four non-empty options");
    else if (new Set(q.a.map(option => option.trim().toLowerCase().replace(/\s+/g, " "))).size !== 4) errors.push(label + ": duplicate answer options");
    if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) errors.push(label + ": invalid correct-answer index");
    if (typeof q.why !== "string" || q.why.trim().length < 20) errors.push(label + ": missing or weak explanation");
    if (!allowedTypes.has(q.type)) errors.push(label + ": invalid type " + q.type);
    if (![1, 2, 3].includes(q.difficulty)) errors.push(label + ": difficulty must be 1, 2, or 3");
    if (q.competency !== competencies[lessonId]) errors.push(label + ": competency does not match lesson");
    if (!Array.isArray(q.tags) || !q.tags.length || q.tags.some(tag => typeof tag !== "string" || !tag.trim()) || new Set(q.tags).size !== q.tags.length) errors.push(label + ": tags must be non-empty unique strings");
    const prompt = String(q.q || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (prompts.has(prompt)) errors.push(label + ": duplicate prompt");
    prompts.add(prompt);
    typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;
    difficultyCounts[q.difficulty] = (difficultyCounts[q.difficulty] || 0) + 1;
    questions.push({ ...q, lessonId });
  }
}

// Guard against known semantic regressions found during the manual stage-one review.
const byQuestionId = new Map(questions.map(question => [question.id, question]));
const semanticChecks = [
  ["network-basics-diagnosis-03", question => /локальных настройках ПК/i.test(question.a[question.correct]) && question.a.filter(option => /DNS|proxy|браузер/i.test(option)).length === 1],
  ["ipv4-diagnosis-06", question => /DHCP-сервера/i.test(question.a[question.correct]) && question.a.filter(option => /DHCP|VLAN|relay|аренд/i.test(option)).length === 1],
  ["dns-diagnosis-03", question => /кэше.*TTL/i.test(question.a[question.correct]) && question.a.filter(option => /кэш.*TTL/i.test(option)).length === 1],
  ["network-hardware-diagnosis-06", question => /Только одно устройство/i.test(question.q) && /конкретного порта/i.test(question.why) && /кабел/i.test(question.a[question.correct])],
  ["nat-routing-reasoning-05", question => /SNAT и DNAT/i.test(question.q) && /адрес источника.*адрес назначения/i.test(question.a[question.correct])],
  ["tcp-udp-ports-application-04", question => /минимальная задержка/i.test(question.q) && /^UDP,/i.test(question.a[question.correct])],
  ["http-tls-diagnosis-06", question => /срок действия TLS-сертификата истёк/i.test(question.q) && /системное время/i.test(question.a[question.correct])],
  ["wifi-diagnosis-06", question => /корпоративного Wi-Fi/i.test(question.q) && /VLAN.*ACL.*маршрут/i.test(question.a[question.correct])]
];
const semanticFailures = semanticChecks.filter(([id, check]) => !byQuestionId.has(id) || !check(byQuestionId.get(id))).map(([id]) => id);
if (semanticFailures.length) errors.push("manual semantic regression checks failed: " + semanticFailures.join(", "));

// Reproduce the app's deterministic answer-option normalization without changing answer meaning.
questions.forEach((q, index) => {
  const target = index % 4;
  if (!Array.isArray(q.a) || q.a.length !== 4 || !Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) return;
  const options = [...q.a];
  const correctOption = options.splice(q.correct, 1)[0];
  options.splice(target, 0, correctOption);
  q.a = options;
  q.correct = target;
  positionCounts[target]++;
});

// Detect close paraphrase duplicates, not just exact string matches.
const tokens = (value) => new Set(String(value).toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9 ]/gi, " ").split(/\s+/).filter(word => word.length > 2));
for (let i = 0; i < questions.length; i++) {
  const a = tokens(questions[i].q);
  if (a.size < 5) continue;
  for (let j = i + 1; j < questions.length; j++) {
    const b = tokens(questions[j].q);
    if (b.size < 5) continue;
    let intersection = 0;
    for (const word of a) if (b.has(word)) intersection++;
    const similarity = intersection / (a.size + b.size - intersection);
    if (similarity >= 0.78) errors.push(`possible near-duplicate (${similarity.toFixed(2)}): ${questions[i].lessonId}/${questions[i].id} <> ${questions[j].lessonId}/${questions[j].id}`);
  }
}
if (Math.max(...Object.values(positionCounts)) - Math.min(...Object.values(positionCounts)) > 1) errors.push("correct-answer positions are not balanced");

if (errors.length) fail(errors.join("\n"));
console.log("QUESTION BANK QUALITY GATE: PASS");
console.log(JSON.stringify({
  lessons: lessonIds.length,
  questions: questions.length,
  perLesson: 8,
  types: typeCounts,
  difficulty: difficultyCounts,
  correctAnswerPositions: positionCounts,
  competencyMappings: questions.length,
  orphanBankIds,
  answerTextPreservedDuringNormalization: true,
  manualSemanticRegressionChecks: semanticChecks.length,
  manualSemanticRegressionFailures: semanticFailures,
  exactDuplicatePrompts: 0,
  nearDuplicateThreshold: 0.78
}, null, 2));
