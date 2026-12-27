import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { testPostgresConnection } from './infrastructure/config/postgres';
import { connectMongoDB, isMongoConnected } from './infrastructure/config/mongodb';
import { EvidenciaIAModel } from './infrastructure/adapters/outbound/mongodb/EvidenciaIAModel';
import { AuditoriaAnaliticaModel } from './infrastructure/adapters/outbound/mongodb/AuditoriaAnaliticaModel';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    const pgOk = await testPostgresConnection();
    const mongoOk = isMongoConnected();

    res.json({
      status: pgOk && mongoOk ? 'ok' : 'degraded',
      service: 'EcoRadar Quito API',
      postgres: pgOk ? 'connected' : 'error',
      mongodb: mongoOk ? 'connected' : 'disconnected',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      service: 'EcoRadar Quito API',
      detail: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

async function bootstrap() {
  await connectMongoDB();
  // Crea las colecciones y garantiza el índice 2dsphere desde el inicio
  await Promise.all([
    EvidenciaIAModel.createIndexes(),
    AuditoriaAnaliticaModel.createIndexes(),
  ]);

  app.listen(PORT, () => {
    console.log(`EcoRadar Quito Backend corriendo en http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error('Fallo al iniciar el servidor:', err);
  process.exit(1);
});