USE ideonix;

CREATE TABLE IF NOT EXISTS person_monitoring (
    monitoring_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    check_frequency_hours INT UNSIGNED NOT NULL DEFAULT 24,
    last_checked_at DATETIME,
    next_check_at DATETIME,
    monitoring_status ENUM(
        'active',
        'paused',
        'error'
    ) NOT NULL DEFAULT 'active',
    last_error TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_monitoring_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_person_monitoring (person_id),
    INDEX idx_monitoring_schedule (monitoring_status, next_check_at)
);

SHOW TABLES;

DESCRIBE person_monitoring;