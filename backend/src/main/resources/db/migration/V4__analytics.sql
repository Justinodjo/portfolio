-- Aucune IP brute ni donnée de contact dans ces tables.
CREATE TABLE analytics_visitor (
  id CHAR(36) PRIMARY KEY,
  first_seen_at DATETIME(6) NOT NULL,
  last_seen_at DATETIME(6) NOT NULL,
  INDEX idx_visitor_last_seen (last_seen_at)
);

CREATE TABLE analytics_session (
  id CHAR(36) PRIMARY KEY,
  visitor_id CHAR(36) NOT NULL,
  started_at DATETIME(6) NOT NULL,
  ended_at DATETIME(6) NULL,
  device_type VARCHAR(10),
  browser VARCHAR(40),
  os VARCHAR(40),
  language VARCHAR(20),
  timezone VARCHAR(60),
  screen_size VARCHAR(20),
  country CHAR(2),
  referrer VARCHAR(500),
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),
  INDEX idx_session_visitor (visitor_id),
  INDEX idx_session_started (started_at),
  FOREIGN KEY (visitor_id) REFERENCES analytics_visitor(id) ON DELETE CASCADE
);

CREATE TABLE analytics_event (
  id CHAR(36) PRIMARY KEY,
  visitor_id CHAR(36) NOT NULL,
  session_id CHAR(36) NOT NULL,
  project_id BIGINT NULL,
  event_type VARCHAR(30) NOT NULL,
  path VARCHAR(300) NOT NULL,
  title VARCHAR(190),
  target_url VARCHAR(500),
  active_ms INT,
  created_at DATETIME(6) NOT NULL,
  INDEX idx_event_created (created_at),
  INDEX idx_event_visitor (visitor_id),
  INDEX idx_event_session (session_id),
  INDEX idx_event_type (event_type, created_at),
  INDEX idx_event_path (path),
  INDEX idx_event_project (project_id),
  FOREIGN KEY (visitor_id) REFERENCES analytics_visitor(id) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES analytics_session(id) ON DELETE CASCADE,
  FOREIGN KEY (project_id) REFERENCES project(id) ON DELETE SET NULL
);

CREATE TABLE daily_aggregate (
  day DATE NOT NULL,
  metric VARCHAR(40) NOT NULL,
  dimension VARCHAR(190) NOT NULL DEFAULT '',
  total BIGINT NOT NULL,
  PRIMARY KEY (day, metric, dimension)
);

CREATE TABLE consent_record (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  subject_id CHAR(36) NOT NULL,
  analytics_granted BOOLEAN NOT NULL,
  policy_version VARCHAR(20) NOT NULL,
  created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX idx_consent_subject (subject_id)
);