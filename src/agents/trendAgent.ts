import { config } from '../config';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

export interface Trend {
  items: Array<any>;
}

export async function fetchTrendingProduct(): Promise<Trend> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0.9,
    messages: [{
      role: 'system',
      content: 'You are a trend forecaster. Return ONLY valid JSON array of 3 trending micro-ecom products for 2026. Each item: name, category, description, priceRange.',
    }],
  });

  try {
    const raw = completion.choices[0]?.message?.content ?? '[]';
    const items = JSON.parse(raw);
    return { items: Array.isArray(items) ? items : [] };
  } catch {
    return {
      items: [
        { name: 'Eco-Friendly Oversized Hoodie', category: 'Apparel', description: 'Sustainable streetwear with hidden pocket tech', priceRange: '$39-59' },
        { name: 'Minimal Ceramic Coffee Set', category: 'Home', description: 'Matte black 4-piece set – perfect for aesthetic kitchens', priceRange: '$45-65' },
        { name: 'Wireless Earbud Case Sleeve', category: 'Tech Accessories', description: 'Shockproof + personalized engraving', priceRange: '$19-29' },
      ],
    };
  }
}
