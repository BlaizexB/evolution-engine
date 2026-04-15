import OpenAI from 'openai';
import { config } from '../config';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

export async function summarizeWinningPatterns(winners: any[]) {
  if (!winners.length) return null;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `
You are an analyst. Summarize patterns that correlate with high conversion.
Return JSON with keys:
- tonePatterns
- palettePatterns
- taglinePatterns
- ctaPatterns
- emotionalPatterns
- layoutPatterns
- pricePatterns
        `,
      },
      {
        role: 'user',
        content: JSON.stringify(winners, null, 2),
      },
    ],
  });

  return JSON.parse(completion.choices[0].message?.content ?? '{}');
}
