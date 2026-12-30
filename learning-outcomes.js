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
