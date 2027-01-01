# CyberAcademy — Audit Roadmap

Дата контрольной точки: 30 декабря 2026.

## Обязательное правило работы (установлено Юри, 31 декабря 2026)

1. Перед началом каждой рабочей сессии прочитай этот файл. Работай только из раздела «Следующие задачи», строго по порядку пунктов.
2. Задача вне очереди — только по прямому указанию Юри в чате. Собственная инициатива оформляется предложением в этот файл, а не коммитом.
3. Никаких новых документов-контрактов, самоаудитов, рубрик и «пакетов качества», пока пункты 1–3 очереди не закрыты.
4. Если пункт очереди кажется неверным или заблокирован — запиши возражение в этот файл под пунктом и переходи к следующему. Молча подменять пункт своей задачей нельзя.
5. Отчёт о закрытии пункта — сюда же, в этот файл, числами, которые можно пересчитать снаружи (файл, счётчик, коммит), а не словом «готово».

## Завершено

### Этап 1 — структура теории и assessment
- 100 теоретических уроков.
- 816 вопросов в банке.
- 0 generic template questions и 0 near-duplicate prompts.
- 118 семантических проверок и 11 проверок assessment engine.
- Проверены история результатов, unknown answers, spaced review, cumulative exam и ограничения размера тестов.

### Этап 2 — визуальное обучение и интерактивные карты
- 100/100 теоретических уроков имеют интерактивную карту.
- 100 уникальных flow diagrams и 17 уникальных branching decision maps; 83 урока используют линейную схему, 17 — разветвлённую.
- 400 шагов/состояний.
- Проверены синхронизация подсветки, навигация, progress semantics, keyboard focus, forced-colors, responsive layout и touch targets.
- Удалены 26 дублирующих flow diagram definitions и 6 переопределений map registry.
- Исправлены неточности в TCP/UDP, DNSSEC и объяснении hash/MAC/signature.
- Визуальный quality gate: 25/25 PASS.

### Этап 3 — предметные structured practice cases
- Добавлены и проверены 172/172 structured practice cases.
- Кейсы охватывают Windows, scripting, SOC, Incident Response, Web/API, Vulnerability Management, DFIR и Cloud Security.
- Кейсы рендерятся, ответы скрыты до раскрытия; 0 malformed cases.
- Все 100 уроков имеют structured practice; 0 уроков без кейсов. В 47 ранее не охваченных уроках добавлено по два сценария.

## Следующие задачи

**Зафиксированное нарушение обязательного правила (31.12.2026 16:11 → 01.01.2027):** в `main` после контрольной точки — 79 коммитов; пункты 1–3 очереди закрыты — 0. Вне очереди выполнялись изменения Windows/Kerberos ночью, затем SOC/DFIR (Windows endpoint, SOC triage, persistence, incident timeline, DFIR memory analysis и DFIR case investigation). Прямого указания Юри на эти задачи в чате не было.

Очередь задана Юри и Muse 31 декабря 2026 по итогам внешнего аудита. Задачи берутся строго по одному, в указанном порядке. Отчёт по каждой — в этот файл, числами, которые можно пересчитать снаружи (файл, счётчик, коммит), а не словом «готово». Никаких новых «контрактов качества», самоаудитов и рубрик, пока пункты 1–3 не закрыты.

1. **Исходы уроков — довести остаток.** Проверка по коду 31.12 подтвердила: массивы outcomes есть у всех 100 уроков (96×4, 2×3, 2×5) и рендерятся из данных; learning-outcomes.js страницей не загружается. Осталось: два урока с 3 исходами довести до формата 4–6 и удалить дублирующие статичные блоки исходов из deep-theory.js, чтобы формат остался ровно один.
   **Отчёт по пункту 1:** в текущем `app.js` найдено 100 массивов `outcomes`; все 100 содержат ровно 4 элемента (проверяемый счётчик: 100×4). Уроков с 3 исходами — 0, поэтому два ID для расширения в текущем `main` отсутствуют. Возражение/блокер: исходная предпосылка пункта 1 не соответствует текущим данным; не создавать и не угадывать два ID. Из `deep-theory.js` удалён 101 статичный блок исходов (59 с заголовком `Результат обучения` и 42 с заголовком `После урока ты должен уметь`); осталось 0 маркеров `deep-summary` в этом файле. Счётчик 100 массивов `outcomes` по 4 элемента в `app.js` не менялся. Изменения: `deep-theory.js` commits `2e2d52e17f0240decc1eff6f3397f015418eece9` и `ba4314862093fdddd9321443f4232898e28f7881`; существующая проверка в `scripts/audit-current-state.mjs` обновлена для проверки нулевого числа статичных summary в `deep-theory.js` (commits `8a9abe79401aaba586a53a373341c732edec8a2c` и `183b478f3e274a47bab30fc84523432c98bfab08`). `index.html`: `deep-theory.js?v=68`; `sw.js`: `cyber-academy-v308`. Question Bank Quality Gate run `53130544371` — PASS (830 questions; `staticSummariesInDeepTheory: 0`); GitHub Pages build/deploy run `53130543419` — SUCCESS.

2. **Самооценка сохраняется и влияет на прогресс.** Результат самооценки пишется в прогресс и виден в статистике ученика; текст в интерфейсе не должен утверждать обратное.
   **Отчёт по пункту 2:** существующий механизм подтверждён и уточнён. `app.js`: самооценка хранится в `state.masteryScores`, сохраняется в `localStorage` под ключом `ca_mastery_scores`, а статистика рассчитывает отдельный показатель «Освоение навыков»: критерии с оценкой 2 или 3 входят в освоенные; 0 и 1 — нет. Счётчики по данным текущего `main`: 100 уроков, 400 критериев рубрики, 4 варианта оценки на критерий; CI проверяет рендер всех 400 критериев, 1 600 вариантов выбора, интерактивное изменение, обновление сводки и сохранение в localStorage. Текст в уроке теперь прямо говорит, что самооценка входит в отдельный показатель прогресса и видна в статистике; отдельно разъяснено, что она не меняет результаты тестов и не закрывает урок автоматически. Исправлен сброс: при сбросе учебного прогресса `state.masteryScores` также очищается. Коммиты: `app.js` `2de4bff626a84b759841072f821ce1cc2ca04d81`, уточнение текста `8b62f58d638f5e4d2d1598e349765470633f045f`; `index.html` `dff3536324cb6317a6c24dbc642993e95aaef4b8`; `sw.js` `072ba95e1c73591a44d253399d81bc00264af54c`; существующая проверка текста в `scripts/audit-current-state.mjs` обновлена commit `7b1d686cf21c4c21073ccfda9b0c7f4a4abdd3a9`. Активы: `app.js?v=194`, `cyber-academy-v310`. Quality Gate run `53131274479` — PASS; отчёт `masteryAssessment`: 100 уроков, 400 критериев, 4 оценки, `rendered=true`, `interactive=true`, `scoreSummaryUpdates=true`, `storedInLocalStorage=true`. GitHub Pages build/deploy run `53131273374` — SUCCESS.

