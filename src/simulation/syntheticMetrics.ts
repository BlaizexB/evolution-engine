import { recordStoreEvent } from '../db/metrics';
import { db } from '../db/index';

export async function simulateTraffic() {
  const stores = await db.getRecentStores(10);
  for (const store of stores) {
    const views = Math.floor(Math.random() * 50);
    for (let i = 0; i < views; i++) {
      await recordStoreEvent(store.id, 'view');
      if (Math.random() > 0.9) await recordStoreEvent(store.id, 'click');
      if (Math.random() > 0.98) await recordStoreEvent(store.id, 'sale', 49.99);
    }
  }
}
