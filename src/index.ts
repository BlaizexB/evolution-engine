import { buildServer } from './server';
import { startScheduler } from './jobs/scheduler';
import { config } from './config';

const server = buildServer();

server.listen(config.port, () => {
  console.log(`🚀 Engine live at http://localhost:${config.port}`);
  startScheduler();
});
