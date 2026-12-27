import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { testPostgresConnection } from './infrastructure/config/postgres';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    const pgOk = await testPostgresConnection();
    res.json({
      status: 'ok',
      service: 'EcoRadar Quito API',
      postgres: pgOk ? 'connected' : 'error',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      service: 'EcoRadar Quito API',
      postgres: 'disconnected',
      detail: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

app.listen(PORT, () => {
  console.log(`EcoRadar Quito Backend corriendo en http://localhost:${PORT}`);
});