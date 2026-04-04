import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import axios from 'axios';

export interface Incident {
  id: number;
  priority: string;
  priorityColor: string;
  businessRisk: string;
  description: string;
  time: string;
  eventSignature: string;
  payload: string;
  ip?: string;
}

export const useIncidentsStore = defineStore('incidents', () => {
  const incidents = ref<Incident[]>([]);
  // Инициализируем из localStorage
  const storedResolved = localStorage.getItem('resolved_incidents');
  const resolvedIds = ref<Set<number>>(new Set(storedResolved ? JSON.parse(storedResolved) : []));

  let simulationInterval: ReturnType<typeof setInterval> | null = null;

  // Считаем инциденты уровня КРИТИЧЕСКИЙ и ВЫСОКИЙ как требующие немедленного реагирования
  const criticalCount = computed(
    () =>
      incidents.value.filter((i) => i.priority === 'КРИТИЧЕСКИЙ' || i.priority === 'ВЫСОКИЙ')
        .length
  );

  function resolveIncident(id: number) {
    resolvedIds.value.add(id);
    localStorage.setItem('resolved_incidents', JSON.stringify(Array.from(resolvedIds.value)));
    incidents.value = incidents.value.filter((incident) => incident.id !== id);
  }

  function startSimulation() {
    if (simulationInterval) return;

    interface ApiResponse {
      id: number;
      timestamp: string;
      ip: string;
      attack_type: string;
      severity: string;
      details: string;
    }

    const fetchAlerts = async () => {
      try {
        const storedIsolated = localStorage.getItem('isolated_assets');
        const isolatedIPs = new Set(storedIsolated ? JSON.parse(storedIsolated) : []);

        const response = await axios.get('http://localhost:8001/api/alerts');
        const dbAlerts: ApiResponse[] = response.data;
        
        const mappedIncidents = dbAlerts
          .filter((alert) => !resolvedIds.value.has(alert.id))
          .filter((alert) => !isolatedIPs.has(alert.ip))
          .map((alert) => {
            let color = 'blue-grey';
            const severityLower = (alert.severity || '').toLowerCase();
            if (severityLower === 'критический') color = 'negative';
            else if (severityLower === 'высокий') color = 'deep-orange';
            else if (severityLower === 'средний') color = 'amber-8';
            else if (severityLower === 'низкий') color = 'blue-grey';
            else if (severityLower === 'информационный') color = 'teal';

            let formattedTime = new Date().toLocaleTimeString('ru-RU');
            if (alert.timestamp) {
              const dt = new Date(alert.timestamp.replace(' ', 'T') + 'Z');
              if (!isNaN(dt.getTime())) {
                dt.setHours(dt.getHours() + 7);
                formattedTime = dt.toISOString().substr(11, 8); // Gets HH:MM:SS
              } else {
                formattedTime = alert.timestamp;
              }
            }

            return {
              id: alert.id,
              priority: alert.severity ? alert.severity.toUpperCase() : 'НЕИЗВЕСТНО',
              priorityColor: color,
              businessRisk: alert.attack_type || 'Неизвестный риск',
              description: alert.details || '',
              time: formattedTime,
              eventSignature: `[API] Alert #${alert.id} from ${alert.ip}`,
              ip: alert.ip,
              payload: `Raw details:
IP: ${alert.ip}
Time: ${alert.timestamp}
Attack: ${alert.attack_type}
Severity: ${alert.severity}

Details:
${alert.details}`
            };
          });
        
        incidents.value = mappedIncidents;
      } catch (e) {
        console.error('Failed to fetch alerts:', e);
      }
    };

    void fetchAlerts();
    simulationInterval = setInterval(() => { void fetchAlerts(); }, 5000);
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
