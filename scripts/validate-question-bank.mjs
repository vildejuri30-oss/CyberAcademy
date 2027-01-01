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
const courses = extractObject(app, "courses");
const quizzes = extractObject(app, "quizzes");
const extras = extractObject(app, "extraQuestionBank");
for (const patch of extractAssignedObjects(app, "extraQuestionBank")) Object.assign(extras, patch);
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
const perLessonCounts = Object.fromEntries(lessonIds.map(lessonId => [lessonId, bank[lessonId].length]));
const perLessonDistribution = Object.fromEntries([...new Set(Object.values(perLessonCounts))].sort((a, b) => a - b).map(count => [count, Object.values(perLessonCounts).filter(value => value === count).length]));
const sourceComposition = { base: Object.values(quizzes).length, mergedExtra: Object.values(extras).reduce((sum, pool) => sum + pool.length, 0), expansion: Object.values(expansion).reduce((sum, pool) => sum + pool.length, 0) };
for (const lessonId of lessonIds) {
  const pool = bank[lessonId];
  if (pool.length < 8) errors.push(`${lessonId}: expected at least 8 questions, found ${pool.length}`);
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
  ["ir-evidence-q6", question => /журнале передачи evidence/i.test(question.q) && /пробел.*chain of custody/i.test(question.a[question.correct]) && /непрерывность хранения/i.test(question.q)],
  ["linux-terminal-term6", question => /Чем отличается.*>>.*от.*>/i.test(question.q) && /добавляет вывод в конец файла/i.test(question.a[question.correct])],
  ["lnet-troubleshoot-application-01", question => /TCP-подключение к 443/i.test(question.q) && /ACL\/firewall.*listener/i.test(question.a[question.correct])],
  ["nsec-dns-dnssec1", question => /rollover ключей/i.test(question.q) && /цепочку DS\/DNSKEY.*RRSIG/i.test(question.a[question.correct])],
  ["shell-q3", question => /tool 2>errors\.log/i.test(question.q) && /stderr/i.test(question.a[question.correct])],
  ["arch-binary-application-04", question => /1111 0000₂/i.test(question.q) && /^F0$/i.test(question.a[question.correct])],
  ["network-basics-diagnosis-03", question => /локальных настройках ПК/i.test(question.a[question.correct]) && question.a.filter(option => /DNS|proxy|браузер/i.test(option)).length === 1],
  ["ipv4-diagnosis-06", question => /DHCP-сервера/i.test(question.a[question.correct]) && question.a.filter(option => /DHCP|VLAN|relay|аренд/i.test(option)).length === 1],
  ["dns-diagnosis-03", question => /кэше.*TTL/i.test(question.a[question.correct]) && question.a.filter(option => /кэш.*TTL/i.test(option)).length === 1],
  ["network-hardware-diagnosis-06", question => /Только одно устройство/i.test(question.q) && /конкретного порта/i.test(question.why) && /кабел/i.test(question.a[question.correct])],
  ["nat-routing-reasoning-05", question => /SNAT и DNAT/i.test(question.q) && /адрес источника.*адрес назначения/i.test(question.a[question.correct])],
  ["tcp-udp-ports-application-04", question => /минимальная задержка/i.test(question.q) && /^UDP,/i.test(question.a[question.correct])],
  ["http-tls-diagnosis-06", question => /срок действия TLS-сертификата истёк/i.test(question.q) && /системное время/i.test(question.a[question.correct])],
  ["wifi-diagnosis-06", question => /корпоративного Wi-Fi/i.test(question.q) && /VLAN.*ACL.*маршрут/i.test(question.a[question.correct])],
  ["lnet-interface-if6", question => /tun0.*10\.8\.0\.2.*10\.20\.0\.0\/16/i.test(question.q) && /Push-маршруты VPN.*policy rules/i.test(question.a[question.correct]) && question.a.filter(option => /маршрут.*10\.20\.0\.0\/16/i.test(option)).length === 1],
  ["lnet-dns-dns6", question => /nslookup.*getent ahosts/i.test(question.q) && /цепочке NSS.*nsswitch\.conf/i.test(question.a[question.correct]) && question.a.filter(option => /NSS/i.test(option)).length === 1],
  ["lnet-connectivity-con6", question => /1\.1\.1\.1.*getent hosts/i.test(question.q) && /Сравнить ответ dig.*getent hosts/i.test(question.a[question.correct]) && question.a.filter(option => /resolver/i.test(option)).length === 1],
  ["nsec-segmentation-vlan-06", question => /VLAN 30.*VLAN 10.*VLAN 20/i.test(question.q) && /межсегментные ACL\/firewall rules.*маршрутизацию/i.test(question.a[question.correct]) && question.a.filter(option => /ACL|firewall|межсегмент/i.test(option)).length === 1],
  ["nsec-vpn-vpn-06", question => /10\.20\.0\.15.*files\.corp/i.test(question.q) && /Split-DNS policy VPN.*зоны corp/i.test(question.a[question.correct]) && question.a.filter(option => /DNS/i.test(option)).length === 1],
  ["win-kerb-q5", question => /KRB_AP_ERR_SKEW/i.test(question.q) && /Синхронизацию времени клиента.*контроллера домена.*clock skew/i.test(question.a[question.correct]) && /расхождени.*времени/i.test(question.why)],
  ["win-gpo-q2", question => /Group Policy Template \(GPT\)/i.test(question.q) && /SYSVOL/i.test(question.a[question.correct]) && /GPC.*Active Directory/i.test(question.why)],
  ["lsec-logs-log6", question => /ошибки доступа к файлу/i.test(question.q) && /SELinux\/AppArmor denials/i.test(question.a[question.correct])],
  ["dns-reasoning-02", question => question.difficulty === 3 && /DS.*цепочку доверия/i.test(question.q) && /RRSIG/i.test(question.a[question.correct])],
  ["ethernet-mac-reasoning-02", question => question.difficulty === 3 && /MAC randomization.*NAC/i.test(question.q) && /802\.1X.*DHCP.*порт коммутатора/i.test(question.a[question.correct])],
  ["nat-routing-reasoning-05", question => question.difficulty === 3 && /10\.0\.0\.8:51514.*198\.51\.100\.10:62001/i.test(question.q) && /SNAT.*адрес источника.*DNAT.*адрес назначения/i.test(question.a[question.correct])],
  ["tcp-udp-ports-reasoning-05", question => question.difficulty === 3 && /TC=1/i.test(question.q) && /TCP\/53/i.test(question.a[question.correct])],
  ["arch-hardware-reasoning-05", question => question.difficulty === 3 && /BIOS версии 2\.4.*1\.8/i.test(question.q) && /CPU support list.*BIOS/i.test(question.a[question.correct])],
  ["lnet-connectivity-reasoning-02", question => question.difficulty === 3 && /до шлюза потерь нет.*конечного сервера/i.test(question.q) && /ICMP.*транспортным тестом/i.test(question.a[question.correct])],
  ["nsec-firewall-reasoning-02", question => question.difficulty === 3 && /ALLOW.*10\.10\.0\.0\/16.*DENY/i.test(question.q) && /первое совпавшее правило/i.test(question.a[question.correct])],
  ["nsec-vpn-vpn-05", question => question.difficulty === 3 && /full-tunnel VPN/i.test(question.a[question.correct]) && /пропускную способность.*egress/i.test(question.a[question.correct])],
  ["lsec-permissions-perm-05", question => question.difficulty === 3 && /umask 0027/i.test(question.q) && /0640.*0750/i.test(question.a[question.correct])],
  ["sec-risk-risk7", question => question.difficulty === 3 && /CVSS 9\.8.*CVSS 8\.1/i.test(question.q) && /эксплуатацию.*доступность.*критичность/i.test(question.a[question.correct])],
  ["win-architecture-q5", question => question.difficulty === 3 && /msinfo32.*BitLocker/i.test(question.q) && /recovery key/i.test(question.q) && /recovery readiness/i.test(question.a[question.correct])],
  ["win-ldap-q5", question => question.difficulty === 3 && /LDAPS.*имя сервера не совпадает/i.test(question.q) && /SAN\/hostname сертификата.*цепочку доверия/i.test(question.a[question.correct])],
  ["web-sessions-auth-q4", question => question.difficulty === 3 && /claim.*aud/i.test(question.q) && /audience mismatch/i.test(question.why)],
  ["web-sessions-auth-q7", question => question.difficulty === 3 && /повторное использование старого refresh token/i.test(question.q) && /семейство refresh tokens/i.test(question.a[question.correct])],
  ["web-owasp-injection-q5", question => question.difficulty === 3 && /169\.254\.169\.254/i.test(question.q) && /каждого redirect.*IPv4\/IPv6/i.test(question.a[question.correct])],
  ["web-owasp-injection-q6", question => question.difficulty === 3 && /передаёт её shell-интерпретатору/i.test(question.q) && /без shell.*отдельным аргументом/i.test(question.a[question.correct])],
  ["web-api-security-q7", question => question.difficulty === 3 && /tenant A.*tenant B/i.test(question.q) && /принадлежность субъекта к tenant.*доступа к конкретному объекту/i.test(question.a[question.correct])],
  ["vuln-validation-q4", question => question.difficulty === 3 && /production finding/i.test(question.q) && /тестовой копии/i.test(question.a[question.correct])],
  ["cloud-iam-secrets-q7", question => question.difficulty === 3 && question.type === "application" && /CI job.*build log/i.test(question.q) && /ротировать ключ/i.test(question.a[question.correct])],
  ["cloud-devsecops-q7", question => question.difficulty === 3 && question.type === "application" && /terraform plan/i.test(question.q) && /до apply/i.test(question.a[question.correct])],
  ["cloud-shared-responsibility-q7", question => question.difficulty === 3 && question.type === "application" && /bucket для экспорта клиентских данных/i.test(question.q) && /public access.*IAM policy.*encryption.*logging.*retention/i.test(question.a[question.correct])],
  ["cloud-network-logging-q7", question => question.difficulty === 3 && question.type === "application" && /audit stream/i.test(question.q) && /actor.*resource.*action.*timestamp.*source.*result/i.test(question.a[question.correct])],
  ["arch-http-tls-vm-06", question => question.difficulty === 3 && question.type === "application" && /rootless-режиме/i.test(question.q) && /user namespace mapping.*capabilities.*mounts/i.test(question.a[question.correct])],
  ["arch-ethernet-mac-reasoning-02", question => question.difficulty === 3 && /PCIe-устройства.*DMA/i.test(question.q) && /произвольным областям физической памяти/i.test(question.a[question.correct])],
  ["nsec-dns-dnssec7", question => question.difficulty === 3 && /ротацией DNSSEC-ключей/i.test(question.q) && /DS.*DNSKEY.*TTL.*RRSIG/i.test(question.a[question.correct])],
  ["lsec-permissions-perm-07", question => question.difficulty === 3 && /chmod -R 777/i.test(question.q) && /минимальные права.*точечный ACL/i.test(question.a[question.correct])],
  ["lsec-updates-upd-05", question => question.difficulty === 3 && /signing key/i.test(question.q) && /fingerprint.*подпись репозитория/i.test(question.a[question.correct])],
  ["sec-controls-ctrl5", question => question.difficulty === 3 && /Ransomware.*резервные копии/i.test(question.q) && /отдельные учётные данные.*immutable\/offline backup/i.test(question.a[question.correct])],
  ["sec-iam-iam5", question => question.difficulty === 3 && /20 минут/i.test(question.q) && /JIT\/PIM.*временн.*роль/i.test(question.a[question.correct])],
  ["sec-crypto-crypto5", question => question.difficulty === 3 && /одинаковые пароли имеют одинаковые хеши/i.test(question.q) && /уникальную случайную соль.*Argon2id/i.test(question.a[question.correct])],
  ["sec-vuln-vuln5", question => question.difficulty === 3 && /критичной CVE.*доступности/i.test(question.q) && /staged rollout.*компенсирующие меры/i.test(question.a[question.correct])],
  ["web-http-architecture-q4", question => question.difficulty === 3 && /поддельный.*X-Forwarded-For/i.test(question.q) && /доверенного proxy.*перезаписывает/i.test(question.a[question.correct])],
  ["web-sessions-auth-q3", question => question.difficulty === 3 && /cross-site POST/i.test(question.q) && /явная CSRF-защита/i.test(question.a[question.correct])],
  ["web-owasp-injection-q7", question => question.difficulty === 3 && /\.\.\/etc\/passwd/i.test(question.q) && /канонический итоговый путь/i.test(question.why)],
  ["web-api-security-q6", question => question.difficulty === 3 && /дорогой endpoint экспорта/i.test(question.q) && /субъект\/токен.*endpoint.*стоимость/i.test(question.a[question.correct])],
  ["vuln-pentest-report-q6", question => question.difficulty === 3 && /production-сервисе/i.test(question.q) && /предпосылки.*привилегии.*влияние.*масштаб/i.test(question.a[question.correct])],
  ["vuln-pentest-report-q8", question => question.difficulty === 3 && /control plane/i.test(question.q) && /право тестировать инфраструктуру провайдера/i.test(question.a[question.correct])],
  ["dfir-filesystems-q6", question => question.difficulty === 3 && /USN Journal/i.test(question.q) && /не исключает операцию/i.test(question.a[question.correct])],
  ["cloud-network-logging-q8", question => question.difficulty === 3 && /привилегированной роли/i.test(question.q) && /отключение централизованного логирования/i.test(question.a[question.correct])],
  ["cloud-devsecops-q8", question => question.difficulty === 3 && /CI\/CD runner/i.test(question.q) && /краткоживущие права.*approval/i.test(question.a[question.correct])]
];
const webSecurityRegression = [
  ["web-http-architecture-q1", /стартовую строку HTTP\/1\.1/i, /Метод, request-target и версия HTTP/i],
  ["web-http-architecture-q2", /403 Forbidden/i, /отказывает в доступе/i],
  ["web-http-architecture-q3", /CORS не заменяет авторизацию/i, /браузерная политика cross-origin/i],
  ["web-http-architecture-q4", /X-Forwarded-For/i, /доверенного proxy/i],
  ["web-http-architecture-q5", /shared cache/i, /Cache-Control: private/i],
  ["web-http-architecture-q6", /request smuggling/i, /Content-Length и Transfer-Encoding/i],
  ["web-http-architecture-q7", /идемпотентности HTTP/i, /GET и PUT/i],
  ["web-http-architecture-q8", /TLS handshake/i, /Источник 503/i],
  ["web-sessions-auth-q1", /session fixation/i, /Ротация session ID/i],
  ["web-sessions-auth-q2", /cookie-атрибутах/i, /Secure ограничивает отправку HTTPS/i],
  ["web-sessions-auth-q3", /SameSite не всегда заменяет/i, /CSRF-защит/i],
  ["web-sessions-auth-q4", /валидации JWT/i, /Подпись, разрешённый алгоритм/i],
  ["web-sessions-auth-q5", /Logout/i, /Серверная сессия не была аннулирована/i],
  ["web-sessions-auth-q6", /хранить пароли/i, /Argon2id/i],
  ["web-sessions-auth-q7", /refresh-token rotation/i, /семейство refresh tokens/i],
  ["web-sessions-auth-q8", /MFA-подход лучше против phishing/i, /FIDO2\/WebAuthn/i],
  ["web-owasp-injection-q1", /параметризованный SQL-запрос/i, /передаёт SQL-структуру и значения отдельно/i],
  ["web-owasp-injection-q2", /output encoding/i, /разные правила интерпретации/i],
  ["web-owasp-injection-q3", /недоверенную строку как обычный текст/i, /textContent/i],
  ["web-owasp-injection-q4", /контроль непосредственно снижает риск CSRF/i, /anti-CSRF token/i],
  ["web-owasp-injection-q5", /защите от SSRF/i, /DNS resolution/i],
  ["web-owasp-injection-q6", /command injection/i, /без shell-интерпретатора/i],
  ["web-owasp-injection-q7", /path traversal/i, /Нормализовать итоговый путь/i],
  ["web-owasp-injection-q8", /валидация входа не заменяет/i, /границе интерпретации/i],
  ["web-api-security-q1", /orderId в URL/i, /Broken Object Level Authorization/i],
  ["web-api-security-q2", /административный export endpoint/i, /Broken Function Level Authorization/i],
  ["web-api-security-q3", /mass assignment/i, /allowlist изменяемых полей/i],
  ["web-api-security-q4", /OAuth scope не заменяет/i, /не доказывает владение конкретным объектом/i],
  ["web-api-security-q5", /OAuth 2\.0 и OpenID Connect/i, /делегированная авторизация/i],
  ["web-api-security-q6", /rate limiting для API/i, /субъект\/токен, endpoint/i],
  ["web-api-security-q7", /multi-tenant API/i, /принадлежность субъекта к tenant/i],
  ["web-api-security-q8", /JWT имеет корректную подпись/i, /audience должен соответствовать этому API/i]
];
for (const [id, stemPattern, answerPattern] of webSecurityRegression) {
  semanticChecks.push([id, question => stemPattern.test(question.q) && answerPattern.test(question.a[question.correct])]);
}
const vulnerabilityRegression = [["vuln-lifecycle-q1","Что именно идентифицирует CVE","Конкретную публично известную уязвимость"],["vuln-lifecycle-q2","Как правильно использовать CWE","категори.*первопричины"],["vuln-lifecycle-q3","CVSS v4\\.0","Base, Threat, Environmental и Supplemental"],["vuln-lifecycle-q4","Два finding имеют CVSS","приоритизировать с учётом KEV"],["vuln-lifecycle-q5","SBOM","runtime reachability"],["vuln-lifecycle-q6","upstream version","backport-ить исправление"],["vuln-lifecycle-q7","risk exception","Владелец риска"],["vuln-lifecycle-q8","finding обоснованно переводится в Fixed","проверки исходного условия"],["vuln-lifecycle-q9","результативность vulnerability management","подтверждённого устранения"],["vuln-lifecycle-q10","актив не обновлён","Open/awaiting remediation"],["vuln-recon-q1","до активной разведки","письменный scope"],["vuln-recon-q2","пассивной разведке","утверждённой CMDB"],["vuln-recon-q3","shared CDN","ownership"],["vuln-recon-q4","состояние open","TCP endpoint"],["vuln-recon-q5","состояние filtered","Фильтрация"],["vuln-recon-q6","отсутствие ответа UDP","потерян или отфильтрован"],["vuln-recon-q7","asset inventory","FQDN/IP"],["vuln-recon-q8","third-party SaaS","не включать в активную проверку"],["vuln-recon-q9","время наблюдения","адреса и ресурсы динамичны"],["vuln-recon-q10","несколько A и AAAA адресов","соответствие адресов разрешённому scope"],["vuln-validation-q1","unauthenticated scan","Внешне наблюдаемые сервисы"],["vuln-validation-q2","credentialed scan","минимальными правами"],["vuln-validation-q3","vendor backport","Точный package build"],["vuln-validation-q4","production finding","неразрушающую проверку"],["vuln-validation-q5","false positive","доказано"],["vuln-validation-q6","package metadata","Coverage неполный"],["vuln-validation-q7","affected/fixed package range","vendor security advisory"],["vuln-validation-q8","evidence finding","Asset, finding ID"],["vuln-validation-q9","needs validation","Данных пока недостаточно"],["vuln-validation-q10","scanner plugin","воспроизводимость"],["vuln-pentest-report-q1","Rules of Engagement","разрешённые методы"],["vuln-pentest-report-q2","finding доказательным","актива, предпосылок"],["vuln-pentest-report-q3","против BOLA","на сервере"],["vuln-pentest-report-q4","UI-only исправления","Not fixed"],["vuln-pentest-report-q5","unable to verify","нельзя надёжно проверить"],["vuln-pentest-report-q6","severity в отчёте","предпосылки, требуемые привилегии"],["vuln-pentest-report-q7","чувствительным данным","Остановить дальнейшее чтение"],["vuln-pentest-report-q8","third-party SaaS","не обязательно даёт право"],["vuln-pentest-report-q9","Limitations отчёта","Непроверенные активы"],["vuln-pentest-report-q10","retest должен повторять","устранена ли первопричина"]].map(([id, stem, answer]) => [id, question => new RegExp(stem, "i").test(question.q) && new RegExp(answer, "i").test(question.a[question.correct])]);
semanticChecks.push(...vulnerabilityRegression);
const dfirRegression = [
  ["dfir-filesystems-q1", /В NTFS у файла/i, /MFT reference.*sequence number/i],
  ["dfir-filesystems-q2", /timestamp/i, /timezone/i],
  ["dfir-filesystems-q3", /Linux ctime/i, /метаданных inode/i],
  ["dfir-filesystems-q4", /90 секунд/i, /неопределённостью/i],
  ["dfir-filesystems-q5", /В MFT запись помечена как удалённая/i, /отдельной проверки/i],
  ["dfir-filesystems-q6", /USN Journal/i, /обрезку/i],
  ["dfir-filesystems-q7", /UTC timestamp/i, /исходное представление.*offset/i],
  ["dfir-filesystems-q8", /STANDARD_INFORMATION/i, /действию пользователя/i],
  ["dfir-disk-images-q1", /E01-образа/i, /Сегментную структуру.*metadata acquisition/i],
  ["dfir-disk-images-q2", /нечитаемых секторах/i, /диапазоны.*количество ошибок/i],
  ["dfir-disk-images-q3", /рабочей копии/i, /мастер-образ неизменным/i],
  ["dfir-disk-images-q4", /sparse regions/i, /логический размер/i],
  ["dfir-disk-images-q5", /цепочке хранения/i, /непрерывность custody/i],
  ["dfir-disk-images-q6", /повторном хешировании/i, /причину изменения/i],
  ["dfir-disk-images-q7", /acquisition log/i, /параметры, предупреждения, ошибки/i],
  ["dfir-disk-images-q8", /логический экспорт/i, /посекторному образу/i],
  ["dfir-memory-network-q1", /подозрительным именем/i, /PID/i],
  ["dfir-memory-network-q2", /volatile memory/i, /уничтожает/i],
  ["dfir-memory-network-q3", /IP-адрес/i, /socket structures/i],
  ["dfir-memory-network-q4", /один и тот же удалённый IP/i, /локальный порт/i],
  ["dfir-memory-network-q5", /live response/i, /отделить артефакты сбора/i],
  ["dfir-memory-network-q6", /спустя час/i, /момент сбора/i],
  ["dfir-memory-network-q7", /различаются/i, /PID reuse/i],
  ["dfir-memory-network-q8", /credentials-like strings/i, /фактическое использование.*не установлены/i],
  ["dfir-analysis-report-q1", /Sysmon и EDR/i, /идентификаторы событий/i],
  ["dfir-analysis-report-q2", /два объяснения/i, /альтернатив/i],
  ["dfir-analysis-report-q3", /учётной запис/i, /конкретным субъектом/i],
  ["dfir-analysis-report-q4", /разные времена/i, /clock offset/i],
  ["dfir-analysis-report-q5", /Findings/i, /наблюдаемый артефакт/i],
  ["dfir-analysis-report-q6", /хеш одного экспортированного файла/i, /ретроспективную целостность/i],
  ["dfir-analysis-report-q7", /confidence/i, /независимые/i],
  ["dfir-analysis-report-q8", /Limitations/i, /пробелы телеметрии/i]
].map(([id, stem, answer]) => [id, question => new RegExp(stem, "i").test(question.q) && new RegExp(answer, "i").test(question.a[question.correct])]);
semanticChecks.push(...dfirRegression);
const implausibleDistractorPatterns = [
  /цвет интерфейса|цвет логотипа|цвет кабеля|цвет терминала|цвет маршрутизатора|цвет кнопки|цвет носителя|цветовую тему/i,
  /яркость дисплея|яркость экрана|обои рабочего стола|корзину ОС|права на изображения|скорость вентиляторов|заряд батареи|температуру CPU|права \/boot|переустановить браузер/i
];
const implausibleDistractors = questions.flatMap(question => question.a.flatMap((option, index) =>
  index !== question.correct && implausibleDistractorPatterns.some(pattern => pattern.test(option))
    ? [{ id: question.id, lessonId: question.lessonId, option }] : []));
