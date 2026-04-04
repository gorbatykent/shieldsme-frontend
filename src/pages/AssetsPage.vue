<template>
  <q-page padding>
    <div
      class="text-h5 q-mb-md text-weight-bold flex items-center"
      :class="$q.dark.isActive ? 'text-white' : 'text-grey-9'"
    >
      <q-icon name="router" class="q-mr-sm" />
      Узлы сети (Assets)
    </div>

    <q-card flat bordered :class="$q.dark.isActive ? 'bg-grey-10' : ''">
      <q-table
        :rows="assetsStore.assets"
        :columns="columns"
        row-key="id"
        flat
        :class="$q.dark.isActive ? 'bg-grey-10 text-white' : ''"
        :filter="filter"
        :pagination="{ rowsPerPage: 10 }"
      >
        <template v-slot:top-right>
          <q-input
            borderless
            dense
            debounce="300"
            v-model="filter"
            placeholder="Поиск"
            :dark="$q.dark.isActive"
          >
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>

        <template v-slot:body="props">
          <q-tr :props="props">
            <q-td key="hostname" :props="props" class="text-weight-medium">
              {{ props.row.hostname }}
            </q-td>
            <q-td key="ip" :props="props">
              <div class="text-primary cursor-pointer">{{ props.row.ip }}</div>
            </q-td>
            <q-td key="mac" :props="props" class="text-caption text-grey">
              {{ props.row.mac }}
            </q-td>
            <q-td key="os" :props="props">
              <q-icon :name="getOsIcon(props.row.os)" size="sm" class="q-mr-xs" />
              {{ props.row.os }}
            </q-td>
            <q-td key="status" :props="props">
              <q-badge
                :color="getStatusColor(props.row.status)"
                :label="props.row.status"
              />
            </q-td>
            <q-td key="lastSeen" :props="props">
              {{ props.row.lastSeen }}
            </q-td>
            <q-td key="actions" :props="props">
              <q-btn
                v-if="props.row.status !== 'Изолирован'"
                outline
                dense
                color="warning"
                icon="lan"
                label="Изолировать"
                class="q-px-sm"
                @click="isolate(props.row)"
              />
              <q-btn
                v-else
                unelevated
                dense
                color="positive"
                icon="settings_ethernet"
                label="Восстановить"
                class="q-px-sm"
                @click="unblock(props.row)"
              />
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useQuasar } from 'quasar';
import type { QTableProps } from 'quasar';
import { useAssetsStore, type Asset } from 'stores/assets-store';
import { useAuditStore } from 'stores/audit-store';
import { useAuthStore } from 'stores/auth-store';
import { useTwoFactorAuth } from 'src/composables/useTwoFactorAuth';

const $q = useQuasar();
const assetsStore = useAssetsStore();
const auditStore = useAuditStore();
const authStore = useAuthStore();
const { requirePasswordConfirmation } = useTwoFactorAuth();

const filter = ref('');

const columns: QTableProps['columns'] = [
  { name: 'hostname', label: 'Имя хоста', field: 'hostname', align: 'left', sortable: true },
  { name: 'ip', label: 'IP Адрес', field: 'ip', align: 'left', sortable: true },
  { name: 'mac', label: 'MAC Адрес', field: 'mac', align: 'left' },
  { name: 'os', label: 'Операционная система', field: 'os', align: 'left' },
  { name: 'status', label: 'Статус', field: 'status', align: 'left', sortable: true },
  { name: 'lastSeen', label: 'Последняя активность', field: 'lastSeen', align: 'left', sortable: true },
  { name: 'actions', label: 'Действия', field: 'actions', align: 'right' },
];

function getOsIcon(os: string) {
  if (os.toLowerCase().includes('windows')) return 'window';
  if (os.toLowerCase().includes('ubuntu') || os.toLowerCase().includes('linux')) return 'terminal';
  return 'devices';
}

function getStatusColor(status: string) {
  if (status === 'Защищен') return 'positive';
  if (status === 'Уязвим') return 'warning';
  if (status === 'Изолирован') return 'negative';
  return 'grey';
}

function isolate(asset: Asset) {
  requirePasswordConfirmation(() => {
    $q.dialog({
      title: 'Подтверждение изоляции',
      message: `Вы уверены, что хотите жестко изолировать узел ${asset.ip} (${asset.hostname}) от сети?`,
      cancel: true,
      persistent: true,
      color: 'warning'
    }).onOk(() => {
      assetsStore.isolateAsset(asset.ip);
      auditStore.logAction(
        'Изоляция оборудования',
        `Узел ${asset.ip} (${asset.hostname}) изолирован от корпоративной сети.`,
        'negative',
        authStore.user?.username
      );
      $q.notify({
        type: 'warning',
        message: `Узел ${asset.ip} изолирован.`,
        position: 'top',
      });
    });
  });
}

function unblock(asset: Asset) {
  requirePasswordConfirmation(() => {
    assetsStore.unblockAsset(asset.ip);
    auditStore.logAction(
      'Снятие изоляции',
      `Для узла ${asset.ip} (${asset.hostname}) восстановлен доступ к сети.`,
      'positive',
      authStore.user?.username
    );
    $q.notify({
      type: 'positive',
      message: `Узел ${asset.ip} снова в сети.`,
      position: 'top',
    });
  });
}
</script>
