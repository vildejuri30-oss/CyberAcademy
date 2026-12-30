/* Windows PowerShell equivalents for Cyber Academy labs. */
window.CA_LAB_WINDOWS = {
  "network-diagnostics": [
    [
      "Интерфейсы и IP",
      "Get-NetIPConfiguration",
      "Адреса, шлюз и DNS."
    ],
    [
      "Маршруты",
      "Get-NetRoute -AddressFamily IPv4 | Sort-Object RouteMetric | Format-Table DestinationPrefix,NextHop,InterfaceAlias,RouteMetric",
      "Найди маршрут 0.0.0.0/0."
    ],
    [
      "DNS",
      "Resolve-DnsName example.com",
      "Проверяет разрешение имени."
    ],
    [
      "Соседи IPv4",
      "Get-NetNeighbor -AddressFamily IPv4 | Format-Table InterfaceAlias,IPAddress,LinkLayerAddress,State",
      "Аналог ARP/neighbor cache."
    ],
    [
      "HTTP HEAD",
      "(Invoke-WebRequest -Method Head -Uri https://example.com -TimeoutSec 10).StatusCode",
      "Безопасный HEAD-запрос к тестовому домену."
    ]
  ],
  "lnet-interface": [
    [
      "Адаптеры",
      "Get-NetAdapter | Format-Table Name,InterfaceDescription,Status,LinkSpeed",
      "Физические и виртуальные интерфейсы."
    ],
    [
      "IP-конфигурация",
      "Get-NetIPConfiguration",
      "Адреса, шлюз и DNS."
    ],
    [
      "IP-адреса",
      "Get-NetIPAddress | Format-Table InterfaceAlias,AddressFamily,IPAddress,PrefixLength",
      "IPv4/IPv6 и длина префикса."
    ]
  ],
  "lnet-route": [
    [
      "Маршруты IPv4",
      "Get-NetRoute -AddressFamily IPv4 | Sort-Object RouteMetric | Format-Table DestinationPrefix,NextHop,InterfaceAlias,RouteMetric",
      "Найди default route 0.0.0.0/0."
    ],
    [
      "Маршрут к IP",
      "Find-NetRoute -RemoteIPAddress 1.1.1.1",
      "Выбранный локальный маршрут."
    ],
    [
      "Маршруты IPv6",
      "Get-NetRoute -AddressFamily IPv6 | Format-Table DestinationPrefix,NextHop,InterfaceAlias",
      "Маршруты IPv6."
    ]
  ],
  "lnet-dns": [
    [
      "DNS-серверы",
      "Get-DnsClientServerAddress | Format-Table InterfaceAlias,AddressFamily,ServerAddresses",
      "DNS-серверы интерфейсов."
    ],
    [
      "DNS lookup",
      "Resolve-DnsName example.com",
      "Получает DNS-записи."
    ],
    [
      "Файл hosts",
      "Get-Content \"$env:WINDIR\\System32\\drivers\\etc\\hosts\"",
      "Локальные статические сопоставления, не DNS-кэш."
    ]
  ],
  "lnet-connectivity": [
    [
      "Loopback",
      "Test-Connection -ComputerName 127.0.0.1 -Count 4",
      "Проверяет локальный IP-стек."
    ],
    [
      "Публичный IP",
      "Test-Connection -ComputerName 1.1.1.1 -Count 4",
      "ICMP может фильтроваться."
    ],
    [
      "DNS и ICMP",
      "Resolve-DnsName example.com; Test-Connection -ComputerName example.com -Count 4",
      "Оцени DNS и ping отдельно."
    ]
  ],
  "lnet-sockets": [
    [
      "TCP listeners",
      "Get-NetTCPConnection -State Listen | Format-Table LocalAddress,LocalPort,OwningProcess",
      "Слушающие TCP-порты и PID."
    ],
    [
      "Established TCP",
      "Get-NetTCPConnection -State Established | Format-Table LocalAddress,LocalPort,RemoteAddress,RemotePort,OwningProcess",
      "Активные TCP-соединения."
    ],
    [
      "UDP endpoints",
      "Get-NetUDPEndpoint | Format-Table LocalAddress,LocalPort,OwningProcess",
      "Локальные UDP endpoints."
    ]
  ],
  "lnet-path": [
    [
      "Трассировка",
      "tracert -d -h 8 example.com",
      "До восьми переходов, без обратного DNS."
    ],
    [
      "PowerShell trace route",
      "Test-NetConnection -ComputerName example.com -TraceRoute",
      "Если поддерживается версией Windows."
    ],
    [
      "Выбранный маршрут",
      "Find-NetRoute -RemoteIPAddress 93.184.216.34",
      "Маршрут до указанного IP."
    ]
  ],
  "lnet-http": [
    [
      "HTTP-заголовки",
      "(Invoke-WebRequest -Method Head -Uri https://example.com -TimeoutSec 10).Headers",
      "Выполняет HEAD-запрос."
    ],
    [
      "HTTP status code",
      "(Invoke-WebRequest -Method Head -Uri https://example.com -TimeoutSec 10).StatusCode",
      "Код ответа; ошибки HTTP могут вызвать исключение."
    ],
    [
      "TCP 443",
      "Test-NetConnection -ComputerName example.com -Port 443",
      "Проверяет TCP, но не сертификат TLS."
    ]
  ],
  "lnet-troubleshoot": [
    [
      "Интерфейсы",
      "Get-NetIPConfiguration",
      "Запиши адрес, шлюз и DNS."
    ],
    [
      "Default route",
      "Get-NetRoute -DestinationPrefix 0.0.0.0/0 -AddressFamily IPv4",
      "Маршрут IPv4 по умолчанию."
    ],
    [
      "DNS",
      "Resolve-DnsName example.com",
      "Зафиксируй ответ или ошибку."
    ],
    [
      "HTTPS port",
      "Test-NetConnection -ComputerName example.com -Port 443",
      "Проверяет TCP-доступность порта."
    ]
  ],
  "nsec-basics": [
    [
      "Версия Windows",
      "Get-ComputerInfo | Select-Object WindowsProductName,WindowsVersion,OsBuildNumber",
      "Инвентаризация ОС."
    ],
    [
      "Адаптеры",
      "Get-NetAdapter | Format-Table Name,Status,LinkSpeed",
      "Состояние интерфейсов."
    ],
    [
      "TCP listeners",
      "Get-NetTCPConnection -State Listen | Format-Table LocalAddress,LocalPort,OwningProcess",
      "Порт сам по себе не доказывает уязвимость."
    ]
  ],
  "nsec-firewall": [
    [
      "Профили Firewall",
      "Get-NetFirewallProfile | Format-Table Name,Enabled,DefaultInboundAction,DefaultOutboundAction",
      "Только чтение настроек."
    ],
    [
      "Включённые правила",
      "Get-NetFirewallRule -PolicyStore ActiveStore -Enabled True | Select-Object -First 20 DisplayName,Direction,Action,Profile",
      "Первые 20 активных правил."
    ],
    [
      "Сводка профилей",
      "Get-NetFirewallProfile | Format-List *",
      "Не публикуй внутренние сведения без проверки."
    ]
  ],
  "nsec-segmentation": [
    [
      "IP-конфигурация",
      "Get-NetIPConfiguration",
      "VLAN не всегда виден отдельным интерфейсом."
    ],
    [
      "Маршруты",
      "Get-NetRoute -AddressFamily IPv4 | Format-Table DestinationPrefix,NextHop,InterfaceAlias",
      "Известные сети и next hop."
    ],
    [
      "Пример политики",
      "# Guest -> Internal: DENY`n# Guest -> Internet: ALLOW",
      "Это проектное правило, не команда настройки."
    ]
  ],
  "nsec-wireshark": [
    [
      "Интерфейсы захвата",
      "tshark -D",
      "PowerShell-команда, если установлен TShark."
    ],
    [
      "Display Filter: DNS",
      "dns",
      "Фильтр Wireshark, не команда PowerShell."
    ],
    [
      "Display Filter: SYN",
      "tcp.flags.syn == 1 && tcp.flags.ack == 0",
      "Фильтр начального TCP SYN."
    ],
    [
      "Display Filter: TLS",
      "tls",
      "Показывает TLS; HTTPS payload обычно зашифрован."
    ]
  ],
  "nsec-tcp": [
    [
      "Установленные TCP",
      "Get-NetTCPConnection -State Established | Format-Table LocalAddress,LocalPort,RemoteAddress,RemotePort,State,OwningProcess",
      "Локальные и удалённые endpoints."
    ],
    [
      "TCP statistics",
      "Get-NetTCPStatistics | Format-List",
      "Агрегированная статистика TCP."
    ],
    [
      "Слушающие TCP",
      "Get-NetTCPConnection -State Listen | Format-Table LocalAddress,LocalPort,OwningProcess",
      "Состояние LISTEN."
    ]
  ],
  "nsec-dns": [
    [
      "DNS-серверы",
      "Get-DnsClientServerAddress | Format-Table InterfaceAlias,AddressFamily,ServerAddresses",
      "DNS-серверы интерфейсов."
    ],
    [
      "DNS lookup",
      "Resolve-DnsName example.com",
      "Запрашивает DNS-записи."
    ],
    [
      "DNS cache",
      "Get-DnsClientCache | Select-Object -First 20 Entry,RecordName,Type,Data",
      "Локальный кэш DNS."
    ]
  ],
  "nsec-vpn": [
    [
      "VPN-адаптеры",
      "Get-NetAdapter | Where-Object {$_.InterfaceDescription -match 'VPN|WireGuard|TAP|TUN'} | Format-Table Name,InterfaceDescription,Status",
      "Типичные VPN-адаптеры; отсутствие совпадений ничего не доказывает."
    ],
    [
      "Маршруты",
      "Get-NetRoute -AddressFamily IPv4 | Sort-Object RouteMetric | Format-Table DestinationPrefix,NextHop,InterfaceAlias",
      "Сравни до и после подключения к своему VPN."
    ],
    [
      "IP-конфигурация",
      "Get-NetIPConfiguration",
      "Не раскрывает приватные ключи."
    ]
  ],
  "nsec-threats": [
    [
      "Слушающие порты",
      "Get-NetTCPConnection -State Listen | Format-Table LocalAddress,LocalPort,OwningProcess",
      "Назначение локальных служб."
    ],
    [
      "Системные события",
      "Get-WinEvent -LogName System -MaxEvents 20 | Select-Object TimeCreated,Id,LevelDisplayName,ProviderName",
      "Журналы могут содержать внутренние данные."
    ],
    [
      "Microsoft Defender",
      "Get-MpComputerStatus | Select-Object AntivirusEnabled,RealTimeProtectionEnabled,AntivirusSignatureLastUpdated",
      "Зависит от наличия Defender и прав."
    ]
  ],
  "lsec-mindset": [
    [
      "Пользователь",
      "whoami",
      "Текущая Windows identity."
    ],
    [
      "Группы",
      "whoami /groups",
      "Группы текущего токена."
    ],
    [
      "Версия Windows",
      "Get-ComputerInfo | Select-Object WindowsProductName,WindowsVersion,OsBuildNumber",
      "Windows hardening отдельно от Linux hardening."
    ]
  ],
  "lsec-users": [
    [
      "Текущий пользователь",
      "whoami",
      "Учётная запись Windows."
    ],
    [
      "Группы",
      "whoami /groups",
      "Группы и атрибуты токена."
    ],
    [
      "Локальные пользователи",
      "Get-LocalUser | Format-Table Name,Enabled,LastLogon",
      "Локальные учётные записи."
    ]
  ],
  "lsec-permissions": [
    [
      "Создать учебную папку",
      "New-Item -ItemType Directory -Force \"$HOME\\cyber-academy-lab\"",
      "Создаёт папку в профиле пользователя."
    ],
    [
      "Посмотреть ACL",
      "Get-Acl \"$HOME\\cyber-academy-lab\" | Format-List Owner,AccessToString",
      "Только чтение ACL."
    ],
    [
      "Метаданные папки",
      "Get-Item \"$HOME\\cyber-academy-lab\" | Format-List FullName,Attributes,Mode",
      "Метаданные объекта."
    ]
  ],
  "lsec-sudo": [
    [
      "Пользователь",
      "whoami",
      "Текущая учётная запись."
    ],
    [
      "Группы и привилегии",
      "whoami /groups",
      "Членство в группах."
    ],
    [
      "Административный контекст",
      "([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)",
      "True означает запуск PowerShell с административным токеном."
    ]
  ],
  "lsec-updates": [
    [
      "Версия Windows",
      "Get-ComputerInfo | Select-Object WindowsProductName,WindowsVersion,OsBuildNumber",
      "Редакция и сборка ОС."
    ],
    [
      "Установленные hotfix",
      "Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10 HotFixID,InstalledOn",
      "Не охватывает все виды обновлений."
    ],
    [
      "Обновления приложений",
      "winget list --upgrade-available",
      "Только показывает, не устанавливает."
    ]
  ],
  "lsec-services": [
    [
      "Работающие службы",
      "Get-Service | Where-Object Status -eq 'Running' | Select-Object -First 25 Name,DisplayName,Status",
      "Службы Windows."
    ],
    [
      "TCP listeners",
      "Get-NetTCPConnection -State Listen | Format-Table LocalAddress,LocalPort,OwningProcess",
      "Слушающие TCP-порты."
    ],
    [
      "Процессы",
      "Get-Process | Select-Object -First 25 Id,ProcessName",
      "Для PID: Get-Process -Id <PID>."
    ]
  ],
  "lsec-logs": [
    [
      "Системные события",
      "Get-WinEvent -LogName System -MaxEvents 20 | Select-Object TimeCreated,Id,LevelDisplayName,ProviderName",
      "Последние события System."
    ],
    [
      "Ошибки и предупреждения",
      "Get-WinEvent -FilterHashtable @{LogName='System'; Level=2,3} -MaxEvents 15 | Select-Object TimeCreated,Id,LevelDisplayName,Message",
      "Level 2 — Error, 3 — Warning; сообщения могут содержать личные данные."
    ],
    [
      "Служба журналирования",
      "Get-Service EventLog | Format-List Name,Status,StartType",
      "Состояние Windows Event Log."
    ]
  ],
  "lsec-ssh": [
    [
      "SSH-клиент",
      "ssh -V",
      "Версия OpenSSH Client."
    ],
    [
      "Метаданные .ssh",
      "Get-ChildItem \"$HOME\\.ssh\" -Force | Select-Object Name,Length,LastWriteTime",
      "Не выводит содержимое ключей."
    ],
    [
      "OpenSSH Server",
      "Get-WindowsCapability -Online | Where-Object Name -Like 'OpenSSH.Server*' | Select-Object Name,State",
      "Для некоторых конфигураций нужны права администратора."
    ]
  ],
  "sec-iam": [
    [
      "Текущий пользователь",
      "whoami",
      "Windows identity."
    ],
    [
      "SID пользователя",
      "whoami /user",
      "SID текущей учётной записи."
    ],
    [
      "Группы",
      "whoami /groups",
      "Группы для локальной авторизации."
    ]
  ],
  "sec-vuln": [
    [
      "Версия Windows",
      "Get-ComputerInfo | Select-Object WindowsProductName,WindowsVersion,OsBuildNumber",
      "Контекст применимости обновлений."
    ],
    [
      "Установленные hotfix",
      "Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 15 HotFixID,InstalledOn",
      "Не полный перечень всех обновлений."
    ],
    [
      "Обновления приложений",
      "winget list --upgrade-available",
      "Показывает доступные обновления при настроенном winget."
    ]
  ],
  "intro": [
    [
      "PowerShell version",
      "$PSVersionTable.PSVersion",
      "Shows the installed PowerShell version."
    ],
    [
      "Current identity",
      "whoami",
      "Shows the current Windows identity."
    ],
    [
      "Windows system information",
      "Get-ComputerInfo | Select-Object WindowsProductName,OsVersion,OsArchitecture",
      "Read-only OS and architecture summary."
    ]
  ],
  "computer": [
    [
      "CPU details",
      "Get-CimInstance Win32_Processor | Select-Object Name,NumberOfCores,NumberOfLogicalProcessors",
      "Shows processor model, cores and logical processors."
    ],
    [
      "Physical memory",
      "Get-CimInstance Win32_ComputerSystem | Select-Object TotalPhysicalMemory",
      "Shows installed physical RAM in bytes."
    ],
    [
      "Storage devices",
      "Get-PhysicalDisk | Select-Object FriendlyName,MediaType,Size",
      "Lists physical disks and media types."
    ]
  ],
  "os": [
    [
      "Windows version",
      "Get-ComputerInfo | Select-Object WindowsProductName,OsVersion,OsBuildNumber",
      "Shows Windows edition, version and build."
    ],
    [
      "Operating system",
      "Get-CimInstance Win32_OperatingSystem | Select-Object Caption,Version,BuildNumber",
      "Queries the local operating system."
    ],
    [
      "Top CPU processes",
      "Get-Process | Sort-Object CPU -Descending | Select-Object -First 10",
      "Displays processes by accumulated CPU time."
    ]
  ],
  "network-basics": [
    [
      "IP configuration",
      "Get-NetIPConfiguration",
      "Shows addresses, gateways and DNS servers."
    ],
    [
      "IPv4 routes",
      "Get-NetRoute -AddressFamily IPv4 | Format-Table DestinationPrefix,NextHop,InterfaceAlias",
      "Lists IPv4 routes."
    ],
    [
      "Loopback test",
      "Test-Connection 127.0.0.1 -Count 3",
      "Tests the local IP stack."
    ]
  ],
  "osi": [
    [
      "Listening TCP connections",
      "Get-NetTCPConnection -State Listen",
      "Shows listening TCP endpoints."
    ],
    [
      "DNS lookup",
      "Resolve-DnsName example.com",
      "Queries the configured DNS resolver."
    ],
    [
      "HTTP HEAD request",
      "(Invoke-WebRequest -Method Head -Uri https://example.com -TimeoutSec 10).StatusCode",
      "Requests response headers from a public test domain."
    ]
  ],
  "dns": [
    [
      "Resolve domain",
      "Resolve-DnsName example.com",
      "Shows DNS records returned for the test domain."
    ],
    [
      "DNS client servers",
      "Get-DnsClientServerAddress",
      "Lists DNS server addresses configured on interfaces."
    ],
    [
      "DNS cache sample",
      "Get-DnsClientCache | Select-Object -First 10",
      "Displays a small sample of the local DNS client cache."
    ]
  ],
  "network-hardware": [
    [
      "Network adapters",
      "Get-NetAdapter | Format-Table Name,InterfaceDescription,Status,LinkSpeed",
      "Shows physical and virtual Windows network adapters."
    ],
    [
      "PnP network devices",
      "Get-PnpDevice -Class Net | Format-Table Status,FriendlyName,InstanceId",
      "Lists Plug and Play network devices."
    ],
    [
      "Adapter statistics",
      "Get-NetAdapterStatistics",
      "Shows packet and error counters for adapters."
    ]
  ],
  "ethernet-mac": [
    [
      "MAC addresses",
      "Get-NetAdapter | Format-Table Name,MacAddress,Status,LinkSpeed",
      "Shows MAC addresses and link state."
    ],
    [
      "Neighbor table",
      "Get-NetNeighbor -AddressFamily IPv4",
      "Shows IPv4 neighbor entries, including link-layer addresses."
    ],
    [
      "Adapter counters",
      "Get-NetAdapterStatistics",
      "Displays receive/transmit packet and error statistics."
    ]
  ],
  "arp": [
    [
      "Neighbor cache",
      "Get-NetNeighbor -AddressFamily IPv4",
      "Shows IPv4-to-link-layer neighbor entries."
    ],
    [
      "ARP table",
      "arp -a",
      "Displays the local ARP cache."
    ],
    [
      "Adapter counters",
      "Get-NetAdapterStatistics",
      "Shows packet and error counters."
    ]
  ],
  "ipv4": [
    [
      "IPv4 addresses",
      "Get-NetIPAddress -AddressFamily IPv4 | Format-Table InterfaceAlias,IPAddress,PrefixLength",
      "Shows IPv4 addresses and prefix lengths."
    ],
    [
      "IPv4 routes",
      "Get-NetRoute -AddressFamily IPv4 | Format-Table DestinationPrefix,NextHop,InterfaceAlias",
      "Lists IPv4 routes."
    ],
    [
      "IP configuration",
      "Get-NetIPConfiguration",
      "Shows addresses, gateways and DNS."
    ]
  ],
  "subnet-cidr": [
    [
      "Address prefixes",
      "Get-NetIPAddress -AddressFamily IPv4 | Format-Table InterfaceAlias,IPAddress,PrefixLength",
      "Inspect address and prefix length."
    ],
    [
      "Route table",
      "Get-NetRoute -AddressFamily IPv4",
      "Compare connected and default routes."
    ],
    [
      "Selected route",
      "Find-NetRoute -RemoteIPAddress 1.1.1.1",
      "Shows the route Windows selects for the example destination."
    ]
  ],
  "dhcp": [
    [
      "IP configuration",
      "Get-NetIPConfiguration",
      "Inspect the current address, gateway and DNS configuration."
    ],
    [
      "DHCP leases",
      "ipconfig /all",
      "Shows DHCP enabled state, lease timestamps, gateway and DNS details."
    ],
    [
      "DNS servers",
      "Get-DnsClientServerAddress",
      "Lists configured DNS server addresses."
    ]
  ],
  "nat-routing": [
    [
      "IPv4 routes",
      "Get-NetRoute -AddressFamily IPv4",
      "Lists the active IPv4 route table."
    ],
    [
      "Route lookup",
      "Find-NetRoute -RemoteIPAddress 1.1.1.1",
      "Shows the selected route to an example public IP."
    ],
    [
      "Windows NAT objects",
      "Get-NetNat",
      "Lists configured Windows NAT instances, if present."
    ]
  ],
  "tcp-udp-ports": [
    [
      "Listening TCP endpoints",
      "Get-NetTCPConnection -State Listen",
      "Lists TCP listening endpoints."
    ],
    [
      "UDP endpoints",
      "Get-NetUDPEndpoint",
      "Lists local UDP endpoints."
    ],
    [
      "Service name lookup",
      "Get-Service | Select-Object -First 10",
      "Shows a small sample of local Windows services; this is not a port map."
    ]
  ],
  "http-tls": [
    [
      "HTTPS connectivity",
      "Test-NetConnection example.com -Port 443",
      "Checks TCP connectivity to the test domain on port 443."
    ],
    [
      "HTTP response",
      "(Invoke-WebRequest -Method Head -Uri https://example.com -TimeoutSec 10).StatusCode",
      "Requests response headers from a public test domain."
    ],
    [
      "TLS cipher suites",
      "Get-TlsCipherSuite | Select-Object -First 10",
      "Shows a sample of cipher suites available to Windows."
    ]
  ],
  "wifi": [
    [
      "Wi-Fi interfaces",
      "netsh wlan show interfaces",
      "Shows Wi-Fi interface state and connection details."
    ],
    [
      "Wi-Fi capabilities",
      "netsh wlan show drivers",
      "Shows supported radio types and driver capabilities."
    ],
    [
      "Physical adapters",
      "Get-NetAdapter -Physical | Format-Table Name,InterfaceDescription,Status,LinkSpeed",
      "Lists physical network adapters; compare with the virtual WSL interface."
    ]
  ],
  "linux-terminal": [
    [
      "Current directory",
      "Get-Location",
      "Shows the current PowerShell working directory."
    ],
    [
      "Shell version",
      "$PSVersionTable.PSVersion",
      "Shows the current PowerShell version."
    ],
    [
      "Pipeline example",
      "'one','two','three' | Measure-Object",
      "Counts objects passed through the PowerShell pipeline."
    ]
  ],
  "linux-filesystem": [
    [
      "Root drive overview",
      "Get-PSDrive -PSProvider FileSystem",
      "Shows available filesystem drives and free space."
    ],
    [
      "Top-level system directories",
      "Get-ChildItem C:\\ -Directory | Select-Object -First 10",
      "Lists a small sample of directories on the Windows system drive."
    ],
    [
      "Disk volumes",
      "Get-Volume | Select-Object DriveLetter,FileSystemLabel,FileSystem,Size,SizeRemaining",
      "Shows volume and free-space information."
    ]
  ],
  "linux-navigation": [
    [
      "Current path",
      "Get-Location",
      "Shows the current working directory."
    ],
    [
      "Directory contents",
      "Get-ChildItem -Force | Select-Object -First 20",
      "Lists a sample of visible and hidden items."
    ],
    [
      "Child directories",
      "Get-ChildItem -Directory | Select-Object Name",
      "Lists directories in the current path."
    ]
  ],
  "linux-permissions": [
    [
      "Current identity",
      "whoami",
      "Shows the current Windows identity."
    ],
    [
      "Access control list",
      "Get-Acl $env:USERPROFILE | Format-List Owner,AccessToString",
      "Reads the ACL on the current user profile directory."
    ],
    [
      "System file permissions",
      "Get-Acl $env:WINDIR\\System32\\drivers\\etc\\hosts | Format-List Owner,AccessToString",
      "Reads the ACL on the local hosts file."
    ]
  ],
  "linux-processes": [
    [
      "Process list",
      "Get-Process | Select-Object -First 15 Id,ProcessName,CPU,WorkingSet",
      "Shows a sample of processes and resource use."
    ],
    [
      "Top CPU processes",
      "Get-Process | Sort-Object CPU -Descending | Select-Object -First 10",
      "Sorts processes by accumulated CPU time."
    ],
    [
      "Physical memory",
      "Get-CimInstance Win32_OperatingSystem | Select-Object TotalVisibleMemorySize,FreePhysicalMemory",
      "Shows Windows memory totals in KB."
    ]
  ],
  "network-security": [
    [
      "Firewall profiles",
      "Get-NetFirewallProfile | Format-Table Name,Enabled,DefaultInboundAction,DefaultOutboundAction",
      "Reads the status and default actions of Windows Firewall profiles."
    ],
    [
      "Enabled firewall rules",
      "Get-NetFirewallRule -Enabled True | Select-Object -First 10 DisplayName,Direction,Action",
      "Shows a small sample of enabled firewall rules."
    ],
    [
      "Network profile",
      "Get-NetConnectionProfile",
      "Shows the current network category and connectivity."
    ]
  ],
  "arch-hardware": [
    [
      "CPU details",
      "Get-CimInstance Win32_Processor | Select-Object Name,NumberOfCores,NumberOfLogicalProcessors",
      "Shows CPU model, cores and logical processors."
    ],
    [
      "Physical memory modules",
      "Get-CimInstance Win32_PhysicalMemory | Select-Object Manufacturer,Capacity,Speed",
      "Shows installed memory modules."
    ],
    [
      "Physical disks",
      "Get-PhysicalDisk | Select-Object FriendlyName,MediaType,Size",
      "Lists physical storage devices."
    ]
  ],
  "arch-binary": [
    [
      "Binary to decimal",
      "[Convert]::ToInt32('1010',2)",
      "Converts the binary string 1010 to decimal."
    ],
    [
      "Decimal to hexadecimal",
      "'{0:X}' -f 255",
      "Formats 255 as hexadecimal."
    ],
    [
      "Decimal to binary",
      "[Convert]::ToString(255,2).PadLeft(8,'0')",
      "Formats 255 as an eight-bit binary string."
    ]
  ],
  "arch-network-devices": [
    [
      "Baseboard",
      "Get-CimInstance Win32_BaseBoard | Select-Object Manufacturer,Product,Version",
      "Shows motherboard details."
    ],
    [
      "BIOS/UEFI information",
      "Get-CimInstance Win32_BIOS | Select-Object Manufacturer,SMBIOSBIOSVersion,ReleaseDate",
      "Reads firmware identification."
    ],
    [
      "System devices",
      "Get-PnpDevice -Class System,Net | Select-Object -First 20 Status,FriendlyName",
      "Lists a sample of system and network devices."
    ]
  ],
  "arch-ethernet-mac": [
    [
      "Network adapters",
      "Get-NetAdapter | Format-Table Name,InterfaceDescription,Status,MacAddress",
      "Shows adapters and link-layer addresses."
    ],
    [
      "Adapter statistics",
      "Get-NetAdapterStatistics",
      "Reads packet and error counters."
    ],
    [
      "Device status",
      "Get-PnpDevice -Class Net | Format-Table Status,FriendlyName",
      "Lists network devices and status."
    ]
  ],
  "arch-ip-subnet": [
    [
      "Physical memory",
      "Get-CimInstance Win32_OperatingSystem | Select-Object TotalVisibleMemorySize,FreePhysicalMemory",
      "Shows memory totals in KB."
    ],
    [
      "Top memory processes",
      "Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 10 ProcessName,WorkingSet64",
      "Shows processes with the largest working sets."
    ],
    [
      "Memory page size",
      "[Environment]::SystemPageSize",
      "Shows the system memory page size in bytes."
    ]
  ],
  "arch-dhcp-dns-nat": [
    [
      "Firmware type",
      "Get-ComputerInfo | Select-Object BiosFirmwareType,BiosVersion",
      "Shows firmware information exposed by Windows."
    ],
    [
      "Secure Boot status",
      "Confirm-SecureBootUEFI",
      "Checks Secure Boot on supported UEFI systems; may require elevated PowerShell."
    ],
    [
      "TPM status",
      "Get-Tpm | Select-Object TpmPresent,TpmReady,ManagedAuthLevel",
      "Reads TPM status when the cmdlet and hardware are available."
    ]
  ],
  "arch-tcp-udp-ports": [
    [
      "Process IDs",
      "Get-Process | Select-Object -First 15 Id,ProcessName",
      "Shows process identifiers."
    ],
    [
      "Process thread counts",
      "Get-Process | Select-Object -First 15 Id,ProcessName,Threads",
      "Shows process thread collections."
    ],
    [
      "Current process",
      "$PID",
      "Displays the current PowerShell process ID."
    ]
  ],
  "arch-http-tls": [
    [
      "WSL status",
      "wsl --status",
      "Shows WSL version and configuration."
    ],
    [
      "Hypervisor presence",
      "Get-ComputerInfo | Select-Object HyperVisorPresent",
      "Shows whether Windows reports a hypervisor."
    ],
    [
      "Docker version (if installed)",
      "docker version",
      "Displays Docker client/server versions if available."
    ]
  ],
  "arch-routing-wifi": [
    [
      "Network adapters",
      "Get-NetAdapter | Format-Table Name,Status,LinkSpeed,MacAddress",
      "Lists physical and virtual adapters."
    ],
    [
      "IP configuration",
      "Get-NetIPConfiguration",
      "Shows addresses, gateways and DNS."
    ],
    [
      "Route table",
      "Get-NetRoute -AddressFamily IPv4",
      "Shows active IPv4 routes."
    ]
  ],
  "sec-risk": [
    [
      "IP configuration",
      "Get-NetIPConfiguration",
      "Inventory of local network interfaces and addresses."
    ],
    [
      "Listening TCP endpoints",
      "Get-NetTCPConnection -State Listen",
      "Lists local listening TCP endpoints."
    ],
    [
      "Firewall profiles",
      "Get-NetFirewallProfile",
      "Reads enabled state and default actions for firewall profiles."
    ]
  ],
  "sec-controls": [
    [
      "Firewall profiles",
      "Get-NetFirewallProfile",
      "Reads Windows Firewall profile state."
    ],
    [
      "Running services",
      "Get-Service | Where-Object Status -eq 'Running' | Select-Object -First 15 Name,DisplayName",
      "Shows a sample of running services."
    ],
    [
      "Defender status (if available)",
      "Get-MpComputerStatus | Select-Object AntivirusEnabled,RealTimeProtectionEnabled",
      "Reads Microsoft Defender status where the cmdlet is available."
    ]
  ],
  "sec-crypto": [
    [
      "SHA-256 file hash",
      "Get-FileHash $env:WINDIR\\win.ini -Algorithm SHA256",
      "Computes a hash without changing the file."
    ],
    [
      "TLS cipher suites",
      "Get-TlsCipherSuite | Select-Object -First 10 Name",
      "Shows a sample of supported TLS cipher suites."
    ],
    [
      "Certificate store sample",
      "Get-ChildItem Cert:\\CurrentUser\\My | Select-Object -First 5 Subject,NotAfter",
      "Shows a small sample of personal certificate metadata; never export private keys."
    ]
  ],
  "sec-data": [
    [
      "User profile ACL",
      "Get-Acl $env:USERPROFILE | Format-List Owner,AccessToString",
      "Reads permissions on the current user profile."
    ],
    [
      "File metadata",
      "Get-Item $env:WINDIR\\win.ini | Select-Object FullName,Length,LastWriteTime",
      "Shows metadata only, not file contents."
    ],
    [
      "File hash",
      "Get-FileHash $env:WINDIR\\win.ini -Algorithm SHA256",
      "Computes a content hash for integrity comparison."
    ]
  ],
  "sec-cloud": [
    [
      "Synthetic least-privilege policy",
      "@{Effect='Allow';Action=@('storage:GetObject');Resource=@('example-bucket/training/*')} | ConvertTo-Json -Depth 4",
      "Prints a sample policy object; no cloud credentials are used."
    ],
    [
      "Synthetic wildcard policy",
      "@{Effect='Allow';Action=@('*');Resource=@('*')} | ConvertTo-Json -Depth 4",
      "Prints an intentionally overbroad example for review only."
    ],
    [
      "Compare policy fields",
      "'Review Action and Resource scope; do not apply the sample to a real account.'",
      "Records the review instruction in the terminal."
    ]
  ],
  "sec-governance": [
    [
      "Timestamp",
      "Get-Date -Format o",
      "Produces an ISO 8601 timestamp for a sample audit record."
    ],
    [
      "System context",
      "Get-ComputerInfo | Select-Object WindowsProductName,OsVersion",
      "Records basic platform context without user secrets."
    ],
    [
      "Evidence hash",
      "'EX-001 training record' | Set-Content -Path $env:TEMP\\ca-evidence.txt; Get-FileHash $env:TEMP\\ca-evidence.txt -Algorithm SHA256",
      "Creates a temporary training artifact and calculates its hash. Remove the file after the exercise if desired."
    ]
  ],
  "win-architecture": [
    [
      "Windows version",
      "Get-ComputerInfo | Select-Object WindowsProductName,WindowsVersion,OsBuildNumber",
      "Read-only OS version details."
    ],
    [
      "Secure Boot",
      "Confirm-SecureBootUEFI",
      "Returns Secure Boot state where supported; may require elevated PowerShell."
    ],
    [
      "TPM status",
      "Get-Tpm | Select-Object TpmPresent,TpmReady",
      "Reads TPM readiness; does not change TPM settings."
    ]
  ],
  "win-identity-acl": [
    [
      "Current identity",
      "whoami /user",
      "Shows current user SID."
    ],
    [
      "Group membership",
      "whoami /groups",
      "Shows group SIDs and attributes in the current token."
    ],
    [
      "File ACL",
      "Get-Acl $env:windir | Format-List",
      "Reads ACL metadata for the Windows directory."
    ]
  ],
  "win-process-services": [
    [
      "Processes",
      "Get-CimInstance Win32_Process | Select-Object -First 20 ProcessId,ParentProcessId,Name",
      "Reads process metadata."
    ],
    [
      "Services",
      "Get-Service | Select-Object -First 20 Name,Status,StartType",
      "Reads service state; does not start or stop services."
    ],
    [
      "Run keys",
      "Get-ItemProperty 'HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run' -ErrorAction SilentlyContinue",
      "Reads a common autorun location; an empty result is not proof of no autorun."
    ]
  ],
  "win-event-logs": [
    [
      "Recent System events",
      "Get-WinEvent -LogName System -MaxEvents 20 | Select-Object TimeCreated,Id,LevelDisplayName,ProviderName",
      "Reads recent system events."
    ],
    [
      "Recent Security events",
      "Get-WinEvent -LogName Security -MaxEvents 10 | Select-Object TimeCreated,Id,ProviderName -ErrorAction SilentlyContinue",
      "Access may require elevated rights and audit settings."
    ],
    [
      "PowerShell version",
      "$PSVersionTable.PSVersion",
      "Records the PowerShell version used for analysis."
    ]
  ],
  "win-active-directory": [
    [
      "Domain membership",
      "Get-CimInstance Win32_ComputerSystem | Select-Object Name,PartOfDomain,Domain",
      "Read-only; reports domain join state."
    ],
    [
      "Locate domain controller",
      "nltest /dsgetdc:$env:USERDNSDOMAIN",
      "Read-only DC Locator query; run only in an authorized domain."
    ],
    [
      "Domain information",
      "Get-ADDomain",
      "Requires RSAT ActiveDirectory module and domain access; read-only."
    ]
  ],
  "win-kerberos": [
    [
      "Ticket cache",
      "klist",
      "Lists current Kerberos tickets; redact internal names before sharing."
    ],
    [
      "Time service status",
      "w32tm /query /status",
      "Reads current time synchronization status."
    ],
    [
      "User principal name",
      "whoami /upn",
      "Displays current UPN if available."
    ]
  ],
  "win-ldap-identity": [
    [
      "LDAP SRV records",
      "Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.$env:USERDNSDOMAIN",
      "Read-only DNS service discovery."
    ],
    [
      "LDAPS connectivity",
      "Test-NetConnection -ComputerName [DC-FQDN] -Port 636",
      "Replace placeholder only with an authorized domain controller."
    ],
    [
      "Current UPN",
      "whoami /upn",
      "Displays current principal name."
    ]
  ],
  "win-group-policy": [
    [
      "Applied policy summary",
      "gpresult /r",
      "Read-only report of applied user and computer policies."
    ],
    [
      "HTML policy report",
      "gpresult /h \"$env:TEMP\\cyberacademy-gpresult.html\"",
      "Creates a local report; inspect for sensitive organization details before sharing."
    ],
    [
      "SYSVOL availability",
      "Test-Path \"\\\\$env:USERDNSDOMAIN\\SYSVOL\"",
      "Read-only check in a domain environment."
    ]
  ],
  "script-shell-basics": [
    [
      "Shell and Bash",
      "printf 'Shell: %s\\n' \"$SHELL\"; bash --version | head -n 1",
      "Read-only version information."
    ],
    [
      "Exit status",
      "grep -q root /etc/passwd; printf 'exit=%s\\n' \"$?\"",
      "Shows the exit code of the previous command."
    ],
    [
      "Pipeline",
      "printf '%s\\n' alpha beta gamma | sort | wc -l",
      "Demonstrates standard output piped between commands."
    ]
  ],
  "script-powershell": [
    [
      "PowerShell edition",
      "$PSVersionTable | Select-Object PSVersion,PSEdition",
      "Reads PowerShell version information."
    ],
    [
      "Filter process objects",
      "Get-Process | Where-Object CPU -gt 1 | Select-Object -First 10 Name,Id,CPU",
      "Read-only object filtering."
    ],
    [
      "Get examples",
      "Get-Help Get-Process -Examples",
      "Displays local help examples if available."
    ]
  ],
  "script-python-security": [
    [
      "Python version",
      "python3 --version",
      "Reads interpreter version."
    ],
    [
      "JSON round-trip",
      "python3 -c 'import json; d={\"status\":\"ok\",\"count\":3}; print(json.dumps(d, indent=2))'",
      "Creates and serializes an in-memory object."
    ],
    [
      "File metadata",
      "python3 -c 'from pathlib import Path; p=Path(\"/etc/hosts\"); print(p.exists(), p.stat().st_size if p.exists() else None)'",
      "Reads metadata only; does not modify the file."
    ]
  ],
  "script-git-api": [
    [
      "Git version",
      "git --version",
      "Reads installed Git version."
    ],
    [
      "Parse JSON",
      "python3 -c 'import json; print(json.loads(\"{\\\\\"ok\\\\\":true,\\\\\"items\\\\\":[1,2]}\"))'",
      "Parses a small JSON string locally."
    ],
    [
      "HTTP headers",
      "curl -I https://example.com",
      "Public training request; no credentials or private data."
    ]
  ],
  "soc-workflow": [
    [
      "Case note template",
      "printf '%s\\n' 'Alert ID: LAB-001' 'Asset: [training-host]' 'Time: [UTC]' 'Evidence: [source]' 'Hypothesis: [testable statement]' 'Decision: [close/escalate]'",
      "Creates a fictional case note template."
    ],
    [
      "UTC timestamp",
      "date -u +%FT%TZ",
      "Records current UTC time."
    ],
    ["Severity triage fields","printf '%s\\n' 'Severity: [low/medium/high]' 'Impact: [asset and service]' 'Confidence: [evidence quality]' 'Escalation owner: [role]'","Creates a fictional triage note; no event data is accessed."],
  ],
  "soc-telemetry-logs": [
    [
      "Windows System events",
      "Get-WinEvent -LogName System -MaxEvents 10 | Select-Object TimeCreated,Id,ProviderName",
      "Read-only Windows telemetry."
    ],
    [
      "Linux journal",
      "journalctl -n 10 --no-pager",
      "Read-only recent Linux events."
    ],
    [
      "Windows process metadata",
      "Get-CimInstance Win32_Process | Select-Object -First 10 ProcessId,ParentProcessId,Name",
      "Read-only process metadata."
    ]
  ],
  "soc-siem-search": [
    [
      "Filter synthetic events",
      "python3 -c 'events=[{\"user\":\"alex\",\"event\":\"login\",\"result\":\"fail\"},{\"user\":\"alex\",\"event\":\"login\",\"result\":\"fail\"},{\"user\":\"sam\",\"event\":\"login\",\"result\":\"success\"}]; print([e for e in events if e[\"result\"]==\"fail\"])'",
      "Filters fictional in-memory events only."
    ],
    [
      "Aggregate synthetic results",
      "python3 -c 'from collections import Counter; print(Counter([\"fail\",\"fail\",\"success\"]))'",
      "Demonstrates simple event aggregation."
    ],
    ["Count synthetic event outcomes","python3 -c 'from collections import Counter; events=[\"fail\",\"fail\",\"success\",\"unknown\"]; print(Counter(events))'","Counts a fixed in-memory example; no SIEM is queried."],
  ],
  "soc-attack-detection": [
    [
      "Fictional process event",
      "printf '%s\\n' 'Parent: winword.exe' 'Child: powershell.exe' 'CommandLine: [redacted training placeholder]' 'Network: none recorded'",
      "Synthetic event for hypothesis discussion only."
    ],
    [
      "Hash training artifact",
      "printf '%s\\n' 'SOC-TRAINING-EVENT-01' | sha256sum",
      "Calculates a hash of a fixed training string."
    ],
    ["Detection hypothesis template","printf '%s\\n' 'Behavior: [observable action]' 'Telemetry: [required source]' 'Expected false positives: [benign cases]' 'Validation: [test evidence]'","Creates a fictional detection hypothesis template."],
  ],
  "ir-lifecycle": [
    [
      "Incident note",
      "printf '%s\\n' 'Incident: IR-TRAIN-01' 'Detected: [UTC]' 'Affected asset: [training asset]' 'Observed facts: [facts]' 'Unknowns: [unknowns]' 'Initial severity: [reason]'",
      "Creates a fictional incident note."
    ],
    [
      "UTC timestamp",
      "date -u +%FT%TZ",
      "Records current UTC time."
    ],
    ["Lifecycle checklist","printf '%s\\n' 'Prepare: [roles and contacts]' 'Detect: [signal and timestamp]' 'Analyze: [scope and confidence]' 'Contain: [approved action]' 'Recover: [validation]' 'Improve: [owner and due date]'","Prints a fictional incident-response checklist."],
  ],
  "ir-containment-recovery": [
    [
      "Decision options",
      "printf '%s\\n' 'Option A: isolate training endpoint' 'Option B: disable all network access' 'Option C: preserve evidence and escalate'",
      "Fictional options for impact and authority analysis."
    ],
    [
      "Hash training marker",
      "printf '%s\\n' 'IR-RECOVERY-TRAINING' | sha256sum",
      "Hashes a fixed training string."
    ],
    ["Recovery validation note","printf '%s\\n' 'Restore source: [trusted backup]' 'Integrity: [verification]' 'Service health: [checks]' 'Monitoring window: [duration]' 'Residual risk: [owner]'","Creates a fictional recovery validation note."],
  ],
  "ir-evidence": [
    [
      "Create training artifact",
      "printf '%s\\n' 'Cyber Academy IR training artifact' > /tmp/ca-ir-evidence.txt",
      "Creates a temporary text file in the Linux environment."
    ],
    [
      "Calculate SHA-256",
      "sha256sum /tmp/ca-ir-evidence.txt",
      "Calculates integrity hash of the training file."
    ],
    [
      "Read metadata",
      "stat /tmp/ca-ir-evidence.txt",
      "Reads size, permissions and timestamps."
    ]
  ],
  "ir-reporting": [
    [
      "Report template",
      "printf '%s\\n' 'Summary: [what happened]' 'Impact: [confirmed impact]' 'Timeline: [UTC events]' 'Root cause: [evidence-based]' 'Actions: [owner and due date]' 'Residual risk: [remaining risk]'",
      "Creates a fictional final report structure."
    ],
    [
      "Hash report marker",
      "printf '%s\\n' 'IR-REPORT-TEMPLATE' | sha256sum",
      "Demonstrates integrity hashing of a training marker."
    ],
    ["Corrective action tracker","printf '%s\\n' 'Finding: [evidence-backed]' 'Action: [specific change]' 'Owner: [role]' 'Due: [date]' 'Retest: [acceptance criteria]'","Creates a fictional corrective-action record."],
  ],
  "web-http-architecture": [
    [
      "HTTP headers",
      "(Invoke-WebRequest -Method Head -Uri https://example.com -TimeoutSec 10).Headers",
      "Безопасный HEAD-запрос к публичному учебному домену."
    ],
    [
      "TLS certificate summary",
      "(Invoke-WebRequest -Method Head -Uri https://example.com -TimeoutSec 10).BaseResponse.StatusCode",
      "Проверяет HTTP status; не делает выводов о безопасности приложения."
    ]
  ],
  "web-sessions-auth": [
    [
      "Cookie security note",
      "'Secure; HttpOnly; SameSite; short lifetime; server-side revocation'",
      "Текстовая памятка, не читает пользовательские cookie."
    ]
  ],
  "web-owasp-injection": [
    [
      "Parameterized query note",
      "'Use parameters for SQL values; encode output for its HTML/JS context'",
      "Памятка по защитным контролям."
    ]
  ],
  "web-api-security": [
    [
      "API authorization note",
      "'Check subject, object, action and tenant on the server'",
      "Памятка, не отправляет API-запросы."
    ]
  ],
  "vuln-lifecycle": [
    [
      "Windows version inventory",
      "Get-ComputerInfo | Select-Object WindowsProductName,WindowsVersion,OsBuildNumber",
      "Read-only локальная инвентаризация."
    ],
    [
      "Installed hotfixes",
      "Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10",
      "Read-only список последних обновлений."
    ]
  ],
  "vuln-recon": [
    [
      "DNS lookup",
      "Resolve-DnsName example.com",
      "Read-only запрос публичного учебного имени."
    ],
    [
      "Scope template",
      "'In scope: [owned asset] | Excluded: [systems] | Window: [UTC] | Stop contact: [role]'",
      "Текстовая заготовка scope."
    ]
  ],
  "vuln-validation": [
    [
      "OS build",
      "Get-ComputerInfo | Select-Object OsName,OsVersion,OsBuildNumber",
      "Read-only данные ОС; применимость CVE проверяй по официальному advisory."
    ],
    [
      "Hotfix inventory",
      "Get-HotFix | Select-Object -First 10 HotFixID,InstalledOn",
      "Read-only список обновлений."
    ]
  ],
  "vuln-pentest-report": [
    [
      "UTC timestamp",
      "(Get-Date).ToUniversalTime().ToString('o')",
      "Фиксирует время UTC."
    ],
    [
      "Report template",
      "'Scope: [approved] | Finding: [title] | Evidence: [source] | Fix: [root cause] | Retest: [result]'",
      "Текстовая структура finding."
    ]
  ],
  "dfir-filesystems": [
    [
      "File metadata",
      "Get-Item $env:windir\\win.ini | Select-Object FullName,Length,CreationTimeUtc,LastWriteTimeUtc",
      "Read-only метаданные файла."
    ],
    [
      "File hash",
      "Get-FileHash $env:windir\\win.ini -Algorithm SHA256",
      "Хеширует системный учебный файл для демонстрации."
    ]
  ],
  "dfir-disk-images": [
    [
      "Training file hash",
      "Get-FileHash $env:windir\\win.ini -Algorithm SHA256",
      "Демонстрирует хеширование файла, не выполняет acquisition образа."
    ],
    [
      "UTC timestamp",
      "(Get-Date).ToUniversalTime().ToString('o')",
      "Фиксирует время UTC."
    ]
  ],
  "dfir-memory-network": [
    [
      "Process inventory",
      "Get-Process | Select-Object -First 12 Id,ProcessName,StartTime",
      "Read-only локальные процессы; не является сбором дампа памяти."
    ],
    [
      "TCP connections",
      "Get-NetTCPConnection | Select-Object -First 12 LocalAddress,LocalPort,RemoteAddress,RemotePort,State",
      "Read-only локальные соединения."
    ]
  ],
  "dfir-analysis-report": [
    [
      "UTC timestamp",
      "(Get-Date).ToUniversalTime().ToString('o')",
      "Фиксирует время UTC."
    ],
    [
      "Evidence hash",
      "Get-FileHash $env:windir\\win.ini -Algorithm SHA256",
      "Демонстрация SHA-256 на системном файле."
    ]
  ],
  "cloud-shared-responsibility": [["IaaS/PaaS/SaaS matrix","@([pscustomobject]@{Model='IaaS';Provider='Physical + virtualization';Customer='OS + app + data'},[pscustomobject]@{Model='PaaS';Provider='Platform + runtime';Customer='Code + identity + data'},[pscustomobject]@{Model='SaaS';Provider='Application';Customer='Users + roles + data'}) | Format-Table -AutoSize","Показывает синтетическое распределение обязанностей; сверяй границы с документацией конкретного сервиса."],["Control ownership","@([pscustomobject]@{Control='Privileged MFA';Owner='Customer'},[pscustomobject]@{Control='Datacenter access';Owner='Provider'},[pscustomobject]@{Control='Tenant roles';Owner='Customer'}) | Format-Table -AutoSize","Сопоставляет контроль с ответственной стороной."],["Evidence record","[pscustomobject]@{Service='Training SaaS';Control='Privileged MFA';Owner='Customer';Evidence='Tenant policy + sign-in audit'} | Format-List","Создаёт локальную учебную запись контроля без подключения к tenant."]],
    [
      "JSON policy example",
      "$policy = @{ Effect = 'Allow'; Action = @('read'); Resource = 'training' }; $policy | ConvertTo-Json -Depth 4",
      "Создаёт локальный синтетический объект policy."
    ],
    [
      "UTC timestamp",
      "(Get-Date).ToUniversalTime().ToString('o')",
      "Фиксирует время UTC для учебного журнала."
    ]
  ],
  "cloud-iam-secrets": [["Scoped workload role","[pscustomobject]@{Principal='training-workload';Action='storage:GetObject';Resource='training-bucket/reports/*';Credential='short-lived'} | Format-List","Показывает ограниченную синтетическую роль workload."],["Policy comparison","@([pscustomobject]@{Name='reader';Action='GetObject';Resource='training/*'},[pscustomobject]@{Name='admin';Action='*';Resource='*'}) | Format-Table -AutoSize","Сравнивает узкую политику и wildcard-доступ."],["Secret lifecycle","'Create: owner assigned','Store: secret manager','Use: short-lived access','Rotate: update consumers','Revoke: disable old credential' | ForEach-Object { $_ }","Показывает безопасные этапы жизненного цикла секрета без создания настоящих ключей."]],
    [
      "JSON policy example",
      "$policy = @{ Effect = 'Allow'; Action = @('read'); Resource = 'training' }; $policy | ConvertTo-Json -Depth 4",
      "Создаёт локальный синтетический объект policy."
    ],
    [
      "UTC timestamp",
      "(Get-Date).ToUniversalTime().ToString('o')",
      "Фиксирует время UTC для учебного журнала."
    ]
  ],
  "cloud-network-logging": [["Route table sample","@([pscustomobject]@{Prefix='10.20.0.0/16';NextHop='local'},[pscustomobject]@{Prefix='10.30.0.0/16';NextHop='peering-01'},[pscustomobject]@{Prefix='0.0.0.0/0';NextHop='nat-gateway-01'}) | Format-Table -AutoSize","Показывает синтетические маршруты; это не конфигурация реальной VPC/VNet."],["Flow log triage","@([pscustomobject]@{Source='10.20.1.4';Destination='10.20.2.8';Port=443;Action='ACCEPT'},[pscustomobject]@{Source='10.20.1.4';Destination='203.0.113.9';Port=443;Action='REJECT'}) | Format-Table -AutoSize","Интерпретируй метаданные потока и решение фильтра; payload здесь отсутствует."],["Telemetry sources","'Flow logs: traffic metadata','DNS logs: name resolution','Firewall logs: policy decision','Host logs: process context' | ForEach-Object { $_ }","Сравни источники видимости и ограничения каждого."]],
    [
      "JSON policy example",
      "$policy = @{ Effect = 'Allow'; Action = @('read'); Resource = 'training' }; $policy | ConvertTo-Json -Depth 4",
      "Создаёт локальный синтетический объект policy."
    ],
    [
      "UTC timestamp",
      "(Get-Date).ToUniversalTime().ToString('o')",
      "Фиксирует время UTC для учебного журнала."
    ]
  ],
  "cloud-devsecops": [["Pipeline stages","'1 source review + branch protection','2 SAST + SCA + secret scan','3 build + SBOM + provenance','4 image/IaC policy checks','5 verify digest + deployment gate','6 runtime monitoring' | ForEach-Object { $_ }","Показывает контрольные точки безопасной поставки."],["SBOM sample","@([pscustomobject]@{Name='training-lib';Version='1.2.0';Type='library'},[pscustomobject]@{Name='base-image';Version='2026.01';Type='container'}) | ConvertTo-Json -Depth 4","Создаёт синтетический перечень компонентов; SBOM не доказывает отсутствие уязвимостей."],["Artifact admission","[pscustomobject]@{Digest='immutable';Provenance='verified';Findings='triaged';ExceptionOwner='required';Expiry='required'} | Format-List","Проверяет метаданные допуска артефакта без запуска pipeline."]],
    [
      "JSON policy example",
      "$policy = @{ Effect = 'Allow'; Action = @('read'); Resource = 'training' }; $policy | ConvertTo-Json -Depth 4",
      "Создаёт локальный синтетический объект policy."
    ],
    [
      "UTC timestamp",
      "(Get-Date).ToUniversalTime().ToString('o')",
      "Фиксирует время UTC для учебного журнала."
    ]
  ]
};
