import { db } from '../db';
import { fetchTrendingProduct } from '../agents/trendAgent';
import { generateBrandingWithLLM } from '../agents/brandingAgent';
import { generateVisualAssets } from '../agents/visualAgent';
import { deployToVercel } from '../integrations/vercelDeploy';

export async function runEvolutionCycle() {
  const trend = await fetchTrendingProduct();
  const winners = await db.query(`SELECT * FROM brands ORDER BY created_at DESC LIMIT 3`);
  
  for (const item of trend.items) {
    const branding = await generateBrandingWithLLM(trend, { 
      winningPatterns: null, 
      recentBrands: winners.rows 
    });

    const visuals = await generateVisualAssets(branding);
    const fullBrand = { ...branding, ...visuals };

    const store = await db.insertStore({
      slug: `shop-${fullBrand.slug}`,
      status: 'deploying',
      meta: fullBrand
    });

    try {
      const vUrl = await deployToVercel(store.slug, fullBrand);
      await db.updateStore(store.id, { status: 'live', vercel_url: vUrl });
    } catch (e) {
      await db.updateStore(store.id, { status: 'failed' });
    }
  }
}
