export function mutateGenome(parentGenome: string, mutationRate = 0.1): string {
  const genome = JSON.parse(parentGenome);
  
  // Randomly tweak values
  if (Math.random() < mutationRate) {
    genome.weights.conversionBias += (Math.random() - 0.5) * 0.1;
  }
  
  // Add a "mutation fingerprint"
  genome.generation = (genome.generation || 0) + 1;
  return JSON.stringify(genome);
}

export function generateFingerprint(branding: any): string {
  return Buffer.from(`${branding.brandName}-${branding.tagline}`).toString('base64').substring(0, 12);
}
