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
      priority: 'Критический',
      priorityColor: 'negative',
      businessRisk: 'Угроза базе клиентов',
      description: 'Попытка подбора пароля к серверу баз данных',
      time: '14:23:05',
    },
    {
      id: 2,
      priority: 'Высокий',
      priorityColor: 'orange-9',
      businessRisk: 'Угроза доступности сайта',
      description: 'Аномально высокий трафик из внешней сети (DDoS)',
      time: '12:45:11',
    },
    {
      id: 3,
      priority: 'Предупреждение',
      priorityColor: 'warning',
      businessRisk: 'Финансовый риск (шифровальщик)',
      description: 'Подозрительное вложение в почте сотрудника',
      time: '09:15:32',
    },
  ]);

  let simulationInterval: ReturnType<typeof setInterval> | null = null;

  const criticalCount = computed(
    () => incidents.value.filter((i) => i.priority === 'Критический').length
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
      { label: 'Критический', color: 'negative' },
      { label: 'Высокий', color: 'orange-9' },
      { label: 'Предупреждение', color: 'warning' },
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
