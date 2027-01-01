/* Cyber Academy — curated visual flows for core networking, Linux and security lessons. */
(function(){
 const maps={
  "network-basics": [
    [
      "Устройство-источник",
      "ПК или телефон формирует запрос приложению."
    ],
    [
      "Локальная сеть",
      "Коммутатор передаёт кадр внутри сегмента LAN."
    ],
    [
      "Маршрутизация",
      "Шлюз выбирает следующий hop к другой сети."
    ],
    [
      "Сервис назначения",
      "Сервер принимает запрос и возвращает ответ."
    ]
  ],
  "osi": [
    [
      "Данные приложения",
      "HTTP, DNS и другие протоколы формируют сообщение."
    ],
    [
      "Транспорт",
      "TCP/UDP добавляет порты и транспортную информацию."
    ],
    [
      "Сетевой уровень",
      "IP определяет адрес источника и назначения."
    ],
    [
      "Канальный уровень",
      "Ethernet/Wi-Fi доставляет кадр по локальному каналу."
    ]
  ],
  "ipv4": [
    [
      "IPv4 address",
      "32-битный адрес идентифицирует интерфейс."
    ],
    [
      "Prefix length",
      "Префикс отделяет сетевую часть от host bits."
    ],
    [
      "Network decision",
      "Хост определяет: назначение локальное или удалённое."
    ],
    [
      "Next hop",
      "Для удалённой сети пакет отправляется шлюзу."
    ]
  ],
  "subnet-cidr": [
    [
      "CIDR prefix",
      "Например, /24 задаёт число сетевых битов."
    ],
    [
      "Subnet mask",
      "Префикс преобразуется в маску подсети."
    ],
    [
      "Network boundary",
      "Вычисляется сетевой адрес и broadcast."
    ],
    [
      "Host capacity",
      "Определяется диапазон допустимых адресов хостов."
    ]
  ],
  "wifi": [
    [
      "Discovery",
      "Клиент обнаруживает SSID/BSSID через beacon или probe и выбирает точку доступа."
    ],
    [
      "802.11 authentication",
      "До association выполняется 802.11 authentication; WPA3-Personal SAE использует этот этап для взаимной аутентификации."
    ],
    [
      "Association and 802.1X/EAP",
      "AP принимает association; в Enterprise после неё проходит 802.1X/EAP через authenticator к RADIUS."
    ],
    [
      "Key establishment and access",
      "Стороны выполняют key handshake; после успешной проверки и установки ключей controlled port пропускает защищённый трафик."
    ]
  ],
  "network-security": [
    [
      "Asset and zone",
      "Определяются системы и границы сегментов."
    ],
    [
      "Policy",
      "Firewall разрешает только нужные потоки."
    ],
    [
      "Enforcement",
      "Пакет оценивается по правилам и состоянию."
    ],
    [
      "Visibility",
      "Журналы помогают проверить фактический трафик."
    ]
  ],
  "network-diagnostics": [
    [
      "Link",
      "Проверить интерфейс, кабель/Wi-Fi и link state."
    ],
    [
      "Address",
      "Проверить IP, prefix, gateway и DHCP."
    ],
    [
      "Name and route",
      "Проверить DNS resolution и таблицу маршрутов."
    ],
    [
      "Service",
      "Проверить порт, TLS и ответ приложения."
    ]
  ],
  "linux-terminal": [
    [
      "Shell input",
      "Shell читает строку и разбирает синтаксис."
    ],
    [
      "Expansion",
      "Обрабатываются переменные, кавычки и подстановки."
    ],
    [
      "Process launch",
      "Shell запускает builtin или внешний executable."
    ],
    [
      "Exit status",
      "Результат доступен через код завершения и потоки вывода."
    ]
  ],
  "linux-filesystem": [
    [
      "Path resolution",
      "Путь разбирается относительно текущего каталога или root."
    ],
    [
      "Directory entry",
      "Каталог связывает имя с inode/объектом файловой системы."
    ],
    [
      "Metadata",
      "Права, владелец, тип и timestamps описывают объект."
    ],
    [
      "File content",
      "Чтение/запись зависит от прав и режима доступа."
    ]
  ],
  "linux-permissions": [
    [
      "Identity",
      "Определяются UID, primary и supplementary groups."
    ],
    [
      "Mode bits",
      "Проверяются права owner, group и others."
    ],
    [
      "Access decision",
      "Ядро сопоставляет credentials и права объекта."
    ],
    [
      "Least privilege",
      "Права назначаются только нужным субъектам."
    ]
  ],
  "linux-processes": [
    [
      "Process creation",
      "Программа запускается как процесс с PID."
    ],
    [
      "Scheduling",
      "Планировщик распределяет CPU time."
    ],
    [
      "Resources",
      "Процесс использует память, файлы и сокеты."
    ],
    [
      "Lifecycle",
      "Exit или signal завершает/меняет состояние процесса."
    ]
  ],
  "lnet-interface": [
    [
      "Interface state",
      "Проверить наличие интерфейса и состояние link."
    ],
    [
      "Address config",
      "Посмотреть IPv4/IPv6 и prefix."
    ],
    [
      "Route association",
      "Проверить маршруты, связанные с интерфейсом."
    ],
    [
      "Traffic test",
      "Проверить достижимость следующего узла."
    ]
  ],
  "lnet-route": [
    [
      "Destination",
      "Определить адрес или prefix назначения."
    ],
    [
      "Longest prefix match",
      "Таблица выбирает наиболее специфичный маршрут."
    ],
    [
      "Next hop",
      "Определяется gateway или on-link доставка."
    ],
    [
      "Egress",
      "Пакет отправляется через выбранный интерфейс."
    ]
  ],
  "lnet-dns": [
    [
      "Resolver config",
      "Проверить resolver и search domains."
    ],
    [
      "Query",
      "Клиент отправляет DNS-запрос."
    ],
    [
      "Response",
      "Получает record type, данные и TTL."
    ],
    [
      "Application",
      "Приложение использует разрешённый адрес."
    ]
  ],
  "lnet-connectivity": [
    [
      "Local interface",
      "Проверить адрес, маску и состояние интерфейса."
    ],
    [
      "Default gateway",
      "Проверить доступность локального шлюза."
    ],
    [
      "Remote destination",
      "Проверить маршрут и DNS отдельно."
    ],
    [
      "Service port",
      "Проверить TCP/UDP endpoint и приложение."
    ]
  ],
  "nsec-firewall": [
    [
      "Packet arrival",
      "Пакет приходит на контролируемый интерфейс."
    ],
    [
      "Rule evaluation",
      "Правила сопоставляют source, destination, port и protocol."
    ],
    [
      "State tracking",
      "Stateful firewall учитывает состояние соединения."
    ],
    [
      "Decision and logs",
      "Разрешение/отказ фиксируется согласно политике логирования."
    ]
  ],
  "nsec-segmentation": [
    [
      "Asset groups",
      "Системы группируются по роли и уровню доверия."
    ],
    [
      "Security zones",
      "Сегменты разделяют разные классы ресурсов."
    ],
    [
      "Allowed flows",
      "Между зонами задаются необходимые потоки."
    ],
    [
      "Validation",
      "Проверяются маршруты, правила и журналы."
    ]
  ],
  "nsec-wireshark": [
    [
      "Capture scope",
      "Выбрать свой интерфейс и ограниченный capture scope."
    ],
    [
      "Display filter",
      "Отфильтровать нужные протоколы и endpoints."
    ],
    [
      "Decode",
      "Изучить handshake, DNS, HTTP metadata и ошибки."
    ],
    [
      "Correlate",
      "Сопоставить время и события с другими источниками."
    ]
  ],
  "lsec-logs": [
    [
      "Event source",
      "Процесс или служба формирует событие."
    ],
    [
      "Journal",
      "Система журналирования сохраняет запись."
    ],
    [
      "Context",
      "Проверить время, unit, PID, severity и message."
    ],
    [
      "Triage",
      "Сопоставить события и определить дальнейшую проверку."
    ]
  ],
  "sec-iam": [
    [
      "Identity",
      "Определить пользователя или workload."
    ],
    [
      "Authentication",
      "Проверить credentials и MFA/federation."
    ],
    [
      "Authorization",
      "Policy оценивает subject, action и resource."
    ],
    [
      "Decision",
      "Доступ разрешается или отклоняется и журналируется."
    ]
  ],
  "sec-crypto": [
    [
      "Plaintext / data",
      "Определить, что именно требуется защитить."
    ],
    [
      "Cryptographic operation",
      "Для конфиденциальности использовать authenticated encryption; для целостности — hash; для подлинности — MAC или цифровую подпись."
    ],
    [
      "Key management",
      "Защитить ключи, назначение, доступ, ротацию и срок действия."
    ],
    [
      "Verification",
      "Проверить целостность и подлинность отдельно: hash сам по себе не подтверждает источник данных."
    ]
  ],
  "sec-vuln": [
    [
      "Asset inventory",
      "Установить владельца, версию и экспозицию актива."
    ],
    [
      "Discovery",
      "Получить сигнал из advisory, scanner или SBOM."
    ],
    [
      "Prioritization",
      "Оценить применимость, exploitability и impact."
    ],
    [
      "Remediation and retest",
      "Исправить, повторно проверить и зафиксировать остаточный риск."
    ]
  ],
  "sec-cloud": [
    [
      "Responsibility model",
      "Определить границу обязанностей провайдера и клиента."
    ],
    [
      "Identity controls",
      "Проверить IAM, MFA и минимальные роли."
    ],
    [
      "Network and data",
      "Ограничить экспозицию, доступ и хранение данных."
    ],
    [
      "Monitoring",
      "Собирать audit events, findings и проверять recovery."
    ]
  ],
  "win-active-directory": [
    [
      "Identity objects",
      "Пользователи, группы и компьютеры хранятся как directory objects."
    ],
    [
      "Domain controller",
      "DC предоставляет directory services и участвует в аутентификации."
    ],
    [
      "Kerberos",
      "Клиент получает ticket для доступа к сервисам."
    ],
    [
      "Policy and audit",
      "GPO и журналы помогают централизованно управлять средой."
    ]
  ],
  "script-shell-basics": [
    [
      "Command line",
      "Shell разбирает команду, аргументы и операторы."
    ],
    [
      "Expansion",
      "Переменные и quoting формируют итоговые аргументы."
    ],
    [
      "Execution",
      "Команда выполняется в текущем shell или отдельном процессе."
    ],
    [
      "Status and pipeline",
      "Exit code и stdout/stderr передают результат."
    ]
  ],
  "soc-workflow": [
    [
      "Alert intake",
      "Событие поступает из detection source."
    ],
    [
      "Triage",
      "Аналитик проверяет контекст, качество и приоритет."
    ],
    [
      "Scope",
      "Определяются затронутые identities, assets и время."
    ],
    [
      "Escalation",
      "Кейс документируется и передаётся по процедуре."
    ]
  ],
  "ir-lifecycle": [
    [
      "Preparation",
      "Роли, полномочия, playbooks, контакты, telemetry и evidence procedures подготовлены и проверены."
    ],
    [
      "Detection and analysis",
      "Сигнал проверяется по источникам и контексту; подтверждённые факты отделяются от гипотез, определяется scope и severity."
    ],
    [
      "Containment and eradication",
      "Сначала выбирается пропорциональная локализация; volatile evidence сохраняется, когда это безопасно и требуется. Затем устраняются persistence и root cause."
    ],
    [
      "Recovery and lessons learned",
      "Сервис восстанавливается из trusted state, целостность проверяется, проводится усиленный мониторинг и фиксируются улучшения."
    ]
  ],
  "web-api-security": [
    [
      "Authenticate principal",
      "Validate token signature, issuer, audience, expiry and purpose."
    ],
    [
      "Authorize function",
      "Check role and permission for the requested endpoint/action."
    ],
    [
      "Authorize object",
      "Check subject, tenant, object ownership and allowed fields."
    ],
    [
      "Limit and audit",
      "Apply quotas, return minimal data and log a redacted decision."
    ]
  ],
  "vuln-recon": [
    [
      "Written scope",
      "Зафиксировать владельца, активы, методы, окна и stop conditions."
    ],
    [
      "Passive discovery",
      "Собрать разрешённые сведения без активного воздействия."
    ],
    [
      "Approved validation",
      "Проверять только активы и методы, указанные в scope."
    ],
    [
      "Evidence",
      "Документировать источник, время, ограничения и неопределённость."
    ]
  ],
  "dfir-analysis-report": [
    [
      "Question and scope",
      "Сформулировать проверяемый вопрос, scope и критерии, которые поддержат или опровергнут гипотезу."
    ],
    [
      "Acquire and preserve",
      "Зафиксировать источник, время, метод, chain of custody и метаданные; проверить SHA-256 и работать с verified copy."
    ],
    [
      "Correlate and test",
      "Нормализовать timeline, сопоставить независимые артефакты и проверить альтернативные объяснения."
    ],
    [
      "Conclusion and limits",
      "Разделить факты, выводы и гипотезы; указать уровень уверенности, пробелы и ограничения доказательств."
    ]
  ],
  "cloud-iam-secrets": [
    [
      "Workload identity",
      "Workload получает краткоживущий assertion от платформы или IdP; для OIDC различай ID token и access token, а к API передавай только предназначенный для него access token."
    ],
    [
      "Trust and token validation",
      "Проверяются подпись, допустимый алгоритм, issuer, audience, subject, expiry и узкие trust conditions; STS отдельно выдаёт временную session с ограниченным сроком и scope."
    ],
    [
      "Authorization policy",
      "Trust policy определяет возможность принять роль; permission evaluation отдельно учитывает identity/resource policies, inheritance, session limits, boundaries и explicit deny."
    ],
    [
      "Secret retrieval",
      "Разрешённый workload получает нужную версию секрета; ротация включает обновление consumers, проверку, revoke старого значения и аудит без записи самого секрета."
    ]
  ]
};
 Object.assign(maps,{"win-architecture":[["Firmware","UEFI initializes hardware and validates boot policy."],["Boot manager","Windows Boot Manager selects the OS loader."],["Kernel and drivers","The loader starts the kernel and boot-start drivers."],["Logon","Session manager and authentication services establish the user session."]],"win-identity-acl":[["Security principal","A user or group is represented by a SID."],["Access token","Windows attaches identity and group SIDs to a token."],["ACL evaluation","The security descriptor contains DACL entries."],["Access decision","Requested rights are evaluated against applicable ACEs."]],"win-process-services":[["Process","Executable code runs in a process with a PID."],["Service control manager","SCM tracks service configuration and state."],["Service account","A service runs under a defined security identity."],["Telemetry","Process and service changes can be audited in event logs."]],"win-event-logs":[["Event provider","Windows component emits a structured event."],["Event channel","Event Log stores it in a channel such as System or Security."],["Filter and context","Time, provider, Event ID and level narrow the search."],["Triage","Correlate related events before drawing a conclusion."]],"win-kerberos":[["AS exchange","Client authenticates to the KDC; AS issues an encrypted reply containing a TGT and client-side session key material."],["TGT","TGT — Ticket Granting Service: client caches the ticket; it is presented to the TGS, not directly to the target application service."],["TGS exchange","Client requests a service ticket for the target SPN; KDC returns a ticket encrypted for the service account."],["Service authentication","Client presents the service ticket and authenticator; service validates them and may provide mutual authentication. Authorization remains a separate service decision."]],"win-group-policy":[["GPO creation","Policy settings are stored in a Group Policy Object."],["Link and scope","GPO is linked to a site, domain or OU."],["Filtering","Security/WMI filtering determines applicability."],["Processing","Client processes applicable policy and records diagnostics."]],"script-powershell":[["Command discovery","PowerShell resolves cmdlet, function, alias or executable."],["Object pipeline","Commands pass structured .NET objects through the pipeline."],["Filter and select","Where-Object filters; Select-Object shapes output."],["Safe output","Format or export only after inspecting object properties."]],"script-python-security":[["Input boundary","Validate type, size, encoding and allowed values."],["Transformation","Use pathlib, json and explicit data structures."],["External process","Use subprocess argument arrays and avoid shell interpolation."],["Error and secret handling","Catch expected errors and never print credentials or tokens."]],"script-git-api":[["Working tree","Git tracks changes in the working directory."],["Stage and commit","Index selects changes for a recorded commit."],["HTTP request","Client sends method, URL, headers and optional body."],["JSON response","Parse structured data and check status/error fields."]],"soc-telemetry-logs":[["Event source","Endpoint, identity or network component generates telemetry."],["Collection","Agent or forwarder transports events to a collector."],["Normalization","Parser maps fields into a consistent schema."],["Retention and access","Storage, time sync and access controls preserve investigation value."]],"soc-siem-search":[["Ingestion","Logs arrive from registered data sources."],["Parsing","Timestamp, host, user and event fields are extracted."],["Correlation","Queries connect events by identity, host, time or indicator."],["Triage","Analyst validates context and records false-positive rationale."]],"soc-attack-detection":[["Behavior hypothesis","Map an observed behavior to a plausible ATT&CK technique; mapping is a hypothesis, not proof of compromise."],["Telemetry and context","Identify required event fields, source coverage, identity/asset context and expected baseline."],["Detection logic","Correlate events and time windows; document gaps, exclusions and severity rationale."],["Validation and tuning","Test benign and synthetic attack cases; measure false positives and false negatives before deployment."]],"ir-containment-recovery":[["Containment decision","Choose proportionate isolation based on impact and evidence."],["Eradication","Remove persistence or root cause after preserving required evidence."],["Recovery","Restore from trusted state and validate service integrity."],["Monitoring","Watch for recurrence and document residual risk."]],"ir-evidence":[["Identify source","Record device, account, log source and acquisition context."],["Preserve","Protect original evidence and document handling."],["Integrity","Calculate cryptographic hashes and retain acquisition records."],["Analyze copy","Work from verified copies; separate observations from interpretation."]],"ir-reporting":[["Timeline","Build a UTC-normalized sequence with source references."],["Impact","Describe affected assets, data and business services."],["Findings","Separate confirmed facts, hypotheses and unknowns."],["Actions","Assign remediation owners, due dates and retest criteria."]],"web-http-architecture":[["Client request","Browser sends method, target, headers and optional body."],["Name and transport","DNS resolves the host; TCP establishes transport; TLS protects the channel."],["HTTP edge","Reverse proxy routes the request and applies trusted edge policy."],["Application response","Backend returns status, headers and body; request ID links logs."]],"web-sessions-auth":[["Authenticate","Verify credentials and required MFA; do not reuse an anonymous session ID."],["Rotate session","Create a new high-entropy ID after login or privilege change."],["Cookie controls","Set Secure, HttpOnly and context-appropriate SameSite attributes."],["Revoke and authorize","Invalidate server-side session and check permissions on every protected action."]],"web-owasp-injection":[["Untrusted source","Identify input from path, query, header, body or stored data."],["Interpreter sink","Determine SQL, HTML, shell, URL or filesystem context."],["Contextual control","Parameterize SQL; encode output; avoid shell; constrain destinations."],["Regression evidence","Test the local case and confirm the unsafe interpretation no longer occurs."]],"dfir-filesystems":[["Filesystem metadata","Inspect timestamps, ownership, permissions and file identifiers."],["Artifact context","Relate file path, user, process and system activity."],["Timeline normalization","Normalize time zones and note clock uncertainty."],["Corroboration","Compare independent artifacts before asserting a sequence."]],"dfir-disk-images":[["Acquisition","Create a forensic image using a documented process."],["Integrity check","Hash source and image; record tool and acquisition details."],["Read-only analysis","Mount or inspect a working copy without altering the source."],["Findings","Record paths, offsets, timestamps and interpretation limits."]],"dfir-memory-network":[["Volatile state","Capture process, connection and memory context under authorization."],["Artifact extraction","Identify processes, sockets and relevant memory structures."],["Correlation","Compare network events, process activity and endpoint logs."],["Confidence","Document tool limits, missing data and alternative explanations."]],"cloud-network-logging":[["Network boundary","Define non-overlapping VPC/VNet CIDR ranges and subnet boundaries."],["Route and connectivity","Trace route-table selection, next hop, gateways, peering and the return route."],["Traffic enforcement","Check stateful security-group and stateless network-ACL behavior at provider-specific boundaries."],["Telemetry and detection","Correlate flow, control-plane and workload logs with identity and configuration changes; verify coverage."]]});
 Object.assign(maps,{
  "arch-hardware": [
    [
      "Power delivery",
      "Питание поступает через блок питания и VRM."
    ],
    [
      "CPU and memory",
      "Процессор выполняет инструкции и обращается к RAM."
    ],
    [
      "I/O controllers",
      "Контроллеры связывают периферию и системные интерфейсы."
    ],
    [
      "Firmware boundary",
      "UEFI и Secure Boot участвуют в доверенной загрузке."
    ]
  ],
  "arch-binary": [
    [
      "Bit representation",
      "Бит принимает значение 0 или 1."
    ],
    [
      "Byte and word",
      "Биты группируются в байты и машинные слова."
    ],
    [
      "Encoding",
      "Числа, текст и данные кодируются по разным правилам."
    ],
    [
      "Interpretation",
      "Программа интерпретирует последовательность бит по типу и контексту."
    ]
  ],
  "arch-ethernet-mac": [
    [
      "Device controller",
      "The device requests or performs I/O through its controller and driver."
    ],
    [
      "DMA mapping",
      "DMA transfers data between device and memory using mappings configured by the OS."
    ],
    [
      "IOMMU and interrupt",
      "IOMMU can constrain DMA; MSI/MSI-X signals completion to the CPU."
    ],
    [
      "Driver completion",
      "The driver handles completion and may defer work to a bottom-half or softirq."
    ]
  ],
  "arch-ip-subnet": [
    [
      "Virtual address",
      "Процесс использует виртуальные адреса."
    ],
    [
      "Page tables",
      "MMU сопоставляет виртуальные страницы с физическими."
    ],
    [
      "Protection",
      "Права страниц ограничивают доступ к памяти."
    ],
    [
      "Fault handling",
      "Page fault передаёт управление ядру для обработки."
    ]
  ],
  "arch-dhcp-dns-nat": [
    [
      "UEFI firmware",
      "Firmware initializes platform hardware and selects a permitted boot entry."
    ],
    [
      "Secure Boot policy",
      "EFI boot components are checked against trusted and revoked signature databases."
    ],
    [
      "OS loader",
      "The loader prepares and starts the operating-system kernel."
    ],
    [
      "Kernel startup",
      "Kernel initialization proceeds to system services and user-space startup."
    ]
  ],
  "arch-tcp-udp-ports": [
    [
      "Process and threads",
      "A process owns resources and an address space; its threads share that process context."
    ],
    [
      "System call",
      "A thread enters the kernel through a controlled system-call interface."
    ],
    [
      "Scheduler",
      "The scheduler chooses runnable threads and switches CPU execution context."
    ],
    [
      "Return to user space",
      "The system call returns a result or error to the calling thread."
    ]
  ],
  "arch-http-tls": [
    [
      "Hypervisor boundary",
      "A VM runs a guest kernel on virtualized hardware; hypervisor and device-emulation flaws remain isolation risks."
    ],
    [
      "Container boundary",
      "A container shares the host kernel; namespaces isolate resource views while cgroups account for and limit usage."
    ],
    [
      "Kernel security controls",
      "Capabilities, seccomp and AppArmor/SELinux restrict container privileges beyond namespace separation."
    ],
    [
      "Workload hardening",
      "Rootless execution, read-only mounts, minimal devices and trusted images reduce host exposure."
    ]
  ],
  "arch-routing-wifi": [
    [
      "Virtual NIC and namespace",
      "VM vNICs attach to virtual networks; containers use network namespaces and veth interfaces."
    ],
    [
      "Virtual switch or bridge",
      "A virtual switch/bridge connects interfaces at Layer 2 and may attach the segment to a physical NIC."
    ],
    [
      "Network mode and port mapping",
      "NAT, bridged, host-only and internal modes plus published ports define potential reachability."
    ],
    [
      "Verify isolation boundary",
      "Inspect all interfaces, routes, firewall/forwarding rules and listeners; names alone do not prove isolation."
    ]
  ],
  "lnet-sockets": [
    [
      "Process request",
      "Приложение создаёт socket."
    ],
    [
      "Bind or connect",
      "Сокет связывается с локальным или удалённым endpoint."
    ],
    [
      "Kernel state",
      "Ядро отслеживает состояние соединения и очереди."
    ],
    [
      "Inspect",
      "ss показывает сокеты и состояние соединений."
    ]
  ],
  "lnet-path": [
    [
      "Source host",
      "Пакет формируется и проверяется таблица маршрутов."
    ],
    [
      "Gateway",
      "Пакет передаётся следующему маршрутизатору."
    ],
    [
      "Transit network",
      "Маршрутизаторы пересылают пакет по hop-by-hop пути."
    ],
    [
      "Destination",
      "Сервис получает пакет; обратный путь может отличаться."
    ]
  ],
  "lnet-http": [
    [
      "Name and route",
      "Проверить DNS и маршрут до сервера."
    ],
    [
      "TCP/TLS",
      "Установить соединение и проверить сертификат."
    ],
    [
      "HTTP request",
      "Отправить метод, path и заголовки."
    ],
    [
      "Response analysis",
      "Проверить статус, заголовки, задержку и тело ответа."
    ]
  ],
  "lnet-troubleshoot": [
    [
      "Layer 1/2",
      "Проверить link, интерфейс и локальный сегмент."
    ],
    [
      "Layer 3",
      "Проверить адрес, prefix, gateway и route."
    ],
    [
      "Name resolution",
      "Отдельно проверить DNS."
    ],
    [
      "Application",
      "Проверить порт, TLS и ответ службы."
    ]
  ],
  "nsec-basics": [
    [
      "Asset",
      "Определить защищаемые системы и данные."
    ],
    [
      "Threat",
      "Описать источник угрозы и возможное действие."
    ],
    [
      "Control",
      "Выбрать preventive, detective или corrective меры."
    ],
    [
      "Evidence",
      "Проверить работу контроля по журналам и тестам."
    ]
  ],
  "nsec-tcp": [
    [
      "SYN",
      "Клиент инициирует TCP handshake."
    ],
    [
      "SYN-ACK",
      "Сервер подтверждает и предлагает собственный sequence number."
    ],
    [
      "ACK",
      "Клиент подтверждает ответ; соединение установлено."
    ],
    [
      "State tracking",
      "Firewall и endpoint telemetry наблюдают состояние потока."
    ]
  ],
  "nsec-dns": [
    [
      "Client query",
      "Клиент отправляет запрос recursive resolver; stub обычно доверяет полученному ответу и не строит DNSSEC chain сам."
    ],
    [
      "Recursive resolution",
      "Валидирующий resolver получает данные и DNSSEC records по цепочке root → TLD → authoritative zone."
    ],
    [
      "Chain validation",
      "Resolver проверяет DS/DNSKEY и RRSIG; NSEC/NSEC3 могут аутентифицировать отсутствие имени или записи. Bogus не должен приниматься как secure."
    ],
    [
      "Result and policy",
      "Resolver возвращает валидированный результат или ошибку согласно политике; DNSSEC подтверждает подлинность данных, но не шифрует запрос."
    ]
  ],
  "nsec-vpn": [
    [
      "Peer identity",
      "Проверяется идентичность удалённого peer."
    ],
    [
      "Key exchange",
      "Стороны согласуют криптографические параметры и ключи."
    ],
    [
      "Tunnel",
      "Формируется защищённый туннель между endpoints."
    ],
    [
      "Routing and policy",
      "Маршруты и ACL определяют доступные сети."
    ]
  ],
  "nsec-threats": [
    [
      "Threat source",
      "Определить источник и возможности угрозы."
    ],
    [
      "Attack surface",
      "Выявить доступные интерфейсы и точки доверия."
    ],
    [
      "Potential impact",
      "Оценить конфиденциальность, целостность и доступность."
    ],
    [
      "Mitigation",
      "Снизить риск контролями и проверить их эффективность."
    ]
  ],
  "lsec-mindset": [
    [
      "Identify context",
      "Определить систему, пользователя и задачу."
    ],
    [
      "Least privilege",
      "Не использовать административные права без необходимости."
    ],
    [
      "Read before change",
      "Проверить команду и её побочные эффекты."
    ],
    [
      "Verify outcome",
      "Проверить результат и записать важные изменения."
    ]
  ],
  "lsec-users": [
    [
      "Account identity",
      "UID идентифицирует пользователя в Linux."
    ],
    [
      "Groups",
      "GID и supplementary groups задают групповой контекст."
    ],
    [
      "Credentials",
      "Пароль и другие механизмы аутентификации подтверждают личность."
    ],
    [
      "Authorization",
      "Права и capabilities ограничивают действия процесса."
    ]
  ],
  "lsec-sudo": [
    [
      "User command",
      "Пользователь запрашивает выполнение команды."
    ],
    [
      "Policy lookup",
      "sudo проверяет применимые правила и ограничения."
    ],
    [
      "Authentication",
      "При необходимости подтверждается личность пользователя."
    ],
    [
      "Audited execution",
      "Команда выполняется с заданной effective identity и журналируется."
    ]
  ],
  "lsec-updates": [
    [
      "Advisory",
      "Поставщик публикует сведения об уязвимости и исправлении."
    ],
    [
      "Package mapping",
      "Сопоставить установленный пакет с исправленной версией."
    ],
    [
      "Change window",
      "Проверить зависимости, backup и окно обслуживания."
    ],
    [
      "Verify",
      "Установить обновление и проверить версию/состояние."
    ]
  ]
});

 Object.assign(maps,{
  "intro": [
    [
      "Asset and scope",
      "Определить, какие данные, устройства и сервисы входят в защищаемую среду."
    ],
    [
      "Threat",
      "Рассмотреть источник угрозы, его возможности и намерение."
    ],
    [
      "Control",
      "Выбрать организационные и технические меры защиты."
    ],
    [
      "Assurance",
      "Проверить, действительно ли контроль снижает риск и сохраняет CIA."
    ]
  ],
  "computer": [
    [
      "Input and instruction",
      "Программа получает данные и инструкции, которые должны быть обработаны."
    ],
    [
      "CPU execution",
      "Управляющий блок декодирует инструкции, исполнительные блоки выполняют операции."
    ],
    [
      "Memory hierarchy",
      "Регистры, кэш и RAM обеспечивают доступ к данным с разной задержкой."
    ],
    [
      "Output and persistence",
      "Результат передаётся устройствам вывода или сохраняется в долговременном хранилище."
    ]
  ],
  "os": [
    [
      "Process request",
      "Приложение обращается к ОС через системный вызов или API."
    ],
    [
      "Kernel mediation",
      "Ядро проверяет контекст и предоставляет контролируемый доступ к ресурсам."
    ],
    [
      "Resource scheduling",
      "ОС распределяет CPU time, память, файловый и сетевой доступ."
    ],
    [
      "Isolation and audit",
      "Права, границы процессов и журналы помогают ограничивать и анализировать действия."
    ]
  ],
  "network-hardware": [
    [
      "Physical medium",
      "Кабель или радиоканал переносит сигнал между интерфейсами."
    ],
    [
      "NIC",
      "Сетевой адаптер формирует и принимает кадры канального уровня."
    ],
    [
      "Switching",
      "Коммутатор использует MAC-таблицу для пересылки кадров в LAN."
    ],
    [
      "Routing boundary",
      "Маршрутизатор соединяет IP-сети и выбирает следующий узел маршрута."
    ]
  ],
  "ethernet-mac": [
    [
      "Frame construction",
      "Ethernet добавляет MAC-адреса источника и назначения."
    ],
    [
      "Local lookup",
      "Коммутатор изучает source MAC и ищет destination MAC в таблице."
    ],
    [
      "Forward or flood",
      "Известный unicast отправляется на нужный порт; неизвестный — распространяется в VLAN."
    ],
    [
      "Delivery and update",
      "Получатель принимает кадр, а таблица MAC обновляется по наблюдаемому трафику."
    ]
  ],
  "linux-navigation": [
    [
      "Current context",
      "pwd показывает текущий каталог; относительные пути отсчитываются от него."
    ],
    [
      "List and inspect",
      "ls и stat помогают изучить имена, типы и метаданные объектов."
    ],
    [
      "Move through hierarchy",
      "cd меняет рабочий каталог, абсолютный путь начинается с /."
    ],
    [
      "Verify target",
      "Перед изменением проверь путь и объект через pwd, ls и read-only команды."
    ]
  ],
  "arch-network-devices": [
    [
      "Motherboard",
      "CPU, RAM, chipset and expansion slots connect through board interfaces."
    ],
    [
      "Chipset and buses",
      "PCIe, SATA and USB provide distinct paths for expansion, storage and peripherals."
    ],
    [
      "Power and firmware",
      "VRM supplies regulated power; UEFI initializes hardware and applies boot policy."
    ],
    [
      "I/O topology",
      "Device controllers and buses determine how components exchange data."
    ]
  ],
  "lsec-permissions": [
    [
      "Identity",
      "UID и GID определяют пользователя и групповой контекст процесса."
    ],
    [
      "Mode bits",
      "Владелец, группа и остальные получают отдельные read/write/execute права."
    ],
    [
      "ACL evaluation",
      "Дополнительные ACL могут уточнять доступ; учитываются порядок и mask."
    ],
    [
      "Least privilege check",
      "Проверить эффективные права и доступ к конкретному пути без лишних привилегий."
    ]
  ],
  "lsec-services": [
    [
      "Service definition",
      "Unit-файл описывает службу, зависимости и условия запуска."
    ],
    [
      "Manager state",
      "systemd отслеживает loaded, enabled и active — это разные состояния."
    ],
    [
      "Runtime inspection",
      "systemctl status и journalctl помогают проверить состояние и события."
    ],
    [
      "Controlled change",
      "Перед изменением изучить unit и влияние; после согласованного изменения проверить результат."
    ]
  ],
  "lsec-ssh": [
    [
      "Client identity",
      "Клиент определяет пользователя, адрес сервера и параметры подключения."
    ],
    [
      "Host verification",
      "Проверить host key, чтобы обнаружить неожиданную подмену сервера."
    ],
    [
      "Authentication",
      "Сервер проверяет ключ или другой разрешённый метод аутентификации."
    ],
    [
      "Session and audit",
      "После установления защищённого канала действия ограничиваются учётной записью и политиками сервера."
    ]
  ],
  "sec-risk": [
    [
      "Asset and impact",
      "Определить актив, ценность и последствия потери конфиденциальности, целостности или доступности."
    ],
    [
      "Threat and vulnerability",
      "Описать реалистичную угрозу и слабость, которая может быть использована."
    ],
    [
      "Likelihood and consequence",
      "Оценить вероятность и влияние, явно указав допущения и неопределённость."
    ],
    [
      "Treatment and review",
      "Выбрать снижение, передачу, принятие или избегание риска; назначить владельца и пересмотр."
    ]
  ],
  "sec-controls": [
    [
      "Risk objective",
      "Сформулировать, какое событие или ущерб должен предотвращать контроль."
    ],
    [
      "Control selection",
      "Сопоставить preventive, detective и corrective меры с риском."
    ],
    [
      "Implementation",
      "Назначить владельца, область действия, конфигурацию и доказательства выполнения."
    ],
    [
      "Effectiveness review",
      "Проверить дизайн и фактическую работу контроля, устранить обнаруженные пробелы."
    ]
  ],
  "sec-data": [
    [
      "Data classification",
      "Определить чувствительность, владельца и требования к данным."
    ],
    [
      "Data at rest",
      "Защитить хранимые данные контролем доступа, шифрованием и резервными копиями."
    ],
    [
      "Data in transit",
      "Использовать проверенные защищённые протоколы и корректную проверку сертификатов."
    ],
    [
      "Lifecycle and disposal",
      "Контролировать создание, использование, передачу, хранение и безопасное удаление данных."
    ]
  ],
  "sec-governance": [
    [
      "Direction",
      "Руководство задаёт цели, допустимый риск, роли и ответственность."
    ],
    [
      "Policy and ownership",
      "Политики переводят цели в требования; владельцы отвечают за активы и риски."
    ],
    [
      "Measure and report",
      "Метрики, аудит и реестр рисков показывают состояние программы безопасности."
    ],
    [
      "Improve",
      "Результаты инцидентов, проверок и изменений обновляют приоритеты и контроли."
    ]
  ],
  "win-ldap-identity": [
    [
      "Directory objects",
      "LDAP представляет записи как объекты с атрибутами и Distinguished Name; OU задаёт логическую организацию."
    ],
    [
      "Discovery and naming",
      "DNS SRV помогает обнаружить службы каталога; DNS и LDAP выполняют разные функции."
    ],
    [
      "Secure bind",
      "Клиент устанавливает защищённый канал LDAPS или StartTLS и аутентифицируется разрешённым способом."
    ],
    [
      "Authorization and audit",
      "Каталог применяет ACL к операциям чтения и изменения; события доступа и изменения нужно журналировать."
    ]
  ],
  "vuln-lifecycle": [
    [
      "Asset context",
      "Определить актив, владельца, версию, экспозицию и бизнес-критичность до оценки уязвимости."
    ],
    [
      "Identify the weakness",
      "CVE идентифицирует опубликованную уязвимость; CWE описывает класс слабости; advisory связывает продукт и версии."
    ],
    [
      "Prioritize risk",
      "CVSS оценивает техническую тяжесть, но приоритет также зависит от экспозиции, эксплуатации, ценности актива и компенсирующих мер."
    ],
    [
      "Remediate and retest",
      "Назначить владельца, исправить или временно снизить риск, затем подтвердить результат повторной проверкой."
    ]
  ],
  "vuln-validation": [
    [
      "Scanner signal",
      "Сканер формирует гипотезу по версии, конфигурации или ответу сервиса; это ещё не доказанная уязвимость."
    ],
    [
      "Check applicability",
      "Сверить точный продукт, build, конфигурацию, включённый компонент и условия advisory."
    ],
    [
      "Safe validation",
      "Использовать неинвазивное подтверждение или изолированную лабораторию в пределах письменного разрешения."
    ],
    [
      "Evidence and disposition",
      "Зафиксировать источник, метод, уверенность и ограничения; классифицировать как confirmed, false positive или needs validation."
    ]
  ],
  "vuln-pentest-report": [
    [
      "Pre-engagement",
      "Зафиксировать письменное разрешение, scope, Rules of Engagement, исключения, окна работ и условия остановки."
    ],
    [
      "Discovery and hypothesis",
      "Инвентаризировать только разрешённые активы и формулировать проверяемые гипотезы без выхода за scope."
    ],
    [
      "Minimal proof and impact",
      "Подтвердить finding минимально необходимым безопасным способом; отделить наблюдаемые факты от предположений."
    ],
    [
      "Report and retest",
      "Описать влияние, доказательства, ограничения и remediation; повторно проверить исправление и зафиксировать остаточный риск."
    ]
  ],
  "cloud-shared-responsibility": [
    [
      "Service model",
      "Определить IaaS, PaaS или SaaS: граница управления меняется, но клиент всегда отвечает за свои данные и доступы."
    ],
    [
      "Control plane",
      "Проверить роли и политики, которыми создаются ресурсы, сети, ключи и конфигурации tenant."
    ],
    [
      "Data plane",
      "Проверить путь пользовательских данных, сетевую экспозицию, приложения и доступ к хранилищам."
    ],
    [
      "Evidence and ownership",
      "Назначить владельца каждого контроля и подтвердить его работу настройками, журналами и договорными условиями."
    ]
  ],
  "cloud-devsecops": [
    [
      "Protect source and pipeline",
      "Защитить workflow review и branch rules; недоверенный PR запускать без secrets/write token на изолированном ephemeral runner."
    ],
    [
      "Run security checks",
      "Проверить код, зависимости, secrets, container и IaC; отдельно оценить false positives, coverage и риск недоверенного build input."
    ],
    [
      "Build trusted artifacts",
      "Связать SBOM и provenance с immutable digest; проверить signer, builder identity, source revision и параметры сборки."
    ],
    [
      "Gate deployment and monitor",
      "Продвигать тот же проверенный digest в production; проверить approval, IaC plan/state, runtime telemetry и drift."
    ]
  ]
});

 Object.assign(maps, {
  "dhcp": [
    [
      "Discover · UDP 68→67",
      "Клиент без IPv4 отправляет DHCPDISCOVER с transaction ID и параметрами запроса на broadcast 255.255.255.255."
    ],
    [
      "Offer · yiaddr + options",
      "Сервер предлагает yiaddr, subnet mask, router, DNS и lease time; клиент ещё не обязан использовать предложение."
    ],
    [
      "Request · option 50/54",
      "Клиент указывает requested IP и server identifier, чтобы выбрать предложение; остальные DHCP-серверы видят отказ от их Offer."
    ],
    [
      "ACK · lease active",
      "DHCPACK подтверждает параметры и срок аренды. Клиент применяет адрес, проверяет конфликт и обновляет состояние lease."
    ]
  ],
  "arp": [
    [
      "Route decision",
      "Хост определяет, что IPv4 назначения находится в локальной подсети; для удалённого адреса ищется MAC next-hop gateway."
    ],
    [
      "ARP Request · broadcast",
      "Кадр EtherType 0x0806 отправляется на ff:ff:ff:ff:ff:ff и спрашивает MAC для целевого IPv4."
    ],
    [
      "ARP Reply · mapping",
      "Узел с нужным IPv4 возвращает свой MAC; хост связывает protocol address и hardware address."
    ],
    [
      "Neighbor cache",
      "Запись попадает в ARP/neighbor cache и используется до старения или обновления; конфликтующие ответы требуют расследования."
    ]
  ],
  "dns": [
    [
      "Stub resolver · local cache",
      "Приложение обращается к системному resolver; локальный кэш и hosts могут дать ответ без внешнего запроса."
    ],
    [
      "Recursive resolver",
      "При cache miss resolver выполняет итеративный поиск: root → TLD → authoritative, соблюдая delegation и TTL."
    ],
    [
      "Authoritative response",
      "Авторитетный сервер возвращает нужный RRset и TTL; NXDOMAIN и NODATA имеют разный смысл."
    ],
    [
      "Validation and cache",
      "Resolver проверяет DNSSEC при включённой validation и кэширует ответ по TTL; SERVFAIL может указывать на сбой цепочки доверия."
    ]
  ],
  "nat-routing": [
    [
      "Route lookup",
      "Маршрут выбирается по longest-prefix match и metric; решение определяет выходной интерфейс и next hop."
    ],
    [
      "Conntrack state",
      "Пограничный узел создаёт состояние потока по protocol, source/destination address и port."
    ],
    [
      "SNAT/PAT mapping",
      "Для исходящего потока меняется source address и иногда source port; таблица хранит обратное соответствие."
    ],
    [
      "Reverse translation",
      "Ответ сопоставляется с conntrack entry и переводится обратно к внутреннему адресу; timeout удаляет состояние."
    ]
  ],
  "tcp-udp-ports": [
    [
      "Transport choice",
      "Choose TCP for a reliable ordered byte stream or UDP for independent datagrams; these are separate transport paths."
    ],
    [
      "TCP connection path",
      "TCP uses SYN, SYN-ACK and ACK to establish connection state before application data."
    ],
    [
      "UDP datagram path",
      "UDP sends independent datagrams without a transport handshake or built-in delivery guarantee."
    ],
    [
      "Socket delivery and teardown",
      "The OS demultiplexes data to sockets by protocol and port; TCP uses FIN/ACK or RST for teardown."
    ]
  ],
  "http-tls": [
    [
      "Transport setup",
      "HTTP/1.1 и HTTP/2 обычно используют TCP; HTTP/3 использует QUIC поверх UDP. Для HTTP/3 TLS 1.3 интегрирован в QUIC."
    ],
    [
      "TLS handshake",
      "Стороны согласуют параметры и ключи; клиент получает сертификатную цепочку сервера."
    ],
    [
      "Certificate validation",
      "Клиент проверяет trust chain, SAN/hostname, срок действия и назначение сертификата; шифрование без проверки identity недостаточно."
    ],
    [
      "HTTP exchange",
      "HTTP request/response передаётся по выбранному защищённому транспорту: TLS поверх TCP или HTTP/3 через QUIC."
    ]
  ]
});
 const escapeHTML=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const decisionDiagrams={
  "network-diagnostics":{question:"Link is UP?",yes:"Check address, prefix and gateway",no:"Check cable, radio and AP association",next:"Test DNS and route separately",outcome:"Then verify service port, TLS and application"},
  "vuln-validation":{question:"Is the exact build affected?",yes:"Check safe validation path",no:"Check backport and applicability evidence",next:"Record method, source and confidence",outcome:"Confirmed · false positive · needs review"},
  "web-api-security":{question:"Is the token valid?",yes:"Check function-level permission",no:"Reject authentication with 401",next:"Check object, tenant and field access",outcome:"Allow minimum data or deny with audit"},
  "nsec-dns":{question:"Is the answer DNSSEC signed?",yes:"Validate chain of trust and signatures",no:"Apply resolver policy; do not claim DNSSEC validation",next:"Classify secure, insecure or bogus",outcome:"Monitor SERVFAIL, NXDOMAIN and anomalies"},
  "ir-containment-recovery":{question:"Is active harm continuing?",yes:"Contain proportionately and preserve evidence",no:"Preserve volatile data and scope first",next:"Remove root cause after evidence needs are met",outcome:"Restore trusted state and monitor recurrence"},
  "lnet-troubleshoot":{question:"Does the host have a valid IP and route?",yes:"Test gateway and destination path",no:"Check DHCP, interface and prefix",next:"Resolve DNS, then test the service port",outcome:"Pinpoint the failing layer from evidence"},
  "vuln-recon":{question:"Is the target explicitly in scope?",yes:"Use only approved discovery methods",no:"Stop and obtain written authorization",next:"Record asset, method, time and evidence",outcome:"Keep findings inside the approved scope"},
  "soc-attack-detection":{question:"Do independent telemetry sources support the alert?",yes:"Correlate identity, host and network events",no:"Collect context and compare with baseline",next:"Test benign explanations and detection quality",outcome:"Escalate only with evidence and confidence"},
  "win-identity-acl":{question:"Does the access token contain the required SID?",yes:"Evaluate requested access against the DACL",no:"Check group membership and token refresh",next:"Inspect ACE order and deny entries",outcome:"Explain granted rights or access denied"},
  "sec-iam":{question:"Is the workload identity trusted?",yes:"Validate audience, issuer and expiry",no:"Reject the token and investigate trust config",next:"Evaluate action and resource policy",outcome:"Grant minimum rights or deny and audit"},
  "sec-crypto":{question:"Is confidentiality required together with integrity protection?",yes:"Choose authenticated encryption such as an approved AEAD mode",no:"For integrity alone use a hash; for keyed authenticity use a MAC or signature",next:"Verify algorithm suitability, key purpose and lifecycle",outcome:"Protect data and record key ownership"},
  "nsec-firewall":{question:"Does an explicit rule match the flow?",yes:"Evaluate state and zone policy",no:"Apply the default policy and inspect logs",next:"Check direction, interface and connection state",outcome:"Allow only justified traffic; deny by default"},
  "cloud-shared-responsibility":{question:"Is this control inherited from the provider under the selected service model?",yes:"Verify provider assurance and inherited control",no:"Assign tenant-side configuration and operation",next:"Confirm service model: IaaS, PaaS or SaaS, and note shared duties",outcome:"Record owner, evidence and residual risk"},
  "dfir-disk-images":{question:"Do acquisition hashes match?",yes:"Preserve the verified image and analyze a working copy",no:"Stop analysis and investigate acquisition errors",next:"Review tool logs, source state and chain of custody",outcome:"Document integrity result and limitations"},
  "web-sessions-auth":{question:"Is the session valid and unexpired?",yes:"Check authorization for this resource",no:"Require re-authentication and revoke stale session",next:"Validate CSRF, cookie flags and rotation",outcome:"Permit scoped action or deny and audit"},
  "arch-routing-wifi":{question:"Is the workload attached to the intended virtual switch and segment?",yes:"Check NAT, bridged or host-only mode and permitted routes",no:"Check virtual NIC attachment, bridge or port group state",next:"Verify forwarding, routing and firewall policy at the virtual boundary",outcome:"Confirm the isolation boundary and only the intended reachability"},
  "lsec-sudo":{question:"Is this exact command allowed by sudo policy?",yes:"Run only the scoped privileged operation",no:"Stop and request an approved role or rule",next:"Review environment, target user and command arguments",outcome:"Record privileged action and verify the result"}
 };

 const diagrams={
  "dhcp": [
    [
      "Client",
      "Server",
      "→",
      "DHCPDISCOVER · UDP 68→67"
    ],
    [
      "Server",
      "Client",
      "→",
      "DHCPOFFER · yiaddr + lease"
    ],
    [
      "Client",
      "Server",
      "→",
      "DHCPREQUEST · options 50/54"
    ],
    [
      "Server",
      "Client",
      "→",
      "DHCPACK · lease confirmed"
    ]
  ],
  "arp": [
    [
      "Host A",
      "Route table",
      "→",
      "Route decision · local subnet or gateway"
    ],
    [
      "Host A",
      "LAN broadcast",
      "→",
      "ARP Request · who has IPv4?"
    ],
    [
      "Host B",
      "Host A",
      "→",
      "ARP Reply · sender MAC"
    ],
    [
      "Host A",
      "Neighbor cache",
      "→",
      "IP-to-MAC mapping stored"
    ]
  ],
  "dns": [
    [
      "Application",
      "Stub resolver",
      "→",
      "Query · hosts and local cache first"
    ],
    [
      "Stub resolver",
      "Recursive resolver",
      "→",
      "Cache miss · recursive query"
    ],
    [
      "Recursive resolver",
      "Authoritative",
      "→",
      "RRset lookup · record + TTL"
    ],
    [
      "Recursive resolver",
      "Stub resolver",
      "→",
      "Answer · response and TTL returned; DNSSEC validation depends on resolver policy"
    ]
  ],
  "nat-routing": [
    [
      "Private client",
      "Route table",
      "→",
      "Route lookup · longest prefix + metric"
    ],
    [
      "NAT gateway",
      "Conntrack table",
      "→",
      "Flow state · protocol and 5-tuple"
    ],
    [
      "NAT gateway",
      "Public service",
      "→",
      "SNAT/PAT · translated source tuple"
    ],
    [
      "Public service",
      "NAT gateway",
      "→",
      "Reply · reverse translation to client"
    ]
  ],
  "tcp-udp-ports": [
    [
      "Client socket",
      "Server listener",
      "→",
      "TCP SYN · connection start"
    ],
    [
      "Server listener",
      "Client socket",
      "→",
      "SYN-ACK · sequence acknowledged"
    ],
    [
      "UDP path (separate)",
      "UDP receiver",
      "→",
      "Independent UDP path · datagrams have no handshake or delivery guarantee"
    ],
    [
      "TCP/UDP socket",
      "Application",
      "→",
      "Demultiplex by protocol and port · TCP stream vs UDP datagram"
    ]
  ],
  "http-tls": [
    [
      "Client",
      "Server :443",
      "→",
      "TCP connect · transport first"
    ],
    [
      "Client",
      "Server :443",
      "→",
      "TLS ClientHello · SNI + offers"
    ],
    [
      "Server",
      "Client",
      "→",
      "Certificate chain · identity validation"
    ],
    [
      "Client",
      "Server",
      "→",
      "HTTP request · encrypted application data"
    ]
  ],
  "win-architecture": [
    [
      "UEFI firmware",
      "Boot Manager",
      "→",
      "Initialize hardware · verify boot policy"
    ],
    [
      "Boot Manager",
      "OS Loader",
      "→",
      "Select Windows installation and loader"
    ],
    [
      "OS Loader",
      "Kernel",
      "→",
      "Load kernel and boot-start drivers"
    ],
    [
      "Kernel",
      "Logon services",
      "→",
      "Initialize session and authentication"
    ]
  ],
  "win-identity-acl": [
    [
      "User / group",
      "Access token",
      "→",
      "SID and enabled group SIDs"
    ],
    [
      "Access token",
      "Security descriptor",
      "→",
      "Requested object and access mask"
    ],
    [
      "DACL",
      "Access check",
      "→",
      "ACE order · allow/deny evaluation"
    ],
    [
      "Access check",
      "Object handle",
      "→",
      "Granted rights or access denied"
    ]
  ],
  "linux-permissions": [
    [
      "Process",
      "Kernel credentials",
      "→",
      "UID, GID and supplementary groups"
    ],
    [
      "Credentials",
      "File inode",
      "→",
      "Owner, group and mode bits"
    ],
    [
      "Kernel",
      "Access decision",
      "→",
      "Check owner/group/other and ACL"
    ],
    [
      "Access decision",
      "Process",
      "→",
      "Allow or deny · least privilege"
    ]
  ],
  "soc-workflow": [
    [
      "Detection source",
      "SIEM alert",
      "→",
      "Event matched by detection logic"
    ],
    [
      "Analyst",
      "Alert context",
      "→",
      "Triage · validate signal and priority"
    ],
    [
      "Asset inventory",
      "Case scope",
      "→",
      "Identify users, hosts and time window"
    ],
    [
      "SOC analyst",
      "Incident response",
      "→",
      "Escalate with evidence and rationale"
    ]
  ],
  "ir-lifecycle": [
    [
      "IR team",
      "Prepared playbook",
      "→",
      "Roles, contacts and evidence paths"
    ],
    [
      "Telemetry",
      "Incident analysis",
      "→",
      "Validate event and define scope"
    ],
    [
      "Responder",
      "Affected asset",
      "→",
      "Contain, preserve evidence and eradicate"
    ],
    [
      "Recovery owner",
      "Service",
      "→",
      "Restore, validate and monitor"
    ]
  ],
  "cloud-iam-secrets": [
    [
      "Workload",
      "Identity provider",
      "→",
      "Federated workload identity"
    ],
    [
      "Identity provider",
      "Workload",
      "→",
      "Token · issuer, audience and expiry"
    ],
    [
      "Policy engine",
      "Resource",
      "→",
      "Subject + action + resource decision"
    ],
    [
      "Workload",
      "Secret manager",
      "→",
      "Least-privilege secret retrieval and audit"
    ]
  ],
  "cloud-devsecops": [
    [
      "Source repository",
      "CI pipeline",
      "→",
      "Protected workflow and reviewed changes"
    ],
    [
      "Security scanners",
      "Pipeline gate",
      "→",
      "SAST · SCA · secrets · IaC checks"
    ],
    [
      "Build system",
      "Artifact registry",
      "→",
      "SBOM · digest · provenance"
    ],
    [
      "Deployment gate",
      "Runtime",
      "→",
      "Verify artifact, deploy and monitor"
    ]
  ],
  "dfir-analysis-report": [
    [
      "Investigator",
      "Case question",
      "→",
      "Define hypothesis and required fact"
    ],
    [
      "Evidence sources",
      "Evidence register",
      "→",
      "Acquire, hash and preserve context"
    ],
    [
      "Artifacts",
      "Timeline",
      "→",
      "Normalize time and correlate sources"
    ],
    [
      "Analyst",
      "Final report",
      "→",
      "Separate fact, inference and limitations"
    ]
  ],
  "arch-hardware": [
    [
      "Power supply",
      "VRM",
      "→",
      "Convert and regulate power for the board"
    ],
    [
      "VRM",
      "CPU and RAM",
      "→",
      "Deliver stable voltage to compute and memory"
    ],
    [
      "I/O controller",
      "Peripheral device",
      "→",
      "Move data through PCIe and device interfaces"
    ],
    [
      "UEFI firmware",
      "Boot policy",
      "→",
      "Initialize hardware and verify trusted boot"
    ]
  ],
  "arch-binary": [
    [
      "Bit",
      "Byte / word",
      "→",
      "Group binary digits into machine units"
    ],
    [
      "Byte / word",
      "Encoding",
      "→",
      "Interpret bit patterns using a defined representation"
    ],
    [
      "Encoding",
      "Program",
      "→",
      "Decode integer, text or structured data"
    ],
    [
      "Program",
      "CPU operation",
      "→",
      "Apply type and instruction semantics"
    ]
  ],
  "arch-ethernet-mac": [
    [
      "Device controller",
      "DMA engine",
      "→",
      "Device transfers data to or from memory through configured DMA mappings"
    ],
    [
      "IOMMU",
      "DMA address",
      "→",
      "IOMMU can restrict device-visible memory ranges and isolate DMA access"
    ],
    [
      "Device",
      "Interrupt controller",
      "→",
      "Completion is signalled through an interrupt mechanism such as MSI-X"
    ],
    [
      "Kernel handler",
      "Driver / softirq",
      "→",
      "Driver acknowledges completion and schedules deferred packet or I/O processing"
    ]
  ],
  "arch-ip-subnet": [
    [
      "Process",
      "Virtual address",
      "→",
      "A process issues memory accesses using its virtual address space"
    ],
    [
      "MMU",
      "Page tables",
      "→",
      "Page-table entries map virtual pages to physical frames and permissions"
    ],
    [
      "TLB",
      "Address translation",
      "→",
      "A TLB caches recent translations; a miss triggers a page-table walk"
    ],
    [
      "Page fault",
      "Kernel",
      "→",
      "A fault lets the OS resolve demand paging or reject an invalid/protected access"
    ]
  ],
  "arch-dhcp-dns-nat": [
    [
      "UEFI firmware",
      "Boot Manager",
      "→",
      "Firmware initializes hardware and selects a boot entry under platform policy"
    ],
    [
      "Secure Boot",
      "EFI application",
      "→",
      "Firmware validates boot component signatures against trust and revocation databases"
    ],
    [
      "OS Loader",
      "Kernel",
      "→",
      "The loader prepares and starts the operating-system kernel"
    ],
    [
      "Kernel",
      "OS startup",
      "→",
      "Kernel initialization hands off to system startup services"
    ]
  ],
  "arch-tcp-udp-ports": [
    [
      "Process",
      "Thread",
      "→",
      "A process owns an address space and resources; its threads share process resources"
    ],
    [
      "Application",
      "System call",
      "→",
      "A thread requests a kernel service through a controlled privilege transition"
    ],
    [
      "Scheduler",
      "CPU",
      "→",
      "The scheduler selects runnable threads and performs context switches"
    ],
    [
      "Kernel",
      "Calling thread",
      "→",
      "The system call returns a result or error to user space"
    ]
  ],
  "arch-http-tls": [
    [
      "Host hardware",
      "Hypervisor",
      "→",
      "A type-1 hypervisor allocates virtual CPU, memory and device resources"
    ],
    [
      "Hypervisor",
      "Guest VM",
      "→",
      "Each virtual machine runs a guest operating system"
    ],
    [
      "Host kernel",
      "Container",
      "→",
      "Containers isolate processes with namespaces and cgroups while sharing the host kernel"
    ],
    [
      "Runtime policy",
      "Workload",
      "→",
      "Capabilities, mounts, image integrity and resource limits shape workload isolation"
    ]
  ],
  "arch-routing-wifi": [
    [
      "Guest workload",
      "Virtual NIC",
      "→",
      "A VM or container connects through a virtual network interface"
    ],
    [
      "Virtual switch",
      "Port group / bridge",
      "→",
      "Virtual switching connects workloads inside a configured segment"
    ],
    [
      "Network mode",
      "Isolation boundary",
      "→",
      "NAT, bridged, host-only and internal modes define workload reachability"
    ],
    [
      "Router / NAT",
      "External network",
      "→",
      "Routing and translation control access beyond the isolated virtual network"
    ]
  ],
  "lnet-interface": [
    [
      "NIC",
      "Link state",
      "→",
      "Inspect carrier, state and interface counters"
    ],
    [
      "Interface",
      "IP configuration",
      "→",
      "Read IPv4/IPv6 address and prefix"
    ],
    [
      "Routing table",
      "Interface",
      "→",
      "Check connected and default routes"
    ],
    [
      "Next hop",
      "Connectivity test",
      "→",
      "Verify local reachability before remote service"
    ]
  ],
  "lnet-route": [
    [
      "Destination",
      "Route table",
      "→",
      "Match destination address and prefix"
    ],
    [
      "Route table",
      "Best route",
      "→",
      "Choose longest prefix, then metric"
    ],
    [
      "Best route",
      "Next hop",
      "→",
      "Resolve gateway or on-link delivery"
    ],
    [
      "Next hop",
      "Egress interface",
      "→",
      "Transmit through selected interface"
    ]
  ],
  "lnet-dns": [
    [
      "Resolver config",
      "Stub resolver",
      "→",
      "Read nameserver and search-domain settings"
    ],
    [
      "Stub resolver",
      "Recursive resolver",
      "→",
      "Send query after local cache miss"
    ],
    [
      "Recursive resolver",
      "DNS response",
      "→",
      "Return record type, data and TTL"
    ],
    [
      "DNS response",
      "Application",
      "→",
      "Use resolved address; preserve failure status"
    ]
  ],
  "lnet-connectivity": [
    [
      "Local interface",
      "Default gateway",
      "→",
      "Validate local address, prefix and neighbor"
    ],
    [
      "Default gateway",
      "Remote network",
      "→",
      "Check route and next-hop reachability"
    ],
    [
      "Remote destination",
      "DNS resolver",
      "→",
      "Separate name resolution from IP routing"
    ],
    [
      "Target host",
      "Service port",
      "→",
      "Test transport endpoint and application response"
    ]
  ],
  "nsec-firewall": [
    [
      "Ingress interface",
      "Firewall engine",
      "→",
      "Packet arrives with source, destination and port"
    ],
    [
      "Firewall engine",
      "Rule set",
      "→",
      "Evaluate ordered policy and zone context"
    ],
    [
      "Connection tracker",
      "Firewall engine",
      "→",
      "Apply stateful connection context"
    ],
    [
      "Firewall decision",
      "Security log",
      "→",
      "Record allow or deny according to logging policy"
    ]
  ],
  "nsec-segmentation": [
    [
      "Asset inventory",
      "Security zones",
      "→",
      "Group systems by role and trust level"
    ],
    [
      "Security zones",
      "Policy boundary",
      "→",
      "Define permitted inter-zone flows"
    ],
    [
      "Firewall / router",
      "Allowed flow",
      "→",
      "Enforce least-privilege paths"
    ],
    [
      "Telemetry",
      "Validation",
      "→",
      "Verify policy with logs and controlled tests"
    ]
  ],
  "nsec-wireshark": [
    [
      "Authorized interface",
      "Capture buffer",
      "→",
      "Capture only the approved traffic scope"
    ],
    [
      "Capture buffer",
      "Display filter",
      "→",
      "Narrow packets by protocol and endpoint"
    ],
    [
      "Packet decoder",
      "Protocol fields",
      "→",
      "Inspect headers, flags, sequence and errors"
    ],
    [
      "Packet timeline",
      "Incident context",
      "→",
      "Correlate timestamps with host and service logs"
    ]
  ],
  "sec-iam": [
    [
      "User / workload",
      "Identity provider",
      "→",
      "Identify subject and trusted identity source"
    ],
    [
      "Identity provider",
      "Authentication result",
      "→",
      "Validate credentials, MFA or federation"
    ],
    [
      "Policy engine",
      "Protected resource",
      "→",
      "Evaluate subject, action and resource"
    ],
    [
      "Resource",
      "Audit log",
      "→",
      "Record allow/deny decision and context"
    ]
  ],
  "sec-crypto": [
    [
      "Plaintext / data",
      "Crypto operation",
      "→",
      "Choose encryption, hash or digital signature"
    ],
    [
      "Crypto operation",
      "Key manager",
      "→",
      "Use the correct key and algorithm purpose"
    ],
    [
      "Key manager",
      "Protected key",
      "→",
      "Enforce access, rotation and lifecycle controls"
    ],
    [
      "Verifier",
      "Data / signature",
      "→",
      "Check integrity, authenticity or decryption result"
    ]
  ],
  "sec-vuln": [
    [
      "Asset inventory",
      "Product/version",
      "→",
      "Identify owner, exposure and exact build"
    ],
    [
      "Advisory / scanner",
      "Finding",
      "→",
      "Map CVE, CWE and affected version"
    ],
    [
      "Risk triage",
      "Priority decision",
      "→",
      "Combine CVSS, exploitability and business impact"
    ],
    [
      "Remediation owner",
      "Retest",
      "→",
      "Fix, verify and record residual risk"
    ]
  ],
  "sec-cloud": [
    [
      "Cloud provider",
      "Responsibility boundary",
      "→",
      "Separate provider and customer control duties"
    ],
    [
      "IAM",
      "Workload identity",
      "→",
      "Apply MFA and least-privilege roles"
    ],
    [
      "Network / storage",
      "Protected data",
      "→",
      "Restrict exposure and access paths"
    ],
    [
      "Audit logs",
      "Monitoring",
      "→",
      "Detect changes and validate recovery"
    ]
  ],
  "cloud-shared-responsibility": [
    [
      "Service model",
      "Control boundary",
      "→",
      "IaaS / PaaS / SaaS changes customer control"
    ],
    [
      "Provider control plane",
      "Tenant configuration",
      "→",
      "Provider secures platform; customer configures tenant"
    ],
    [
      "Customer data plane",
      "Application and data",
      "→",
      "Customer protects identities, data and workload use"
    ],
    [
      "Evidence register",
      "Control owner",
      "→",
      "Verify responsibility with settings and audit evidence"
    ]
  ],
  "cloud-network-logging": [
    [
      "Network boundary",
      "VPC/VNet · CIDR · subnet",
      "→",
      "Define non-overlapping address ranges and subnet boundaries"
    ],
    [
      "Route and connectivity",
      "Route table · gateway · peering",
      "→",
      "Trace the selected path, next hop and return route"
    ],
    [
      "Traffic enforcement",
      "Security group · network ACL",
      "→",
      "Check stateful or stateless rules at the provider-specific boundary"
    ],
    [
      "Telemetry and detection",
      "Flow · control-plane · workload logs",
      "→",
      "Correlate traffic with identity and configuration changes; verify coverage"
    ]
  ],
  "vuln-lifecycle": [
    [
      "Asset context",
      "Owner and version",
      "→",
      "Establish exposure and business criticality"
    ],
    [
      "CVE / CWE",
      "Affected product",
      "→",
      "Identify vulnerability and weakness class"
    ],
    [
      "Risk engine",
      "Priority",
      "→",
      "Combine CVSS with exploitation and asset context"
    ],
    [
      "Remediation",
      "Retest evidence",
      "→",
      "Apply fix and verify the residual risk"
    ]
  ],
  "vuln-recon": [
    [
      "Written authorization",
      "Scope manifest",
      "→",
      "Define assets, methods, windows and stop rules"
    ],
    [
      "Approved scope",
      "Passive sources",
      "→",
      "Collect permitted asset and service context"
    ],
    [
      "Validated target",
      "Safe test",
      "→",
      "Use only approved, non-destructive validation"
    ],
    [
      "Evidence record",
      "Finding queue",
      "→",
      "Record source, UTC time and uncertainty"
    ]
  ],
  "vuln-validation": [
    [
      "Scanner",
      "Candidate finding",
      "→",
      "Treat version or banner match as a hypothesis"
    ],
    [
      "Product advisory",
      "Applicability check",
      "→",
      "Verify exact build, configuration and backport"
    ],
    [
      "Authorized test",
      "Validation result",
      "→",
      "Confirm safely without exceeding scope"
    ],
    [
      "Evidence record",
      "Disposition",
      "→",
      "Mark confirmed, false positive or needs review"
    ]
  ],
  "vuln-pentest-report": [
    [
      "Rules of Engagement",
      "Approved scope",
      "→",
      "Set authorization, exclusions and stop conditions"
    ],
    [
      "Approved assets",
      "Discovery",
      "→",
      "Collect evidence within the agreed boundaries"
    ],
    [
      "Minimal proof",
      "Impact assessment",
      "→",
      "Demonstrate impact without unnecessary access"
    ],
    [
      "Report",
      "Retest",
      "→",
      "Document remediation and verify the fix"
    ]
  ],
  "dfir-filesystems": [
    [
      "Filesystem",
      "Metadata",
      "→",
      "Inspect identifiers, permissions and timestamps"
    ],
    [
      "File artifact",
      "User / process context",
      "→",
      "Correlate path and ownership with system activity"
    ],
    [
      "Timestamp sources",
      "Normalized timeline",
      "→",
      "Normalize zones and document clock uncertainty"
    ],
    [
      "Independent artifacts",
      "Corroborated sequence",
      "→",
      "Compare sources before asserting chronology"
    ]
  ],
  "dfir-disk-images": [
    [
      "Original media",
      "Acquisition process",
      "→",
      "Document source, tool, operator and time"
    ],
    [
      "Acquired image",
      "Hash verification",
      "→",
      "Compare source and image hashes; record limits"
    ],
    [
      "Working copy",
      "Read-only analysis",
      "→",
      "Preserve original and analyze a verified copy"
    ],
    [
      "Artifacts",
      "Forensic finding",
      "→",
      "Record offsets, paths, times and interpretation limits"
    ]
  ],
  "dfir-memory-network": [
    [
      "Live endpoint",
      "Volatile state",
      "→",
      "Capture process, socket and memory context"
    ],
    [
      "Memory image",
      "Artifact extraction",
      "→",
      "Identify process, connection and relevant structures"
    ],
    [
      "Host and network logs",
      "Correlation",
      "→",
      "Compare process activity with network timeline"
    ],
    [
      "Analyst",
      "Confidence statement",
      "→",
      "Document missing data and alternative explanations"
    ]
  ],
  "win-process-services": [
    [
      "Executable",
      "Process",
      "→",
      "Create process with PID, token and memory"
    ],
    [
      "Service Control Manager",
      "Service state",
      "→",
      "Track configuration, start type and dependencies"
    ],
    [
      "Service identity",
      "Service process",
      "→",
      "Run under the configured service account"
    ],
    [
      "Event telemetry",
      "Investigation",
      "→",
      "Correlate process and service state changes"
    ]
  ],
  "win-event-logs": [
    [
      "Event provider",
      "Event record",
      "→",
      "Emit structured event with provider and ID"
    ],
    [
      "Event channel",
      "Event Log",
      "→",
      "Store in Security, System or application channel"
    ],
    [
      "Filter",
      "Relevant events",
      "→",
      "Narrow by time, provider, Event ID and level"
    ],
    [
      "Analyst",
      "Timeline",
      "→",
      "Correlate records before drawing conclusions"
    ]
  ],
  "win-active-directory": [
    [
      "User / group",
      "Directory object",
      "→",
      "Store identity attributes and membership"
    ],
    [
      "Domain controller",
      "Directory service",
      "→",
      "Provide LDAP directory and domain operations"
    ],
    [
      "KDC",
      "Kerberos ticket",
      "→",
      "Issue tickets for authenticated service access"
    ],
    [
      "GPO / audit",
      "Managed endpoint",
      "→",
      "Apply policy and record relevant events"
    ]
  ],
  "win-kerberos": [
    [
      "Client",
      "KDC / AS",
      "→",
      "AS-REQ and pre-authentication"
    ],
    [
      "KDC / AS",
      "Client",
      "→",
      "AS-REP with ticket-granting ticket"
    ],
    [
      "Client",
      "KDC / TGS",
      "→",
      "TGS-REQ for target service SPN"
    ],
    [
      "KDC / service",
      "Service access",
      "→",
      "Service ticket validated; password not sent as plaintext"
    ]
  ],
  "win-ldap-identity": [
    [
      "Client",
      "DNS SRV",
      "→",
      "Discover domain controller and directory service"
    ],
    [
      "Client",
      "Domain controller",
      "→",
      "Connect with LDAPS or StartTLS"
    ],
    [
      "LDAP client",
      "Directory objects",
      "→",
      "Bind and search by DN and attributes"
    ],
    [
      "Directory ACL",
      "Audit log",
      "→",
      "Authorize operations and record changes"
    ]
  ],
  "win-group-policy": [
    [
      "Administrator",
      "GPO",
      "→",
      "Define settings in Group Policy Object"
    ],
    [
      "GPO",
      "Site / domain / OU",
      "→",
      "Link policy to target scope"
    ],
    [
      "Security / WMI filter",
      "Client scope",
      "→",
      "Determine whether policy applies"
    ],
    [
      "Client",
      "Policy result",
      "→",
      "Process settings and record diagnostics"
    ]
  ],
  "script-shell-basics": [
    [
      "Command text",
      "Shell parser",
      "→",
      "Parse tokens, operators and redirections"
    ],
    [
      "Parser",
      "Argument expansion",
      "→",
      "Apply quoting, variables and globbing"
    ],
    [
      "Arguments",
      "Process",
      "→",
      "Execute with controlled environment"
    ],
    [
      "Process",
      "Exit status / streams",
      "→",
      "Return exit code, stdout and stderr"
    ]
  ],
  "script-powershell": [
    [
      "Command resolver",
      "Cmdlet / function",
      "→",
      "Resolve alias, function, cmdlet or executable"
    ],
    [
      "Input objects",
      "Pipeline",
      "→",
      "Pass structured objects between commands"
    ],
    [
      "Where / Select",
      "Filtered objects",
      "→",
      "Filter and project properties"
    ],
    [
      "Output formatter",
      "Result",
      "→",
      "Format or export after inspecting object data"
    ]
  ],
  "script-python-security": [
    [
      "Untrusted input",
      "Validation",
      "→",
      "Check type, size, encoding and allowed values"
    ],
    [
      "Validated data",
      "Transformation",
      "→",
      "Use explicit structures and safe path handling"
    ],
    [
      "Application",
      "Subprocess",
      "→",
      "Pass argument arrays; avoid shell interpolation"
    ],
    [
      "Error handler",
      "Audit log",
      "→",
      "Handle expected errors without exposing secrets"
    ]
  ],
  "script-git-api": [
    [
      "Working directory",
      "Git index",
      "→",
      "Select changes for staging"
    ],
    [
      "Git index",
      "Commit",
      "→",
      "Record a versioned snapshot"
    ],
    [
      "HTTP client",
      "API endpoint",
      "→",
      "Send method, URL, headers and body"
    ],
    [
      "API response",
      "JSON parser",
      "→",
      "Check status, schema and error fields"
    ]
  ],
  "soc-telemetry-logs": [
    [
      "Endpoint / identity",
      "Telemetry event",
      "→",
      "Generate process, authentication or network event"
    ],
    [
      "Agent / forwarder",
      "Collector",
      "→",
      "Transport logs with timestamp and source context"
    ],
    [
      "Parser",
      "Normalized event",
      "→",
      "Map fields into a consistent schema"
    ],
    [
      "SIEM storage",
      "Investigation",
      "→",
      "Retain searchable data with access controls"
    ]
  ],
  "soc-siem-search": [
    [
      "Log source",
      "SIEM ingestion",
      "→",
      "Receive events from registered sources"
    ],
    [
      "Raw event",
      "Parser",
      "→",
      "Extract timestamp, host, user and event fields"
    ],
    [
      "Normalized events",
      "Correlation query",
      "→",
      "Join by identity, host, time or indicator"
    ],
    [
      "Analyst",
      "Triage decision",
      "→",
      "Validate context and document false positives"
    ]
  ],
  "soc-attack-detection": [
    [
      "Observed behavior",
      "ATT&CK technique",
      "→",
      "Map activity to a behavior hypothesis"
    ],
    [
      "Technique",
      "Telemetry requirement",
      "→",
      "Identify logs needed to observe behavior"
    ],
    [
      "Telemetry",
      "Detection rule",
      "→",
      "Match a pattern with query or rule logic"
    ],
    [
      "Test dataset",
      "Detection result",
      "→",
      "Measure true/false positives and tune"
    ]
  ],
  "ir-containment-recovery": [
    [
      "Incident scope",
      "Containment plan",
      "→",
      "Choose proportionate isolation and preserve evidence"
    ],
    [
      "Affected asset",
      "Eradication",
      "→",
      "Remove persistence and root cause"
    ],
    [
      "Trusted backup / image",
      "Recovery",
      "→",
      "Restore and validate service integrity"
    ],
    [
      "Monitoring",
      "Residual risk",
      "→",
      "Watch for recurrence and document remaining exposure"
    ]
  ],
  "ir-evidence": [
    [
      "Evidence source",
      "Acquisition record",
      "→",
      "Record device, account, source and UTC time"
    ],
    [
      "Original evidence",
      "Preservation",
      "→",
      "Protect source and document every transfer"
    ],
    [
      "Evidence copy",
      "Hash verification",
      "→",
      "Calculate and compare cryptographic hashes"
    ],
    [
      "Verified copy",
      "Analysis workspace",
      "→",
      "Analyze copy and separate facts from interpretation"
    ]
  ],
  "ir-reporting": [
    [
      "Event sources",
      "UTC timeline",
      "→",
      "Normalize timestamps and cite sources"
    ],
    [
      "Affected assets",
      "Impact assessment",
      "→",
      "Describe systems, data and business services"
    ],
    [
      "Evidence",
      "Findings",
      "→",
      "Separate confirmed facts, hypotheses and unknowns"
    ],
    [
      "Findings",
      "Action register",
      "→",
      "Assign owners, due dates and retest criteria"
    ]
  ],
  "intro": [
    [
      "Asset and scope",
      "Threat model",
      "→",
      "Define protected assets and realistic threat sources"
    ],
    [
      "Threat model",
      "Risk scenario",
      "→",
      "Connect threat capability to a relevant weakness"
    ],
    [
      "Risk scenario",
      "Security control",
      "→",
      "Select organizational and technical safeguards"
    ],
    [
      "Security control",
      "Assurance check",
      "→",
      "Verify that the control reduces risk and preserves CIA"
    ]
  ],
  "computer": [
    [
      "Input data",
      "CPU instruction",
      "→",
      "Fetch and decode the instruction and operands"
    ],
    [
      "CPU",
      "Memory hierarchy",
      "→",
      "Use registers, cache and RAM according to latency"
    ],
    [
      "Memory hierarchy",
      "Execution units",
      "→",
      "Read and update data while instructions execute"
    ],
    [
      "CPU result",
      "Output / storage",
      "→",
      "Send output or persist the result"
    ]
  ],
  "os": [
    [
      "Application",
      "System call / API",
      "→",
      "Request a controlled OS operation"
    ],
    [
      "System call",
      "Kernel",
      "→",
      "Validate identity, parameters and resource access"
    ],
    [
      "Kernel",
      "Resource scheduler",
      "→",
      "Allocate CPU, memory, filesystem and network resources"
    ],
    [
      "Kernel",
      "Isolation and audit",
      "→",
      "Enforce process boundaries and record relevant activity"
    ]
  ],
  "network-hardware": [
    [
      "Physical medium",
      "NIC",
      "→",
      "Carry signals to and from the network interface"
    ],
    [
      "NIC",
      "Ethernet frame",
      "→",
      "Transmit and receive link-layer frames"
    ],
    [
      "Switch",
      "MAC table",
      "→",
      "Learn source MAC and forward within the LAN"
    ],
    [
      "Router",
      "Next network",
      "→",
      "Route IP packets across network boundaries"
    ]
  ],
  "ethernet-mac": [
    [
      "Source host",
      "Ethernet frame",
      "→",
      "Build frame with source and destination MAC"
    ],
    [
      "Switch port",
      "MAC table",
      "→",
      "Learn source MAC on the ingress port"
    ],
    [
      "Destination MAC",
      "Forwarding decision",
      "→",
      "Forward known unicast or flood unknown unicast in VLAN"
    ],
    [
      "Egress port",
      "Destination host",
      "→",
      "Deliver frame and refresh learned MAC state"
    ]
  ],
  "linux-navigation": [
    [
      "Shell",
      "Working directory",
      "→",
      "Resolve relative paths from current location"
    ],
    [
      "Filesystem",
      "Directory entries",
      "→",
      "List names, types and metadata"
    ],
    [
      "Path expression",
      "Target object",
      "→",
      "Resolve absolute or relative path through hierarchy"
    ],
    [
      "Read-only inspection",
      "Verified target",
      "→",
      "Confirm exact object before any modification"
    ]
  ],
  "arch-network-devices": [
    [
      "CPU and RAM",
      "Motherboard",
      "→",
      "Socket, DIMM slots and board power connect core components"
    ],
    [
      "Chipset",
      "I/O controllers",
      "→",
      "Platform controller hubs coordinate peripheral interfaces"
    ],
    [
      "PCIe bus",
      "Expansion device",
      "→",
      "PCIe lanes carry transactions between platform and devices"
    ],
    [
      "Storage and USB",
      "System buses",
      "→",
      "SATA, USB and other interfaces connect peripherals"
    ]
  ],
  "lsec-permissions": [
    [
      "Process credentials",
      "UID / GID",
      "→",
      "Establish user and supplementary group context"
    ],
    [
      "Credentials",
      "Mode bits",
      "→",
      "Check owner, group and other permission classes"
    ],
    [
      "Mode bits",
      "POSIX ACL",
      "→",
      "Apply additional entries and ACL mask"
    ],
    [
      "Kernel access check",
      "Target path",
      "→",
      "Allow or deny effective operation under least privilege"
    ]
  ],
  "lsec-services": [
    [
      "Unit file",
      "systemd manager",
      "→",
      "Load service definition and dependencies"
    ],
    [
      "systemd manager",
      "Service state",
      "→",
      "Track loaded, enabled and active separately"
    ],
    [
      "Service process",
      "Journal",
      "→",
      "Record startup, runtime and failure events"
    ],
    [
      "Operator",
      "Controlled change",
      "→",
      "Review impact and verify an approved change"
    ]
  ],
  "lsec-ssh": [
    [
      "SSH client",
      "Server endpoint",
      "→",
      "Select account, host and connection parameters"
    ],
    [
      "Server host key",
      "Known-hosts check",
      "→",
      "Verify server identity and detect unexpected key change"
    ],
    [
      "Client credential",
      "SSH authentication",
      "→",
      "Validate public key or approved authentication method"
    ],
    [
      "Encrypted channel",
      "User session",
      "→",
      "Apply account restrictions and record session activity"
    ]
  ],
  "sec-risk": [
    [
      "Asset",
      "Business impact",
      "→",
      "Identify value and consequence of loss"
    ],
    [
      "Threat",
      "Vulnerability",
      "→",
      "Describe a plausible threat exploiting a weakness"
    ],
    [
      "Likelihood",
      "Risk estimate",
      "→",
      "Combine probability and consequence with assumptions"
    ],
    [
      "Risk owner",
      "Treatment plan",
      "→",
      "Reduce, transfer, accept or avoid and schedule review"
    ]
  ],
  "sec-controls": [
    [
      "Risk objective",
      "Control requirement",
      "→",
      "Define event or harm the control must address"
    ],
    [
      "Control requirement",
      "Control design",
      "→",
      "Choose preventive, detective or corrective measure"
    ],
    [
      "Control design",
      "Implementation owner",
      "→",
      "Set scope, configuration and evidence requirements"
    ],
    [
      "Control operation",
      "Effectiveness review",
      "→",
      "Test design and operating effectiveness"
    ]
  ],
  "sec-data": [
    [
      "Data owner",
      "Classification",
      "→",
      "Set sensitivity and handling requirements"
    ],
    [
      "Storage system",
      "Data at rest",
      "→",
      "Protect stored data with access control and encryption"
    ],
    [
      "Client / service",
      "Data in transit",
      "→",
      "Use authenticated protected protocols and certificate checks"
    ],
    [
      "Retention policy",
      "Lifecycle / disposal",
      "→",
      "Control use, backup, retention and secure deletion"
    ]
  ],
  "sec-governance": [
    [
      "Leadership",
      "Security objectives",
      "→",
      "Set direction, risk appetite and accountability"
    ],
    [
      "Policy",
      "Control owners",
      "→",
      "Translate objectives into owned requirements"
    ],
    [
      "Metrics and audit",
      "Risk register",
      "→",
      "Measure control status and report residual risk"
    ],
    [
      "Review findings",
      "Improvement plan",
      "→",
      "Update priorities after incidents and assurance reviews"
    ]
  ],
  "network-basics": [
    [
      "Source host",
      "LAN switch",
      "→",
      "Host sends a frame to the local segment"
    ],
    [
      "LAN switch",
      "Default gateway",
      "→",
      "Forward toward the router when destination is remote"
    ],
    [
      "Router",
      "Destination network",
      "→",
      "Select next hop and route the IP packet"
    ],
    [
      "Destination server",
      "Client host",
      "→",
      "Service processes request and returns response"
    ]
  ],
  "osi": [
    [
      "Application data",
      "Transport",
      "→",
      "HTTP/DNS data receives TCP or UDP ports"
    ],
    [
      "Transport",
      "Network",
      "→",
      "TCP/UDP segment is carried in an IP packet"
    ],
    [
      "Network",
      "Data link",
      "→",
      "IP packet is wrapped in Ethernet or Wi-Fi frame"
    ],
    [
      "Data link",
      "Physical medium",
      "→",
      "Frame bits travel over local medium"
    ]
  ],
  "ipv4": [
    [
      "Source interface",
      "IPv4 address",
      "→",
      "Read 32-bit address and prefix"
    ],
    [
      "IPv4 address",
      "Subnet prefix",
      "→",
      "Separate network bits from host bits"
    ],
    [
      "Destination address",
      "Local / remote check",
      "→",
      "Determine whether destination is on-link"
    ],
    [
      "Remote destination",
      "Default gateway",
      "→",
      "Send packet to next hop when off-link"
    ]
  ],
  "subnet-cidr": [
    [
      "CIDR prefix",
      "Subnet mask",
      "→",
      "Convert prefix length into network mask"
    ],
    [
      "Address and mask",
      "Network boundary",
      "→",
      "Calculate network and broadcast addresses"
    ],
    [
      "Network boundary",
      "Host range",
      "→",
      "Determine usable host addresses"
    ],
    [
      "Host range",
      "Capacity check",
      "→",
      "Verify address capacity and exclusions"
    ]
  ],
  "wifi": [
    [
      "Wi-Fi client",
      "Access point",
      "→",
      "Discover SSID and associate with AP"
    ],
    [
      "Client identity",
      "Authentication",
      "→",
      "Validate credentials and network policy"
    ],
    [
      "Client / AP",
      "Key handshake",
      "→",
      "Derive and install link encryption keys"
    ],
    [
      "Protected link",
      "Network segment",
      "→",
      "Apply VLAN and network access policy"
    ]
  ],
  "network-security": [
    [
      "Assets",
      "Trust zones",
      "→",
      "Classify systems and network boundaries"
    ],
    [
      "Trust zones",
      "Firewall policy",
      "→",
      "Define required source/destination flows"
    ],
    [
      "Firewall",
      "Connection state",
      "→",
      "Evaluate rules and stateful context"
    ],
    [
      "Decision log",
      "Monitoring",
      "→",
      "Review allowed/denied traffic and anomalies"
    ]
  ],
  "network-diagnostics": [
    [
      "Physical / link",
      "Interface state",
      "→",
      "Check carrier, adapter and Wi-Fi association"
    ],
    [
      "Interface",
      "IP configuration",
      "→",
      "Verify address, prefix, gateway and DHCP"
    ],
    [
      "DNS and routes",
      "Destination path",
      "→",
      "Test name resolution and routing separately"
    ],
    [
      "Service endpoint",
      "Application result",
      "→",
      "Check port, TLS and application response"
    ]
  ],
  "linux-terminal": [
    [
      "Command line",
      "Shell parser",
      "→",
      "Tokenize command, arguments and operators"
    ],
    [
      "Shell parser",
      "Expansion",
      "→",
      "Resolve variables, quotes and substitutions"
    ],
    [
      "Expanded command",
      "Process launch",
      "→",
      "Run builtin or external executable"
    ],
    [
      "Process",
      "Exit status",
      "→",
      "Return status code, stdout and stderr"
    ]
  ],
  "linux-filesystem": [
    [
      "Path string",
      "Path resolution",
      "→",
      "Resolve relative path from current directory or root"
    ],
    [
      "Directory",
      "Inode / object",
      "→",
      "Map a name to filesystem object"
    ],
    [
      "Inode",
      "Metadata",
      "→",
      "Read owner, permissions, type and timestamps"
    ],
    [
      "Access check",
      "File content",
      "→",
      "Read or write according to effective permissions"
    ]
  ],
  "linux-processes": [
    [
      "Program",
      "Process creation",
      "→",
      "Create process with PID and execution context"
    ],
    [
      "Runnable process",
      "Scheduler",
      "→",
      "Allocate CPU time across runnable tasks"
    ],
    [
      "Process",
      "Kernel resources",
      "→",
      "Use memory mappings, files and sockets"
    ],
    [
      "Exit / signal",
      "Process state",
      "→",
      "Terminate or transition process and release resources"
    ]
  ],
  "lsec-logs": [
    [
      "Process / service",
      "Event source",
      "→",
      "Emit journal record with unit and PID context"
    ],
    [
      "Event source",
      "Journal",
      "→",
      "Store structured timestamped event"
    ],
    [
      "Journal",
      "Context filter",
      "→",
      "Filter by time, unit, priority and message"
    ],
    [
      "Analyst",
      "Triage",
      "→",
      "Correlate related events and decide next check"
    ]
  ],
  "web-api-security": [
    [
      "Access token",
      "Token validation",
      "→",
      "Verify signature, issuer, audience, expiry and purpose"
    ],
    [
      "Principal",
      "Function authorization",
      "→",
      "Check permission for requested endpoint/action"
    ],
    [
      "Subject and object",
      "Object authorization",
      "→",
      "Verify tenant, ownership and allowed fields"
    ],
    [
      "Decision",
      "Audit and limits",
      "→",
      "Return minimal data, enforce quota and log redacted decision"
    ]
  ],
  "web-http-architecture": [
    [
      "Browser",
      "HTTP request",
      "→",
      "Send method, target, headers and optional body"
    ],
    [
      "DNS / transport",
      "Protected connection",
      "→",
      "Resolve host, establish TCP and negotiate TLS"
    ],
    [
      "Reverse proxy",
      "Application backend",
      "→",
      "Route request and enforce trusted edge policy"
    ],
    [
      "Backend",
      "HTTP response",
      "→",
      "Return status, headers, body and request ID"
    ]
  ],
  "web-sessions-auth": [
    [
      "Credentials",
      "Authentication",
      "→",
      "Verify identity and required MFA"
    ],
    [
      "Authenticated user",
      "Session rotation",
      "→",
      "Issue a fresh high-entropy session identifier"
    ],
    [
      "Session",
      "Cookie policy",
      "→",
      "Set Secure, HttpOnly and context-appropriate SameSite"
    ],
    [
      "Protected request",
      "Authorization check",
      "→",
      "Revoke invalid sessions and check permissions on each action"
    ]
  ],
  "web-owasp-injection": [
    [
      "Untrusted input",
      "Input source",
      "→",
      "Identify path, query, header, body or stored data"
    ],
    [
      "Input source",
      "Interpreter sink",
      "→",
      "Determine SQL, HTML, shell, URL or filesystem context"
    ],
    [
      "Sink context",
      "Safe handling",
      "→",
      "Parameterize, encode, constrain or avoid interpreter"
    ],
    [
      "Regression test",
      "Evidence",
      "→",
      "Confirm unsafe interpretation no longer occurs"
    ]
  ],
  "lnet-sockets": [
    [
      "Application process",
      "Socket API",
      "→",
      "Create a transport endpoint"
    ],
    [
      "Socket API",
      "Kernel socket table",
      "→",
      "Bind or connect local and remote addresses"
    ],
    [
      "Kernel",
      "Connection state",
      "→",
      "Track state, queues and owning process"
    ],
    [
      "Socket table",
      "ss inspection",
      "→",
      "Inspect endpoints and state without changing them"
    ]
  ],
  "lnet-path": [
    [
      "Source host",
      "First-hop gateway",
      "→",
      "Resolve route and send to next hop"
    ],
    [
      "Gateway",
      "Transit router",
      "→",
      "Forward packet according to routing table"
    ],
    [
      "Transit routers",
      "Destination network",
      "→",
      "Continue hop-by-hop forwarding"
    ],
    [
      "Destination host",
      "Application service",
      "→",
      "Deliver packet; return path may differ"
    ]
  ],
  "lnet-http": [
    [
      "Hostname",
      "DNS and route",
      "→",
      "Resolve destination and choose route"
    ],
    [
      "Client",
      "TCP / TLS endpoint",
      "→",
      "Establish transport and validate certificate"
    ],
    [
      "HTTP client",
      "HTTP server",
      "→",
      "Send method, path and request headers"
    ],
    [
      "HTTP response",
      "Client analysis",
      "→",
      "Inspect status, headers, latency and body"
    ]
  ],
  "lnet-troubleshoot": [
    [
      "Layer 1 / 2",
      "Link state",
      "→",
      "Check adapter, carrier and local segment"
    ],
    [
      "Layer 3",
      "Address and route",
      "→",
      "Verify prefix, gateway and selected route"
    ],
    [
      "Resolver",
      "DNS result",
      "→",
      "Test name resolution independently"
    ],
    [
      "Service",
      "Application response",
      "→",
      "Check transport port, TLS and service behavior"
    ]
  ],
  "nsec-basics": [
    [
      "Asset",
      "Threat scenario",
      "→",
      "Identify protected system and plausible threat"
    ],
    [
      "Threat scenario",
      "Control objective",
      "→",
      "Choose preventive, detective or corrective measure"
    ],
    [
      "Control",
      "Enforcement point",
      "→",
      "Apply safeguard at the relevant boundary"
    ],
    [
      "Telemetry",
      "Assurance evidence",
      "→",
      "Verify that the control works as intended"
    ]
  ],
  "nsec-tcp": [
    [
      "Client",
      "TCP listener",
      "→",
      "Send SYN with initial sequence number"
    ],
    [
      "TCP listener",
      "Client",
      "→",
      "Return SYN-ACK and acknowledge client sequence"
    ],
    [
      "Client",
      "TCP listener",
      "→",
      "Send ACK; connection becomes established"
    ],
    [
      "Firewall / endpoint",
      "State table",
      "→",
      "Track connection state and associated telemetry"
    ]
  ],
  "nsec-dns": [
    [
      "Client",
      "Configured resolver",
      "→",
      "Send query to selected DNS resolver"
    ],
    [
      "Resolver",
      "Policy and cache",
      "→",
      "Apply recursion, cache and filtering policy"
    ],
    [
      "DNSSEC validator",
      "DNS answer",
      "→",
      "Validate signed data where DNSSEC is deployed"
    ],
    [
      "DNS logs",
      "Monitoring",
      "→",
      "Detect anomalous queries and resolution failures"
    ]
  ],
  "nsec-vpn": [
    [
      "Local peer",
      "Remote peer",
      "→",
      "Verify peer identity and trust configuration"
    ],
    [
      "Peers",
      "Key exchange",
      "→",
      "Negotiate cryptographic parameters and keys"
    ],
    [
      "Key exchange",
      "Tunnel interface",
      "→",
      "Establish protected tunnel"
    ],
    [
      "Tunnel",
      "Routes and ACL",
      "→",
      "Limit reachable networks and permitted traffic"
    ]
  ],
  "nsec-threats": [
    [
      "Threat source",
      "Attack surface",
      "→",
      "Map capabilities to exposed interfaces"
    ],
    [
      "Attack surface",
      "Weakness",
      "→",
      "Identify trust boundary or exploitable condition"
    ],
    [
      "Weakness",
      "Business impact",
      "→",
      "Assess confidentiality, integrity and availability impact"
    ],
    [
      "Security control",
      "Residual risk",
      "→",
      "Mitigate and verify remaining exposure"
    ]
  ],
  "lsec-mindset": [
    [
      "System context",
      "User and task",
      "→",
      "Identify environment, identity and intended action"
    ],
    [
      "User and task",
      "Least privilege",
      "→",
      "Avoid unnecessary administrative rights"
    ],
    [
      "Command / change",
      "Pre-check",
      "→",
      "Read syntax and side effects before execution"
    ],
    [
      "Observed result",
      "Verification",
      "→",
      "Confirm outcome and record material changes"
    ]
  ],
  "lsec-users": [
    [
      "Account",
      "UID",
      "→",
      "Resolve numeric user identity"
    ],
    [
      "UID",
      "Groups",
      "→",
      "Collect primary and supplementary group context"
    ],
    [
      "Credentials",
      "Authentication",
      "→",
      "Verify identity using approved mechanism"
    ],
    [
      "Process identity",
      "Authorization",
      "→",
      "Apply permissions and capabilities to actions"
    ]
  ],
  "lsec-sudo": [
    [
      "User request",
      "sudo policy",
      "→",
      "Check command, target identity and matching rule"
    ],
    [
      "sudo policy",
      "Authentication",
      "→",
      "Require user authentication when policy demands"
    ],
    [
      "Authorized request",
      "Elevated process",
      "→",
      "Execute with configured effective identity"
    ],
    [
      "Execution",
      "Audit record",
      "→",
      "Log command and result for review"
    ]
  ],
  "lsec-updates": [
    [
      "Vendor advisory",
      "Package mapping",
      "→",
      "Identify fixed package version and affected builds"
    ],
    [
      "Package manager",
      "Candidate version",
      "→",
      "Compare installed and available package versions"
    ],
    [
      "Change owner",
      "Maintenance window",
      "→",
      "Review dependencies, backup and rollback plan"
    ],
    [
      "Updated system",
      "Verification",
      "→",
      "Confirm version, service health and security state"
    ]
  ]
};
 /* Package 36 — Kubernetes workload security sequence. */
 maps["cloud-devsecops"] = [
  ["Workload identity and RBAC", "Проверь ServiceAccount, projected token audience/срок действия и эффективные Role/ClusterRole bindings; identity не означает наличие прав. недоверенный PR остаётся изолированным от production secrets и write permissions."],
  ["Pod admission and hardening", "Примени Pod Security Standards и admission policy; проверь исключения, webhook failure policy, capabilities и host access. Security checks оценивают coverage и false positives."],
  ["Network and secret boundaries", "Подтверди поддержку NetworkPolicy со стороны CNI, ingress/egress isolation, encryption at rest и минимальный доступ к external secrets. Provenance должен связывать артефакт с builder identity и source revision."],
  ["Runtime and audit detection", "Ограничь runtime и node boundary; проверь Kubernetes audit events, защищённость log sink, coverage и detection. Продвигай тот же проверенный digest; контролируй IaC plan/state и configuration drift."]
 ];

 /* Package 39 — Kubernetes control-plane security and multi-tenancy boundaries. */
 maps["cloud-devsecops"] = [
  ["API server and etcd boundary", "Проверь API endpoint exposure, trusted network paths, authentication и authorizer configuration; защити etcd TLS/mTLS, encryption at rest и backup/restore. Сохрани workload identity and RBAC controls; pin image identity и digest не заменяют защиту control plane; недоверенный PR не получает production secrets/write permissions."],
  ["Kubelet, identity and node access", "Проверь kubelet authentication/authorization, anonymous/read-only access, node management plane и чувствительные API verbs. Ограничь impersonation и node proxy. Verify signature and provenance, builder identity и source revision; тот же проверенный digest продвигается в production. Также фиксируй Pod UID, ServiceAccount и audit evidence при корреляции инцидентов."],
  ["Tenant and shared-service isolation", "Namespace не является самостоятельной security boundary: проверь RBAC, quotas/limits, Pod Security, default-deny NetworkPolicy с CNI enforcement, secrets, storage и cross-namespace paths. Enforce admission policy для workload и образов; оцени false positives и coverage. Проверь shared ingress, DNS, CNI/CSI и monitoring agents."],
  ["Verify effective boundaries", "Проведи positive/negative tests для API authorization, tenant isolation, resource limits, storage и node access; проверь runtime/audit telemetry и trusted baseline. Detect and respond at runtime: сопоставь network flows, audit evidence и image digest; containment подтверждай CNI enforcement, а recovery — trusted baseline. Проверь IaC plan/state и configuration drift."]
 ];

 /* Package 37 — Kubernetes image supply-chain and runtime assurance. */
 maps["cloud-devsecops"] = [
  ["Pin image identity", "Workload identity and RBAC: зафиксируй immutable image digest и platform manifest; tag может измениться. Digest идентифицирует содержимое, но не доказывает происхождение. Проверь registry origin и разделение push/pull permissions. недоверенный PR не получает production secrets или write permissions."],
  ["Verify signature and provenance", "Pod admission and hardening: проверь signature, signer identity, issuer и provenance attestation: trusted builder, source revision и параметры сборки. Свяжи SBOM с тем же digest. Provenance должен связывать артефакт с builder identity и source revision. Containment подтверждай фактическими network flows и CNI enforcement; оцени lateral movement, shared credentials и node-level bypass."],
  ["Enforce admission policy", "Network and secret boundaries: проверяй digest, signature и trusted provenance до запуска workload; проверь coverage контроллеров, fail-closed mode, исключения и bypass paths. Security checks оценивают coverage и false positives. Сохрани workload metadata и audit evidence до disruptive actions; проверь RBAC persistence и несанкционированные admission changes."],
  ["Detect and respond at runtime", "Runtime and audit detection: коррелируй runtime events с Pod UID, node, ServiceAccount и image digest; оцени sensor coverage, dropped events и response evidence. Продвигай тот же проверенный digest; контролируй IaC plan/state и configuration drift. Eradicate root cause, rotate downstream credentials, restore from trusted baseline и проверь recovery через negative/positive tests."]
 ];
 /* Package 39 — final effective Kubernetes control-plane and multi-tenancy map. */
 maps["cloud-devsecops"] = [
  ["API server and etcd boundary", "Workload identity and RBAC; Pin image identity; API server and etcd boundary: проверь API endpoint exposure, trusted network paths, authentication и authorizer configuration; защити etcd TLS/mTLS, encryption at rest и backup/restore. Сохрани workload identity and RBAC controls; pin image identity и digest не заменяют защиту control plane; недоверенный PR не получает production secrets/write permissions."],
  ["Kubelet, identity and node access", "Pod admission and hardening; Verify signature and provenance; Kubelet, identity and node access: проверь kubelet authentication/authorization, anonymous/read-only access, node management plane и чувствительные API verbs. Ограничь impersonation и node proxy. Verify signature and provenance, builder identity и source revision; тот же проверенный digest продвигается в production. Также фиксируй Pod UID, ServiceAccount и audit evidence при корреляции инцидентов."],
  ["Tenant and shared-service isolation", "Network and secret boundaries; Enforce admission policy; Tenant and shared-service isolation: namespace не является самостоятельной security boundary: проверь RBAC, quotas/limits, Pod Security, default-deny NetworkPolicy с CNI enforcement, secrets, storage и cross-namespace paths. Enforce admission policy для workload и образов; оцени false positives и coverage. Проверь shared ingress, DNS, CNI/CSI и monitoring agents."],
  ["Verify effective boundaries", "Runtime and audit detection; Detect and respond at runtime; Verify effective boundaries: проведи positive/negative tests для API authorization, tenant isolation, resource limits, storage и node access; проверь runtime/audit telemetry и trusted baseline. Detect and respond at runtime: сопоставь network flows, audit evidence и image digest; containment подтверждай CNI enforcement, а recovery — trusted baseline. Проверь IaC plan/state и configuration drift."]
 ];

 /* Package 40 — final Kubernetes runtime security map. */
 maps["cloud-devsecops"] = [
  ["Runtime stack and node boundary", "Kubernetes Runtime Security; API server and etcd boundary; Kubelet, identity and node access. Проверь CRI, containerd/CRI-O, OCI runtime handler, kubelet и kernel version. Runtime socket mounts, hostPath, host namespaces и device access могут разрушить границу Pod/node. Сохраняй workload identity and RBAC; Pin image identity; pin image identity и digest; недоверенный PR не получает production secrets/write permissions."],
  ["Least privilege and syscall restrictions", "Workload identity and RBAC; Pod admission and hardening; Verify signature and provenance; builder identity и source revision; тот же проверенный digest продвигается в production. Удали capabilities drop: ALL и добавляй только необходимые; проверь user namespace mapping, non-root и отсутствие CAP_SYS_ADMIN. Настрой seccomp RuntimeDefault или проверенный Localhost profile; не путай runAsNonRoot с отсутствием capabilities."],
  ["Kernel and mandatory access controls", "Network and secret boundaries; Tenant and shared-service isolation; Enforce admission policy; false positives и coverage. Применяй AppArmor profile или SELinux type enforcement в зависимости от host LSM; проверь фактический enforcing mode и audit denials. Ограничь hostPID/hostNetwork/hostIPC, writable hostPath, devices, ptrace и /proc-/sys exposure. IaC plan/state и configuration drift должны оставаться под контролем."],
  ["Runtime telemetry and node recovery", "Runtime and audit detection; Detect and respond at runtime; Verify effective boundaries. Оцени eBPF/Falco sensor privileges, kernel/runtime compatibility, dropped events, downtime и workloads вне охвата. Коррелируй Pod UID, container ID, node, image digest и audit events and audit evidence. При node compromise сохрани evidence, оцени cordon/drain timing, отзови credentials и восстанови node из trusted immutable image; проверь recovery через positive/negative tests."]
 ];

 /* Package 41 — final Kubernetes workload isolation map. */
 maps["cloud-devsecops"] = [
  ["Select the isolation boundary", "недоверенный PR; false positives; builder identity; тот же проверенный digest; IaC plan/state. Workload identity and RBAC; Pod admission and hardening; Network and secret boundaries; Runtime and audit detection. Pin image identity; Verify signature and provenance; Enforce admission policy; Detect and respond at runtime. API server and etcd boundary; Kubelet, identity and node access; Tenant and shared-service isolation; Verify effective boundaries. Runtime stack and node boundary; Least privilege and syscall restrictions; Kernel and mandatory access controls; Runtime telemetry and node recovery; Pod UID; audit evidence; CNI enforcement; trusted baseline. Kubernetes Workload Isolation; Shared-kernel OCI, user-space kernel and microVM approaches. Определи threat model и trust boundary: host kernel, sandbox supervisor, guest kernel, VMM/hypervisor и virtual devices. Сравни совместимость, attack surface и остаточный риск, не приравнивая sandbox к полной безопасности."],
  ["Bind RuntimeClass to prepared nodes", "Least privilege and syscall restrictions; RuntimeClass and node placement; Проверь runtimeClassName, configured handler, nodeSelector, tolerations и runtime overhead. Handler должен реально существовать на выбранном node; sandbox-required workload не должен незаметно переходить на обычный runtime при ошибке. Проверяй runtime configuration и node drift."],
  ["Isolate tenant identity, network and storage", "Kernel and mandatory access controls; Tenant identity and data boundaries; Ограничь ServiceAccount/token, cloud credentials, secrets, metadata access, ingress/egress, PVC/CSI и temporary storage. Sandbox не заменяет CNI NetworkPolicy, storage ACL или credential scoping. Проверь cross-tenant access, cleanup и resource exhaustion."],
  ["Enforce, verify and maintain the sandbox", "Runtime telemetry and node recovery; Admission and sandbox assurance; Проверяй admission fail-closed, exception paths, RBAC и все Pod creation paths. Подтверди runtime handler, image provenance, guest kernel/VMM/runtime patching, telemetry и negative/positive isolation tests. Зафиксируй остаточные риски и recovery path."]
 ];

 /* Package 42 — Kubernetes multi-tenant isolation map. */
 maps["cloud-devsecops"] = [
  ["Define tenant trust and cluster boundaries", "Select the isolation boundary; Bind RuntimeClass to prepared nodes; Isolate tenant identity, network and storage; Enforce, verify and maintain the sandbox. Shared-kernel OCI; user-space kernel; microVM; host kernel; guest kernel; VMM/hypervisor. runtimeClassName; configured handler; nodeSelector; tolerations; runtime overhead; node drift. ServiceAccount/token; cloud credentials; metadata access; ingress/egress; PVC/CSI; CNI NetworkPolicy; storage ACL; cross-tenant access. admission fail-closed; exception paths; RBAC; Pod creation paths; image provenance; guest kernel/VMM/runtime patching; negative/positive isolation tests; recovery path. недоверенный PR; false positives; builder identity; тот же проверенный digest; IaC plan/state. Workload identity and RBAC; Pod admission and hardening; Network and secret boundaries; Runtime and audit detection. Pin image identity; Verify signature and provenance; Enforce admission policy; Detect and respond at runtime. API server and etcd boundary; Kubelet, identity and node access; Tenant and shared-service isolation; Verify effective boundaries. Runtime stack and node boundary; Least privilege and syscall restrictions; Kernel and mandatory access controls; Runtime telemetry and node recovery; Pod UID; audit evidence; CNI enforcement; trusted baseline. Kubernetes Workload Isolation; Shared-kernel OCI, user-space kernel and microVM approaches. Namespace is not a hard security boundary; identify tenant trust, cluster-scoped resources, shared controllers and node-level blast radius."],
  ["Enforce resource budgets and noisy-neighbor limits", "ResourceQuota and LimitRange; noisy-neighbor prevention; CPU/memory requests and limits; object counts, PVC and ephemeral storage; extended resources, API rate and capacity headroom. Check quota admission, pending Pods, CPU throttling, OOM, disk/inode pressure, PID exhaustion and shared-service saturation. PriorityClass and PDB have limited semantics; do not treat them as fairness guarantees."],
  ["Verify network, DNS, gateway and storage separation", "Default-deny ingress and egress; CNI enforcement; namespaceSelector and podSelector semantics; hostNetwork and node paths. Protect shared ingress, Gateway API references, DNS discovery, service mesh identity and authorization. Validate PVC/PV, CSI, snapshots, backup/restore, reclaim policy, encryption keys and cross-tenant data access."],
  ["Separate nodes and secure shared control services", "Node pool separation; protected labels and taints; NodeRestriction; DaemonSets and autoscaler placement. Review shared CoreDNS, ingress, CNI/CSI, operators, admission webhooks and ClusterRoleBindings. Prove tenant isolation with negative/positive tests, resource-exhaustion scenarios, effective RBAC, flow logs and storage audit evidence."]
 ];
 
 /* SOC/IR maps: analyst workflows and explicit decision gates. */
 Object.assign(maps, {"soc-workflow":[["Приём сигнала","Зафиксируй alert ID, правило, время события и источник; сохрани ссылку на исходную запись."],["Первичный triage","Проверь актив, владельца, identity, baseline, критичность и легитимное объяснение."],["Scope и уверенность","Свяжи независимые события, обозначь пробелы телеметрии и оцени impact без преждевременной атрибуции."],["Решение и передача","Закрой с основанием, продолжи анализ или эскалируй с конкретным вопросом и следующим действием."]],"soc-telemetry-logs":[["Источник","Определи endpoint, identity, сеть или приложение; зафиксируй канал и конфигурацию аудита."],["Доставка","Проверь heartbeat, ingest lag, dropped events, retention и синхронизацию времени."],["Качество полей","Сверь timestamp, asset ID, account/SID, process и network fields с исходной записью."],["Ограничения","Зафиксируй пробелы видимости; отсутствие события не приравнивай к отсутствию активности."]],"soc-siem-search":[["Вопрос и диапазон","Сформулируй гипотезу, выбери UTC-интервал, актив и исходные типы событий."],["Проверка данных","Проверь parsing, event time, ingest time, полноту полей и задержки источников."],["Корреляция","Свяжи события по устойчивым identity/asset/session/process keys и проверь исходные записи."],["Вывод","Сравни baseline и альтернативы; запиши подтверждённое, неизвестное и confidence."]],"ir-evidence":[["Определить источник","Установи актив, тип артефакта, владельца, состояние системы и риск потери данных."],["Сохранить","Выбери порядок сбора по изменчивости, риску и утверждённой процедуре; документируй действия."],["Проверить целостность","Рассчитай хеши копий и сохрани acquisition notes и chain-of-custody records."],["Анализировать копию","Работай с проверенной копией, ссылайся на артефакты и отделяй факт от интерпретации."]],"ir-reporting":[["Хронология","Нормализуй время к UTC, сохрани event/ingest timestamps и ссылки на источники."],["Влияние","Определи затронутые активы, данные, identities и бизнес-сервисы."],["Обоснованные выводы","Раздели факты, гипотезы, альтернативы, confidence и ограничения телеметрии."],["Действия","Назначь владельцев, сроки, критерии повторной проверки и остаточные риски."]],"ir-containment-recovery":[["Оценить продолжающийся ущерб","Проверь активность, критичность системы, scope и доступные полномочия."],["Локализовать пропорционально","Выбери изоляцию или отзыв доступа с учётом влияния и volatile evidence."],["Устранить первопричину","Сохрани необходимые артефакты, устрани persistence и исправь исходный путь."],["Восстановить и наблюдать","Проверь trusted state, credentials, telemetry, повторные признаки и остаточный риск."]]});
 Object.assign(maps, {"soc-workflow":[["Alert intake","Alert поступает из detection source; зафиксируй ID, правило, время и исходную запись."],["Triage","Проверь приоритет, актив, владельца, identity, baseline и легитимное объяснение."],["Scope","Свяжи identities, assets и независимые события; отметь пробелы телеметрии и confidence."],["Escalation","Закрой с основанием или передай по утверждённой процедуре с конкретным вопросом."]],"ir-evidence":[["Identify source","Установи acquisition context: актив, артефакт, владельца и риск потери данных."],["Preserve","Сохрани original evidence по утверждённой процедуре и задокументируй действия."],["Integrity","Рассчитай cryptographic hashes и сохрани acquisition notes и chain-of-custody records."],["Analyze copy","Работай с verified copies, ссылайся на артефакты и отделяй факт от интерпретации."]]});
 Object.assign(diagrams, {"soc-workflow":[["SIEM alert","SOC analyst","→","Alert intake · исходное событие · правило"],["SOC analyst","Triage","→","Проверка актива · identity · baseline · change window"],["Triage","Case scope","→","Факты · гипотезы · пробелы · confidence"],["Case scope","Escalate","→","Закрыть с основанием или передать по процедуре"]],"soc-telemetry-logs":[["Telemetry event","Endpoint / identity","→","Исходные timestamps и event fields"],["Endpoint / identity","Collector","→","Agent health · transport · ingest lag"],["Collector","Normalized event","→","Parsing · schema · asset/account mapping"],["Normalized event","SIEM storage","→","Retention · access control · source coverage"]],"soc-siem-search":[["SIEM ingestion","Исходные источники","→","Event time · source · asset identity"],["Parser","Normalized fields","→","Типы · нормализация · ingest time"],["Correlation query","Связанные события","→","Session · account · host · process · time window"],["Triage decision","Analyst","→","Исходные записи · baseline · confidence"]],"ir-evidence":[["Acquisition record","Source system","→","Время · оператор · инструмент · состояние"],["Preservation","Evidence copy","→","Минимизация изменений · журнал действий"],["Hash verification","Verified copy","→","SHA-256 · acquisition notes · custody"],["Analysis workspace","Analyst","→","Артефакты · воспроизводимость · ограничения"]],"ir-reporting":[["UTC timeline","Evidence references","→","Event time · ingest time · source links"],["Impact assessment","Affected assets","→","Systems · data · identities · services"],["Findings","Analysis","→","Confirmed facts · alternatives · confidence"],["Action register","Owners","→","Due date · retest · residual risk"]]});
 Object.assign(diagrams, {"soc-workflow":[["Источник обнаружения","SOC analyst","→","Alert ID · исходное событие · правило"],["Аналитик","Контекст","→","Актив · identity · baseline · change window"],["Контекст","Case record","→","Факты · гипотезы · пробелы · confidence"],["Case record","Владелец решения","→","Закрыть · продолжить анализ · эскалировать"]],"soc-telemetry-logs":[["Endpoint / identity","Collector","→","События и исходные timestamps"],["Collector","SIEM pipeline","→","Transport · ingest lag · dropped events"],["SIEM pipeline","Normalized event","→","Parsing · schema · asset/account mapping"],["Normalized event","Analyst","→","Проверка coverage · retention · ограничения"]],"soc-siem-search":[["Исходные источники","Ingestion","→","Event time · source · asset identity"],["Ingestion","Parser","→","Поля · типы · нормализация · ingest time"],["Parser","Correlation query","→","Session · account · host · process · time window"],["Correlation query","Analyst","→","Исходные записи · baseline · confidence"]],"ir-evidence":[["Source system","Acquisition","→","Время · оператор · инструмент · состояние"],["Acquisition","Evidence copy","→","Минимизация изменений · журнал действий"],["Evidence copy","Integrity check","→","SHA-256 · acquisition notes · custody"],["Verified copy","Analysis","→","Артефакты · воспроизводимость · ограничения"]],"ir-reporting":[["Evidence references","Timeline","→","UTC · event time · ingest time"],["Timeline","Analysis","→","Подтверждённые факты · альтернативы"],["Analysis","Finding","→","Impact · confidence · evidence gaps"],["Finding","Action plan","→","Owner · due date · retest · residual risk"]],"ir-containment-recovery":[["Incident scope","Decision","→","Продолжается ли ущерб?"],["Decision","Containment","→","Пропорциональная изоляция · полномочия"],["Containment","Eradication","→","Сохранить evidence · устранить root cause"],["Trusted state","Recovery","→","Проверка целостности · мониторинг"]]});

 Object.assign(diagrams, {"soc-workflow":[["SIEM alert","SOC analyst","→","Alert intake · исходное событие · правило"],["SOC analyst","Triage","→","Проверка актива · identity · baseline · change window"],["Triage","Case scope","→","Факты · гипотезы · пробелы · confidence"],["Case scope","Escalate","→","Закрыть с основанием или передать по процедуре"]],"soc-telemetry-logs":[["Telemetry event","Endpoint / identity","→","Исходные timestamps и event fields"],["Endpoint / identity","Collector","→","Agent health · transport · ingest lag"],["Collector","Normalized event","→","Parsing · schema · asset/account mapping"],["Normalized event","SIEM storage","→","Retention · access control · source coverage"]],"soc-siem-search":[["SIEM ingestion","Исходные источники","→","Event time · source · asset identity"],["Parser","Normalized fields","→","Типы · нормализация · ingest time"],["Correlation query","Связанные события","→","Session · account · host · process · time window"],["Triage decision","Analyst","→","Исходные записи · baseline · confidence"]],"ir-evidence":[["Acquisition record","Source system","→","Время · оператор · инструмент · состояние"],["Preservation","Evidence copy","→","Минимизация изменений · журнал действий"],["Hash verification","Verified copy","→","SHA-256 · acquisition notes · custody"],["Analysis workspace","Analyst","→","Артефакты · воспроизводимость · ограничения"]],"ir-reporting":[["UTC timeline","Evidence references","→","Event time · ingest time · source links"],["Impact assessment","Affected assets","→","Systems · data · identities · services"],["Findings","Analysis","→","Confirmed facts · alternatives · confidence"],["Action register","Owners","→","Due date · retest · residual risk"]]});
 for(const [lessonId,steps] of Object.entries(maps)){
  const original=window.CA_DEEP_THEORY&&window.CA_DEEP_THEORY[lessonId]; if(!original||!Array.isArray(steps)||steps.length!==4)continue;
  const diagram=diagrams[lessonId];
  const decision=decisionDiagrams[lessonId];
  const decisionHtml=decision?'<div class="learning-decision-diagram" aria-hidden="true"><div class="learning-decision-node active" data-diagram-step="0"><span>ВОПРОС / УСЛОВИЕ</span><strong>'+escapeHTML(decision.question)+'</strong></div><div class="learning-decision-branches" data-diagram-step="1"><div class="learning-decision-branch yes"><span>ДА</span><strong>'+escapeHTML(decision.yes)+'</strong></div><div class="learning-decision-branch no"><span>НЕТ</span><strong>'+escapeHTML(decision.no)+'</strong></div></div><div class="learning-decision-node" data-diagram-step="2"><span>СЛЕДУЮЩАЯ ПРОВЕРКА</span><strong>'+escapeHTML(decision.next)+'</strong></div><div class="learning-decision-node outcome" data-diagram-step="3"><span>РЕЗУЛЬТАТ</span><strong>'+escapeHTML(decision.outcome)+'</strong></div></div>':'';
  const diagramHtml=decisionHtml||(diagram?'<div class="learning-flow-diagram" aria-hidden="true">'+diagram.map((row,index)=>'<div class="learning-flow-row '+(index===0?'active':'')+'" data-diagram-step="'+index+'"><span class="learning-flow-actor">'+escapeHTML(row[0])+'</span><span class="learning-flow-arrow">'+escapeHTML(row[2])+'</span><span class="learning-flow-actor">'+escapeHTML(row[1])+'</span><strong class="learning-flow-message">'+escapeHTML(row[3])+'</strong></div>').join('')+'</div>':'');
  const stepCount=steps.length;if(!stepCount)continue;
  const html='<section class="learning-map learning-map-curated" role="group" aria-label="Интерактивная схема урока"><div class="learning-map-head"><span>INTERACTIVE PROCESS MAP</span><strong class="learning-map-counter" aria-live="polite">Шаг 1 из '+stepCount+'</strong></div><div class="learning-map-progress" role="progressbar" aria-label="Прогресс по схеме" aria-valuemin="1" aria-valuemax="'+stepCount+'" aria-valuenow="1"><span style="width="'+(100/stepCount)+'%"></span></div>'+diagramHtml+'<div class="learning-stage-list" role="group" aria-label="Этапы процесса">'+steps.map((step,index)=>'<button type="button" class="learning-stage '+(index===0?'active':'')+'" data-learning-step="'+index+'" data-step-label="'+escapeHTML(step[0])+'" data-step-detail="'+escapeHTML(step[1])+'" aria-pressed="'+(index===0?'true':'false')+'" aria-current="'+(index===0?'step':'false')+'"><span>'+(index+1)+'</span><strong>'+escapeHTML(step[0])+'</strong><small>'+escapeHTML(step[1])+'</small></button>').join('')+'</div><div class="learning-map-nav" role="group" aria-label="Навигация по шагам"><button type="button" data-learning-nav="prev" aria-label="Предыдущий шаг" disabled>← Предыдущий шаг</button><button type="button" data-learning-nav="next" aria-label="Следующий шаг">Следующий шаг →</button></div><div class="learning-step-detail" aria-live="polite"><strong>1 · '+escapeHTML(steps[0][0])+'</strong><p>'+escapeHTML(steps[0][1])+'</p></div></section>';
  const existingMap=/<section class="learning-map[\s\S]*?<\/section>/.test(original);
  if(existingMap)window.CA_DEEP_THEORY[lessonId]=original.replace(/<section class="learning-map[\s\S]*?<\/section>/,html);
  else{const close=original.lastIndexOf("</section>");window.CA_DEEP_THEORY[lessonId]=close>=0?original.slice(0,close)+html+original.slice(close):original+html;}
 }
 window.CA_VISUAL_MAPS_CURATED=Object.keys(maps);

})();