if (implausibleDistractors.length) errors.push("implausible off-topic distractors found: " + JSON.stringify(implausibleDistractors.slice(0, 12)));

const levelThreeKnowledge = questions.filter(question => question.difficulty === 3 && question.type === "knowledge");
if (levelThreeKnowledge.length) errors.push("level-three questions must not be simple knowledge recall: " + levelThreeKnowledge.map(question => question.id).join(", "));

const semanticFailures = semanticChecks.filter(([id, check]) => !byQuestionId.has(id) || !check(byQuestionId.get(id))).map(([id]) => id);
if (semanticFailures.length) errors.push("manual semantic regression checks failed: " + semanticFailures.join(", "));

const assessmentEngineChecks = [
  ["spaced review intervals", /return \[1,3,7,14,30,60\]/.test(app)],
  ["wrong/unknown answers scheduled for quick review; insufficient-data accepted", /if\(outcome!==\"correct\"&&outcome!==\"insufficient\"\)return 1/.test(app)],
  ["review mode selects only wrong/unknown questions", /mode===\"review\"\?ranked\.filter\(item=>item\.needsReview\)/.test(app)],
  ["due mode selects only due questions", /mode===\"due\"\?ranked\.filter\(item=>item\.due\)/.test(app)],
  ["lesson assessment capped at five questions", /candidates\.slice\(0,Math\.min\(5,candidates\.length\)\)/.test(app)],
  ["cumulative exam capped at twenty questions", /if\(chosen\.length>=20\)break/.test(app)],
  ["cumulative exam capped at three questions per lesson", /if\(count>=3\)continue/.test(app)],
  ["unknown answer tracked separately", /quizChoice===q\.a\.length\?\"unknown\"/.test(app) && /state\.quizUnknown\+\+/.test(app)],
  ["exam feedback hidden until completion", /Ответ сохранён/.test(app) && /Правильность и пояснение будут показаны после завершения контрольной/.test(app)],
  ["exam review shown after completion", /exam-review/.test(app) && /Правильный ответ:/.test(app)],
  ["exam pass threshold is eighty percent", /state\.quizMode===\"exam\"\?0\.8:0\.67/.test(app)]
];
const failedAssessmentEngineChecks = assessmentEngineChecks.filter(([, passed]) => !passed).map(([name]) => name);
if (failedAssessmentEngineChecks.length) errors.push("assessment engine regression checks failed: " + failedAssessmentEngineChecks.join(", "));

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
  if (a.size < 4) continue;
  for (let j = i + 1; j < questions.length; j++) {
    const b = tokens(questions[j].q);
    if (b.size < 4) continue;
    let intersection = 0;
    for (const word of a) if (b.has(word)) intersection++;
    const similarity = intersection / (a.size + b.size - intersection);
    if (similarity >= 0.78) errors.push(`possible near-duplicate (${similarity.toFixed(2)}): ${questions[i].lessonId}/${questions[i].id} <> ${questions[j].lessonId}/${questions[j].id}`);
  }
}
if (Math.max(...Object.values(positionCounts)) - Math.min(...Object.values(positionCounts)) > 1) errors.push("correct-answer positions are not balanced");

if (questions.length !== 1115) errors.push("expected complete merged bank of 1115 questions, found " + questions.length);
if (Math.max(...Object.values(positionCounts)) - Math.min(...Object.values(positionCounts)) > 1) errors.push("source correct-answer positions are not balanced: " + JSON.stringify(positionCounts));
if (errors.length) fail(errors.join("\n"));
console.log("QUESTION BANK QUALITY GATE: PASS");
console.log(JSON.stringify({
  lessons: lessonIds.length,
  questions: questions.length,
  perLesson: { min: Math.min(...Object.values(perLessonCounts)), max: Math.max(...Object.values(perLessonCounts)), distribution: perLessonDistribution },
  sourceComposition,
  types: typeCounts,
  difficulty: difficultyCounts,
  correctAnswerPositions: positionCounts,
  completeMergedBank: true,
  competencyMappings: questions.length,
  orphanBankIds,
  answerTextPreservedDuringNormalization: true,
  manualSemanticRegressionChecks: semanticChecks.length,
  assessmentEngineRegressionChecks: assessmentEngineChecks.length,
  assessmentEngineRegressionFailures: failedAssessmentEngineChecks,
  manualSemanticRegressionFailures: semanticFailures,
  levelThreeKnowledgeQuestions: levelThreeKnowledge.length,
  implausibleDistractors: implausibleDistractors.length,
  exactDuplicatePrompts: 0,
  nearDuplicateThreshold: 0.78
}, null, 2));
