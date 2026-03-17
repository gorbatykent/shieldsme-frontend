import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface AuditLog {
  id: number;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  type: 'info' | 'warning' | 'negative' | 'positive';
}

export const useAuditStore = defineStore('audit', () => {
  const logs = ref<AuditLog[]>([
    {
      id: 1,
      timestamp: new Date(Date.now() - 3600000).toLocaleString('ru-RU'),
      user: 'Система',
      action: 'Автоматическое сканирование подсети',
      details: 'Просканировано 142 узла. Найдено 0 критических уязвимостей.',
      type: 'info',
    },
  ]);

  function logAction(
    action: string,
    details: string,
    type: AuditLog['type'] = 'info',
    user = 'Admin'
  ) {
    logs.value.unshift({
      id: Date.now(),
      timestamp: new Date().toLocaleString('ru-RU'),
      user,
      action,
      details,
      type,
    });
  }

  return {
    logs,
    logAction,
  };
});
