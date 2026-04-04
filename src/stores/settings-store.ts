import { defineStore } from 'pinia';

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    autoBan: true,
    securityLevel: 'Усиленный',
    quarantineMode: false,
    incidentNotifications: true,
    twoFactorAuth: false,
    logRetention: '30 дней',
  }),
  actions: {
    saveSettings(settings: Partial<typeof this.$state>) {
      Object.assign(this.$state, settings);
      localStorage.setItem('shieldsme_settings', JSON.stringify(this.$state));
    },
    loadSettings() {
      const saved = localStorage.getItem('shieldsme_settings');
      if (saved) {
        try {
          Object.assign(this.$state, JSON.parse(saved));
        } catch (e) {
          console.error('Failed to parse saved settings', e);
        }
      }
    },
  },
});