3. **Позиции ответов — закрыть полностью.** Перемешивание (shuffleQuestionOptions) проверить во всех режимах выдачи (тест урока, диагностика, практика, повторение). Сами данные банка перетасовать: у серии SOC/IR правильный ответ не должен стоять первым в исходных данных.
   **Отчёт по пункту 3:** проверены оба пути выдачи вопросов из банка: локальные режимы `standard`, `review-errors`, `review-due` используют `shuffleQuestionOptions`; cumulative `exam`, `restart-cumulative` и `review-due-all` используют тот же shuffle через второй selector. В приложении четыре присваивания `quizRun`, все ведут в эти два проверенных selector. Диагностические сценарии используют отдельный детерминированный `diagnosticChoiceOrder`; исправлен случай, когда результат shuffle совпадал с исходным порядком. Существующая проверка прогнала все 28 активных сценариев и 142 шага: invalid order — 0, unchanged order — 0. Structured practice — свободный письменный ответ, вариантов MCQ и позиций правильного ответа там нет. Исходные данные SOC/IR: 8 уроков, 66 вопросов (8 базовых + 58 расширенных); до перестановки правильный ответ стоял первым в 16 вопросах (2 базовых + 14 расширенных), после перестановки — 0. В `extraQuestionBank` для SOC/IR записей нет; проверены base `quizzes` и `CA_QUESTION_EXPANSION`. Runtime bank остаётся сбалансированным: 830 вопросов, позиции правильного ответа после нормализации — 208 / 208 / 207 / 207. **Исправлено после внешней приёмки:** это был неполный подсчёт — аудит учитывал только исходный литерал `extraQuestionBank` и не применял два `Object.assign` из `app.js` (+76 и +188 вопросов). Поэтому цифры 830 и 208/208/207/207 не описывали фактический банк приложения; они сохранены здесь как отменённый результат прежнего аудита.

   **Повторный полный пересчёт:** `scripts/audit-current-state.mjs` и `scripts/validate-question-bank.mjs` теперь применяют оба `Object.assign` до сборки пулов, как это делает приложение. Полный состав: 84 базовых вопроса + 304 вопроса в итоговом `extraQuestionBank` + 706 вопросов `CA_QUESTION_EXPANSION` = **1 094**. Исходные позиции правильного ответа после перебалансировки: **274 / 274 / 273 / 273** (разница максимум 1). Для SOC/IR сохранено отдельное ограничение: 8 уроков, 66 вопросов, правильных ответов на первой позиции — **0**. При пересборке правильные варианты не переписывались по смыслу: перемещались варианты ответа вместе с обновлением индекса `correct`. Проверка полного банка также выявила ранее не проверявшиеся проблемы в 264 добавленных вопросах; устранены дублирующий вопрос sec-vuln, близкие дубли Wireshark и crypto, три бессодержательных distractor-варианта и две некорректные отметки difficulty 3 у вопросов на простое воспроизведение. Итоговый Quality Gate: 1 094 вопроса, 166 semantic regression checks, 0 semantic failures, 0 implausible distractors, 0 exact duplicate prompts, 0 level-three knowledge questions; позиционный баланс подтверждён.

   **Пересчёт по урокам:** 31 урок × 8 вопросов; 5 × 9; 8 × 10; 1 × 11; 38 × 12; 1 × 14; 16 × 15 (всего 100 уроков).

   **Коммиты:** merge-aware audit `bd00b9ec03c9dfee9b63560213cdb08b3572b41e`; merge-aware validator `b8fde7e21985b689f7626e8c4d45393a20b17f42`; source rebalance app `4c9a5819fe30c11d59da6cef2b5001059bc2db3b` and expansion `d14e109ac3fa60e53b1c7b46bf1b4da6dbfed71c`; newly exposed question fixes app `f1fc5bdf0ac742835f261716a4572c62bea08184` and expansion `95cfd9df052461be2e3051384815a7973a78730b`; full-count reporting `1a8ef15dc3f72bf9d70041a4b58a6f9227bf4e92` and `46172cce954cfb22377040f111e0fb6eacdfbf70`; assets `app.js?v=204`, `question-expansion.js?v=52`, Service Worker `cyber-academy-v322`.

   Quality Gate run **53140856164 — PASS**; Pages build/deploy run **53140854748 — SUCCESS**; оба на SHA `0226a372043592e6ce9073c216257df1055c4079`.
 Коммиты: базовые вопросы `fc3bb4ea3f8a3bfd1d537a2fd4d4b68985a01fec`; expansion `dd3dbe6f445773e22567ec7576dadea067fbdba5`; диагностический shuffle `b05a743f52594997b829c7d145b7f0bd70c372e4`; проверка source positions и diagnostic orders — `898ae1bde49d72d204c7b4f4236f0559f34eed3c`, итоговая проверка 28/142 — `912126185f008ac0fcaa7080675d2c057fc78f8b`. `index.html`: `app.js?v=196`, `question-expansion.js?v=50`; `sw.js`: `cyber-academy-v312`. Quality Gate run `53132213489` — PASS; GitHub Pages build/deploy run `53132212067` — SUCCESS.

4. **«Недостаточно данных» — правильный ответ.** Минимум в каждом пятом сценарном вопросе старших уроков (SOC, IR, DFIR); в статистике — отдельная категория, не «не знаю».
   **Отчёт по пункту 4:** проверены 12 старших уроков SOC/IR/DFIR. В исходных данных 77 сценарных вопросов типов `application`, `reasoning`, `diagnosis`; минимальный порог — `ceil(77/5) = 16`. После исправления правильный ответ «Недостаточно данных» есть в 16 вопросах — 20,78%. Изменён `dfir-analysis-report-q9`: ответ теперь явно начинается с «Недостаточно данных, чтобы исключить запуск…» и соответствует пробелу EDR coverage; это довело покрытие с 15 до 16. Статистика уже хранит исход `insufficient` отдельно от `unknown` («Не знаю»); счётчик `questionInsufficient` и отдельная строка «Недостаточно данных — верно» проверены существующим аудитом. Коммит вопроса `8ab38105d14bfe719f482eba3254cdf0519e9528`; проверка покрытия и отдельной категории в `scripts/audit-current-state.mjs` — `75b9941bde3c972d9fc3e91ca74e0beae9eac811`. `index.html`: `question-expansion.js?v=51`; `sw.js`: `cyber-academy-v313`. Quality Gate run `53132682956` — PASS (`77` scenario questions, `16` correct insufficient-data answers, threshold `16`, separate statistics category `true`); GitHub Pages build/deploy run `53132681769` — SUCCESS.

5. **Классификатор ошибок.** После неверного ответа: класс ошибки (понятие, процедура, внимание) и следующий шаг по классу — теория, тренировка шага или задача на внимательность.
   **Отчёт по пункту 5:** добавлен блок восстановления после неверного ответа с тремя классами и соответствующим следующим шагом: `knowledge` → «Понятие» → теория; `application` и `diagnosis` → «Процедура» → тренировка шага; `reasoning` → «Внимание» → задача на внимательность (выделить ограничения, временные рамки, исключения и недостающие данные). Блок показывается в тесте урока и накопительном повторении; в контрольной, где разбор отложен, он показывается в итоговом разборе только для записей с `outcome="wrong"`. Ответ «Не знаю» и правильный ответ «Недостаточно данных» не классифицируются как ошибки. Интерфейс прямо отмечает, что класс ориентировочный и назначен по типу задания, а не по анализу мышления ученика. Существующая проверка прогоняет 4 типа заданий и проверяет все 3 класса/следующих шага и оба пути отображения. Коммиты: `app.js` `7e1c6fb426125e59e35d89b1dc45af8c16874838`; `index.html` `062ac2be0ff6dd934f82bb27d0af77a833a34181`; `sw.js` `b52ddda7b36bf94bdb605da7fcca5a091b682e7b`; проверка `scripts/audit-current-state.mjs` `eda4612240b1563f48cfdc9a1dbbceb77dde4e21`. `app.js?v=197`, `cyber-academy-v314`. Quality Gate run `53133064718` — PASS; GitHub Pages build/deploy run `53133063576` — SUCCESS.

6. **Проверяемая практика.** В кейсах SOC/IR: ожидаемый результат, критерий приёмки и эталонный разбор после ответа ученика. Начать с уже добавленных кейсов.
   **Отчёт по пункту 6:** обработаны все 17 существующих практических кейсов в 8 уроках SOC/IR. Формат каждого кейса теперь содержит 6 полей: заголовок, условие, эталонный разбор, подсказка, ожидаемый результат и критерии приёмки. В интерфейсе ожидаемый результат, критерии приёмки и эталонный разбор остаются скрыты до самостоятельного ответа; кнопка сверки активируется после ввода не менее 20 символов. Альтернативный путь «Не знаю — открыть разбор» сохранён, но самооценка при нём недоступна. Проверка: 17/17 кейсов имеют оба новых поля длиной не менее 40 символов; malformed cases — 0; ответы и критерии скрыты до раскрытия; active recall gate — PASS. Коммиты данных `app.js` `1bd24af6854575db441baa606439dd2daf2a6137`; рендер `cc93c5fc971f03aaf587f989aa33c15ef8226a8f`; активация кнопки по вводу `0881b9b17f7fd0490c3d0b93667ebb15ac37e24d`; `index.html` `b20b60fcffb29786aec151214d86626d87e26810`; `sw.js` `3ff53b1fd8623ab0a2d056ba76a1f855f1da0876`; проверки `40d961587824657e889c784888ae63324ca9ed7e` и `5130ba2cc939a6f23800bc155f9e494895e7299b`. `app.js?v=199`, `cyber-academy-v316`. Quality Gate run `53133734870` — PASS; GitHub Pages build/deploy run `53133733633` — SUCCESS.

7. **Прогноз перед показом — закрыт.** В диагностических сценариях результат шага закрыт до ввода прогноза; после прогноза становится доступна проверка ответа, разбор появляется после ответа. Проверка текущего кода и CI: 28 сценариев, 142 шага; до прогноза заблокированы 142/142, после прогноза доступны 142/142, результат/разбор после ответа показан для 142/142. Для Mini Terminal отдельная проверка prediction gate — true. Отчёт CI: `predictionGateCoverage` в Current State Audit. Проверка Quality Gate run **53137852210 — PASS** на SHA `b84c586483649cfa99a16ff7e5b651a8e8b9a6ea`; Pages build/deploy run **53137850670 — SUCCESS** на том же SHA. Ограничение: проверены программные переходы и gate contracts; ручное прохождение на iPhone Safari в пункт 7 не включено, оно остаётся в пункте 10.

