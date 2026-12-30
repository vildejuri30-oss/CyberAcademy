[object Object]

### Этап 3 — пакет 2: схемы протоколов и системных потоков (30 декабря 2026)

- Добавлены 100 предметных схем: 6 сетевых протокольных потоков и 8 системных/security-процессов.
- Всего в диаграммах 400 строк обмена/взаимодействия; каждая привязана к одному из четырёх этапов соответствующей карты.
- Исправлено направление стрелок: source → destination; семантика строк сверена с порядком этапов.
- Активный этап подсвечивает соответствующую строку диаграммы.
- Добавлена responsive CSS-компоновка.
- Удалён legacy `visual-learning.js` (~193 KB), который дублировал 100 карт и затем заменялся curated-слоем. В PWA и CI остался один авторитетный источник карт.
- В audit gate теперь 14 visual quality checks, включая предметные проверки системных и security-схем, количества строк, синхронизации активного шага, адаптивного CSS и отсутствия legacy source.
- CI: Question Bank Quality Gate PASS, Current State Audit PASS, 100/100 maps, 14 diagrams / 56 rows, 0 visual quality failures; Pages deployment PASS на commit `63ee821cda204dfb10343ad4681d7defbedf8b12`.

Следующий пакет: расширить визуальные модели для оставшихся уроков и сделать не только линейные потоки, но и схемы с параллельными ветвями, границами доверия, состояниями, обратными связями и точками отказа.


### Этап 3 — пакет 3: Mini Terminal и диагностические команды (30 декабря 2026)

- Добавлены предметные синтетические выводы для команд Linux и диагностических сценариев: system info, memory/processes, /proc, network interfaces/routes/neighbors, DNS, TLS, package state, services, Windows domain/SPN/audit policy, SIEM queries, DFIR metadata и evidence copies.
- Всего в симуляторе — 116 отдельных output patterns.
- Quality gate теперь требует обработчик для каждого из 290/290 Linux command examples и каждого из 117/117 диагностических scenario commands.
- Последняя подтверждённая проверка: 0 команд без предметного output handler; все результаты явно маркированы как синтетические, реальное исполнение не происходит.
- Current State Audit и Question Bank Quality Gate: PASS; банк остаётся 816 вопросов, 118 semantic checks и 11 assessment-engine checks.

Дальше — предметная проверка связности диагностических сценариев с каталогом команд и расширение сценарного покрытия для уроков, где сейчас отсутствуют самостоятельные диагностические кейсы.


### Этап 3 — пакет 4: расширение системных и предметных схем (30 декабря 2026)

- Библиотека расширена до 42 схем / 168 строк обмена.
- Добавлены архитектурные темы: питание/VRM/CPU/RAM/I/O/UEFI, бинарное представление, Ethernet/MAC, виртуальная память, sockets/ports, HTTP/TLS и Wi-Fi/routing.
- Добавлены Linux Networking & Diagnostics и Network Security: интерфейсы, маршруты, DNS, connectivity, firewall state, segmentation и packet analysis.
- Добавлены IAM, криптография, общая cloud security, cloud shared responsibility и network logging.
- Все четыре урока Vulnerability Management и три DFIR workflow получили предметные схемы.
- Audit gate проверяет 42 диаграммы и ключевые термины/механизмы каждого нового домена; 14/14 visual quality checks PASS.

Следующий приоритет — оставшиеся 58 карт: определить, где линейный поток недостаточен и требуется разветвлённая схема, trust boundary, state machine или причинно-следственная диаграмма. Не превращать каждый урок в одинаковую линейную картинку.


### Этап 3 — пакет 5: Windows, scripting, SOC и Incident Response (30 декабря 2026)

- Визуальная библиотека расширена до 58 схем и 232 строк обмена.
- Windows/Enterprise: процессы и службы, Event Log, Active Directory, Kerberos, LDAP/LDAPS, Group Policy.
- Scripting: shell parsing/expansion, PowerShell object pipeline, Python safe automation, Git/API lifecycle.
- SOC: telemetry collection/normalization, SIEM correlation, ATT&CK detection validation.
- Incident Response: containment/recovery, evidence preservation/hash verification, reporting and actions.
- Введена предметная проверка ключевых терминов для каждой схемы: 58/58 покрыты, 0 missing terms; 14/14 quality checks PASS.

Оставшиеся 42 карты требуют анализа по типу визуальной модели. Приоритет — state machines, branching decision flows, trust boundaries и причинно-следственные связи, а не механическое добавление ещё одной линейной схемы.


### Этап 3 — пакет 6: фундаментальные IT и Linux security модели (30 декабря 2026)

- Визуальная библиотека достигла 72 предметных диаграмм / 288 строк обмена.
- Добавлены схемы asset/threat/control/assurance, CPU/memory, OS kernel mediation, network hardware, Ethernet MAC learning, Linux filesystem navigation, POSIX permissions/ACL, systemd service lifecycle, SSH trust/authentication, risk treatment, control effectiveness, data lifecycle и governance.
- 14/14 visual quality checks PASS; предметные термины всех 72 схем проверены автоматически.

Все 100 карт теперь имеют предметную четырёхэтапную диаграмму. Следующий этап — улучшать тип диаграммы там, где линейная модель недостаточна: state machines, branching decisions, trust boundaries и обратные связи.


### Этап 3 — пакет 7: полное покрытие всех 100 карт (30 декабря 2026)

- Все 100/100 уроков теперь имеют предметную диаграмму; 400/400 строк взаимодействия.
- 100/100 интерактивных карт и 400 шагов сохранены; активный шаг синхронизирован с соответствующей строкой схемы.
- Для каждой диаграммы проверены предметные термины и механизм; 0 missing diagram terms, 0 карт без диаграммы.
- Visual quality gate: 15/15 checks PASS.
- Legacy duplicate source удалён; загружается только curated visual map source.

