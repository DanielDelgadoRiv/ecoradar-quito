-- Roles obligatorios (RBAC)
INSERT INTO roles (nombre, descripcion) VALUES
    ('CIUDADANO', 'Reporta puntos críticos de residuos reciclables'),
    ('RECICLADOR', 'Reclama y completa retiros de residuos'),
    ('ADMIN', 'Gestiona catálogos maestros, usuarios y analítica')
ON CONFLICT (nombre) DO NOTHING;

-- Parroquias representativas de Quito
INSERT INTO parroquias (nombre, zona) VALUES
    ('Iñaquito', 'Norte'),
    ('La Carolina', 'Norte'),
    ('Cotocollao', 'Norte'),
    ('Kennedy', 'Norte'),
    ('Mariscal Sucre', 'Centro'),
    ('Centro Histórico', 'Centro'),
    ('Belisario Quevedo', 'Centro'),
    ('Chimbacalle', 'Sur'),
    ('Quitumbe', 'Sur'),
    ('Solanda', 'Sur'),
    ('Cumbayá', 'Valles'),
    ('Tumbaco', 'Valles')
ON CONFLICT (nombre) DO NOTHING;