8. **Kubernetes-хвост — закрыт.** Пакеты 36–42 урока `cloud-devsecops` помещены в один сворачиваемый HTML-модуль `details.deep-optional-module` с заголовком «Углубление: Kubernetes security · Intermediate / Advanced · необязательно для junior». Вне модуля остаётся базовая DevSecOps-теория; в модуле — ровно 7 расширенных разделов (пакеты 36–42). Вводный текст прямо отделяет junior baseline от углублённого Kubernetes. Current State Audit проверяет наличие одного optional module, все 7 заголовков и число разделов: `cloudDevsecopsKubernetesAdvancedModule=true`, `advancedKubernetesSections=7`. Файл: `deep-theory.js`; asset version `deep-theory.js?v=69`; Стили сворачиваемого блока — `styles.css`; Service Worker cache `cyber-academy-v319`. Повторный Quality Gate run **53138106050 — PASS**; Pages build/deploy run **53138105007 — SUCCESS** на SHA `868d1284867cdbc285138fd1958f17b719cb86cc`. Ограничение: модуль сворачиваемый и явно необязательный, но контент не удалён — он доступен тем, кому нужен уровень Intermediate/Advanced.

9. **Честные счётчики — закрыт в проверенном UI scope.** Убраны жёстко заданные значения в шести проверенных местах: порядковый номер следующего урока на главной; количество и подписи пяти критериев structured-practice rubric и максимальный балл; количество этапов и итоговый denominator сетевого симулятора; число вариантов ответа симулятора; число шагов и границы навигации диаграмм; число шагов, progress bar и keyboard navigation интерактивных learning maps. Все значения берутся из текущих массивов/DOM-данных. Current State Audit: `homeNextOrdinal`, `practiceRubric`, `networkSimulator`, `networkSimulatorOptions`, `diagramStageCount`, `learningMapRuntime` — все **true**. Изменены `app.js` (`app.js?v=201`) и `visual-learning-core.js` (`visual-learning-core.js?v=39`); Service Worker cache `cyber-academy-v319`. Повторный Quality Gate run **53138106050 — PASS**; Pages build/deploy run **53138105007 — SUCCESS** на SHA `868d1284867cdbc285138fd1958f17b719cb86cc`. Ограничение: закрыт именно перечисленный проверенный scope динамических счётчиков; глобальная ручная инвентаризация всех числовых надписей и визуальная проверка на устройствах остаётся в пункте 10.
10. **Ручная проверка интерфейса — частично автоматизирована, ручная приёмка остаётся открытой.** В `app.js` активный пункт нижней навигации теперь получает `aria-current="page"`, неактивные пункты этот атрибут теряют. Это даёт VoiceOver/NVDA семантическое объявление текущего раздела без изменения визуальной навигации. В `scripts/audit-current-state.mjs` добавлены 10 проверок: семантика активной вкладки, именованный nav landmark, фокусируемая main-область, размеры touch targets для ответов/кнопок/нижней навигации, видимый keyboard focus, reduced motion, forced-colors и safe-area viewport. Реальный VoiceOver/NVDA, Safari на iPhone, desktop keyboard-only и проверка реального восстановления localStorage нельзя честно объявить пройденными без физического браузерного/устройственного прогона; эти пункты остаются открытыми. Следующий шаг ручной приёмки: iPhone Safari (ширина 320–430 CSS px, портрет/альбом, увеличение текста), VoiceOver; desktop Chrome/Firefox с keyboard-only и NVDA; отдельно проверить reload/offline и восстановление quiz/progress/practice drafts. Изменения: `app.js` commit (см. следующий commit), audit, assets.

## Последняя проверенная публикация

- Question Bank Quality Gate: PASS — run 52766185939.
- GitHub Pages build/deploy: PASS — run 52766184311.
- Visual core: `visual-learning-core.js?v=22`.
- Service Worker cache: `cyber-academy-v197`.



### Этап 3 — пакет 13: structured practice для всех оставшихся уроков (30 декабря 2026)

- Добавлено 94 кейса в 47 ранее не охваченных уроков: 5 Linux Fundamentals, 9 Architecture, 8 Linux Security, 8 Linux Networking, 8 Network Security, 3 вводных, 2 Scripting, 2 Web/API и 2 Cloud.
- Итоговое покрытие: 100/100 уроков, 172/172 кейсов отрисовываются, 0 malformed cases.
- Ответы и подсказки скрыты до раскрытия.
- Добавлены предметные проверки безопасности и технической точности: PID reuse, ACL mask, sudo wildcard, SSH host key, routing, ICMP, DNSSEC/DoT/DoH, VLAN, capture/display filters, SQLi/XSS, BOLA, SSRF, flow logs и SBOM/provenance.
- Question Bank Quality Gate run **52768059276** — PASS.

Следующий этап — повторный semantic review практических кейсов и баланс сложности; проверять не только наличие кейса, но и однозначность ожидаемого ответа, полноту контекста и корректность подсказки.


### Пакет 13 — дополнительный quality gate для практических кейсов

- 172/172 prompts уникальны; 0 повторяющихся формулировок.
- 0 generic template cases и 0 malformed cases.
- 172/172 карточек отрисованы; ответы и подсказки скрыты до раскрытия.
- Question Bank Quality Gate run **52768379771** — PASS.
- GitHub Pages build/deploy run **52768376364** — PASS.


### Пакет 13 — проверка полноты объяснений

- 172/172 practice cases проходят минимальные требования к длине prompt, answer и hint.
- 0 коротких/недостаточно объяснённых кейсов.
- 172 уникальных prompts, 0 generic templates, 0 malformed cases.
- Question Bank Quality Gate **52769277315** — PASS.
- GitHub Pages build/deploy **52769275207** — PASS.
- `app.js?v=136`, cache `cyber-academy-v201`.


### Пакет 14 — содержательный аудит практических кейсов

- Углублены ответы по risk prioritization, password exposure, tested backup recovery (RPO/RTO), access review при смене роли, patch verification, SaaS shared responsibility и phishing response.
- Уточнены ограничения и последовательность действий для публичного cloud storage и тестирования внешних активов: письменный scope обязателен до активного сканирования.
- Криптография расширена кейсами по цифровой подписи, password hashing (Argon2id/scrypt/bcrypt) и AEAD (AES-GCM/ChaCha20-Poly1305).
- Сетевые кейсы уточняют роль Access Point, DHCP lease, DNS diagnostics и различие между ICMP и доступностью сервиса.
- Итог: 172/172 кейса, 100/100 уроков, 172 уникальных prompts, 0 generic, 0 malformed.
- Question Bank Quality Gate **52773661298** — PASS; Pages build/deploy **52773659894** — PASS.
- PWA: `app.js?v=137`, cache `cyber-academy-v202`.


### Пакет 15 — уточнение POSIX ACL и финальная проверка

- POSIX ACL mask теперь явно описана как ограничивающая эффективные права group class, включая owning group.
- Добавлена отдельная semantic regression check.
- Question Bank Quality Gate **52774243041** — PASS.
- Итог практики: 172/172 rendered, 172 уникальных prompts, 0 duplicates, 0 generic cases, 0 malformed cases.
- PWA: `app.js?v=138`, cache `cyber-academy-v203`.


### Пакет 16 — неоднозначность и качество дистракторов

- Исправлены 5 неоднозначных диагностических вопросов: VPN routes, NSS/DNS, DNS diagnostics, VLAN ACL/routing и split DNS.
- В 31 вопросе заменены 50 off-topic distractors на варианты из предметной области.
- Уточнены KRB_AP_ERR_SKEW (Kerberos clock skew), GPT vs GPC (SYSVOL vs Active Directory) и Linux file-access diagnostics (ACL + SELinux/AppArmor).
- Quality gate: 126 semantic checks, 11 assessment-engine checks, 0 implausible off-topic distractors.
- Вопросный банк: 816 вопросов / 100 уроков; баланс правильных позиций — 204/204/204/204.
- Question Bank Quality Gate **52776741414** — PASS.
- `question-expansion.js?v=35`, cache `cyber-academy-v206`.

- Финальный запуск после обновления версий: Quality Gate **52776741414** — PASS; Pages build/deploy **52776738590** — PASS.
- Итоговые версии: `question-expansion.js?v=35`, cache `cyber-academy-v206`.


### Пакет 17 — когнитивная сложность и сценарии уровня 3

