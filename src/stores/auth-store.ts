import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface User {
  username: string;
  role: string;
  password?: string; // in a real app, never store plain text passwords here
}

export const useAuthStore = defineStore('auth', () => {
  const storedAuth = localStorage.getItem('auth_state');
  let initAuth = false;
  let initUser = null;
  if (storedAuth) {
    const parsed = JSON.parse(storedAuth);
    initAuth = parsed.isAuthenticated;
    initUser = parsed.user;
  }

  const isAuthenticated = ref(initAuth);
  const user = ref<User | null>(initUser);

  const storedUsers = localStorage.getItem('registered_users');
  const initialUsers = storedUsers ? JSON.parse(storedUsers) : [
    { username: 'admin', role: 'Администратор безопасности', password: 'admin' },
    { username: 'kira', role: 'Администратор безопасности', password: '11032009' },
  ];
  const registeredUsers = ref<User[]>(initialUsers);

  function login(username: string, password?: string) {
    // Ищем пользователя в "базе"
    const foundUser = registeredUsers.value.find(
      (u) => u.username === username && (!password || u.password === password),
    );

    if (foundUser || registeredUsers.value.length === 0) {
      // Если нашли, или система разрешает любой вход (старое поведение для демо),
      // то авторизуем.
      isAuthenticated.value = true;
      user.value = foundUser || {
        username: username || 'Admin',
        role: 'Администратор безопасности',
      };
      localStorage.setItem('auth_state', JSON.stringify({ isAuthenticated: true, user: user.value }));
      return true;
    }
    return false; // Неверные данные
  }

  function register(newUser: User) {
    const existing = registeredUsers.value.find((u) => u.username === newUser.username);
    if (existing) {
      return false; // Пользователь уже существует
    }
    registeredUsers.value.push(newUser);
    localStorage.setItem('registered_users', JSON.stringify(registeredUsers.value));
    return true;
  }

  function logout() {
    isAuthenticated.value = false;
    user.value = null;
    localStorage.removeItem('auth_state');
  }

  function validatePassword(password: string): boolean {
    if (!user.value) return false;
    const foundUser = registeredUsers.value.find((u) => u.username === user.value?.username);
    return foundUser?.password === password;
  }

  return {
    isAuthenticated,
    user,
    registeredUsers,
    login,
    register,
    logout,
    validatePassword,
  };
});
