USE ideonix;

CREATE TABLE IF NOT EXISTS content_processing_history (
    history_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content_id BIGINT UNSIGNED NOT NULL,
    processing_job_id BIGINT UNSIGNED,
    processing_type ENUM(
        'transcription',
        'summarization',
        'idea_extraction',
        'translation',
        'topic_extraction',
        'other'
    ) NOT NULL,
    model_name VARCHAR(150),
    processing_status ENUM(
        'pending',
        'processing',
        'completed',
        'failed'
    ) NOT NULL DEFAULT 'pending',
    input_tokens INT UNSIGNED,
    output_tokens INT UNSIGNED,
    processing_duration_ms BIGINT UNSIGNED,
    error_message TEXT,
    started_at DATETIME,
    completed_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_processing_history_content
        FOREIGN KEY (content_id)
        REFERENCES contents(content_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_processing_history_job
        FOREIGN KEY (processing_job_id)
        REFERENCES processing_jobs(job_id)
        ON DELETE SET NULL,

    INDEX idx_history_content (content_id),
    INDEX idx_history_status (processing_status),
    INDEX idx_history_type (processing_type)
);

SHOW TABLES;

DESCRIBE content_processing_history;