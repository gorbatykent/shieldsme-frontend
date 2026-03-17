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
              Оповещения
            </div>
          </q-card-section>

          <q-list>
            <q-item tag="label" v-ripple>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'text-white' : ''"
                  >Уведомления в Telegram</q-item-label
                >
                <q-item-label caption :class="$q.dark.isActive ? 'text-grey-5' : ''"
                  >Отправлять критические алерты владельцу</q-item-label
                >
              </q-item-section>
              <q-item-section side>
                <q-toggle color="primary" v-model="tgNotifications" />
              </q-item-section>
            </q-item>

            <q-item tag="label" v-ripple>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'text-white' : ''"
                  >Еженедельный отчет</q-item-label
                >
                <q-item-label caption :class="$q.dark.isActive ? 'text-grey-5' : ''"
                  >Сводка бизнес-рисков на почту</q-item-label
                >
              </q-item-section>
              <q-item-section side>
                <q-toggle color="primary" v-model="emailReports" />
              </q-item-section>
            </q-item>
          </q-list>
        </q-card>
      </div>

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
    </div>

    <div class="q-mt-lg flex justify-end">
      <q-btn color="primary" icon="save" label="Сохранить изменения" @click="saveSettings" />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useQuasar } from 'quasar';

const $q = useQuasar();

// Состояния наших переключателей (по умолчанию)
const tgNotifications = ref(true);
const emailReports = ref(false);
const autoBan = ref(true);
const securityLevel = ref('Усиленный');

function saveSettings() {
  $q.notify({
    type: 'positive',
    position: 'top',
    message: 'Настройки безопасности успешно обновлены!',
    icon: 'check_circle',
  });
}
</script>
