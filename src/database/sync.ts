import { synchronize } from '@nozbe/watermelondb/sync';
import { database } from './index';

const SYNC_API_URL = 'http://10.0.2.2:3000/purchase/api/v1/sync';

export async function syncData() {
  console.log('Iniciando sincronización...');

  await synchronize({
    database,
    pullChanges: async ({ lastPulledAt }) => {
      console.log(`Pidiendo cambios desde: ${lastPulledAt || 'El inicio de los tiempos'}`);

      const response = await fetch(`${SYNC_API_URL}/pull?lastPulledAt=${lastPulledAt || 0}`);

      if (!response.ok) {
        throw new Error('Error en el backend durante el PULL');
      }

      const { changes, timestamp } = await response.json();
      return { changes, timestamp };
    },

    pushChanges: async ({ changes, lastPulledAt }) => {
      console.log('Enviando cambios locales al servidor...');

      const response = await fetch(`${SYNC_API_URL}/push`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ changes, lastPulledAt }),
      });

      if (!response.ok) {
        throw new Error('Error en el backend durante el PUSH');
      }
    },

    migrationsEnabledAtVersion: 1,
  });

  console.log('¡Sincronización exitosa!');
}
