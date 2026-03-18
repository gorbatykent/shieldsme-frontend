import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface Incident {
  id: number;
  priority: string;
  priorityColor: string;
  businessRisk: string;
  description: string;
  time: string;
  eventSignature: string;
  payload: string;
}

export const useIncidentsStore = defineStore('incidents', () => {
  const incidents = ref<Incident[]>([
    {
      id: 1,
      priority: 'КРИТИЧЕСКИЙ',
      priorityColor: 'negative',
      businessRisk: 'Угроза утечки базы клиентов',
      description: 'Брут-форс атака на сервер баз данных — 3000+ попыток за 60 сек',
      time: '14:23:05',
      eventSignature: '[SID:2019876:4] ET BRUTE_FORCE PostgreSQL Login Brute Force Attempt',
      payload: `[**] [1:2019876:4] ET BRUTE_FORCE PostgreSQL Login Brute Force Attempt [**]
[Classification: Attempted Administrator Privilege Gain] [Priority: 1]
14:23:05.441882 185.220.101.47:54312 -> 192.168.1.15:5432
TCP TTL:52 TOS:0x0 ID:44291 IpLen:20 DgmLen:76 DF
***AP*** Seq: 0xB3C1FA20  Ack: 0x7A10E3D1  Win: 0x1000  TcpLen: 20

AUTH REQUEST: user="admin" database="customers_db" method=md5
AUTH REQUEST: user="admin" database="customers_db" method=md5
AUTH REQUEST: user="root"  database="customers_db" method=md5
... (3247 идентичных запросов за 00:01:02)

EVTID: AUTH_FAIL_BURST  threshold=100/min  actual=3247/min
Источник: 185.220.101.47  (Tor Exit Node — AS60781 LeaseWeb)
Цель: srv-db-01 (192.168.1.15:5432)`,
    },
    {
      id: 2,
      priority: 'ВЫСОКИЙ',
      priorityColor: 'deep-orange',
      businessRisk: 'Угроза доступности сервисов',
      description: 'Аномально высокий входящий трафик (возможная DDoS-атака)',
      time: '12:45:11',
      eventSignature: '[SID:2402000:6] ET DOS Possible NTP DDoS Inbound Frequent Un-Authed MON_LIST Requests',
      payload: `[**] [1:2402000:6] ET DOS Possible SYN-Flood DDoS Attack Inbound [**]
[Classification: Denial of Service Attack] [Priority: 2]
12:45:11.008322  0.0.0.0/0 -> 45.33.12.88:80

NetFlow v9 Summary (интервал: 60 сек):
  Входящих пакетов : 4 812 330  (+3800% от baseline)
  Входящих байт    : 21.4 Gbps  (норма: 550 Mbps)
  Уникальных src IP: 87 412     (географический спред: 43 страны)

Top источники (пакетов/сек):
  91.108.4.0/24    → 823 142 pps  (RU, Telegram CDN — spoofed)
  198.7.63.0/24    → 611 008 pps  (US, Digital Ocean)
  185.191.171.0/24 → 504 920 pps  (NL, Frantech Solutions)

Сигнатура атаки: TCP SYN-Flood  SYN/ACK ratio=0.003
Статус upstream: ISP rate-limit активен, потери пакетов 34%`,
    },
    {
      id: 3,
      priority: 'СРЕДНИЙ',
      priorityColor: 'amber-8',
      businessRisk: 'Финансовый риск (шифровальщик)',
      description: 'Подозрительное вложение в письме сотрудника бухгалтерии',
      time: '09:15:32',
      eventSignature: '[SID:2014726:9] ET MALWARE Possible Ransomware Dropper via Malicious Macro DOCX',
      payload: `[**] [1:2014726:9] ET MALWARE Malicious Office Macro Document (Possible Ransomware Dropper) [**]
[Classification: A Network Trojan was Detected] [Priority: 3]
09:15:32.774901 91.215.85.201:25 -> 192.168.2.44:1025

SMTP MIME Inspection:
  From    : "ООО Ромашка" <buh@romashka-trade.ru>
  To      : ivanova@company.local
  Subject : Счёт-фактура №2024-03-1887.docx
  Attach  : Счет_фактура_2024.docx  (142 KB)

Результат антивируса (ClamAV + YARA):
  ClamAV : Win.Trojan.AgentTesla-9981234-0  FOUND
  YARA   : rule ransomware_dropper_macro hits=[MACRO_AUTO_OPEN, SHELL_EXECUTE, CERTUTIL_DECODE]

SHA-256: a3f1c9d7e2b048f6c1d3e9a7b2f4c8d0e6f1a3b5c7d9e2f4a6b8c0d2e4f6a8b0
VirusTotal: 34/72 engines detected`,
    },
    {
      id: 4,
      priority: 'НИЗКИЙ',
      priorityColor: 'blue-grey',
      businessRisk: 'Возможная рекогносцировка сети',
      description: 'Сканирование портов с внешнего IP 185.15.22.99',
      time: '08:02:47',
      eventSignature: '[SID:1000002:3] SCAN Nmap TCP SYN Stealth Scan Detected (half-open)',
      payload: `[**] [1:1000002:3] SCAN Nmap TCP SYN Stealth Scan Detected [**]
[Classification: Network Scan] [Priority: 4]
08:02:47.331104 185.15.22.99:51234 -> 192.168.0.0/24

Параметры сканирования (реконструированы IDS):
  Метод    : TCP SYN (half-open stealth)
  Диапазон : 192.168.0.1 – 192.168.0.254
  Портов   : 1–65535
  Скорость : ~900 SYN/сек  (обнаружено Suricata threshold)

Открытые порты, выявленные сканером:
  192.168.0.1   : 80, 443, 22
  192.168.0.10  : 22, 3389
  192.168.0.15  : 5432, 6379
  192.168.0.44  : 25, 143, 587

OS Fingerprint (Nmap): Linux 5.x (confidence 92%)
User-Agent HTTP probe: "Mozilla/5.0 zgrab/0.x"`,
    },
    {
      id: 5,
      priority: 'ИНФОРМАЦИОННЫЙ',
      priorityColor: 'teal',
      businessRisk: 'Нет прямого риска',
      description: 'Плановое обновление системных пакетов на узле srv-01',
      time: '07:30:00',
      eventSignature: '[SYSLOG:LOCAL0.INFO] apt-get unattended-upgrade completed on srv-01',
      payload: `[INFO] Unattended-upgrades log — srv-01 (192.168.0.10)
Начало: 2026-03-18 07:30:00 +0700
Запущен: /usr/bin/unattended-upgrade --verbose

Пакеты обновлены:
  libssl3          3.0.11-1  -> 3.0.13-1   (CVE-2024-0727 patch)
  openssh-server   9.2p1-2   -> 9.2p1-3    (security hardening)
  linux-headers    6.1.0-28  -> 6.1.0-30
  curl             7.88.1-10 -> 7.88.1-11

Пакетов обновлено: 4
Пакетов пропущено: 0
Ошибок: 0

Перезагрузка: не требуется
Завершено: 2026-03-18 07:31:44 +0700 (elapsed 1m44s)
Источник: /var/log/unattended-upgrades/unattended-upgrades.log`,
    },
  ]);

  let simulationInterval: ReturnType<typeof setInterval> | null = null;

  // Считаем инциденты уровня КРИТИЧЕСКИЙ и ВЫСОКИЙ как требующие немедленного реагирования
  const criticalCount = computed(
    () =>
      incidents.value.filter((i) => i.priority === 'КРИТИЧЕСКИЙ' || i.priority === 'ВЫСОКИЙ')
        .length
  );

  function resolveIncident(id: number) {
    incidents.value = incidents.value.filter((incident) => incident.id !== id);
  }

  function startSimulation() {
    if (simulationInterval) return;

    const risks = [
      'Угроза кражи данных',
      'Компрометация учетной записи',
      'Вредоносное ПО',
      'Попытка эксплуатации уязвимости',
      'Фишинг-атака',
    ];
    const descriptions = [
      'Обнаружен нестандартный исходящий трафик',
      'Вход с подозрительного IP-адреса',
      'Запуск несанкционированного скрипта',
      'Сканирование портов извне',
      'Переход по вредоносной ссылке',
    ];
    const priorities = [
      { label: 'КРИТИЧЕСКИЙ', color: 'negative' },
      { label: 'ВЫСОКИЙ', color: 'deep-orange' },
      { label: 'СРЕДНИЙ', color: 'amber-8' },
      { label: 'НИЗКИЙ', color: 'blue-grey' },
      { label: 'ИНФОРМАЦИОННЫЙ', color: 'teal' },
    ];

    simulationInterval = setInterval(() => {
      const randomRiskIndex = Math.floor(Math.random() * risks.length);
      const randomPriority = priorities[Math.floor(Math.random() * priorities.length)];

      const now = new Date();
      const timeString = now.toLocaleTimeString('ru-RU');

      const newIncident: Incident = {
        id: Date.now(),
        priority: randomPriority!.label,
        priorityColor: randomPriority!.color,
        businessRisk: risks[randomRiskIndex]!,
        description: descriptions[randomRiskIndex]!,
        time: timeString,
        eventSignature: `[AUTO] Обнаружено системой мониторинга в ${timeString}`,
        payload: `[SIMULATION] Автоматически сгенерированное событие
Время: ${timeString}
Приоритет: ${randomPriority!.label}
Риск: ${risks[randomRiskIndex]}
Описание: ${descriptions[randomRiskIndex]}

Детализированный payload недоступен для симулированных событий.
Для реальных инцидентов здесь отображаются сырые данные из IDS/IPS/SIEM.`,
      };

      incidents.value.unshift(newIncident);

      if (incidents.value.length > 15) {
        incidents.value.pop();
      }
    }, 12000);
  }

  function stopSimulation() {
    if (simulationInterval) {
      clearInterval(simulationInterval);
      simulationInterval = null;
    }
  }

  return {
    incidents,
    criticalCount,
    resolveIncident,
    startSimulation,
    stopSimulation,
  };
});
