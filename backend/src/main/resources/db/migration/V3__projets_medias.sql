CREATE TABLE media (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  storage_key VARCHAR(255) NOT NULL UNIQUE,
  mime_type VARCHAR(100) NOT NULL,
  size_bytes BIGINT NOT NULL,
  alt_text VARCHAR(255) NOT NULL,
  created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
);

CREATE TABLE project (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  title VARCHAR(190) NOT NULL,
  summary VARCHAR(500),
  context TEXT,
  role_description TEXT,
  description TEXT,
  category VARCHAR(80),
  main_media_id BIGINT,
  project_date DATE,
  demo_url VARCHAR(500),
  github_url VARCHAR(500),
  status VARCHAR(10) NOT NULL DEFAULT 'DRAFT',
  display_order INT NOT NULL DEFAULT 0,
  CONSTRAINT chk_project_status CHECK (status IN ('DRAFT','PUBLISHED','ARCHIVED')),
  created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX idx_project_status (status, display_order),
  FOREIGN KEY (main_media_id) REFERENCES media(id) ON DELETE SET NULL
);

CREATE TABLE technology (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE project_technology (
  project_id BIGINT NOT NULL,
  technology_id BIGINT NOT NULL,
  PRIMARY KEY (project_id, technology_id),
  FOREIGN KEY (project_id) REFERENCES project(id) ON DELETE CASCADE,
  FOREIGN KEY (technology_id) REFERENCES technology(id) ON DELETE CASCADE
);

CREATE TABLE project_image (
  project_id BIGINT NOT NULL,
  media_id BIGINT NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (project_id, media_id),
  FOREIGN KEY (project_id) REFERENCES project(id) ON DELETE CASCADE,
  FOREIGN KEY (media_id) REFERENCES media(id) ON DELETE CASCADE
);