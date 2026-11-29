USE ideonix;

CREATE TABLE IF NOT EXISTS processing_jobs (
    job_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    content_id BIGINT UNSIGNED,
    job_type VARCHAR(100) NOT NULL,
    status ENUM('pending', 'processing', 'completed', 'failed')
        DEFAULT 'pending',
    error_message TEXT,
    started_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_processing_jobs_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_processing_jobs_content
        FOREIGN KEY (content_id)
        REFERENCES contents(content_id)
        ON DELETE SET NULL
);

SHOW TABLES;

DESCRIBE processing_jobs;