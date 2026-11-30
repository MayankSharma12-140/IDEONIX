USE ideonix;

CREATE TABLE IF NOT EXISTS monitoring_sources (
    monitoring_source_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    platform VARCHAR(100) NOT NULL,
    source_name VARCHAR(255),
    source_url VARCHAR(2048) NOT NULL,
    is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    last_checked_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_monitoring_sources_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_person_monitoring_url
        (person_id, source_url(500)),

    INDEX idx_monitoring_sources_enabled
        (is_enabled)
);

SHOW TABLES;

DESCRIBE monitoring_sources;