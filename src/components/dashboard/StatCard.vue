<template>
  <q-card :class="computedClass" bordered flat>
    <q-card-section>
      <div class="text-overline text-uppercase text-weight-bold">{{ title }}</div>
      <div class="text-h3 text-weight-bold">
        <slot>{{ value }}</slot>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useQuasar } from 'quasar';

const props = defineProps<{
  title: string;
  value?: string | number;
  colorTheme: 'green' | 'red' | 'blue';
}>();

const $q = useQuasar();

const computedClass = computed(() => {
  if ($q.dark.isActive) {
    if (props.colorTheme === 'green') return 'bg-grey-10 text-green-4';
    if (props.colorTheme === 'red') return 'bg-grey-10 text-red-4';
    if (props.colorTheme === 'blue') return 'bg-grey-10 text-light-blue-4';
  } else {
    if (props.colorTheme === 'green') return 'bg-green-1 text-green-9';
    if (props.colorTheme === 'red') return 'bg-red-1 text-red-9';
    if (props.colorTheme === 'blue') return 'bg-blue-1 text-blue-9';
  }
  return '';
});
</script>
