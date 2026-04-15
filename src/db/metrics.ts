import { db } from './index';

export async function recordStoreEvent(storeId: string, type: 'view' | 'click' | 'sale', value = 0) {
  await db.query(
    `INSERT INTO events (store_id, event_type, value) VALUES ($1, $2, $3)`,
    [storeId, type, value]
  );
}

export async function computeFitness(storeId: string): Promise<number> {
  const res = await db.query(
    `SELECT event_type, COUNT(*) as count FROM events WHERE store_id = $1 GROUP BY event_type`,
    [storeId]
  );
  
  const stats: any = {};
  res.rows.forEach(r => stats[r.event_type] = parseInt(r.count));
  
  // Fitness Score = (Sales * 10) + (Clicks * 2) + Views
  return (stats.sale || 0) * 10 + (stats.click || 0) * 2 + (stats.view || 0);
}
