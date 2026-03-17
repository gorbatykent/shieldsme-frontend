import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false);
  const user = ref<{ name: string; role: string } | null>(null);

  function login(username: string) {
    // Временный мок: любой логин успешен
    isAuthenticated.value = true;
    user.value = {
      name: username || 'Admin',
      role: 'Администратор безопасности',
    };
  }

  function logout() {
    isAuthenticated.value = false;
    user.value = null;
  }

  return {
    isAuthenticated,
    user,
    login,
    logout,
  };
});
