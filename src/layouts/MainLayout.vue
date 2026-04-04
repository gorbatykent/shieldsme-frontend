<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-dark text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />
        <q-toolbar-title>
          ShieldSME <span class="text-caption text-grey-5">| Панель управления</span>
        </q-toolbar-title>

        <q-btn
          flat
          round
          dense
          :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
          @click="$q.dark.toggle()"
          class="q-mr-md"
        >
          <q-tooltip>Переключить тему</q-tooltip>
        </q-btn>

        <q-chip color="positive" text-color="white" icon="security" class="q-mr-md"> Система под защитой </q-chip>

        <q-btn flat no-caps v-if="authStore.isAuthenticated">
          <q-avatar size="sm" color="white" text-color="primary" class="q-mr-sm">
            {{ authStore.user?.username.charAt(0).toUpperCase() }}
          </q-avatar>
          <div class="column items-start">
            <span class="text-weight-bold">{{ authStore.user?.username }}</span>
            <span class="text-caption text-grey-4" style="line-height: 1;">{{ authStore.user?.role }}</span>
          </div>
          <q-menu>
            <q-list style="min-width: 150px">
              <q-item clickable v-close-popup @click="logout">
                <q-item-section avatar><q-icon name="logout" /></q-item-section>
                <q-item-section>Выйти</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      :class="$q.dark.isActive ? 'bg-grey-9' : 'bg-grey-1'"
    >
      <q-list>
        <q-item-label header class="text-weight-bold text-uppercase"> Навигация </q-item-label>

        <q-item clickable v-ripple to="/" exact active-class="text-primary bg-blue-1">
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Главный дашборд</q-item-label>
            <q-item-label caption :class="$q.dark.isActive ? 'text-grey-4' : ''"
              >Сводка бизнес-рисков</q-item-label
            >
          </q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/assets" exact active-class="text-primary bg-blue-1">
          <q-item-section avatar>
            <q-icon name="router" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Узлы сети</q-item-label>
            <q-item-label caption :class="$q.dark.isActive ? 'text-grey-4' : ''"
              >Инвентаризация и статусы</q-item-label
            >
          </q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/audit" exact active-class="text-primary bg-blue-1">
          <q-item-section avatar>
            <q-icon name="history" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Журнал аудита</q-item-label>
            <q-item-label caption :class="$q.dark.isActive ? 'text-grey-4' : ''"
              >Действия пользователей</q-item-label
            >
          </q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/settings" exact active-class="text-primary bg-blue-1">
          <q-item-section avatar>
            <q-icon name="settings" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Настройки системы</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container :class="$q.dark.isActive ? 'bg-dark' : 'bg-grey-2'">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'stores/auth-store';
import { useIncidentsStore } from 'stores/incidents-store';

const $q = useQuasar(); // Инструмент для работы с глобальными фичами (включая тему)
const leftDrawerOpen = ref(false);
const authStore = useAuthStore();
const router = useRouter();
const incidentsStore = useIncidentsStore();

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

function logout() {
  authStore.logout();
  void router.push('/login');
}

onMounted(() => {
  // Запускаем глобальную симуляцию инцидентов, чтобы они прилетали даже если мы на странице Узлов
  incidentsStore.startSimulation();
});

onUnmounted(() => {
  incidentsStore.stopSimulation();
});
</script>
