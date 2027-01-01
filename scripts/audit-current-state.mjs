#!/usr/bin/env node
import fs from "node:fs";
import vm from "node:vm";

const read = path => fs.readFileSync(path, "utf8");
const fail = message => { console.error("CURRENT STATE AUDIT: FAIL"); console.error(message); process.exit(1); };

function extractObject(source, declaration) {
  const marker = new RegExp("const\\s+" + declaration + "\\s*=");
  const match = marker.exec(source);
  if (!match) fail("Missing declaration: " + declaration);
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
    if (ch === "'" || ch === '"' || ch === "\x60") { quote = ch; continue; }
    if (ch === "{" || ch === "[") { depth++; begun = true; }
    else if (ch === "}" || ch === "]") {
      depth--;
      if (begun && depth === 0) {
        try { return vm.runInNewContext("(" + source.slice(from, i + 1) + ")"); }
        catch (error) { fail("Cannot parse " + declaration + ": " + error.message); }
      }
    }
  }
  fail("Unclosed declaration: " + declaration);
}

function extractAssignedObjects(source, targetName) {
  const marker = "Object.assign(" + targetName + ",";
  const assigned = [];
  let cursor = 0;
  while ((cursor = source.indexOf(marker, cursor)) >= 0) {
    const from = cursor + marker.length;
    let depth = 0, quote = null, escaped = false, lineComment = false, blockComment = false, begun = false;
    for (let i = from; i < source.length; i++) {
      const ch = source[i], next = source[i + 1];
      if (lineComment) { if (ch === "\n") lineComment = false; continue; }
      if (blockComment) { if (ch === "*" && next === "/") { blockComment = false; i++; } continue; }
      if (quote) { if (escaped) escaped = false; else if (ch === "\\") escaped = true; else if (ch === quote) quote = null; continue; }
      if (ch === "/" && next === "/") { lineComment = true; i++; continue; }
      if (ch === "/" && next === "*") { blockComment = true; i++; continue; }
      if (ch === "\"" || ch === "'") { quote = ch; continue; }
      if (ch === "{" || ch === "[") { depth++; begun = true; }
      else if (ch === "}" || ch === "]") { depth--; if (begun && depth === 0) { try { assigned.push(vm.runInNewContext("(" + source.slice(from, i + 1) + ")")); } catch (error) { fail("Cannot parse Object.assign(" + targetName + "): " + error.message); } cursor = i + 1; break; } }
    }
  }
  return assigned;
}

const app = read("app.js");
const expansionSource = read("question-expansion.js");
const deep = read("deep-theory.js");
const architecture = read("architecture-theory.js");
const visualCore = read("visual-learning-core.js");
const platformSource = read("lab-platforms.js");
const catalogSource = read("lab-catalog.js");
const indexHtml = read("index.html");
const styles = read("styles.css");
const serviceWorker = read("sw.js");

const courses = extractObject(app, "courses");
const quizzes = extractObject(app, "quizzes");
const extras = extractObject(app, "extraQuestionBank");
for (const patch of extractAssignedObjects(app, "extraQuestionBank")) Object.assign(extras, patch);
const competencies = extractObject(app, "lessonCompetencies");
const networkPractice = extractObject(app, "networkPractice");
const expansionMatch = expansionSource.match(/window\.CA_QUESTION_EXPANSION\s*=\s*([\s\S]*?)\s*;?\s*$/);
if (!expansionMatch) fail("Missing CA_QUESTION_EXPANSION");
let expansion;
try { expansion = JSON.parse(expansionMatch[1]); }
catch (error) { fail("Question expansion JSON is invalid: " + error.message); }

const lessons = courses.flatMap(course => (course.lessons || []).map(lesson => ({ ...lesson, courseId: course.id, courseTitle: course.title })));
const lessonIds = lessons.map(lesson => lesson.id);
const uniqueLessonIds = new Set(lessonIds);
const duplicateLessonIds = lessonIds.filter((id, index) => lessonIds.indexOf(id) !== index);
if (lessons.length !== 100 || uniqueLessonIds.size !== 100 || duplicateLessonIds.length) {
  fail("Lesson structure mismatch: total=" + lessons.length + ", unique=" + uniqueLessonIds.size + ", duplicate IDs=" + duplicateLessonIds.join(","));
}

const shuffleQuestionOptionsSource=extractFunction(app,"function shuffleQuestionOptions(question){");
const localAssessmentSelectorSource=extractFunction(app,"function selectAssessmentQuestions(lessonId,mode=\"standard\"){");
const cumulativeAssessmentSelectorSource=extractFunction(app,"function selectQuestionsAcrossLessons(lessonIds,scope=\"cumulative\"){");
if(!localAssessmentSelectorSource.includes(".map(item=>shuffleQuestionOptions(item.question))"))fail("Lesson standard/review/due assessment bypasses option randomization.");
if(!cumulativeAssessmentSelectorSource.includes("chosen.push(shuffleQuestionOptions(question))"))fail("Cumulative/due-all assessment bypasses option randomization.");
const activeQuizRunAssignments=(app.match(/state\.quizRun\s*=\s*(?!\[\])[^;]+/g)||[]);
const permittedQuizRunAssignments=activeQuizRunAssignments.filter(line=>/state\.quizRun\s*=\s*(?:selectAssessmentQuestions\(state\.lesson,mode\)|selectCumulativeQuestions\(\)|selectDueCumulativeQuestions\(\))/.test(line));
if(activeQuizRunAssignments.length!==4||permittedQuizRunAssignments.length!==4)fail("A quiz mode assigns quizRun outside the two randomized selection pipelines: "+activeQuizRunAssignments.join(" | "));
const deterministicShuffle=vm.runInNewContext("("+shuffleQuestionOptionsSource+")",{Math:{random:()=>0,floor:Math.floor}},{timeout:1000});
const shuffleProbe={q:"probe",a:["correct answer","option B","option C","option D"],correct:0};
const shuffledProbe=deterministicShuffle(shuffleProbe);
if(shuffledProbe.a.length!==4||new Set(shuffledProbe.a).size!==4||shuffledProbe.a.indexOf("correct answer")!==shuffledProbe.correct||shuffledProbe.a.every((value,index)=>value===shuffleProbe.a[index]))fail("Option shuffle failed to reorder choices while preserving the correct answer mapping.");
const socIrLessonIds=["soc-workflow","soc-telemetry-logs","soc-siem-search","soc-attack-detection","ir-lifecycle","ir-containment-recovery","ir-evidence","ir-reporting"];
const socIrBaseQuestions=socIrLessonIds.filter(id=>quizzes[id]).length;
const socIrExpansionQuestions=socIrLessonIds.reduce((sum,id)=>sum+(expansion[id]||[]).length,0);
const socIrFirstCorrectBase=socIrLessonIds.filter(id=>quizzes[id]?.correct===0);
const socIrFirstCorrectExpansion=socIrLessonIds.flatMap(id=>(expansion[id]||[]).filter(question=>question.correct===0).map(question=>question.id));
if(socIrBaseQuestions!==8||socIrExpansionQuestions!==63||socIrFirstCorrectBase.length||socIrFirstCorrectExpansion.length)fail("SOC/IR source answer positions: base="+socIrBaseQuestions+", expansion="+socIrExpansionQuestions+", first-position correct="+(socIrFirstCorrectBase.length+socIrFirstCorrectExpansion.length));
const errorRecoverySource=extractFunction(app,"function errorRecoveryForQuestion(question){");
const errorRecoveryRenderer=vm.runInNewContext("("+errorRecoverySource+")",{escapeHtml:value=>String(value)},{timeout:1000});
const errorRecoveryProbes=[{type:"knowledge",expected:"concept",step:"Теория"},{type:"application",expected:"procedure",step:"Тренировка шага"},{type:"diagnosis",expected:"procedure",step:"Тренировка шага"},{type:"reasoning",expected:"attention",step:"Задача на внимательность"}].map(item=>({item,html:errorRecoveryRenderer({type:item.type})}));
if(errorRecoveryProbes.some(({item,html})=>!html.includes('data-error-class="'+item.expected+'"')||!html.includes(item.step)))fail("Wrong-answer recovery mapping is incomplete.");
if(!app.includes('state.quizChoice!==q.correct&&state.quizChoice!==q.a.length?errorRecoveryForQuestion(q):""')||!app.includes('response?.outcome==="wrong"?errorRecoveryForQuestion(item):""'))fail("Wrong-answer recovery is not rendered in lesson and cumulative assessments.");
const quizRandomizationCoverage={localModes:["standard","review-errors","review-due"],cumulativeModes:["exam","restart-cumulative"],scheduledCumulativeModes:["review-due-all"],activePipelines:2,activeQuizRunAssignments:activeQuizRunAssignments.length,diagnosticChoiceShuffle:"verified separately against all scenario steps",structuredPractice:"free-response; no multiple-choice answer positions",socIrSourceData:{lessons:socIrLessonIds.length,questions:socIrBaseQuestions+socIrExpansionQuestions,correctAnswerFirstPositions:0},deterministicShuffle:"PASS"};
const seniorLessonIds=["soc-workflow","soc-telemetry-logs","soc-siem-search","soc-attack-detection","ir-lifecycle","ir-containment-recovery","ir-evidence","ir-reporting","dfir-filesystems","dfir-disk-images","dfir-memory-network","dfir-analysis-report"];
const seniorSourceQuestions=seniorLessonIds.flatMap(id=>[...(quizzes[id]?[{...quizzes[id],type:"knowledge"}]:[]),...(extras[id]||[]).map(question=>({...question,type:question.type||"knowledge"})),...(expansion[id]||[]).map(question=>({...question,type:question.type||"knowledge"}))]);
const seniorScenarioQuestions=seniorSourceQuestions.filter(question=>["application","reasoning","diagnosis"].includes(question.type));
const seniorInsufficientCorrect=seniorScenarioQuestions.filter(question=>/недостаточно данных/i.test(question.a?.[question.correct]||""));
const seniorInsufficientMinimum=Math.ceil(seniorScenarioQuestions.length/5);
const progressRendererForInsufficient=extractFunction(app,"function renderProgress(){");
const insufficientOutcomeTracked=app.includes('insufficientCorrect?"insufficient":')&&app.includes('outcome==="insufficient"')&&progressRendererForInsufficient.includes('const questionInsufficient=questionAttempts.filter(x=>x.outcome==="insufficient").length')&&progressRendererForInsufficient.includes("«Недостаточно данных» — верно");
if(seniorScenarioQuestions.length!==82||seniorInsufficientCorrect.length<seniorInsufficientMinimum||!insufficientOutcomeTracked)fail("Insufficient-data coverage/statistics mismatch: scenario="+seniorScenarioQuestions.length+", correct="+seniorInsufficientCorrect.length+", minimum="+seniorInsufficientMinimum+", separateCategory="+insufficientOutcomeTracked);
const insufficientDataCoverage={seniorLessons:seniorLessonIds.length,scenarioQuestions:seniorScenarioQuestions.length,correctInsufficientData:seniorInsufficientCorrect.length,minimumRequired:seniorInsufficientMinimum,percentage:Number((seniorInsufficientCorrect.length/seniorScenarioQuestions.length*100).toFixed(2)),separateStatisticsCategory:insufficientOutcomeTracked};

const learningOutcomeIds = lessons.filter(lesson => Array.isArray(lesson.outcomes) && lesson.outcomes.length).map(lesson => lesson.id);
const learningOutcomes = Object.fromEntries(lessons.map(lesson => [lesson.id, lesson]));
const invalidLearningOutcomes = lessons.filter(lesson => !Array.isArray(lesson.outcomes) || lesson.outcomes.length !== 4 || typeof lesson.evidence !== "string" || lesson.evidence.length < 40).map(lesson => lesson.id);
if (learningOutcomeIds.length !== 100 || invalidLearningOutcomes.length) fail("Embedded learning outcomes coverage/quality mismatch: count=" + learningOutcomeIds.length + ", invalid=" + invalidLearningOutcomes.join(","));


const allLearningOutcomeTexts=lessons.flatMap(lesson=>(lesson.outcomes||[]).map((outcome,index)=>({lessonId:lesson.id,index,text:outcome})));
const normalizeLearningOutcome=value=>String(value||"").toLocaleLowerCase("ru").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const normalizedLessonEvidence=lessons.map(lesson=>normalizeLearningOutcome(lesson.evidence||""));
const duplicateLessonEvidence=[...new Set(normalizedLessonEvidence.filter((value,index)=>normalizedLessonEvidence.indexOf(value)!==index))];
if(normalizedLessonEvidence.length!==100||normalizedLessonEvidence.some(value=>!value)||duplicateLessonEvidence.length)fail("Lesson-specific evidence quality mismatch: total="+normalizedLessonEvidence.length+", empty="+normalizedLessonEvidence.filter(value=>!value).length+", duplicateAcrossLessons="+duplicateLessonEvidence.length);
const normalizedLearningOutcomeTexts=allLearningOutcomeTexts.map(item=>normalizeLearningOutcome(item.text));
const duplicateLearningOutcomes=[...new Set(normalizedLearningOutcomeTexts.filter((value,index)=>normalizedLearningOutcomeTexts.indexOf(value)!==index))];
const malformedLearningOutcomeTexts=allLearningOutcomeTexts.filter(item=>typeof item.text!=="string"||item.text.trim().length<45);
const repeatedOutcomesWithinLesson=lessons.filter(lesson=>new Set((lesson.outcomes||[]).map(normalizeLearningOutcome)).size!==(lesson.outcomes||[]).length).map(lesson=>lesson.id);
if(allLearningOutcomeTexts.length!==400||duplicateLearningOutcomes.length||malformedLearningOutcomeTexts.length||repeatedOutcomesWithinLesson.length)fail("Learning outcome content quality mismatch: total="+allLearningOutcomeTexts.length+", duplicate="+duplicateLearningOutcomes.length+", shortOrMalformed="+malformedLearningOutcomeTexts.length+", repeatedWithinLesson="+repeatedOutcomesWithinLesson.join(","));
const allMasteryLookFors=lessons.flatMap(lesson=>(lesson.mastery||[]).map(item=>({lessonId:lesson.id,id:item.id,text:item.lookFor})));
const malformedMasteryLookFors=allMasteryLookFors.filter(item=>typeof item.text!=="string"||item.text.trim().length<45);
const repeatedMasteryLookFors=lessons.filter(lesson=>new Set((lesson.mastery||[]).map(item=>normalizeLearningOutcome(item.lookFor))).size!==(lesson.mastery||[]).length).map(lesson=>lesson.id);
const normalizedMasteryEvidence=allMasteryLookFors.map(item=>normalizeLearningOutcome(item.text));
const duplicateMasteryEvidence=[...new Set(normalizedMasteryEvidence.filter((value,index)=>normalizedMasteryEvidence.indexOf(value)!==index))];
if(allMasteryLookFors.length!==400||malformedMasteryLookFors.length||repeatedMasteryLookFors.length||duplicateMasteryEvidence.length)fail("Mastery criterion evidence quality mismatch: total="+allMasteryLookFors.length+", shortOrMalformed="+malformedMasteryLookFors.length+", repeatedWithinLesson="+repeatedMasteryLookFors.join(",")+", duplicateAcrossLessons="+duplicateMasteryEvidence.length);

const invalidMasteryRubrics = lessons.filter(lesson => {
 const criteria = lesson.mastery;
 return !Array.isArray(criteria) || criteria.length !== 4 || criteria.some(item => !item || typeof item.id !== "string" || !item.id || typeof item.title !== "string" || item.title.length < 3 || typeof item.lookFor !== "string" || item.lookFor.length < 35) || new Set((criteria || []).map(item => item.id)).size !== 4;
}).map(lesson => lesson.id);
if (invalidMasteryRubrics.length) fail("Embedded mastery rubric coverage/quality mismatch: " + invalidMasteryRubrics.join(","));
if (indexHtml.includes("learning-outcomes.js")) fail("Parallel learning-outcomes.js registry is still loaded by index.html.");
const requiredSocIrOutcomes = ["soc-workflow","soc-telemetry-logs","soc-siem-search","soc-attack-detection","ir-lifecycle","ir-containment-recovery","ir-evidence","ir-reporting"];
const socIrOutcomeContracts = requiredSocIrOutcomes.every(id => learningOutcomes[id] && learningOutcomes[id].outcomes.length === 4 && learningOutcomes[id].evidence.length >= 40 && learningOutcomes[id].mastery.length === 4);
if (!socIrOutcomeContracts) fail("SOC/IR competency outcomes and mastery rubric coverage is incomplete.");
const requiredWindowsScriptingOutcomes = ["win-architecture","win-identity-acl","win-process-services","win-event-logs","win-active-directory","win-kerberos","win-ldap-identity","win-group-policy","script-shell-basics","script-powershell","script-python-security","script-git-api"];
const windowsScriptingOutcomeContracts = requiredWindowsScriptingOutcomes.every(id => learningOutcomes[id] && learningOutcomes[id].outcomes.length === 4 && learningOutcomes[id].evidence.length >= 40 && learningOutcomes[id].mastery.length === 4);
if (!windowsScriptingOutcomeContracts) fail("Windows Enterprise/Scripting competency outcomes and mastery rubric coverage is incomplete.");
const requiredLinuxNetworkOutcomes = ["lnet-interface","lsec-users","lsec-ssh","nsec-basics","nsec-firewall","nsec-segmentation","nsec-wireshark","nsec-tcp","nsec-dns","nsec-vpn","nsec-threats","sec-risk"];
const linuxNetworkOutcomeContracts = requiredLinuxNetworkOutcomes.every(id => learningOutcomes[id] && learningOutcomes[id].outcomes.length === 4 && learningOutcomes[id].evidence.length >= 40 && learningOutcomes[id].mastery.length === 4);
if (!linuxNetworkOutcomeContracts) fail("Linux/Network Security competency outcomes and mastery rubric coverage is incomplete.");
const requiredCloudGovernanceOutcomes = ["sec-controls","sec-iam","sec-crypto","sec-data","sec-vuln","sec-cloud","sec-governance","cloud-devsecops","cloud-shared-responsibility","cloud-iam-secrets","cloud-network-logging"];
const cloudGovernanceOutcomeContracts = requiredCloudGovernanceOutcomes.every(id => learningOutcomes[id] && learningOutcomes[id].outcomes.length === 4 && learningOutcomes[id].evidence.length >= 40 && learningOutcomes[id].mastery.length === 4);
if (!cloudGovernanceOutcomeContracts) fail("Cloud Security/Governance competency outcomes and mastery rubric coverage is incomplete.");
const requiredFoundationLinuxOutcomes = ["intro","computer","os","arch-ip-subnet","arch-dhcp-dns-nat","arch-tcp-udp-ports","arch-http-tls","arch-routing-wifi","lnet-route","lnet-dns","lnet-connectivity","lnet-sockets"];
const foundationLinuxOutcomeContracts = requiredFoundationLinuxOutcomes.every(id => learningOutcomes[id] && learningOutcomes[id].outcomes.length === 4 && learningOutcomes[id].evidence.length >= 40 && learningOutcomes[id].mastery.length === 4);
if (!foundationLinuxOutcomeContracts) fail("Foundation/Architecture/Linux competency outcomes and mastery rubric coverage is incomplete.");
const requiredRemainingLinuxOutcomes = ["lnet-path","lnet-http","lnet-troubleshoot","lsec-mindset","lsec-permissions","lsec-sudo","lsec-updates","lsec-services","lsec-logs"];
const remainingLinuxOutcomeContracts = requiredRemainingLinuxOutcomes.every(id => learningOutcomes[id] && learningOutcomes[id].outcomes.length === 4 && learningOutcomes[id].evidence.length >= 40 && learningOutcomes[id].mastery.length === 4);
if (!remainingLinuxOutcomeContracts) fail("Remaining Linux lesson competency outcomes and mastery rubric coverage is incomplete.");



const structuredPractice = new Map(lessons.filter(lesson => Array.isArray(lesson.practice)).map(lesson => [lesson.id, lesson.practice]));
for (const [lessonId, cases] of Object.entries(networkPractice || {})) {
  if (!uniqueLessonIds.has(lessonId)) fail("Practice references unknown lesson: " + lessonId);
  if (structuredPractice.has(lessonId)) fail("Duplicate structured practice source for lesson: " + lessonId);
  structuredPractice.set(lessonId, cases);
}
const seniorPracticeLessonIds=["soc-workflow","soc-telemetry-logs","soc-siem-search","soc-attack-detection","ir-lifecycle","ir-containment-recovery","ir-evidence","ir-reporting"];
const seniorPracticeRecords=seniorPracticeLessonIds.flatMap(id=>(structuredPractice.get(id)||[]).map((item,index)=>({lessonId:id,index,item})));
const seniorPracticeRecordsComplete=seniorPracticeRecords.length===17&&seniorPracticeRecords.every(({item})=>item.length===6&&item[4].trim().length>=40&&item[5].trim().length>=40);
if(!seniorPracticeRecordsComplete)fail("SOC/IR practice expected-result and acceptance-criteria coverage mismatch: cases="+seniorPracticeRecords.length);
const lessonsWithoutStructuredPractice = lessons.filter(lesson => !structuredPractice.has(lesson.id));
const structuredPracticeCoverageByCourse = courses.map(course => ({ course: course.title, withCases: (course.lessons || []).filter(lesson => structuredPractice.has(lesson.id)).length, withoutCases: (course.lessons || []).filter(lesson => !structuredPractice.has(lesson.id)).length }));
const malformedPracticeCases = [...structuredPractice.entries()].flatMap(([lessonId, cases]) =>
  (!Array.isArray(cases) ? [{ lessonId, issue: "practice is not an array" }] : cases.flatMap((item, index) =>
    (!Array.isArray(item) || ![4,6].includes(item.length) || item.some(value => typeof value !== "string" || !value.trim())
      ? [{ lessonId, index, issue: "expected four non-empty string fields" }] : []))));
