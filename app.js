const courses = [
 {id:"fundamentals",title:"Основы кибербезопасности",subtitle:"Базовые понятия и принципы защиты",icon:"◈",lessons:[
  {id:"intro",title:"Что такое кибербезопасность",duration:"8 мин",level:"Начальный",sections:[
   ["Определение","Кибербезопасность — совокупность практик, технологий и процессов, направленных на защиту систем, сетей, приложений и данных от несанкционированного доступа, изменения, нарушения работы и уничтожения."],
   ["Триада CIA","В основе информационной безопасности часто рассматривают три свойства: конфиденциальность (Confidentiality), целостность (Integrity) и доступность (Availability). Вместе их называют триадой CIA."],
   ["Почему это важно","Цифровые сервисы зависят от данных и инфраструктуры. Нарушение одного из свойств может привести к утечке информации, искажению данных или остановке сервиса."]
  ],key:"CIA"},
  {id:"computer",title:"Компьютер и его устройство",duration:"12 мин",level:"Начальный",sections:[
   ["Аппаратная часть","Компьютер состоит из взаимосвязанных аппаратных компонентов: процессора, оперативной памяти, накопителя, материнской платы и устройств ввода-вывода."],
   ["Процессор и память","CPU выполняет инструкции программ. RAM временно хранит данные и инструкции, необходимые работающим процессам. Содержимое RAM обычно теряется при выключении питания."],
   ["Операционная система","Операционная система управляет аппаратными ресурсами, процессами, памятью, файлами и взаимодействием пользователя с компьютером."]
  ],key:"hardware"},
  {id:"os",title:"Операционные системы",duration:"15 мин",level:"Начальный",sections:[
   ["Назначение ОС","Операционная система (Operating System) — программный слой между аппаратным обеспечением, приложениями и пользователем."],
   ["Процессы и учётные записи","Процесс — выполняющийся экземпляр программы. Учётные записи и права доступа определяют, какие действия разрешены конкретному пользователю или процессу."],
   ["Принцип наименьших привилегий","Пользователь и программа должны получать только те права, которые необходимы для выполнения конкретной задачи."]
  ],key:"os"}
 ]},
 {id:"network",title:"Компьютерные сети",subtitle:"TCP/IP, DNS, HTTP и маршрутизация",icon:"⌘",lessons:[
  {id:"network-basics",title:"Основы компьютерных сетей",duration:"14 мин",level:"Начальный",sections:[
   ["Что такое сеть","Компьютерная сеть — это совокупность устройств, соединённых каналами связи и использующих согласованные правила обмена данными."],
   ["IP-адрес","IP-адрес идентифицирует сетевой интерфейс в пределах IP-сети и используется для доставки пакетов между сетями."],
   ["Маршрутизатор","Router (маршрутизатор) пересылает IP-пакеты между сетями, выбирая следующий участок пути по таблице маршрутизации."]
  ],key:"network"},
  {id:"osi",title:"Модель OSI",duration:"16 мин",level:"Начальный",sections:[
   ["Зачем нужна модель","Модель OSI (Open Systems Interconnection) — концептуальная семиуровневая модель, которая помогает описывать функции сетевого взаимодействия."],
   ["Семь уровней","Физический, канальный, сетевой, транспортный, сеансовый, представительский и прикладной уровни. Модель разделяет задачи коммуникации на логические уровни."],
   ["Как использовать модель","При анализе сетевой проблемы модель помогает определить, на каком уровне искать причину: физическое соединение, адресация, транспорт или приложение."]
  ],key:"osi"},
  {id:"dns",title:"DNS: система доменных имён",duration:"12 мин",level:"Начальный",sections:[
   ["Назначение DNS","DNS (Domain Name System) сопоставляет доменные имена с различными типами записей, в том числе IP-адресами. Это позволяет использовать понятные имена вместо запоминания адресов."],
   ["Типичный процесс","Устройство проверяет локальный кэш и при необходимости обращается к DNS-резолверу. Резолвер получает ответ от DNS-инфраструктуры и возвращает его клиенту."],
   ["Безопасность DNS","Ошибочные или подменённые ответы могут направить пользователя не туда, куда он намеревался. Защита включает корректную конфигурацию, контроль DNS-трафика и подходящие механизмы проверки."]
  ],key:"dns"}
 ]}
 ,{id:"linux",title:"Linux Fundamentals",subtitle:"Работа в Linux через Windows Subsystem for Linux (WSL)",icon:"⌘",lessons:[
  {id:"linux-terminal",title:"Терминал, shell и команды",duration:"12 мин",level:"Начальный",sections:[
   ["Что такое терминал","Терминал — приложение для ввода текстовых команд. В WSL ты открываешь Linux-среду прямо в Windows, не заменяя основную операционную систему."],
   ["Shell","Shell (командная оболочка) принимает команды, запускает программы и передаёт им аргументы. В Ubuntu по умолчанию часто используется Bash."],
   ["Первая команда","Команда pwd показывает текущий каталог. Команда whoami выводит имя текущего пользователя. Команда date показывает дату и время."]
  ],key:"Terminal · Shell · Bash"},
  {id:"linux-filesystem",title:"Файловая система Linux",duration:"14 мин",level:"Начальный",sections:[
   ["Дерево каталогов","В Linux каталоги образуют единое дерево, корнем которого является /. Это отличается от привычных букв дисков C: и D: в Windows."],
   ["Важные каталоги","/home содержит домашние каталоги пользователей; /etc — системные конфигурации; /var — изменяемые данные и журналы; /tmp — временные файлы."],
   ["Пути","Абсолютный путь начинается с /. Относительный путь отсчитывается от текущего каталога. Команда ls показывает содержимое каталога, cd меняет текущий каталог."]
  ],key:"/ · /home · /etc · /var"},
  {id:"linux-navigation",title:"Навигация и управление файлами",duration:"15 мин",level:"Начальный",sections:[
   ["Просмотр и переход","Используй pwd для просмотра текущего каталога, ls для списка файлов и cd для перехода в другой каталог."],
   ["Создание и копирование","mkdir создаёт каталог, touch — пустой файл, cp копирует, mv перемещает или переименовывает."],
   ["Безопасное удаление","Команда rm удаляет файлы без привычной корзины. Перед удалением проверяй путь и имя. Для первых упражнений работай только внутри собственного учебного каталога."]
  ],key:"pwd · ls · cd · mkdir · cp · mv"},
  {id:"linux-permissions",title:"Пользователи и права доступа",duration:"16 мин",level:"Начальный",sections:[
   ["Учётные записи","Linux различает пользователей и группы. Права доступа определяют, кто может читать, изменять или запускать файл."],
   ["Три категории прав","Права задаются для владельца (user), группы (group) и остальных (others). Базовые обозначения: r — чтение, w — запись, x — выполнение."],
   ["sudo и принцип осторожности","sudo запускает отдельную команду с повышенными привилегиями. Используй его только когда понимаешь, зачем нужны дополнительные права. Не запускай непонятные команды из интернета."]
  ],key:"r · w · x · sudo"},
  {id:"linux-processes",title:"Процессы и системные журналы",duration:"14 мин",level:"Начальный",sections:[
   ["Что такое процесс","Процесс — выполняющийся экземпляр программы. У каждого процесса есть идентификатор PID и параметры выполнения."],
   ["Наблюдение за системой","Команды ps и top помогают просматривать процессы. Команда free показывает использование оперативной памяти, df — свободное место на файловых системах."],
   ["Журналы","Системные журналы помогают разбираться в событиях и ошибках. В Ubuntu для просмотра журнала systemd используется journalctl; начинай с чтения, не меняя системные настройки."]
  ],key:"ps · top · free · df · journalctl"}
 ]}
 ,{id:"architecture",title:"Устройство компьютера и сетей",subtitle:"Аппаратные компоненты, локальные сети и интернет",icon:"⌘",lessons:[
 {id:"arch-hardware",title:"Как устроен компьютер",duration:"18 мин",level:"Начальный",sections:[["Компоненты","Материнская плата соединяет компоненты. CPU выполняет инструкции, RAM хранит данные работающих программ, SSD/HDD хранит данные постоянно. GPU обрабатывает графику."],["Взаимодействие","Программа загружается с накопителя в RAM, после чего процессор выполняет её инструкции. Компоненты обмениваются данными через шины и контроллеры."],["Сетевой адаптер","NIC (Network Interface Card) подключает устройство к сети через Ethernet или Wi-Fi."]],key:"CPU · RAM · SSD · GPU · NIC"},
 {id:"arch-binary",title:"Двоичная система и данные",duration:"16 мин",level:"Начальный",sections:[["Биты и байты","Бит принимает значение 0 или 1; байт состоит из 8 бит. Текст, изображения, адреса и инструкции представлены последовательностями битов."],["Единицы измерения","Объём данных измеряют в байтах, скорость передачи — обычно в битах в секунду (бит/с). Не путай Мбит/с и Мбайт/с."],["Hex","Шестнадцатеричная система использует символы 0–9 и A–F и компактно представляет двоичные значения. Она часто встречается в MAC-адресах и сетевых дампах."]],key:"bit · byte · binary · hexadecimal"},
 {id:"arch-network-devices",title:"Сетевые устройства и топологии",duration:"18 мин",level:"Начальный",sections:[["Switch","Коммутатор соединяет устройства локальной сети и пересылает Ethernet-кадры по MAC-адресам."],["Router","Маршрутизатор соединяет IP-сети и пересылает пакеты по таблице маршрутизации. Домашний роутер часто совмещает несколько сетевых функций."],["Access Point и модем","Точка доступа предоставляет Wi-Fi-подключение. Модем обеспечивает связь с технологией провайдера. Топология описывает схему соединения: звезда, дерево, mesh."]],key:"Switch · Router · Access Point · Modem"},
 {id:"arch-ethernet-mac",title:"Ethernet, MAC и ARP",duration:"20 мин",level:"Начальный",sections:[["Ethernet","Ethernet передаёт данные внутри локальной сети кадрами. В заголовке кадра находятся MAC-адреса отправителя и получателя."],["MAC и IP","MAC используется для доставки кадров в канальном сегменте. IP обеспечивает логическую адресацию между сетями. Маршрутизатор формирует новый кадр для следующего участка."],["ARP","В IPv4 ARP помогает узнать MAC-адрес узла по его IPv4-адресу в локальном сегменте."]],key:"Ethernet frame · MAC · ARP"},
 {id:"arch-ip-subnet",title:"IPv4, маска и подсети",duration:"22 мин",level:"Начальный",sections:[["IPv4","IPv4-адрес состоит из 32 бит и обычно записывается четырьмя числами, например 192.168.1.10."],["Маска и CIDR","Маска отделяет сетевую часть адреса от узловой. Префикс /24 означает, что первые 24 бита относятся к сети."],["Частные адреса и шлюз","Частные диапазоны: 10.0.0.0/8, 172.16.0.0/12 и 192.168.0.0/16. Шлюз по умолчанию — маршрутизатор для выхода в другие сети."]],key:"IPv4 · subnet mask · CIDR · gateway"},
 {id:"arch-dhcp-dns-nat",title:"DHCP, DNS и NAT",duration:"20 мин",level:"Начальный",sections:[["DHCP","Автоматически выдаёт IP-адрес, маску, шлюз и DNS-серверы устройству."],["DNS","Находит DNS-записи для доменных имён. Браузеру нужен IP-адрес сервера, чтобы установить соединение."],["NAT","Преобразует сетевые адреса при прохождении трафика через маршрутизатор. Дома NAT часто позволяет нескольким частным адресам использовать один публичный IPv4."]],key:"DHCP · DNS · NAT"},
 {id:"arch-tcp-udp-ports",title:"TCP, UDP и порты",duration:"22 мин",level:"Начальный",sections:[["Транспортный уровень","TCP и UDP позволяют приложениям обмениваться данными между процессами на разных устройствах."],["TCP","TCP обеспечивает упорядоченный поток данных, подтверждения и повторную передачу потерянных сегментов."],["UDP и порты","UDP передаёт датаграммы без встроенного подтверждения доставки. Порт идентифицирует службу: DNS часто использует 53, HTTPS — 443, SSH — 22."]],key:"TCP · UDP · ports · sockets"},
 {id:"arch-http-tls",title:"HTTP, HTTPS и TLS",duration:"20 мин",level:"Начальный",sections:[["HTTP","HTTP — прикладной протокол запросов и ответов между браузером и веб-сервером."],["HTTPS","HTTPS — HTTP поверх TLS. TLS обеспечивает шифрование канала, проверку подлинности сервера и защиту целостности данных."],["Сертификаты","Сертификат связывает доменное имя с открытым ключом. HTTPS защищает данные в пути, но не гарантирует безопасность самого сайта."]],key:"HTTP · HTTPS · TLS · certificates"},
 {id:"arch-routing-wifi",title:"Маршрутизация и Wi-Fi",duration:"20 мин",level:"Начальный",sections:[["Маршрутизация","Маршрутизатор анализирует IP-адрес назначения и выбирает маршрут по таблице маршрутизации."],["Wi-Fi","Wi-Fi — семейство технологий беспроводной локальной сети IEEE 802.11. Устройства подключаются к точке доступа с помощью настроенной аутентификации и защиты."],["Сегментация","Подсети и VLAN разделяют сеть на сегменты. Межсетевой экран фильтрует трафик по правилам доступа."]],key:"Routing table · Wi-Fi · VLAN · Firewall"}
 ]}
];
const terms=[
 ["Availability","Доступность: возможность получить доступ к системе или данным в нужный момент."],
 ["CIA triad","Триада конфиденциальности, целостности и доступности."],
 ["Confidentiality","Конфиденциальность: доступ к информации имеют только уполномоченные субъекты."],
 ["DNS","Система доменных имён, сопоставляющая имена с DNS-записями."],
 ["Firewall","Межсетевой экран: контролирует сетевой трафик по заданным правилам."],
 ["Integrity","Целостность: защита данных от несанкционированного изменения."],
 ["IP address","Сетевой адрес, используемый для идентификации интерфейса и доставки IP-пакетов."],
 ["Least privilege","Принцип наименьших привилегий: предоставление только необходимых прав."],
 ["Router","Маршрутизатор: устройство, пересылающее пакеты между сетями."],
 ["TCP","Транспортный протокол с установлением соединения и контролем доставки."]
 ,["Bash","Распространённая командная оболочка Linux."],
 ["CLI","Command-line interface: интерфейс управления через текстовые команды."],
 ["Shell","Командная оболочка, которая интерпретирует команды пользователя."],
 ["WSL","Windows Subsystem for Linux: запуск Linux-среды внутри Windows."],
 ["chmod","Команда изменения прав доступа к файлам и каталогам."],
 ["sudo","Механизм выполнения команды с повышенными привилегиями."]
 ,["Access Point","Точка доступа Wi-Fi, подключающая беспроводные устройства к локальной сети."],
 ["ARP","Протокол определения MAC-адреса по IPv4-адресу в локальном сегменте."],
 ["CIDR","Способ записи IP-префикса, например /24."],
 ["DHCP","Протокол автоматической выдачи IP-параметров клиентам."],
 ["Ethernet","Семейство технологий проводных локальных сетей."],
 ["MAC address","Канальный адрес сетевого интерфейса."],
 ["NAT","Преобразование сетевых адресов на маршрутизаторе."],
 ["Subnet","Подсеть: логически выделенная часть IP-сети."],
 ["TLS","Протокол защиты соединения шифрованием и проверкой подлинности."],
 ["VLAN","Логическое разделение локальной сети на виртуальные сегменты."]
];
const quizzes={
intro:{q:"Какое свойство триады CIA означает, что данные доступны уполномоченным пользователям?",a:["Confidentiality","Integrity","Availability","Authentication"],correct:2,why:"Availability — доступность систем и данных тогда, когда они необходимы."},
computer:{q:"Для чего используется RAM?",a:["Долговременное хранение файлов","Временное хранение данных работающих программ","Маршрутизация пакетов","Шифрование диска"],correct:1,why:"RAM временно хранит данные и инструкции, необходимые работающим процессам."},
os:{q:"Как называется принцип минимально необходимых прав?",a:["Defense in depth","Least privilege","Open access","Fail open"],correct:1,why:"Least privilege ограничивает права пользователя или программы только необходимыми."},
"network-basics":{q:"Что делает маршрутизатор?",a:["Хранит веб-страницы","Пересылает IP-пакеты между сетями","Создаёт пароли","Шифрует файлы"],correct:1,why:"Маршрутизатор пересылает IP-пакеты между сетями по таблице маршрутизации."},
osi:{q:"На каком уровне OSI работает IP-маршрутизация?",a:["Физическом","Канальном","Сетевом","Прикладном"],correct:2,why:"IP относится к сетевому уровню OSI — третьему уровню."},
dns:{q:"Для чего предназначена DNS?",a:["Получать записи доменного имени, включая IP-адрес","Шифровать HTTPS","Проверять пароли","Передавать сигнал по кабелю"],correct:0,why:"DNS — распределённая система доменных имён, позволяющая получать записи для домена."}
,"linux-terminal":{q:"Какая команда показывает текущий каталог?",a:["whoami","pwd","date","mkdir"],correct:1,why:"pwd выводит полный путь текущего рабочего каталога."},
"linux-filesystem":{q:"Какой символ обозначает корень файловой системы Linux?",a:["C:","~","/","\\\\"],correct:2,why:"Корень единого дерева каталогов Linux обозначается символом /."},
"linux-navigation":{q:"Какая команда создаёт новый каталог?",a:["mkdir","cd","pwd","whoami"],correct:0,why:"mkdir создаёт каталог с указанным именем."},
"linux-permissions":{q:"Что означает право x в правах доступа Linux?",a:["Удаление","Выполнение","Чтение","Архивирование"],correct:1,why:"x означает право выполнения файла или прохода через каталог."},
"linux-processes":{q:"Какая команда помогает просматривать работающие процессы?",a:["mkdir","ps","touch","chmod"],correct:1,why:"ps отображает сведения о процессах; top показывает их в динамике."}
,"arch-hardware":{q:"Где временно хранятся данные работающих программ?",a:["SSD","RAM","GPU","NIC"],correct:1,why:"RAM — оперативная память для данных и инструкций активных процессов."},
"arch-binary":{q:"Сколько бит в одном байте?",a:["4","8","16","32"],correct:1,why:"Один байт состоит из восьми бит."},
"arch-network-devices":{q:"Какое устройство пересылает Ethernet-кадры по MAC-адресам?",a:["Коммутатор","DNS-сервер","Модем","Принтер"],correct:0,why:"Коммутатор пересылает кадры внутри локальной сети, используя MAC-адреса."},
"arch-ethernet-mac":{q:"Для чего используется ARP?",a:["Шифрование DNS","Поиск MAC по IPv4 в локальном сегменте","Назначение домена","Проверка TLS"],correct:1,why:"ARP помогает определить канальный адрес узла по его IPv4-адресу."},
"arch-ip-subnet":{q:"Что означает префикс /24?",a:["24 устройства","24 бита сетевой части","24 байта","Порт 24"],correct:1,why:"/24 означает, что первые 24 бита образуют сетевой префикс."},
"arch-dhcp-dns-nat":{q:"Какой протокол автоматически выдаёт IP-параметры?",a:["DNS","TLS","DHCP","ARP"],correct:2,why:"DHCP автоматически предоставляет IP-адрес и другие сетевые настройки."},
"arch-tcp-udp-ports":{q:"Какое свойство характерно для TCP?",a:["Нет подтверждений","Надёжная передача с подтверждениями","Только DNS","Автоматически шифрует всё"],correct:1,why:"TCP обеспечивает упорядоченную доставку с подтверждениями и повторной передачей."},
"arch-http-tls":{q:"Что обеспечивает HTTPS по сравнению с HTTP?",a:["Защиту соединения TLS","Гарантию честности сайта","Защиту от всех вирусов","Резервное копирование"],correct:0,why:"HTTPS использует TLS для шифрования, аутентификации сервера и защиты целостности."},
"arch-routing-wifi":{q:"На основании чего маршрутизатор выбирает путь пакета?",a:["Списка файлов","Таблицы маршрутизации","Кэша браузера","MAC-адреса сайта"],correct:1,why:"Маршрутизатор выбирает маршрут по адресу назначения и таблице маршрутизации."}
};
const state={tab:"home",course:null,lesson:null,completed:JSON.parse(localStorage.getItem("ca_completed")||"[]"),notes:localStorage.getItem("ca_notes")||"",quizChoice:null,quizChecked:false,glossaryQuery:"",networkStep:0};
const view=document.getElementById("view");
let swRegistration=null;
async function checkForUpdates(){
 const button=document.getElementById("checkUpdates");
 if(button){button.disabled=true;button.textContent="Проверка…";}
 try{
  if(!("serviceWorker" in navigator)){alert("Обновление недоступно в этом браузере.");return;}
  swRegistration=swRegistration||await navigator.serviceWorker.getRegistration("./");
  if(!swRegistration){swRegistration=await navigator.serviceWorker.register("./sw.js");}
  await swRegistration.update();
  if(swRegistration.waiting){
   if(confirm("Новая версия загружена. Перезапустить Cyber Academy и установить обновление?"))swRegistration.waiting.postMessage({type:"SKIP_WAITING"});
  }else if(swRegistration.installing){
   alert("Новая версия обнаружена и загружается. После загрузки приложение предложит перезапуск.");
  }else{
   alert("У вас установлена последняя версия Cyber Academy.");
  }
 }catch(error){alert("Не удалось проверить обновления. Проверьте подключение к интернету и попробуйте ещё раз.");}
 finally{if(button){button.disabled=false;button.textContent="↻ Обновить";}}
}
const allLessons=()=>courses.flatMap(c=>c.lessons.map(l=>({...l,course:c})));
const total=allLessons().length;
const pct=()=>Math.round(state.completed.length/total*100);
function save(){localStorage.setItem("ca_completed",JSON.stringify(state.completed));localStorage.setItem("ca_notes",state.notes)}
function header(title,sub=""){return `<p class="eyebrow">${sub}</p><h1>${title}</h1>`}
function cardCourse(c){const done=c.lessons.filter(l=>state.completed.includes(l.id)).length;return `<div class="card"><button class="list-button" data-course="${c.id}"><div class="row"><div class="course-icon">${c.icon}</div><div class="grow"><h3>${c.title}</h3><p>${c.subtitle}</p><div class="progress-track"><div class="progress-fill" style="width:${done/c.lessons.length*100}%"></div></div><span class="small muted">${done} из ${c.lessons.length} уроков</span></div><span class="chevron">›</span></div></button></div>`}
function render(){
 document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===state.tab));
 if(state.lesson){renderLesson();return}
 if(state.course){renderCourse();return}
 const pages={home:renderHome,learn:renderLearn,diagrams:renderDiagrams,progress:renderProgress,profile:renderProfile,glossary:renderGlossary};
 view.innerHTML=pages[state.tab]();
}
function renderHome(){const next=allLessons().find(l=>!state.completed.includes(l.id));return `${header("Добро пожаловать","ВАША УЧЕБНАЯ СРЕДА")}<section class="hero"><div class="hero-art">◈</div><h2>Понимай, как устроена цифровая безопасность</h2><p>Последовательно изучай технологии, сетевые протоколы и принципы защиты.</p><button class="btn" data-action="continue">Продолжить обучение →</button></section><div class="card"><div class="row between"><div><p class="eyebrow">Общий прогресс</p><h2 style="margin:0">${pct()}%</h2></div><div class="stat"><strong>${state.completed.length}/${total}</strong><span>уроков завершено</span></div></div><div class="progress-track"><div class="progress-fill" style="width:${pct()}%"></div></div></div><h2>Учебные направления</h2>${courses.map(cardCourse).join("")}<div class="callout small">Материалы первой версии хранятся на устройстве. Прогресс сохраняется локально в этом браузере.</div>${next?`<p class="small muted">Следующий урок: ${next.title}</p>`:""}`}
function renderLearn(){return `${header("Учебные курсы","КАТАЛОГ")}<p>Программа построена от фундаментальных понятий к сетевым технологиям.</p><button class="btn secondary full" data-action="glossary">Открыть глоссарий терминов →</button>${courses.map(cardCourse).join("")}<div class="card"><h3>Как устроен курс</h3><p>Каждый урок включает теорию, технические определения, примеры и краткое закрепление.</p></div>`}
function renderCourse(){const c=courses.find(x=>x.id===state.course);if(!c)return;view.innerHTML=`<button class="btn secondary" data-action="back">← Назад к курсам</button>${header(c.title,"УЧЕБНОЕ НАПРАВЛЕНИЕ")}<p>${c.subtitle}</p><div class="card">${c.lessons.map((l,i)=>`<div class="course-row"><div class="course-icon">${state.completed.includes(l.id)?"✓":i+1}</div><button class="list-button grow" data-lesson="${l.id}"><h3>${l.title}</h3><p>${l.duration} · ${l.level}</p></button><span class="chevron">›</span></div>`).join("")}</div>`}
function renderLesson(){
 const l=allLessons().find(x=>x.id===state.lesson);if(!l)return;const q=quizzes[l.id];
 view.innerHTML=`<button class="btn secondary" data-action="back-lesson">← К содержанию</button>${header(l.title,l.course.title.toUpperCase())}<div class="lesson-meta"><span class="pill">${l.duration}</span><span class="pill">${l.level}</span><span class="pill">${state.completed.includes(l.id)?"Завершён":"В процессе"}</span></div><div class="card">${l.sections.map((s,i)=>`<section class="lesson-block"><p class="eyebrow">РАЗДЕЛ ${i+1}</p><h3>${s[0]}</h3><p>${s[1]}</p></section>`).join("")}<div class="callout"><strong>Ключевое понятие</strong><p>${l.key}</p></div></div>
 ${q?`<div class="card quiz-card"><p class="eyebrow">ПРОВЕРКА ЗНАНИЙ</p><h3>${q.q}</h3><div class="quiz-options">${q.a.map((v,i)=>`<button class="quiz-option ${state.quizChoice===i?"selected":""}" data-quiz-answer="${i}" ${state.quizChecked?"disabled":""}>${String.fromCharCode(65+i)}. ${v}</button>`).join("")}</div>${state.quizChecked?`<div class="callout ${state.quizChoice===q.correct?"":"warning"}"><strong>${state.quizChoice===q.correct?"Верно!":"Ответ неверный"}</strong><p>${q.why}</p></div><button class="btn full" data-action="finish-quiz">Завершить проверку</button>`:`<button class="btn full" data-action="check-quiz" ${state.quizChoice===null?"disabled":""}>Проверить ответ</button>`}</div>`:""}<button class="btn full" data-action="complete">${state.completed.includes(l.id)?"Урок уже завершён":"Отметить урок завершённым ✓"}</button>`;
}
function renderDiagrams(){
 const stages=[
  ["1. Браузер проверяет DNS-кэш","Пользователь вводит адрес сайта. Сначала система и браузер проверяют, нет ли уже сохранённого IP-адреса. Если запись актуальна, внешний DNS-запрос может не понадобиться.","Клиент","DNS ещё не отправлялся"],
  ["2. Запрос уходит DNS-резолверу","Если записи нет в кэше, устройство отправляет DNS-запрос настроенному резолверу. Обычно адрес резолвера получен через DHCP или задан вручную.","DNS-запрос","Имя домена → запрос записи"],
  ["3. Резолвер возвращает IP-адрес","Резолвер отвечает из своего кэша либо выполняет рекурсивное разрешение через DNS-инфраструктуру. Браузер получает IP-адрес назначения.","DNS-ответ","Например, A-запись с IPv4"],
  ["4. Устройство отправляет пакет шлюзу","Браузер начинает соединение с сервером. Если сервер находится вне локальной подсети, устройство отправляет кадр на MAC-адрес шлюза. ARP может понадобиться, чтобы узнать этот MAC.","Локальная сеть","Ethernet / Wi-Fi · MAC шлюза"],
  ["5. Маршрутизатор передаёт трафик провайдеру","Домашний маршрутизатор пересылает IP-пакеты дальше. Часто он выполняет NAT, заменяя частный адрес устройства на публичный адрес соединения.","Router → ISP","Маршрутизация и возможный NAT"],
  ["6. Устанавливается защищённое HTTPS-соединение","Клиент устанавливает транспортное соединение и выполняет TLS handshake. Проверяется сертификат сервера, согласуются криптографические параметры, после чего HTTP-обмен идёт внутри защищённого канала.","Сервер сайта","TCP + TLS + HTTPS"],
  ["7. Сервер отвечает браузеру","Сервер возвращает HTTP-ответ с содержимым страницы. Данные проходят обратно через сеть к устройству, а браузер отображает результат.","Ответ сервера","HTTP response"]
 ];
 const i=Math.min(state.networkStep,stages.length-1),s=stages[i];
 const nodes=["Ваше устройство","Wi-Fi / Switch","Router","Провайдер (ISP)","DNS / Web-сервер"];
 return `${header("Интерактивные схемы","ВИЗУАЛЬНОЕ ИЗУЧЕНИЕ")}<p>Проследи путь от ввода адреса сайта до получения веб-страницы. Нажимай «Следующий шаг», чтобы увидеть, что происходит на каждом этапе.</p>
 <div class="card"><div class="row between"><h3>Как компьютер открывает сайт</h3><span class="pill">Шаг ${i+1} из ${stages.length}</span></div>
 <div class="flow-track">${nodes.map((n,j)=>`<div class="flow-node ${(i===0&&j===0)||(i===1&&j===0)||(i===2&&j===4)||(i===3&&j<=1)||(i===4&&j>=2&&j<=3)||(i>=5&&j===4)?"active":""}">${n}</div>${j<nodes.length-1?'<div class="flow-arrow">→</div>':""}`).join("")}</div>
 <div class="step-counter"><div class="progress-track"><div class="progress-fill" style="width:${(i+1)/stages.length*100}%"></div></div><p class="eyebrow">ТЕКУЩИЙ ЭТАП</p><h3>${s[0]}</h3><p>${s[1]}</p><div class="callout small"><strong>${s[2]}</strong><br>${s[3]}</div>
 <div class="row between"><button class="btn secondary" data-diagram="reset">Сначала</button><button class="btn" data-diagram="next" ${i===stages.length-1?"disabled":""}>${i===stages.length-1?"Последний шаг":"Следующий шаг →"}</button></div></div>
 <div class="callout small"><strong>Важно:</strong> DNS и HTTPS выполняют разные задачи. DNS помогает найти IP-адрес. HTTPS защищает обмен данными с сайтом. DNS не передаёт саму веб-страницу.</div></div>
 <div class="card"><h3>Роли сетевых устройств</h3><div class="device-explainer"><strong>Switch — коммутатор</strong><p>Соединяет устройства в локальной сети и пересылает Ethernet-кадры по MAC-адресам.</p></div><div class="device-explainer"><strong>Router — маршрутизатор</strong><p>Соединяет IP-сети и выбирает следующий маршрут для IP-пакетов. Домашний роутер часто также выполняет NAT и раздаёт DHCP.</p></div><div class="device-explainer"><strong>Access Point — точка доступа</strong><p>Подключает беспроводные устройства к локальной сети через Wi-Fi. Может быть отдельным устройством или частью домашнего роутера.</p></div><div class="device-explainer"><strong>Modem — модем</strong><p>Обеспечивает физическое/канальное подключение к технологии провайдера, например кабельной или DSL-сети. В некоторых подключениях отдельный модем не нужен.</p></div></div>
 <div class="card"><h3>Модель OSI</h3><p>Семь уровней сетевого взаимодействия.</p>${["7 · Прикладной — Application","6 · Представления — Presentation","5 · Сеансовый — Session","4 · Транспортный — Transport","3 · Сетевой — Network","2 · Канальный — Data Link","1 · Физический — Physical"].map((x,i)=>`<div class="course-row"><span class="pill">${7-i}</span><strong class="small">${x.split("—")[1]} — ${x.split("—")[0].split("·")[1]}</strong></div>`).join("")}</div>`;
}
function renderGlossary(){
 const query=state.glossaryQuery.trim().toLowerCase();
 const filtered=terms.filter(([name,desc])=>(name+" "+desc).toLowerCase().includes(query));
 view.innerHTML=`${header("Глоссарий","ТЕХНИЧЕСКИЕ ТЕРМИНЫ")}<p>Английский термин и краткое объяснение на русском.</p><input class="search" id="glossary-search" type="search" placeholder="Поиск: DNS, Firewall, TCP..." value="${escapeHtml(state.glossaryQuery)}"><div class="card">${filtered.length?filtered.map(([name,desc])=>`<div class="term"><strong>${name}</strong><p>${desc}</p></div>`).join(""):`<div class="empty">Ничего не найдено.</div>`}</div><button class="btn secondary" data-action="back-learn">← Назад к курсам</button>`;
}
function renderProgress(){return `${header("Мой прогресс","СТАТИСТИКА ОБУЧЕНИЯ")}<div class="grid-2"><div class="stat"><strong>${pct()}%</strong><span>Общий прогресс</span></div><div class="stat"><strong>${state.completed.length}</strong><span>Завершено уроков</span></div></div><div class="card"><h3>Завершённые уроки</h3>${state.completed.length?allLessons().filter(l=>state.completed.includes(l.id)).map(l=>`<div class="course-row"><span class="course-icon">✓</span><div class="grow"><strong>${l.title}</strong><p>${l.course.title}</p></div></div>`).join(""):`<div class="empty">Здесь появятся завершённые уроки. Начните с первого модуля.</div>`}</div>`}
function renderProfile(){return `${header("Профиль и материалы","НАСТРОЙКИ")}<div class="card"><h3>Личные заметки</h3><p>Сохраняйте определения, вопросы и важные выводы.</p><textarea id="notes" class="search" rows="7" placeholder="Ваши заметки...">${escapeHtml(state.notes)}</textarea><button class="btn" data-action="save-notes">Сохранить заметки</button></div><div class="card"><h3>О приложении</h3><p>Cyber Academy Mobile v1.0 · локальная учебная версия.</p><p class="small muted">В этой сборке нет аккаунта, аналитики или серверной синхронизации.</p><button class="btn secondary" data-action="reset">Сбросить учебный прогресс</button></div>`}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
view.addEventListener("input",e=>{if(e.target.id==="glossary-search"){state.glossaryQuery=e.target.value;const pos=e.target.selectionStart;renderGlossary();const field=document.getElementById("glossary-search");field.focus();field.setSelectionRange(pos,pos);}});
view.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.diagram){state.networkStep=b.dataset.diagram==="reset"?0:Math.min(6,state.networkStep+1);render();return;}if(b.dataset.quizAnswer!==undefined){state.quizChoice=Number(b.dataset.quizAnswer);state.quizChecked=false;render();return;}if(b.dataset.tab){state.tab=b.dataset.tab;state.course=null;state.lesson=null;render()}if(b.dataset.course){state.course=b.dataset.course;render()}if(b.dataset.lesson){state.lesson=b.dataset.lesson;state.quizChoice=null;state.quizChecked=false;render()}switch(b.dataset.action){case"continue":{const n=allLessons().find(l=>!state.completed.includes(l.id));if(n){state.course=n.course.id;state.lesson=n.id}render();break}case"back":state.course=null;render();break;case"glossary":state.tab="glossary";render();break;case"back-learn":state.tab="learn";state.glossaryQuery="";render();break;case"back-lesson":state.lesson=null;state.quizChoice=null;state.quizChecked=false;render();break;case"complete":{if(!state.completed.includes(state.lesson))state.completed.push(state.lesson);save();render();break}case"check-quiz":state.quizChecked=true;render();break;case"finish-quiz":{const q=quizzes[state.lesson];if(q&&state.quizChoice===q.correct&&!state.completed.includes(state.lesson))state.completed.push(state.lesson);save();state.quizChoice=null;state.quizChecked=false;render();break}case"save-notes":state.notes=document.getElementById("notes").value;save();b.textContent="Сохранено ✓";break;case"reset":if(confirm("Сбросить весь прогресс?")){state.completed=[];save();render()}break}});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{state.tab=b.dataset.tab;state.course=null;state.lesson=null;render()}));
document.getElementById("settingsShortcut").addEventListener("click",()=>{state.tab="profile";state.course=null;state.lesson=null;render()});
render();
document.getElementById("checkUpdates").addEventListener("click",checkForUpdates);
if("serviceWorker" in navigator && location.protocol!=="file:"){
 let refreshing=false;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{
  if(!refreshing){refreshing=true;location.reload()}
 });
 const offerUpdate=registration=>{
  if(!registration.waiting)return;
  if(confirm("Доступна новая версия Cyber Academy. Обновить приложение сейчас?")){
   registration.waiting.postMessage({type:"SKIP_WAITING"});
  }
 };
 window.addEventListener("load",()=>{
  navigator.serviceWorker.register("./sw.js").then(registration=>{
   swRegistration=registration;
   offerUpdate(registration);
   registration.addEventListener("updatefound",()=>{
    const worker=registration.installing;
    if(!worker)return;
    worker.addEventListener("statechange",()=>{
     if(worker.state==="installed" && navigator.serviceWorker.controller)offerUpdate(registration);
    });
   });
   registration.update().catch(()=>{});
  }).catch(()=>{});
 });
}
