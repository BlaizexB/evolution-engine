import OpenAI from 'openai';
import { config } from '../config';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

export async function generateVisualAssets(branding: any) {
  console.log(`🎨 Generating visuals for: ${branding.brandName}`);
  
  const logoPrompt = `Minimalist modern logo for a brand called "${branding.brandName}". Style: ${branding.toneOfVoice}. Colors: ${branding.colorPalette.primary}, ${branding.colorPalette.secondary}. White background.`;
  const heroPrompt = `High-quality lifestyle product photography for ${branding.brandName}. ${branding.tagline}. Aesthetic: ${branding.toneOfVoice}. 16:9 aspect ratio.`;

  try {
    const [logoRes, heroRes] = await Promise.all([
      openai.images.generate({ model: "dall-e-3", prompt: logoPrompt, n: 1, size: "1024x1024" }),
      openai.images.generate({ model: "dall-e-3", prompt: heroPrompt, n: 1, size: "1024x1024" })
    ]);

    return {
      logoUrl: logoRes.data[0].url,
      heroImageUrl: heroRes.data[0].url
    };
  } catch (e) {
    console.error("Visual Generation Failed", e);
    return { logoUrl: null, heroImageUrl: null };
  }
}
