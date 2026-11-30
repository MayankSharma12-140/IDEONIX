USE ideonix;

CREATE TABLE IF NOT EXISTS source_fetch_logs (
    fetch_log_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    source_id BIGINT UNSIGNED NOT NULL,
    fetch_status ENUM('success', 'failed', 'pending')
        NOT NULL DEFAULT 'pending',
    response_code SMALLINT UNSIGNED,
    error_message TEXT,
    fetched_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_source_fetch_logs_source
        FOREIGN KEY (source_id)
        REFERENCES sources(source_id)
        ON DELETE CASCADE,

    INDEX idx_source_fetch_status (fetch_status),
    INDEX idx_source_fetch_date (fetched_at)
);

SHOW TABLES;

DESCRIBE source_fetch_logs;