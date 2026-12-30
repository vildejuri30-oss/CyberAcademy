/* Cyber Academy lab software catalog. Installation is always user-confirmed. */
window.CA_LAB_CATALOG = [
  {
    "id": "wsl",
    "group": "Базовая среда",
    "name": "WSL 2 + Ubuntu",
    "platform": "Windows 11 (recommended) / Windows 10 22H2 (build 19045, legacy host; ESU needed for security updates) + Linux",
    "role": "Основная Linux-среда для терминала, сетевых утилит, Python и Linux security.",
    "stage": "Обязательно · этап 1",
    "url": "https://learn.microsoft.com/en-us/windows/wsl/install",
    "steps": [
      "Проверить версию Windows: для команды wsl --install требуется Windows 10 version 2004+ (build 19041+) или Windows 11; также нужна аппаратная виртуализация. Windows 10 Home/Pro завершила обычную поддержку 14.10.2025: для дальнейших security updates нужна регистрация ESU; для новой основной среды предпочтительна Windows 11.",
      "Открыть PowerShell от имени администратора и выполнить wsl --install.",
      "Перезагрузить компьютер, завершить первичную настройку Ubuntu.",
      "Проверить wsl --status и wsl -l -v; дистрибутив должен работать в WSL 2."
    ]
  },
  {
    "id": "terminal",
    "group": "Базовая среда",
    "name": "Windows Terminal",
    "platform": "Windows 11",
    "role": "Единое окно для PowerShell, CMD и Ubuntu WSL.",
    "stage": "Обязательно · этап 1",
    "url": "https://learn.microsoft.com/en-us/windows/terminal/install",
    "steps": [
      "Установить из Microsoft Store или официального источника.",
      "Проверить, что доступны профили PowerShell и Ubuntu.",
      "Сделать Ubuntu профилем по умолчанию, если основная работа идёт в WSL."
    ]
  },
  {
    "id": "powershell",
    "group": "Базовая среда",
    "name": "PowerShell 7",
    "platform": "Windows 11",
    "role": "Современная оболочка для Windows-администрирования и автоматизации. Windows PowerShell 5.1 остаётся частью Windows.",
    "stage": "Рекомендуется · этап 1",
    "url": "https://learn.microsoft.com/en-us/powershell/scripting/install/installing-powershell-on-windows",
    "steps": [
      "Установить PowerShell 7 официальным пакетом.",
      "Запустить pwsh и проверить $PSVersionTable.",
      "Не путать PowerShell 7 с Windows PowerShell 5.1: некоторые модули и команды отличаются."
    ]
  },
  {
    "id": "docker",
    "group": "Контейнеры и приложения",
    "name": "Docker Desktop (WSL 2 backend)",
    "platform": "Windows 11 23H2+ (recommended) / Windows 10 Pro/Enterprise/Education 22H2 (build 19045, legacy host; ESU needed for security updates) + WSL 2",
    "role": "Запуск локальных учебных сервисов и изолированных контейнеров, включая OWASP Juice Shop.",
    "stage": "Обязательно · этап 2",
    "url": "https://docs.docker.com/desktop/setup/install/windows-install/",
    "steps": [
      "Проверить системные требования: Docker Desktop указывает Windows 10 22H2 (build 19045) или Windows 11 23H2+; для WSL 2 backend нужна WSL 2.1.5+ и включённая аппаратная виртуализация. Windows 10 Home/Pro уже вне обычной поддержки с 14.10.2025; использовать её как хост следует только с актуальными ESU-обновлениями, а для новой установки предпочтительна Windows 11.",
      "Установить Docker Desktop для Windows.",
      "В настройках включить Use WSL 2 based engine.",
      "В Resources → WSL Integration включить Ubuntu.",
      "Проверить docker version и docker compose version из PowerShell и WSL.",
      "Не устанавливать параллельно отдельный Docker Engine внутрь Ubuntu без необходимости."
    ]
  },
  {
    "id": "wireshark",
    "group": "Сети и анализ трафика",
    "name": "Wireshark + Npcap",
    "platform": "Windows 11",
    "role": "Захват и разбор пакетов на сетевых интерфейсах Windows. PCAP можно также анализировать из WSL через tshark.",
    "stage": "Обязательно · этап 2",
    "url": "https://www.wireshark.org/download.html",
    "steps": [
      "Установить официальный Windows installer.",
      "Оставить установку Npcap включённой — без него live capture в Windows недоступен.",
      "Проверить, что Wireshark видит собственные сетевые интерфейсы.",
      "Начинать с коротких захватов собственного DNS/HTTPS-трафика."
    ]
  },
  {
    "id": "sysmon",
    "group": "Windows Blue Team",
    "name": "Microsoft Sysmon",
    "platform": "Windows 11",
    "role": "Сбор телеметрии процессов, сетевых соединений и других системных событий в Windows Event Log.",
    "stage": "Обязательно · этап 3",
    "url": "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
    "steps": [
      "Скачать Sysmon только с Microsoft Sysinternals.",
      "Изучить события и формат конфигурации до установки службы.",
      "Установить с контролируемой конфигурацией; не использовать случайный конфиг без понимания.",
      "Проверить журнал Microsoft-Windows-Sysmon/Operational."
    ]
  },
  {
    "id": "burp",
    "group": "Web Security",
    "name": "Burp Suite Community Edition",
    "platform": "Windows 11",
    "role": "Перехват и ручной анализ HTTP/HTTPS-запросов, Repeater и исследование веб-приложений.",
    "stage": "Обязательно · этап 3",
    "url": "https://portswigger.net/burp/communitydownload",
    "steps": [
      "Скачать Community Edition с сайта PortSwigger.",
      "Запустить встроенный браузер Burp для первых лабораторий.",
      "Настроить scope только на локальное учебное приложение.",
      "Не направлять тесты на внешние сайты без разрешения."
    ]
  },
  {
    "id": "juiceshop",
    "group": "Web Security",
    "name": "OWASP Juice Shop",
    "platform": "Docker Desktop / WSL 2",
    "role": "Намеренно уязвимое приложение для практики OWASP Top 10 и безопасного тестирования.",
    "stage": "Обязательно · этап 3",
    "url": "https://devguide.owasp.org/en/07-training-education/01-vulnerable-apps/01-juice-shop/",
    "steps": [
      "Убедиться, что Docker Desktop запущен.",
      "Запустить официальный учебный контейнер с привязкой порта только к localhost.",
      "Открыть приложение по адресу http://localhost:3000.",
      "После занятия остановить контейнер; не публиковать его в локальную сеть или интернет."
    ]
  },
  {
    "id": "wazuh",
    "group": "SOC и мониторинг",
    "name": "Wazuh single-node lab",
    "platform": "Docker Desktop / Linux VM",
    "role": "SIEM/XDR-стек для сбора событий, правил обнаружения и расследования.",
    "stage": "Этап 4 · после базовой лаборатории",
    "url": "https://documentation.wazuh.com/current/deployment-options/docker/index.html",
    "steps": [
      "Проверить свободные ресурсы: официальный single-node Docker stack требует минимум 4 CPU cores, 8 GB RAM и 50 GB storage.",
      "Развернуть официальную Docker-конфигурацию Wazuh.",
      "Подключить один Windows endpoint и один Linux endpoint.",
      "Проверить поступление событий и только затем переходить к правилам обнаружения."
    ]
  },
  {
    "id": "gns3",
    "group": "Сетевое моделирование",
    "name": "GNS3",
    "platform": "Windows 11 + GNS3 VM (по необходимости)",
    "role": "Построение виртуальных сетевых топологий, маршрутизаторов, коммутаторов и лабораторных сценариев.",
    "stage": "Этап 4 · опционально",
    "url": "https://docs.gns3.com/docs/getting-started/installation/windows",
    "steps": [
      "Начать с локальной установки GUI для простых сценариев.",
      "Для расширенных топологий изучить GNS3 VM и требования гипервизора.",
      "Не загружать и не использовать образы сетевого оборудования без соответствующих прав.",
      "Учитывать, что GNS3 VM потребляет дополнительные CPU, RAM и диск."
    ]
  },
  {
    "id": "git",
    "group": "Инструменты разработки",
    "name": "Git for Windows",
    "platform": "Windows + WSL",
    "role": "Версионирование лабораторных конфигураций, скриптов, заметок и отчётов.",
    "stage": "Рекомендуется · этап 1",
    "url": "https://git-scm.com/download/win",
    "steps": [
      "Установить Git for Windows.",
      "Проверить git --version в PowerShell.",
      "При работе из WSL использовать Git внутри Ubuntu для Linux-проектов.",
      "Не сохранять пароли, приватные ключи, токены и персональные данные в репозитории."
    ]
  }
];
