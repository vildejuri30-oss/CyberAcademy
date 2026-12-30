# CyberAcademy — Audit Roadmap

Дата контрольной точки: 30 декабря 2026.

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
- Добавлены и проверены 76/76 structured practice cases.
- Кейсы охватывают Windows, scripting, SOC, Incident Response, Web/API, Vulnerability Management, DFIR и Cloud Security.
- Кейсы рендерятся, ответы скрыты до раскрытия; 0 malformed cases.
- 53 урока имеют отдельные structured cases; оставшиеся 47 не считаются автоматически недостатком: для части тем достаточно интерактивной карты, Mini Terminal или платформенного сценария.

## Следующие задачи

1. Продолжить содержательный аудит карт и практических кейсов: точность терминов, корректность причинно-следственных связей, отсутствие небезопасных или чрезмерно упрощённых выводов.
2. Пересмотреть оставшиеся 47 уроков и добавлять structured practice только там, где сценарий даёт реальную учебную ценность.
3. Провести ручную проверку интерфейса в iPhone Safari и desktop browsers, включая keyboard navigation и VoiceOver/NVDA.
4. Продолжить проверку PWA cache, narrow-screen layout, сохранения прогресса и отсутствия регрессий.
5. Отдельно продолжить работу над PC Lab Manager после получения его исходников; не подменять мобильный репозиторий кодом Lab Manager.

## Последняя проверенная публикация

- Question Bank Quality Gate: PASS — run 52766185939.
- GitHub Pages build/deploy: PASS — run 52766184311.
- Visual core: `visual-learning-core.js?v=22`.
- Service Worker cache: `cyber-academy-v197`.

