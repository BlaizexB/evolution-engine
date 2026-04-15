import { db } from './index';

export async function getGlobalStats() {
  const res = await db.query(`
    SELECT 
      COUNT(DISTINCT stores.id) as total_stores,
      COUNT(events.id) as total_events,
      SUM(CASE WHEN event_type = 'sale' THEN 1 ELSE 0 END) as total_sales
    FROM stores
    LEFT JOIN events ON stores.id = events.store_id
  `);
  return res.rows[0];
}
