# Cyber Academy — карта компетенций текущей программы

Дата: 30 декабря 2026  
Связанные документы: [дорожная карта](./CURRICULUM-ROADMAP-2026-12-30.md), [аудит](./CURRICULUM-AUDIT-2026-12-30.md)

## 1. Назначение карты

Карта показывает, что фактически представлено в существующих 64 уроках и какие области требуют отдельного развития. Она не является оценкой индивидуальных навыков учащегося и не приравнивает прочитанный урок к подтверждённой компетенции.

Статусы:
- **Есть** — область явно представлена отдельными уроками и/или практическими заданиями.
- **Частично** — есть вводное понятие или отдельные элементы, но не хватает системной последовательности.
- **Нет отдельного модуля** — в текущем каталоге нет полноценного тематического курса; отдельные упоминания не считаются покрытием.

## 2. Существующее ядро: 8 курсов / 64 урока

| Курс | Уроки | Основные компетенции | Оценка покрытия |
|---|---:|---|---|
| Основы кибербезопасности | 3 | базовые принципы, компьютерная среда, ОС | Частично: слишком короткий вводный курс, но базовую цифровую грамотность с нуля расширять не требуется |
| Computer Networks | 15 | сетевые модели, Ethernet, ARP, IPv4, CIDR, DHCP, маршрутизация, TCP/UDP, HTTP/TLS, Wi-Fi, firewall | Есть: одна из наиболее сильных частей программы |
| Linux Fundamentals | 5 | shell, файловая система, навигация, права, процессы | Есть на базовом уровне; нужна дальнейшая системная администрация |
| Архитектура компьютера | 9 | аппаратная архитектура, данные, шины, DMA, память, загрузка, процессы, виртуализация | Частично/есть: важные темы представлены, но глубину и последовательность следует проверить |
| Linux Networking & Diagnostics | 8 | интерфейсы, маршруты, DNS, доступность, сокеты, HTTP, диагностика | Есть на начальном диагностическом уровне |
| Network Security Fundamentals | 8 | firewall, сегментация, Wireshark, TCP, DNS security, VPN, угрозы | Есть как основы; не заменяет SOC и detection engineering |
| Linux Security Fundamentals | 8 | учётные записи, права, sudo, обновления, службы, журналы, SSH | Есть на базовом уровне; нужен более глубокий hardening и анализ событий |
| Cybersecurity Core | 8 | риск, defence in depth, IAM, криптография, данные, уязвимости, облака, governance | Частично: обзорная база есть, но большинство тем требует отдельных модулей |

## 3. Карта профессиональных компетенций

| Область | Текущий статус | Что уже есть | Что требуется добавить |
|---|---|---|---|
| Компьютерная архитектура и ОС | Есть / частично | аппаратные компоненты, память, загрузка, процессы, виртуализация | углубить Windows internals, системные вызовы, драйверы и границы доверия |
| Сети и протоколы | Есть | полный базовый сетевой курс и диагностика | углубить анализ реального трафика, DNS/HTTP/TLS и troubleshooting |
| Linux administration/security | Есть на базовом уровне | CLI, права, users, sudo, services, logs, SSH | systemd, процессы и сигналы, PAM, audit, hardening, конфигурационное управление |
| Windows administration/security | Частично | Windows-команды для сетевой диагностики и отдельные PowerShell-примеры | полноценный Windows security и enterprise курс |
| Active Directory / enterprise identity | Нет отдельного модуля | отдельные упоминания IAM/LDAP | AD DS, Kerberos, LDAP, GPO, NTLM legacy context, domain trusts, tiering, identity attack surface |
| Scripting / automation | Частично | отдельные Bash/PowerShell команды | системные основы Python, PowerShell, Bash, JSON/API, обработка ошибок, Git и безопасная автоматизация |
| SOC / detection engineering | Нет отдельного модуля | основы журналов и сетевой телеметрии | SIEM, EDR, Sysmon, ATT&CK, IOC/IOA, Sigma, YARA, triage, threat hunting |
| Incident response | Частично | общие принципы защиты и риск | lifecycle, containment, eradication, recovery, evidence handling, коммуникация и post-incident |
| DFIR | Нет отдельного модуля | отдельные упоминания evidence и хеширования | сбор артефактов, timeline, disk image, volatile data, chain of custody, базовая memory forensics |
| Web / API security | Нет отдельного модуля | HTTP/TLS и отдельные web concepts | сессии, authz, OWASP Top 10, SQLi, XSS, CSRF, SSRF, CORS/CSP, API security |
| Pentest methodology | Нет отдельного модуля | отдельные упоминания угроз/эксплуатации | scope, authorization, reconnaissance, enumeration, validation, reporting, retesting |
| Vulnerability management | Частично | CVE/CVSS и обновления | lifecycle, asset inventory, prioritization, CWE, remediation verification, exception handling |
| Cloud security | Частично | обзор IAM и shared responsibility | provider IAM, cloud networking, storage, logging, secrets, workload security |
| Containers / DevSecOps | Нет отдельного модуля | отдельные упоминания контейнеров | image/container security, CI/CD, secrets, IaC, Kubernetes concepts |
| Cryptography / PKI | Частично | hashing, encryption, signatures | certificates, PKI, TLS trust chain, key lifecycle, rotation, KMS/HSM concepts |
| GRC / resilience | Частично | risk, policies, governance, NIST/ISO overview | risk register, control mapping, third-party risk, BCP/DR, backup strategy and exercises |

