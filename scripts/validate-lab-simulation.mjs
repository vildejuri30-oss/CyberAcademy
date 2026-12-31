import fs from "node:fs";
import vm from "node:vm";

const app = fs.readFileSync("app.js", "utf8");
const platformsSource = fs.readFileSync("lab-platforms.js", "utf8");
const sandbox = { window: {} };
vm.runInNewContext(platformsSource, sandbox, { timeout: 1000 });
const platforms = sandbox.window.CA_LAB_WINDOWS;

if (!platforms || typeof platforms !== "object") {
  throw new Error("CA_LAB_WINDOWS registry was not initialized");
}

const lessonIds = [...new Set([...app.matchAll(/(?:\bid\s*:\s*|"id"\s*:\s*)"([^"]+)"\s*,\s*(?:title\s*:\s*|"title"\s*:\s*)"([^"]+)"\s*,\s*(?:duration\s*:\s*|"duration"\s*:\s*)"[^"]+"/g)].map(match => match[1]))];
const platformIds = Object.keys(platforms);
const missing = lessonIds.filter(id => !platformIds.includes(id));
const extra = platformIds.filter(id => !lessonIds.includes(id));
if (lessonIds.length !== 100 || platformIds.length !== 100 || missing.length || extra.length) {
  throw new Error("Platform lab coverage mismatch: lessons=" + lessonIds.length + ", platform entries=" + platformIds.length + ", missing=" + missing.join(",") + ", extra=" + extra.join(","));
}

let commandCount = 0;
const malformed = [];
const singleEntryLessons = [];
for (const [lessonId, entries] of Object.entries(platforms)) {
  if (!Array.isArray(entries) || entries.length < 1) {
    malformed.push(lessonId + ": expected at least one practical reference");
    continue;
  }
  if (entries.length === 1) singleEntryLessons.push(lessonId);
  for (const [index, entry] of entries.entries()) {
    if (!Array.isArray(entry) || entry.length !== 3 || entry.some(value => typeof value !== "string" || !value.trim())) {
      malformed.push(lessonId + ": command entry " + index + " must contain label, command, and explanation");
      continue;
    }
    commandCount++;
  }
}
if (malformed.length) throw new Error("Malformed lab command entries:\\n" + malformed.join("\\n"));

const allowedSingleEntryLessons = ["web-sessions-auth", "web-owasp-injection", "web-api-security"];
const unexpectedSingleEntries = singleEntryLessons.filter(id => !allowedSingleEntryLessons.includes(id));
if (unexpectedSingleEntries.length || allowedSingleEntryLessons.some(id => !singleEntryLessons.includes(id))) {
  throw new Error("Unexpected single-entry practical lessons: " + singleEntryLessons.join(", "));
}

const commandStringsForSafety = Object.values(platforms).flatMap(entries => entries.map(entry => entry[1]));
const prohibitedPatterns = [
  ["destructive file removal", /\b(remove-item|rm\s+-|del\s+|erase\s+|unlink|rmdir)\b/i],
  ["event-log clearing", /\b(clear-eventlog|wevtutil\s+cl|journalctl\s+--vacuum)\b/i],
  ["service state changes", /\b(stop-service|restart-service|set-service|systemctl\s+(stop|restart|disable|mask))\b/i],
  ["firewall changes", /\b(set-netfirewall|new-netfirewall|remove-netfirewall|netsh advfirewall.*(set|reset))\b/i],
  ["permission changes", /\b(set-acl|icacls.*\/(grant|deny)|chmod\s+[0-7]{3,4}|chown)\b/i],
  ["domain changes", /\b(remove-computer|add-computer|set-ad|disable-adaccount|reset-adaccountpassword)\b/i],
  ["network configuration changes", /\b(set-netip|new-netroute|remove-netroute|netsh interface.*set)\b/i]
];
const prohibitedFound = prohibitedPatterns.flatMap(([name, pattern]) => commandStringsForSafety.filter(command => pattern.test(command)).map(command => name + ": " + command));
if (prohibitedFound.length) throw new Error("Unsafe state-changing commands found in lab catalogue:\n" + prohibitedFound.join("\n"));
const controlledWrites = commandStringsForSafety.filter(command => /new-item -itemtype directory|set-content -path \$env:temp/i.test(command));
if (controlledWrites.length !== 2) throw new Error("Expected exactly two documented non-destructive training artifact writes; found " + controlledWrites.length);

function extractFunction(source, signature) {
  const start = source.indexOf(signature);
  if (start < 0) throw new Error("Missing function: " + signature);
  let depth = 0, quote = null, escaped = false;
  for (let index = start; index < source.length; index++) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }
    if (character === '"' || character === "'" || character === "\`") quote = character;
    else if (character === "{") depth++;
    else if (character === "}" && --depth === 0) return source.slice(start, index + 1);
  }
  throw new Error("Unclosed function: " + signature);
}
const scenarioFactory = vm.runInNewContext("(" + extractFunction(app, "function diagnosticScenarioFor(l){") + ")", {}, { timeout: 1000 });
const choiceOrder = vm.runInNewContext("(" + extractFunction(app, "function diagnosticChoiceOrder(lessonId,step,count){") + ")", {}, { timeout: 1000 });
const scenarioIds = [...app.matchAll(/^\s*"([^"]+)":\{title:/gm)].map(match => match[1]);
const scenarioIssues = [];
const visibleCorrectPositions = [0, 0, 0];
let diagnosticStepCount = 0;
for (const lessonId of scenarioIds) {
  const scenario = scenarioFactory({ id: lessonId });
  if (!scenario || !Array.isArray(scenario.steps) || scenario.steps.length < 5) {
    scenarioIssues.push(lessonId + ": expected at least five diagnostic steps");
    continue;
  }
  scenario.steps.forEach((step, index) => {
    diagnosticStepCount++;
    if (!step.goal || !step.cmd || !step.evidence || !step.label) scenarioIssues.push(lessonId + " step " + (index + 1) + ": missing goal, command, label or evidence");
    if (!Array.isArray(step.choices) || step.choices.length !== 3) scenarioIssues.push(lessonId + " step " + (index + 1) + ": expected exactly three choices");
    else {
      if (new Set(step.choices).size !== step.choices.length) scenarioIssues.push(lessonId + " step " + (index + 1) + ": duplicate choices");
      if (!step.choices.includes(step.cmd)) scenarioIssues.push(lessonId + " step " + (index + 1) + ": displayed command is not an exact answer choice");
      if (!Number.isInteger(step.correct) || step.correct < 0 || step.correct >= step.choices.length || step.choices[step.correct] !== step.cmd) scenarioIssues.push(lessonId + " step " + (index + 1) + ": correct index does not match displayed command");
      const visibleOrder = choiceOrder(lessonId, index, step.choices.length);
      const visibleIndex = visibleOrder.indexOf(step.correct);
      if (visibleIndex < 0 || choiceOrder(lessonId, index, step.choices.length).join(",") !== visibleOrder.join(",")) scenarioIssues.push(lessonId + " step " + (index + 1) + ": answer order is not stable");
      else visibleCorrectPositions[visibleIndex]++;
      const unsafe = step.choices.filter(choice => /\b(rm\s+-|chmod\s+777|timedatectl\s+set|date\s+-s|cat\s+\/etc\/shadow|mv\s+.*\.exe|touch\s+|clear-eventlog|wevtutil\s+cl|remove-item|set-content|stop-service|restart-service|disable-netadapter|disable-netfirewallprofile|auditpol\s+\/(clear|set))\b/i.test(choice));
      if (unsafe.length) scenarioIssues.push(lessonId + " step " + (index + 1) + ": state-changing distractor " + unsafe.join("; "));
    }
  });
}
if (scenarioIds.length !== 28 || diagnosticStepCount !== 142) scenarioIssues.push("Scenario inventory changed unexpectedly: " + scenarioIds.length + " scenarios, " + diagnosticStepCount + " steps");
const visibleTotal = visibleCorrectPositions.reduce((sum, count) => sum + count, 0);
if (visibleTotal !== diagnosticStepCount || visibleCorrectPositions.some(count => count / visibleTotal < 0.2 || count / visibleTotal > 0.45)) {
  scenarioIssues.push("Deterministic visible answer positions are not sufficiently balanced: " + visibleCorrectPositions.join("/"));
}
if (scenarioIssues.length) throw new Error("Diagnostic scenario quality failures:\n" + scenarioIssues.join("\n"));

const outputStart = app.indexOf("function miniTerminalOutput(command,description){");
const outputEnd = app.indexOf("\nfunction miniTerminalCategory", outputStart);
if (outputStart < 0 || outputEnd < 0) throw new Error("Could not locate mini terminal simulation output function");
const output = app.slice(outputStart, outputEnd);
const requiredFamilies = [
  ["Windows IP configuration", /get-netipconfiguration/],
  ["routes", /get-netroute/],
  ["DNS resolution", /resolve-dnsname/],
  ["neighbor cache", /get-netneighbor/],
  ["TCP connections", /get-nettcpconnection/],
  ["Windows event logs", /get-winevent/],
  ["Windows services", /get-service/],
  ["process inventory", /get-process/],
  ["firewall policy", /get-netfirewallprofile/],
  ["file permissions", /get-acl/],
  ["file integrity", /get-filehash/],
  ["Active Directory", /get-addomain/],
  ["Kerberos", /klist/],
  ["Group Policy", /gpresult/],
  ["ICMP connectivity", /test-connection/],
  ["route trace", /tracert/],
  ["DNS cache", /get-dnsclientcache/],
  ["TCP statistics", /get-nettcpstatistics/],
  ["NAT inventory", /get-netnat/],
  ["TLS cipher inventory", /get-tlsciphersuite/],
  ["Windows device inventory", /get-pnpdevice/],
  ["TPM and Secure Boot", /get-tpm/],
  ["PowerShell environment", /psversiontable/],
  ["storage inventory", /get-volume/],
  ["firewall network profile", /get-netconnectionprofile/],
  ["adapter counters", /get-netadapterstatistics/],
  ["JSON policy examples", /convertto-json/],
  ["HTTP response inspection", /invoke-webrequest/],
  ["Wi-Fi driver capabilities", /netsh wlan show drivers/],
  ["Windows time service", /w32tm/],
  ["process parent-child context", /win32_process/],
  ["registry autorun review", /get-itemproperty/],
  ["numeric base conversion", /toint32/],
  ["Python training snippets", /python3 -c/],
  ["incident record templates", /incident:/],
  ["PowerShell object policy examples", /pscustomobject/],
  ["pipeline iteration", /foreach-object/],
  ["shell text templates", /printf/],
  ["grep result", /grep/],
  ["HTTP curl output", /curl/]
];
const missingFamilies = requiredFamilies.filter(([, pattern]) => !pattern.test(output)).map(([name]) => name);
if (missingFamilies.length) throw new Error("Missing command-specific synthetic output families: " + missingFamilies.join(", "));
const commandStrings = Object.values(platforms).flatMap(entries => entries.map(entry => entry[1].toLowerCase()));
const outputPatterns = [...output.matchAll(/re:\/((?:\\.|[^/])*)\/([gimsuy]*)/g)].map(match => new RegExp(match[1], match[2]));
const unmatchedCommands = commandStrings.filter(command => !outputPatterns.some(pattern => {
  pattern.lastIndex = 0;
  return pattern.test(command);
}));
if (unmatchedCommands.length) {
  throw new Error("Commands without a specific simulation output (" + unmatchedCommands.length + "):\\n" + unmatchedCommands.join("\\n"));
}
if (!/SAFE MODE/.test(output) || !/команда не запускалась/.test(output)) {
  throw new Error("Simulation output must explicitly state that commands are not executed");
}

console.log("LAB SIMULATION QUALITY GATE: PASS");
console.log(JSON.stringify({
  lessons: lessonIds.length,
  platformEntries: platformIds.length,
  windowsCommandExamples: commandCount,
  matchedCommandExamples: commandStrings.length,
  unmatchedCommandExamples: unmatchedCommands.length,
  commandSpecificOutputFamilies: requiredFamilies.length,
  malformedEntries: 0,
  prohibitedStateChangingCommands: prohibitedFound.length,
  controlledTrainingWrites: controlledWrites.length,
  diagnosticScenarios: scenarioIds.length,
  diagnosticSteps: diagnosticStepCount,
  visibleCorrectPositions: visibleCorrectPositions
}, null, 2));
