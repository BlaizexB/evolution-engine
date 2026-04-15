import { simulateTraffic } from '../simulation/syntheticMetrics';

export async function runSimulationCycle() {
  console.log("🤖 Running Synthetic Simulation...");
  await simulateTraffic();
}