- Переработаны 40 вопросов уровня 3: добавлены наблюдаемые данные, ограничения, контекст эксплуатации и необходимость выбирать следующий безопасный шаг.
- Переведены 5 вопросов из `knowledge` в `application`; уровень 3 теперь содержит 0 вопросов простого воспроизведения знаний.
- Распределение difficulty: L1 200, L2 397, L3 219. Типы банка: knowledge 193, application 196, reasoning 253, diagnosis 174.
- Баланс позиций правильных ответов: 204/204/204/204.
- Добавлены 40 semantic regression checks. Всего 166 semantic checks и 11 assessment-engine checks.
- 0 level-three knowledge questions, 0 implausible distractors, 0 exact duplicate prompts.
- Quality Gate **52779700168** — PASS; Pages build/deploy **52779698794** — PASS.
- PWA: `question-expansion.js?v=39`, cache `cyber-academy-v210`.


### Пакет 18 — semantic audit архитектурных визуальных схем

- Исправлены 7 схем, которые не соответствовали содержанию архитектурных уроков: motherboard/chipset, DMA/IOMMU, virtual memory, UEFI/Secure Boot, processes/syscalls, virtualization, virtual networks.
- Добавлены 7 предметных regression checks для привязки схем к темам.
- Runtime gate: 100/100 карт, 100/100 схем по 4 шага, 400 описаний шагов.
- Current State Audit **52783897665** — PASS; Pages build/deploy **52783894267** — PASS.
- PWA: `visual-learning-core.js?v=24`, cache `cyber-academy-v212`.
- Полная ручная проверка в браузерах и screen readers остаётся отдельной задачей; этап визуального аудита не объявляется завершённым.


### Пакет 19 — соответствие интерактивных этапов содержанию уроков

- Исправлены шесть наборов интерактивных шагов архитектурного курса: motherboard/chipset, DMA/IOMMU, UEFI/Secure Boot, processes/syscalls, virtualization, virtual networks.
- Удалено временное дублирование `arch-network-devices`; в реестре 100 уникальных map IDs.
- Добавлены шесть предметных проверок `data-step-label` против тем уроков.
- Визуальный quality gate: 38 checks, 0 failures; 100/100 rendered maps, 400 step details.
- Question Bank Quality Gate **52785947355** — PASS; Pages build/deploy **52785943082** — PASS.
- PWA: `visual-learning-core.js?v=27`, cache `cyber-academy-v215`.
- Этап 2 продолжается: дальнейший semantic review decision branches и ручная браузерная/assistive-technology проверка.


### Пакет 20 — логика разветвлённой карты криптографии

- Проверены 17 decision maps; в карте криптографии вопрос «какое свойство требуется?» не соответствовал бинарным ветвям yes/no.
- Условие уточнено: требуется ли конфиденциальность вместе с целостностью; AEAD отделён от hash/MAC/signature.
- Добавлена semantic regression check, обновлён связанный assertion.
- Question Bank Quality Gate **52786639549** — PASS; Pages build/deploy **52786637269** — PASS.
- PWA: `visual-learning-core.js?v=28`, cache `cyber-academy-v216`.


### Пакет 21 — decision map semantic checks и WCAG contrast

- Уточнена branching logic cloud shared responsibility с явной привязкой к IaaS/PaaS/SaaS и shared duties.
- Добавлены предметные regression checks для DFIR acquisition integrity, authorization scope, API authN/authZ, IR containment, DNSSEC, firewall default deny и Windows token/DACL.
- Цвет supporting text линейных схем изменён с `#657b93` (4.37:1) на `#5f748c` (4.81:1); добавлен расчёт contrast ratio в audit gate.
- Visual quality gate: **48 checks, 0 failures**, 100/100 maps rendered, 400 steps, 0 duplicate IDs/signatures.
- Quality Gate **52787903866** — PASS; Pages build/deploy **52787902222** — PASS.
- PWA cache `cyber-academy-v218`; visual core `visual-learning-core.js?v=29`.
- Ручная проверка iPhone Safari/desktop/VoiceOver/NVDA остаётся отдельной незавершённой задачей.


### Пакет 22 — отдельные транспортные пути TCP и UDP

- Устранена последовательная визуализация TCP handshake и UDP datagram в одном пути.
- Карта `tcp-udp-ports` теперь различает выбор транспорта, TCP connection path, UDP datagram path и socket delivery/teardown.
- Добавлена semantic regression check для четырёх этапов; обновлена проверка технических деталей схемы.
- Удалено временное дублирование определения; 100 уникальных map definitions.
- Quality Gate **52789702629** — PASS; Pages build/deploy **52789700790** — PASS.
- PWA: `visual-learning-core.js?v=32`, cache `cyber-academy-v221`.


### Пакет 23 — расширение semantic regression checks для decision maps (30 декабря 2026)

- Проверены определения всех 17 branching decision maps и сопоставлены с текущими проверками в `scripts/audit-current-state.mjs`.
- Обнаружен пробел в автоматическом покрытии: восемь карт имели отдельные предметные assertions, остальные девять проверялись только на наличие/структуру ветвей.
- Добавлены 8 дополнительных предметных regression checks для network diagnostics, vulnerability validation, Linux network troubleshooting, SOC detection, workload IAM, web sessions, virtual networking и sudo policy.
- Изменён только аудитный скрипт; учебные данные, ID уроков и runtime-код не менялись.
- Commit: `0efed803f27a980a387cad5145de5afc467cb2e8`.
- Question Bank Quality Gate **52826475664** — PASS: JavaScript syntax, learning coverage, lab simulation validation, current-state audit и merged question bank.
- GitHub Pages deployment для этого audit-only commit был superseded/cancelled; runtime assets не менялись.


### Пакет 24 — проверка направления ветвей всех decision maps (30 декабря 2026)

- Усилен аудит 17 branching maps: теперь проверяется не только наличие смысловых фраз, но и точное соответствие каждого вопроса его ветвям «ДА» и «НЕТ».
- Добавлены 17 контрактов question → yes → no; ручная независимая сверка исходных определений подтвердила 17/17 совпадений.
- Изменён только `scripts/audit-current-state.mjs`; учебный runtime и PWA assets не менялись.
- Question Bank Quality Gate **52826692023** — PASS, включая JavaScript syntax и полный current-state audit.
- Commit: `8cd236cb6d7bd586071f43ac944f2c6da3037b5c`.
- Ручная проверка в реальном браузере и screen readers по-прежнему отдельная незакрытая задача.


### Пакет 25 — предметные контракты интерактивных этапов (30 декабря 2026)

- Добавлены 16 дополнительных предметных контрактов для названий и описаний шагов карт: network, Linux, Windows, Web API, Cloud IAM, SOC, Incident Response, DFIR и vulnerability reconnaissance.
- Проверяются не только четыре шага как структура, но и наличие обязательных терминов/смысловых опор в их фактических описаниях.
- В первом варианте CI обнаружил несоответствия в двух контрактах (lnet-route, soc-attack-detection); формулировки assertions выровнены по реальному тексту карт. Исправления подтверждены повторным запуском.
- Commit: b5edd012504681e8ad3396426a8c50583fe8d355.
- Question Bank Quality Gate 52827339777 — PASS; Pages build/deploy 52827337234 — PASS.
- Ограничение: эти контракты охватывают приоритетные темы, а не являются полной экспертной проверкой всех 400 описаний.

### Пакет 26 — контроль последовательности критических визуальных этапов (30 декабря 2026)

- Добавлены 10 ordered sequence contracts для карт OSI, CIDR, route selection, Kerberos, web injection, web sessions, cloud workload IAM, SOC detection, incident response и DFIR disk imaging.
- Контракт проверяет, что четыре обязательных этапа присутствуют в исходной карте именно в заданном предметном порядке.
- Изменён только scripts/audit-current-state.mjs; учебный runtime и PWA assets не менялись.
- Commit: e59a8d115c2fe184afbed6e735682b002f4b30ce.
- Question Bank Quality Gate 52827493410 — PASS; JavaScript syntax, learning coverage, lab simulation validation, current-state audit и merged question bank завершились успешно.
- Порядок сверялся с текущими определениями карт и соответствующими разделами теории; это не заменяет полную независимую редактуру всех 100 карт.


### Пакет 27 — расширение контроля последовательностей (30 декабря 2026)

- Добавлены ещё 10 ordered sequence contracts: network diagnostics, firewall, Active Directory, IR evidence, DFIR memory/network, cloud network logging, Linux permissions, Web API authorization, TCP/UDP и Wi-Fi.
- Вместе с пакетом 26 теперь есть 20 регрессионных проверок порядка этапов для критических процессов в сетях, ОС, Web, Cloud, SOC, IR и DFIR.
- Изменён только scripts/audit-current-state.mjs. Commit: 36518e6e0649b1297f1adfc0b4da9ffb9a412c1a.
- Question Bank Quality Gate 52827637040 — PASS; JavaScript syntax и полный validation workflow завершились успешно.
- Это выборочный контроль наиболее важных последовательностей, не полная ручная проверка каждой визуальной модели.


