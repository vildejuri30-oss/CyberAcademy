/* Learning outcomes and observable mastery criteria for selected advanced lessons. */
window.CA_LEARNING_OUTCOMES = {
 "web-http-architecture": {
  outcomes: ["Разложить путь запроса на DNS, transport, TLS, HTTP и backend; определить, какие уровни подтверждены имеющимися данными.","Интерпретировать HTTP status, headers и request ID без смешения сетевой ошибки с отказом приложения.","Определить границы доверия между browser, reverse proxy, application и data store."],
  evidence: "По синтетическому incident trace ученик указывает подтверждённый слой, два нужных log/evidence источника и следующий диагностический шаг."
 },
 "web-sessions-auth": {
  outcomes: ["Объяснить жизненный цикл server-side session и назначение session identifier.","Оценить cookie attributes Secure, HttpOnly, SameSite, Domain и Path в заданном контексте.","Обнаружить session fixation или неполную logout invalidation и предложить серверное исправление."],
  evidence: "По trace входа/выхода ученик показывает, где должен ротироваться session ID, когда сессия становится недействительной и какие повторные запросы это подтверждают."
 },
 "web-owasp-injection": {
  outcomes: ["Различать SQL injection, XSS, CSRF и SSRF по trust boundary и способу обработки данных.","Подбирать контроль к контексту: parameterized queries, context-aware output encoding/DOM APIs, CSRF defenses и SSRF egress restrictions.","Объяснить, почему blacklist filtering или одна CSP policy не устраняют первопричину разных классов уязвимостей."],
  evidence: "Ученик сопоставляет четыре коротких случая с первопричиной, безопасным контролем и ограничением этого контроля."
 },
 "web-api-security": {
  outcomes: ["Различать authentication, object-level authorization и function-level authorization.","Построить authorization matrix для user, role, tenant, object и API operation.","Выявить BOLA/BFLA и определить отрицательные тесты, подтверждающие изоляцию объектов и функций."],
  evidence: "Ученик формирует матрицу разрешённых/запрещённых действий и объясняет, какие запросы должны быть отклонены для другого пользователя и tenant."
 },
 "vuln-lifecycle": {
  outcomes: ["Различать назначение CVE, CWE и CVSS и не использовать их как взаимозаменяемые оценки.","Оценивать применимость finding с учётом package build, vendor advisory/backport, exposure и asset criticality.","Назначать владельца, приоритет, remediation deadline и evidence-based retest."],
  evidence: "Для нескольких активов с одной CVE ученик документирует разные решения по применимости и приоритету, не закрывая finding без подтверждения."
 },
 "vuln-recon": {
  outcomes: ["Интерпретировать written scope и Rules of Engagement до начала разведки.","Различать пассивное наблюдение и активное взаимодействие, включая сторонние CDN/SaaS адреса.","Документировать ownership, exclusions, rate limits, test window и stop conditions."],
  evidence: "Ученик классифицирует активы по scope status и обосновывает, какие действия разрешены, требуют уточнения или запрещены."
 },
 "vuln-validation": {
  outcomes: ["Различать scanner alert, подтверждённую уязвимость и false positive.","Проверять package name/version/release и vendor advisory с учётом backport и конфигурации.","Выбирать безопасный метод validation и фиксировать evidence, confidence и ограничения."],
  evidence: "Ученик оформляет finding со статусом confirmed/needs validation/not applicable и объясняет, какие данные нужны до изменения статуса."
 },
 "vuln-pentest-report": {
  outcomes: ["Связывать finding с утверждённым scope, воспроизводимыми шагами и минимально необходимым доказательством.","Отделять подтверждённый impact от предположений и непроверенных scanner alerts.","Формировать remediation recommendation и retest plan, проверяющий устранение первопричины."],
  evidence: "Ученик пишет короткий finding с affected asset, prerequisites, evidence, impact, limitation, remediation и retest result."
 },
 "dfir-filesystems": {
  outcomes: ["Различать filesystem metadata, journal records и file content как отдельные источники evidence.","Коррелировать MFT/inode и journal events, сохраняя исходные timestamps и timezone context.","Формулировать ограничения timeline и не приписывать действие пользователю по одному timestamp."],
  evidence: "Ученик строит короткую timeline с источниками, временными поправками, confidence и альтернативными объяснениями."
 },
 "dfir-disk-images": {
  outcomes: ["Различать physical/bitstream acquisition и logical export, указывая ограничения каждого метода.","Проверять hashes, segment completeness, acquisition metadata и ошибки чтения.","Сохранять оригинал и анализировать проверенную working copy с документированной chain of custody."],
  evidence: "Ученик оценивает forensic image package и указывает, можно ли считать acquisition целостным и полным, с доказательствами."
 },
 "dfir-memory-network": {
  outcomes: ["Объяснить приоритет и volatile nature memory/network evidence при live response.","Коррелировать process identity, PID reuse, start time, socket, endpoint и независимую telemetry.","Разделять наблюдаемый артефакт, аналитическую гипотезу и подтверждённую атрибуцию."],
  evidence: "Ученик связывает процесс и сетевое соединение по нескольким временным и системным признакам и отмечает недостающие данные."
 },
 "dfir-analysis-report": {
  outcomes: ["Строить evidence chain от исходного артефакта до аналитического утверждения.","Оценивать независимость источников, временные расхождения, coverage gaps и альтернативные гипотезы.","Формулировать выводы с явным confidence level и ограничениями атрибуции."],
  evidence: "Ученик готовит краткий аналитический вывод, где каждое существенное утверждение связано с источником и отделено от гипотез."
 }
};

