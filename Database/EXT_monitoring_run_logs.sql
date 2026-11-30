USE ideonix;

CREATE TABLE IF NOT EXISTS monitoring_run_logs (
    run_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    workflow_name VARCHAR(150) NOT NULL,
    run_status ENUM(
        'running',
        'completed',
        'failed',
        'partially_completed'
    ) NOT NULL DEFAULT 'running',
    sources_checked INT UNSIGNED DEFAULT 0,
    new_sources_found INT UNSIGNED DEFAULT 0,
    error_message TEXT,
    started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_monitoring_run_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    INDEX idx_monitoring_run_status (run_status),
    INDEX idx_monitoring_run_person_date (person_id, started_at)
);

SHOW TABLES;

DESCRIBE monitoring_run_logs;