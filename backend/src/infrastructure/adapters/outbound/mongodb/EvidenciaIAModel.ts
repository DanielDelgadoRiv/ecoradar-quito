import { Schema, model, Document } from 'mongoose';

export interface IEtiquetaIA {
  categoria: 'plastico' | 'carton' | 'vidrio' | 'metal' | 'organico' | 'mixto';
  confianza: number;
}

export interface IEvidenciaIA extends Document {
  reporte_pg_id: number;
  imagen_url: string;
  ubicacion: {
    type: 'Point';
    coordinates: [number, number]; // [longitud, latitud]
  };
  clasificacion_ia: {
    modelo: string;
    etiquetas: IEtiquetaIA[];
    es_mixto: boolean;
    recomendacion: string;
    procesado_en: Date;
  };
  creado_en: Date;
}

const EvidenciaIASchema = new Schema<IEvidenciaIA>(
  {
    reporte_pg_id: { type: Number, required: true, index: true },
    imagen_url: { type: String, required: true },
    ubicacion: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitud, latitud] - estándar GeoJSON
        required: true,
      },
    },
    clasificacion_ia: {
      modelo: { type: String, default: 'gemini-2.5-flash' },
      etiquetas: [
        {
          categoria: {
            type: String,
            enum: ['plastico', 'carton', 'vidrio', 'metal', 'organico', 'mixto'],
            required: true,
          },
          confianza: { type: Number, min: 0, max: 1, required: true },
        },
      ],
      es_mixto: { type: Boolean, default: false },
      recomendacion: { type: String, default: '' },
      procesado_en: { type: Date, default: Date.now },
    },
  },
  {
    collection: 'evidencias_ia',
    timestamps: { createdAt: 'creado_en', updatedAt: false },
  }
);

// Índice geoespacial obligatorio para mapas y consultas de cercanía
EvidenciaIASchema.index({ ubicacion: '2dsphere' });

export const EvidenciaIAModel = model<IEvidenciaIA>('EvidenciaIA', EvidenciaIASchema);