### Пакет 28 — последовательности сетевых протоколов и системных механизмов (30 декабря 2026)

- Добавлены ещё 10 ordered sequence contracts: DHCP DORA, NAT/PAT, TCP/TLS/HTTP, DNSSEC, Windows token/ACL, DMA/IOMMU, UEFI/Secure Boot, hypervisor/VM/container, Ethernet forwarding и HTTP request/response.
- Общий набор последовательностных регрессионных проверок увеличен до 30: пакеты 26–28.
- Изменён только scripts/audit-current-state.mjs. Commit: f456ef5b8ca814e3367c157244f25dfefa7e42f3.
- Question Bank Quality Gate 52827769999 — PASS; JavaScript syntax и полный validation workflow успешны.
- Проверки подтверждают заданный порядок labels в картах; они не являются полной экспертной проверкой каждой детали схем.


### Пакет 29 — техническая точность протокольных визуальных моделей (30 декабря 2026)

- При предметной сверке HTTP/TLS обнаружено неполное представление транспорта: схема показывала TCP как обязательный транспорт HTTPS и не отражала HTTP/3.
- Исправлена карта http-tls: HTTP/1.1 и HTTP/2 обычно используют TCP; HTTP/3 использует QUIC поверх UDP, с интегрированным TLS 1.3.
- Последовательность карты обновлена: Transport setup → TLS handshake → Certificate validation → HTTP exchange.
- Добавлены предметные accuracy contracts для HTTP/3/QUIC, DHCP Offer/ACK, stateful NAT reverse translation, DNSSEC resolver validation, Windows SID/token/DACL, DMA/IOMMU, Ethernet MAC learning и соответствия HTTP/3 в теории.
- Изменённые файлы: visual-learning-core.js и scripts/audit-current-state.mjs.
- Commits: e9aef30fdd5b1313f7ee58b55555a98fa6e11be2 (карта); 01c63299bf44d832cdfd6f1f4ac4af5a13595e69 и 3dc9c8c88de13ad97259979193c0ceae7d03fbc2 (аудит и согласование старого assertion).
- Question Bank Quality Gate 52828508049 — PASS; JavaScript syntax, Learning coverage, Lab simulation validation, Current State Audit и Question Bank Quality Gate успешны.
- Ограничение: проверены восемь критических семантических свойств, а не все технические утверждения во всех 100 картах.


### Пакет 30 — техническая точность Wi-Fi authentication/association (30 декабря 2026)

- Найдена неоднозначность в исходной Wi-Fi модели: Association стояла до Authentication, а термин Authentication не разделял 802.11 Authentication и корпоративный 802.1X/EAP.
- Исправлена визуальная последовательность: Discovery → 802.11 authentication → Association and 802.1X/EAP → Key establishment and access.
- Уточнена расширенная теория: 802.11 Authentication предшествует Association; WPA3-Personal SAE выполняется до Association; WPA2/WPA3-Enterprise EAP обычно выполняется после Association; после успешной аутентификации следует key handshake.
- Добавлены четыре регрессионных контракта, проверяющие порядок этапов, различие SAE/EAP и наличие 4-way handshake.
- Изменены visual-learning-core.js, deep-theory.js и scripts/audit-current-state.mjs.
- Commits: be9a0593fca823470df7ff13e3c5286f3540012c (visual map); fef3d846b4bcd2a4acb6e41f8d038d120751b977 (theory); 4073c421f5d2a28d9af6dd87b7e7baa99ee131de (audit).
- Question Bank Quality Gate 52828724956 — PASS; JavaScript syntax, Learning coverage, Lab simulation validation, Current State Audit и Question Bank Quality Gate успешны.
- Ограничение: проверены базовые различия последовательности для common WLAN security modes; детальные обмены каждого 802.11 amendment и vendor-specific roaming не моделируются.


### Пакет 31 — точность security architecture: Kerberos, federated IAM, SOC, IR, DFIR и DNSSEC (30 декабря 2026)

- Kerberos: уточнено разделение TGT (для TGS) и service ticket (для целевой службы); добавлены SPN, authenticator, шифрование service ticket ключом сервисной учётной записи, опциональная mutual authentication через AP-REP и отдельная авторизация.
- Cloud IAM: workload identity assertion проходит проверку issuer/audience/subject/signature/expiry и trust policy; STS может обменять assertion на временные credentials; затем IAM отдельно оценивает principal/action/resource/context и policies.
- SOC: ATT&CK mapping оформлен как гипотеза поведения, а не доказательство компрометации; добавлены baseline, независимая телеметрия, false positives/false negatives и tuning.
- Incident Response: уточнено, что containment должен быть пропорциональным; volatile evidence сохраняется до разрушительных действий, когда это безопасно и требуется, но срочная локализация активного ущерба не откладывается.
- DFIR: усилена последовательность question/scope → acquisition/preservation → correlation/testing → conclusion/limits; отражены chain of custody, SHA-256, verified copy, альтернативные объяснения и уровень уверенности.
- DNSSEC: уточнена роль recursive resolver; добавлены DS/DNSKEY/RRSIG и подписанное доказательство отсутствия через NSEC/NSEC3; bogus не должен считаться secure.
- Добавлено 12 предметных semantic contracts; устаревшие sequence/quality assertions согласованы с обновлёнными моделями.
- Изменены visual-learning-core.js, deep-theory.js и scripts/audit-current-state.mjs.
- Основные commits: cdcda0da2586675e956a8e620e78775494e9d2e5; d943c4f39bd387caeeb647df7157fa4c6139d114; 6e9c5a51c20754dfe833dedc4f7afdc7087b8bf9; 166672549fb30466694285a1d9ebafa8279fabde; 27816355dc861392afb0042b879f44daca879fbc; 6c18566d9b65eded5295fea505c98d639d0c2d91; 0e2185a2d9bf513138dcc43ac461e9838e14756a; 8091beb675dd70ae2c6945113a54fdb22eadcf0a; 6518a40dc3a933e1dd0d4087ed397aefbb61690a.
- Question Bank Quality Gate 52829577589 — PASS; JavaScript syntax, Learning coverage, Lab simulation validation, Current State Audit и Question Bank Quality Gate успешны.
- Ограничение: проверены указанные критические свойства и выбранные потоки; это не полный протокольный аудит всех вариантов Kerberos, всех облачных STS реализаций, всех ATT&CK техник или всех IR/DFIR процедур.


### Пакет 32 — облачная маршрутизация, сегментация и изоляция (30 декабря 2026)

- Переработана основная схема cloud-network-logging: Network boundary → Route and connectivity → Traffic enforcement → Telemetry and detection.
- Уточнено, что VPC/VNet и subnet задают адресные/маршрутные границы, но не гарантируют приватность сами по себе.
- В расширенную теорию добавлены проверки route selection, next hop и обратного маршрута; асимметричная маршрутизация и отсутствие return route рассматриваются отдельно от фильтрации и доступности приложения.
- Добавлено различие direct peering и транзитной маршрутизации: peering не считается автоматически транзитивным; для транзитной топологии могут требоваться transit gateway/virtual WAN/router/VPN в зависимости от платформы.
- NAT gateway описан как типичный механизм исходящей трансляции, а не как универсальный способ публикации входящего сервиса.
- Уточнены типовые stateful security-group и stateless network-ACL модели, включая обратные направления и ephemeral ports; отмечено, что привязка и порядок enforcement зависят от провайдера.
- Сохранено различие между flow logs, control-plane audit и workload telemetry; отдельно подчёркнуты coverage, retention и ограничения отсутствующих событий.
- Обновлены обе исходные map definitions и эффективная расширенная теория. В аудите добавлены четыре предметных контракта для route/return path, non-transitive peering, NAT и stateful/stateless filtering.
- Изменённые файлы: visual-learning-core.js, deep-theory.js, scripts/audit-current-state.mjs.
- Основные commits: 9b943fa51c09e374aec8267b3a3ddcdf0faf0c48, 357088c3f3fd3b453f248839e6d3204ee2596a87, 072321a2a232048b88c1caa17fe3647f33c01bd8, 89f6407d4ca478f27e7b47ef8f5a549df1e280ff, 0bf1b475213c11ae218dc19bb7a1e36e888bf04f, a760a3131f33cbf61a95e4aa1dfeda2e6c70ec39, 14bcff294b7fa58cc2bfc7ac88106457f2d65db7, 9cbf660d3b97f919c400a8169a7d4565502474cf, f0b01bda966d4ca2e0b272fd483b91bc236f0f12, e7c41f7e79154914665801206f48e1ec2c15fdd6, 1287eeef388fca526edcf9c1581ec85b332bac23.
- Question Bank Quality Gate run 52831024793 — PASS. Подтверждены JavaScript syntax, Learning coverage validation, Lab simulation validation, Current State Audit и Question Bank Quality Gate.
- Ограничение: проверены выбранные свойства архитектуры и правила, не все варианты маршрутизации, реализации NAT, сетевые фильтры и особенности каждого облачного провайдера.


