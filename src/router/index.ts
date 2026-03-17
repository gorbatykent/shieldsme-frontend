import { route } from 'quasar/wrappers';
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router';
import { useAuthStore } from 'stores/auth-store';
import routes from './routes';

export default route(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory;

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  Router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();
    
    // Если страница требует авторизации и мы не залогинены -> на страницу логина
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
      next('/login');
    }
    // Если пытаемся зайти на логин будучи авторизованными -> на главную
    else if (to.path === '/login' && authStore.isAuthenticated) {
      next('/');
    }
    else {
      next();
    }
  });

  return Router;
});