## 4. Приоритеты разработки

### P0 — обязательное общее ядро
1. Windows & Enterprise Fundamentals.
2. Scripting & Security Automation.
3. Security Operations & Detection.
4. Incident Response Fundamentals.

### P1 — ширина до специализации
5. Web & API Security.
6. Vulnerability Management & Pentest Methodology.
7. Digital Forensics Foundations.

### P2 — обзор и дальнейшие специализации
8. Cloud & DevSecOps Foundations.
9. Governance, Risk & Resilience.

## 5. Принцип оценки учащегося

Карта компетенций программы не должна автоматически присваивать учащемуся уровень по факту открытия или завершения урока.

Для каждой компетенции нужно различать:
- **изучено** — теория прочитана;
- **проверено** — результат теста достиг установленного порога;
- **применено** — учащийся выполнил задачу в новом сценарии;
- **подтверждено** — навык проявлен повторно в независимой проверке или интеграционном задании.

Тест 15/15 по базовым сетевым понятиям является положительным диагностическим сигналом только по соответствующему ограниченному набору тем. Он не должен автоматически закрывать весь сетевой курс или другие компетенции.

## 6. Правило адаптивного обучения

1. Сначала короткая диагностика по конкретной компетенции.
2. Если есть устойчивое понимание и применение — не заставлять повторять вводную теорию; переходить к более сложному сценарию.
3. Если термин узнаётся, но механизм не объясняется — назначать точечное углубление.
4. Если есть ошибка в диагностике — дать разбор и новое независимое задание.
5. Считать компетенцию освоенной только по заранее определённым критериям, а не по субъективному впечатлению.

## 7. Ограничения

Статусы отражают структуру текущего каталога и не являются независимой сертификацией полноты каждого урока. Наличие темы в тексте не означает, что учащийся освоил её. Требуется отдельная редакторская проверка технической точности и практическая валидация лабораторий.

## 8. Дополнение после первого расширения Windows — 30 декабря 2026

К исходным 64 урокам добавлены 4 урока курса **Windows & Enterprise Fundamentals**:
- Архитектура Windows и процесс загрузки.
- Учётные записи, группы и NTFS ACL.
- Процессы, службы и реестр Windows.
- Журналы событий Windows и базовая диагностика.

Для каждого урока добавлены расширенная теория, read-only PowerShell-команды и 8 вопросов. Текущий банк: 68 уроков / 544 вопроса. GitHub Actions quality gate прошёл успешно: 0 повторяющихся формулировок, 544 competency mappings, сбалансированные позиции правильных ответов.


## 9. Добавленные компетенции Windows Enterprise — 30 декабря 2026

| Урок | Компетенция | Проверяемый результат |
|---|---|---|
| Active Directory: домены, леса и контроллеры | WIN-AD-01 | Различать домен, дерево, лес, OU, DC, DNS discovery и репликацию |
| Kerberos и аутентификация в домене | WIN-AUTH-01 | Объяснять KDC, TGT, TGS, SPN, service ticket и разницу authentication/authorization |
| LDAP, DNS и корпоративная идентификация | WIN-LDAP-01 | Различать LDAP/LDAPS, DN, bind, DNS SRV и Kerberos |
| Group Policy и базовая защита домена | WIN-GPO-01 | Объяснять GPO scope, LSDOU, SYSVOL, gpresult и tiered administration |

Курс Windows & Enterprise Fundamentals теперь состоит из 8 уроков. Его завершение даёт фундаментальное понимание доменной среды, но не означает готовность самостоятельно администрировать production Active Directory или проводить аудит домена.


## 10. Компетенции Scripting & Security Automation — 30 декабря 2026

| Урок | Компетенция | Проверяемый результат |
|---|---|---|
| Основы Bash и безопасная работа в shell | SCRIPT-SHELL-01 | Понимать потоки, pipeline, quoting, exit status и риски eval |
| PowerShell: объекты, pipeline и диагностика | SCRIPT-PS-01 | Фильтровать объекты, выбирать свойства, читать справку и обрабатывать ошибки |
| Python для безопасной автоматизации | SCRIPT-PY-01 | Читать файлы, валидировать JSON, безопасно запускать subprocess и не раскрывать секреты |
| Git, JSON и основы HTTP API | SCRIPT-GIT-API-01 | Читать diff, понимать commit/branch, интерпретировать HTTP и защищать API tokens |

Курс даёт основу автоматизации и чтения скриптов, но не заменяет подготовку software engineer или secure developer.


## 11. Компетенции Security Operations & Detection — 30 декабря 2026