### Пакет 33 — виртуализация, контейнерная изоляция и виртуальные сети (30 декабря 2026)

- Расширена теория урока arch-http-tls: граница VM и контейнера, роль гостевого и общего host kernel, ограничения namespaces и cgroups, rootless/user namespaces, capabilities, seccomp и AppArmor/SELinux.
- Уточнены риски VM isolation: hypervisor/device emulation, passthrough, управляющая плоскость, shared folders, clipboard и guest tools.
- Расширена теория arch-routing-wifi: NAT, bridged, host-only и internal network рассматриваются как типовые топологии, а не безусловные гарантии изоляции; отдельно описаны port forwarding, обратные маршруты, дополнительные vNIC и Wi-Fi bridge limitations.
- Добавлен раздел Linux container networking: network namespace, veth pair, bridge, host routing, masquerade/NAT, published ports, bind на 0.0.0.0 и host network mode.
- Обновлены обе visual maps: arch-http-tls и arch-routing-wifi. Первая различает hypervisor boundary, container boundary, kernel security controls и workload hardening; вторая — virtual NIC/namespace, virtual switch/bridge, network mode/port mapping и проверку изоляции.
- Добавлены пять accuracy contracts для VM/container boundary, namespaces vs cgroups, layered hardening, virtual network modes и container port exposure; обновлены sequence/diagram assertions под новые map labels.
- Изменённые файлы: architecture-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs.
- Основные commits: 2f6a002c6bc4477cf0c64c398a37594c639bb071, a05ae1d7c564b691422c344ee4e12fb66c7be895, 1789f13defd63a51f0aaffc6006210d26b7be1f3, a0117882ed726afce7210c4d398fd5526065b785, 832f44de8aaea580e790d4740e90661557f24bd5, b5f22b94e166c76ddf5ff27407f8061cd751b9dd, edab8b092b310356b49da06b3159aacb218e4632.
- Question Bank Quality Gate run 52831816501 — PASS. JavaScript syntax, Learning coverage validation, Lab simulation validation, Current State Audit и Question Bank Quality Gate завершились успешно.
- Ограничение: проверены типовые Linux/Docker и VM networking patterns; конкретные реализации зависят от гипервизора, ОС, container runtime и версии WSL/Docker. Фактическая изоляция должна подтверждаться конфигурацией и проверкой маршрутов/правил, а не только названием режима.


### Пакет 34 — IAM, federation и жизненный цикл секретов (30 декабря 2026)

- Углублена теория cloud-iam-secrets: различие OIDC ID token и access token; JWT требует криптографической проверки подписи и проверки issuer, audience, срока действия и необходимых claims.
- Уточнены federation trust conditions: конкретные issuer/subject claims и риск широких wildcard subject conditions для CI/CD и внешних workloads.
- Разделены проверка federated assertion и последующая выдача STS временных credentials; добавлены ограничения session duration/scope, session policies, permission boundaries и provider-specific role chaining.
- Разведены trust policy (кто может принять роль/установить доверенную сессию) и permission policy (что principal может делать после получения роли).
- Уточнено вычисление effective permissions: identity/resource policies, inheritance, session restrictions, boundaries и explicit Deny; требуется проверять итоговое решение для principal/action/resource/context.
- Расширен lifecycle secrets: создание новой версии, обновление consumers, проверка, revoke старого значения, rollback window и немедленный revoke при компрометации.
- Разведены encryption/KMS/envelope encryption и authorization: шифрование не заменяет контроль доступа к секрету или ключу.
- Обновлены map descriptions и добавлены девять theory accuracy contracts плюс пять map contracts.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs.
- Commits: theory f7133d359ffbf705aa9b5c2c1bb4685d14f235ef; map 9a63cd23fd7d5954d33f7a4c31aead2c26d8f567; audit 41fee0133eded36f925ee5717cb19cd9b80b6ddc.
- Question Bank Quality Gate run 52832899180 — PASS. JavaScript syntax, Learning coverage validation, Lab simulation validation, Current State Audit и Question Bank Quality Gate завершились успешно.
- Ограничение: детали STS, claim mapping, session limits, permission boundaries и precedence правил зависят от облачного провайдера. Проверены общие принципы; это не сертификация конкретной AWS/Azure/GCP policy и не полный аудит tenant configuration.


### Пакет 35 — CI/CD supply chain и доверие к артефактам (30 декабря 2026)

- Углублена теория cloud-devsecops: недоверенный pull request рассматривается как исполняемый код; fork PR не должен получать production secrets или write permissions.
- Добавлены риски привилегированных workflow triggers в сочетании с checkout недоверенного PR; привилегированные действия отделяются от непривилегированных проверок.
- Уточнена изоляция self-hosted runners: persistence между jobs, ephemeral runners, остаточные credentials/processes и ограничение сетевого доступа; очистка workspace не считается очисткой хоста.
- Добавлены dependency lockfiles, checksum/signature verification, registry namespace и риски dependency confusion/typosquatting.
- Уточнена связь SBOM с immutable artifact digest и provenance с trusted builder identity, source revision и параметрами сборки.
- Отделены проверка digest и доказательство происхождения; между test и production продвигается тот же проверенный digest без повторной сборки.
- Добавлены риски IaC state, защищённый backend, locking/versioning, разделение plan/apply и обнаружение configuration drift.
- Обновлена карта cloud-devsecops и добавлены 10 theory accuracy contracts плюс пять map contracts; исправлен ранее существовавший map assertion под новую последовательность.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs.
- Commits: theory bcefe61746299b532ee5648b8f4c4790ab3391e8; map c3ac92b3e5f930e8649aa08956f60af7d9b62249; audit 10941b71fd0729557a22ec704dd0f39e567b1bb5 и assertion correction 4f2e97b4c030677b0523b87c215b7b1c4c7b9b32.
- Question Bank Quality Gate run 52833803916 — PASS. JavaScript syntax, Learning coverage validation, Lab simulation validation, Current State Audit и Question Bank Quality Gate завершились успешно.
- Ограничение: проверены общие модели GitHub-style CI/CD, artifact provenance и IaC. Конкретные security guarantees зависят от CI provider, runner executor, registry, signing infrastructure и deployment platform; проверка конкретной production configuration не проводилась.


### Пакет 36 — Kubernetes workload security (30 декабря 2026)

- Углублена теория cloud-devsecops: ServiceAccount и короткоживущие audience-bound projected tokens; разделение identity и RBAC authorization; Role/ClusterRole и bindings.
- Добавлены Pod Security Standards (Privileged/Baseline/Restricted), Pod Security Admission modes (enforce/audit/warn), admission webhooks, policy exceptions и failure policy.
- Уточнено, что NetworkPolicy требует поддержки CNI; ingress/egress isolation независимы, отсутствие policy не означает deny-all; требуется проверка реальных потоков.
- Разобраны Kubernetes Secrets, base64 vs encryption, etcd encryption at rest, минимальный RBAC и внешние secret stores.
- Добавлены runtime/node controls: privileged containers, host namespaces, runtime socket, seccomp, capabilities, node/runtime patching.
- Добавлены Kubernetes audit policy levels, чувствительность request/response data, log sink protection и detection use cases.
- Переработана карта cloud-devsecops в четыре этапа: workload identity/RBAC → admission/hardening → network/secrets → runtime/audit. Сохранены предыдущие CI/CD supply-chain regression terms.
- Добавлены восемь theory accuracy contracts и четыре map contracts; исправлены выявленные несовпадения assertions с картой.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs.
- Commits: theory 6c1c2fd5bde5b76326067b04d9d59edd925670e9; map fc87bf296a520d0b51790040886d3942fc67665f, f8362f26ccde63cb713d3f6f2227c1c4ce04ea17, 6fddc61c67913fdd1bfca40f25547ed1d680dec7, 7d2507367777c3f2f984f07a434c716d5fb8a882; audit e72e55418e215c69a25d74b584a08dfe0c45b7fa.
- Question Bank Quality Gate run 52834751088 — PASS. JavaScript syntax, Learning coverage validation (100/100), Lab simulation validation, Current State Audit и Question Bank Quality Gate завершились успешно. Question bank: 100 lessons, 816 questions, 166 manual semantic regression checks.
- Ограничение: проверены общие Kubernetes security patterns; фактическое enforcement NetworkPolicy зависит от CNI, а admission/runtime controls — от версии кластера, конфигурации и провайдера. Реальный кластер и runtime на iPhone/PC не тестировались.


