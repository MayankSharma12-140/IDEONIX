USE ideonix;

CREATE TABLE IF NOT EXISTS idea_translations (
    translation_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    idea_id BIGINT UNSIGNED NOT NULL,
    language_code VARCHAR(10) NOT NULL,
    translated_title VARCHAR(255) NOT NULL,
    translated_text TEXT NOT NULL,
    translated_explanation TEXT,
    translation_status ENUM('pending', 'completed', 'failed')
        DEFAULT 'completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_idea_translations_idea
        FOREIGN KEY (idea_id)
        REFERENCES ideas(idea_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_idea_language (idea_id, language_code)
);

SHOW TABLES;

DESCRIBE idea_translations;