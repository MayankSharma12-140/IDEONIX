USE ideonix;

CREATE TABLE IF NOT EXISTS content_quality_checks (
    check_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content_id BIGINT UNSIGNED NOT NULL,
    check_type VARCHAR(100) NOT NULL,
    check_status ENUM(
        'passed',
        'failed',
        'warning'
    ) NOT NULL,
    check_message TEXT,
    checked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_content_quality_content
        FOREIGN KEY (content_id)
        REFERENCES contents(content_id)
        ON DELETE CASCADE,

    INDEX idx_quality_content (content_id),
    INDEX idx_quality_status (check_status),
    INDEX idx_quality_type (check_type)
);

SHOW TABLES;

DESCRIBE content_quality_checks;