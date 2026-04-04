<template>
  <q-page padding>
    <div
      class="text-h5 q-mb-md text-weight-bold"
      :class="$q.dark.isActive ? 'text-white' : 'text-grey-9'"
    >
      Настройки системы
    </div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6">
        <q-card flat bordered :class="$q.dark.isActive ? 'bg-grey-10' : ''">
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
              Правила реагирования
            </div>
          </q-card-section>

          <q-list>
            <q-item tag="label" v-ripple>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'text-white' : ''"
                  >Авто-блокировка IP</q-item-label
                >
                <q-item-label caption :class="$q.dark.isActive ? 'text-grey-5' : ''"
                  >При обнаружении Brute-force атак</q-item-label
                >
              </q-item-section>
              <q-item-section side>
                <q-toggle color="negative" v-model="autoBan" />
              </q-item-section>
            </q-item>

            <q-item tag="label" v-ripple>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'text-white' : ''"
                  >Режим кибер-карантина</q-item-label
                >
                <q-item-label caption :class="$q.dark.isActive ? 'text-grey-5' : ''"
                  >Автоматическая изоляция критических активов при угрозе</q-item-label
                >
              </q-item-section>
              <q-item-section side>
                <q-toggle color="negative" v-model="quarantineMode" />
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section>
                <q-select
                  v-model="securityLevel"
                  :options="['Базовый', 'Усиленный', 'Параноидальный']"
                  label="Уровень анализа трафика"
                  outlined
                  dense
                  :dark="$q.dark.isActive"
                  color="primary"
                />
              </q-item-section>
            </q-item>
          </q-list>
        </q-card>
      </div>

      <div class="col-12 col-md-6">
        <q-card flat bordered :class="$q.dark.isActive ? 'bg-grey-10' : ''">
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
              Система и Уведомления
            </div>
          </q-card-section>

          <q-list>
            <q-item tag="label" v-ripple>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'text-white' : ''"
                  >Уведомления об инцидентах</q-item-label
                >
                <q-item-label caption :class="$q.dark.isActive ? 'text-grey-5' : ''"
                  >Мгновенные оповещения об угрозах</q-item-label
                >
              </q-item-section>
              <q-item-section side>
                <q-toggle color="primary" v-model="incidentNotifications" />
              </q-item-section>
            </q-item>

            <q-item tag="label" v-ripple>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'text-white' : ''"
                  >Двухфакторная аутентификация (2FA)</q-item-label
                >
                <q-item-label caption :class="$q.dark.isActive ? 'text-grey-5' : ''"
                  >Для всех административных действий</q-item-label
                >
              </q-item-section>
              <q-item-section side>
                <q-toggle color="primary" v-model="twoFactorAuth" />
              </q-item-section>
            </q-item>

            <q-item>
              <q-item-section>
                <q-select
                  v-model="logRetention"
                  :options="['7 дней', '30 дней', '90 дней', '1 год']"
                  label="Период хранения логов"
                  outlined
                  dense
                  :dark="$q.dark.isActive"
                  color="primary"
                />
              </q-item-section>
            </q-item>
          </q-list>
        </q-card>
      </div>
    </div>

    <div class="q-mt-lg flex justify-end">
      <q-btn color="primary" icon="save" label="Сохранить изменения" @click="saveSettings" />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useQuasar } from 'quasar';
import { useSettingsStore } from 'src/stores/settings-store';
import { useTwoFactorAuth } from 'src/composables/useTwoFactorAuth';

const $q = useQuasar();
const settingsStore = useSettingsStore();
const { requirePasswordConfirmation } = useTwoFactorAuth();

// Состояния наших переключателей
const autoBan = ref(true);
const quarantineMode = ref(false);
const securityLevel = ref('Усиленный');

const incidentNotifications = ref(true);
const twoFactorAuth = ref(false);
const logRetention = ref('30 дней');

onMounted(() => {
  settingsStore.loadSettings();
  autoBan.value = settingsStore.autoBan;
  quarantineMode.value = settingsStore.quarantineMode;
  securityLevel.value = settingsStore.securityLevel;
  incidentNotifications.value = settingsStore.incidentNotifications;
  twoFactorAuth.value = settingsStore.twoFactorAuth;
  logRetention.value = settingsStore.logRetention;
});

function saveSettings() {
  requirePasswordConfirmation(() => {
    settingsStore.saveSettings({
      autoBan: autoBan.value,
      quarantineMode: quarantineMode.value,
      securityLevel: securityLevel.value,
      incidentNotifications: incidentNotifications.value,
      twoFactorAuth: twoFactorAuth.value,
      logRetention: logRetention.value,
    });

    $q.notify({
      type: 'positive',
      position: 'top',
      message: 'Настройки безопасности успешно обновлены!',
      icon: 'check_circle',
    });
  });
}
</script>
