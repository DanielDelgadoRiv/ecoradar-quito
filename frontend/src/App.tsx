import { useEffect, useState } from 'react';

interface HealthStatus {
  status: string;
  service: string;
  postgres: string;
  mongodb: string;
}

export default function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
    fetch(`${apiUrl}/health`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: HealthStatus) => setHealth(data))
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <h1 className="text-2xl font-bold text-emerald-400">EcoRadar Quito</h1>
        <p className="text-sm text-slate-400 mt-1">
          Verificación de arquitectura MERN + PostgreSQL (Sprint 1)
        </p>

        <div className="mt-6 space-y-3 text-sm">
          {error && (
            <div className="rounded-lg bg-red-950/60 border border-red-800 p-3 text-red-300">
              Error conectando al backend: {error}
            </div>
          )}

          {!health && !error && (
            <p className="text-slate-400">Consultando estado del servidor...</p>
          )}

          {health && (
            <>
              <div className="flex justify-between rounded-lg bg-slate-800/70 px-4 py-2.5">
                <span className="text-slate-300">API Backend</span>
                <span className="font-semibold text-emerald-400">{health.status}</span>
              </div>
              <div className="flex justify-between rounded-lg bg-slate-800/70 px-4 py-2.5">
                <span className="text-slate-300">PostgreSQL</span>
                <span className="font-semibold text-emerald-400">{health.postgres}</span>
              </div>
              <div className="flex justify-between rounded-lg bg-slate-800/70 px-4 py-2.5">
                <span className="text-slate-300">MongoDB (2dsphere)</span>
                <span className="font-semibold text-emerald-400">{health.mongodb}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
