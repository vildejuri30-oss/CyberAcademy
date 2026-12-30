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
  ["destructive file removal", /\\b(remove-item|rm\\s+-|del\\s+|erase\\s+|unlink|rmdir)\\b/i],
  ["event-log clearing", /\\b(clear-eventlog|wevtutil\\s+cl|journalctl\\s+--vacuum)\\b/i],
  ["service state changes", /\\b(stop-service|restart-service|set-service|systemctl\\s+(stop|restart|disable|mask))\\b/i],
  ["firewall changes", /\\b(set-netfirewall|new-netfirewall|remove-netfirewall|netsh advfirewall.*(set|reset))\\b/i],
  ["permission changes", /\\b(set-acl|icacls.*\\/(grant|deny)|chmod\\s+[0-7]{3,4}|chown)\\b/i],
  ["domain changes", /\\b(remove-computer|add-computer|set-ad|disable-adaccount|reset-adaccountpassword)\\b/i],
  ["network configuration changes", /\\b(set-netip|new-netroute|remove-netroute|netsh interface.*set)\\b/i]
];
const prohibitedFound = prohibitedPatterns.flatMap(([name, pattern]) => commandStringsForSafety.filter(command => pattern.test(command)).map(command => name + ": " + command));
if (prohibitedFound.length) throw new Error("Unsafe state-changing commands found in lab catalogue:\\n" + prohibitedFound.join("\\n"));
const controlledWrites = commandStringsForSafety.filter(command => /new-item -itemtype directory|set-content -path \\$env:temp/i.test(command));
if (controlledWrites.length !== 2) throw new Error("Expected exactly two documented non-destructive training artifact writes; found " + controlledWrites.length);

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
  controlledTrainingWrites: controlledWrites.length
}, null, 2));
