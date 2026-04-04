<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container class="flex flex-center" :class="$q.dark.isActive ? 'bg-dark' : 'bg-grey-2'">
      <q-card
        class="q-pa-md shadow-2"
        style="width: 400px; max-width: 90vw"
        :class="$q.dark.isActive ? 'bg-grey-10' : ''"
      >
        <q-card-section class="text-center">
          <q-icon name="security" size="80px" color="primary" />
          <div
            class="text-h5 q-mt-md text-weight-bold"
            :class="$q.dark.isActive ? 'text-white' : 'text-grey-9'"
          >
            ShieldSME
          </div>
          <div class="text-subtitle2" :class="$q.dark.isActive ? 'text-grey-5' : 'text-grey-7'">
            Панель управления безопасностью
          </div>
        </q-card-section>

        <q-card-section>
          <q-form @submit="onSubmit" class="q-gutter-md">
            <q-input
              v-model="username"
              label="Логин"
              outlined
              :dark="$q.dark.isActive"
              color="primary"
              lazy-rules
              :rules="[(val) => (val && val.length > 0) || 'Пожалуйста, введите логин']"
            >
              <template v-slot:prepend>
                <q-icon name="person" />
              </template>
            </q-input>

            <q-input
              v-model="password"
              label="Пароль"
              type="password"
              outlined
              :dark="$q.dark.isActive"
              color="primary"
              lazy-rules
              :rules="[(val) => (val && val.length > 0) || 'Пожалуйста, введите пароль']"
            >
              <template v-slot:prepend>
                <q-icon name="lock" />
              </template>
            </q-input>

            <div>
              <q-btn label="Войти в систему" type="submit" color="primary" class="full-width" />
            </div>
            <div class="text-center q-mt-sm row justify-center q-gutter-x-sm">
              <q-btn
                flat
                label="Регистрация"
                color="primary"
                size="sm"
                @click="router.push('/register')"
              />
              <q-btn
                flat
                label="Забыли пароль?"
                color="primary"
                size="sm"
                @click="forgotPassword"
              />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import { useAuthStore } from 'stores/auth-store';
import { useAuditStore } from 'stores/audit-store';

const username = ref('');
const password = ref('');
const router = useRouter();
const $q = useQuasar();
const authStore = useAuthStore();
const auditStore = useAuditStore();

function onSubmit() {
  const success = authStore.login(username.value, password.value);
  if (success) {
    auditStore.logAction('Вход в систему', 'Успешная авторизация пользователя', 'positive', username.value);
    void router.push('/');
  } else {
    $q.notify({
      message: 'Неверный логин или пароль',
      color: 'negative',
      icon: 'error',
      position: 'top',
    });
  }
}

function forgotPassword() {
  $q.notify({
    message: 'Функция восстановления пароля недоступна в демо-режиме',
    color: 'warning',
    icon: 'warning',
    position: 'top',
  });
}
</script>
