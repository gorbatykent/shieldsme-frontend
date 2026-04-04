import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { useIncidentsStore } from './incidents-store';

export interface Asset {
  id: string;
  ip: string;
  mac: string;
  hostname: string;
  os: string;
  status: 'Защищен' | 'Уязвим' | 'Изолирован';
  lastSeen: string;
}

export const useAssetsStore = defineStore('assets', () => {
  const storedIsolated = localStorage.getItem('isolated_assets');
  const initialIsolated = new Set<string>(storedIsolated ? JSON.parse(storedIsolated) : []);

  const initialAssets: Asset[] = [];
  initialIsolated.forEach((ip) => {
    initialAssets.push({
      id: `node-${ip.replace(/\./g, '-')}`,
      ip: ip,
      mac: 'Н/Д',
      hostname: `Node-${ip.replace(/\./g, '-')}`,
      os: 'Неизвестно',
      status: 'Изолирован',
      lastSeen: 'С момента изоляции',
    });
  });

  const assets = ref<Asset[]>(initialAssets);
  const isolatedIPs = ref<Set<string>>(initialIsolated);

  const incidentsStore = useIncidentsStore();

  watch(
    () => incidentsStore.incidents,
    (newIncidents) => {
      newIncidents.forEach((inc) => {
        if (!inc.ip) return;
        const existing = assets.value.find((a) => a.ip === inc.ip);
        if (existing) {
          existing.lastSeen = inc.time;
          // Убедимся, что статус изолированного сохраняется даже если узел уже был в памяти
          if (isolatedIPs.value.has(inc.ip)) existing.status = 'Изолирован';
        } else {
          assets.value.push({
            id: `node-${inc.id}`,
            ip: inc.ip,
            mac: 'Н/Д',
            hostname: `Node-${inc.ip.replace(/\./g, '-')}`,
            os: 'Неизвестно',
            status: isolatedIPs.value.has(inc.ip) ? 'Изолирован' : 'Уязвим',
            lastSeen: inc.time,
          });
        }
      });
    },
    { deep: true, immediate: true },
  );

  function isolateAsset(ip: string) {
    isolatedIPs.value.add(ip);
    localStorage.setItem('isolated_assets', JSON.stringify(Array.from(isolatedIPs.value)));
    const asset = assets.value.find((a) => a.ip === ip);
    if (asset) {
      asset.status = 'Изолирован';
    }
  }

  function unblockAsset(ip: string) {
    isolatedIPs.value.delete(ip);
    localStorage.setItem('isolated_assets', JSON.stringify(Array.from(isolatedIPs.value)));
    const asset = assets.value.find((a) => a.ip === ip);
    if (asset) {
      asset.status = 'Защищен'; // Или 'Уязвим', если хотите
    }
  }

  return {
    assets,
    isolateAsset,
    unblockAsset,
  };
});
