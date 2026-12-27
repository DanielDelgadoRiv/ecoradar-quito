import { Schema, model, Document } from 'mongoose';

export interface IAuditoriaAnalitica extends Document {
  tipo_evento: 'AUTH' | 'REPORTE' | 'ASIGNACION' | 'IA_VISION' | 'KPI_SNAPSHOT';
  usuario_pg_id?: number;
  rol?: string;
  accion: string;
  detalles: Record<string, unknown>;
  ip?: string;
  creado_en: Date;
}

const AuditoriaAnaliticaSchema = new Schema<IAuditoriaAnalitica>(
  {
    tipo_evento: {
      type: String,
      enum: ['AUTH', 'REPORTE', 'ASIGNACION', 'IA_VISION', 'KPI_SNAPSHOT'],
      required: true,
      index: true,
    },
    usuario_pg_id: { type: Number, index: true },
    rol: { type: String },
    accion: { type: String, required: true },
    detalles: { type: Schema.Types.Mixed, default: {} },
    ip: { type: String },
  },
  {
    collection: 'auditoria_analitica',
    timestamps: { createdAt: 'creado_en', updatedAt: false },
  }
);

export const AuditoriaAnaliticaModel = model<IAuditoriaAnalitica>(
  'AuditoriaAnalitica',
  AuditoriaAnaliticaSchema
);