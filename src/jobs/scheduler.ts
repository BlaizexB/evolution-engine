import { runEvolutionCycle } from './evolutionOrchestrator';

export function startScheduler() {
  console.log("⏰ Scheduler started: Evolution cycle every 30 mins.");
  setInterval(async () => {
    try {
      await runEvolutionCycle();
    } catch (e) {
      console.error("Scheduler Error", e);
    }
  }, 1000 * 60 * 30);
}
