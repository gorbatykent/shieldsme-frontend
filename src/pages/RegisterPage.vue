<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container class="flex flex-center" :class="$q.dark.isActive ? 'bg-dark' : 'bg-grey-2'">
      <q-card
        class="q-pa-md shadow-2"
        style="width: 400px; max-width: 90vw"
        :class="$q.dark.isActive ? 'bg-grey-10' : ''"
      >
        <q-card-section class="text-center">
          <q-icon name="person_add" size="80px" color="primary" />
          <div
            class="text-h5 q-mt-md text-weight-bold"
            :class="$q.dark.isActive ? 'text-white' : 'text-grey-9'"
          >
            Регистрация
          </div>
          <div class="text-subtitle2" :class="$q.dark.isActive ? 'text-grey-5' : 'text-grey-7'">
            Создание новой учетной записи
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
              :rules="[(val) => (val && val.length > 0) || 'Пожалуйста, укажите логин']"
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

            <q-input
              v-model="passwordConfirm"
              label="Подтверждение пароля"
              type="password"
              outlined
              :dark="$q.dark.isActive"
              color="primary"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || 'Пожалуйста, повторите пароль',
                (val) => val === password || 'Пароли не совпадают'
              ]"
            >
              <template v-slot:prepend>
                <q-icon name="lock_clock" />
              </template>
            </q-input>

            <q-select
              v-model="role"
              :options="roles"
              label="Роль пользователя"
              outlined
              :dark="$q.dark.isActive"
              color="primary"
            >
              <template v-slot:prepend>
                <q-icon name="badge" />
              </template>
            </q-select>

            <div class="q-mt-md">
              <q-btn label="Зарегистрироваться" type="submit" color="primary" class="full-width" />
            </div>
            <div class="text-center q-mt-sm">
              <q-btn
                flat
                label="Уже есть аккаунт? Войти"
                color="primary"
                size="sm"
                @click="router.push('/login')"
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
const passwordConfirm = ref('');
const role = ref('Аналитик безопасности');
const roles = ['Администратор безопасности', 'Аналитик безопасности', 'Аудитор'];

const router = useRouter();
const $q = useQuasar();
const authStore = useAuthStore();
const auditStore = useAuditStore();

function onSubmit() {
  const success = authStore.register({
    username: username.value,
    password: password.value,
    role: role.value,
  });

  if (success) {
    auditStore.logAction('Регистрация', 'Создана новая учетная запись', 'positive', username.value);
    
    $q.notify({
      message: 'Регистрация успешна! Теперь вы можете войти.',
      color: 'positive',
      icon: 'check',
      position: 'top',
    });
    
    void router.push('/login');
  } else {
    $q.notify({
      message: 'Пользователь с таким логином уже существует',
      color: 'negative',
      icon: 'error',
      position: 'top',
    });
  }
}
</script>
