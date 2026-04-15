import OpenAI from 'openai';
import { config } from '../config';
import { Trend } from './trendAgent';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

const SYSTEM_PROMPT = `
You are a brand strategist optimizing micro-brands for conversion.

You will be given:
- Fitness-weighted winning patterns
- Recently used brands (avoid repetition)
- Trending products

Your job:
- Create a NEW brand that is DISTINCT from recent brands
- BUT biased toward the winning patterns

Rules:
- Do NOT copy any brand exactly
- Use patterns as inspiration, not templates
- Output valid JSON only
`;

export async function generateBrandingWithLLM(
  trend: Trend,
  ctx: { winningPatterns: any | null; recentBrands: any[] },
): Promise<any> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: JSON.stringify({ trend, ctx }) }
    ],
    response_format: { type: 'json_object' }
  });

  return JSON.parse(completion.choices[0].message?.content ?? '{}');
}