### Пакет 37 — Kubernetes image supply chain и runtime assurance (30 декабря 2026)

- В урок cloud-devsecops добавлена углублённая теория о закреплении image по immutable digest и platform manifest; mutable tags не считаются надёжной идентичностью.
- Добавлена проверка image signatures (Sigstore/Cosign): signer identity, OIDC issuer, доверенная policy и ожидаемый digest.
- Разобраны provenance attestations, trusted builder identity, source revision, build parameters и корректная связь SBOM с тем же digest. Наличие provenance-файла само по себе не объявляется соответствием SLSA level.
- Добавлены admission verification controls: проверка подписи/provenance до запуска, охват Pod и workload controllers, fail-closed, исключения, cache freshness и bypass paths.
- Добавлены registry/build isolation controls: раздельные push/pull и build/sign/deploy identities, отсутствие production credentials в недоверенных PR jobs, registry audit/retention.
- Добавлена runtime detection: eBPF sensors/Falco, triage, sensor coverage, dropped events, корреляция Pod UID/node/ServiceAccount/image digest с audit logs и cloud telemetry.
- Добавлен incident response: сохранение digest/signature/provenance/deployment/runtime evidence, ограничение workload, отзыв signer identity при компрометации и блокирование старого digest admission policy.
- Карта cloud-devsecops переработана в 4 этапа: Pin image identity → Verify signature and provenance → Enforce admission policy → Detect and respond at runtime. Сохранены регрессионные требования предыдущих пакетов 35 и 36.
- Добавлены 10 theory accuracy contracts и 4 map contracts. Несколько промежуточных прогонов выявили устаревшие/строго регистрозависимые assertions и несовпадение текста контракта с формулировкой теории; исправлены по точным CI logs.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs.
- Commits: theory c9e29d7b8609bf4189520cc0dfb20aba2513cd50; map a73ae35336f8310de183c35a9285f15ea0aa56d8, 3b2ce3bc37794721068671db08c5f99cda7ea251, 0b035263dca0e5bfb67df451d7b9a4fea3aebc29, 881bb226b1a2282ddef5c28e36fe67d224947a1f; audit 9dc2eea4d68ae277bb1717ef6e48a11528fe252f, b7c37ea2fdd96108f0fef9c2de9ec0c532cedc7f.
- Question Bank Quality Gate run 52835903078 — PASS. JavaScript syntax, Learning coverage validation (100 lessons, 100 theory blocks, 100 curated maps, 100 question banks, 100 lab scenarios), Lab simulation validation, Current State Audit и Question Bank Quality Gate завершились успешно. Question bank: 816 questions, 166 manual semantic regression checks, 0 semantic regression failures.
- Ограничения: подпись подтверждает signer identity только в пределах доверенной verification policy; provenance не гарантирует безопасность исходного кода; runtime sensors зависят от kernel/runtime compatibility и не исключают blind spots. Реальный Kubernetes cluster и workload не тестировались.


### Пакет 38 — Kubernetes Incident Response и восстановление доверия (30 декабря 2026)

- В существующий урок cloud-devsecops добавлена углублённая теория реагирования на компрометацию Kubernetes workload и control plane; новые lesson IDs не создавались.
- Triage: фиксация cluster/context, namespace, Pod UID, owner reference, node, container ID, image digest, ServiceAccount, deployment revision, source IP и UTC timeline; корреляция runtime, Kubernetes audit, cloud control-plane, CNI/flow и registry telemetry с учётом coverage, retention, clock skew и ingestion lag.
- Evidence: сохранение workload metadata, manifests, events, audit/runtime records, image signature/provenance и cloud logs; hashes, collector, acquisition time, custodian и transfer history. Отдельно оговорено, что kubectl describe не является полноценным forensic image.
- Containment: workload/network/node isolation, ограничение egress, остановка rollout, cordon node и проверка фактического CNI enforcement; изменения не считаются эффективными только по YAML.
- ServiceAccount token theft: проверка bound token, audience, expiry, RoleBindings/ClusterRoleBindings и downstream trust; разбор ротации cloud IAM federation, vault roles и registry credentials. Уточнено, что удаление Pod не является универсальной немедленной отменой всех credentials.
- RBAC abuse/persistence: анализ Role/ClusterRole/RoleBinding/ClusterRoleBinding, secrets access, exec, bind/escalate/impersonate, admission/webhook changes и controller persistence.
- Lateral movement: анализ Pod-to-Pod, node, hostPath, hostNetwork, runtime socket, cloud metadata, shared credentials и повторного использования identity в других namespaces/clusters.
- Eradication/recovery: устранение root cause, восстановление из trusted Git/IaC baseline, повторная проверка image digest/signature/provenance/admission, rotation downstream credentials и positive/negative validation.
- Карта cloud-devsecops дополнена response действиями при сохранении четырёх регрессионных заголовков и требований пакетов 36–37.
- Добавлены 12 incident-response theory contracts и 4 map contracts. Первый CI прогон выявил только несовпадение капитализации Projected/projected в одном contract; исправлено по точному логу.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs.
- Commits: theory c2b8ce309bd4f487a8c990074d6c7b78fd9513db; map d7976c8c10ba13df0403c5ca2746f0a0d6e78966; audit 8dc99a98abf1132c5f3ae3f0a16f901786dd67a5, eac4b88fcd5cf4cf23515358de6535f6c30e2b33.
- Question Bank Quality Gate run 52836660205 — PASS. JavaScript syntax, Learning coverage validation (100 lessons, 100 theory blocks, 100 curated maps, 100 question banks, 100 lab scenarios), Lab simulation validation, Current State Audit и Question Bank Quality Gate завершились успешно. Question bank semantic regression: 166 checks, 0 failures.
- Ограничения: теоретические controls и regression contracts не доказывают фактическое containment в конкретном CNI/cluster; Kubernetes cluster, node forensic acquisition и внешние credential providers в live environment не тестировались.

### Пакет 39 — Kubernetes control plane и multi-tenancy boundaries (30 декабря 2026)

- Углублена теория cloud-devsecops по API server exposure, authentication/authorization и authorizer modes, impersonation, etcd TLS/mTLS, encryption at rest и защищённым backup/restore.
- Добавлена отдельная проверка kubelet API и node management interfaces: anonymous/read-only access, webhook authentication/authorization, чувствительные API verbs и риск node-level bypass.
- Уточнено, что Namespace — scope для API objects и RBAC, но не полноценная security boundary. Для multi-tenancy проверяются RBAC, ResourceQuota/LimitRange, Pod Security Admission, CNI-enforced NetworkPolicy, secrets, storage и cross-namespace paths.
- Добавлены риски shared services (Ingress, DNS, CNI, CSI, monitoring/admission agents), node pools и ограничения taints/tolerations как самостоятельного security control.
- Переработана эффективная карта cloud-devsecops в четыре этапа: API server/etcd → kubelet/identity/node access → tenant/shared-service isolation → effective boundary validation. Сохранены regression labels пакетов 36–38.
- Добавлено 10 theory accuracy contracts и 4 map contracts.
- Question Bank Quality Gate run 52842054166 — PASS. Подтверждены JavaScript syntax, Learning coverage validation (100 lessons, 100 theory blocks, 100 curated maps, 100 question banks, 100 lab scenarios), Lab Simulation Quality Gate и Current State Audit.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs.
- Commits: theory ad781b211265b291def91300f10bd2083a7409b2; map 100f44ace157f438ea6db43542544db5bd2974cd; audit df00e4eaa261034f35d3db3f7f061bfed5250603. Последний map commit включает сохранение регрессионных условий предыдущих пакетов.
- Ограничения: CI проверяет содержательную полноту выбранных contracts и согласованность карты, но не проверяет конфигурацию реального Kubernetes control plane, etcd, kubelet или CNI. Фактическая multi-tenant isolation зависит от дистрибутива, cloud provider и выбранных plugins; live cluster validation не выполнялась.

### Пакет 40 — Kubernetes Runtime Security и защита worker nodes (30 декабря 2026)

