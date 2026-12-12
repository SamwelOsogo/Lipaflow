import pg from 'pg';
import { config } from './config.js';

export const pool = new pg.Pool({ connectionString: config.DATABASE_URL });

pool.on('error', (err) => {
  console.error('Unexpected database error', err);
});

export async function checkDatabase(): Promise<void> {
  await pool.query('SELECT 1');
}