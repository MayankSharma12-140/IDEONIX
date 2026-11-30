USE ideonix;

CREATE TABLE IF NOT EXISTS segment_translations (
    translation_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    segment_id BIGINT UNSIGNED NOT NULL,
    language_code VARCHAR(10) NOT NULL,
    translated_text TEXT NOT NULL,
    translation_status ENUM('pending', 'completed', 'failed')
        DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_segment_translations_segment
        FOREIGN KEY (segment_id)
        REFERENCES content_segments(segment_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_segment_language (segment_id, language_code)
);

SHOW TABLES;

DESCRIBE segment_translations;