<template>
  <q-card flat bordered class="q-mb-lg" :class="$q.dark.isActive ? 'bg-grey-10' : ''">
    <q-card-section>
      <div class="text-h6" :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
        Динамика инцидентов (за 24 часа)
      </div>
    </q-card-section>
    <q-card-section>
      <div style="height: 250px">
        <Bar :data="chartData" :options="chartOptions" />
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useQuasar } from 'quasar';
import { Bar } from 'vue-chartjs';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const $q = useQuasar();

const chartData = {
  labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
  datasets: [
    {
      label: 'Количество угроз',
      backgroundColor: '#ef4444',
      data: [1, 0, 3, 8, 2, 5],
      borderRadius: 4,
    },
  ],
};

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: {
      ticks: { color: $q.dark.isActive ? '#9e9e9e' : '#757575' },
      grid: { color: $q.dark.isActive ? '#333333' : '#e0e0e0' },
    },
    y: {
      ticks: { color: $q.dark.isActive ? '#9e9e9e' : '#757575' },
      grid: { color: $q.dark.isActive ? '#333333' : '#e0e0e0' },
    },
  },
}));
</script>
