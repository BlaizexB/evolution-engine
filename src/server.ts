import express from 'express';
import { db } from './db';
import { runEvolutionCycle } from './jobs/evolutionOrchestrator';

export function buildServer() {
  const app = express();
  app.use(express.json());
  app.use(express.static('public'));

  app.get('/api/stores', async (req, res) => {
    try {
      const stores = await db.getRecentStores();
      res.json(stores);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch stores' });
    }
  });

  app.post('/api/evolution/run', async (req, res) => {
    runEvolutionCycle(); // Run in background
    res.json({ status: 'started' });
  });

  return app;
}