if (malformedPracticeCases.length) fail("Malformed structured practice: " + JSON.stringify(malformedPracticeCases.slice(0, 10)));
const practiceCaseRecords = [...structuredPractice.entries()].flatMap(([lessonId, cases]) => cases.map((item, index) => ({ lessonId, index, title: item[0], prompt: item[1], answer: item[2], hint: item[3], expectedResult: item[4]||"", acceptanceCriteria: item[5]||"" })));
const allPracticeContent = practiceCaseRecords.map(item => [item.title, item.prompt, item.answer, item.hint, item.expectedResult, item.acceptanceCriteria].join(" ")).join(" ");
const normalizePracticePrompt = value => String(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const normalizedPracticePrompts = practiceCaseRecords.map(item => normalizePracticePrompt(item.prompt));
const duplicatePracticePrompts = [...new Set(normalizedPracticePrompts.filter((prompt, index) => normalizedPracticePrompts.indexOf(prompt) !== index))];
const genericPracticeCases = practiceCaseRecords.filter(item => /в учебном сценарии обнаружен|какой принцип наиболее точно описывает|что нужно сделать в такой ситуации без дополнительного контекста/i.test(item.prompt));
const shortPracticeCases = practiceCaseRecords.filter(item => item.prompt.trim().length < 25 || item.answer.trim().length < 35 || item.hint.trim().length < 12);
const cloudPracticeContracts = [
  ["cloud-shared-responsibility", "SaaS: публичная ссылка на внутренний документ", ["tenant", "audit logs", "sharing defaults", "поставщик"]],
  ["cloud-shared-responsibility", "PaaS: сбой доступа из-за customer-managed key", ["customer-managed encryption key", "key policy", "CMK", "доступность данных"]],
  ["cloud-iam-secrets", "OIDC federation: token audience не совпадает", ["issuer", "audience", "subject claims", "trust policy"]],
  ["cloud-iam-secrets", "Эффективные IAM-права шире identity policy", ["resource-based policy", "session policy", "permissions boundary", "positive/negative authorization tests"]],
  ["cloud-network-logging", "Egress к metadata endpoint", ["metadata endpoint", "link-local", "CNI", "workload credentials"]],
  ["cloud-network-logging", "Flow log: ACCEPT, но приложение недоступно", ["asymmetric routing", "listener/target health", "TLS handshake", "application logs"]],
  ["cloud-devsecops", "Fork pull request запускает privileged workflow", ["fork pull request", "read-only token", "production secrets", "ephemeral runners"]],
  ["cloud-devsecops", "Проверенный image digest не совпадает с deployed digest", ["immutable digest", "provenance", "runtime imageID", "admission/deployment gate"]],
  ["cloud-devsecops", "IaC plan открывает публичный ingress", ["IaC plan", "state drift", "private test path", "policy gate"]]
].map(([lessonId, title, terms]) => {
  const item = practiceCaseRecords.find(record => record.lessonId === lessonId && record.title === title);
  const text = item ? [item.prompt, item.answer, item.hint].join(" ") : "";
  return [lessonId + ": " + title, Boolean(item) && terms.every(term => text.toLowerCase().includes(term.toLowerCase()))];
});

const socIrPracticeContracts = [
 ["soc-workflow","Эскалация по неполному сигналу",["VPN-телеметрии","передать L2","нерешённого риска"]],
 ["soc-telemetry-logs","Оценка пробела в источнике",["ingestion time","telemetry gap","heartbeat"]],
 ["soc-siem-search","Корреляция при рассинхронизации времени",["event time","ingestion time","смещение"]],
 ["soc-attack-detection","Проверка качества детекта",["false positives","false negatives","regression test"]],
 ["ir-lifecycle","Оценка severity при неполном scope",["предварительную severity","неизвестный scope","пересмотреть severity"]],
 ["ir-containment-recovery","Выбор между изоляцией и ограничением",["containment","rollback","incident lead"]],
 ["ir-evidence","Летучие данные и порядок сбора",["volatile artifacts","acquisition","хеш"]],
 ["ir-reporting","Рекомендации после инцидента",["корректирующее действие","измеримый критерий","остаточный риск"]]
].map(([lessonId,title,terms])=>{
 const item=practiceCaseRecords.find(record=>record.lessonId===lessonId&&record.title===title);
 const body=item?[item.prompt,item.answer,item.hint].join(" "):"";
 return [lessonId+": "+title,Boolean(item)&&terms.every(term=>body.toLowerCase().includes(term.toLowerCase()))];
});
const failedSocIrPracticeContracts=socIrPracticeContracts.filter(([,passed])=>!passed).map(([name])=>name);
if(socIrPracticeContracts.length!==8||failedSocIrPracticeContracts.length)fail("SOC/IR practice contracts failed: "+failedSocIrPracticeContracts.join("; "));

const dfirPracticeContracts=[
 ["dfir-filesystems","Корреляция NTFS, USN и Prefetch",["file reference","Prefetch","identity/session evidence"]],
 ["dfir-disk-images","Проверка acquisition с read errors",["acquisition log","диапазоны секторов","полноту чтения"]],
 ["dfir-memory-network","Порядок volatile acquisition",["volatile сведения","UTC-время","live acquisition"]],
 ["dfir-analysis-report","Альтернативные объяснения артефакта",["Zone.Identifier","Prefetch/Amcache","не объявлять execution"]]
].map(([lessonId,title,terms])=>{
 const item=practiceCaseRecords.find(record=>record.lessonId===lessonId&&record.title===title);
 const body=item?[item.prompt,item.answer,item.hint].join(" "):"";
 return [lessonId+": "+title,Boolean(item)&&terms.every(term=>body.toLowerCase().includes(term.toLowerCase()))];
});
const failedDfirPracticeContracts=dfirPracticeContracts.filter(([,passed])=>!passed).map(([name])=>name);
if(dfirPracticeContracts.length!==4||failedDfirPracticeContracts.length)fail("DFIR practice contracts failed: "+failedDfirPracticeContracts.join("; "));

const windowsPracticeContracts=[
 ["win-event-logs","Sysmon и Security: расхождение process telemetry",["Sysmon Event ID 1","Security Event 4688","telemetry gap"]],
 ["win-kerberos","Аномальный объём service ticket requests",["4769","RC4","не самостоятельное доказательство"]],
 ["win-group-policy","Конфликт GPO и loopback processing",["Merge","Replace","gpresult"]],
 ["win-active-directory","Расхождение состояния объектов между контроллерами домена",["repadmin /replsummary","repadmin /showrepl","access token"]]
].map(([lessonId,title,terms])=>{
 const item=practiceCaseRecords.find(record=>record.lessonId===lessonId&&record.title===title);
 const body=item?[item.prompt,item.answer,item.hint].join(" "):"";
 return [lessonId+": "+title,Boolean(item)&&terms.every(term=>body.toLowerCase().includes(term.toLowerCase()))];
});
const failedWindowsPracticeContracts=windowsPracticeContracts.filter(([,passed])=>!passed).map(([name])=>name);
if(windowsPracticeContracts.length!==4||failedWindowsPracticeContracts.length)fail("Windows Enterprise practice contracts failed: "+failedWindowsPracticeContracts.join("; "));

const windowsSecurityPracticeContracts=[
 ["win-architecture","BitLocker recovery после изменения firmware",["BitLocker recovery","TPM","Не очищать TPM"]],
 ["win-identity-acl","Локальный администратор через вложенную группу",["access token","вложенное членство","UAC"]],
 ["win-process-services","Подозрительная цепочка parent-child процессов",["process tree","baseline","не завершать процессы"]],
 ["win-ldap-identity","LDAPS certificate name mismatch",["SAN/CN","trust chain","LDAP bind"]]
].map(([lessonId,title,terms])=>{
 const item=practiceCaseRecords.find(record=>record.lessonId===lessonId&&record.title===title);
 const body=item?[item.prompt,item.answer,item.hint].join(" "):"";
 return [lessonId+": "+title,Boolean(item)&&terms.every(term=>body.toLowerCase().includes(term.toLowerCase()))];
});
const failedWindowsSecurityPracticeContracts=windowsSecurityPracticeContracts.filter(([,passed])=>!passed).map(([name])=>name);
if(windowsSecurityPracticeContracts.length!==4||failedWindowsSecurityPracticeContracts.length)fail("Windows security practice contracts failed: "+failedWindowsSecurityPracticeContracts.join("; "));

const powershellLoggingCase=practiceCaseRecords.find(record=>record.lessonId==="win-event-logs"&&record.title==="PowerShell Script Block Logging: неполная телеметрия");
const powershellLoggingBody=powershellLoggingCase?[powershellLoggingCase.prompt,powershellLoggingCase.answer,powershellLoggingCase.hint].join(" "):"";
const powershellLoggingContract=Boolean(powershellLoggingCase)&&["4104","4103","retention","не трактовать отсутствие события"].every(term=>powershellLoggingBody.toLowerCase().includes(term.toLowerCase()));
if(!powershellLoggingContract)fail("PowerShell logging coverage practice contract failed.");

const defenderDetectionContracts=[
 ["Defender detection: событие есть, действие неясно",["1116","1117","Get-MpComputerStatus","не гарантирует"]],
 ["ASR rule: block против audit",["1121","1122","rule GUID","Audit-событие"]]
].map(([title,terms])=>{
 const item=practiceCaseRecords.find(record=>record.lessonId==="win-event-logs"&&record.title===title);
 const body=item?[item.prompt,item.answer,item.hint].join(" "):"";
 return [title,Boolean(item)&&terms.every(term=>body.toLowerCase().includes(term.toLowerCase()))];
});
const failedDefenderDetectionContracts=defenderDetectionContracts.filter(([,passed])=>!passed).map(([name])=>name);
if(defenderDetectionContracts.length!==2||failedDefenderDetectionContracts.length)fail("Defender/ASR detection practice contracts failed: "+failedDefenderDetectionContracts.join("; "));

const integratedEndpointCase=practiceCaseRecords.find(record=>record.lessonId==="win-process-services"&&record.title==="Сквозное расследование: Defender + Sysmon + процесс");
const integratedEndpointBody=integratedEndpointCase?[integratedEndpointCase.prompt,integratedEndpointCase.answer,integratedEndpointCase.hint].join(" "):"";
const integratedEndpointContract=Boolean(integratedEndpointCase)&&["1116","1117","Event ID 1","Event ID 3","ProcessGuid","ParentProcessGuid","UTC","forwarder","containment"].every(term=>integratedEndpointBody.toLowerCase().includes(term.toLowerCase()));
if(!integratedEndpointContract)fail("Integrated Defender/Sysmon endpoint investigation contract failed.");

const socScopeCase=practiceCaseRecords.find(record=>record.lessonId==="soc-workflow"&&record.title==="SOC: оценка scope и приоритета endpoint alert");
const socScopeBody=socScopeCase?[socScopeCase.prompt,socScopeCase.answer,socScopeCase.hint].join(" "):"";
const socScopeContract=Boolean(socScopeCase)&&["CA-WIN-07","CA-WIN-12","ProcessGuid","impact","confidence","evidence gaps","L2"].every(term=>socScopeBody.toLowerCase().includes(term.toLowerCase()));
if(!socScopeContract)fail("SOC scope and priority practice contract failed.");
const dfirReportCase=practiceCaseRecords.find(record=>record.lessonId==="dfir-analysis-report"&&record.title==="DFIR: временная шкала и аналитический отчёт");
const dfirReportBody=dfirReportCase?[dfirReportCase.prompt,dfirReportCase.answer,dfirReportCase.hint].join(" "):"";
const dfirReportContract=Boolean(dfirReportCase)&&["10:13:58Z","ProcessGuid P-77","CA-WIN-12","chain of custody","confidence","limitations","не подтверждён"].every(term=>dfirReportBody.toLowerCase().includes(term.toLowerCase()));
if(!dfirReportContract)fail("DFIR timeline/report practice contract failed.");







const failedCloudPracticeContracts = cloudPracticeContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (cloudPracticeContracts.length !== 9 || failedCloudPracticeContracts.length) {
  fail("Cloud Security structured practice contracts failed: " + failedCloudPracticeContracts.join("; "));
}


const questionPools = {};
for (const lessonId of uniqueLessonIds) {
  const base = quizzes[lessonId];
  questionPools[lessonId] = [
    ...(base ? [{ ...base, id: lessonId + "-base" }] : []),
    ...(extras[lessonId] || []),
    ...(expansion[lessonId] || [])
  ];
}
const genericQuestionPatterns = [
  /Какой принцип наиболее точно описывает ключевую задачу темы/i,
  /В учебном сценарии обнаружен признак, связанный с темой/i,
  /Какое утверждение о теме .* наиболее точное/i,
  /В отчёте по теме .* чего нельзя утверждать без дополнительных доказательств/i,
  /Какой контроль следует считать основным для снижения риска в теме/i,
  /Что необходимо проверить до того, как считать проблему устранённой в теме/i,
  /Какой вывод является методологически корректным при анализе ситуации по теме/i,
  /Почему предложенный защитный подход важен для темы/i
];
const expandedQuestions = Object.values(expansion).flat();
const genericQuestionIds = expandedQuestions.filter(question => genericQuestionPatterns.some(pattern => pattern.test(question.q || ""))).map(question => question.id);
const repeatedCorrectAnswerLessons = Object.entries(expansion).filter(([, pool]) => pool.length >= 6 && new Set(pool.map(question => question.a?.[question.correct])).size === 1).map(([id]) => id);
const questionCounts = Object.values(questionPools).map(pool => pool.length);
const totalQuestions = questionCounts.reduce((sum, count) => sum + count, 0);
const perLessonDistribution = Object.fromEntries([...new Set(questionCounts)].sort((a, b) => a - b).map(count => [count, questionCounts.filter(value => value === count).length]));
const sourceComposition = { base: Object.values(quizzes).length, mergedExtra: Object.values(extras).reduce((sum, pool) => sum + pool.length, 0), expansion: expandedQuestions.length };
const sourceCorrectPositions = [0, 0, 0, 0];
for (const pool of Object.values(questionPools)) for (const question of pool) if (Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4) sourceCorrectPositions[question.correct]++;
if (sourceCorrectPositions.reduce((sum, count) => sum + count, 0) !== 1115 || Math.max(...sourceCorrectPositions) - Math.min(...sourceCorrectPositions) > 1) fail("Full source bank answer positions are not balanced: " + sourceCorrectPositions.join("/"));
const questionIssues = [];
for (const lesson of lessons) {
  if (!Array.isArray(lesson.sections) || lesson.sections.length < 2) questionIssues.push(lesson.id + ": fewer than two base theory sections");
  const pool = questionPools[lesson.id] || [];
  if (pool.length < 8) questionIssues.push(lesson.id + ": fewer than 8 questions (" + pool.length + ")");
  if (!competencies[lesson.id]) questionIssues.push(lesson.id + ": missing competency mapping");
}
if (totalQuestions !== 1115 || questionIssues.length) fail("Question/lesson structure: " + totalQuestions + " questions; " + questionIssues.slice(0, 20).join("; "));

const normalizeQuestionText = value => String(value || "").toLowerCase().replace(/[^a-zа-яё0-9 ]/gi, " ").replace(/\\s+/g, " ").trim();
const questionTokenSet = value => new Set(normalizeQuestionText(value).split(" ").filter(token => token.length > 2));
const questionSimilarity = (left, right) => {
  const a = questionTokenSet(left), b = questionTokenSet(right);
  let intersection = 0;
  for (const token of a) if (b.has(token)) intersection++;
  return intersection / (a.size + b.size - intersection || 1);
};
const nearDuplicateQuestionPairs = Object.entries(questionPools).flatMap(([lessonId, pool]) => {
  const pairs = [];
  for (let i = 0; i < pool.length; i++) {
    for (let j = i + 1; j < pool.length; j++) {
      const similarity = questionSimilarity(pool[i].q, pool[j].q);
      if (similarity >= 0.48) pairs.push({ lessonId, similarity: Number(similarity.toFixed(2)), questionA: pool[i].q, questionB: pool[j].q });
    }
  }
  return pairs;
}).sort((a, b) => b.similarity - a.similarity);

const deepIds = [...deep.matchAll(/"([a-z0-9-]+)"\s*:\s*"/g)].map(match => match[1]);
const architectureIds = [...architecture.matchAll(/"([a-z0-9-]+)"\s*:\s*\x60/g)].map(match => match[1]);
const theoryIds = new Set([...deepIds, ...architectureIds]);
const theorySandbox = { window: {} };
vm.runInNewContext(deep, theorySandbox, { timeout: 1000 });
vm.runInNewContext(architecture, theorySandbox, { timeout: 1000 });
const theoryBlocks = Object.entries(theorySandbox.window.CA_DEEP_THEORY || {}).map(([id, body]) => ({ id, body: String(body) }));
const curriculumAlignmentContracts = [
  ["arch-hardware", ["CPU", "RAM"]],
  ["arch-binary", ["hex|шестнадцатерич", "byte|байт"]],
  ["arch-network-devices", ["PCIe", "DMA"]],
  ["arch-ethernet-mac", ["DMA", "IOMMU"]],
  ["network-diagnostics", ["DNS", "TCP"]],
  ["network-security", ["VLAN", "firewall"]],
  ["wifi", ["RSSI", "DHCP"]],
  ["web-http-architecture", ["HTTP", "request ID"]],
  ["web-sessions-auth", ["session", "HttpOnly"]],
  ["web-owasp-injection", ["SQL", "SSRF"]],
  ["web-api-security", ["BOLA"]],
  ["vuln-lifecycle", ["CVSS"]],
  ["vuln-recon", ["scope"]],
  ["vuln-validation", ["backport"]],
  ["vuln-pentest-report", ["finding"]],
  ["dfir-filesystems", ["MFT"]],
  ["dfir-memory-network", ["PID"]],
  ["dfir-analysis-report", ["confidence"]],
  ["cloud-shared-responsibility", ["SaaS"]],
  ["cloud-iam-secrets", ["secret"]],
  ["cloud-network-logging", ["flow logs"]]
].map(([lessonId, anchors]) => {
  const lesson = learningOutcomes[lessonId];
  const theoryBody = theoryBlocks.find(item => item.id === lessonId)?.body || "";
  const practiceBody = (structuredPractice.get(lessonId) || []).flat().join(" ");
  const questionBody = (questionPools[lessonId] || []).map(question => [question.q, ...(question.a || [])].join(" ")).join(" ");
  const outcomeBody = [...(lesson?.outcomes || []), lesson?.evidence || ""].join(" ");
  const containsAll = body => anchors.every(anchor => anchor.split("|").some(term => body.toLowerCase().includes(term.toLowerCase())));
  return {
    lessonId,
    anchors,
    theory: containsAll(theoryBody),
    outcomes: containsAll(outcomeBody),
    practice: containsAll(practiceBody),
    questions: containsAll(questionBody)
  };
});
if (curriculumAlignmentContracts.length !== 21) fail("Curriculum alignment contract coverage mismatch: " + curriculumAlignmentContracts.length + "/21");
const requiredScenarioCounts = new Map([["web-http-architecture", 3], ["web-sessions-auth", 3], ["vuln-recon", 3], ["vuln-validation", 3], ["vuln-pentest-report", 3], ["web-api-security", 6], ["web-http-architecture", 6], ["web-owasp-injection", 6]]);
const scenarioCoverage = [...requiredScenarioCounts].map(([lessonId, minimum]) => {
  const lesson = lessons.find(item => item.id === lessonId);
  return { lessonId, minimum, actual: Array.isArray(lesson?.practice) ? lesson.practice.length : 0 };
});
const insufficientScenarioCoverage = scenarioCoverage.filter(item => item.actual < item.minimum);
if (insufficientScenarioCoverage.length) fail("Professional scenario coverage mismatch: " + JSON.stringify(insufficientScenarioCoverage));
const misalignedCurriculumContracts = curriculumAlignmentContracts.filter(item => !item.theory || !item.outcomes || !item.practice || !item.questions);
if (misalignedCurriculumContracts.length) fail("Theory/outcomes/practice/question alignment mismatch: " + JSON.stringify(misalignedCurriculumContracts));

const cloudDevsecopsRenderedBody=theoryBlocks.find(item=>item.id==="cloud-devsecops")?.body||"";
const kubernetesModuleOpen=cloudDevsecopsRenderedBody.indexOf('<details class="deep-optional-module">');
const kubernetesModuleClose=cloudDevsecopsRenderedBody.indexOf("</details>",kubernetesModuleOpen);
const kubernetesModuleBody=kubernetesModuleOpen>=0&&kubernetesModuleClose>kubernetesModuleOpen?cloudDevsecopsRenderedBody.slice(kubernetesModuleOpen,kubernetesModuleClose):"";
const kubernetesOptionalHeadings=["Kubernetes: защита workload и control plane","Kubernetes supply chain: доверие к container images","Kubernetes incident response: расследование и восстановление доверия","Kubernetes control plane и multi-tenancy: границы доверия кластера","Kubernetes Runtime Security: защита ядра, container runtime и worker nodes","Kubernetes Workload Isolation: sandboxed runtimes и запуск недоверенного кода","Kubernetes Multi-Tenant Security: границы арендаторов и защита shared cluster"];
const kubernetesOptionalModuleValid=kubernetesModuleOpen>=0&&kubernetesModuleClose>kubernetesModuleOpen&&kubernetesModuleBody.includes("<summary>Углубление: Kubernetes security")&&kubernetesOptionalHeadings.every(heading=>kubernetesModuleBody.includes(heading))&&kubernetesModuleBody.split("<h3").length-1===7&&cloudDevsecopsRenderedBody.slice(0,kubernetesModuleOpen).length>1000;
if(!kubernetesOptionalModuleValid)fail("Kubernetes optional module mismatch: open="+kubernetesModuleOpen+", close="+kubernetesModuleClose+", missing="+kubernetesOptionalHeadings.filter(heading=>!kubernetesModuleBody.includes(heading)).join("|")+", h3="+(kubernetesModuleBody.split("<h3").length-1)+", summary="+kubernetesModuleBody.includes("<summary>Углубление: Kubernetes security")+", coreLength="+cloudDevsecopsRenderedBody.slice(0,Math.max(0,kubernetesModuleOpen)).length+", bodyLength="+cloudDevsecopsRenderedBody.length+", tail="+cloudDevsecopsRenderedBody.slice(-250));
const theoryMarkers = { headings: theoryBlocks.reduce((sum, item) => sum + (item.body.match(/<h3(?:\s|>)/g) || []).length, 0), codeBlocks: theoryBlocks.reduce((sum, item) => sum + (item.body.match(/<(?:pre|code)(?:\s|>)/g) || []).length, 0), tables: theoryBlocks.reduce((sum, item) => sum + (item.body.match(/<table(?:\s|>)/g) || []).length, 0), diagrams: theoryBlocks.reduce((sum, item) => sum + (item.body.match(/deep-diagram/g) || []).length, 0), summaries: theoryBlocks.reduce((sum, item) => sum + (item.body.includes("deep-summary") ? 1 : 0), 0) };
const staticDeepSummaryCount = (deep.match(/deep-summary/g) || []).length;
if (staticDeepSummaryCount !== 0) fail("Duplicate static learning summaries remain in deep-theory.js: " + staticDeepSummaryCount);
const theoryWithoutCode = theoryBlocks.filter(item => !/<(?:pre|code)(?:\s|>)/.test(item.body)).map(item => item.id);
const requiredCodeExampleLessonIds = ["win-architecture", "win-identity-acl", "win-process-services", "win-active-directory", "win-kerberos", "win-ldap-identity", "win-group-policy", "script-powershell", "script-python-security", "script-git-api", "soc-workflow", "soc-telemetry-logs", "soc-siem-search", "soc-attack-detection", "ir-lifecycle", "ir-containment-recovery", "ir-evidence", "ir-reporting", "web-api-security", "vuln-lifecycle", "vuln-recon", "vuln-validation", "vuln-pentest-report", "dfir-analysis-report", "cloud-shared-responsibility", "cloud-iam-secrets", "cloud-network-logging", "cloud-devsecops", "arch-network-devices", "arch-ethernet-mac", "arch-ip-subnet", "arch-dhcp-dns-nat", "arch-tcp-udp-ports", "arch-http-tls", "arch-routing-wifi"];
const missingRequiredCodeExamples = requiredCodeExampleLessonIds.filter(id => theoryWithoutCode.includes(id));
if (missingRequiredCodeExamples.length) fail("Required Windows/SOC/IR theory examples missing: " + missingRequiredCodeExamples.join(", "));
const miniTerminalInteractionChecks = [
  ["command search input handler", /e\.target\.id===\"mini-terminal-search\"/.test(app)],
  ["command selection handler", /b\.dataset\.terminalPick!==undefined/.test(app)],
  ["allowlisted simulation handler", /b\.dataset\.terminalRun!==undefined/.test(app) && /miniTerminalOutput\(item\.command,item\.description\)/.test(app)],
  ["platform filter handler", /b\.dataset\.terminalPlatform!==undefined/.test(app)],
  ["category filter handler", /b\.dataset\.terminalCategory!==undefined/.test(app)],
  ["challenge answer and check handlers", /b\.dataset\.terminalChallengeAnswer!==undefined/.test(app) && /b\.dataset\.terminalChallengeCheck!==undefined/.test(app)],
  ["history replay and output clear handlers", /b\.dataset\.terminalHistory!==undefined/.test(app) && /b\.dataset\.terminalClear!==undefined/.test(app)],
  ["invalid command is rejected", /Произвольное выполнение отключено/.test(app)]
];
const failedMiniTerminalInteractions = miniTerminalInteractionChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedMiniTerminalInteractions.length) fail("Mini Terminal interaction checks failed: " + failedMiniTerminalInteractions.join(", "));

const mobileAccessibilityChecks = [
  ["active primary navigation tab exposes aria-current=page", /const active=b\.dataset\.tab===state\.tab;[\s\S]{0,180}setAttribute\("aria-current","page"\)/.test(app)],
  ["main navigation has an accessible landmark name", /<nav class="tabbar" aria-label="Основная навигация">/.test(indexHtml)],
  ["main content has a programmatic focus target", /<main id="view" tabindex="-1">/.test(indexHtml)],
  ["quiz answers expose at least 50px touch targets", /\.quiz-option\{[^}]*min-height:50px/.test(styles)],
  ["primary buttons expose at least 46px touch targets", /\.btn\{[^}]*min-height:46px/.test(styles)],
  ["bottom navigation exposes at least 48px touch targets", /\.tab\{[^}]*min-height:48px/.test(styles)],
  ["visible keyboard focus is defined for interactive controls", /:where\(button,a,input,textarea,select,\[tabindex\]\):focus-visible/.test(styles)],
  ["reduced-motion preference is respected", /@media\(prefers-reduced-motion:reduce\)/.test(styles)],
  ["forced-colors mode is supported for learning-map focus", /@media\(forced-colors:active\)/.test(styles)],
  ["viewport supports device safe areas", /viewport-fit=cover/.test(indexHtml) && /env\(safe-area-inset-bottom\)/.test(styles)]
];
const failedMobileAccessibilityChecks = mobileAccessibilityChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedMobileAccessibilityChecks.length) fail("Mobile accessibility checks failed: " + failedMobileAccessibilityChecks.join(", "));

const mobileTouchTargetChecks = [
  ["command search is at least 44px", /\.terminal-search\{[^}]*min-height:44px/.test(styles)],
  ["platform/category filters are at least 44px", /\.terminal-filter,\.terminal-category\{[^}]*min-height:44px/.test(styles)],
  ["command execution button is at least 44px", /\.mini-terminal-input-row \.btn\{[^}]*min-height:44px/.test(styles)],
  ["command cards have a usable touch area", /\.mini-command-chip\{[^}]*min-height:56px/.test(styles)],
  ["command history rows are at least 44px", /\.terminal-history-item\{[^}]*min-height:44px/.test(styles)],
  ["map navigation buttons are at least 44px", /\.learning-map-nav button\{[^}]*min-height:44px/.test(styles)],
  ["map step buttons retain larger touch area", /\.learning-stage\{[^}]*min-height:75px/.test(styles)],
  ["long map labels wrap in narrow columns", /\.learning-stage strong\{[^}]*overflow-wrap:anywhere/.test(styles)],
  ["diagnostic choices retain 48px touch area", /\.diagnostic-choice\{[^}]*min-height:48px/.test(styles)]
];
const failedMobileTouchTargets = mobileTouchTargetChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedMobileTouchTargets.length) fail("Mobile touch target checks failed: " + failedMobileTouchTargets.join(", "));

const visualInteractionChecks = [
  ["step button handler", /b\.dataset\.learningStep!==undefined/.test(app)],
  ["next/previous navigation handler", /b\.dataset\.learningNav!==undefined/.test(app)],
  ["active step and aria state update", /classList\.toggle\("active"/.test(app) && /setAttribute\("aria-pressed"/.test(app)],
  ["step detail update", /learning-step-detail/.test(app)],
  ["counter and progress update", /learning-map-counter/.test(app) && /learning-map-progress span/.test(app)],
  ["navigation boundary controls", /prev\.disabled=index===0/.test(app) && /next\.disabled=index===stepCount-1/.test(app)]
];
const failedVisualInteractionChecks = visualInteractionChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedVisualInteractionChecks.length) fail("Interactive visual map controls missing: " + failedVisualInteractionChecks.join(", "));

const requiredVisualMapDetails = [
  ["dhcp", /DHCPDISCOVER/, /option 50\/54/, /DHCPACK/],
  ["arp", /EtherType 0x0806/, /ff:ff:ff:ff:ff:ff/, /Neighbor cache/],
  ["dns", /NXDOMAIN.*NODATA/, /DNSSEC/, /SERVFAIL/],
  ["nat-routing", /Conntrack state/, /SNAT\/PAT mapping/, /Reverse translation/],
  ["tcp-udp-ports", /TCP connection path/, /SYN-ACK/, /UDP datagram path/, /FIN\/ACK/],
  ["http-tls", /Transport setup/, /HTTP\/3/, /QUIC/, /TLS handshake/, /SAN\/hostname/, /HTTP exchange/]
];
const missingVisualMapDetails = requiredVisualMapDetails.filter(([id, ...patterns]) =>
  !patterns.every(pattern => pattern.test(visualCore))
).map(([id]) => id);
if (missingVisualMapDetails.length) fail("Interactive network map details missing: " + missingVisualMapDetails.join(", "));

const visualIds = [...visualCore.matchAll(/"([^"]+)":\s*\[\s*\[/g)].map(match => match[1]);
const visualSandbox = { window: { CA_DEEP_THEORY: theorySandbox.window.CA_DEEP_THEORY } };
vm.runInNewContext(visualCore, visualSandbox, { timeout: 1000 });
const renderedVisualMaps = Object.entries(visualSandbox.window.CA_DEEP_THEORY || {}).filter(([, html]) => String(html).includes("learning-map-curated"));
const visualStepData = renderedVisualMaps.map(([id, html]) => ({ id, steps: [...String(html).matchAll(/data-step-label="([^"]*)" data-step-detail="([^"]*)"/g)].map(match => ({ label: match[1], detail: match[2] })) }));
const visualStepCounts = visualStepData.map(item => item.steps.length);
const flowDiagramData = renderedVisualMaps.filter(([, html]) => String(html).includes("learning-flow-diagram")).map(([id, html]) => {
  const source = String(html);
  const start = source.indexOf('class="learning-flow-diagram"');
  const end = source.indexOf('class="learning-stage-list"', start);
  const markup = start >= 0 && end > start ? source.slice(start, end) : "";
  return {
    id,
    rows: (markup.match(/data-diagram-step=/g) || []).length,
    actorCount: (markup.match(/class="learning-flow-actor"/g) || []).length,
    messageCount: (markup.match(/class="learning-flow-message"/g) || []).length,
    signature: markup.replace(/\s+/g, " ").trim()
  };
});
const decisionDiagramData = renderedVisualMaps.filter(([, html]) => String(html).includes("learning-decision-diagram")).map(([id, html]) => {
  const source = String(html);
  const start = source.indexOf('class="learning-decision-diagram"');
  const end = source.indexOf('class="learning-stage-list"', start);
  const markup = start >= 0 && end > start ? source.slice(start, end) : "";
  return {
    id,
    rows: (markup.match(/data-diagram-step=/g) || []).length,
    hasYes: /learning-decision-branch yes/.test(markup) && /ДА/.test(markup),
    hasNo: /learning-decision-branch no/.test(markup) && /НЕТ/.test(markup),
    hasQuestion: /ВОПРОС \/ УСЛОВИЕ/.test(markup),
    hasOutcome: /РЕЗУЛЬТАТ/.test(markup),
    signature: markup.replace(/\s+/g, " ").trim()
  };
});
const visualDiagramData = [...flowDiagramData, ...decisionDiagramData];
const diagramSignatures = visualDiagramData.map(item => item.signature);
const duplicateDiagramSignatures = diagramSignatures.filter((signature, index) => diagramSignatures.indexOf(signature) !== index);
const malformedFlowDiagramIds = flowDiagramData.filter(item => item.rows !== 4 || item.actorCount !== 8 || item.messageCount !== 4).map(item => item.id);
const malformedDecisionDiagramIds = decisionDiagramData.filter(item => item.rows !== 4 || !item.hasYes || !item.hasNo || !item.hasQuestion || !item.hasOutcome).map(item => item.id);
const requiredDecisionDiagramIds = ["network-diagnostics","vuln-validation","web-api-security","nsec-dns","ir-containment-recovery","lnet-troubleshoot","vuln-recon","soc-attack-detection","win-identity-acl","sec-iam","sec-crypto","nsec-firewall","cloud-shared-responsibility","dfir-disk-images","web-sessions-auth","arch-routing-wifi","lsec-sudo"];
const missingDecisionDiagramIds = requiredDecisionDiagramIds.filter(id => !decisionDiagramData.some(item => item.id === id));
const malformedDiagramIds = [...malformedFlowDiagramIds, ...malformedDecisionDiagramIds];
const visualDiagramIdSet = new Set(visualDiagramData.map(item => item.id));
const visualMapsWithoutDiagram = visualIds.filter(id => !visualDiagramIdSet.has(id));
const visualMapHtml = id => String(visualSandbox.window.CA_DEEP_THEORY?.[id] || "");
const requiredDiagramTerms = {
  "win-architecture": ["UEFI", "Boot Manager", "OS Loader", "Kernel"],
  "win-identity-acl": ["SID", "DACL", "ACE", "access denied"],
  "linux-permissions": ["UID", "GID", "mode bits", "ACL"],
  "soc-workflow": ["SIEM alert", "Triage", "Case scope", "Escalate"],
  "ir-lifecycle": ["playbook", "Incident analysis", "Contain", "Restore"],
  "cloud-iam-secrets": ["issuer", "audience", "Policy", "Secret manager"],
  "cloud-devsecops": ["SAST", "SCA", "SBOM", "provenance"],
  "dfir-analysis-report": ["Evidence register", "hash", "Timeline", "limitations"],
  "arch-hardware": ["Power supply", "VRM", "PCIe", "trusted boot"],
  "arch-binary": ["Byte / word", "Encoding", "integer", "CPU operation"],
  "arch-ethernet-mac": ["DMA engine", "IOMMU", "MSI-X", "softirq"],
  "arch-ip-subnet": ["Virtual address", "Page tables", "TLB", "Page fault"],
  "arch-dhcp-dns-nat": ["UEFI firmware", "Secure Boot", "OS Loader", "OS startup"],
  "arch-tcp-udp-ports": ["Process", "System call", "Scheduler", "Calling thread"],
  "arch-http-tls": ["Гипервизор", "Гостевая VM", "Namespaces изолируют", "ядро хоста"],
  "arch-routing-wifi": ["virtual NIC", "virtual switch", "isolation boundary", "NAT, bridged"],
  "lnet-interface": ["Link state", "IP configuration", "Routing table", "Next hop"],
  "lnet-route": ["Best route", "longest prefix", "Next hop", "Egress interface"],
  "lnet-dns": ["Stub resolver", "Recursive resolver", "record type", "Application"],
  "lnet-connectivity": ["Default gateway", "Remote network", "DNS resolver", "Service port"],
  "nsec-firewall": ["explicit rule", "state and zone policy", "default policy", "direction"],
  "nsec-segmentation": ["Security zones", "Policy boundary", "Allowed flow", "Telemetry"],
  "nsec-wireshark": ["Capture buffer", "Display filter", "Packet decoder", "Incident context"],
  "sec-iam": ["workload identity", "audience", "Reject the token", "minimum rights"],
  "sec-crypto": ["authenticated encryption", "hash", "MAC", "цифровую подпись"],
  "sec-vuln": ["Asset inventory", "CVE", "Risk triage", "Retest"],
  "sec-cloud": ["Responsibility boundary", "IAM", "Protected data", "Audit logs"],
  "cloud-shared-responsibility": ["selected service model", "provider assurance", "tenant-side configuration", "service model"],
  "cloud-network-logging": ["VPC/VNet", "Route and connectivity", "Traffic enforcement", "Telemetry and detection"],
  "vuln-lifecycle": ["Asset context", "CVE / CWE", "Risk engine", "Retest evidence"],
  "vuln-recon": ["explicitly in scope", "approved discovery", "written authorization", "approved scope"],
  "vuln-validation": ["exact build affected?", "backport and applicability", "Record method", "Confirmed"],
  "vuln-pentest-report": ["Rules of Engagement", "Approved assets", "Minimal proof", "Retest"],
  "dfir-filesystems": ["Metadata", "User / process context", "Normalized timeline", "Corroborated sequence"],
  "dfir-disk-images": ["acquisition hashes", "verified image", "acquisition errors", "chain of custody"],
  "dfir-memory-network": ["Volatile state", "Artifact extraction", "Correlation", "Confidence statement"],
  "win-process-services": ["Service Control Manager", "Service state", "Service identity", "Event telemetry"],
  "win-event-logs": ["Event provider", "Event record", "Event channel", "Timeline"],
  "win-active-directory": ["Directory object", "Domain controller", "KDC", "GPO / audit"],
  "win-kerberos": ["AS-REQ", "AS-REP", "TGS-REQ", "Service ticket"],
  "win-ldap-identity": ["DNS SRV", "LDAPS", "Directory objects", "Directory ACL"],
  "win-group-policy": ["Group Policy Object", "Site / domain / OU", "WMI filter", "Policy result"],
  "script-shell-basics": ["Shell parser", "Argument expansion", "Process", "Exit status / streams"],
  "script-powershell": ["Command resolver", "Pipeline", "Filtered objects", "Output formatter"],
  "script-python-security": ["Untrusted input", "Validation", "Subprocess", "Audit log"],
  "script-git-api": ["Git index", "Commit", "API endpoint", "JSON parser"],
  "soc-telemetry-logs": ["Telemetry event", "Collector", "Normalized event", "SIEM storage"],
  "soc-siem-search": ["SIEM ingestion", "Parser", "Correlation query", "Triage decision"],
  "soc-attack-detection": ["independent telemetry", "Correlate identity", "benign explanations", "confidence"],
  "ir-containment-recovery": ["active harm continuing?", "Contain proportionately", "Remove root cause", "Restore trusted state"],
  "ir-evidence": ["Acquisition record", "Preservation", "Hash verification", "Analysis workspace"],
  "ir-reporting": ["UTC timeline", "Impact assessment", "Findings", "Action register"],
  "intro": ["Активы", "Сценарий угрозы", "Уязвимость", "Остаточный риск"],
  "computer": ["SSD / HDD", "RAM", "CPU", "Аппаратные ресурсы"],
  "os": ["System call / API", "Ядро", "Проверка контекста", "Аудит и изоляция"],
  "network-hardware": ["Physical medium", "NIC", "MAC table", "Router"],
  "ethernet-mac": ["Узел-источник", "MAC-таблица", "Решение коммутатора", "Узел назначения"],
  "linux-navigation": ["Working directory", "Directory entries", "Target object", "Verified target"],
  "arch-network-devices": ["CPU and RAM", "Chipset", "PCIe bus", "Storage and USB"],
  "lsec-permissions": ["UID / GID", "Mode bits", "POSIX ACL", "Target path"],
  "lsec-services": ["Unit file", "systemd manager", "Service state", "Journal"],
  "lsec-ssh": ["SSH client", "host key", "SSH authentication", "Encrypted channel"],
  "sec-risk": ["Business impact", "Vulnerability", "Risk estimate", "Treatment plan"],
  "sec-controls": ["Control requirement", "Control design", "Implementation owner", "Effectiveness review"],
  "sec-data": ["Classification", "Data at rest", "Data in transit", "Lifecycle / disposal"],
  "sec-governance": ["Security objectives", "Control owners", "Risk register", "Improvement plan"],
  "network-basics": ["Source host", "LAN switch", "Default gateway", "Destination server"],
  "osi": ["Application data", "Transport", "Network", "Physical medium"],
  "ipv4": ["Интерфейс", "IPv4 + префикс", "Проверка on-link", "Next hop"],
  "wifi": ["Access point", "Authentication", "Key handshake", "Network segment"],
  "network-security": ["Trust zones", "Firewall policy", "Connection state", "Monitoring"],
  "network-diagnostics": ["Link is UP?", "Check address", "Test DNS and route", "service port"],
  "linux-terminal": ["Shell parser", "Expansion", "Process launch", "Exit status"],
  "linux-filesystem": ["Path resolution", "Inode / object", "Metadata", "File content"],
  "lsec-logs": ["Event source", "Journal", "Context filter", "Triage"],
  "web-api-security": ["Is the token valid?", "function-level permission", "object, tenant and field access", "deny with audit"],
  "web-http-architecture": ["HTTP request", "Protected connection", "Reverse proxy", "HTTP response"],
  "web-sessions-auth": ["session valid", "authorization", "re-authentication", "CSRF"],
  "web-owasp-injection": ["Untrusted input", "Interpreter sink", "Safe handling", "Regression test"],
  "lnet-sockets": ["Socket API", "Kernel socket table", "Connection state", "ss inspection"],
  "lnet-path": ["First-hop gateway", "Transit router", "Destination network", "Application service"],
  "lnet-http": ["DNS and route", "TCP / TLS endpoint", "HTTP server", "HTTP response"],
  "lnet-troubleshoot": ["valid IP and route", "Test gateway", "Resolve DNS", "failing layer"],
  "nsec-basics": ["Threat scenario", "Control objective", "Enforcement point", "Assurance evidence"],
  "nsec-tcp": ["SYN", "SYN-ACK", "ACK", "State table"],
  "nsec-dns": ["DNSSEC signed?", "Validate chain of trust", "secure, insecure or bogus", "SERVFAIL, NXDOMAIN"],
  "nsec-vpn": ["Remote peer", "Key exchange", "Tunnel interface", "Routes and ACL"],
  "nsec-threats": ["Attack surface", "Weakness", "Business impact", "Residual risk"],
  "lsec-mindset": ["System context", "Least privilege", "Pre-check", "Verification"],
  "lsec-users": ["UID", "Groups", "Authentication", "Authorization"],
  "lsec-sudo": ["exact command", "sudo policy", "approved role", "privileged action"],
  "lsec-updates": ["Vendor advisory", "Candidate version", "Maintenance window", "Verification"]
};
const missingDiagramTerms = Object.entries(requiredDiagramTerms).flatMap(([id, terms]) => terms.filter(term => !visualMapHtml(id).includes(term)).map(term => ({ id, term })));
const systemDiagramContentCoverage = missingDiagramTerms.length === 0;
if (renderedVisualMaps.length !== 100 || visualStepCounts.length !== 100 || visualStepCounts.some(count => count !== 4)) fail("Runtime visual map integration mismatch: " + renderedVisualMaps.length + " maps, step counts " + visualStepCounts.join(","));

const renderLessonSource = extractFunction(app, "function renderLesson(){");
const browserCheckSourceStart=app.indexOf("const browserCheckScenarios={");
const browserCheckSourceEnd=app.indexOf("function renderBrowserCheck(l){",browserCheckSourceStart);
const browserCheckSource=browserCheckSourceStart>=0&&browserCheckSourceEnd>browserCheckSourceStart?app.slice(browserCheckSourceStart,browserCheckSourceEnd):"";
const requiredVisualLessons = ["intro","computer","os","network-basics","osi","ipv4","subnet-cidr","dhcp","nat-routing"];
const visualLessonReports = requiredVisualLessons.map(id => ({id, svgCount:(theorySandbox.window.CA_DEEP_THEORY?.[id]?.match(/<svg/g)||[]).length, hasCaption:!!theorySandbox.window.CA_DEEP_THEORY?.[id]?.includes("ca-visual-caption")}));
const failedVisualLessons = visualLessonReports.filter(item => item.svgCount < 1 || !item.hasCaption);
if(failedVisualLessons.length)fail("Foundational visual diagram coverage failed: "+JSON.stringify(failedVisualLessons));

const browserCheckLessons=[...browserCheckSource.matchAll(/^\s*(intro|computer|os|osi|"intro"|"computer"|"os"|"osi"|"network-basics"|"ethernet-mac"|"arp"|"ipv4"|"subnet-cidr"|"dhcp"|"nat-routing"|"tcp-udp-ports"|"dns"|"http-tls"|"wifi"|"nsec-firewall"|"nsec-vpn"|"nsec-segmentation"|"nsec-wireshark"|"lnet-interface"|"lnet-route"|"lnet-dns"|"lnet-connectivity"|"lnet-sockets"|"lnet-path"|"lnet-http"|"lnet-troubleshoot"|"lsec-mindset"|"lsec-users"|"lsec-permissions"|"lsec-sudo"|"lsec-updates"|"lsec-services"|"lsec-logs"|"lsec-ssh"|"soc-workflow"|"soc-telemetry-logs"|"soc-siem-search"|"soc-attack-detection"|"ir-lifecycle"|"ir-containment-recovery"|"ir-evidence"|"ir-reporting"):\s*\{/gm)].map(match=>match[1].replace(/"/g,""));
const browserCheckSteps=(browserCheckSource.match(/(?:\bsteps:\[|"steps"\s*:\s*\[)/g)||[]).length;
const browserCheckQuestions=(browserCheckSource.match(/(?:\bcorrect:\d+|"correct"\s*:\s*\d+)/g)||[]).length;
if(browserCheckLessons.length!==43||new Set(browserCheckLessons).size!==43||browserCheckSteps!==43||browserCheckQuestions!==125||!renderLessonSource.includes("renderBrowserCheck(l)")||!app.includes('["ca_browser_check_progress",JSON.stringify(state.browserCheckProgress)]')||browserCheckSource.includes("cmd:"))fail("Foundational browser-check integration mismatch: lessons="+browserCheckLessons.length+", unique="+new Set(browserCheckLessons).size+", scenarios="+browserCheckSteps+", checks="+browserCheckQuestions+", render="+renderLessonSource.includes("renderBrowserCheck(l)")+", persistence="+app.includes('["ca_browser_check_progress",JSON.stringify(state.browserCheckProgress)]')+", legacyCmd="+browserCheckSource.includes("cmd:"));
const foundationalNetworkingContracts = [
  ["Ethernet checks distinguish MAC mobility and VLAN-scoped unknown-unicast flooding", ["MAC flapping после миграции VM", "VLAN ограничивает область flooding"].every(term => browserCheckSource.includes(term))],
  ["ARP checks distinguish proxy ARP and duplicate-IP evidence from poisoning", ["Proxy ARP меняет ожидаемую картину", "Duplicate IP или ARP poisoning?"].every(term => browserCheckSource.includes(term))],
  ["IPv4 checks separate reachability layers and route selection", ["Адрес не равен доступности", "Два интерфейса и неоднозначный маршрут"].every(term => browserCheckSource.includes(term))],
  ["CIDR checks cover /27 boundaries and exact route summarization", ["Рассчитай сеть /27", "Суммаризация не должна захватывать лишнюю сеть"].every(term => browserCheckSource.includes(term))],
  ["DHCP checks cover lease renewal and option application", ["Продление DHCP lease", "DHCPACK не доказывает корректную сетевую работу"].every(term => browserCheckSource.includes(term))]
];
const failedFoundationalNetworkingContracts = foundationalNetworkingContracts.filter(contract => !contract[1]).map(contract => contract[0]);
if(failedFoundationalNetworkingContracts.length)fail("Foundational networking browser scenario coverage failed: "+failedFoundationalNetworkingContracts.join("; "));

const socDfIrBrowserContracts = [
  ["SOC triage scenarios cover incomplete context and risk-based escalation", ["Alert с неполным контекстом", "Приоритизация при ограниченном scope"].every(term => browserCheckSource.includes(term))],
  ["SOC telemetry scenarios test clock skew and audit coverage gaps", ["Sysmon и Security дают разные временные метки", "Отсутствует Linux audit event"].every(term => browserCheckSource.includes(term))],
  ["SIEM scenarios test weak correlation keys and parser failures", ["Корреляция связывает разные аккаунты", "Парсер потерял важное поле"].every(term => browserCheckSource.includes(term))],
  ["Detection scenarios distinguish ATT&CK mapping and IOC context from proof", ["ATT&CK technique не подтверждает атаку", "IOC найден на нескольких хостах"].every(term => browserCheckSource.includes(term))],
  ["Incident response scenarios test escalation and evidence-led triage", ["Эскалация до подтверждения impact", "Переход от alert к incident"].every(term => browserCheckSource.includes(term))],
  ["Containment and recovery scenarios include business impact and recovery gates", ["Containment может нарушить критичный сервис", "Восстановление после очистки persistence"].every(term => browserCheckSource.includes(term))],
  ["Evidence scenarios distinguish hash integrity from acquisition completeness", ["Хеш совпадает, но полнота сбора неизвестна", "В evidence package нет provenance"].every(term => browserCheckSource.includes(term))],
  ["Reporting scenarios separate account activity from human attribution and define measurable actions", ["Вывод сильнее доказательств", "Corrective action без проверяемого результата"].every(term => browserCheckSource.includes(term))]
];
const failedSocDfIrBrowserContracts = socDfIrBrowserContracts.filter(contract => !contract[1]).map(contract => contract[0]);
if(failedSocDfIrBrowserContracts.length)fail("SOC/DFIR browser scenario coverage failed: "+failedSocDfIrBrowserContracts.join("; "));

const linuxSecurityOperationsContracts = [
  ["Linux identity abuse scenario covers unexpected UID 0 and account changes", ["Неожиданная запись с UID 0", "Service account получил интерактивный доступ", "identity source", "authentication events"].every(term => browserCheckSource.includes(term))],
  ["Linux privilege investigation covers sudoers and capabilities", ["Неожиданное изменение sudoers", "Возможное повышение привилегий через capabilities", "package provenance", "фактическое использование"].every(term => browserCheckSource.includes(term))],
  ["Linux process and persistence triage correlates process lineage and systemd", ["Подозрительная цепочка процессов", "Новая systemd-служба после обновления", "PID/PPID", "deployment records"].every(term => browserCheckSource.includes(term))],
  ["Linux log investigation covers persistence and telemetry gaps", ["Возможная persistence через timer", "Локальный журнал мог быть очищен", "audit rules", "retention"].every(term => browserCheckSource.includes(term))],
  ["Linux SSH incident triage covers unknown keys and lateral movement", ["Новый SSH-ключ без подтверждённого владельца", "SSH вход и последующее lateral movement", "fingerprint", "corroborating evidence"].every(term => browserCheckSource.includes(term))],
  ["Linux security operations theory covers process triage, persistence and evidence limits", ["parent-child chain", "systemd system/user units", "auditd", "confidence", "chain of custody"].every(term => deep.includes(term))]
];
const failedLinuxSecurityOperationsContracts = linuxSecurityOperationsContracts.filter(contract => !contract[1]).map(contract => contract[0]);
if(failedLinuxSecurityOperationsContracts.length)fail("Linux Security Operations coverage failed: "+failedLinuxSecurityOperationsContracts.join("; "));


const renderStructuredPracticeSource = extractFunction(app, "function renderStructuredPractice(l){");
const renderLearningOutcomesSource = extractFunction(app, "function renderLearningOutcomes(l){");
const renderMiniTerminalSource = extractFunction(app, "function renderMiniTerminal(l){");
const lessonRenderContext = {
  allLessons: () => [{ id: "dhcp", title: "DHCP и выдача адресов", duration: "12 мин", level: "Средний", course: { title: "Computer Networks" }, sections: [["DHCP", "Основы DHCP"]], key: "DORA", practice: [["Audit practice case", "Audit practice prompt", "EXPECTED_PRACTICE_ANSWER", "EXPECTED_PRACTICE_HINT"]], lab: { commands: [] } }],
  window: { CA_DEEP_THEORY: visualSandbox.window.CA_DEEP_THEORY },
  questionBank: { dhcp: questionPools.dhcp },
  countReviewQuestions: () => 0,
  countDueQuestions: () => 0,
  miniTerminalCommands: () => [{ label: "Проверить IP", command: "ip addr show", description: "Показать адреса интерфейсов", platform: "Ubuntu WSL" }],
  miniTerminalExplain: () => ({ summary: "Показывает адреса интерфейсов.", pieces: [], pitfalls: [] }),
  miniTerminalCategory: () => "Сети",
  renderDiagnosticScenario: () => "",
  renderBrowserCheck: () => "",
  renderStructuredPractice: null,
  networkPractice: { dhcp: [["Network audit case", "Network practice prompt", "NETWORK_PRACTICE_ANSWER", "NETWORK_PRACTICE_HINT"]] },
  miniTerminalChallenge: () => null,
  state: { lesson: "dhcp", quizRun: [], quizIndex: 0, completed: [], revealedExercises: [], practiceDrafts: {}, practiceScores: {}, practiceFeedback: {}, practiceUnknown: [], masteryScores: {}, terminalLessonId: null, terminalSelectedLabel: "", terminalPlatform: "all", terminalCategory: "all", terminalQuery: "", terminalChallengeChoice: null, terminalChallengeChecked: false, terminalCommand: "", terminalOutput: "", terminalPrediction: "", terminalHistory: [] },
  escapeHtml: value => String(value),
  view: { innerHTML: "" }
};
lessonRenderContext.renderMiniTerminal = vm.runInNewContext("(" + renderMiniTerminalSource + ")", lessonRenderContext, { timeout: 1000 });
lessonRenderContext.state.terminalLessonId="dhcp";
lessonRenderContext.state.terminalSelectedLabel="Проверить IP";
lessonRenderContext.state.terminalCommand="ip addr show";
lessonRenderContext.state.terminalPrediction="";
const terminalForecastBefore=lessonRenderContext.renderMiniTerminal({id:"dhcp",lab:{commands:[]}});
const terminalRunButtonBefore=terminalForecastBefore.match(/<button[^>]*data-terminal-run[^>]*>/)?.[0]||"";
const terminalRunBlockedBeforePrediction=terminalRunButtonBefore.includes("disabled");
lessonRenderContext.state.terminalPrediction="Ожидаю увидеть адрес интерфейса, префикс и состояние сетевого адаптера.";
const terminalForecastReady=lessonRenderContext.renderMiniTerminal({id:"dhcp",lab:{commands:[]}});
const terminalRunButtonAfter=terminalForecastReady.match(/<button[^>]*data-terminal-run[^>]*>/)?.[0]||"";
const terminalRunEnabledAfterPrediction=!terminalRunButtonAfter.includes("disabled");
lessonRenderContext.state.terminalOutput="inet 192.0.2.10/24";
const terminalForecastResult=lessonRenderContext.renderMiniTerminal({id:"dhcp",lab:{commands:[]}});
const terminalPredictionShownWithResult=terminalForecastResult.includes("Твой прогноз:")&&terminalForecastResult.includes(lessonRenderContext.state.terminalPrediction);
const miniTerminalPredictionGate=terminalForecastBefore.includes('id="mini-terminal-prediction"')&&terminalRunBlockedBeforePrediction&&terminalRunEnabledAfterPrediction&&terminalPredictionShownWithResult&&app.includes('if(item&&state.terminalPrediction.trim().length<20)')&&app.includes('e.target.id==="mini-terminal-prediction"');
if(!miniTerminalPredictionGate)fail("Mini Terminal prediction gate failed.");

lessonRenderContext.renderLearningOutcomes = vm.runInNewContext("(" + renderLearningOutcomesSource + ")", lessonRenderContext, { timeout: 1000 });
const learningOutcomeHtml = lessons.map(lesson => lessonRenderContext.renderLearningOutcomes(lesson)).join("");
const homeRendererForCount=extractFunction(app,"function renderHome(){");
const practiceRendererForCount=extractFunction(app,"function renderStructuredPractice(l){");
const simulatorRendererForCount=extractFunction(app,"function renderSimulator(){");
const diagramsRendererForCount=extractFunction(app,"function renderDiagrams(){");
const dynamicUiCounts={homeNextOrdinal:homeRendererForCount.includes("nextIndex")&&homeRendererForCount.includes('String(nextIndex).padStart(2,"0")')&&!homeRendererForCount.includes('next?"01"'),practiceRubric:practiceRendererForCount.includes("const maxScore=criteria.length*2")&&practiceRendererForCount.includes("criteria.length")&&practiceRendererForCount.includes("maxScore")&&!practiceRendererForCount.includes("из 10"),networkSimulator:simulatorRendererForCount.includes("networkSimStages.length")&&!simulatorRendererForCount.includes("(done?5:i)/5")&&!simulatorRendererForCount.includes("state.simScore}/5")&&!simulatorRendererForCount.includes("i===4?"),networkSimulatorOptions:simulatorRendererForCount.includes("j<st.options.length"),diagramStageCount:diagramsRendererForCount.includes('data-step-count="${stages.length}"')&&app.includes('Math.min(stepCount-1,state.networkStep+1)'),learningMapRuntime:app.includes('counter.textContent="Шаг "+(index+1)+" из "+stepCount')&&app.includes("Math.min(stepCount-1,current+1)")&&visualCore.includes("const stepCount=steps.length")&&visualCore.includes("'+stepCount+'")};
if(Object.values(dynamicUiCounts).some(value=>!value))fail("Hard-coded UI counters remain: "+JSON.stringify(dynamicUiCounts));
const learningOutcomesRendered = (learningOutcomeHtml.match(/<section class="lesson-learning-outcomes"/g) || [] ).length === 100 && (learningOutcomeHtml.match(/<li>/g) || []).length === 400 && learningOutcomeHtml.includes("Как проверить результат");
if (!learningOutcomesRendered || !renderLessonSource.includes("renderLearningOutcomes(l)")) fail("Measurable learning outcomes are not rendered in lesson pages.");
const masteryRubricRendered = (learningOutcomeHtml.match(/class="mastery-criterion"/g) || []).length === 400 && (learningOutcomeHtml.match(/data-mastery-score=/g) || []).length === 1600 && learningOutcomeHtml.includes("Это инструмент самооценки") && learningOutcomeHtml.includes("Точно и самостоятельно") && learningOutcomeHtml.includes("Нет ответа либо выбранный подход неверен") && learningOutcomeHtml.includes("Есть отдельные верные элементы, но остаются существенные пробелы или ошибки") && learningOutcomeHtml.includes("Основная часть критерия выполнена верно, но ответ неполон или требует подсказки") && learningOutcomeHtml.includes("Критерий выполнен точно, полно и самостоятельно") && learningOutcomeHtml.includes("Оценки сохраняются локально на этом устройстве") && learningOutcomeHtml.includes("не синхронизируются между устройствами") && learningOutcomeHtml.includes("входят в отдельный показатель прогресса «Освоение навыков»") && learningOutcomeHtml.includes("не закрывают урок автоматически и не изменяют результаты тестов");
lessonRenderContext.state.masteryScores = { "web-http-architecture::layer": 3, "web-http-architecture::evidence": 1 };
const masteryScoredHtml = lessonRenderContext.renderLearningOutcomes(lessons.find(lesson => lesson.id === "web-http-architecture"));
const masteryScoreUpdates = masteryScoredHtml.includes("Оценено критериев: 2 из 4") && masteryScoredHtml.includes("набрано 4 из 6 возможных баллов") && masteryScoredHtml.includes('data-mastery-score="web-http-architecture|layer|3"') && masteryScoredHtml.includes("Критерий выполнен точно, полно и самостоятельно") && masteryScoredHtml.includes('aria-pressed="true"');
const masteryRubricInteraction = app.includes("if(b.dataset.masteryScore)") && app.includes('state.masteryScores[lessonId+"::"+criterionId]=score') && app.includes("ca_mastery_scores") && app.includes('["ca_mastery_scores",JSON.stringify(state.masteryScores)]');
if (!masteryRubricRendered || !masteryRubricInteraction || !masteryScoreUpdates) fail("Mastery rubric rendering, scoring summary or self-assessment interaction is missing.");


lessonRenderContext.renderStructuredPractice = vm.runInNewContext("(" + renderStructuredPracticeSource + ")", lessonRenderContext, { timeout: 1000 });
const networkPracticeFixture = lessonRenderContext.networkPractice;
lessonRenderContext.networkPractice = {};
const allStructuredPracticeHtml = [...structuredPractice.entries()].map(([id, cases]) => lessonRenderContext.renderStructuredPractice({ id, practice: cases })).join("");
lessonRenderContext.networkPractice = networkPracticeFixture;
const totalStructuredPracticeCases = [...structuredPractice.values()].reduce((sum, cases) => sum + cases.length, 0);
const renderedStructuredPracticeCaseCount = (allStructuredPracticeHtml.match(/<article class="lesson-practice-card">/g) || []).length;
const structuredPracticeAnswersHidden = [...structuredPractice.values()].flat().every(item => !allStructuredPracticeHtml.includes(item[2]) && !allStructuredPracticeHtml.includes(item[3]) && (item.length!==6 || (!allStructuredPracticeHtml.includes(item[4]) && !allStructuredPracticeHtml.includes(item[5]))));

const activeRecallPracticeRendered = allStructuredPracticeHtml.includes('class="practice-response-input"') && allStructuredPracticeHtml.includes('data-exercise-unknown=') && allStructuredPracticeHtml.includes("Сверить с разбором");
const activeRecallPracticeGate = renderStructuredPracticeSource.includes("practiceDrafts") && app.includes("draft.length<20") && app.includes("data-exercise-unknown") && app.includes("practiceUnknown") && renderStructuredPracticeSource.includes("Ожидаемый результат") && renderStructuredPracticeSource.includes("Критерии приёмки") && renderStructuredPracticeSource.includes("Эталонный разбор") && renderStructuredPracticeSource.includes("item[4]") && renderStructuredPracticeSource.includes("item[5]") && app.includes('revealButton.disabled=field.value.trim().length<20');
const practiceSelfAssessmentGate = renderStructuredPracticeSource.includes("practice-self-check") && renderStructuredPracticeSource.includes("data-practice-score") && app.includes("if(b.dataset.practiceScore)") && app.includes("practiceScores") && app.includes("Условие и факты") && app.includes("Техническая модель") && app.includes("Решение и проверка") && app.includes("Ограничения") && app.includes("Вывод и безопасное действие") && renderStructuredPracticeSource.includes("const maxScore=criteria.length*2")&&renderStructuredPracticeSource.includes('Оцени все критерии для итогового результата из "+maxScore+".') && ["Факты и ограничения не выделены или искажены.","Механизм отсутствует или технически неверен.","Нет проверяемого решения или источника доказательств.","Ограничения и пробелы не замечены; вывод чрезмерно категоричен.","Вывод отсутствует либо действие небезопасно/вне полномочий."].every(term=>renderStructuredPracticeSource.includes(term)) && renderStructuredPracticeSource.includes("escapeHtml(levels[value])");
const practiceEvidencePersistence = ["ca_practice_drafts","ca_practice_scores","ca_practice_unknown","ca_mastery_scores"].every(key => app.includes(key)) && app.includes("view.addEventListener(\"input\"") && app.includes("localStorage.setItem(\"ca_practice_drafts\"") && app.includes("state.practiceScores[key][criterion]=value;save();") && app.includes("state.masteryScores[lessonId+\"::\"+criterionId]=score;save();") && app.includes("delete state.practiceFeedback[key];save();") && app.includes("delete state.practiceScores[key];");
lessonRenderContext.state.revealedExercises = ["practice-dhcp-0"];
lessonRenderContext.state.practiceScores["practice-dhcp-0"] = { observation: 2, accuracy: 2, evidence: 2, limits: 2, action: 2 };
const practiceSelfAssessmentHtml = lessonRenderContext.renderStructuredPractice({ id: "dhcp", practice: [["Audit practice case", "Audit practice prompt", "EXPECTED_PRACTICE_ANSWER", "EXPECTED_PRACTICE_HINT"]] });
const practiceSelfAssessmentRendered = practiceSelfAssessmentHtml.includes("practice-self-check") && (practiceSelfAssessmentHtml.match(/data-practice-score=/g) || []).length === 15 && practiceSelfAssessmentHtml.includes("Не является автоматической проверкой смысла ответа") && (practiceSelfAssessmentHtml.match(/title=/g)||[]).length===15 && practiceSelfAssessmentHtml.includes("Оценка 2:") && practiceSelfAssessmentHtml.includes("Механизм технически корректен и объясняет наблюдения");
lessonRenderContext.state.practiceUnknown = ["practice-dhcp-0"];
const unknownPracticeHtml = lessonRenderContext.renderStructuredPractice({ id: "dhcp", practice: [["Audit unknown case", "Audit unknown prompt", "EXPECTED_PRACTICE_ANSWER", "EXPECTED_PRACTICE_HINT"]] });
const unknownPracticeCannotBeScored = !unknownPracticeHtml.includes("data-practice-score=") && unknownPracticeHtml.includes("Самооценка недоступна");

if (!practiceSelfAssessmentGate || !practiceSelfAssessmentRendered) fail("Structured practice self-assessment controls are missing or incomplete.");
if (!unknownPracticeCannotBeScored) fail("A learner who selects \"Не знаю\" can still self-score the practice case.");
if (!practiceEvidencePersistence) fail("Practice drafts, self-assessments or mastery scores are not persisted locally.");
if (!activeRecallPracticeRendered || !activeRecallPracticeGate) fail("Structured practice active-recall gate is missing or incomplete.");

const requiredWindowsScriptingPracticeIds = ["win-architecture", "win-identity-acl", "win-process-services", "win-event-logs", "win-active-directory", "win-kerberos", "win-ldap-identity", "win-group-policy", "script-shell-basics", "script-powershell"];
const windowsScriptingPracticeCoverage = requiredWindowsScriptingPracticeIds.every(id => structuredPractice.has(id));
const requiredSocIrWebPracticeIds = ["soc-workflow", "soc-telemetry-logs", "soc-siem-search", "soc-attack-detection", "ir-lifecycle", "ir-containment-recovery", "ir-evidence", "ir-reporting", "web-http-architecture", "web-sessions-auth"];
const socIrWebPracticeCoverage = requiredSocIrWebPracticeIds.every(id => structuredPractice.has(id));
const requiredVulnDfirCloudPracticeIds = ["vuln-lifecycle", "vuln-recon", "vuln-validation", "vuln-pentest-report", "dfir-filesystems", "dfir-disk-images", "dfir-memory-network", "dfir-analysis-report", "cloud-shared-responsibility", "cloud-iam-secrets"];
const vulnDfirCloudPracticeCoverage = requiredVulnDfirCloudPracticeIds.every(id => structuredPractice.has(id));
const requiredLinuxFundamentalsPracticeIds = ["linux-terminal", "linux-filesystem", "linux-navigation", "linux-permissions", "linux-processes"];
const requiredArchitecturePracticeIds = ["arch-hardware", "arch-binary", "arch-network-devices", "arch-ethernet-mac", "arch-ip-subnet", "arch-dhcp-dns-nat", "arch-tcp-udp-ports", "arch-http-tls", "arch-routing-wifi"];
const requiredLinuxSecurityPracticeIds = ["lsec-mindset", "lsec-users", "lsec-permissions", "lsec-sudo", "lsec-updates", "lsec-services", "lsec-logs", "lsec-ssh"];
const hasTwoPracticeCases = id => (structuredPractice.get(id) || []).length >= 2;
const linuxFundamentalsPracticeCoverage = requiredLinuxFundamentalsPracticeIds.every(hasTwoPracticeCases);
const architecturePracticeCoverage = requiredArchitecturePracticeIds.every(hasTwoPracticeCases);
const linuxSecurityPracticeCoverage = requiredLinuxSecurityPracticeIds.every(hasTwoPracticeCases);
const requiredLinuxNetworkingPracticeIds = ["lnet-interface", "lnet-route", "lnet-dns", "lnet-connectivity", "lnet-sockets", "lnet-path", "lnet-http", "lnet-troubleshoot"];
const requiredNetworkSecurityPracticeIds = ["nsec-basics", "nsec-firewall", "nsec-segmentation", "nsec-wireshark", "nsec-tcp", "nsec-dns", "nsec-vpn", "nsec-threats"];
const linuxNetworkingPracticeCoverage = requiredLinuxNetworkingPracticeIds.every(hasTwoPracticeCases);
const networkSecurityPracticeCoverage = requiredNetworkSecurityPracticeIds.every(hasTwoPracticeCases);
const networkSecurityContent = requiredNetworkSecurityPracticeIds.map(id => (structuredPractice.get(id) || []).flat().join(" ")).join(" ");
const linuxSecurityContent = requiredLinuxSecurityPracticeIds.map(id => (structuredPractice.get(id) || []).flat().join(" ")).join(" ");
const linuxArchitectureContent = [...requiredLinuxFundamentalsPracticeIds, ...requiredArchitecturePracticeIds].map(id => (structuredPractice.get(id) || []).flat().join(" ")).join(" ");
const requiredCorePracticeIds = ["intro", "computer", "os", "script-python-security", "script-git-api", "web-owasp-injection", "web-api-security", "cloud-network-logging", "cloud-devsecops"];
const corePracticeCoverage = requiredCorePracticeIds.every(hasTwoPracticeCases);
const corePracticeContent = requiredCorePracticeIds.map(id => (structuredPractice.get(id) || []).flat().join(" ")).join(" ");
const allLessonPracticeCoverage = structuredPractice.size === 100 && lessonsWithoutStructuredPractice.length === 0 && lessons.every(lesson => (structuredPractice.get(lesson.id) || []).length >= 1);

lessonRenderContext.state.revealedExercises = [];
const renderLessonRuntime = vm.runInNewContext("(" + renderLessonSource + ")", lessonRenderContext, { timeout: 1000 });
renderLessonRuntime();
const renderedLessonHtml = lessonRenderContext.view.innerHTML;
const practiceAnswerInitiallyHidden = !renderedLessonHtml.includes("EXPECTED_PRACTICE_ANSWER") && !renderedLessonHtml.includes("EXPECTED_PRACTICE_HINT") && !renderedLessonHtml.includes("NETWORK_PRACTICE_ANSWER") && !renderedLessonHtml.includes("NETWORK_PRACTICE_HINT");
const practiceRevealControlPresent = renderedLessonHtml.includes('data-exercise="practice-dhcp-0"') && renderedLessonHtml.includes('data-exercise="practice-dhcp-1"') && renderedLessonHtml.includes('aria-expanded="false"') && renderedLessonHtml.includes('aria-controls="practice-answer-dhcp-0"') && renderedLessonHtml.includes('aria-controls="practice-answer-dhcp-1"');
lessonRenderContext.state.revealedExercises.push("practice-dhcp-0", "practice-dhcp-1");
renderLessonRuntime();
const revealedPracticeHtml = lessonRenderContext.view.innerHTML;
const practiceAnswerRevealed = revealedPracticeHtml.includes("EXPECTED_PRACTICE_ANSWER") && revealedPracticeHtml.includes("EXPECTED_PRACTICE_HINT") && revealedPracticeHtml.includes("NETWORK_PRACTICE_ANSWER") && revealedPracticeHtml.includes("NETWORK_PRACTICE_HINT") && revealedPracticeHtml.includes('aria-expanded="true"');

const lessonIntegrationChecks = [
  ["lesson renders actual curated visual map", renderedLessonHtml.includes("learning-map-curated")],
  ["mobile lesson excludes desktop Mini Terminal", !renderedLessonHtml.includes("mini-terminal-panel") && !renderedLessonHtml.includes("mini-terminal-search")],
  ["mobile lesson excludes structured practical case cards", !renderedLessonHtml.includes("lesson-practice-cases") && !renderedLessonHtml.includes("Audit practice case") && !renderedLessonHtml.includes("Network audit case")],
  ["lesson renders assessment entry point", renderedLessonHtml.includes("data-action=\"start-quiz\"")],
  ["lesson renders completion control", renderedLessonHtml.includes("data-action=\"complete\"")],
  ["mobile practice provides a five-step analyst response framework", allStructuredPracticeHtml.includes('class="practice-analysis-framework"') && ["Условие и факты","Техническая модель","Решение и проверка","Ограничения","Вывод и безопасное действие"].every(term => allStructuredPracticeHtml.includes(term)) && allStructuredPracticeHtml.includes("какие данные и ограничения заданы?") && allStructuredPracticeHtml.includes("что следует сделать безопасно?")],
  ["practice reveal control supports hide/show toggle after active recall", /if\(b\.dataset\.exercise\)\{const key=b\.dataset\.exercise/.test(app) && app.includes("draft.length<20") && app.includes("data-exercise-unknown")],
  ["all stored structured practice cases render", renderedStructuredPracticeCaseCount === totalStructuredPracticeCases && totalStructuredPracticeCases === 236],
  ["all stored practice answers stay hidden before reveal", structuredPracticeAnswersHidden],
  ["all 236 structured practice prompts are unique", practiceCaseRecords.length === 236 && duplicatePracticePrompts.length === 0],
  ["structured practice prompts contain no generic template wording", genericPracticeCases.length === 0],
  ["all structured practice cases have sufficient prompt, answer and hint detail", shortPracticeCases.length === 0],
  ["cryptography practice covers signatures, password hashing and authenticated encryption", allPracticeContent.includes("цепочку сертификатов до доверенного корня") && allPracticeContent.includes("Argon2id") && allPracticeContent.includes("authenticated encryption (AEAD)")],
  ["backup practice requires tested recovery against RPO and RTO", allPracticeContent.includes("тесты восстановления") && allPracticeContent.includes("RPO/RTO")],
  ["shared responsibility practice distinguishes SaaS customer and provider duties", allPracticeContent.includes("граница зависит от договора и сервиса") && allPracticeContent.includes("настройками tenant")],
  ["network practice explains AP bridging and does not equate it with routing", [...structuredPractice.values()].flat().some(item => item[2].includes("Access Point связывает Wi-Fi-клиентов") && item[2].includes("не обязан выполнять маршрутизацию"))],
  ["network diagnostics practice distinguishes ICMP failure from service reachability", [...structuredPractice.values()].flat().some(item => item[2].includes("ICMP echo может фильтроваться") && item[2].includes("не доказывает недоступность"))],
  ["incident response practice preserves evidence and revokes exposed sessions", allPracticeContent.includes("отозвать активные сессии и токены") && allPracticeContent.includes("сохранив необходимые журналы")],
  ["scope practice requires written authorization before active testing", allPracticeContent.includes("письменный scope") && allPracticeContent.includes("Соседний IP не входит в scope автоматически")],
  ["Windows and scripting P0 lessons have structured practice cases", windowsScriptingPracticeCoverage],
  ["SOC, Incident Response and Web lessons have structured practice cases", socIrWebPracticeCoverage],
  ["Vulnerability, DFIR and Cloud lessons have structured practice cases", vulnDfirCloudPracticeCoverage],
  ["all Linux Fundamentals lessons have two structured practice cases", linuxFundamentalsPracticeCoverage],
  ["all Architecture lessons have two structured practice cases", architecturePracticeCoverage],
  ["all Linux Security lessons have two structured practice cases", linuxSecurityPracticeCoverage],
  ["Linux process practice distinguishes PID reuse and avoids SIGKILL as first response", linuxArchitectureContent.includes("PID повторно используются") && linuxArchitectureContent.includes("SIGKILL — крайний вариант")],
  ["Linux security practice verifies SSH host keys and revokes exposed credentials", linuxSecurityContent.includes("доверенный независимый канал") && linuxSecurityContent.includes("Считать ключ скомпрометированным")],
  ["POSIX ACL mask is documented as limiting the group class including owning group", linuxSecurityContent.includes("group class entries, включая owning group")],
  ["Architecture practice distinguishes TLB miss, page fault, VM and container boundaries", linuxArchitectureContent.includes("TLB miss означает только отсутствие записи в кэше трансляций") && linuxArchitectureContent.includes("Контейнеры обычно разделяют ядро хоста") ],
  ["all Linux Networking lessons have two structured practice cases", linuxNetworkingPracticeCoverage],
  ["all Network Security lessons have two structured practice cases", networkSecurityPracticeCoverage],
  ["network security practice distinguishes DNSSEC from encrypted DNS", networkSecurityContent.includes("DNSSEC обеспечивает проверку подлинности и целостности") && networkSecurityContent.includes("не шифрует запрос")],
  ["network practice distinguishes VLAN segmentation from enforced isolation", networkSecurityContent.includes("Между VLAN может маршрутизировать") && networkSecurityContent.includes("ACL, firewall policy")],
  ["Wireshark practice distinguishes capture and display filters", networkSecurityContent.includes("Display filter скрывает пакеты") && networkSecurityContent.includes("capture filter ограничивает") ],
  ["all remaining foundational, scripting, web and cloud lessons have two cases", corePracticeCoverage],
  ["all 100 lessons have at least one rendered structured practice case", allLessonPracticeCoverage],
  ["web practice separates SQL injection, XSS, BOLA and SSRF controls", corePracticeContent.includes("параметризованными запросами") && corePracticeContent.includes("Object-level authorization") && corePracticeContent.includes("SSRF-риск")],
  ["cloud practice separates flow-log metadata from SBOM provenance", corePracticeContent.includes("Flow logs обычно описывают метаданные потока") && corePracticeContent.includes("SBOM описывает состав компонентов, но не доказывает происхождение сборки")],
  ["Python practice constrains subprocess and canonical file paths", corePracticeContent.includes("shell=False") && corePracticeContent.includes("итоговый путь остаётся внутри разрешённого каталога") ]
];
const failedLessonIntegrationChecks = lessonIntegrationChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedLessonIntegrationChecks.length) fail("Lesson runtime integration failed: " + failedLessonIntegrationChecks.join(", ") + "; practiceCases=" + totalStructuredPracticeCases + "; rendered=" + renderedStructuredPracticeCaseCount + "; duplicatePrompts=" + duplicatePracticePrompts.length);

const visualStepDetails = visualStepData.flatMap(item => item.steps.map(step => ({ lessonId: item.id, label: step.label, detail: step.detail })));
const visualLabelCounts = new Map();
const visualDetailCounts = new Map();
for (const step of visualStepDetails) {
  visualLabelCounts.set(step.label, (visualLabelCounts.get(step.label) || 0) + 1);
  visualDetailCounts.set(step.detail, (visualDetailCounts.get(step.detail) || 0) + 1);
}
const visualDetailLengths = visualStepDetails.map(step => step.detail.length);
const cloudMapText = id => (visualStepData.find(item => item.id === id)?.steps || []).map(step => step.label + " " + step.detail).join(" ");
const mapRegistrySource = visualCore.slice(visualCore.indexOf("const maps={"), visualCore.indexOf("const escapeHTML"));
const flowDiagramSource = visualCore.slice(visualCore.indexOf("const diagrams={"), visualCore.indexOf("for(const [lessonId,steps]"));
const decisionDiagramSource = visualCore.slice(visualCore.indexOf("const decisionDiagrams"), visualCore.indexOf("const diagrams"));
const mapRegistryIds = [...mapRegistrySource.matchAll(/"([^"]+)":/g)].map(match => match[1]);
const flowDiagramSourceIds = [...flowDiagramSource.matchAll(/"([^"]+)":/g)].map(match => match[1]);
const decisionDiagramSourceIds = [...decisionDiagramSource.matchAll(/"([^"]+)":/g)].map(match => match[1]);

const decisionBranchContracts = [
  ["network-diagnostics", "Link is UP?", "Check address, prefix and gateway", "Check cable, radio and AP association"],
  ["vuln-validation", "Is the exact build affected?", "Check safe validation path", "Check backport and applicability evidence"],
  ["web-api-security", "Is the token valid?", "Check function-level permission", "Reject authentication with 401"],
  ["nsec-dns", "Is the answer DNSSEC signed?", "Validate chain of trust and signatures", "Apply resolver policy; do not claim DNSSEC validation"],
  ["ir-containment-recovery", "Is active harm continuing?", "Contain proportionately and preserve evidence", "Preserve volatile data and scope first"],
  ["lnet-troubleshoot", "Does the host have a valid IP and route?", "Test gateway and destination path", "Check DHCP, interface and prefix"],
  ["vuln-recon", "Is the target explicitly in scope?", "Use only approved discovery methods", "Stop and obtain written authorization"],
  ["soc-attack-detection", "Do independent telemetry sources support the alert?", "Correlate identity, host and network events", "Collect context and compare with baseline"],
  ["win-identity-acl", "Does the access token contain the required SID?", "Evaluate requested access against the DACL", "Check group membership and token refresh"],
  ["sec-iam", "Is the workload identity trusted?", "Validate audience, issuer and expiry", "Reject the token and investigate trust config"],
  ["sec-crypto", "Is confidentiality required together with integrity protection?", "Choose authenticated encryption such as an approved AEAD mode", "For integrity alone use a hash; for keyed authenticity use a MAC or signature"],
  ["nsec-firewall", "Does an explicit rule match the flow?", "Evaluate state and zone policy", "Apply the default policy and inspect logs"],
  ["cloud-shared-responsibility", "Is this control inherited from the provider under the selected service model?", "Verify provider assurance and inherited control", "Assign tenant-side configuration and operation"],
  ["dfir-disk-images", "Do acquisition hashes match?", "Preserve the verified image and analyze a working copy", "Stop analysis and investigate acquisition errors"],
  ["web-sessions-auth", "Is the session valid and unexpired?", "Check authorization for this resource", "Require re-authentication and revoke stale session"],
  ["arch-routing-wifi", "Is the workload attached to the intended virtual switch and segment?", "Check NAT, bridged or host-only mode and permitted routes", "Check virtual NIC attachment, bridge or port group state"],
  ["lsec-sudo", "Is this exact command allowed by sudo policy?", "Run only the scoped privileged operation", "Stop and request an approved role or rule"]
];
const decisionBranchContractFailures = decisionBranchContracts.filter(([id, question, yes, no]) => {
  const expected = '"' + id + '":{question:"' + question + '",yes:"' + yes + '",no:"' + no + '"';
  return !decisionDiagramSource.includes(expected);
}).map(([id]) => id);

const duplicateSourceIds = ids => [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
const hexLuminance = hex => {
  const values = hex.replace("#", "").match(/.{2}/g).map(value => parseInt(value, 16) / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
};
const contrastRatio = (foreground, background) => {
  const a = hexLuminance(foreground), b = hexLuminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};
const subjectSpecificStepContracts = [
  ["network-basics", ["Устройство-источник", "Локальная сеть", "Маршрутизация", "Сервис назначения"], ["Коммутатор", "Шлюз", "Сервер"]],
  ["lnet-route", ["Destination", "Longest prefix match", "Next hop", "Egress"], ["наиболее специфичный маршрут", "gateway", "выбранный интерфейс"]],
  ["lnet-dns", ["Resolver config", "Query", "Response", "Application"], ["search domains", "DNS-запрос", "TTL"]],
  ["linux-filesystem", ["Path resolution", "Directory entry", "Metadata", "File content"], ["inode", "владелец", "Чтение/запись"]],
  ["linux-permissions", ["Identity", "Mode bits", "Access decision", "Least privilege"], ["UID", "owner, group и others", "credentials"]],
  ["win-active-directory", ["Identity objects", "Domain controller", "Kerberos", "Policy and audit"], ["directory objects", "directory services", "ticket", "GPO"]],
  ["win-kerberos", ["AS exchange", "TGT", "TGS exchange", "Service authentication"], ["TGS", "SPN", "authenticator", "Authorization"]],
  ["web-api-security", ["Authenticate principal", "Authorize function", "Authorize object", "Limit and audit"], ["token signature", "endpoint/action", "tenant", "redacted decision"]],
  ["cloud-shared-responsibility", ["Service model", "Control plane", "Data plane", "Evidence and ownership"], ["IaaS, PaaS или SaaS", "tenant", "пользовательских данных", "журналами"]],
  ["cloud-iam-secrets", ["Workload identity", "Trust and token validation", "Authorization policy", "Secret retrieval"], ["issuer", "audience", "STS", "краткоживущие credentials"]],
  ["soc-workflow", ["Alert intake", "Triage", "Scope", "Escalation"], ["detection source", "приоритет", "identities, assets", "процедуре"]],
  ["soc-attack-detection", ["Behavior hypothesis", "Telemetry and context", "Detection logic", "Validation and tuning"], ["ATT&amp;CK", "baseline", "false positives", "false negatives"]],
  ["ir-lifecycle", ["Preparation", "Detection and analysis", "Containment and eradication", "Recovery and lessons learned"], ["volatile evidence", "пропорциональная локализация", "root cause", "trusted state"]],
  ["ir-evidence", ["Identify source", "Preserve", "Integrity", "Analyze copy"], ["acquisition context", "original evidence", "cryptographic hashes", "verified copies"]],
  ["dfir-analysis-report", ["Question and scope", "Acquire and preserve", "Correlate and test", "Conclusion and limits"], ["chain of custody", "verified copy", "альтернативные объяснения", "уровень уверенности"]],
  ["vuln-recon", ["Written scope", "Passive discovery", "Approved validation", "Evidence"], ["stop conditions", "без активного воздействия", "указанные в scope", "неопределённость"]]
];
const failedSubjectSpecificStepContracts = subjectSpecificStepContracts.filter(function(contract) {
  const html = visualMapHtml(contract[0]);
  return !contract[1].every(function(label) { return html.includes('data-step-label="' + label + '"'); }) ||
    !contract[2].every(function(term) { return html.includes(term); });
}).map(function(contract) { return contract[0]; });
if (failedSubjectSpecificStepContracts.length) fail("Subject-specific interactive step contracts failed: " + failedSubjectSpecificStepContracts.join(", "));

const cloudIamTheory = deep;
const cloudIamAccuracyContracts = [
  ["OIDC ID token and access token are distinguished", cloudIamTheory.includes("ID token") && cloudIamTheory.includes("access token")],
  ["JWT validation requires cryptographic and claim validation", ["проверить подпись", "issuer", "audience", "срок действия"].every(term => cloudIamTheory.includes(term))],
  ["Federation trust conditions are constrained by issuer and subject", ["issuer", "subject", "wildcard subject conditions"].every(term => cloudIamTheory.includes(term))],
  ["STS issuance is separated from assertion validation", ["STS", "временные credentials"].every(term => cloudIamTheory.includes(term))],
  ["Trust policy is distinguished from permission policy", ["Trust policy", "permission policy"].every(term => cloudIamTheory.includes(term))],
  ["Effective permissions include boundaries and explicit deny", ["permission boundaries", "Явный Deny"].every(term => cloudIamTheory.includes(term))],
  ["Secret rotation updates consumers before old credential revocation", ["обновить consumers", "отозвать старое значение"].every(term => cloudIamTheory.includes(term))],
  ["Compromised secrets are revoked without waiting for scheduled rotation", ["При компрометации", "revoke"].every(term => cloudIamTheory.includes(term))],
  ["KMS and envelope encryption are not confused with authorization", ["envelope encryption", "контроль доступа"].every(term => cloudIamTheory.includes(term))]
];
const failedCloudIamAccuracyContracts = cloudIamAccuracyContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedCloudIamAccuracyContracts.length) fail("Cloud IAM technical accuracy contracts failed: " + failedCloudIamAccuracyContracts.join("; "));
const cloudIamMapHtml = visualMapHtml("cloud-iam-secrets");
const cloudIamMapContracts = [
  ["OIDC token purpose and access token", "ID token и access token"],
  ["narrow trust claims", "узкие trust conditions"],
  ["session scope", "ограниченным сроком и scope"],
  ["trust and permission separation", "Trust policy определяет"],
  ["consumer-aware rotation", "обновление consumers"]
];
const failedCloudIamMapContracts = cloudIamMapContracts.filter(([, term]) => !cloudIamMapHtml.includes(term)).map(([name]) => name);
if (failedCloudIamMapContracts.length) fail("Cloud IAM map accuracy contracts failed: " + failedCloudIamMapContracts.join("; "));

const cloudDevsecopsTheoryBody = deep;
const cloudDevsecopsAccuracyContracts = [
  ["Untrusted pull requests do not receive production secrets or write permissions", ["Pull request из fork", "production secrets", "write permissions"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Privileged workflow triggers and untrusted checkout are identified as a risk", ["привилегированного trigger", "checkout недоверенного PR"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Self-hosted runner persistence is distinguished from workspace cleanup", ["Self-hosted runner", "ephemeral runners", "Не считай очистку workspace полной очисткой хоста"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Dependency integrity and namespace confusion are covered", ["lockfiles", "checksum/signature", "dependency confusion/typosquatting"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["SBOM is bound to an immutable artifact digest", ["SBOM должен быть связан", "immutable artifact digest"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Provenance verification includes trusted builder and source revision", ["Provenance описывает", "доверенному signer identity", "source revision"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Artifact digest is not treated as proof of trusted origin", ["Digest подтверждает совпадение байтов", "не подтверждает, кто и как собрал"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["The same verified artifact is promoted between environments", ["Не пересобирай artifact после проверки", "тот же digest"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["IaC state is treated as potentially sensitive", ["IaC state может содержать", "не добавляй state files в Git"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["IaC plan/apply and configuration drift are separately controlled", ["Разделяй plan и apply", "configuration drift"].every(term => cloudDevsecopsTheoryBody.includes(term))]
];
const failedCloudDevsecopsAccuracyContracts = cloudDevsecopsAccuracyContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedCloudDevsecopsAccuracyContracts.length) fail("Cloud DevSecOps technical accuracy contracts failed: " + failedCloudDevsecopsAccuracyContracts.join("; "));
const cloudDevsecopsMapHtml = visualMapHtml("cloud-devsecops");
const cloudDevsecopsMapContracts = [
  ["untrusted pull request isolation", "недоверенный PR"],
  ["security checks coverage", "false positives"],
  ["verified artifact provenance", "builder identity"],
  ["immutable artifact promotion", "тот же проверенный digest"],
  ["IaC state and drift controls", "IaC plan/state"]
];
const failedCloudDevsecopsMapContracts = cloudDevsecopsMapContracts.filter(([, term]) => !cloudDevsecopsMapHtml.includes(term)).map(([name]) => name);
if (failedCloudDevsecopsMapContracts.length) fail("Cloud DevSecOps map accuracy contracts failed: " + failedCloudDevsecopsMapContracts.join("; "));

const kubernetesWorkloadTheoryContracts = [
  ["Projected ServiceAccount tokens are short-lived and audience-bound", ["projected ServiceAccount token", "audience-bound", "TokenRequest"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["ServiceAccount identity is separated from RBAC authorization", ["ServiceAccount устанавливает identity", "RoleBinding", "ClusterRoleBinding"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Pod Security profiles and admission enforcement modes are covered", ["Privileged, Baseline и Restricted", "enforce, audit и warn", "allowPrivilegeEscalation=false"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["NetworkPolicy depends on CNI support and independent ingress/egress isolation", ["CNI/network plugin реализует NetworkPolicy", "Изоляция ingress и egress независима", "deny-all"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Kubernetes Secret base64 encoding is not treated as encryption", ["Base64 — кодирование, не шифрование", "encryption at rest", "External Secrets Operator"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Runtime hardening covers privileged and host namespace access", ["privileged containers", "hostPID/hostNetwork/hostIPC", "container runtime socket"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Audit policy levels and sensitive log content are addressed", ["Metadata, Request, RequestResponse или None", "может содержать чувствительные данные", "защищай sink"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Layered Kubernetes validation covers all control planes", ["projected token", "RBAC bindings", "CNI NetworkPolicy enforcement", "audit policy"].every(term => cloudDevsecopsTheoryBody.includes(term))]
];
const failedKubernetesWorkloadTheoryContracts = kubernetesWorkloadTheoryContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedKubernetesWorkloadTheoryContracts.length) fail("Kubernetes workload theory contracts failed: " + failedKubernetesWorkloadTheoryContracts.join("; "));
const kubernetesWorkloadMapContracts = [
  ["workload identity and RBAC", "Workload identity and RBAC"],
  ["Pod admission and hardening", "Pod admission and hardening"],
  ["network and secret boundaries", "Network and secret boundaries"],
  ["runtime and audit detection", "Runtime and audit detection"]
];
const failedKubernetesWorkloadMapContracts = kubernetesWorkloadMapContracts.filter(([, label]) => !cloudDevsecopsMapHtml.includes(label)).map(([name]) => name);
if (failedKubernetesWorkloadMapContracts.length) fail("Kubernetes workload map contracts failed: " + failedKubernetesWorkloadMapContracts.join("; "));

const kubernetesSupplyChainContracts = [
  ["Images are pinned by immutable digest and distinguished from mutable tags", ["image digest", "latest или stable", "Digest идентифицирует содержимое", "не доказывает"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Image signature verification constrains signer identity and issuer", ["Sigstore/Cosign", "signer identity", "OIDC issuer", "ожидаемый digest"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Provenance validation covers builder and source revision", ["Provenance attestation", "доверенную builder identity", "source revision", "параметрами сборки"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["SBOM is bound to the same immutable artifact digest", ["SBOM описывает компоненты", "запущенному digest", "attestation"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Admission policy verifies images before workload execution", ["Admission policy", "до принятия Pod", "fail-closed", "bypass"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Admission coverage includes multiple workload controller paths", ["Deployments, StatefulSets, DaemonSets, Jobs", "альтернативный workload controller"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Registry and build identities are separated", ["push/pull permissions раздельно", "production cluster не должен иметь права публикации", "production credentials"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Runtime detection is treated as evidence requiring triage", ["eBPF-based sensors", "Falco", "сигнал для triage", "dropped events"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Runtime telemetry is correlated with Kubernetes workload identity and digest", ["Pod UID", "image digest", "ServiceAccount", "Kubernetes audit logs"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Incident response preserves evidence and blocks compromised images", ["сохрани digest", "runtime evidence", "старый digest больше не развёртывается", "admission policy"].every(term => cloudDevsecopsTheoryBody.includes(term))]
];
const failedKubernetesSupplyChainContracts = kubernetesSupplyChainContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedKubernetesSupplyChainContracts.length) fail("Kubernetes supply-chain contracts failed: " + failedKubernetesSupplyChainContracts.join("; "));
const kubernetesSupplyChainMapContracts = [
  ["immutable image identity", "Pin image identity"],
  ["signature and provenance verification", "Verify signature and provenance"],
  ["admission enforcement", "Enforce admission policy"],
  ["runtime detection and response", "Detect and respond at runtime"]
];
const failedKubernetesSupplyChainMapContracts = kubernetesSupplyChainMapContracts.filter(([, label]) => !cloudDevsecopsMapHtml.includes(label)).map(([name]) => name);
if (failedKubernetesSupplyChainMapContracts.length) fail("Kubernetes supply-chain map contracts failed: " + failedKubernetesSupplyChainMapContracts.join("; "));

const kubernetesIncidentResponseContracts = [
  ["Incident triage records stable workload identifiers and UTC timeline", ["Pod UID", "image digest", "ServiceAccount", "UTC timestamps"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Evidence collection includes hashes and chain of custody", ["cryptographic hashes", "collector", "custodian", "transfer history"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Containment is validated against actual CNI enforcement", ["CNI/network controls", "CNI enforcement", "фактические network flows"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Projected token response does not overclaim immediate revocation", ["Projected bound tokens", "не считай это универсальной немедленной отменой", "downstream trust relationships"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Credential response covers cloud federation and external secret systems", ["cloud IAM federation", "vault roles", "registry credentials"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["RBAC persistence review includes high-risk Kubernetes permissions", ["bind/escalate/impersonate", "ClusterRoleBinding", "admission configuration"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Lateral movement analysis includes node and cloud identity paths", ["lateral movement", "hostPath", "container runtime socket", "cloud metadata access"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["NetworkPolicy limitations are explicitly addressed", ["не является универсальной защитой", "host networking", "control-plane abuse"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Eradication restores from trusted source rather than suspicious live state", ["trusted Git/IaC baseline", "подозрительного live state", "root cause"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Recovery validation tests both allowed and denied behavior", ["positive и negative validation", "unauthorized workloads", "legitimate workloads"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Post-recovery monitoring checks persistence and API abuse", ["повторное создание подозрительных bindings", "exec/attach/port-forward", "runtime telemetry"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Pod recreation and token expiry are not treated as complete eradication", ["Pod recreation не равен eradication", "token expiry не равен полной credential revocation"].every(term => cloudDevsecopsTheoryBody.includes(term))]
];
const failedKubernetesIncidentResponseContracts = kubernetesIncidentResponseContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedKubernetesIncidentResponseContracts.length) fail("Kubernetes incident-response contracts failed: " + failedKubernetesIncidentResponseContracts.join("; "));
const kubernetesIncidentMapContracts = [
  ["triage captures workload identity and incident timeline", "Pod UID"],
  ["evidence and RBAC persistence are preserved", "audit evidence"],
  ["containment validates CNI and lateral movement", "CNI enforcement"],
  ["eradication and recovery use trusted baseline", "trusted baseline"]
];
const failedKubernetesIncidentMapContracts = kubernetesIncidentMapContracts.filter(([, term]) => !cloudDevsecopsMapHtml.includes(term)).map(([name]) => name);
if (failedKubernetesIncidentMapContracts.length) fail("Kubernetes incident-response map contracts failed: " + failedKubernetesIncidentMapContracts.join("; "));





const kubernetesControlPlaneContracts = [
  ["API server exposure and trusted network paths are reviewed", ["API server", "public endpoint", "private endpoint", "rate limiting"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Authentication and authorization are distinct and authorizer configuration is version-aware", ["identity mapping", "authorization", "authorizer modes", "конфигурации конкретной версии"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Impersonation permissions are treated as privileged and audited", ["impersonation", "строго ограничены и аудированы"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["etcd access uses protected network and TLS controls", ["etcd", "TLS/mTLS", "control-plane components"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["etcd backup is protected and restoration is tested", ["Backup etcd", "изолированной среде", "происхождения и целостности"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Kubelet API authentication and authorization are hardened", ["Kubelet API", "anonymous authentication", "webhook authentication/authorization"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Namespace is not treated as a complete tenant security boundary", ["Namespace — scope", "не универсальная граница безопасности", "отдельные clusters"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Tenant isolation covers resource, storage and network controls", ["ResourceQuota", "LimitRange", "PersistentVolumes", "cross-namespace"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Shared cluster services and node pools are treated as privileged trust boundaries", ["Ingress controllers", "CSI drivers", "CNI agents", "node pools"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Taints and tolerations are not misrepresented as standalone security controls", ["не самостоятельные security controls", "node labels"].every(term => cloudDevsecopsTheoryBody.includes(term))]
];
const failedKubernetesControlPlaneContracts = kubernetesControlPlaneContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedKubernetesControlPlaneContracts.length) fail("Kubernetes control-plane contracts failed: " + failedKubernetesControlPlaneContracts.join("; "));
const kubernetesControlPlaneMapContracts = [
  ["API server and etcd boundary", "API server and etcd boundary"],
  ["Kubelet and node access", "Kubelet, identity and node access"],
  ["Tenant and shared-service isolation", "Tenant and shared-service isolation"],
  ["Effective boundary validation", "Verify effective boundaries"]
];
const failedKubernetesControlPlaneMapContracts = kubernetesControlPlaneMapContracts.filter(([, label]) => !cloudDevsecopsMapHtml.includes(label)).map(([name]) => name);
if (failedKubernetesControlPlaneMapContracts.length) fail("Kubernetes control-plane map contracts failed: " + failedKubernetesControlPlaneMapContracts.join("; "));



const kubernetesRuntimeSecurityContracts = [
  ["CRI, containerd and OCI runtime responsibilities are distinguished", ["Container Runtime Interface (CRI)", "containerd", "OCI runtime", "RuntimeClass"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Container runtime socket access is treated as privileged node access", ["containerd or CRI socket", "hostPath", "node workloads"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Container escape causes include kernel, runtime and configuration boundaries", ["Container escape", "host kernel", "container runtime/OCI runtime", "runtime socket"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Linux capability sets and CAP_SYS_ADMIN risk are covered", ["effective, permitted, inheritable, bounding и ambient sets", "CAP_SYS_ADMIN", "drop: ALL"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["seccomp RuntimeDefault and Localhost profiles are distinguished", ["seccompProfile", "RuntimeDefault", "Localhost profile", "seccomp user notification"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["AppArmor and SELinux policy models are not conflated", ["AppArmor", "SELinux", "type enforcement", "unconfined"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Kernel exposure through host namespaces, mounts and devices is addressed", ["hostPID", "hostNetwork", "hostIPC", "device passthrough", "mount propagation"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Kernel and runtime patching are treated as preventive controls", ["Kernel patching", "container runtime", "kubelet", "node image lifecycle"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["eBPF and Falco detection limitations and sensor coverage are covered", ["eBPF-based sensors", "Falco", "dropped events", "sensor downtime"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Runtime events are correlated with workload and node identity", ["Pod UID", "container ID", "image digest", "Kubernetes audit events"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Cordon and drain are distinguished during node incident response", ["cordon запрещает новое scheduling", "drain может прервать workload", "volatile evidence"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Compromised nodes are recovered from a trusted image rather than manual cleanup", ["reimage", "immutable node image", "trusted immutable image", "post-recovery validation"].every(term => cloudDevsecopsTheoryBody.includes(term))]
];
const failedKubernetesRuntimeSecurityContracts = kubernetesRuntimeSecurityContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedKubernetesRuntimeSecurityContracts.length) fail("Kubernetes runtime security contracts failed: " + failedKubernetesRuntimeSecurityContracts.join("; "));
const kubernetesRuntimeMapContracts = [
  ["Runtime stack and node boundary", "Runtime stack and node boundary"],
  ["Least privilege and syscall restrictions", "Least privilege and syscall restrictions"],
  ["Kernel and mandatory access controls", "Kernel and mandatory access controls"],
  ["Runtime telemetry and node recovery", "Runtime telemetry and node recovery"]
];
const failedKubernetesRuntimeMapContracts = kubernetesRuntimeMapContracts.filter(([, label]) => !cloudDevsecopsMapHtml.includes(label)).map(([name]) => name);
if (failedKubernetesRuntimeMapContracts.length) fail("Kubernetes runtime map contracts failed: " + failedKubernetesRuntimeMapContracts.join("; "));


const kubernetesSandboxIsolationContracts = [
  ["Standard OCI containers are distinguished from user-space kernel sandboxes", ["ordinary OCI container", "shared host kernel", "gVisor", "user-space kernel"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["gVisor Sentry mediates the workload syscall interface in user space", ["gVisor", "Sentry", "system calls", "user-space kernel"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["MicroVM isolation and guest-kernel boundary are described", ["Kata Containers", "guest kernel", "hypervisor/virtualization boundary", "virtual devices"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Firecracker is not misrepresented as a universal Kubernetes runtime handler", ["Firecracker", "не следует считать Firecracker автоматическим Kubernetes runtime handler"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["RuntimeClass handler availability and fail-closed behavior are validated", ["RuntimeClass", "runtimeClassName", "handler", "fail-closed"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["RuntimeClass scheduling constraints and overhead are covered", ["nodeSelector", "tolerations", "overhead", "capacity planning"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Untrusted code receives a separate execution profile", ["недоверенным", "execution worker", "production secrets", "host credentials"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Sandbox execution results remain untrusted data", ["Результаты выполнения считай недоверенными", "content type", "не исполняй их автоматически"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Sandboxing is not treated as a replacement for network policy", ["Sandbox runtime не заменяет NetworkPolicy", "CNI", "metadata endpoints"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Storage and cross-tenant data boundaries remain independently enforced", ["CSI driver", "cross-tenant", "PVC", "cleanup"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["ServiceAccount token and cloud identity exposure are constrained", ["automountServiceAccountToken", "projected token", "cloud instance credentials"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Shared-kernel and virtualization side-channel risks are not dismissed by resource limits", ["cache and timing side channels", "Resource limits уменьшают denial-of-service, но не доказывают отсутствие side channels"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Admission policy enforces sandbox selection across workload creation paths", ["RuntimeClass", "fail closed", "CronJobs", "ephemeral containers", "break-glass"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Sandbox runtime, guest kernel and VMM supply chain are verified", ["guest kernel image", "VMM/hypervisor packages", "immutable digests", "provenance"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Isolation validation includes compatibility and negative/positive tests", ["negative/positive isolation", "resource exhaustion tests", "остаточные риски"].every(term => cloudDevsecopsTheoryBody.includes(term))]
];
const failedKubernetesSandboxIsolationContracts = kubernetesSandboxIsolationContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedKubernetesSandboxIsolationContracts.length) fail("Kubernetes sandbox isolation contracts failed: " + failedKubernetesSandboxIsolationContracts.join("; "));
const kubernetesSandboxMapSteps = visualStepData.find(item => item.id === "cloud-devsecops")?.steps || [];
const kubernetesSandboxMapContracts = [
  ["Select the isolation boundary", ["Shared-kernel OCI", "user-space kernel", "microVM", "host kernel", "guest kernel", "VMM/hypervisor"]],
  ["Bind RuntimeClass to prepared nodes", ["runtimeClassName", "configured handler", "nodeSelector", "tolerations", "runtime overhead", "node drift"]],
  ["Isolate tenant identity, network and storage", ["ServiceAccount/token", "cloud credentials", "metadata access", "ingress/egress", "PVC/CSI", "CNI NetworkPolicy", "storage ACL", "cross-tenant access"]],
  ["Enforce, verify and maintain the sandbox", ["admission fail-closed", "exception paths", "RBAC", "Pod creation paths", "image provenance", "guest kernel/VMM/runtime patching", "negative/positive isolation tests", "recovery path"]]
].map(([name, terms]) => [
  name,
  cloudDevsecopsMapHtml.includes(name) && terms.every(term => cloudDevsecopsMapHtml.includes(term))
]);
const failedKubernetesSandboxMapContracts = kubernetesSandboxMapContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedKubernetesSandboxMapContracts.length) {
  fail("Kubernetes sandbox isolation map contracts failed: " + failedKubernetesSandboxMapContracts.join("; "));
}

const kubernetesMultiTenantTheoryContracts = [
  ["Namespaces are not treated as complete security boundaries", ["Namespace", "не является полноценной security boundary", "cluster-scoped", "Node-level compromise"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["ResourceQuota aggregate limits and admission behavior are covered", ["ResourceQuota", "aggregate consumption", "API server отклоняет", "не означает автоматическое завершение"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["LimitRange defaults and ResourceQuota are distinguished", ["LimitRange", "defaults", "ResourceQuota", "суммарное потребление"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["CPU throttling and memory OOM behavior are distinguished", ["CPU throttling", "memory limit", "OOM kill", "CPU request"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Noisy-neighbor resource dimensions extend beyond CPU and memory", ["disk and inode exhaustion", "PID exhaustion", "connection tracking pressure", "API request floods"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Shared ingress, DNS and service mesh authorization risks are covered", ["Общий ingress controller", "DNS query policy", "mTLS", "Authorization"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["NetworkPolicy CNI dependency and selector semantics are covered", ["CNI/plugin реализует", "namespaceSelector и podSelector", "AND", "hostNetwork"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["PVC/PV/CSI and backup lifecycle cross-tenant risks are addressed", ["PersistentVolumeClaim namespaced", "PersistentVolume и StorageClass cluster-scoped", "CSI", "reclaimPolicy", "encryption key separation"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Node pool placement controls are protected from tenant modification", ["taints/tolerations", "NodeRestriction", "Защищай node labels и taints", "DaemonSets"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Shared controllers and cluster-scoped RBAC are included in tenant threat model", ["CoreDNS", "ClusterRoleBindings", "admission webhooks", "tenant-controlled configuration"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Tenant isolation validation includes negative tests and resource exhaustion", ["negative/positive test results", "resource exhaustion tests", "effective RBAC", "storage audit"].every(term => cloudDevsecopsTheoryBody.includes(term))],
  ["Quota, scheduling, fairness and PDB semantics are not conflated", ["не резервирует физическую ёмкость node", "Priority/preemption", "PDB", "не предотвращает node failure"].every(term => cloudDevsecopsTheoryBody.includes(term))]
];
const failedKubernetesMultiTenantTheoryContracts = kubernetesMultiTenantTheoryContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (failedKubernetesMultiTenantTheoryContracts.length) {
  fail("Kubernetes multi-tenant theory contracts failed: " + failedKubernetesMultiTenantTheoryContracts.join("; "));
}
const kubernetesMultiTenantMapContracts = [
  ["Define tenant trust and cluster boundaries", ["Namespace is not a hard security boundary", "cluster-scoped resources", "node-level blast radius"]],
  ["Enforce resource budgets and noisy-neighbor limits", ["ResourceQuota and LimitRange", "CPU/memory requests and limits", "ephemeral storage", "noisy-neighbor"]],
  ["Verify network, DNS, gateway and storage separation", ["Default-deny ingress and egress", "CNI enforcement", "service mesh", "cross-tenant data access"]],
  ["Separate nodes and secure shared control services", ["Node pool separation", "NodeRestriction", "shared CoreDNS", "negative/positive tests"]]
].map(([name, terms]) => [
  name,
  kubernetesSandboxMapSteps.some(step => step.label === name && terms.every(term => step.detail.includes(term)))
]);
const failedKubernetesMultiTenantMapContracts = kubernetesMultiTenantMapContracts.filter(([, passed]) => !passed).map(([name]) => name);
if (kubernetesSandboxMapSteps.length !== 4 || failedKubernetesMultiTenantMapContracts.length) {
  fail("Kubernetes multi-tenant map contracts failed: " + failedKubernetesMultiTenantMapContracts.join("; "));
}


const kubernetesMultiTenantQuestions = (expansion["cloud-devsecops"] || []).filter(question =>
  /^cloud-devsecops-q(?:9|10|11|12|13|14)$/.test(question.id)
);
const expectedMultiTenantQuestionIds = [
  "cloud-devsecops-q9",
  "cloud-devsecops-q10",
  "cloud-devsecops-q11",
  "cloud-devsecops-q12",
  "cloud-devsecops-q13",
  "cloud-devsecops-q14"
];
const actualMultiTenantQuestionIds = kubernetesMultiTenantQuestions.map(question => question.id);
if (
  expectedMultiTenantQuestionIds.some(id => !actualMultiTenantQuestionIds.includes(id)) ||
  kubernetesMultiTenantQuestions.length !== expectedMultiTenantQuestionIds.length ||
  kubernetesMultiTenantQuestions.some(question =>
    !Array.isArray(question.a) || question.a.length !== 4 ||
    !Number.isInteger(question.correct) || question.correct < 0 || question.correct > 3 ||
    !question.why || !Array.isArray(question.tags) ||
    !question.tags.includes("kubernetes-multitenancy")
  )
) {
  fail("Kubernetes multi-tenant question contracts failed: expected six valid scenario questions q9-q14");
}





const visualSequenceContracts = [
  ["osi", ["Данные приложения", "Транспорт", "Сетевой уровень", "Канальный уровень"]],
  ["subnet-cidr", ["CIDR-префикс", "Маска подсети", "Границы сети", "Ёмкость и исключения"]],
  ["lnet-route", ["Destination", "Longest prefix match", "Next hop", "Egress"]],
  ["win-kerberos", ["AS exchange", "TGT", "TGS exchange", "Service authentication"]],
  ["web-owasp-injection", ["Untrusted source", "Interpreter sink", "Contextual control", "Regression evidence"]],
  ["web-sessions-auth", ["Authenticate", "Rotate session", "Cookie controls", "Revoke and authorize"]],
  ["cloud-iam-secrets", ["Workload identity", "Trust and token validation", "Authorization policy", "Secret retrieval"]],
  ["soc-attack-detection", ["Behavior hypothesis", "Telemetry and context", "Detection logic", "Validation and tuning"]],
  ["ir-lifecycle", ["Preparation", "Detection and analysis", "Containment and eradication", "Recovery and lessons learned"]],
  ["dfir-disk-images", ["Acquisition", "Integrity check", "Read-only analysis", "Findings"]]
];
const failedVisualSequenceContracts = visualSequenceContracts.filter(function(contract) {
  const html = visualMapHtml(contract[0]);
  let previous = -1;
  for (const label of contract[1]) {
    const position = html.indexOf('data-step-label="' + label + '"');
    if (position <= previous) return true;
    previous = position;
  }
  return false;
}).map(function(contract) { return contract[0]; });
if (failedVisualSequenceContracts.length) fail("Visual step sequence contracts failed: " + failedVisualSequenceContracts.join(", "));

const additionalVisualSequenceContracts = [
  ["network-diagnostics", ["Link", "Address", "Name and route", "Service"]],
  ["nsec-firewall", ["Packet arrival", "Rule evaluation", "State tracking", "Decision and logs"]],
  ["win-active-directory", ["Identity objects", "Domain controller", "Kerberos", "Policy and audit"]],
  ["ir-evidence", ["Identify source", "Preserve", "Integrity", "Analyze copy"]],
  ["dfir-memory-network", ["Volatile state", "Artifact extraction", "Correlation", "Confidence"]],
  ["cloud-network-logging", ["Network boundary", "Route and connectivity", "Traffic enforcement", "Telemetry and detection"]],
  ["linux-permissions", ["Identity", "Mode bits", "Access decision", "Least privilege"]],
  ["web-api-security", ["Authenticate principal", "Authorize function", "Authorize object", "Limit and audit"]],
  ["tcp-udp-ports", ["Transport choice", "TCP connection path", "UDP datagram path", "Socket delivery and teardown"]],
  ["wifi", ["Discovery", "802.11 authentication", "Association and 802.1X/EAP", "Key establishment and access"]]
];
const failedAdditionalVisualSequenceContracts = additionalVisualSequenceContracts.filter(function(contract) {
  const steps = visualStepData.find(item => item.id === contract[0])?.steps || [];
  let previous = -1;
  for (const label of contract[1]) {
    const position = steps.findIndex(step => step.label === label);
    if (position <= previous) return true;
    previous = position;
  }
  return false;
}).map(function(contract) { return contract[0]; });
if (failedAdditionalVisualSequenceContracts.length) fail("Additional visual step sequence contracts failed: " + failedAdditionalVisualSequenceContracts.map(id => id + " actual=" + JSON.stringify(visualStepData.find(item => item.id === id)?.steps.map(step => step.label) || [])).join("; "));

const protocolSequenceContracts = [
  ["dhcp", ["Discover · UDP 68→67", "Offer · yiaddr + options", "Request · option 50/54", "ACK · lease active"]],
  ["nat-routing", ["Route lookup", "Conntrack state", "SNAT/PAT mapping", "Reverse translation"]],
  ["http-tls", ["Transport setup", "TLS handshake", "Certificate validation", "HTTP exchange"]],
  ["nsec-dns", ["Client query", "Recursive resolution", "Chain validation", "Result and policy"]],
  ["win-identity-acl", ["Security principal", "Access token", "ACL evaluation", "Access decision"]],
  ["arch-ethernet-mac", ["Device controller", "DMA mapping", "IOMMU and interrupt", "Driver completion"]],
  ["arch-dhcp-dns-nat", ["UEFI firmware", "Secure Boot policy", "OS loader", "Kernel startup"]],
  ["arch-http-tls", ["Граница гипервизора", "Граница контейнера", "Механизмы защиты ядра", "Укрепление рабочей среды"]],
  ["ethernet-mac", ["Формирование кадра", "Обучение коммутатора", "Решение о пересылке", "Доставка и обновление"]],
  ["lnet-http", ["Name and route", "TCP/TLS", "HTTP request", "Response analysis"]]
];
const failedProtocolSequenceContracts = protocolSequenceContracts.filter(function(contract) {
  const html = visualMapHtml(contract[0]);
  let previous = -1;
  for (const label of contract[1]) {
    const position = html.indexOf('data-step-label="' + label + '"');
    if (position <= previous) return true;
    previous = position;
  }
  return false;
}).map(function(contract) { return contract[0]; });
if (failedProtocolSequenceContracts.length) fail("Protocol sequence contracts failed: " + failedProtocolSequenceContracts.join(", "));

const protocolAccuracyContracts = [
  ["HTTP/TLS map distinguishes TCP-based HTTP from HTTP/3 over QUIC/UDP", ["HTTP/1.1", "HTTP/2", "TCP", "HTTP/3", "QUIC", "UDP", "TLS 1.3"].every(term => visualMapHtml("http-tls").includes(term))],
  ["DHCP DORA map distinguishes an offer from a committed lease", ["клиент ещё не обязан использовать предложение", "DHCPACK подтверждает параметры", "срок аренды"].every(term => visualMapHtml("dhcp").includes(term))],
  ["NAT map describes stateful reverse translation rather than treating NAT as a firewall", ["conntrack entry", "внутреннему адресу", "timeout"].every(term => visualMapHtml("nat-routing").includes(term))],
  ["DNS security map assigns chain validation to the recursive resolver", ["recursive resolver", "DNSSEC records", "DS/DNSKEY", "RRSIG", "bogus"].every(term => visualMapHtml("nsec-dns").toLowerCase().includes(term.toLowerCase()))],
  ["Windows access map distinguishes SID identity, access token and DACL/ACE evaluation", ["SID", "token", "DACL", "ACE"].every(term => visualMapHtml("win-identity-acl").includes(term))],
  ["DMA map distinguishes DMA mapping, IOMMU restriction and completion interrupt", ["DMA", "IOMMU", "MSI/MSI-X", "softirq"].every(term => visualMapHtml("arch-ethernet-mac").includes(term))],
  ["Ethernet switching map distinguishes MAC learning, known unicast and unknown-unicast flooding", ["source MAC", "destination MAC", "known unicast", "неизвестный"].every(term => visualMapHtml("ethernet-mac").includes(term))],
  ["HTTP theory documents HTTP/3 over QUIC/UDP", ["HTTP/3", "QUIC поверх UDP"].every(term => theoryBlocks.find(item => item.id === "http-tls")?.body.includes(term))],
  ["DNS map distinguishes NXDOMAIN, NODATA and resolver validation", ["NXDOMAIN", "NODATA", "SERVFAIL", "DNSSEC", "recursive resolver"].every(term => visualMapHtml("dns").includes(term))],
  ["HTTP/TLS map includes SNI, ALPN and SAN identity checks plus upstream separation", ["SNI", "ALPN", "SAN/hostname", "upstream", "redirects"].every(term => visualMapHtml("http-tls").includes(term))]
];
const failedProtocolAccuracyContracts = protocolAccuracyContracts.filter(contract => !contract[1]).map(contract => contract[0]);
if (failedProtocolAccuracyContracts.length) fail("Protocol accuracy contracts failed: " + failedProtocolAccuracyContracts.join(", "));

const wifiAccuracyContracts = [
  ["Wi-Fi map separates discovery, 802.11 authentication, association/EAP and key establishment", ["Discovery", "802.11 authentication", "Association and 802.1X/EAP", "Key establishment and access"].every(term => visualMapHtml("wifi").includes(term))],
  ["Wi-Fi theory states 802.11 authentication precedes association", /802\.11 Authentication[\s\S]{0,300}предшествует Association/.test(theoryBlocks.find(item => item.id === "wifi")?.body || "")],
  ["Wi-Fi theory distinguishes WPA3 SAE before association from Enterprise EAP after association", ["SAE — обмен аутентификации до Association", "802.1X и EAP после Association"].every(term => theoryBlocks.find(item => item.id === "wifi")?.body.includes(term))],
  ["Wi-Fi theory includes the post-authentication four-way key handshake", /4-way handshake/.test(theoryBlocks.find(item => item.id === "wifi")?.body || "")]
];
const failedWifiAccuracyContracts = wifiAccuracyContracts.filter(contract => !contract[1]).map(contract => contract[0]);
if (failedWifiAccuracyContracts.length) fail("Wi-Fi accuracy contracts failed: " + failedWifiAccuracyContracts.join(", "));

const securityArchitectureAccuracyContracts = [
  ["Kerberos distinguishes TGT use at TGS from service-ticket presentation to the service", ["TGT — Ticket Granting Service", "service ticket", "authenticator", "authorization"].every(term => visualMapHtml("win-kerberos").toLowerCase().includes(term.toLowerCase()))],
  ["Kerberos theory describes service-ticket encryption and optional mutual authentication", ["зашифрованный ключом учётной записи службы", "authenticator", "AP-REP", "авторизации"].every(term => theoryBlocks.find(item => item.id === "win-kerberos")?.body.includes(term))],
  ["Federated workload IAM validates claims before issuing temporary credentials", ["issuer", "audience", "subject", "STS", "краткоживущие credentials"].every(term => visualMapHtml("cloud-iam-secrets").includes(term))],
  ["Federated IAM theory separates identity assertion validation from authorization", ["облачный STS", "краткоживущие credentials", "trust policy"].every(term => theoryBlocks.find(item => item.id === "cloud-iam-secrets")?.body.includes(term))],
  ["SOC detection treats ATT&CK mapping as a hypothesis and validates telemetry against baseline", ["hypothesis", "baseline", "false positives", "false negatives"].every(term => visualMapHtml("soc-attack-detection").includes(term))],
  ["SOC theory says ATT&CK mapping is not proof of compromise", ["не доказывает компрометацию", "baseline", "независимые источники телеметрии"].every(term => theoryBlocks.find(item => item.id === "soc-attack-detection")?.body.includes(term))],
  ["IR lifecycle preserves volatile evidence where safe before destructive eradication", ["volatile evidence", "пропорциональная локализация", "root cause"].every(term => visualMapHtml("ir-lifecycle").includes(term))],
  ["IR theory balances volatile evidence collection against urgent containment", ["volatile data", "не откладывай срочную локализацию", "полномочиями и процедурой"].every(term => theoryBlocks.find(item => item.id === "ir-lifecycle")?.body.includes(term))],
  ["DFIR process includes chain of custody, verified copies and explicit uncertainty", ["chain of custody", "verified copy", "альтернативные объяснения", "уровень уверенности"].every(term => visualMapHtml("dfir-analysis-report").includes(term))],
  ["DFIR theory preserves original timestamps and evidence handling provenance", ["исходные метки времени", "chain of custody", "проверенной копией"].every(term => theoryBlocks.find(item => item.id === "dfir-analysis-report")?.body.includes(term))],
  ["DNSSEC map includes DS/DNSKEY/RRSIG validation and authenticated denial", ["DS/DNSKEY", "RRSIG", "NSEC/NSEC3", "bogus"].every(term => visualMapHtml("nsec-dns").includes(term))],
  ["DNSSEC theory explains DS delegation, signatures and denial-of-existence proofs", ["DS связывает делегирование", "RRSIG содержит подпись", "доказательство отсутствия", "не должны считаться secure"].every(term => theoryBlocks.find(item => item.id === "nsec-dns")?.body.includes(term))],
  ["Cloud network theory distinguishes route selection from successful connectivity", ["наиболее специфичный prefix", "next hop", "обратный путь", "прошёл фильтрацию"].every(term => visualMapHtml("cloud-network-logging").includes(term))],
  ["Cloud peering is not assumed to provide transitive routing", ["не следует считать его транзитивным", "transit gateway", "с обеих сторон"].every(term => visualMapHtml("cloud-network-logging").includes(term))],
  ["Cloud NAT is distinguished from inbound service publishing", ["исходящую трансляцию", "не является механизмом публикации", "NAT, firewall и route table"].every(term => visualMapHtml("cloud-network-logging").includes(term))],
  ["Cloud stateful and stateless filtering models include return-path considerations", ["stateful security group", "Stateless ACL", "ephemeral ports", "обоих направлений"].every(term => visualMapHtml("cloud-network-logging").includes(term))],
  ["VM and container maps distinguish guest-kernel and shared-host-kernel boundaries", ["Граница гипервизора", "гостевое ядро", "Граница контейнера", "ядро хоста"].every(term => visualMapHtml("arch-http-tls").includes(term))],
  ["Container map separates namespaces from cgroup resource accounting", ["Namespaces изолируют представление ресурсов", "cgroups учитывают и ограничивают"].every(term => visualMapHtml("arch-http-tls").includes(term))],
  ["VM and container theory explains shared-kernel risks and layered hardening", ["разделяют ядро хоста", "namespaces", "cgroups", "seccomp", "AppArmor/SELinux", "rootless"].every(term => theoryBlocks.find(item => item.id === "arch-http-tls")?.body.includes(term))],
  ["Virtual network theory distinguishes NAT, bridged, host-only and internal reachability", ["port forwarding", "внешнему L2-сегменту", "internal network", "дополнительные адаптеры"].every(term => theoryBlocks.find(item => item.id === "arch-routing-wifi")?.body.includes(term))],
  ["Container networking theory explains veth, bridge, network namespace and published-port exposure", ["network namespace", "veth", "masquerade/NAT", "0.0.0.0", "Host network mode"].every(term => theoryBlocks.find(item => item.id === "arch-routing-wifi")?.body.includes(term))]
];
const failedSecurityArchitectureAccuracyContracts = securityArchitectureAccuracyContracts.filter(contract => !contract[1]).map(contract => contract[0]);
if (failedSecurityArchitectureAccuracyContracts.length) fail("Security architecture accuracy contracts failed: " + failedSecurityArchitectureAccuracyContracts.join(", "));

const visualMapQualityChecks = [
  ["all 400 visual steps have meaningful descriptions", visualStepDetails.length === 400 && visualStepDetails.every(step => step.detail.trim().length >= 20)],
  ["flow diagram supporting text meets WCAG AA normal-text contrast", styles.includes(".learning-flow-message{") && styles.includes("color:#5f748c") && contrastRatio("#5f748c", "#ffffff") >= 4.5],
  ["100 lesson map definitions are unique in source", mapRegistryIds.length === 100 && duplicateSourceIds(mapRegistryIds).length === 0],
  ["100 process diagram definitions and 17 decision definitions are unique in source", flowDiagramSourceIds.length === 100 && duplicateSourceIds(flowDiagramSourceIds).length === 0 && decisionDiagramSourceIds.length === 17 && duplicateSourceIds(decisionDiagramSourceIds).length === 0],
  ["TCP and UDP are shown as separate transport paths", visualCore.includes("Independent UDP path") && visualCore.includes("no handshake or delivery guarantee") && visualCore.includes("TCP stream vs UDP datagram")],
  ["DNSSEC validation is conditional and hash is not treated as authentication", visualCore.includes("DNSSEC validation depends on resolver policy") && visualCore.includes("For integrity alone use a hash; for keyed authenticity use a MAC or signature")],
  ["visual steps contain no generic placeholder language", !/Практика с безопасными|Cloud control checklist|JSON policy inspection|Печатает синтетический checklist|Показывает локальный пример policy JSON/i.test(visualStepDetails.map(step => step.detail).join(" "))],
  ["cloud shared-responsibility map covers service/control/data planes", ["IaaS", "Control plane", "Data plane", "владельца"].every(term => cloudMapText("cloud-shared-responsibility").includes(term))],
  ["cloud IAM map covers workload identity and token/policy validation", ["Workload identity", "issuer", "audience", "STS", "Authorization policy", "Secret retrieval"].every(term => cloudMapText("cloud-iam-secrets").includes(term))],
  ["cloud network map covers segmentation and telemetry", ["VPC/VNet", "Route and connectivity", "security-group", "network-ACL", "flow"].every(term => cloudMapText("cloud-network-logging").includes(term))],
  ["cloud DevSecOps map covers untrusted-code isolation, provenance and immutable promotion", ["недоверенный PR", "builder identity", "тот же проверенный digest", "runtime"].every(term => cloudMapText("cloud-devsecops").includes(term))],
  ["visual map steps expose current state accessibly", /aria-current=/.test(visualCore) && /aria-pressed=/.test(visualCore)],
  ["visual map progress exposes accessible values", /role="progressbar"/.test(visualCore) && /aria-valuenow=/.test(visualCore) && /setAttribute\("aria-valuenow"/.test(app)],
  ["visual maps support arrow and Home/End keyboard navigation", /view\.addEventListener\("keydown"/.test(app) && /ArrowRight/.test(app) && /ArrowLeft/.test(app) && /key==="Home"/.test(app) && /key==="End"/.test(app) && /buttons\[target\]\.focus\(\)/.test(app)],
  ["100 lessons render four-row subject-specific diagrams", visualDiagramData.length === 100 && visualDiagramData.every(item => item.rows === 4)],
  ["process diagram highlight follows the selected lesson step", /data-diagram-step/.test(visualCore) && /classList.toggle\("active",Number\(node.dataset.diagramStep\)===index\)/.test(app)],
  ["process diagrams show domain-specific evidence and consistent arrow direction", ["DHCPDISCOVER", "ARP Request", "RRset lookup", "Conntrack table", "SYN-ACK", "ClientHello"].every(term => visualCore.includes(term)) && !visualCore.includes(',"←",')],
  ["Wi-Fi diagram separates 802.11 association, 802.1X/RADIUS and DHCP", ["802.11 association", "802.1X EAP", "RADIUS server", "DHCP and network services"].every(term => visualCore.includes(term))],
  ["Firewall diagram distinguishes ordered policy, state and evidence", ["ordered rules", "Connection tracker", "Rule ID + tuple + timestamp"].every(term => visualCore.includes(term))],
  ["VPN diagram includes identity, routes/DNS and MTU-relevant protected path", ["Peer identity", "Routes and DNS policy", "Encapsulation → decrypt", "MTU"].every(term => visualCore.includes(term))],
  ["Segmentation diagram validates inter-zone least privilege", ["Trust zones", "Policy boundary", "Inter-zone flow", "Positive and negative tests"].every(term => visualCore.includes(term))],
  ["Packet analysis diagram separates capture filter, display filter and evidence correlation", ["Capture filter", "Display filter", "Wireshark filter", "Correlate retransmission"].every(term => visualCore.includes(term))],
  ["Linux interface diagram includes namespace and link counters", ["Network namespace", "Interface inventory", "RX/TX errors and drops"].every(term => visualCore.includes(term))],
  ["Linux routing diagram includes policy rules and next-hop resolution", ["ip rule", "fwmark", "Longest prefix match", "ARP/NDP"].every(term => visualCore.includes(term))],
  ["Linux DNS diagram separates NSS, per-link resolver and DoH", ["NSS / resolver API", "Per-link DNS policy", "getent", "browser DoH"].every(term => visualCore.includes(term))],
  ["Linux connectivity diagram distinguishes transport and application tests", ["Neighbor / gateway", "TCP / UDP", "curl/TLS/HTTP"].every(term => visualCore.includes(term))],
  ["Linux sockets diagram includes namespace and bind-address reachability", ["Network namespace", "Kernel socket table", "Bind address", "published port"].every(term => visualCore.includes(term))],
  ["Linux packet path diagram includes capture point and PMTU", ["tcpdump", "asymmetric return path", "PMTU", "packet drops"].every(term => visualCore.includes(term))],
  ["Linux HTTP diagram preserves hostname and proxy-origin separation", ["SNI", "SAN", "Host/:authority", "upstream timing"].every(term => visualCore.includes(term))],
  ["Linux troubleshooting diagram includes falsifiable hypothesis and rollback", ["Testable hypothesis", "falsifying evidence", "rollback", "Conclusion and confidence"].every(term => visualCore.includes(term))],
  ["Linux security baseline diagram covers threat model and controlled change", ["trust boundary", "Threat model", "Baseline", "rollback", "confidence"].every(term => visualCore.includes(term))],
  ["Linux identity diagram separates NSS, PAM and runtime credentials", ["NSS lookup", "supplementary groups", "PAM", "Process credentials"].every(term => visualCore.includes(term))],
  ["Linux permissions diagram covers ACL mask and MAC controls", ["POSIX ACL", "ACL mask", "capabilities", "SELinux/AppArmor"].every(term => visualCore.includes(term))],
  ["Linux sudo diagram covers policy matching and environment filtering", ["sudo policy", "wildcard", "env_reset", "Audit event"].every(term => visualCore.includes(term))],
  ["Linux package security diagram covers repository trust and runtime patch verification", ["Signed metadata", "Signed-By", "backport", "Runtime verification"].every(term => visualCore.includes(term))],
  ["Linux service hardening diagram covers socket activation and process exposure", ["socket activation", "cgroup", "bind address", "rollback"].every(term => visualCore.includes(term))],
  ["Linux logging diagram covers boot context and evidence custody", ["boot ID", "clock skew", "Timeline", "acquisition context"].every(term => visualCore.includes(term))],
  ["Linux SSH diagram covers host identity, effective policy and session audit", ["Host key verification", "Match blocks", "sshd -T -C", "Session"].every(term => visualCore.includes(term))],
  ["motherboard lesson diagram covers board components and buses", ["arch-network-devices", "CPU and RAM", "Chipset", "PCIe bus", "Storage and USB"].every(term => visualCore.includes(term))],
  ["DMA and interrupt lesson diagram covers DMA, IOMMU and deferred handling", ["arch-ethernet-mac", "DMA engine", "IOMMU", "MSI-X", "softirq"].every(term => visualCore.includes(term))],
  ["virtual memory lesson diagram covers MMU, page tables, TLB and page faults", ["arch-ip-subnet", "MMU", "Page tables", "TLB", "Page fault"].every(term => visualCore.includes(term))],
  ["UEFI lesson diagram covers firmware, Secure Boot and OS loader", ["arch-dhcp-dns-nat", "UEFI firmware", "Secure Boot", "EFI application", "OS Loader"].every(term => visualCore.includes(term))],
  ["process and syscall lesson diagram covers threads, privilege transition and scheduling", ["arch-tcp-udp-ports", "System call", "privilege transition", "Scheduler", "context switches"].every(term => visualCore.includes(term))],
  ["virtualization lesson diagram distinguishes hypervisor VMs from shared-kernel containers", ["arch-http-tls", "Hypervisor boundary", "Container boundary", "namespaces isolate resource views", "shares the host kernel"].every(term => visualCore.includes(term))],
  ["virtual networks lesson diagram covers vNIC, virtual switch and isolation modes", ["arch-routing-wifi", "Virtual NIC and namespace", "Virtual switch or bridge", "Network mode and port mapping", "Verify isolation boundary"].every(term => visualCore.includes(term))],
  ["motherboard lesson interactive map follows the motherboard and bus topic", ["Motherboard", "Chipset and buses", "Power and firmware", "I/O topology"].every(label => visualMapHtml("arch-network-devices").includes('data-step-label="'+label+'"'))],
  ["DMA lesson interactive map follows controller, DMA mapping and interrupt handling", ["Device controller", "DMA mapping", "IOMMU and interrupt", "Driver completion"].every(label => visualMapHtml("arch-ethernet-mac").includes('data-step-label="'+label+'"'))],
  ["UEFI lesson interactive map follows firmware and operating-system boot", ["UEFI firmware", "Secure Boot policy", "OS loader", "Kernel startup"].every(label => visualMapHtml("arch-dhcp-dns-nat").includes('data-step-label="'+label+'"'))],
  ["process lesson interactive map follows process, syscall and scheduling", ["Process and threads", "System call", "Scheduler", "Return to user space"].every(label => visualMapHtml("arch-tcp-udp-ports").includes('data-step-label="'+label+'"'))],
  ["TCP and UDP interactive map presents independent transport paths rather than one sequence", ["Transport choice", "TCP connection path", "UDP datagram path", "Socket delivery and teardown"].every(label => visualMapHtml("tcp-udp-ports").includes('data-step-label="'+label+'"'))],
  ["virtualization lesson interactive map follows hypervisor and container isolation", ["Граница гипервизора", "Граница контейнера", "Механизмы защиты ядра", "Укрепление рабочей среды"].every(label => visualMapHtml("arch-http-tls").includes('data-step-label="'+label+'"'))],
  ["virtual network lesson interactive map follows virtual interfaces and isolation modes", ["Virtual NIC and namespace", "Virtual switch or bridge", "Network mode and port mapping", "Verify isolation boundary"].every(label => visualMapHtml("arch-routing-wifi").includes('data-step-label="'+label+'"'))],
  ["cryptography decision map uses a valid confidentiality branch and distinguishes hash, MAC and signature", visualCore.includes("Is confidentiality required together with integrity protection?") && visualCore.includes("approved AEAD mode") && visualCore.includes("For integrity alone use a hash; for keyed authenticity use a MAC or signature")],
  ["cloud responsibility decision is scoped to the selected service model and preserves shared duties", visualCore.includes("Is this control inherited from the provider under the selected service model?") && visualCore.includes("Confirm service model: IaaS, PaaS or SaaS, and note shared duties")],
  ["DFIR decision stops on acquisition hash mismatch and preserves verified working copies", visualCore.includes("Do acquisition hashes match?") && visualCore.includes("Stop analysis and investigate acquisition errors") && visualCore.includes("analyze a working copy")],
  ["authorized reconnaissance decision blocks targets outside written scope", visualCore.includes("Is the target explicitly in scope?") && visualCore.includes("Stop and obtain written authorization") && visualCore.includes("Keep findings inside the approved scope")],
  ["web API decision separates token validation from function and object authorization", visualCore.includes("Is the token valid?") && visualCore.includes("Check function-level permission") && visualCore.includes("Check object, tenant and field access")],
  ["incident response decision ties containment to ongoing harm and evidence preservation", visualCore.includes("Is active harm continuing?") && visualCore.includes("Contain proportionately and preserve evidence") && visualCore.includes("Remove root cause after evidence needs are met")],
  ["DNS security decision distinguishes signed data from resolver validation state", visualCore.includes("Is the answer DNSSEC signed?") && visualCore.includes("Validate chain of trust and signatures") && visualCore.includes("secure, insecure or bogus")],
  ["firewall decision applies default deny when no explicit rule matches", visualCore.includes("Does an explicit rule match the flow?") && visualCore.includes("Apply the default policy and inspect logs") && visualCore.includes("deny by default")],
  ["Windows access decision evaluates token membership before DACL rights", visualCore.includes("Does the access token contain the required SID?") && visualCore.includes("Evaluate requested access against the DACL") && visualCore.includes("ACE order")],
  ["network diagnostics decision checks link state before IP, route and service layers", visualCore.includes("Link is UP?") && visualCore.includes("Check cable, radio and AP association") && visualCore.includes("Test DNS and route separately")],
  ["vulnerability validation decision separates affected-build evidence from backport applicability", visualCore.includes("Is the exact build affected?") && visualCore.includes("Check backport and applicability evidence") && visualCore.includes("Confirmed · false positive · needs review")],
  ["Linux network troubleshooting decision separates address/route checks from service-port checks", visualCore.includes("Does the host have a valid IP and route?") && visualCore.includes("Check DHCP, interface and prefix") && visualCore.includes("Resolve DNS, then test the service port")],
  ["SOC detection decision requires corroborating telemetry and tests benign explanations", visualCore.includes("Do independent telemetry sources support the alert?") && visualCore.includes("Collect context and compare with baseline") && visualCore.includes("Test benign explanations and detection quality")],
  ["workload IAM decision validates token claims before evaluating resource policy", visualCore.includes("Is the workload identity trusted?") && visualCore.includes("Validate audience, issuer and expiry") && visualCore.includes("Evaluate action and resource policy")],
  ["web session decision separates session validity from resource authorization and CSRF controls", visualCore.includes("Is the session valid and unexpired?") && visualCore.includes("Check authorization for this resource") && visualCore.includes("Validate CSRF, cookie flags and rotation")],
  ["virtual network decision checks attachment before forwarding and boundary policy", visualCore.includes("Is the workload attached to the intended virtual switch and segment?") && visualCore.includes("Check virtual NIC attachment, bridge or port group state") && visualCore.includes("Verify forwarding, routing and firewall policy at the virtual boundary")],
  ["sudo decision requires exact policy match and reviews command context before privileged execution", visualCore.includes("Is this exact command allowed by sudo policy?") && visualCore.includes("Stop and request an approved role or rule") && visualCore.includes("Review environment, target user and command arguments")],
  ["83 flow diagrams contain source/destination/message rows and 17 decision diagrams contain yes/no branches", flowDiagramData.length === 83 && decisionDiagramData.length === 17 && malformedDiagramIds.length === 0],
  ["all 100 diagrams have distinct row content", duplicateDiagramSignatures.length === 0],
  ["all 17 branching maps are present and render four decision states", missingDecisionDiagramIds.length === 0 && malformedDecisionDiagramIds.length === 0],
  ["all 17 decision maps keep the exact question-to-yes/no branch pairing", decisionBranchContracts.length === 17 && decisionBranchContractFailures.length === 0],
  ["system and security diagrams cover their domain-specific mechanisms: " + JSON.stringify(missingDiagramTerms), systemDiagramContentCoverage],
  ["flow and decision diagrams have responsive styling", /\.learning-flow-diagram\{/.test(styles) && /\.learning-decision-diagram\{/.test(styles) && /@media\(min-width:700px\)/.test(styles) && /@media\(max-width:480px\)/.test(styles)],
  ["learning map controls have visible keyboard focus and forced-colors support", /\.learning-map-curated \.learning-stage:focus-visible/.test(styles) && /\.learning-map-nav button:focus-visible/.test(styles) && /@media\(forced-colors:active\)/.test(styles)],
  ["diagram labels and branch text use readable mobile font sizes", styles.includes(".learning-flow-actor{") && styles.includes("font-size:11px;line-height:1.35") && styles.includes(".learning-decision-node>strong{color:#274663;font-size:13px") && styles.includes(".learning-decision-branch>strong{color:#435b72;text-align:center;font-size:12px")],
  ["legacy duplicate visual source is no longer loaded or precached", !indexHtml.includes("visual-learning.js") && !serviceWorker.includes("visual-learning.js")],
  ["every curated map has a subject-specific diagram", visualDiagramData.length === 100 && visualMapsWithoutDiagram.length === 0]
];
const failedVisualMapQualityChecks = visualMapQualityChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedVisualMapQualityChecks.length) fail("Visual map quality checks failed: " + failedVisualMapQualityChecks.join(", ") + (failedVisualMapQualityChecks.includes("cloud network map covers segmentation and telemetry") ? "; cloud map actual=" + cloudMapText("cloud-network-logging") : ""));

const reusedVisualLabels = [...visualLabelCounts.entries()].filter(([, count]) => count >= 3).sort((a, b) => b[1] - a[1]).map(([label, count]) => ({ label, count }));
const repeatedVisualDetails = [...visualDetailCounts.entries()].filter(([, count]) => count > 1).length;
const visualUnique = new Set(visualIds);
const platformSandbox = { window: {} };
vm.runInNewContext(platformSource, platformSandbox, { timeout: 1000 });
const platforms = platformSandbox.window.CA_LAB_WINDOWS;
if (!platforms || typeof platforms !== "object") fail("Windows platform registry not initialized");
const platformIds = Object.keys(platforms);
const missing = (ids, expected) => [...expected].filter(id => !ids.includes(id));
const extra = ids => ids.filter(id => !uniqueLessonIds.has(id));
const coverageIssues = [
  "theory missing: " + missing([...theoryIds], uniqueLessonIds).join(", "),
  "visual missing: " + missing([...visualUnique], uniqueLessonIds).join(", "),
  "platform missing: " + missing(platformIds, uniqueLessonIds).join(", "),
  "theory extra: " + extra([...theoryIds]).join(", "),
  "visual extra: " + extra([...visualUnique]).join(", "),
  "platform extra: " + extra(platformIds).join(", ")
].filter(value => !value.endsWith(": "));
if (theoryIds.size !== 100 || visualUnique.size !== 100 || platformIds.length !== 100 || coverageIssues.length) {
  fail("Coverage mismatch: theory=" + theoryIds.size + ", visual=" + visualUnique.size + ", platform=" + platformIds.length + "; " + coverageIssues.join("; "));
}

let windowsCommands = 0, malformedPlatformEntries = 0;
for (const entries of Object.values(platforms)) {
  if (!Array.isArray(entries)) { malformedPlatformEntries++; continue; }
  for (const entry of entries) {
    if (!Array.isArray(entry) || entry.length !== 3 || entry.some(value => typeof value !== "string" || !value.trim())) malformedPlatformEntries++;
    else windowsCommands++;
  }
}
if (malformedPlatformEntries) fail("Malformed Windows platform entries: " + malformedPlatformEntries);

const labLessons = lessons.filter(lesson => lesson.lab);
const lessonsWithCommands = lessons.filter(lesson => Array.isArray(lesson.lab?.commands));
const linuxCommands = lessonsWithCommands.reduce((sum, lesson) => sum + lesson.lab.commands.length, 0);
const lessonSectionCount = lessons.reduce((sum, lesson) => sum + (lesson.sections?.length || 0), 0);
const sectionBodyGroups = new Map();
for (const lesson of lessons) {
  for (const section of lesson.sections || []) {
    const body = String(section?.[1] || "").replace(/\s+/g, " ").trim();
    if (!body) continue;
    if (!sectionBodyGroups.has(body)) sectionBodyGroups.set(body, []);
    sectionBodyGroups.get(body).push({ lessonId: lesson.id, heading: section?.[0] || "" });
  }
}
const duplicateSectionBodies = [...sectionBodyGroups.entries()]
  .filter(([, entries]) => entries.length > 1)
  .map(([body, entries]) => ({ body, entries }));
if (duplicateSectionBodies.length) fail("Duplicate lesson practice sections: " + duplicateSectionBodies.map(item => item.entries.map(entry => entry.lessonId).join(" / ")).join("; "));
const catalogNames = [...catalogSource.matchAll(/"name"\s*:\s*"([^"]+)"/g)].map(match => match[1]);
const catalogSandbox = { window: {} };
vm.runInNewContext(catalogSource, catalogSandbox, { timeout: 1000 });
const catalogEntries = catalogSandbox.window.CA_LAB_CATALOG || [];
const wslCatalog = catalogEntries.find(item => item.id === "wsl");
const dockerCatalog = catalogEntries.find(item => item.id === "docker");
if (!wslCatalog?.steps?.some(step => step.includes("build 19041")) || !dockerCatalog?.platform?.includes("build 19045") || !wslCatalog?.platform?.includes("ESU") || !dockerCatalog?.platform?.includes("ESU") || !dockerCatalog?.steps?.some(step => step.includes("2.1.5"))) {
  fail("WSL/Docker catalog requirements are missing or outdated");
}
const persistenceKeys = [...new Set([
  ...[...app.matchAll(/localStorage\.(?:getItem|setItem)\("([^"]+)"/g)].map(match => match[1]),
  ...[...app.matchAll(/\["(ca_[a-z0-9_]+)",/g)].map(match => match[1])
])];
const syncMechanisms = { fetch: /\bfetch\s*\(/.test(app), xhr: /XMLHttpRequest/.test(app), indexedDB: /indexedDB/.test(app), broadcastChannel: /BroadcastChannel/.test(app), sendBeacon: /sendBeacon/.test(app) };
const cacheName = serviceWorker.match(/const CACHE="([^"]+)"/)?.[1] || null;
const loadedAssets = [...indexHtml.matchAll(/<script src="([^"]+)"/g)].map(match => match[1]);

function extractFunction(source, signature) {
  const start = source.indexOf(signature);
  if (start < 0) fail("Missing function: " + signature);
  let depth = 0, quote = null, escaped = false;
  for (let index = start; index < source.length; index++) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }
    if (character === '"' || character === "\'" || character === "\x60") quote = character;
    else if (character === "{") depth++;
    else if (character === "}" && --depth === 0) return source.slice(start, index + 1);
  }
  fail("Unclosed function: " + signature);
}
const readStoredJSONSource = extractFunction(app, "function readStoredJSON(key,fallback,validator){");
const readStoredJSON = vm.runInNewContext("(" + readStoredJSONSource + ")", {
  localStorage: { getItem: key => key === "valid" ? '[1,2]' : key === "invalid" ? "{broken" : null },
  console: { warn() {} }, JSON
}, { timeout: 1000 });
const storedReadChecks = [
  ["valid stored JSON is restored", JSON.stringify(readStoredJSON("valid", [], Array.isArray)) === "[1,2]"],
  ["missing storage returns fallback", JSON.stringify(readStoredJSON("missing", [], Array.isArray)) === "[]"],
  ["corrupt JSON safely returns fallback", JSON.stringify(readStoredJSON("invalid", ["safe"], Array.isArray)) === '["safe"]'],
  ["validator rejects wrong stored shape", JSON.stringify(readStoredJSON("valid", ["safe"], value => value && !Array.isArray(value))) === '["safe"]']
];
const migrationStart = app.indexOf("for(const [lessonId,result] of Object.entries(state.assessmentResults)){");
const migrationEnd = app.indexOf("const view=document.getElementById", migrationStart);
if (migrationStart < 0 || migrationEnd < 0) fail("Assessment history migration block not found");
const migrationSource = app.slice(migrationStart, migrationEnd);
const migrationState = {
  assessmentResults: {
    "legacy-lesson": { score: 3, total: 5, passed: false, at: "2026-12-29T10:00:00Z" },
    "new-lesson": { attemptId: "attempt-2", score: 4, total: 5, passed: true, at: "2026-12-30T10:00:00Z" }
  },
  assessmentHistory: [
    { lessonId: "new-lesson", attemptId: "attempt-2", score: 4, total: 5, passed: true }
  ]
};
vm.runInNewContext(migrationSource, { state: migrationState }, { timeout: 1000 });
const migrationChecks = [
  ["legacy result migrates to history", migrationState.assessmentHistory.some(entry => entry.lessonId === "legacy-lesson" && entry.legacy === true)],
  ["existing attempt is not duplicated", migrationState.assessmentHistory.filter(entry => entry.attemptId === "attempt-2").length === 1],
  ["history is bounded to 500 records", (() => { const bounded={assessmentResults:{},assessmentHistory:Array.from({length:505},(_,index)=>({attemptId:String(index)}))};vm.runInNewContext(migrationSource,{state:bounded},{timeout:1000});return bounded.assessmentHistory.length===500&&bounded.assessmentHistory[0].attemptId==="5"; })()]
];
const failedStoredReadChecks = storedReadChecks.filter(([, passed]) => !passed).map(([name]) => name);
const failedMigrationChecks = migrationChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedStoredReadChecks.length || failedMigrationChecks.length) fail("Storage read/migration checks failed: " + [...failedStoredReadChecks, ...failedMigrationChecks].join(", "));

const saveSource = extractFunction(app, "function save(){");
const persistenceRuntimeChecks = [];
function runSaveScenario(storageFailureKey = null) {
  const values = new Map();
  const storage = {
    setItem(key, value) {
      if (key === storageFailureKey) throw new Error("simulated quota/security failure");
      values.set(key, String(value));
    }
  };
  const state = {
    completed: ["intro"], notes: "test note",
    assessmentResults: { intro: { score: 4, total: 5 } },
    assessmentHistory: [{ lessonId: "intro", score: 4, total: 5 }],
    questionHistory: [{ lessonId: "intro", questionId: "q1", outcome: "wrong", questionText: "private prompt", correctAnswer: "private answer", selectedAnswer: "B" }],
    diagnosticProgress: { intro: { step: 2 } }, persistenceWarning: false
  };
  const save = vm.runInNewContext("(" + saveSource + ")", {
    state, localStorage: storage, console: { warn() {} }, JSON
  }, { timeout: 1000 });
  return { ok: save(), state, values };
}
const successfulSave = runSaveScenario();
const expectedStorageKeys = ["ca_completed", "ca_notes", "ca_assessments", "ca_assessment_history", "ca_question_history", "ca_diagnostic_progress"];
persistenceRuntimeChecks.push(["all six progress stores saved", expectedStorageKeys.every(key => successfulSave.values.has(key))]);
persistenceRuntimeChecks.push(["save succeeds without warning", successfulSave.ok && !successfulSave.state.persistenceWarning]);
const storedQuestionHistory = JSON.parse(successfulSave.values.get("ca_question_history") || "[]");
persistenceRuntimeChecks.push(["question history retains response outcome", storedQuestionHistory[0]?.outcome === "wrong" && storedQuestionHistory[0]?.selectedAnswer === "B"]);
persistenceRuntimeChecks.push(["question history omits prompt and correct answer", !("questionText" in (storedQuestionHistory[0] || {})) && !("correctAnswer" in (storedQuestionHistory[0] || {}))]);
const failedSave = runSaveScenario("ca_assessments");
persistenceRuntimeChecks.push(["storage failure is surfaced", !failedSave.ok && failedSave.state.persistenceWarning]);
persistenceRuntimeChecks.push(["other stores continue after one storage failure", expectedStorageKeys.filter(key => key !== "ca_assessments").every(key => failedSave.values.has(key))]);
const failedPersistenceChecks = persistenceRuntimeChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedPersistenceChecks.length) fail("Progress persistence regression checks failed: " + failedPersistenceChecks.join(", "));

const assetsMatch = serviceWorker.match(/const ASSETS=\[([\s\S]*?)\];/);
if (!assetsMatch) fail("Service Worker precache list not found");
const precacheAssets = vm.runInNewContext("([" + assetsMatch[1] + "])");
const missingPrecacheScripts = loadedAssets.filter(asset => !precacheAssets.includes("./" + asset));
if (missingPrecacheScripts.length) fail("Loaded scripts missing from Service Worker precache: " + missingPrecacheScripts.join(", "));

const scenarioSource = extractFunction(app, "function diagnosticScenarioFor(l){");
const scenarioFactory = vm.runInNewContext("(" + scenarioSource + ")", {}, { timeout: 1000 });
const diagnosticRenderer = extractFunction(app, "function renderDiagnosticScenario(l){");
const diagnosticCommandStart = diagnosticRenderer.indexOf('<div class="diagnostic-command">');
const diagnosticCommandEnd = diagnosticRenderer.indexOf("</div>", diagnosticCommandStart);
const preAnswerCommandBlock = diagnosticCommandStart >= 0 && diagnosticCommandEnd > diagnosticCommandStart ? diagnosticRenderer.slice(diagnosticCommandStart, diagnosticCommandEnd) : "";
if (/\\$\\{escapeHtml\\(item\\.cmd\\)\\}/.test(preAnswerCommandBlock)) fail("Diagnostic scenario exposes the correct command before learner response.");
if (!diagnosticRenderer.includes("${escapeHtml(item.evidence)}")) fail("Diagnostic scenario is missing post-answer evidence feedback.");
const scenarioIds = [...scenarioSource.matchAll(/^\s*"([^"]+)":\{title:/gm)].map(match => match[1]);
const diagnosticChoiceOrderSource=extractFunction(app,"function diagnosticChoiceOrder(lessonId,step,count){");
const diagnosticChoiceOrder=vm.runInNewContext("("+diagnosticChoiceOrderSource+")",{}, {timeout:1000});
const diagnosticRenderContext={state:{diagnosticProgress:{}},diagnosticScenarioFor:scenarioFactory,diagnosticChoiceOrder,escapeHtml:value=>String(value)};
const renderDiagnosticScenarioForAudit=vm.runInNewContext("("+diagnosticRenderer+")",diagnosticRenderContext,{timeout:1000});
let diagnosticPredictionBlockedSteps=0,diagnosticPredictionEnabledSteps=0,diagnosticPredictionShownSteps=0;
for(const id of scenarioIds){const scenario=scenarioFactory({id});for(let index=0;index<scenario.steps.length;index++){const step=scenario.steps[index];const saved={step:index,answers:[],predictions:[],completed:false};diagnosticRenderContext.state.diagnosticProgress[id]=saved;const before=renderDiagnosticScenarioForAudit({id});const totalButtons=(before.match(/data-diagnostic-answer="\d+"/g)||[]).length;const disabledButtons=(before.match(/data-diagnostic-answer="\d+" disabled/g)||[]).length;if(totalButtons===step.choices.length&&disabledButtons===step.choices.length)diagnosticPredictionBlockedSteps++;saved.predictions[index]="Ожидаю увидеть конкретные поля, значения и диагностические признаки.";const ready=renderDiagnosticScenarioForAudit({id});const readyTotal=(ready.match(/data-diagnostic-answer="\d+"/g)||[]).length;const readyDisabled=(ready.match(/data-diagnostic-answer="\d+" disabled/g)||[]).length;if(readyTotal===step.choices.length&&readyDisabled===0)diagnosticPredictionEnabledSteps++;saved.answers[index]=step.correct;const answered=renderDiagnosticScenarioForAudit({id});if(answered.includes("Твой прогноз:")&&answered.includes(step.evidence))diagnosticPredictionShownSteps++;}}
const diagnosticPredictionGate=diagnosticPredictionBlockedSteps===142&&diagnosticPredictionEnabledSteps===142&&diagnosticPredictionShownSteps===142&&app.includes("saved.predictions[step]=e.target.value")&&app.includes("prediction.trim().length>=20");
if(!diagnosticPredictionGate)fail("Diagnostic prediction gate mismatch: blocked="+diagnosticPredictionBlockedSteps+", enabled="+diagnosticPredictionEnabledSteps+", result="+diagnosticPredictionShownSteps);
const diagnosticOrderChecks=scenarioIds.flatMap(id=>(scenarioFactory({id})?.steps||[]).map((step,index)=>({id,index,count:step.choices.length,order:diagnosticChoiceOrder(id,index,step.choices.length)})));
const invalidDiagnosticOrders=diagnosticOrderChecks.filter(item=>item.order.length!==item.count||new Set(item.order).size!==item.count||item.order.some(value=>!Number.isInteger(value)||value<0||value>=item.count));
const identityDiagnosticOrders=diagnosticOrderChecks.filter(item=>item.order.every((value,index)=>value===index));
if(scenarioIds.length!==28||diagnosticOrderChecks.length!==142||invalidDiagnosticOrders.length||identityDiagnosticOrders.length)fail("Diagnostic answer shuffle mismatch: scenarios="+scenarioIds.length+", steps="+diagnosticOrderChecks.length+", invalid="+invalidDiagnosticOrders.length+", unchanged="+identityDiagnosticOrders.length);
const caseOrDiagnosticLessonIds = new Set([...structuredPractice.keys(), ...scenarioIds]);
const scenarioSteps = scenarioIds.reduce((sum, id) => sum + (scenarioFactory({ id })?.steps?.length || 0), 0);
const scenarioCommandLinks = scenarioIds.map(id => {
  const lesson = lessons.find(item => item.id === id);
  const lessonCommands = (lesson?.lab?.commands || []).map(entry => entry[1]);
  const steps = scenarioFactory({ id })?.steps || [];
  const linkedSteps = steps.filter(step => lessonCommands.includes(step.cmd));
  return {
    lessonId: id,
    scenarioSteps: steps.length,
    lessonLabCommands: lessonCommands.length,
    exactCommandMatches: linkedSteps.length,
    unmatchedScenarioCommands: steps.filter(step => !lessonCommands.includes(step.cmd)).map(step => step.cmd)
  };
});
const scenariosWithoutExactCommandLinks = scenarioCommandLinks.filter(item => item.exactCommandMatches === 0);
const scenarioStepsWithExactCommandLinks = scenarioCommandLinks.reduce((sum, item) => sum + item.exactCommandMatches, 0);


const outputStart = app.indexOf("function miniTerminalOutput(command,description){");
const outputEnd = app.indexOf("\nfunction miniTerminalCategory", outputStart);
if (outputStart < 0 || outputEnd < 0) fail("Mini Terminal output function not found");
const outputSource = app.slice(outputStart, outputEnd);
const linuxCommandStrings = lessons.flatMap(lesson => (lesson.lab?.commands || []).map(entry => entry[1]));
const outputPatterns = [...outputSource.matchAll(/re:\/((?:\\.|[^/])*)\/([gimsuy]*)/g)].map(match => new RegExp(match[1], match[2]));
const unmatchedLinuxCommands = linuxCommandStrings.filter(command => !outputPatterns.some(pattern => { pattern.lastIndex = 0; return pattern.test(String(command).toLowerCase()); }));
const hasSpecificOutput = command => outputPatterns.some(pattern => { pattern.lastIndex = 0; return pattern.test(String(command).toLowerCase()); });
const unmatchedLinuxCommandsByLesson = lessons.flatMap(lesson => (lesson.lab?.commands || [])
  .filter(entry => !hasSpecificOutput(entry[1]))
  .map(entry => ({ lessonId: lesson.id, label: entry[0], command: entry[1] })));
const diagnosticScenarioCommands = scenarioIds.flatMap(id => (scenarioFactory({ id })?.steps || []).map(step => step.cmd).filter(Boolean));
const unmatchedDiagnosticScenarioCommands = diagnosticScenarioCommands.filter(command => !hasSpecificOutput(command));
if (unmatchedDiagnosticScenarioCommands.length) fail("Diagnostic scenario commands without specific simulated output: " + [...new Set(unmatchedDiagnosticScenarioCommands)].slice(0, 30).join("; "));

if (unmatchedLinuxCommands.length) fail("Mini Terminal commands without command-specific simulated output: " + unmatchedLinuxCommands.slice(0, 30).join("; "));

const outputFamilies = [
  /get-netipconfiguration/, /get-netroute/, /resolve-dnsname/, /get-netneighbor/,
  /get-nettcpconnection/, /get-winevent/, /get-service/, /get-process/,
  /get-netfirewallprofile/, /get-acl/, /get-filehash/, /get-addomain/, /klist/,
  /gpresult/, /test-connection/, /tracert/, /get-dnsclientcache/, /get-nettcpstatistics/,
  /get-netnat/, /get-tlsciphersuite/, /get-pnpdevice/, /get-tpm/, /psversiontable/,
  /get-volume/, /get-netconnectionprofile/, /get-netadapterstatistics/, /convertto-json/,
  /invoke-webrequest/, /netsh wlan show drivers/, /w32tm/, /win32_process/,
  /get-itemproperty/, /toint32/, /python3 -c/, /incident:/, /pscustomobject/,
  /foreach-object/, /printf/, /grep/, /curl/
];
const missingOutputFamilies = outputFamilies.filter(pattern => !pattern.test(outputSource)).length;
if (missingOutputFamilies) fail("Missing Mini Terminal output families: " + missingOutputFamilies);

const report = {
  lessons: { total: lessons.length, unique: uniqueLessonIds.size, courses: courses.length, baseTheorySections: lessonSectionCount, exactDuplicateSectionBodyGroups: duplicateSectionBodies.length, duplicateSectionBodies, lessonsWithLab: labLessons.length, lessonsWithStructuredCommands: lessonsWithCommands.length },
  assessments: { total: totalQuestions, sourceCorrectPositions, sourceComposition, perLesson: { min: Math.min(...questionCounts), max: Math.max(...questionCounts), distribution: perLessonDistribution }, competencyMappings: Object.keys(competencies).length, expandedQuestions: expandedQuestions.length, genericTemplateQuestions: genericQuestionIds.length, lessonsWithOneRepeatedCorrectAnswerAcrossExpandedPool: repeatedCorrectAnswerLessons, nearDuplicateQuestionPairs: nearDuplicateQuestionPairs.length, nearDuplicateQuestionPairDetails: nearDuplicateQuestionPairs },
  expandedTheory: { total: theoryIds.size, deepTheoryFileKeys: new Set(deepIds).size, architectureTheoryKeys: new Set(architectureIds).size, structuralMarkers: theoryMarkers, staticSummariesInDeepTheory: staticDeepSummaryCount, withoutCodeExample: theoryWithoutCode },
  lessonRuntimeIntegration: { checks: lessonIntegrationChecks.length, failures: failedLessonIntegrationChecks },
  mobileAccessibility: { checks: mobileAccessibilityChecks.length, failures: failedMobileAccessibilityChecks },
  mobileTouchTargets: { checks: mobileTouchTargetChecks.length, failures: failedMobileTouchTargets },
  miniTerminalInteractions: { checks: miniTerminalInteractionChecks.length, failures: failedMiniTerminalInteractions },
  visualLearning: {
    curatedMaps: visualUnique.size,
    renderedCuratedMaps: renderedVisualMaps.length,
    mapsWithExactlyFourSteps: visualStepCounts.filter(count => count === 4).length,
    totalStepDetails: visualStepDetails.length,
    stepDetailChars: visualDetailLengths.length ? { min: Math.min(...visualDetailLengths), max: Math.max(...visualDetailLengths), average: Math.round(visualDetailLengths.reduce((sum, value) => sum + value, 0) / visualDetailLengths.length) } : null,
    labelsUsedInThreeOrMoreSteps: reusedVisualLabels,
    repeatedStepDetails: repeatedVisualDetails,
    flowDiagramMaps: visualDiagramData.length,
    linearFlowDiagramMaps: flowDiagramData.length,
    branchingDecisionMaps: decisionDiagramData.length,
    flowDiagramRows: visualDiagramData.reduce((sum, item) => sum + item.rows, 0),
    renderedDiagramIds: visualDiagramData.map(item => item.id),
    mapsWithoutSeparateDiagram: visualMapsWithoutDiagram.length,
    mapsWithoutSeparateDiagramIds: visualMapsWithoutDiagram,
    qualityChecks: visualMapQualityChecks.length,
    qualityFailures: failedVisualMapQualityChecks,
    missingDiagramTerms,
    duplicateDiagramSignatures: duplicateDiagramSignatures.length,
    malformedDiagramIds,
    missingDecisionDiagramIds,
    mapRegistryDefinitions: mapRegistryIds.length,
    duplicateMapRegistryIds: duplicateSourceIds(mapRegistryIds),
    flowDiagramDefinitions: flowDiagramSourceIds.length,
    duplicateFlowDiagramIds: duplicateSourceIds(flowDiagramSourceIds),
    decisionDiagramDefinitions: decisionDiagramSourceIds.length,
    duplicateDecisionDiagramIds: duplicateSourceIds(decisionDiagramSourceIds),
    format: "83 flow diagrams and 17 branching decision diagrams cover all 100 lessons",
    legacyMapSourceLoaded: indexHtml.includes("visual-learning.js") || serviceWorker.includes("visual-learning.js")
  },
  commandTraining: { linuxCommandEntries: linuxCommands, windowsCommandEntries: windowsCommands, combinedCommandEntries: linuxCommands + windowsCommands, windowsPlatformLessons: platformIds.length },
  miniTerminal: { requiredCommandSpecificOutputFamilies: outputFamilies.length, specificOutputHandlers: outputPatterns.length, missingFamilies: missingOutputFamilies, linuxCommandsWithoutSpecificHandler: unmatchedLinuxCommands.length, unmatchedLinuxCommandSamples: unmatchedLinuxCommands.slice(0, 20), unmatchedLinuxCommandsByLesson, diagnosticScenarioCommands: diagnosticScenarioCommands.length, diagnosticScenarioCommandsWithoutSpecificOutput: unmatchedDiagnosticScenarioCommands.length, commandsAreSynthetic: /SAFE MODE/.test(outputSource) && /команда не запускалась/.test(outputSource) },
  diagnostics: {
    scenarios: scenarioIds.length,
    lessonsWithCaseOrDiagnosticScenario: caseOrDiagnosticLessonIds.size,
    lessonsWithoutCaseOrDiagnosticScenario: lessons.length - caseOrDiagnosticLessonIds.size,
    steps: scenarioSteps,
    coverageOfLessons: scenarioIds.length + "/100",
    stepsWithExactLessonLabCommandMatch: scenarioStepsWithExactCommandLinks,
    scenariosWithoutExactLessonLabCommandLinks: scenariosWithoutExactCommandLinks.length,
    commandLinkDetails: scenarioCommandLinks
  },
  softwareCatalog: { entries: catalogNames.length, names: catalogNames, platformRequirements: { wsl: wslCatalog.platform, docker: dockerCatalog.platform, dockerWslMinimum: "2.1.5" } },
  structuredPractice: { lessonsWithCases: structuredPractice.size, lessonsWithoutCases: lessonsWithoutStructuredPractice.length, lessonsWithoutCasesIds: lessonsWithoutStructuredPractice.map(lesson => lesson.id), coverageByCourse: structuredPracticeCoverageByCourse, totalCases: totalStructuredPracticeCases, renderedCases: renderedStructuredPracticeCaseCount, uniquePrompts: normalizedPracticePrompts.length - duplicatePracticePrompts.length, duplicatePrompts: duplicatePracticePrompts.length, genericTemplateCases: genericPracticeCases.length, shortCases: shortPracticeCases.length, cloudSecurityFocusedContracts: cloudPracticeContracts.length, failedCloudSecurityContracts: failedCloudPracticeContracts, dfirFocusedContracts: dfirPracticeContracts.length, failedDfirContracts: failedDfirPracticeContracts, windowsFocusedContracts: windowsPracticeContracts.length, failedWindowsContracts: failedWindowsPracticeContracts, windowsSecurityFocusedContracts: windowsSecurityPracticeContracts.length, failedWindowsSecurityContracts: failedWindowsSecurityPracticeContracts, powershellLoggingContract, defenderDetectionContracts: defenderDetectionContracts.length, failedDefenderDetectionContracts, integratedEndpointContract, socScopeContract, dfirReportContract, answersHiddenBeforeReveal: structuredPracticeAnswersHidden, activeRecallRendered: activeRecallPracticeRendered, activeRecallGate: activeRecallPracticeGate, socIrCasesWithExpectedResultAndAcceptanceCriteria: seniorPracticeRecords.length, socIrCasesWithCompleteFields: seniorPracticeRecordsComplete, malformedCases: malformedPracticeCases.length },
  learningOutcomes: { source: "embedded lesson records", lessons: learningOutcomeIds.length, outcomes: allLearningOutcomeTexts.length, uniqueOutcomes: new Set(normalizedLearningOutcomeTexts).size, duplicateOutcomes: duplicateLearningOutcomes.length, malformedOutcomes: malformedLearningOutcomeTexts.length, lessonsWithRepeatedOutcomes: repeatedOutcomesWithinLesson.length, rendered: learningOutcomesRendered, invalidLessonIds: invalidLearningOutcomes },
  quizRandomization: quizRandomizationCoverage,
  predictionGateCoverage: { diagnosticScenarios: scenarioIds.length, diagnosticSteps: diagnosticOrderChecks.length, blockedBeforePrediction: diagnosticPredictionBlockedSteps, enabledAfterPrediction: diagnosticPredictionEnabledSteps, resultsShownAfterAnswer: diagnosticPredictionShownSteps, miniTerminalGate: miniTerminalPredictionGate },
  optionalCurriculum: { cloudDevsecopsKubernetesAdvancedModule: kubernetesOptionalModuleValid, advancedKubernetesSections: kubernetesOptionalHeadings.length },
  dynamicUiCounts,
  insufficientDataCoverage,
  masteryAssessment: { source: "embedded lesson records", lessons: learningOutcomeIds.length, rubricCriteria: allMasteryLookFors.length, uniqueCriterionEvidence: new Set(allMasteryLookFors.map(item=>normalizeLearningOutcome(item.text))).size, malformedCriterionEvidence: malformedMasteryLookFors.length, lessonsWithRepeatedCriterionEvidence: repeatedMasteryLookFors.length, scoreChoices: 4, rendered: masteryRubricRendered, interactive: masteryRubricInteraction, scoreSummaryUpdates: masteryScoreUpdates, storedInLocalStorage: persistenceKeys.includes("ca_mastery_scores") },
  persistenceAndPwa: { localStorageKeys: persistenceKeys, remoteSyncMechanismsDetected: syncMechanisms, serviceWorkerCache: cacheName, loadedScriptAssets: loadedAssets, precacheScripts: loadedAssets.length, persistenceRuntimeChecks: persistenceRuntimeChecks.length, persistenceRuntimeFailures: failedPersistenceChecks, storedReadChecks: storedReadChecks.length, storedReadFailures: failedStoredReadChecks, assessmentHistoryMigrationChecks: migrationChecks.length, migrationFailures: failedMigrationChecks },
  limits: [
    "This audit checks structure, coverage and declared safety controls; it does not prove semantic correctness of every lesson or question.",
    "Visual-map coverage does not prove that every map is a sufficiently expressive technical diagram.",
    "No iPhone runtime, PC Lab Manager runtime, or live GitHub Pages browser session is exercised by this script."
  ]
};
console.log("CURRENT STATE AUDIT: PASS");
console.log(JSON.stringify(report, null, 2));