- Углублена теория cloud-devsecops: CRI, containerd/CRI-O, OCI runtime, RuntimeClass и привилегированный доступ к runtime sockets.
- Добавлена модель Container Escape: уязвимости host kernel/runtime, чрезмерные capabilities, privileged mode, host namespaces, hostPath/device mounts, user namespace mapping и runtime socket exposure.
- Разобраны Linux capability sets (effective/permitted/inheritable/bounding/ambient), риск CAP_SYS_ADMIN и принцип drop ALL с минимальным добавлением разрешений.
- Разведены seccomp RuntimeDefault и Localhost profiles, ограничения syscall filtering и seccomp user notification.
- AppArmor и SELinux рассмотрены как разные LSM/MAC модели; добавлена проверка фактического enforcing mode, audit denials и policy exceptions.
- Углублены kernel boundary controls: hostPID/hostNetwork/hostIPC, /proc и /sys, devices, mount propagation, read-only filesystem и node patch lifecycle.
- Добавлены eBPF/Falco runtime telemetry, sensor privilege, compatibility, dropped events, downtime и workload coverage.
- Добавлен node compromise response: evidence preservation, cordon/drain sequencing, credential revocation, trusted immutable node image/reimage и post-recovery validation.
- Добавлено 12 theory accuracy contracts и 4 map contracts.
- Question Bank Quality Gate run **52843264531 — PASS**. Подтверждены JavaScript syntax, Learning coverage validation (100 lessons, 100 theory blocks, 100 curated maps, 100 question banks, 100 lab scenarios), Lab Simulation Quality Gate и Current State Audit.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs.
- Commits: theory 5ff2c0f4d1a348ffbfa931531681b91ea5ae3ba0; map 9ff8c5df46f7c8ccc2184ae473ef5951f2783979; audit 30d25667493bf7be69fb8181b5ecb419e8dfacec.
- Ограничения: CI проверяет теорию, структурную полноту карты и regression contracts. Реальный escape resistance, kernel/runtime compatibility, LSM enforcement и eBPF/Falco event coverage на живых worker nodes не тестировались.

### Пакет 41 — Kubernetes workload isolation, sandboxed runtimes и недоверенный код (30 декабря 2026)

- Углублена теория cloud-devsecops: shared-kernel OCI containers, user-space kernel isolation (gVisor/Sentry), microVM/guest-kernel isolation (Kata Containers), VMM/hypervisor и virtual devices.
- Уточнено, что Firecracker — технология microVM, но не универсальный Kubernetes runtime handler; проверять конкретную интеграцию и orchestration stack.
- Разобран RuntimeClass: runtimeClassName, configured handler, nodeSelector, tolerations, node availability, runtime overhead и fail-closed behavior.
- Добавлена модель исполнения недоверенного кода: разделение control plane/execution plane/data plane, ограничение ServiceAccount, secrets, host credentials и валидация недоверенных результатов.
- Разведены sandbox runtime и network/storage isolation: CNI NetworkPolicy, metadata endpoints, PVC/CSI, temporary storage, cross-tenant access и cleanup.
- Добавлены admission enforcement, workload creation paths, exceptions/break-glass, RBAC и supply chain для node image, runtime handler, guest kernel, VMM и policy bundles.
- Усилен regression audit: 15 theory accuracy contracts; 4 map contracts теперь проверяют содержимое каждого конкретного этапа, а не только заголовки. Дополнительные проверки охватывают Sentry/syscall mediation, обработку недоверенных outputs и side-channel limitations.
- Первый quality gate после подключения runtime assets обнаружил устаревший Service Worker precache (deep-theory.js?v=51, visual-learning-core.js?v=35); precache обновлён, cache version — cyber-academy-v228.
- Question Bank Quality Gate run **52844758504 — PASS**. JavaScript syntax, Learning coverage validation (100 lessons, 100 theory blocks, 100 curated maps, 100 question banks, 100 lab scenarios), Lab Simulation Quality Gate и Current State Audit прошли успешно.
- GitHub Pages build/deploy run **52844756457 — SUCCESS**.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, scripts/audit-current-state.mjs, index.html, sw.js.
- Commits: theory 7399063983ec27330695fd67ca43ea703967d8ab; map 9d607b089ad3e353307527673b47d82aab46f73d; initial audit d0389457765e866644d60365ae7e8bb9fd0f7c5e; strengthened audit 20c7baf3f7924c0ca92837d1b1a55c974b14330f; runtime asset loading 4d760e6481830bb9f11a6f0403d7222d5e7c818c; Service Worker refresh 58fa6465a20abdf0a56d8927a8d6065e566c9aa5.
- Ограничения: CI проверяет содержательные контракты и согласованность runtime assets, но не запускает реальные workloads на gVisor/Kata/других sandbox handlers. Реальная изоляция, compatibility, fail-closed behavior, runtime escape, cross-tenant network/storage isolation и resource exhaustion tests требуют отдельной проверки на целевых Kubernetes nodes.

### Пакет 42 — Kubernetes Multi-Tenant Security и защита shared cluster (30 декабря 2026)

- Углублена теория cloud-devsecops: namespace limits, cluster-scoped resources, tenant trust models и node-level blast radius.
- Разведены ResourceQuota и LimitRange: aggregate consumption, object counts, PVC/ephemeral storage, extended resources, defaults, min/max и admission behavior.
- Добавлены CPU throttling vs memory OOM, requests vs limits, QoS, Priority/preemption, PDB limitations и noisy-neighbor dimensions (disk/inodes, PIDs, conntrack, API rate, DNS, external shared services).
- Рассмотрены shared ingress/Gateway, DNS discovery, service mesh identity/mTLS/authorization и control-plane risks.
- Углублены NetworkPolicy: CNI enforcement, independent ingress/egress isolation, selector semantics, hostNetwork/node/gateway bypass paths и positive/negative connectivity tests.
- Добавлены PVC/PV/StorageClass/CSI lifecycle, reclaimPolicy, snapshots/backups, encryption key separation, cross-tenant storage authorization и data sanitization.
- Добавлены node pool separation, protected labels/taints, NodeRestriction, DaemonSets, autoscaler/upgrade/drain paths и shared controllers/webhooks/ClusterRoleBindings.
- Добавлено 12 theory accuracy contracts, 4 map contracts и 6 scenario questions (cloud-devsecops-q9…q14).
- Question Bank Quality Gate run **52846342111 — PASS**. Подтверждены JavaScript syntax, Learning coverage validation (100 lessons, 100 theory blocks, 100 curated maps, 100 question banks, 100 lab scenarios), Lab Simulation Quality Gate и Current State Audit.
- Общее число question bank items после расширения — **822**; cloud-devsecops — 14 вопросов.
- Изменённые файлы: deep-theory.js, visual-learning-core.js, question-expansion.js, scripts/audit-current-state.mjs, index.html, sw.js.
- Commits: theory 1f627a417c16be938b37ddf63cf7dcc9a7715531; map 44f927b84d535b933a3453c54dbe150ccfb59521; questions 66ad01ee004731333829fedbc7fff941e252eef8; audit 40751c1dd28517704f5669e539d9a8c4f27e4c0c; index 54020c9ca32ad6ff70751dce898dcaa5469d5eb1; Service Worker 241ebcbd70d97415b239e048875e19286ff42cbb.
- Ограничения: CI проверяет теорию, карты, вопросный банк и структурные contracts. Live cross-tenant attack simulation, нагрузочные тесты, CNI/CSI enforcement, node pool separation и shared ingress/service mesh behavior на реальном кластере не тестировались.

### Мобильное приложение — профессиональный аудит теории и практики (30 декабря 2026)

- Зафиксирована отдельная область работ: только мобильное PWA-приложение. Desktop application и Lab Manager исключены из аудита и последующих изменений по этому плану.
- Создан подробный baseline-аудит: `MOBILE-PROFESSIONAL-AUDIT-2026-12-30.md`.
- Состояние мобильной программы: 16 направлений, 100 уроков, 100 блоков расширенной теории, 100 учебных карт, 822 вопроса, 181 практическая ситуация, 23 многошаговых диагностических сценария / 127 шагов.
- Основной вывод: теоретическая и тестовая база уже широкая; слабое место — подтверждение самостоятельной компетенции. Learning outcomes и mastery rubric есть только у 12 уроков; практические черновики и mastery scores не сохраняются; 28 из 36 уроков новых профессиональных направлений имеют только одну ситуацию.
- Мобильная консоль остаётся безопасным синтетическим симулятором: команды не исполняются на телефоне. Развитие практики должно идти через реалистичные интерактивные артефакты, логи и decision scenarios, а не через запуск произвольного shell.
- Приоритет следующего этапа: competency matrix для всех 100 уроков, сохранение evidence/практических ответов, затем расширение практики и многошаговых сценариев в слабых профессиональных направлениях, после чего — мобильные capstone-кейсы.
- Сохранить утверждённые 100 lesson IDs и существующую программу; не добавлять контент ради количества. Изменения проводить только после выявления конкретного учебного пробела.
- Последний подтверждённый Question Bank Quality Gate: **52846342111 — PASS**; Pages build/deploy: **52846551853 — SUCCESS**.