/* Four observable rubric dimensions per lesson. Scores are learner self-assessment only. */
const masteryRubrics = {
 "web-http-architecture": [["layer","Layer diagnosis","Верно разделены DNS, transport, TLS, HTTP и backend; вывод не выходит за пределы доступных данных."],["evidence","Evidence selection","Выбраны независимые и релевантные browser/proxy/application logs, status, headers или request ID."],["limits","Trust boundaries","Указаны границы browser, reverse proxy, application и data store; отмечены недостающие данные."],["action","Next diagnostic step","Предложен безопасный следующий тест, который различает конкурирующие гипотезы."]],
 "web-sessions-auth": [["lifecycle","Session lifecycle","Объяснены создание, ротация, срок действия и серверная инвалидизация session ID."],["cookies","Cookie controls","Secure, HttpOnly, SameSite, Domain и Path оценены по контексту, без ложного обещания полной защиты."],["evidence","Validation evidence","Проверены login/logout traces и повторное использование старого session ID после logout."],["remediation","Remediation","Предложено серверное исправление fixation/invalidation с проверкой повторного запроса."]],
 "web-owasp-injection": [["classification","Root-cause classification","SQLi, XSS, CSRF и SSRF различены по источнику данных, trust boundary и механизму воздействия."],["control","Control selection","Выбран подходящий контроль: parameterized queries, contextual encoding/DOM APIs, CSRF defense или egress restrictions."],["limits","Control limitations","Объяснено, почему blacklist или одна CSP не устраняют первопричину и не заменяют защиту на сервере."],["validation","Safe validation","Проверка не затрагивает чужие системы/данные и подтверждает причину минимально необходимым evidence."]],
 "web-api-security": [["identity","Identity and authorization","Authentication отделена от object-level и function-level authorization."],["matrix","Authorization matrix","Матрица учитывает user, role, tenant, object и API operation, включая deny cases."],["negative","Negative tests","Определены тесты доступа к чужому объекту и запрещённой функции; проверяется серверное решение."],["isolation","Tenant isolation","Объяснено, как подтвердить изоляцию tenant и исключить обход через альтернативный endpoint."]],
 "vuln-lifecycle": [["taxonomy","Finding taxonomy","CVE, CWE и CVSS используются по назначению и не подменяют друг друга."],["applicability","Applicability analysis","Проверены точный package/build, vendor advisory, backport, конфигурация и exposure."],["prioritization","Risk prioritization","Приоритет учитывает exploitability, exposure, criticality и compensating controls, а не только CVSS."],["closure","Remediation and retest","Есть владелец, срок, remediation evidence и независимый retest до закрытия finding."]],
 "vuln-recon": [["scope","Scope interpretation","Written scope, ownership, exclusions и third-party infrastructure проверены до активных действий."],["roe","Rules of Engagement","Rate limits, test window, allowed techniques, contacts и stop conditions определены."],["classification","Asset classification","Активы разделены на разрешённые, запрещённые и требующие письменного уточнения."],["safety","Safe execution","Не выполняются действия за пределами согласованного scope; при неопределённости тест остановлен."]],
 "vuln-validation": [["signal","Finding classification","Scanner alert отделён от подтверждённой уязвимости и false positive."],["version","Version and vendor evidence","Проверены package identity, release/build, vendor advisory и возможный backport."],["confidence","Confidence and limitations","Зафиксированы воспроизводимость, evidence, confidence и ограничения проверки."],["decision","Status decision","Статус confirmed/needs validation/not applicable обоснован и не меняется без достаточных данных."]],
 "vuln-pentest-report": [["scope","Scope and reproducibility","Finding связан с разрешённым asset, prerequisites и воспроизводимыми шагами."],["evidence","Evidence quality","Сохранено минимально достаточное доказательство; секреты и лишние персональные данные не раскрыты."],["impact","Impact reasoning","Подтверждённый impact отделён от предположений и непроверенных scanner alerts."],["retest","Remediation and retest","Рекомендация устраняет первопричину, а retest проверяет именно её устранение."]],
 "dfir-filesystems": [["sources","Artifact interpretation","Filesystem metadata, journal и file content трактуются как разные источники."],["timeline","Timeline correlation","MFT/inode и journal events сопоставлены с сохранением исходных timestamps и timezone."],["alternatives","Alternative explanations","Рассмотрены clock skew, копирование, журналирование и другие причины временных расхождений."],["attribution","Attribution limits","По одному timestamp не приписывается действие конкретному пользователю; confidence ограничен evidence."]],
 "dfir-disk-images": [["method","Acquisition method","Bitstream/physical acquisition отличена от logical export; ограничения метода названы."],["integrity","Integrity verification","Hashes, segment completeness, acquisition metadata и read errors проверены."],["custody","Chain of custody","Оригинал сохранён, working copy проверена, операции и ответственные задокументированы."],["decision","Completeness decision","Вывод о пригодности образа опирается на проверяемые признаки и явно описывает gaps."]],
 "dfir-memory-network": [["volatility","Volatile evidence","Обоснован приоритет memory/network evidence и риск потери volatile data."],["correlation","Process/network correlation","PID, process start time, socket, endpoint и независимая telemetry сопоставлены."],["hypothesis","Hypothesis discipline","Наблюдаемые факты отделены от гипотез и предположений об атрибуции."],["limits","Evidence limitations","Указаны PID reuse, timestamp gaps, incomplete telemetry и недостающие подтверждения."]],
 "dfir-analysis-report": [["chain","Evidence chain","Каждое существенное утверждение связано с конкретным исходным артефактом и методом получения."],["independence","Source independence","Оценены независимость источников, дублирование telemetry и coverage gaps."],["alternatives","Alternative hypotheses","Рассмотрены правдоподобные альтернативы и временные расхождения."],["confidence","Conclusion and confidence","Выводы отделены от гипотез, confidence level обоснован, ограничения атрибуции указаны."]]
};
for (const [lessonId, criteria] of Object.entries(masteryRubrics)) {
  if (window.CA_LEARNING_OUTCOMES[lessonId]) window.CA_LEARNING_OUTCOMES[lessonId].mastery = criteria.map(([id,title,lookFor]) => ({id,title,lookFor}));
}
