<template>
  <q-page padding>
    <div v-if="incident">
      <div class="row items-center q-mb-md">
        <q-btn flat round icon="arrow_back" color="primary" @click="goBack" class="q-mr-sm" />
        <div class="text-h5 text-weight-bold" :class="$q.dark.isActive ? 'text-white' : 'text-grey-9'">
          Детали инцидента #{{ incident.id }}
        </div>
        <q-space />
        <q-chip :color="incident.priorityColor" text-color="white" class="text-weight-bold">
          {{ incident.priority }}
        </q-chip>
      </div>

      <div class="row q-col-gutter-md">
        <!-- Блок основной информации -->
        <div class="col-12 col-md-8">
          <q-card flat bordered class="q-mb-md" :class="$q.dark.isActive ? 'bg-grey-10' : ''">
            <q-card-section>
              <div class="text-h6 q-mb-md" :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
                Сводка
              </div>
              <div class="row q-col-gutter-sm">
                <div class="col-12 col-sm-6">
                  <div class="text-caption text-grey">Время обнаружения</div>
                  <div class="text-body1 text-weight-medium">{{ incident.time }}</div>
                </div>
                <div class="col-12 col-sm-6">
                  <div class="text-caption text-grey">Бизнес-риск</div>
                  <div class="text-body1 text-weight-medium">{{ incident.businessRisk }}</div>
                </div>
                <div class="col-12 q-mt-sm">
                  <div class="text-caption text-grey">Описание события</div>
                  <div class="text-body1 text-weight-medium">{{ incident.description }}</div>
                </div>
                <div class="col-12 q-mt-sm">
                  <div class="text-caption text-grey q-mb-xs">Идентификация события (сигнатура IDS/SIEM)</div>
                  <code
                    class="text-caption q-pa-sm rounded-borders"
                    :class="$q.dark.isActive ? 'bg-grey-9 text-green-4' : 'bg-grey-2 text-grey-9'"
                    style="display: block; font-family: 'Courier New', monospace; word-break: break-all;"
                  >{{ incident.eventSignature }}</code>
                </div>
              </div>
            </q-card-section>
          </q-card>

          <!-- Payload / Сигнатуры -->
          <q-card flat bordered :class="$q.dark.isActive ? 'bg-grey-10' : ''">
            <q-card-section>
              <div class="text-h6 q-mb-sm flex items-center" :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
                <q-icon name="code" class="q-mr-sm" /> Payload / Сырые данные события
              </div>
              <q-scroll-area style="height: 220px;" class="bg-black text-green-4 q-pa-sm rounded-borders font-monospace text-caption">
<pre>{{ incident.payload }}</pre>
              </q-scroll-area>
            </q-card-section>
          </q-card>

        </div>

        <!-- Панель действий -->
        <div class="col-12 col-md-4">
          <q-card flat bordered :class="$q.dark.isActive ? 'bg-grey-10' : ''">
            <q-card-section class="bg-primary text-white">
              <div class="text-h6"><q-icon name="gavel" /> Реагирование</div>
            </q-card-section>
            
            <q-card-section>
              <div class="text-subtitle2 q-mb-sm text-grey">Доступные действия:</div>
              <div class="column q-gutter-y-sm">
                <q-btn outline color="warning" icon="lan" label="Изолировать целевой сервер" :loading="executingAction === 'Изоляция целевого сервера'" @click="executeAction('Изоляция целевого сервера')" />
                <q-btn unelevated color="negative" icon="block" :label="`Заблокировать IP (${incident.ip})`" :loading="executingAction === 'Блокировка IP'" @click="executeAction('Блокировка IP')" />
                <q-separator class="q-my-sm" />
                <q-btn flat class="bg-grey-3 text-grey-9" icon="done_all" label="Пометить как 'Ложное срабатывание'" :loading="executingAction === 'Ложное срабатывание'" @click="executeAction('Ложное срабатывание')" />
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
    <div v-else class="text-center q-pa-xl">
      <q-spinner color="primary" size="3em" />
      <div class="text-grey q-mt-md">Загрузка данных инцидента...</div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useIncidentsStore, type Incident } from 'stores/incidents-store';
import { useAssetsStore } from 'stores/assets-store';
import { useAuditStore } from 'stores/audit-store';
import { useAuthStore } from 'stores/auth-store';
import { useQuasar } from 'quasar';
import { useTwoFactorAuth } from 'src/composables/useTwoFactorAuth';

const route = useRoute();
const router = useRouter();
const $q = useQuasar();
const incidentsStore = useIncidentsStore();
const assetsStore = useAssetsStore();
const auditStore = useAuditStore();
const authStore = useAuthStore();
const { requirePasswordConfirmation } = useTwoFactorAuth();

const incident = ref<Incident | null>(null);
const executingAction = ref<string | null>(null);

onMounted(() => {
  const incidentId = Number(route.params.id);
  const found = incidentsStore.incidents.find((i) => i.id === incidentId);
  
  if (found) {
    incident.value = found;
  } else {
    // Если инцидент не найден (например, уже разрешен), возвращаемся на дашборд
    $q.notify({ type: 'warning', message: 'Инцидент не найден или уже закрыт.' });
    void router.push('/');
  }
});

function goBack() {
  void router.push('/');
}

function executeAction(actionName: string) {
  requirePasswordConfirmation(async () => {
    if (!incident.value) return;

    executingAction.value = actionName;

    // Имитация процесса выполнения действия (запрос к API/агенту)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Логируем действие в аудит
    auditStore.logAction(
      `Реагирование на Инцидент #${incident.value.id}`,
      `Применено действие: ${actionName}. Риск: ${incident.value.businessRisk}`,
      actionName.includes('Ложное') ? 'info' : 'negative',
      authStore.user?.username
    );

    // Если запросили блокировку IP или изоляцию сервера, блокируем его в узлах сети
    if ((actionName === 'Блокировка IP' || actionName === 'Изоляция целевого сервера') && incident.value.ip) {
      assetsStore.isolateAsset(incident.value.ip);
    }

    // Закрываем инцидент в сторе
    incidentsStore.resolveIncident(incident.value.id);

    $q.notify({
      type: 'positive',
      position: 'top',
      message: `Действие "${actionName}" применено. Инцидент закрыт.`,
    });

    executingAction.value = null;

    // Возвращаемся на дашборд
    void router.push('/');
  });
}
</script>

<style scoped>
.font-monospace {
  font-family: 'Courier New', Courier, monospace;
}
</style>