| Урок | Компетенция | Проверяемый результат |
|---|---|---|
| SOC: роли, процессы и жизненный цикл оповещения | SOC-OPS-01 | Различать alert/case/incident, выполнять triage и документировать решение |
| Источники телеметрии: Windows, Linux и Sysmon | SOC-TELEM-01 | Определять источники событий и ограничения видимости |
| SIEM: поиск, корреляция и временные шкалы | SOC-SIEM-01 | Понимать parsing, нормализацию, correlation и false positives/negatives |
| MITRE ATT&CK, IOC/IOA и логика обнаружения | SOC-DETECT-01 | Различать tactic/technique, IOC/IOA, Sigma/YARA и оценивать правила |

Курс даёт вводную компетентность для дальнейшего обучения SOC, но не подтверждает готовность самостоятельно вести production incident response или разрабатывать detection coverage для организации.


## 12. Компетенции Incident Response Fundamentals — 30 декабря 2026

| Урок | Компетенция | Проверяемый результат |
|---|---|---|
| Incident Response: подготовка, обнаружение и анализ | IR-LIFECYCLE-01 | Различать факты/гипотезы, оценивать severity и документировать triage |
| Локализация, устранение и восстановление | IR-CONTAIN-01 | Различать containment/eradication/recovery и оценивать влияние мер |
| Цифровые доказательства и chain of custody | IR-EVIDENCE-01 | Фиксировать источник, целостность, хеш и передачу артефакта |
| Коммуникация, отчёт и post-incident review | IR-REPORT-01 | Готовить точный отчёт и корректирующие действия с владельцами и сроками |

Курс является фундаментом реагирования, но не квалификацией forensic examiner и не заменяет практику в утверждённой среде организации.


## 13. Компетенции Web & API Security

| Урок | Компетенция | Проверяемый результат |
|---|---|---|
| Архитектура веба: HTTP, браузер и сервер | WEB-ARCH-01 | Разбирать HTTP flow, origin, proxy и статусные ответы |
| Сессии, cookies и аутентификация | WEB-AUTH-01 | Объяснять session lifecycle, cookie attributes, MFA и токены |
| OWASP Top 10: инъекции, XSS, CSRF и SSRF | WEB-APPSEC-01 | Различать классы уязвимостей и выбирать контекстные контроли |
| API security: авторизация объектов и защита интерфейсов | WEB-API-01 | Анализировать BOLA, scopes, schema validation и rate limits |

## 14. Компетенции Vulnerability Management & Pentest Methodology

| Урок | Компетенция | Проверяемый результат |
|---|---|---|
| Управление уязвимостями: CVE, CWE и CVSS | VULN-LIFECYCLE-01 | Различать идентификатор, класс слабости и техническую оценку; приоритизировать по контексту |
| Авторизованная разведка и инвентаризация поверхности атаки | VULN-RECON-01 | Определять scope и корректно интерпретировать результаты discovery |
| Сканирование, валидация и безопасное подтверждение findings | VULN-VALIDATE-01 | Проверять применимость и формировать минимальные доказательства |
| Методология пентеста, отчёт и повторная проверка | PENTEST-METHOD-01 | Документировать finding, remediation и retest |

## 15. Компетенции Digital Forensics Foundations

| Урок | Компетенция | Проверяемый результат |
|---|---|---|
| Файловые системы, метаданные и временные шкалы | DFIR-FS-01 | Интерпретировать метаданные и строить timeline с UTC и ограничениями |
| Образы дисков, хеширование и базовый анализ | DFIR-IMAGE-01 | Объяснять acquisition, рабочую копию и пределы hash verification |
| Артефакты памяти и сетевые следы | DFIR-ARTIFACT-01 | Сопоставлять process/network artifacts и учитывать volatility |
| Анализ артефактов и форензический вывод | DFIR-ANALYSIS-01 | Формировать evidence-based вывод с альтернативами и уровнем уверенности |

Эти модули формируют вводный уровень понимания. Они не подтверждают право выполнять тестирование чужих систем или квалификацию forensic examiner.


## 16. Компетенции Cloud Security & DevSecOps

| Урок | Компетенция | Проверяемый результат |
|---|---|---|
| Облачная безопасность и shared responsibility | CLOUD-FOUND-01 | Различать обязанности провайдера и клиента, control plane и tenant boundaries |
| Cloud IAM: идентичности, роли и секреты | CLOUD-IAM-01 | Анализировать RBAC/ABAC, least privilege, federation и secrets lifecycle |
| Облачные сети, сегментация и логирование | CLOUD-NET-01 | Разбирать VPC/VNet, маршруты, private endpoints и cloud telemetry |
| DevSecOps: безопасность CI/CD, контейнеров и IaC | CLOUD-DEVSECOPS-01 | Различать security checks, SBOM, container controls и IaC policy gates |


## Текущее покрытие

Карта первоначально описывала исходный снимок программы. После расширений каталог содержит 16 курсов, 100 уроков и 800 вопросов. Добавленные компетенции Windows/Enterprise, Scripting, SOC, Incident Response, Web/API, Vulnerability Management, DFIR и Cloud Security перечислены в последующих разделах. Наличие урока или правильного ответа не является самостоятельным доказательством практической компетентности.
