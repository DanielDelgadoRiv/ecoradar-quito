import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecoradar_quito';

export async function connectMongoDB(): Promise<void> {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB conectado correctamente (ecoradar_quito)');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error);
    throw error;
  }
}

export function isMongoConnected(): boolean {
  return mongoose.connection.readyState === 1;
}