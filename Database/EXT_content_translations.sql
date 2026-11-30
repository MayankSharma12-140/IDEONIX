USE ideonix;

CREATE TABLE IF NOT EXISTS content_translations (
    translation_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content_id BIGINT UNSIGNED NOT NULL,
    language_code VARCHAR(10) NOT NULL,
    translated_title VARCHAR(255),
    translated_description TEXT,
    translated_transcript LONGTEXT,
    translation_status ENUM('pending', 'completed', 'failed')
        DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_content_translations_content
        FOREIGN KEY (content_id)
        REFERENCES contents(content_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_content_language (content_id, language_code)
);

SHOW TABLES;

DESCRIBE content_translations;