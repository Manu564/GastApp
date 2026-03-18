-- ============================================================
-- Base de Datos: App de Gestión de Gastos
-- Gestor: SQLite
-- Descripción: Schema completo con todas las tablas
-- ============================================================

PRAGMA foreign_keys = ON;

-- ------------------------------------------------------------
-- Tabla: usuarios
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario      INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre          VARCHAR(100)  NOT NULL,
    email           VARCHAR(150)  NOT NULL UNIQUE,
    contrasena      VARCHAR(255)  NOT NULL,
    fecha_registro  DATETIME      NOT NULL DEFAULT (datetime('now')),
    estado          BOOLEAN       NOT NULL DEFAULT 1
);

-- ------------------------------------------------------------
-- Tabla: categorias
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categorias (
    id_categoria    INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre          VARCHAR(100)  NOT NULL,
    descripcion     VARCHAR(255)
);

-- ------------------------------------------------------------
-- Tabla: gastos
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS gastos (
    id_gasto        INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario      INTEGER       NOT NULL,
    id_categoria    INTEGER       NOT NULL,
    monto           DECIMAL(10,2) NOT NULL,
    descripcion     VARCHAR(255),
    fecha           DATE          NOT NULL,
    fecha_registro  DATETIME      NOT NULL DEFAULT (datetime('now')),

    FOREIGN KEY (id_usuario)   REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);

-- ------------------------------------------------------------
-- Tabla: ingresos
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ingresos (
    id_ingreso      INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario      INTEGER       NOT NULL,
    id_categoria    INTEGER       NOT NULL,
    monto           DECIMAL(10,2) NOT NULL,
    descripcion     VARCHAR(255),
    fecha           DATE          NOT NULL,
    fecha_registro  DATETIME      NOT NULL DEFAULT (datetime('now')),

    FOREIGN KEY (id_usuario)   REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);

-- ------------------------------------------------------------
-- Datos iniciales: categorias de ejemplo
-- ------------------------------------------------------------
INSERT OR IGNORE INTO categorias (nombre, descripcion) VALUES
    ('Alimentación',   'Comida, supermercado, restaurantes'),
    ('Transporte',     'Bus, taxi, gasolina'),
    ('Salud',          'Medicamentos, consultas médicas'),
    ('Entretenimiento','Cine, suscripciones, salidas'),
    ('Servicios',      'Luz, agua, internet, teléfono'),
    ('Salario',        'Ingreso mensual por trabajo'),
    ('Freelance',      'Ingresos por trabajos independientes'),
    ('Otros',          'Otros ingresos o gastos');