Это закрывает покрытие диаграмм по всем урокам, но не закрывает визуальную редактуру: следующим шагом будет замена линейной модели на state machine, branching flow, layered architecture, trust boundary или cause-effect diagram там, где это точнее отражает механизм.


### Этап 3 — пакет 6: полное покрытие визуальными схемами (30 декабря 2026)

- Все 100 теоретических уроков получили предметную четырёхстрочную схему, привязанную к четырём этапам интерактивной карты.
- 100/100 карт отрисованы; 400/400 шагов и 400/400 строк схемы присутствуют.
- Активный шаг карты подсвечивает соответствующую строку схемы; навигация обновляет состояние и прогресс.
- Current State Audit: 15/15 visual quality checks PASS, 0 пропусков схем, 0 missing domain terms.
- Осталось провести ручную проверку визуального рендеринга на iPhone/Safari и desktop browsers; CI подтверждает структуру, содержание и JS-поведение, но не заменяет ручную проверку интерфейса.


### Этап 3 — пакет 8: branching decision diagrams (30 декабря 2026)

- Для пяти диагностических уроков добавлен отдельный тип схемы с условием и ветвями ДА/НЕТ: Network Diagnostics, Vulnerability Validation, Web/API Authorization, DNSSEC validation, Incident Response containment.
- Теперь библиотека состоит из 83 линейных process flows и 17 branching decision flows; все 100 уроков покрыты.
- Проверяются четыре этапа, наличие обеих ветвей, условие, итог, уникальность содержимого и адаптивная CSS-компоновка.
- Quality gate: 19/19 visual checks PASS; 0 malformed diagrams, 0 duplicates, 0 missing terms.

Следующий этап — предметная проверка не только наличия диаграмм, но и их фактической читабельности/точности на экране. Нужен ручной осмотр Safari/Chrome на мобильной и desktop ширине; CI не доказывает визуальное качество рендеринга.


### Этап 3 — пакет 7: branching decision maps (30 декабря 2026)

- Добавлены 12 новых разветвлённых decision maps; всего 17 decision maps и 83 линейные схемы.
- Все 100 уроков имеют визуальную модель, соответствующую типу задачи: поток взаимодействия или ветвление решения.
- Decision maps содержат условие, ветви ДА/НЕТ, следующую проверку и результат.
- Добавлены semantic checks для 17 decision maps, проверка четырёх состояний, уникальности диаграмм и целостности строк.
- Quality Gate PASS: 19/19 visual checks, 100/100 карт, 400 шагов/состояний, 0 дублей, 0 malformed, 0 missing domain terms.

Следующий аудит: accessibility (контраст, focus/keyboard, screen-reader semantics), мобильная ширина и фактическое поведение на браузерах. Не подменять реальную ручную проверку выводами CI.


### Этап 3 — пакет 9: расширение decision flows и клавиатурная доступность (30 декабря 2026)

- Визуальный слой: 83 линейные схемы и 17 branching decision diagrams; все 100 уроков покрыты.
- В decision flows добавлены условия и обе ветви для troubleshooting, vulnerability recon/validation, SOC detection, IAM/crypto, firewall, cloud responsibility, DFIR, Windows ACL, session lifecycle, Wi-Fi/routing и sudo.
- Клавиатурное управление: стрелки переключают шаги, Home/End — начало/конец; фокус следует за активным этапом.
- 19/19 visual quality checks PASS; 0 malformed diagrams, 0 duplicates, 0 missing decision IDs/terms.

Остаётся ручная проверка в реальном браузере на разных размерах экрана и оценка визуальной читабельности. Автоматический рендер и DOM-проверки не заменяют пользовательский осмотр.


### Этап 3 — пакет 8: клавиатурная доступность визуальных карт (30 декабря 2026)

- Добавлен видимый focus ring для этапов и кнопок навигации при клавиатурном управлении.
- Добавлен fallback для Windows High Contrast через `forced-colors: active` и системный `Highlight`.
- Проверка включена в audit gate: 20/20 visual checks PASS.
- Семантика текущего шага, прогресса и live-обновления уже проверяется отдельно.
- Latest Question Bank Quality Gate run **52759201260** — PASS.

Ручной тест клавиатуры и VoiceOver/NVDA в браузерах остаётся обязательным следующим этапом; статический аудит не подтверждает реальную работу экранного диктора.


### Этап 3 — пакет 9: мобильная читаемость и touch targets (30 декабря 2026)

- Кнопки навигации интерактивных карт увеличены до 44 px; touch-target проверка включена в аудит.
- Повышена читаемость текста диаграмм: 11 px для участников/сообщений, 13 px для вопроса decision map, 12 px для ветвей.
- Visual quality gate расширен до 21 checks; 21/21 PASS.
- Удалённый legacy visual asset больше не присутствует ни в HTML, ни в Service Worker precache, ни в fetch routing.
- Service Worker cache: `cyber-academy-v191`.
- Latest Question Bank Quality Gate: PASS; Pages build/deploy: PASS.

Следующий этап — ручной визуальный прогон на iPhone/Safari и desktop, включая keyboard navigation и VoiceOver/NVDA. Пока он не выполнен, не считаем CI подтверждением реальной доступности в браузере.


### Финальная проверка пакета (30 декабря 2026)

- Рендерер практических кейсов обновлён до `app.js?v=129`; Service Worker cache — `cyber-academy-v191`.
- Quality Gate run **52760146045** — PASS.
- GitHub Pages build/deploy run **52760143870** — PASS.
- Визуальные проверки: 21/21, 100/100 карт, 83 linear + 17 branching, 400 шагов, 0 дублей и 0 пропусков.
