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
    "IPv4 и префикс",
    "32-битный адрес рассматривается вместе с маской или CIDR-префиксом."
  ],
  [
    "Проверка локальной сети",
    "Хост применяет маску, чтобы определить, находится ли назначение в on-link подсети."
  ],
  [
    "Поиск маршрута",
    "Выбирается наиболее специфичный маршрут; при отсутствии более точного используется default route."
  ],
  [
    "Следующий узел",
    "Для удалённого назначения пакет отправляется next hop через выбранный интерфейс."
  ]
],
  "subnet-cidr": [
  [
    "CIDR-префикс",
    "Число после косой черты задаёт количество сетевых битов IPv4."
  ],
  [
    "Маска подсети",
    "Префикс переводится в маску с непрерывными единицами слева."
  ],
  [
    "Границы сети",
    "Побитовая операция IP AND mask даёт network address; host bits определяют диапазон."
  ],
  [
    "Ёмкость и исключения",
    "Проверь broadcast, допустимые адреса хостов и особые случаи /31 и /32."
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
    "Link state",
    "Network namespace · Interface inventory · Inspect carrier, UP/LOWER_UP, MTU and RX/TX errors and drops."
  ],
  [
    "IP configuration",
    "Read IPv4/IPv6 addresses, prefixes and source address candidates."
  ],
  [
    "Routing table",
    "Check connected routes, policy rules and selected route."
  ],
  [
    "Next hop",
    "Resolve ARP/NDP and verify actual egress interface and namespace."
  ]
],
  "lnet-route": [
  [
    "Destination",
    "Identify destination prefix and packet selectors; inspect ip rule."
  ],
  [
    "Longest prefix match",
    "Таблица выбирает наиболее специфичный маршрут; compare metric for equivalent prefixes."
  ],
  [
    "Next hop",
    "Определяется gateway или on-link доставка; resolve ARP/NDP."
  ],
  [
    "Egress",
    "Пакет отправляется через выбранный интерфейс; verify fwmark, policy table and ip rule."
  ]
],
  "lnet-dns": [
  [
    "Resolver config",
    "NSS / resolver API · Inspect NSS order, hosts file, search domains and local cache."
  ],
  [
    "Query",
    "Per-link DNS policy · Compare system resolver query, split DNS selection and direct resolver requests."
  ],
  [
    "Response",
    "Read A/AAAA/MX, response code, TTL and transport; distinguish timeout from negative response."
  ],
  [
    "Application",
    "Compare getent, resolvectl, dig and browser DoH path."
  ]
],
  "lnet-connectivity": [
  [
    "Default gateway",
    "Neighbor / gateway · Validate local link, IP prefix and neighbor state."
  ],
  [
    "Remote network",
    "Check route, next hop and IPv4/IPv6 path separately."
  ],
  [
    "DNS resolver",
    "Separate name-resolution result from IP reachability."
  ],
  [
    "Service port",
    "TCP / UDP · Test transport separately from curl/TLS/HTTP application response."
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
    "Identify journal, auditd, SSH, sudo, systemd and remote telemetry sources"
  ],
  [
    "Context filter",
    "Record unit, UID, PID, boot ID, timezone, time range and retention boundaries"
  ],
  [
    "Timeline and correlation",
    "Normalize clock skew and correlate identity, process, service and network activity"
  ],
  [
    "Triage evidence",
    "Preserve original data, acquisition context, source limitations, hash and custody"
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
  "win-active-directory": [["Identity objects","AD DS directory objects carry objectSID, distinguishedName, UPN and group attributes; display name is not a stable security identity."],["Domain controller","DC Locator discovers directory services through DNS SRV; validate DNS, secure channel, DC availability and replication health."],["Kerberos","Correlate Kerberos ticket flow, TGT/TGS, SPN, service account, encryption type and events 4768/4769 with replication context."],["Policy and audit","Check GPO link, inheritance, security/WMI filtering, resultant policy and audit events."]],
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
    "Alert intake and source validation",
    "Record alert ID, source, event time, ingest time, parser status and source coverage before interpreting the signal."
  ],
  [
    "Triage and prioritization",
    "Assess asset criticality, identity privilege, behavior deviation, potential impact and evidence confidence separately."
  ],
  [
    "Case scope and hypotheses",
    "Pivot across account, host, process and network; record supporting evidence, alternatives, gaps and exact search queries."
  ],
  [
    "Escalation or closure",
    "Hand off reproducible findings and unanswered questions, or close with a documented evidence-based rationale."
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
    "Define a falsifiable question, affected scope and observations that could support or disconfirm the hypothesis."
  ],
  [
    "Acquire and preserve",
    "Record evidence ID, source, acquisition method, hash, provenance, chain of custody and verified copy."
  ],
  [
    "Correlate and test",
    "Normalize event time, preserve raw timestamps, compare independent sources and test benign alternatives."
  ],
  [
    "Conclusion and limits",
    "Separate fact, inference and hypothesis; test альтернативные объяснения, state уровень уверенности, missing evidence and unresolved scope."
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
 Object.assign(maps,{"win-architecture":[["Firmware","UEFI initializes hardware and validates boot policy."],["Boot manager","Windows Boot Manager selects the OS loader."],["Kernel and drivers","The loader starts the kernel and boot-start drivers."],["Logon","Session manager and authentication services establish the user session."]],"win-identity-acl":[["Security principal","A user or group is represented by a stable SID; resolve the actual principal and avoid relying on display name."],["Access token","Inspect the process token: user SID, enabled and deny-only group SIDs, privileges, integrity level, elevation and impersonation context."],["ACL evaluation","Evaluate the requested access mask against the security descriptor DACL and ACE entries; check trustee SID, allow/deny type, order, inheritance and object-specific rights."],["Access decision","For SMB, evaluate share permissions and NTFS DACL together; preserve the original token and object evidence before proposing a minimal permission change."]],"win-process-services":[["Service Control Manager","Identify service registration and configuration: service name, ImagePath, start type and dependencies."],["Service state","Separate configured state from actual execution; preserve transitions, timestamps and SCM events."],["Service identity","Inspect StartName, service SID, token privileges, binary path, signature, hash and file ACL."],["Event telemetry","Correlate 7045/4697, 4688/Sysmon 1, task and registry changes with EDR and deployment records."]],"win-event-logs":[["Event provider","Identify provider and channel; the same Event ID can mean different things under different providers."],["Event record","Preserve raw XML fields: EventRecordID, TimeCreated, Computer, EventData and provider metadata."],["Event channel","Check audit policy, retention, filtering, forwarding health and event/ingest time."],["Timeline","Correlate host, SID, Logon ID, ProcessGuid, process ancestry and independent telemetry; document gaps."]],"win-kerberos":[["AS exchange","Клиент проходит начальную аутентификацию у KDC; при успехе получает TGT и session key material."],["TGT","TGT — Ticket Granting Ticket; клиент использует его для запроса TGS service ticket, не предъявляя TGT целевому приложению."],["TGS exchange","Проверь target SPN, владельца service account, encryption type и контекст запроса service ticket."],["Service authentication","Сервис проверяет ticket и authenticator; затем отдельно принимает Authorization decision и применяет resource policy."]],"win-group-policy":[["GPO creation","Policy settings are stored in a Group Policy Object."],["Link and scope","GPO is linked to a site, domain or OU."],["Filtering","Security/WMI filtering determines applicability."],["Processing","Client processes applicable policy and records diagnostics."]],"script-powershell":[["Command discovery","PowerShell resolves cmdlet, function, alias or executable."],["Object pipeline","Commands pass structured .NET objects through the pipeline."],["Filter and select","Where-Object filters; Select-Object shapes output."],["Safe output","Format or export only after inspecting object properties."]],"script-python-security":[["Input boundary","Validate type, size, encoding and allowed values."],["Transformation","Use pathlib, json and explicit data structures."],["External process","Use subprocess argument arrays and avoid shell interpolation."],["Error and secret handling","Catch expected errors and never print credentials or tokens."]],"script-git-api":[["Working tree","Git tracks changes in the working directory."],["Stage and commit","Index selects changes for a recorded commit."],["HTTP request","Client sends method, URL, headers and optional body."],["JSON response","Parse structured data and check status/error fields."]],"soc-telemetry-logs":[["Event source","Endpoint, identity or network component generates telemetry."],["Collection","Agent or forwarder transports events to a collector."],["Normalization","Parser maps fields into a consistent schema."],["Retention and access","Storage, time sync and access controls preserve investigation value."]],"soc-siem-search":[
  [
    "Ingestion and provenance",
    "Preserve raw event, source identity, event timestamp, ingest timestamp and collector health."
  ],
  [
    "Parsing and normalization",
    "Validate field mapping, data types, timezone, schema version and missing-field behavior."
  ],
  [
    "Correlation and pivots",
    "Join on stable session/process/device identifiers where possible; treat shared IP and time proximity as weak links."
  ],
  [
    "Validation and triage",
    "Inspect raw events, test benign lookalikes, document false positives, data gaps and rule version."
  ]
],"soc-attack-detection":[
  [
    "Behavior hypothesis",
    "Describe actor, action, object and context; ATT&CK mapping classifies behavior but does not prove malicious intent."
  ],
  [
    "Telemetry and context",
    "Specify event sources, fields, coverage, retention and expected benign lookalikes."
  ],
  [
    "Detection logic",
    "Correlate process lineage, identity, file and network context with bounded time windows."
  ],
  [
    "Validation and tuning",
    "Test synthetic and benign cases, measure false positives/negatives and document blind spots."
  ]
],"ir-containment-recovery":[
  [
    "Incident scope and decision",
    "Assess active threat, affected assets, safety/business impact, volatile evidence and response authority."
  ],
  [
    "Containment and preservation",
    "Choose proportionate isolation, record approval and verify actual effect while preserving evidence where safe."
  ],
  [
    "Eradication and recovery gates",
    "Address initial access, persistence and exposed credentials; validate trusted backup, integrity and service controls."
  ],
  [
    "Recovery and residual risk",
    "Monitor for recurrence, confirm acceptance criteria and assign owner to unresolved risk."
  ]
],"ir-evidence":[
  [
    "Evidence identification",
    "Assign evidence ID and record source asset, owner, collector, collection time and timezone."
  ],
  [
    "Acquisition and scope",
    "Record tool/version, method, selected range, errors, format, size and volatile-state limitations."
  ],
  [
    "Integrity and custody",
    "Hash the exact acquired object, record every transfer and preserve the original in controlled storage."
  ],
  [
    "Reproducible analysis",
    "Work from verified copies and link each claim to evidence ID, extraction method and limitation."
  ]
],"ir-reporting":[
  [
    "Timeline and evidence references",
    "Retain raw event time and ingest time, normalize with clock context and link source evidence."
  ],
  [
    "Impact and scope",
    "Separate confirmed affected assets, identities and services from suspected exposure."
  ],
  [
    "Findings and confidence",
    "State claim, support, contradictions, alternatives, limitations and confidence rationale."
  ],
  [
    "Action register and review",
    "Assign owner, deadline, measurable acceptance test, retest result and residual risk."
  ]
],"web-http-architecture":[["Client request","Browser sends method, target, headers and optional body."],["Name and transport","DNS resolves the host; TCP establishes transport; TLS protects the channel."],["HTTP edge","Reverse proxy routes the request and applies trusted edge policy."],["Application response","Backend returns status, headers and body; request ID links logs."]],"web-sessions-auth":[["Authenticate","Verify credentials and required MFA; do not reuse an anonymous session ID."],["Rotate session","Create a new high-entropy ID after login or privilege change."],["Cookie controls","Set Secure, HttpOnly and context-appropriate SameSite attributes."],["Revoke and authorize","Invalidate server-side session and check permissions on every protected action."]],"web-owasp-injection":[["Untrusted source","Identify input from path, query, header, body or stored data."],["Interpreter sink","Determine SQL, HTML, shell, URL or filesystem context."],["Contextual control","Parameterize SQL; encode output; avoid shell; constrain destinations."],["Regression evidence","Test the local case and confirm the unsafe interpretation no longer occurs."]],"dfir-filesystems":[["Filesystem metadata","Record original timestamp fields, file identifiers, ownership and permissions without collapsing distinct time sources."],["Artifact context","Correlate path and metadata with user, process, host, logon session and acquisition context."],["Normalized timeline","Preserve raw timestamps, normalize UTC and document timezone, clock skew and parser limits."],["Corroboration","Compare independent logs and artifacts; document gaps before asserting chronology."]],"dfir-disk-images":[["Acquisition","Create a forensic image using a documented process."],["Integrity check","Hash source and image; record tool and acquisition details."],["Read-only analysis","Mount or inspect a working copy without altering the source."],["Findings","Record paths, offsets, timestamps and interpretation limits."]],"dfir-memory-network":[["Volatile state","Record OS build, acquisition time, tool version, parameters and volatile-state limitations under authorization."],["Artifact extraction","Correlate PID and process creation time with image, parent, user context, socket and memory structures."],["Correlation","Account for NAT, proxy, VPN, DNS, packet loss and endpoint telemetry before linking internal host to external peer."],["Confidence","Document acquisition coverage, parser limits, missing telemetry and competing explanations."]],"cloud-network-logging":[["Network boundary","Define non-overlapping VPC/VNet CIDR ranges and subnet boundaries."],["Route and connectivity","Trace route-table selection, next hop, gateways, peering and the return route."],["Traffic enforcement","Check stateful security-group and stateless network-ACL behavior at provider-specific boundaries."],["Telemetry and detection","Correlate flow, control-plane and workload logs with identity and configuration changes; verify coverage."]]});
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
    "Socket API",
    "Create endpoint inside the process network namespace."
  ],
  [
    "Kernel socket table",
    "Inspect bind/connect local and peer addresses."
  ],
  [
    "Connection state",
    "Track LISTEN, SYN-SENT, ESTAB and CLOSE-WAIT."
  ],
  [
    "ss inspection",
    "Bind address · Inspect process, namespace and published port reachability."
  ]
],
  "lnet-path": [
  [
    "First-hop gateway",
    "Resolve route and next hop; identify egress interface; capture with tcpdump."
  ],
  [
    "Transit router",
    "Forward packet; TTL/Hop Limit and ICMP policy affect probes."
  ],
  [
    "Destination network",
    "Compare capture points, asymmetric return path, PMTU and packet drops."
  ],
  [
    "Application service",
    "Correlate tcpdump with endpoint and application telemetry."
  ]
],
  "lnet-http": [
  [
    "Name and route",
    "Compare resolver result, IPv4/IPv6 and selected endpoint."
  ],
  [
    "TCP/TLS",
    "Check SNI, SAN, chain, ALPN and hostname validation."
  ],
  [
    "HTTP request",
    "Preserve Host/:authority, method, redirects and request ID."
  ],
  [
    "Response analysis",
    "Inspect status and upstream timing; redact sensitive headers."
  ]
],
  "lnet-troubleshoot": [
  [
    "valid IP and route",
    "Testable hypothesis · Define scope and falsifying evidence."
  ],
  [
    "Test gateway",
    "Capture baseline: namespace, link, neighbor and route."
  ],
  [
    "Resolve DNS",
    "Compare resolver, transport, TLS and application evidence."
  ],
  [
    "failing layer",
    "Change one variable, verify, document rollback and Conclusion and confidence."
  ]
],
  "nsec-basics": [
    [
      "Asset",
      "Определить защищаемые системы и данные."
    ],
    [
      "Угроза",
      "Описать источник угрозы и возможное действие."
    ],
    [
      "Меры защиты",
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
    "Определи asset, system role, trust boundary, users и impact; WSL host отдельно от Linux guest."
  ],
  [
    "Least privilege",
    "Сопоставь UID/GID, service identities, capabilities и минимальные administrative rights."
  ],
  [
    "Read before change",
    "Собери baseline, изучи dependencies и security policy; оцени risk, approval и rollback."
  ],
  [
    "Verify outcome",
    "Повтори исходный тест, проверь side effects, logs и зафиксируй evidence и confidence."
  ]
],
  "lsec-users": [
  [
    "Account identity",
    "NSS lookup: passwd/group sources → UID, primary GID и account attributes."
  ],
  [
    "Groups",
    "Проверь supplementary groups и credentials действующего процесса; новые group memberships требуют обновления сессии."
  ],
  [
    "Authentication",
    "PAM modules оценивают authentication, account и session policy; проверь разрешённые logs."
  ],
  [
    "Authorization",
    "Process credentials, file permissions, capabilities и service identity ограничивают действия."
  ]
],
  "lsec-sudo": [
  [
    "Privileged identity",
    "Review UID/GID, privileged groups, sudoers policy and unexpected capabilities"
  ],
  [
    "sudo policy",
    "Match user, host, runas, exact command, arguments, wildcard and environment filtering"
  ],
  [
    "Privilege transition",
    "Correlate target identity, terminal, process tree and persistence indicators"
  ],
  [
    "Audit and verification",
    "Distinguish privilege opportunity, actual use, demonstrated impact and rollback"
  ]
],
  "lsec-updates": [
  [
    "Advisory",
    "Сопоставь CVE/USN с Ubuntu release, source package и supported status."
  ],
  [
    "Package mapping",
    "Проверь APT candidate, Signed-By trust, origin, revision и backport changelog."
  ],
  [
    "Change window",
    "Оцени dependencies, backup, reboot/restart requirements, staging и rollback."
  ],
  [
    "Verify",
    "Проверь установленную версию, running process, service health и remediation evidence."
  ]
]
});

 Object.assign(maps,{
  "intro": [
    [
      "Актив и границы",
      "Определить, какие данные, устройства и сервисы входят в защищаемую среду."
    ],
    [
      "Угроза",
      "Рассмотреть источник угрозы, его возможности и намерение."
    ],
    [
      "Меры защиты",
      "Выбрать организационные и технические меры защиты."
    ],
    [
      "Проверка эффективности",
      "Проверить, действительно ли контроль снижает риск и сохраняет CIA."
    ]
  ],
  "computer": [
    [
      "Ввод данных и инструкции",
      "Программа получает данные и инструкции, которые должны быть обработаны."
    ],
    [
      "Выполнение на CPU",
      "Управляющий блок декодирует инструкции, исполнительные блоки выполняют операции."
    ],
    [
      "Иерархия памяти",
      "Регистры, кэш и RAM обеспечивают доступ к данным с разной задержкой."
    ],
    [
      "Вывод и сохранение",
      "Результат передаётся устройствам вывода или сохраняется в долговременном хранилище."
    ]
  ],
  "os": [
    [
      "Запрос приложения",
      "Приложение обращается к ОС через системный вызов или API."
    ],
    [
      "Контроль ядра",
      "Ядро проверяет контекст и предоставляет контролируемый доступ к ресурсам."
    ],
    [
      "Распределение ресурсов",
      "ОС распределяет CPU time, память, файловый и сетевой доступ."
    ],
    [
      "Изоляция и аудит",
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
    "Формирование кадра",
    "Ethernet указывает MAC-адрес источника и назначения; EtherType обозначает тип полезной нагрузки."
  ],
  [
    "Обучение коммутатора",
    "Коммутатор изучает source MAC по входному порту и VLAN."
  ],
  [
    "Решение о пересылке",
    "По destination MAC выбирается порт: known unicast пересылается адресно; неизвестный unicast flood-ится в том же VLAN."
  ],
  [
    "Доставка и обновление",
    "Кадр передаётся по выбранному пути; динамическая MAC-запись может стареть и обновляться."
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
    "Процесс получает UID/GID и supplementary groups; проверь реальный process context."
  ],
  [
    "Mode bits",
    "Owner/group/others и directory execute bit определяют базовый discretionary access."
  ],
  [
    "ACL evaluation",
    "Named ACL entries, mask и default ACL меняют effective access; проверь getfacl."
  ],
  [
    "Least privilege check",
    "Учитывай setuid/setgid/sticky, capabilities, SELinux/AppArmor и mount options."
  ]
],
  "lsec-services": [
  [
    "Unit and persistence inventory",
    "Inspect systemd units, socket activation, timers, cron jobs and startup paths"
  ],
  [
    "Service state",
    "Correlate PID/PPID, UID, cgroup, executable path, hash and parent process chain"
  ],
  [
    "Network exposure",
    "Inspect listener bind address, outbound destinations, namespaces and firewall context"
  ],
  [
    "Evidence and change context",
    "Compare baseline, package provenance, deployment records, approved containment and rollback"
  ]
],
  "lsec-ssh": [
  [
    "SSH client",
    "Verify server host key fingerprint through an independent trusted channel"
  ],
  [
    "SSH authentication",
    "Review account, key options, MFA, source address and effective Match policy"
  ],
  [
    "Session correlation",
    "Correlate SSH session, sudo, process lineage, peer host and network telemetry"
  ],
  [
    "Audit and containment",
    "Preserve keys and logs, scope lateral movement and coordinate credential revocation"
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
    "Клиент отправляет DHCPDISCOVER broadcast в своём VLAN; transaction ID связывает обмен, а relay при необходимости пересылает запрос в другую подсеть."
  ],
  [
    "Offer · yiaddr + options",
    "Сервер предлагает адрес, маску, router, DNS и lease time; клиент ещё не обязан использовать предложение до завершения обмена."
  ],
  [
    "Request · option 50/54",
    "Клиент выбирает сервер и предложенный IPv4 через requested IP и server identifier; relay context помогает выбрать корректный scope."
  ],
  [
    "ACK · lease active",
    "DHCPACK подтверждает параметры и срок аренды; затем клиент отслеживает T1 renewal, T2 rebinding и expiry, после которого нельзя продолжать использовать адрес без продления."
  ]
],
  "arp": [
  [
    "Выбор next hop",
    "По таблице маршрутов хост определяет: искать MAC адресата в локальной сети или MAC шлюза."
  ],
  [
    "ARP Request · broadcast",
    "В пределах VLAN отправляется запрос: кто использует указанный IPv4-адрес?"
  ],
  [
    "ARP Reply · mapping",
    "Узел сообщает соответствие IPv4 и MAC; ответ обычно направляется инициатору."
  ],
  [
    "Neighbor cache",
    "Соседская запись ограничена по времени и состоянию; неожиданные изменения требуют проверки контекста."
  ]
],
  "dns": [
  [
    "Stub resolver · NSS + cache",
    "Application использует системный NSS/resolver path; hosts, local cache и search suffix могут изменить результат до внешнего DNS query."
  ],
  [
    "Recursive resolver · cache miss",
    "Resolver проверяет cache, затем выполняет итеративный поиск root → TLD → authoritative и соблюдает delegation/TTL."
  ],
  [
    "Authoritative RRset · response code",
    "Авторитетная зона возвращает RRset и TTL; различай NXDOMAIN (имя отсутствует) и NODATA (нет запрошенного типа)."
  ],
  [
    "Validation · cache result",
    "Validating recursive resolver проверяет DNSSEC chain; bogus может дать SERVFAIL. Negative answers также кэшируются."
  ]
],
  "nat-routing": [
  [
    "Route lookup",
    "Longest-prefix match и metric выбирают egress interface и next hop; проверь реальный путь пакета."
  ],
  [
    "Conntrack state",
    "Stateful gateway создаёт conntrack entry по protocol и source/destination address+port; запись имеет timeout."
  ],
  [
    "SNAT/PAT mapping",
    "Для исходящего потока меняется source address и, при PAT, source port; сохраняется обратное соответствие."
  ],
  [
    "Reverse translation",
    "Ответ сопоставляется с conntrack entry и переводится обратно к внутреннему адресу; асимметричный путь может нарушить state tracking."
  ]
],
  "tcp-udp-ports": [
  [
    "Transport choice",
    "Choose TCP for a reliable ordered byte stream or UDP for independent datagrams; TCP stream vs UDP datagram — разные модели передачи."
  ],
  [
    "TCP connection path",
    "TCP uses SYN, SYN-ACK and ACK to establish connection state before application data; handshake не аутентифицирует пользователя."
  ],
  [
    "UDP datagram path",
    "Independent UDP path: no handshake or delivery guarantee. UDP не подтверждает доставку и не гарантирует порядок датаграмм."
  ],
  [
    "Socket delivery and teardown",
    "ОС demultiplexes data to sockets by protocol and port; TCP uses FIN/ACK or RST for teardown."
  ]
],
  "http-tls": [
  [
    "Transport setup",
    "DNS lookup chooses A/AAAA endpoint. HTTP/1.1 and HTTP/2 usually use TCP; HTTP/3 uses QUIC over UDP."
  ],
  [
    "TLS handshake",
    "TLS 1.3 handshake negotiates keys and ALPN (h2/http/1.1); QUIC integrates TLS for HTTP/3."
  ],
  [
    "Certificate validation",
    "Check SNI, trust chain, SAN/hostname, validity period and trust store; a valid signature without hostname match is insufficient."
  ],
  [
    "HTTP exchange",
    "Inspect Host/:authority, method, status, redirects, request ID and proxy/CDN upstream; TLS to edge does not prove origin health."
  ]
]
});
 const escapeHTML=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 Object.assign(maps, {"soc-workflow":[["Alert intake","Alert поступает из detection source; зафиксируй ID, правило, время и исходную запись."],["Triage","Проверь приоритет, актив, владельца, identity, baseline и легитимное объяснение."],["Scope","Свяжи identities, assets и независимые события; отметь пробелы телеметрии и confidence."],["Escalation","Закрой с основанием или передай по утверждённой процедуре с конкретным вопросом."]],"soc-telemetry-logs":[["Источник","Определи endpoint, identity, сеть или приложение; зафиксируй канал и конфигурацию аудита."],["Доставка","Проверь heartbeat, ingest lag, dropped events, retention и синхронизацию времени."],["Качество полей","Сверь timestamp, asset ID, account/SID, process и network fields с исходной записью."],["Ограничения","Зафиксируй пробелы видимости; отсутствие события не приравнивай к отсутствию активности."]],"soc-siem-search":[["Вопрос и диапазон","Сформулируй гипотезу, выбери UTC-интервал, актив и исходные типы событий."],["Проверка данных","Проверь parsing, event time, ingest time, полноту полей и задержки источников."],["Корреляция","Свяжи события по устойчивым identity/asset/session/process keys и проверь исходные записи."],["Вывод","Сравни baseline и альтернативы; запиши подтверждённое, неизвестное и confidence."]],"ir-evidence":[["Identify source","Установи acquisition context: актив, артефакт, владельца и риск потери данных."],["Preserve","Сохрани original evidence по утверждённой процедуре и задокументируй действия."],["Integrity","Рассчитай cryptographic hashes и сохрани acquisition notes и chain-of-custody records."],["Analyze copy","Работай с verified copies, ссылайся на артефакты и отделяй факт от интерпретации."]],"ir-reporting":[["Хронология","Нормализуй время к UTC, сохрани event/ingest timestamps и ссылки на источники."],["Влияние","Определи затронутые активы, данные, identities и бизнес-сервисы."],["Обоснованные выводы","Раздели факты, гипотезы, альтернативы, confidence и ограничения телеметрии."],["Действия","Назначь владельцев, сроки, критерии повторной проверки и остаточные риски."]],"ir-containment-recovery":[["Оценить продолжающийся ущерб","Проверь активность, критичность системы, scope и доступные полномочия."],["Локализовать пропорционально","Выбери изоляцию или отзыв доступа с учётом влияния и volatile evidence."],["Устранить первопричину","Сохрани необходимые артефакты, устрани persistence и исправь исходный путь."],["Восстановить и наблюдать","Проверь trusted state, credentials, telemetry, повторные признаки и остаточный риск."]]});
 const decisionDiagrams={
  "network-diagnostics":{question:"Link is UP?",yes:"Check address, prefix and gateway",no:"Check cable, radio and AP association",next:"Test DNS and route separately",outcome:"Then verify service port, TLS and application"},
  "vuln-validation":{question:"Is the exact build affected?",yes:"Check safe validation path",no:"Check backport and applicability evidence",next:"Record method, source and confidence",outcome:"Confirmed · false positive · needs review"},
  "web-api-security":{question:"Is the token valid?",yes:"Check function-level permission",no:"Reject authentication with 401",next:"Check object, tenant and field access",outcome:"Allow minimum data or deny with audit"},
  "nsec-dns":{question:"Is the answer DNSSEC signed?",yes:"Validate chain of trust and signatures",no:"Apply resolver policy; do not claim DNSSEC validation",next:"Classify secure, insecure or bogus",outcome:"Monitor SERVFAIL, NXDOMAIN and anomalies"},
  "ir-containment-recovery":{question:"Is active harm continuing?",yes:"Contain proportionately and preserve evidence",no:"Preserve volatile data and scope first",next:"Remove root cause after evidence needs are met",outcome:"Restore trusted state and monitor recurrence"},
  "lnet-troubleshoot":{question:"Does the host have a valid IP and route?",yes:"Test gateway and destination path",no:"Check DHCP, interface and prefix",next:"Resolve DNS, then test the service port",outcome:"Pinpoint the failing layer from evidence"},
  "vuln-recon":{question:"Is the target explicitly in scope?",yes:"Use only approved discovery methods",no:"Stop and obtain written authorization",next:"Record asset, method, time and evidence",outcome:"Keep findings inside the approved scope"},
  "soc-attack-detection":{question:"Do independent telemetry sources support the alert?",yes:"Correlate identity, host and network events",no:"Collect context and compare with baseline",next:"Test benign explanations and detection quality",outcome:"Escalate only with evidence and confidence"},
  "win-identity-acl":{question:"Does the access token contain the required SID?",yes:"Evaluate requested access against the DACL",no:"Check group membership and token refresh",next:"Check token membership and group SID attributes first; then evaluate the requested access mask against DACL ACE order, deny/allow type, inheritance and object-specific rights. For SMB, inspect share permissions separately.",outcome:"Explain the effective access decision from the original evidence; change only the minimum approved permission."},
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
 "intro":[
  ["Активы","Сценарий угрозы","→","Что ценного может пострадать и какое событие возможно"],
  ["Угроза","Уязвимость","→","Угроза использует слабое место или недостаток контроля"],
  ["Риск-сценарий","Меры защиты","→","Оценить вероятность и impact; выбрать соразмерные меры"],
  ["Контроль","Остаточный риск","→","Проверить эффективность и решить, что остаётся принять или снизить"]
 ],
 "computer":[
  ["SSD / HDD","RAM","→","Код и данные загружаются из постоянного хранилища в оперативную память"],
  ["RAM / Cache","CPU","→","Процессор получает инструкции и рабочие данные из иерархии памяти"],
  ["CPU","GPU / NIC / I/O","→","Вычисления взаимодействуют с графикой, сетью и периферией"],
  ["ОС и драйверы","Аппаратные ресурсы","→","Ядро и драйверы контролируют доступ и изоляцию"]
 ],
 "os":[
  ["Приложение","System call / API","→","Приложение запрашивает операцию у ОС"],
  ["Ядро","Проверка контекста","→","Проверяются права, параметры и допустимость операции"],
  ["Планировщик и менеджеры","CPU / RAM / Files / Network","→","ОС распределяет ресурсы и предоставляет системные сервисы"],
  ["Журналы и политики","Аудит и изоляция","→","Доступ ограничивается, а действия оставляют проверяемые следы"]
 ],"dhcp":[
  [
    "DHCP client",
    "Local VLAN / relay",
    "→",
    "DHCPDISCOVER · UDP 68→67 · broadcast"
  ],
  [
    "Relay agent",
    "DHCP server",
    "→",
    "giaddr + optional Option 82 · select client scope"
  ],
  [
    "DHCP server",
    "DHCP client",
    "→",
    "DHCPOFFER then DHCPREQUEST · options 50/54"
  ],
  [
    "DHCPACK",
    "Lease lifecycle",
    "→",
    "T1 renewal · T2 rebinding · lease expiry"
  ]
],"arp":[["Хост","Таблица маршрутов","→","Определить локальный адрес назначения или удалённый next hop"],["Хост","Ethernet broadcast ff:ff:ff:ff:ff:ff","→","ARP Request с EtherType 0x0806 спрашивает, кто использует нужный IPv4"],["Узел с нужным IP","Хост-инициатор","→","ARP Reply обычно сообщает MAC-адрес unicast-ответом"],["Хост","Neighbor cache","→","Сохранить временное соответствие IPv4 → MAC и отслеживать его состояние"]],"dns":[
  [
    "Application",
    "System resolver / NSS",
    "→",
    "Query path · hosts, local cache and configured resolver"
  ],
  [
    "Stub resolver",
    "Recursive resolver",
    "→",
    "Cache miss · recursive query to selected resolver"
  ],
  [
    "Recursive resolver",
    "Root → TLD → Authoritative",
    "→",
    "Iterative referrals · RRset lookup and TTL"
  ],
  [
    "Recursive resolver",
    "Client application",
    "→",
    "Response code + TTL · DNSSEC validation depends on resolver policy"
  ]
],"nat-routing":[
  [
    "Client",
    "Route table",
    "→",
    "Longest-prefix match · select egress and next hop"
  ],
  [
    "NAT gateway",
    "Conntrack table",
    "→",
    "Create flow state · protocol and 5-tuple"
  ],
  [
    "NAT gateway",
    "Public service",
    "→",
    "SNAT/PAT mapping · translated source tuple"
  ],
  [
    "Public service",
    "Internal client",
    "→",
    "Reply matched · reverse translation to original tuple"
  ]
],"tcp-udp-ports":[
  [
    "Client socket",
    "Server listener",
    "→",
    "TCP connection path · SYN"
  ],
  [
    "Server listener",
    "Client socket",
    "→",
    "SYN-ACK · sequence acknowledged · final ACK"
  ],
  [
    "UDP sender",
    "UDP receiver",
    "→",
    "UDP datagram path · no transport handshake"
  ],
  [
    "Kernel socket table",
    "Application",
    "→",
    "Demultiplex by protocol/port · FIN/ACK or RST for TCP"
  ]
],"http-tls":[
  [
    "Application",
    "DNS resolver",
    "→",
    "A/AAAA lookup · resolver view and TTL"
  ],
  [
    "Client",
    "Server endpoint :443",
    "→",
    "TCP or QUIC setup · route and transport"
  ],
  [
    "Client ↔ Server",
    "TLS 1.3 / QUIC",
    "→",
    "TLS ClientHello · SNI + ALPN · certificate chain and SAN validation"
  ],
  [
    "HTTP client",
    "Edge / reverse proxy / origin",
    "→",
    "HTTP exchange · request → status · redirect and upstream correlation"
  ]
],"win-architecture":[["UEFI firmware","Boot Manager","→","Initialize hardware · verify boot policy"],["Boot Manager","OS Loader","→","Select Windows installation and loader"],["OS Loader","Kernel","→","Load kernel and boot-start drivers"],["Kernel","Logon services","→","Initialize session and authentication"]],"win-identity-acl":[["Process context","Access token","→","User SID · group SID · privileges · integrity · impersonation"],["Target object","Security descriptor","→","Owner · DACL · ACE · inheritance · object rights"],["Token + descriptor","Access check","→","Requested access mask · applicable ACE · deny/allow"],["SMB / local object","Effective result","→","Share ACL + NTFS ACL · access denied evidence · evidence-backed access explanation"]],"linux-permissions":[["Process","Kernel credentials","→","UID, GID and supplementary groups"],["Credentials","File inode","→","Owner, group and mode bits"],["Kernel","Access decision","→","Check owner/group/other and ACL"],["Access decision","Process","→","Allow or deny · least privilege"]],"soc-workflow":[
  [
    "SIEM alert",
    "Source validation",
    "→",
    "Raw event · event/ingest time · source coverage"
  ],
  [
    "SOC analyst",
    "Triage",
    "→",
    "Asset criticality · identity privilege · confidence"
  ],
  [
    "Triage",
    "Case scope",
    "→",
    "Account · host · process · network · alternatives"
  ],
  [
    "Case scope",
    "Escalate",
    "→",
    "Reproducible evidence · unknowns · closure rationale"
  ]
],"ir-lifecycle":[
  [
    "IR team",
    "Prepared playbook",
    "→",
    "Roles · authority · contacts · evidence procedures"
  ],
  [
    "Telemetry",
    "Incident analysis",
    "→",
    "Validate sources · hypotheses · scope · severity"
  ],
  [
    "Responder",
    "Contain",
    "→",
    "Proportionate action · approval · evidence preservation"
  ],
  [
    "Recovery owner",
    "Restore",
    "→",
    "Trusted state · acceptance checks · monitoring"
  ]
],"cloud-iam-secrets":[["Workload","Identity provider","→","Federated workload identity"],["Identity provider","Workload","→","Token · issuer, audience and expiry"],["Policy engine","Resource","→","Subject + action + resource decision"],["Workload","Secret manager","→","Least-privilege secret retrieval and audit"]],"cloud-devsecops":[["Source repository","CI pipeline","→","Protected workflow and reviewed changes"],["Security scanners","Pipeline gate","→","SAST · SCA · secrets · IaC checks"],["Build system","Artifact registry","→","SBOM · digest · provenance"],["Deployment gate","Runtime","→","Verify artifact, deploy and monitor"]],"dfir-analysis-report":[
  [
    "Case question",
    "Hypothesis register",
    "→",
    "Falsifiable claim · scope · disconfirming observations"
  ],
  [
    "Evidence sources",
    "Evidence register",
    "→",
    "Evidence ID · provenance · acquisition · hash · chain of custody"
  ],
  [
    "Artifacts",
    "UTC timeline",
    "→",
    "Raw timestamps · normalized time · source lineage · uncertainty"
  ],
  [
    "Analyst",
    "Final report",
    "→",
    "Claim · support · independence · alternatives · confidence · limitations"
  ]
],"arch-hardware":[["Power supply","VRM","→","Convert and regulate power for the board"],["VRM","CPU and RAM","→","Deliver stable voltage to compute and memory"],["I/O controller","Peripheral device","→","Move data through PCIe and device interfaces"],["UEFI firmware","Boot policy","→","Initialize hardware and verify trusted boot"]],"arch-binary":[["Bit","Byte / word","→","Group binary digits into machine units"],["Byte / word","Encoding","→","Interpret bit patterns using a defined representation"],["Encoding","Program","→","Decode integer, text or structured data"],["Program","CPU operation","→","Apply type and instruction semantics"]],"arch-ethernet-mac":[["Device controller","DMA engine","→","Device transfers data to or from memory through configured DMA mappings"],["IOMMU","DMA address","→","IOMMU can restrict device-visible memory ranges and isolate DMA access"],["Device","Interrupt controller","→","Completion is signalled through an interrupt mechanism such as MSI-X"],["Kernel handler","Driver / softirq","→","Driver acknowledges completion and schedules deferred packet or I/O processing"]],"arch-ip-subnet":[["Process","Virtual address","→","A process issues memory accesses using its virtual address space"],["MMU","Page tables","→","Page-table entries map virtual pages to physical frames and permissions"],["TLB","Address translation","→","A TLB caches recent translations; a miss triggers a page-table walk"],["Page fault","Kernel","→","A fault lets the OS resolve demand paging or reject an invalid/protected access"]],"arch-dhcp-dns-nat":[["UEFI firmware","Boot Manager","→","Firmware initializes hardware and selects a boot entry under platform policy"],["Secure Boot","EFI application","→","Firmware validates boot component signatures against trust and revocation databases"],["OS Loader","Kernel","→","The loader prepares and starts the operating-system kernel"],["Kernel","OS startup","→","Kernel initialization hands off to system startup services"]],"arch-tcp-udp-ports":[["Process","Thread","→","A process owns an address space and resources; its threads share process resources"],["Application","System call","→","A thread requests a kernel service through a controlled privilege transition"],["Scheduler","CPU","→","The scheduler selects runnable threads and performs context switches"],["Kernel","Calling thread","→","The system call returns a result or error to user space"]],"arch-http-tls":[["Host hardware","Hypervisor","→","A type-1 hypervisor allocates virtual CPU, memory and device resources"],["Hypervisor","Guest VM","→","Each virtual machine runs a guest operating system"],["Host kernel","Container","→","Containers isolate processes with namespaces and cgroups while sharing the host kernel"],["Runtime policy","Workload","→","Capabilities, mounts, image integrity and resource limits shape workload isolation"]],"arch-routing-wifi":[["Guest workload","Virtual NIC","→","A VM or container connects through a virtual network interface"],["Virtual switch","Port group / bridge","→","Virtual switching connects workloads inside a configured segment"],["Network mode","Isolation boundary","→","NAT, bridged, host-only and internal modes define workload reachability"],["Router / NAT","External network","→","Routing and translation control access beyond the isolated virtual network"]],"lnet-interface":[
  [
    "NIC",
    "Link state",
    "→",
    "Inspect carrier, UP/LOWER_UP, MTU and interface counters"
  ],
  [
    "Interface",
    "IP configuration",
    "→",
    "Read IPv4/IPv6 addresses, prefixes and source address candidates"
  ],
  [
    "Policy lookup",
    "Routing table",
    "→",
    "Check connected routes, policy rules and selected route"
  ],
  [
    "Next hop",
    "Egress interface",
    "→",
    "Resolve ARP/NDP and verify actual interface path"
  ]
],"lnet-route":[
  [
    "Destination",
    "Routing table",
    "→",
    "Evaluate policy rules and candidate routes"
  ],
  [
    "Longest prefix match",
    "Best route",
    "→",
    "Choose most specific prefix; compare metric for equivalent prefixes"
  ],
  [
    "Best route",
    "Next hop",
    "→",
    "Resolve gateway with ARP/NDP or deliver on-link"
  ],
  [
    "Next hop",
    "Egress interface",
    "→",
    "Verify source address, mark and actual packet path"
  ]
],"lnet-dns":[
  [
    "Resolver config",
    "Stub resolver",
    "→",
    "Inspect NSS order, hosts file, search domains and local cache"
  ],
  [
    "Stub resolver",
    "Recursive resolver",
    "→",
    "Per-link DNS policy · split DNS · upstream selection"
  ],
  [
    "Recursive resolver",
    "record type",
    "→",
    "Read A/AAAA/MX, response code, TTL and transport"
  ],
  [
    "record type",
    "Application",
    "→",
    "Compare getent, resolvectl, dig and browser DoH path"
  ]
],"lnet-connectivity":[
  [
    "Local interface",
    "Default gateway",
    "→",
    "Validate link, IP prefix and neighbor state"
  ],
  [
    "Default gateway",
    "Remote network",
    "→",
    "Check route, next hop and IPv4/IPv6 path"
  ],
  [
    "Remote network",
    "DNS resolver",
    "→",
    "Separate DNS response from IP reachability"
  ],
  [
    "Target host",
    "Service port",
    "→",
    "Test TCP/UDP endpoint and application response"
  ]
],"nsec-firewall":[
  [
    "Ingress interface",
    "Firewall policy engine",
    "→",
    "Tuple + zone + direction · evaluate ordered rules"
  ],
  [
    "Rule set",
    "Connection tracker",
    "→",
    "Rule match · create or update state/session"
  ],
  [
    "Firewall engine",
    "Egress interface",
    "→",
    "Allow / deny / reject · route and NAT may also affect path"
  ],
  [
    "Security telemetry",
    "Investigation",
    "→",
    "Rule ID + tuple + timestamp · correlate with captures and endpoint logs"
  ]
],"nsec-segmentation":[
  [
    "Asset inventory",
    "Trust zones",
    "→",
    "Classify endpoint, server, guest, IoT and management"
  ],
  [
    "Zone matrix",
    "Policy boundary",
    "→",
    "Source → destination · required protocol and owner"
  ],
  [
    "L3 gateway / firewall",
    "Inter-zone flow",
    "→",
    "Route + ACL/stateful policy · enforce least privilege"
  ],
  [
    "Telemetry",
    "Isolation validation",
    "→",
    "Positive and negative tests · include IPv4 and IPv6"
  ]
],"nsec-wireshark":[
  [
    "Authorized interface",
    "Capture buffer",
    "→",
    "Capture scope · interface, timestamp and drop counters"
  ],
  [
    "Capture filter",
    "Stored packets",
    "→",
    "BPF capture filter then Wireshark filter / display filter"
  ],
  [
    "Packet decoder",
    "Protocol fields",
    "→",
    "Inspect TCP sequence, retransmission, TLS and QUIC headers"
  ],
  [
    "Packet timeline",
    "Incident context",
    "→",
    "Correlate retransmission timestamps with host and service logs · note capture limits"
  ]
],"sec-iam":[["User / workload","Identity provider","→","Identify subject and trusted identity source"],["Identity provider","Authentication result","→","Validate credentials, MFA or federation"],["Policy engine","Protected resource","→","Evaluate subject, action and resource"],["Resource","Audit log","→","Record allow/deny decision and context"]],"sec-crypto":[["Plaintext / data","Crypto operation","→","Choose encryption, hash or digital signature"],["Crypto operation","Key manager","→","Use the correct key and algorithm purpose"],["Key manager","Protected key","→","Enforce access, rotation and lifecycle controls"],["Verifier","Data / signature","→","Check integrity, authenticity or decryption result"]],"sec-vuln":[["Asset inventory","Product/version","→","Identify owner, exposure and exact build"],["Advisory / scanner","Finding","→","Map CVE, CWE and affected version"],["Risk triage","Priority decision","→","Combine CVSS, exploitability and business impact"],["Remediation owner","Retest","→","Fix, verify and record residual risk"]],"sec-cloud":[["Cloud provider","Responsibility boundary","→","Separate provider and customer control duties"],["IAM","Workload identity","→","Apply MFA and least-privilege roles"],["Network / storage","Protected data","→","Restrict exposure and access paths"],["Audit logs","Monitoring","→","Detect changes and validate recovery"]],"cloud-shared-responsibility":[["Service model","Control boundary","→","IaaS / PaaS / SaaS changes customer control"],["Provider control plane","Tenant configuration","→","Provider secures platform; customer configures tenant"],["Customer data plane","Application and data","→","Customer protects identities, data and workload use"],["Evidence register","Control owner","→","Verify responsibility with settings and audit evidence"]],"cloud-network-logging":[["Network boundary","VPC/VNet · CIDR · subnet","→","Define non-overlapping address ranges and subnet boundaries"],["Route and connectivity","Route table · gateway · peering","→","Trace the selected path, next hop and return route"],["Traffic enforcement","Security group · network ACL","→","Check stateful or stateless rules at the provider-specific boundary"],["Telemetry and detection","Flow · control-plane · workload logs","→","Correlate traffic with identity and configuration changes; verify coverage"]],"vuln-lifecycle":[["Asset context","Owner and version","→","Establish exposure and business criticality"],["CVE / CWE","Affected product","→","Identify vulnerability and weakness class"],["Risk engine","Priority","→","Combine CVSS with exploitation and asset context"],["Remediation","Retest evidence","→","Apply fix and verify the residual risk"]],"vuln-recon":[["Written authorization","Scope manifest","→","Define assets, methods, windows and stop rules"],["Approved scope","Passive sources","→","Collect permitted asset and service context"],["Validated target","Safe test","→","Use only approved, non-destructive validation"],["Evidence record","Finding queue","→","Record source, UTC time and uncertainty"]],"vuln-validation":[["Scanner","Candidate finding","→","Treat version or banner match as a hypothesis"],["Product advisory","Applicability check","→","Verify exact build, configuration and backport"],["Authorized test","Validation result","→","Confirm safely without exceeding scope"],["Evidence record","Disposition","→","Mark confirmed, false positive or needs review"]],"vuln-pentest-report":[["Rules of Engagement","Approved scope","→","Set authorization, exclusions and stop conditions"],["Approved assets","Discovery","→","Collect evidence within the agreed boundaries"],["Minimal proof","Impact assessment","→","Demonstrate impact without unnecessary access"],["Report","Retest","→","Document remediation and verify the fix"]],"dfir-filesystems":[["MFT / inode","Filesystem metadata","→","Record identifiers · timestamp fields · ownership · permissions"],["File artifact","User / process context","→","Correlate path · process · account · host · acquisition context"],["Raw timestamps","Normalized timeline","→","Preserve source values · UTC conversion · timezone · clock skew · parser limits"],["USN / independent logs","Corroborated sequence","→","Check journal range and retention before asserting chronology"]],"dfir-disk-images":[["Original media","Acquisition process","→","Identify device · record geometry · tool/version · authorized scope"],["Acquired image","Integrity check","→","Acquisition hashes · source/image scope · acquisition errors · segment sequence"],["Protected original","Chain of custody","→","Verified image · access control · transfer record · custody history"],["Working copy","Read-only analysis","→","Analyze verified copy · preserve offsets · paths · timestamps · limitations"]],"dfir-memory-network":[["Live endpoint","Volatile state","→","Capture context · OS build · acquisition time · tool · coverage limits"],["Memory image","Artifact extraction","→","Process identity · create time · parent · modules · handles · socket objects"],["Host / NAT / proxy logs","Correlation","→","5-tuple · DNS · translation · flow · EDR · time alignment"],["Analyst","Confidence statement","→","Separate observed objects from confirmed network activity · gaps · alternatives"]],"win-process-services":[["Service Control Manager","Service registration","→","7045 / 4697 · service name · ImagePath · StartName"],["Service state","Execution context","→","Start type · state transitions · dependencies · process ID"],["Service identity","Process token","→","Service SID · account · privileges · binary signer and hash"],["Event telemetry","Endpoint investigation","→","4688 / Sysmon 1 · Task Scheduler · registry · EDR · deployment context"]],"win-event-logs":[["Event provider","Source component","→","Provider identity · channel · audit policy"],["Event record","Raw XML","→","EventRecordID · TimeCreated · Computer · EventData"],["Event channel","Collector / SIEM","→","Retention · filtering · forwarding · ingest time"],["Timeline","Investigation","→","Host · SID · Logon ID · ProcessGuid · cross-source correlation"]],"win-active-directory":[["Directory object","Client identity","→","Object SID · distinguishedName · attributes · group membership"],["Domain controller","AD DS / LDAP","→","Directory services · DC Locator · replication metadata"],["KDC","Kerberos","→","TGT · service ticket · SPN · authentication context"],["GPO / audit","Endpoint","→","Scope · filtering · resultant policy · audit events"]],"win-kerberos":[["Client","KDC / AS","→","Pre-authentication · AS-REQ · AS-REP · TGT"],["Client","TGT cache","→","Ticket lifetime · session key · PAC context"],["Client","KDC / TGS","→","TGS-REQ · target SPN · service account · encryption type · service ticket"],["Client","Target service","→","Ticket validation · authenticator · authorization · delegation"]],"win-ldap-identity":[["Client","DNS SRV","→","Discover domain controller and directory service"],["Client","Domain controller","→","Connect with LDAPS or StartTLS"],["LDAP client","Directory objects","→","Bind and search by DN and attributes"],["Directory ACL","Audit log","→","Authorize operations and record changes"]],"win-group-policy":[["Administrator","GPO","→","Define settings in Group Policy Object"],["GPO","Site / domain / OU","→","Link policy to target scope"],["Security / WMI filter","Client scope","→","Determine whether policy applies"],["Client","Policy result","→","Process settings and record diagnostics"]],"script-shell-basics":[["Command text","Shell parser","→","Parse tokens, operators and redirections"],["Parser","Argument expansion","→","Apply quoting, variables and globbing"],["Arguments","Process","→","Execute with controlled environment"],["Process","Exit status / streams","→","Return exit code, stdout and stderr"]],"script-powershell":[["Command resolver","Cmdlet / function","→","Resolve alias, function, cmdlet or executable"],["Input objects","Pipeline","→","Pass structured objects between commands"],["Where / Select","Filtered objects","→","Filter and project properties"],["Output formatter","Result","→","Format or export after inspecting object data"]],"script-python-security":[["Untrusted input","Validation","→","Check type, size, encoding and allowed values"],["Validated data","Transformation","→","Use explicit structures and safe path handling"],["Application","Subprocess","→","Pass argument arrays; avoid shell interpolation"],["Error handler","Audit log","→","Handle expected errors without exposing secrets"]],"script-git-api":[["Working directory","Git index","→","Select changes for staging"],["Git index","Commit","→","Record a versioned snapshot"],["HTTP client","API endpoint","→","Send method, URL, headers and body"],["API response","JSON parser","→","Check status, schema and error fields"]],"soc-telemetry-logs":[["Telemetry event","Endpoint / identity","→","Исходные timestamps и event fields"],["Endpoint / identity","Collector","→","Agent health · transport · ingest lag"],["Collector","Normalized event","→","Parsing · schema · asset/account mapping"],["Normalized event","SIEM storage","→","Retention · access control · source coverage"]],"soc-siem-search":[
  [
    "SIEM ingestion",
    "Raw event",
    "→",
    "Preserve source, event time and ingest time"
  ],
  [
    "Parser",
    "Normalized fields",
    "→",
    "Validate schema, timezone, field mapping and gaps"
  ],
  [
    "Correlation query",
    "Evidence pivots",
    "→",
    "Prefer session/process/device IDs over shared IP"
  ],
  [
    "Triage decision",
    "Validated finding",
    "→",
    "Inspect raw events, benign lookalikes and rule version"
  ]
],"soc-attack-detection":[
  [
    "Observed behavior",
    "Behavior hypothesis",
    "→",
    "Actor · action · object · context"
  ],
  [
    "Hypothesis",
    "Telemetry requirement",
    "→",
    "Sources · fields · coverage · retention"
  ],
  [
    "Telemetry",
    "Detection logic",
    "→",
    "Process lineage · identity · file · network context"
  ],
  [
    "Test dataset",
    "Detection validation",
    "→",
    "Benign lookalikes · false positives · blind spots"
  ]
],"ir-containment-recovery":[
  [
    "Incident scope",
    "Containment plan",
    "→",
    "Threat activity · business/safety impact · authority"
  ],
  [
    "Affected asset",
    "Containment verification",
    "→",
    "Approval · actual effect · evidence preservation"
  ],
  [
    "Trusted backup / image",
    "Eradication and recovery",
    "→",
    "Initial access · persistence · credentials · integrity"
  ],
  [
    "Monitoring",
    "Residual risk",
    "→",
    "Acceptance criteria · owner · recurrence watch"
  ]
],"ir-evidence":[
  [
    "Acquisition record",
    "Source system",
    "→",
    "Время · оператор · инструмент · состояние"
  ],
  [
    "Preservation",
    "Evidence copy",
    "→",
    "Method · scope · errors · minimal changes"
  ],
  [
    "Hash verification",
    "Verified copy",
    "→",
    "Hash exact object · transfers · controlled storage"
  ],
  [
    "Analysis workspace",
    "Analyst",
    "→",
    "Evidence ID · extraction method · limitations"
  ]
],"ir-reporting":[
  [
    "UTC timeline",
    "Evidence references",
    "→",
    "Raw event time · ingest time · source links"
  ],
  [
    "Impact assessment",
    "Affected assets",
    "→",
    "Confirmed scope · suspected exposure · business impact"
  ],
  [
    "Findings",
    "Confidence assessment",
    "→",
    "Claim · support · contradiction · alternatives · limits"
  ],
  [
    "Action register",
    "Owners and retest",
    "→",
    "Deadline · acceptance test · residual risk"
  ]
],"network-hardware":[["Physical medium","NIC","→","Carry signals to and from the network interface"],["NIC","Ethernet frame","→","Transmit and receive link-layer frames"],["Switch","MAC table","→","Learn source MAC and forward within the LAN"],["Router","Next network","→","Route IP packets across network boundaries"]],"ethernet-mac":[
  [
    "Узел-источник",
    "Ethernet-кадр",
    "→",
    "Создать кадр с MAC источника и MAC следующего узла"
  ],
  [
    "Входной порт",
    "MAC-таблица",
    "→",
    "Изучить source MAC в контексте VLAN и порта"
  ],
  [
    "MAC назначения",
    "Решение коммутатора",
    "→",
    "Известный unicast переслать; неизвестный unicast flood в пределах VLAN"
  ],
  [
    "Выходной порт",
    "Узел назначения",
    "→",
    "Передать кадр и обновить динамическое состояние MAC-таблицы"
  ]
],"linux-navigation":[["Shell","Working directory","→","Resolve relative paths from current location"],["Filesystem","Directory entries","→","List names, types and metadata"],["Path expression","Target object","→","Resolve absolute or relative path through hierarchy"],["Read-only inspection","Verified target","→","Confirm exact object before any modification"]],"arch-network-devices":[["CPU and RAM","Motherboard","→","Socket, DIMM slots and board power connect core components"],["Chipset","I/O controllers","→","Platform controller hubs coordinate peripheral interfaces"],["PCIe bus","Expansion device","→","PCIe lanes carry transactions between platform and devices"],["Storage and USB","System buses","→","SATA, USB and other interfaces connect peripherals"]],"lsec-permissions":[
  [
    "Process credentials",
    "DAC mode bits",
    "→",
    "Owner, group, others and directory traversal"
  ],
  [
    "DAC mode bits",
    "POSIX ACL",
    "→",
    "Named entries, effective permissions and ACL mask"
  ],
  [
    "POSIX ACL",
    "MAC and capabilities",
    "→",
    "SELinux/AppArmor, file capabilities and mount options"
  ],
  [
    "Access decision",
    "Evidence",
    "→",
    "Test as target identity; inspect each path component"
  ]
],"lsec-services":[
  [
    "Unit file",
    "systemd manager",
    "→",
    "Inspect service, socket activation, timer, cron, cgroup and drop-ins"
  ],
  [
    "systemd manager",
    "Service state",
    "→",
    "Loaded/enabled/active plus runtime PID and cgroup"
  ],
  [
    "Service state",
    "Journal",
    "→",
    "Correlate parent process, UID, executable, hash and network sockets"
  ],
  [
    "Persistence review",
    "Verification",
    "→",
    "Baseline, package provenance, bind address, deployment context, approved containment and rollback"
  ]
],"lsec-ssh":[
  [
    "SSH client",
    "Host key verification",
    "→",
    "Compare fingerprint with trusted independent channel"
  ],
  [
    "Host key verification",
    "SSH authentication",
    "→",
    "Public key, options, PAM, MFA and source network"
  ],
  [
    "SSH authentication",
    "Session correlation",
    "→",
    "Correlate session, sudo, process lineage, Match blocks, sshd -T -C and peer host"
  ],
  [
    "Session",
    "Audit and containment",
    "→",
    "Preserve keys/logs, scope lateral movement and revoke credentials"
  ]
],"sec-risk":[["Asset","Business impact","→","Identify value and consequence of loss"],["Threat","Vulnerability","→","Describe a plausible threat exploiting a weakness"],["Likelihood","Risk estimate","→","Combine probability and consequence with assumptions"],["Risk owner","Treatment plan","→","Reduce, transfer, accept or avoid and schedule review"]],"sec-controls":[["Risk objective","Control requirement","→","Define event or harm the control must address"],["Control requirement","Control design","→","Choose preventive, detective or corrective measure"],["Control design","Implementation owner","→","Set scope, configuration and evidence requirements"],["Control operation","Effectiveness review","→","Test design and operating effectiveness"]],"sec-data":[["Data owner","Classification","→","Set sensitivity and handling requirements"],["Storage system","Data at rest","→","Protect stored data with access control and encryption"],["Client / service","Data in transit","→","Use authenticated protected protocols and certificate checks"],["Retention policy","Lifecycle / disposal","→","Control use, backup, retention and secure deletion"]],"sec-governance":[["Leadership","Security objectives","→","Set direction, risk appetite and accountability"],["Policy","Control owners","→","Translate objectives into owned requirements"],["Metrics and audit","Risk register","→","Measure control status and report residual risk"],["Review findings","Improvement plan","→","Update priorities after incidents and assurance reviews"]],"network-basics":[["Source host","LAN switch","→","Host sends a frame to the local segment"],["LAN switch","Default gateway","→","Forward toward the router when destination is remote"],["Router","Destination network","→","Select next hop and route the IP packet"],["Destination server","Client host","→","Service processes request and returns response"]],"osi":[["Application data","Transport","→","HTTP/DNS data receives TCP or UDP ports"],["Transport","Network","→","TCP/UDP segment is carried in an IP packet"],["Network","Data link","→","IP packet is wrapped in Ethernet or Wi-Fi frame"],["Data link","Physical medium","→","Frame bits travel over local medium"]],"ipv4":[
  [
    "Интерфейс",
    "IPv4 + префикс",
    "→",
    "Прочитать 32-битный адрес и длину префикса"
  ],
  [
    "Адрес назначения",
    "Проверка on-link",
    "→",
    "Определить, локальна ли сеть назначения"
  ],
  [
    "Таблица маршрутов",
    "Longest prefix match",
    "→",
    "Выбрать наиболее специфичный подходящий маршрут"
  ],
  [
    "Удалённая сеть",
    "Next hop",
    "→",
    "Передать пакет шлюзу через выбранный интерфейс"
  ]
],"subnet-cidr":[
  [
    "CIDR / prefix",
    "Маска",
    "→",
    "Перевести длину префикса в 32-битную маску"
  ],
  [
    "IP AND mask",
    "Network address",
    "→",
    "Определить начало подсети"
  ],
  [
    "Host bits",
    "Broadcast / range",
    "→",
    "Рассчитать границы и диапазон адресов"
  ],
  [
    "Размер подсети",
    "Capacity check",
    "→",
    "Проверить число адресов, исключения и план роста"
  ]
],"wifi":[
  [
    "Wi-Fi client",
    "Access point",
    "→",
    "802.11 association · SSID/BSSID and radio link"
  ],
  [
    "Client identity",
    "RADIUS server",
    "→",
    "802.1X EAP exchange · authenticator forwards identity and policy"
  ],
  [
    "Key handshake",
    "Protected link",
    "→",
    "Derive and install link encryption keys · WPA2/WPA3"
  ],
  [
    "Protected link",
    "Network segment",
    "→",
    "Apply VLAN policy · DHCP and network services follow"
  ]
],"network-security":[["Assets","Trust zones","→","Classify systems and network boundaries"],["Trust zones","Firewall policy","→","Define required source/destination flows"],["Firewall","Connection state","→","Evaluate rules and stateful context"],["Decision log","Monitoring","→","Review allowed/denied traffic and anomalies"]],"network-diagnostics":[["Physical / link","Interface state","→","Check carrier, adapter and Wi-Fi association"],["Interface","IP configuration","→","Verify address, prefix, gateway and DHCP"],["DNS and routes","Destination path","→","Test name resolution and routing separately"],["Service endpoint","Application result","→","Check port, TLS and application response"]],"linux-terminal":[["Command line","Shell parser","→","Tokenize command, arguments and operators"],["Shell parser","Expansion","→","Resolve variables, quotes and substitutions"],["Expanded command","Process launch","→","Run builtin or external executable"],["Process","Exit status","→","Return status code, stdout and stderr"]],"linux-filesystem":[["Path string","Path resolution","→","Resolve relative path from current directory or root"],["Directory","Inode / object","→","Map a name to filesystem object"],["Inode","Metadata","→","Read owner, permissions, type and timestamps"],["Access check","File content","→","Read or write according to effective permissions"]],"linux-processes":[["Program","Process creation","→","Create process with PID and execution context"],["Runnable process","Scheduler","→","Allocate CPU time across runnable tasks"],["Process","Kernel resources","→","Use memory mappings, files and sockets"],["Exit / signal","Process state","→","Terminate or transition process and release resources"]],"lsec-logs":[
  [
    "Event producer",
    "Context filter",
    "→",
    "Unit, UID, PID, boot ID, source and time range"
  ],
  [
    "Context filter",
    "Timeline",
    "→",
    "Timezone, clock skew, retention and delivery delay"
  ],
  [
    "Timeline",
    "Correlation",
    "→",
    "SSH, sudo, auditd, systemd, process and network events"
  ],
  [
    "Evidence copy",
    "Integrity and custody",
    "→",
    "Triage: preserve original, acquisition context, source limitations and hash"
  ]
],"web-api-security":[["Access token","Token validation","→","Verify signature, issuer, audience, expiry and purpose"],["Principal","Function authorization","→","Check permission for requested endpoint/action"],["Subject and object","Object authorization","→","Verify tenant, ownership and allowed fields"],["Decision","Audit and limits","→","Return minimal data, enforce quota and log redacted decision"]],"web-http-architecture":[["Browser","HTTP request","→","Send method, target, headers and optional body"],["DNS / transport","Protected connection","→","Resolve host, establish TCP and negotiate TLS"],["Reverse proxy","Application backend","→","Route request and enforce trusted edge policy"],["Backend","HTTP response","→","Return status, headers, body and request ID"]],"web-sessions-auth":[["Credentials","Authentication","→","Verify identity and required MFA"],["Authenticated user","Session rotation","→","Issue a fresh high-entropy session identifier"],["Session","Cookie policy","→","Set Secure, HttpOnly and context-appropriate SameSite"],["Protected request","Authorization check","→","Revoke invalid sessions and check permissions on each action"]],"web-owasp-injection":[["Untrusted input","Input source","→","Identify path, query, header, body or stored data"],["Input source","Interpreter sink","→","Determine SQL, HTML, shell, URL or filesystem context"],["Sink context","Safe handling","→","Parameterize, encode, constrain or avoid interpreter"],["Regression test","Evidence","→","Confirm unsafe interpretation no longer occurs"]],"lnet-sockets":[
  [
    "Application process",
    "Socket API",
    "→",
    "Create endpoint inside the process network namespace"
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
    "Track LISTEN, SYN-SENT, ESTAB and CLOSE-WAIT"
  ],
  [
    "Socket table",
    "ss inspection",
    "→",
    "Inspect process, bind address, namespace and state"
  ]
],"lnet-path":[
  [
    "Source host",
    "First-hop gateway",
    "→",
    "Resolve route and next hop; identify egress interface"
  ],
  [
    "First-hop gateway",
    "Transit router",
    "→",
    "Forward packet; TTL/Hop Limit and ICMP policy affect probes"
  ],
  [
    "Transit router",
    "Destination network",
    "→",
    "Compare capture points, asymmetric return path and PMTU"
  ],
  [
    "Destination network",
    "Application service",
    "→",
    "Correlate tcpdump with endpoint and application telemetry"
  ]
],"lnet-http":[
  [
    "Hostname",
    "DNS and route",
    "→",
    "Compare resolver result, IPv4/IPv6 and selected endpoint"
  ],
  [
    "Client",
    "TCP / TLS endpoint",
    "→",
    "SNI · SAN · chain · ALPN and hostname validation"
  ],
  [
    "HTTP client",
    "HTTP server",
    "→",
    "Preserve Host/:authority, method, redirects and request ID"
  ],
  [
    "HTTP server",
    "HTTP response",
    "→",
    "Inspect status, upstream timing and redact sensitive headers"
  ]
],"lnet-troubleshoot":[
  [
    "Symptom",
    "valid IP and route",
    "→",
    "Define scope and testable, falsifiable hypothesis"
  ],
  [
    "valid IP and route",
    "Test gateway",
    "→",
    "Capture baseline: namespace, link, neighbor and route"
  ],
  [
    "Test gateway",
    "Resolve DNS",
    "→",
    "Compare resolver, transport, TLS and application evidence"
  ],
  [
    "Resolve DNS",
    "failing layer",
    "→",
    "Change one variable, verify, document rollback and confidence"
  ]
],"nsec-basics":[["Asset","Threat scenario","→","Identify protected system and plausible threat"],["Threat scenario","Control objective","→","Choose preventive, detective or corrective measure"],["Control","Enforcement point","→","Apply safeguard at the relevant boundary"],["Telemetry","Assurance evidence","→","Verify that the control works as intended"]],"nsec-tcp":[["Client","TCP listener","→","Send SYN with initial sequence number"],["TCP listener","Client","→","Return SYN-ACK and acknowledge client sequence"],["Client","TCP listener","→","Send ACK; connection becomes established"],["Firewall / endpoint","State table","→","Track connection state and associated telemetry"]],"nsec-dns":[["Client","Configured resolver","→","Send query to selected DNS resolver"],["Resolver","Policy and cache","→","Apply recursion, cache and filtering policy"],["DNSSEC validator","DNS answer","→","Validate signed data where DNSSEC is deployed"],["DNS logs","Monitoring","→","Detect anomalous queries and resolution failures"]],"nsec-vpn":[
  [
    "Local peer",
    "Remote peer",
    "→",
    "Peer identity · certificate/MFA and posture policy"
  ],
  [
    "Peers",
    "Key exchange",
    "→",
    "Negotiate cryptographic parameters and keys · IKEv2/IPsec or TLS VPN"
  ],
  [
    "Key exchange",
    "Tunnel interface",
    "→",
    "Establish protected tunnel · apply Routes and ACL; Routes and DNS policy"
  ],
  [
    "Tunnel",
    "Protected resource",
    "→",
    "Encapsulation → decrypt · MTU/PMTUD and return path validation"
  ]
],"nsec-threats":[["Threat source","Attack surface","→","Map capabilities to exposed interfaces"],["Attack surface","Weakness","→","Identify trust boundary or exploitable condition"],["Weakness","Business impact","→","Assess confidentiality, integrity and availability impact"],["Security control","Residual risk","→","Mitigate and verify remaining exposure"]],"lsec-mindset":[
  [
    "Asset and role",
    "Threat model",
    "→",
    "Define system role, assets, trust boundaries and impact"
  ],
  [
    "Threat model",
    "Baseline",
    "→",
    "Inventory identities, services, packages, ports and logs"
  ],
  [
    "Baseline",
    "Controlled change",
    "→",
    "Approval, least privilege, rollback and evidence"
  ],
  [
    "Controlled change",
    "Verification",
    "→",
    "Repeat tests, assess side effects and record confidence"
  ]
],"lsec-users":[
  [
    "Identity source",
    "NSS lookup",
    "→",
    "Local files, LDAP/SSSD and configured name services"
  ],
  [
    "NSS lookup",
    "UID/GID",
    "→",
    "Resolve account, primary and supplementary groups"
  ],
  [
    "PAM",
    "Authentication and account",
    "→",
    "Authentication, account restrictions and session modules"
  ],
  [
    "Process credentials",
    "Authorization",
    "→",
    "Runtime UID/GID, groups and service access"
  ]
],"lsec-sudo":[
  [
    "User request",
    "sudo policy",
    "→",
    "Match user, host, runas, command and arguments"
  ],
  [
    "sudo policy",
    "PAM and environment",
    "→",
    "Authentication, timestamp, env_reset, wildcard handling and secure_path"
  ],
  [
    "Privilege transition",
    "Persistence indicators",
    "→",
    "Review UID 0, capabilities, sudoers and service changes"
  ],
  [
    "Audit event",
    "Verification",
    "→",
    "Correlate process tree, actual privileged use and impact"
  ]
],"lsec-updates":[
  [
    "Security advisory",
    "Package origin",
    "→",
    "Map CVE/USN to distro release and source package"
  ],
  [
    "Package origin",
    "APT trust",
    "→",
    "Signed metadata, scoped keyring and repository origin"
  ],
  [
    "Candidate package",
    "Deployment plan",
    "→",
    "Backport, dependencies, staging and rollback"
  ],
  [
    "Installed package",
    "Runtime verification",
    "→",
    "Check loaded code, service health and required reboot"
  ]
]};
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
 
 /* SOC/IR visual refinements: subject-specific workflows with audited labels. */
 


 /* Русская локализация схемы виртуализации: технические идентификаторы сохраняются. */
 maps["arch-http-tls"]=[
  ["Граница гипервизора","Виртуальная машина запускает гостевое ядро на виртуальном оборудовании. Ошибки гипервизора и эмуляции устройств остаются рисками изоляции."],
  ["Граница контейнера","Контейнер использует ядро хоста. Namespaces изолируют представление ресурсов, а cgroups учитывают и ограничивают их потребление."],
  ["Механизмы защиты ядра","Capabilities, seccomp и AppArmor/SELinux ограничивают привилегии контейнера поверх изоляции namespaces."],
  ["Укрепление рабочей среды","Rootless-запуск, read-only mounts, минимум устройств и доверенные образы уменьшают поверхность атаки хоста."]
 ];
 diagrams["arch-http-tls"]=[
  ["Оборудование хоста","Гипервизор","→","Гипервизор типа 1 распределяет виртуальные CPU, память и устройства."],
  ["Гипервизор","Гостевая VM","→","Каждая виртуальная машина запускает собственную гостевую операционную систему."],
  ["Ядро хоста","Контейнер","→","Контейнер изолирует процессы через namespaces и cgroups, но использует общее ядро хоста."],
  ["Политика runtime","Рабочая нагрузка","→","Capabilities, mounts, целостность образа и лимиты ресурсов определяют уровень изоляции."]
 ];
 for(const [lessonId,steps] of Object.entries(maps)){
  const original=window.CA_DEEP_THEORY&&window.CA_DEEP_THEORY[lessonId]; if(!original||!Array.isArray(steps)||steps.length!==4)continue;
  const diagram=diagrams[lessonId];
  const decision=decisionDiagrams[lessonId];
  const decisionHtml=decision?'<div class="learning-decision-diagram" aria-hidden="true"><div class="learning-decision-node active" data-diagram-step="0"><span>ВОПРОС / УСЛОВИЕ</span><strong>'+escapeHTML(decision.question)+'</strong></div><div class="learning-decision-branches" data-diagram-step="1"><div class="learning-decision-branch yes"><span>ДА</span><strong>'+escapeHTML(decision.yes)+'</strong></div><div class="learning-decision-branch no"><span>НЕТ</span><strong>'+escapeHTML(decision.no)+'</strong></div></div><div class="learning-decision-node" data-diagram-step="2"><span>СЛЕДУЮЩАЯ ПРОВЕРКА</span><strong>'+escapeHTML(decision.next)+'</strong></div><div class="learning-decision-node outcome" data-diagram-step="3"><span>РЕЗУЛЬТАТ</span><strong>'+escapeHTML(decision.outcome)+'</strong></div></div>':'';
  const diagramHtml=decisionHtml||(diagram?'<div class="learning-flow-diagram" aria-hidden="true">'+diagram.map((row,index)=>'<div class="learning-flow-row '+(index===0?'active':'')+'" data-diagram-step="'+index+'"><span class="learning-flow-actor">'+escapeHTML(row[0])+'</span><span class="learning-flow-arrow">'+escapeHTML(row[2])+'</span><span class="learning-flow-actor">'+escapeHTML(row[1])+'</span><strong class="learning-flow-message">'+escapeHTML(row[3])+'</strong></div>').join('')+'</div>':'');
  const stepCount=steps.length;if(!stepCount)continue;
  const html='<section class="learning-map learning-map-curated" role="group" aria-label="Интерактивная схема урока"><div class="learning-map-head"><span>ИНТЕРАКТИВНАЯ СХЕМА ПРОЦЕССА</span><strong class="learning-map-counter" aria-live="polite">Шаг 1 из '+stepCount+'</strong></div><div class="learning-map-progress" role="progressbar" aria-label="Прогресс по схеме" aria-valuemin="1" aria-valuemax="'+stepCount+'" aria-valuenow="1"><span style="width="'+(100/stepCount)+'%"></span></div>'+diagramHtml+'<div class="learning-stage-list" role="group" aria-label="Этапы процесса">'+steps.map((step,index)=>'<button type="button" class="learning-stage '+(index===0?'active':'')+'" data-learning-step="'+index+'" data-step-label="'+escapeHTML(step[0])+'" data-step-detail="'+escapeHTML(step[1])+'" aria-pressed="'+(index===0?'true':'false')+'" aria-current="'+(index===0?'step':'false')+'"><span>'+(index+1)+'</span><strong>'+escapeHTML(step[0])+'</strong><small>'+escapeHTML(step[1])+'</small></button>').join('')+'</div><div class="learning-map-nav" role="group" aria-label="Навигация по шагам"><button type="button" data-learning-nav="prev" aria-label="Предыдущий шаг" disabled>← Предыдущий шаг</button><button type="button" data-learning-nav="next" aria-label="Следующий шаг">Следующий шаг →</button></div><div class="learning-step-detail" aria-live="polite"><strong>1 · '+escapeHTML(steps[0][0])+'</strong><p>'+escapeHTML(steps[0][1])+'</p></div></section>';
  const existingMap=/<section class="learning-map[\s\S]*?<\/section>/.test(original);
  if(existingMap)window.CA_DEEP_THEORY[lessonId]=original.replace(/<section class="learning-map[\s\S]*?<\/section>/,html);
  else{const close=original.lastIndexOf("</section>");window.CA_DEEP_THEORY[lessonId]=close>=0?original.slice(0,close)+html+original.slice(close):original+html;}
 }
 maps["soc-telemetry-logs"]=[["Windows identity and logon","Correlate SID/UPN, Logon ID, authentication source and host-local session context."],["Linux authentication and privilege","Correlate sshd, UID, sudo and auditd records; preserve session and process context."],["Cross-platform process chain","Pivot through host, account, process start, parent, command line and network telemetry."],["Persistence and validation","Compare services, tasks, systemd units, timers and authorized changes before concluding."]];
maps["dfir-analysis-report"]=[["Raw event time","Preserve original timestamp, timezone, source and collection context."],["UTC normalization","Normalize time while retaining clock offset and ingestion timestamp."],["Evidence correlation","Link identity, session, process, host and persistence artifacts using valid identifiers."],["Confidence-rated finding","Separate fact, inference and hypothesis; record alternatives and telemetry gaps."]];
  window.CA_VISUAL_MAPS_CURATED=Object.keys(maps);

})();