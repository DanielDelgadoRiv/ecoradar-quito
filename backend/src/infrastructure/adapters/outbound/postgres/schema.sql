-- ============================================================
-- EcoRadar Quito - Esquema Relacional PostgreSQL (T-03)
-- ============================================================

-- 1. ROLES (RBAC: CIUDADANO, RECICLADOR, ADMIN)
CREATE TABLE IF NOT EXISTS roles (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(30) UNIQUE NOT NULL,
    descripcion VARCHAR(150)
);

-- 2. USUARIOS
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    rol_id INT NOT NULL REFERENCES roles(id),
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. PARROQUIAS (Catálogo territorial de Quito)
CREATE TABLE IF NOT EXISTS parroquias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) UNIQUE NOT NULL,
    zona VARCHAR(50) NOT NULL, -- Norte, Centro, Sur, Valles
    activa BOOLEAN DEFAULT TRUE
);

-- 4. CENTROS DE ACOPIO
CREATE TABLE IF NOT EXISTS centros_acopio (
    id SERIAL PRIMARY KEY,
    parroquia_id INT NOT NULL REFERENCES parroquias(id),
    nombre VARCHAR(120) NOT NULL,
    direccion VARCHAR(200) NOT NULL,
    latitud DECIMAL(10, 7) NOT NULL,
    longitud DECIMAL(10, 7) NOT NULL,
    horario VARCHAR(100),
    activo BOOLEAN DEFAULT TRUE
);

-- 5. REPORTES DE RECOLECCIÓN (Enlazado a MongoDB vía evidencia_mongo_id)
CREATE TABLE IF NOT EXISTS reportes_recoleccion (
    id SERIAL PRIMARY KEY,
    ciudadano_id INT NOT NULL REFERENCES usuarios(id),
    parroquia_id INT NOT NULL REFERENCES parroquias(id),
    tipo_residuo VARCHAR(40) NOT NULL CHECK (
        tipo_residuo IN ('plastico', 'carton', 'vidrio', 'metal', 'organico', 'mixto')
    ),
    descripcion TEXT,
    latitud DECIMAL(10, 7) NOT NULL,
    longitud DECIMAL(10, 7) NOT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE' CHECK (
        estado IN ('PENDIENTE', 'ASIGNADO', 'EN_CAMINO', 'COMPLETADO')
    ),
    prioridad VARCHAR(15) NOT NULL DEFAULT 'MEDIA' CHECK (
        prioridad IN ('BAJA', 'MEDIA', 'ALTA')
    ),
    peso_estimado_kg DECIMAL(8, 2) DEFAULT 0,
    co2_evitado_kg DECIMAL(8, 2) DEFAULT 0,
    evidencia_mongo_id VARCHAR(64), -- Referencia a evidencias_ia en MongoDB
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. ASIGNACIONES DE RETIRO (Concurrencia: 1 asignación activa por reporte)
CREATE TABLE IF NOT EXISTS asignaciones_retiro (
    id SERIAL PRIMARY KEY,
    reporte_id INT UNIQUE NOT NULL REFERENCES reportes_recoleccion(id) ON DELETE CASCADE,
    reciclador_id INT NOT NULL REFERENCES usuarios(id),
    centro_acopio_id INT REFERENCES centros_acopio(id),
    asignado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completado_en TIMESTAMP,
    peso_real_kg DECIMAL(8, 2),
    observaciones TEXT
);

-- Índices para consultas frecuentes y Dashboard de KPIs
CREATE INDEX IF NOT EXISTS idx_reportes_estado ON reportes_recoleccion(estado);
CREATE INDEX IF NOT EXISTS idx_reportes_parroquia ON reportes_recoleccion(parroquia_id);
CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);