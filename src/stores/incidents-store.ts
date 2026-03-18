import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface Incident {
  id: number;
  priority: string;
  priorityColor: string;
  businessRisk: string;
  description: string;
  time: string;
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
    },
    {
      id: 2,
      priority: 'ВЫСОКИЙ',
      priorityColor: 'deep-orange',
      businessRisk: 'Угроза доступности сервисов',
      description: 'Аномально высокий входящий трафик (возможная DDoS-атака)',
      time: '12:45:11',
    },
    {
      id: 3,
      priority: 'СРЕДНИЙ',
      priorityColor: 'amber-8',
      businessRisk: 'Финансовый риск (шифровальщик)',
      description: 'Подозрительное вложение в письме сотрудника бухгалтерии',
      time: '09:15:32',
    },
    {
      id: 4,
      priority: 'НИЗКИЙ',
      priorityColor: 'blue-grey',
      businessRisk: 'Возможная рекогносцировка сети',
      description: 'Сканирование портов с внешнего IP 185.15.22.99',
      time: '08:02:47',
    },
    {
      id: 5,
      priority: 'ИНФОРМАЦИОННЫЙ',
      priorityColor: 'teal',
      businessRisk: 'Нет прямого риска',
      description: 'Плановое обновление системных пакетов на узле srv-01',
      time: '07:30:00',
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
