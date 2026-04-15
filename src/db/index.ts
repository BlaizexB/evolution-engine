import { Pool } from 'pg';
import { config } from '../config';

const pool = new Pool({
  connectionString: config.databaseUrl,
});

export const db = {
  query: (text: string, params?: any[]) => pool.query(text, params),

  async insertStore(input: { slug: string; status: string; url?: string; meta: any }): Promise<any> {
    const res = await pool.query(
      `INSERT INTO stores (slug, status, url, meta) VALUES ($1, $2, $3, $4) RETURNING *`,
      [input.slug, input.status, input.url || null, JSON.stringify(input.meta)]
    );
    return res.rows[0];
  },

  async updateStore(id: string, patch: Partial<any>): Promise<any> {
    const res = await pool.query(
      `UPDATE stores SET status = COALESCE($2, status), url = COALESCE($3, url), vercel_url = COALESCE($4, vercel_url), meta = COALESCE($5, meta) WHERE id = $1 RETURNING *`,
      [id, patch.status ?? null, patch.url ?? null, patch.vercel_url ?? null, patch.meta ? JSON.stringify(patch.meta) : null]
    );
    return res.rows[0];
  },

  async insertRun(input: { storeId: string; status: 'success' | 'failed'; error: string | null; }): Promise<void> {
    await pool.query(`INSERT INTO runs (store_id, status, error) VALUES ($1, $2, $3)`, [input.storeId, input.status, input.error]);
  },

  async insertBrand(input: any): Promise<any> {
    const res = await pool.query(
      `INSERT INTO brands (slug, brand_name, tagline, tone_of_voice, color_palette, fingerprint, genome, hero_image_url, logo_url, parent_brand_id, species, meta)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
      [
        input.slug, input.brandName, input.tagline, input.toneOfVoice,
        JSON.stringify(input.colorPalette), input.fingerprint, input.genome,
        input.heroImageUrl ?? null, input.logoUrl ?? null,
        input.parentBrandId ?? null, input.species ?? null, JSON.stringify(input.meta)
      ]
    );
    return res.rows[0];
  },

  async brandFingerprintExists(fingerprint: string): Promise<boolean> {
    const res = await pool.query(`SELECT 1 FROM brands WHERE fingerprint = $1 LIMIT 1`, [fingerprint]);
    return res.rowCount !== null && res.rowCount > 0;
  },

  async getRecentBrandSummaries(limit = 10) {
    const res = await pool.query(`SELECT brand_name, tagline, tone_of_voice, color_palette FROM brands ORDER BY created_at DESC LIMIT $1`, [limit]);
    return res.rows;
  },

  async getRecentStores(limit = 50): Promise<any[]> {
    const res = await pool.query(`SELECT * FROM stores ORDER BY created_at DESC LIMIT $1`, [limit]);
    return res.rows;
  },
};
