-- ============================================================
-- Portafolio Admin Panel - Migraciones de Base de Datos
-- Ejecutar manualmente en la base de datos contactMe
-- ============================================================

-- Tabla de proyectos
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(500) NOT NULL,
  link VARCHAR(500) DEFAULT '',
  technologies JSON NOT NULL DEFAULT '[]',
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  featured BOOLEAN DEFAULT FALSE,
  category VARCHAR(50) DEFAULT 'Web App',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Migraciones para tablas existentes (ejecutar si la tabla ya existe):
-- ALTER TABLE projects ADD COLUMN featured BOOLEAN DEFAULT FALSE;
-- ALTER TABLE projects ADD COLUMN category VARCHAR(50) DEFAULT 'Web App';

-- Tabla de categorías de skills
CREATE TABLE IF NOT EXISTS skill_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE
);

-- Tabla de skills individuales
CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  icon VARCHAR(255) NOT NULL,
  level ENUM('Advanced', 'Intermediate', 'Beginner') NOT NULL,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (category_id) REFERENCES skill_categories(id) ON DELETE CASCADE
);

-- Tabla de educación
CREATE TABLE IF NOT EXISTS education (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  institution VARCHAR(255) NOT NULL,
  duration VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  certificate_link VARCHAR(500) DEFAULT '',
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE
);

-- Tabla de certificados
CREATE TABLE IF NOT EXISTS certificates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  institution VARCHAR(255) NOT NULL,
  duration VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  link VARCHAR(500) DEFAULT '',
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE
);

-- Tabla de about (contenido del perfil)
CREATE TABLE IF NOT EXISTS about_content (
  id INT AUTO_INCREMENT PRIMARY KEY,
  paragraph_index INT NOT NULL,
  content TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE
);

-- Tabla de admin sessions (para invalidar tokens si es necesario)
CREATE TABLE IF NOT EXISTS admin_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  token_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NOT NULL,
  is_revoked BOOLEAN DEFAULT FALSE
);
