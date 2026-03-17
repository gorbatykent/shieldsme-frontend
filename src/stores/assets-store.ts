import { defineStore } from 'pinia';
import { ref } from 'vue';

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
  const assets = ref<Asset[]>([
    {
      id: 'a1',
      ip: '192.168.1.10',
      mac: '00:1B:44:11:3A:B7',
      hostname: 'SRV-DB-MAIN',
      os: 'Ubuntu 22.04 LTS',
      status: 'Уязвим',
      lastSeen: new Date().toLocaleString('ru-RU'),
    },
    {
      id: 'a2',
      ip: '192.168.1.15',
      mac: '00:1B:44:11:3A:C8',
      hostname: 'SRV-APP-01',
      os: 'Ubuntu 22.04 LTS',
      status: 'Защищен',
      lastSeen: new Date().toLocaleString('ru-RU'),
    },
    {
      id: 'a3',
      ip: '192.168.1.42',
      mac: '00:1B:44:55:6B:D9',
      hostname: 'HR-LAPTOP-12',
      os: 'Windows 11',
      status: 'Защищен',
      lastSeen: new Date(Date.now() - 86400000).toLocaleString('ru-RU'),
    },
    {
      id: 'a4',
      ip: '192.168.1.88',
      mac: '00:1B:44:99:8C:E0',
      hostname: 'UNKNOWN-DEVICE',
      os: 'Unknown',
      status: 'Изолирован',
      lastSeen: new Date(Date.now() - 3600000).toLocaleString('ru-RU'),
    },
  ]);

  function isolateAsset(ip: string) {
    const asset = assets.value.find((a) => a.ip === ip);
    if (asset) {
      asset.status = 'Изолирован';
    }
  }

  function unblockAsset(ip: string) {
    const asset = assets.value.find((a) => a.ip === ip);
    if (asset) {
      asset.status = 'Защищен';
    }
  }

  return {
    assets,
    isolateAsset,
    unblockAsset,
  };
});
