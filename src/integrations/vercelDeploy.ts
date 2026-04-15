import axios from 'axios';
import { config } from '../config';

export async function deployToVercel(slug: string, branding: any) {
  console.log(`🚀 Deploying ${slug} to Vercel...`);
  
  // This assumes you have a template repo setup
  const response = await axios.post(
    `https://api.vercel.com/v1/projects`,
    {
      name: slug,
      gitRepository: {
        type: 'github',
        repo: `${config.repoOwner}/micro-store-template`,
      },
      env: [
        { key: 'NEXT_PUBLIC_BRAND_DATA', value: JSON.stringify(branding) }
      ]
    },
    { headers: { Authorization: `Bearer ${config.vercelToken}` } }
  );

  return response.data.targets?.production?.url || `https://${slug}.vercel.app`;
}
