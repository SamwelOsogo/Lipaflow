import { createApp } from './app.js';
import { config } from './config.js';
import { checkDatabase, pool } from './db.js';

const app = createApp({checkDatabase});

const server = app.listen(config.PORT, () => {
  console.log(`LipaFlow API listening on http://localhost:${config.PORT}`);
});

function shutdown(signal: string) {
  console.log(`${signal} received, shutting down`);
  server.close(() => {
    void pool.end().finally(() => process.exit(0));
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));