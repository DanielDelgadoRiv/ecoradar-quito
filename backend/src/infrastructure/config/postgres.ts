import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

export const pgPool = new Pool({
  host: process.env.PG_HOST || 'localhost',
  port: Number(process.env.PG_PORT) || 5432,
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE || 'ecoradar_quito',
});

export async function testPostgresConnection(): Promise<boolean> {
  const result = await pgPool.query('SELECT NOW() AS server_time');
  return Boolean(result.rows[0]?.server_time);
}