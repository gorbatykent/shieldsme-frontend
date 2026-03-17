<template>
  <q-page padding>
    <div
      class="text-h5 q-mb-md text-weight-bold flex items-center"
      :class="$q.dark.isActive ? 'text-white' : 'text-grey-9'"
    >
      <q-icon name="history" class="q-mr-sm" />
      Журнал аудита
    </div>

    <q-card flat bordered :class="$q.dark.isActive ? 'bg-grey-10' : ''">
      <q-table
        :rows="auditStore.logs"
        :columns="columns"
        row-key="id"
        flat
        :class="$q.dark.isActive ? 'bg-grey-10 text-white' : ''"
        :filter="filter"
        :pagination="{ rowsPerPage: 15 }"
      >
        <template v-slot:top-right>
          <q-input
            borderless
            dense
            debounce="300"
            v-model="filter"
            placeholder="Поиск по логам"
            :dark="$q.dark.isActive"
          >
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>

        <template v-slot:body="props">
          <q-tr :props="props">
            <q-td key="timestamp" :props="props" class="text-caption">
              {{ props.row.timestamp }}
            </q-td>
            <q-td key="user" :props="props" class="text-weight-bold">
              <q-avatar size="sm" color="primary" text-color="white" class="q-mr-xs">
                {{ props.row.user.charAt(0).toUpperCase() }}
              </q-avatar>
              {{ props.row.user }}
            </q-td>
            <q-td key="action" :props="props">
              <q-chip :color="getStatusColor(props.row.type)" text-color="white" dense size="sm">
                {{ props.row.action }}
              </q-chip>
            </q-td>
            <q-td key="details" :props="props" class="text-wrap" style="max-width: 400px; white-space: normal;">
              {{ props.row.details }}
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { QTableProps } from 'quasar';
import { useAuditStore } from 'stores/audit-store';

const auditStore = useAuditStore();
const filter = ref('');

const columns: QTableProps['columns'] = [
  { name: 'timestamp', label: 'Время', field: 'timestamp', align: 'left', sortable: true },
  { name: 'user', label: 'Пользователь / Система', field: 'user', align: 'left', sortable: true },
  { name: 'action', label: 'Событие / Действие', field: 'action', align: 'left', sortable: true },
  { name: 'details', label: 'Подробности', field: 'details', align: 'left' },
];

function getStatusColor(type: string) {
  if (type === 'positive') return 'positive';
  if (type === 'negative') return 'negative';
  if (type === 'warning') return 'warning';
  return 'info';
}
</script>
