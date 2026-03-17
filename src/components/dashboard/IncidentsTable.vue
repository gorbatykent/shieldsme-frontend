<template>
  <q-card flat bordered :class="$q.dark.isActive ? 'bg-grey-10' : ''">
    <q-table
      title="Активные инциденты"
      :rows="store.incidents"
      :columns="columns"
      row-key="id"
      flat
      :class="$q.dark.isActive ? 'bg-grey-10 text-white' : ''"
      :pagination="{ rowsPerPage: 5 }"
    >
      <template v-slot:body="props">
        <q-tr :props="props" :key="props.key" class="animated-row">
          <q-td key="priority" :props="props">
            <q-badge
              :color="props.row.priorityColor"
              :label="props.row.priority"
              class="text-subtitle2 q-pa-xs"
            />
          </q-td>
          <q-td key="businessRisk" :props="props">
            {{ props.row.businessRisk }}
          </q-td>
          <q-td key="description" :props="props">
            {{ props.row.description }}
          </q-td>
          <q-td key="time" :props="props">
            {{ props.row.time }}
          </q-td>
          <q-td key="action" :props="props">
            <q-btn
              outline
              color="primary"
              icon="search"
              label="Расследовать"
              size="sm"
              @click="openIncidentDetails(props.row)"
            />
          </q-td>
        </q-tr>
      </template>
    </q-table>


  </q-card>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import type { QTableProps } from 'quasar';
import { useIncidentsStore, type Incident } from 'stores/incidents-store';

const $q = useQuasar();
const store = useIncidentsStore();
const router = useRouter();

const columns: QTableProps['columns'] = [
  { name: 'priority', label: 'Уровень угрозы', field: 'priority', align: 'left', sortable: true },
  { name: 'businessRisk', label: 'Бизнес-риск', field: 'businessRisk', align: 'left' },
  { name: 'description', label: 'Описание (для владельца)', field: 'description', align: 'left' },
  { name: 'time', label: 'Время обнаружения', field: 'time', align: 'center' },
  { name: 'action', label: 'Действие', field: 'action', align: 'right' },
];

function openIncidentDetails(row: Incident) {
  void router.push(`/incident/${row.id}`);
}
</script>

<style scoped>
/* Добавляем магию плавного выезда слева-направо */
.animated-row {
  animation: slide-in 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}

@keyframes slide-in {
  0% {
    opacity: 0;
    transform: translateX(-30px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
