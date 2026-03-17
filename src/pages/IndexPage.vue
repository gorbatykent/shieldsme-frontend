<template>
  <q-page padding>
    <div
      class="text-h5 q-mb-md text-weight-bold"
      :class="$q.dark.isActive ? 'text-white' : 'text-grey-9'"
    >
      Сводка бизнес-рисков
    </div>

    <div class="row q-col-gutter-md q-mb-lg">
      <div class="col-12 col-md-4">
        <StatCard title="Доступность сервисов" value="99.8%" colorTheme="green" />
      </div>

      <div class="col-12 col-md-4">
        <StatCard title="Критические угрозы (24ч)" colorTheme="red">
          {{ store.criticalCount }}
        </StatCard>
      </div>

      <div class="col-12 col-md-4">
        <StatCard title="Проверено узлов сети" value="142" colorTheme="blue" />
      </div>
    </div>

    <IncidentsChart />
    <IncidentsTable />

  </q-page>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { useQuasar } from 'quasar';
import { useIncidentsStore } from '../stores/incidents-store';

import StatCard from 'components/dashboard/StatCard.vue';
import IncidentsChart from 'components/dashboard/IncidentsChart.vue';
import IncidentsTable from 'components/dashboard/IncidentsTable.vue';

const $q = useQuasar();
const store = useIncidentsStore();

onMounted(() => {
  store.startSimulation();
});

onUnmounted(() => {
  store.stopSimulation();
});
</script>
