
USE ideonix;

CREATE TABLE IF NOT EXISTS person_languages (
    language_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    language_name VARCHAR(100) NOT NULL,
    proficiency_level ENUM(
        'basic',
        'conversational',
        'intermediate',
        'advanced',
        'native'
    ) DEFAULT 'basic',
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_languages_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_person_language (person_id, language_name)
);

SHOW TABLES;

DESCRIBE person_languages;
