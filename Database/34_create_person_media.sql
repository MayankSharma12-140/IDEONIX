
USE ideonix;

CREATE TABLE IF NOT EXISTS person_media (
    media_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    media_type ENUM(
        'image',
        'video',
        'audio',
        'document',
        'other'
    ) DEFAULT 'image',
    media_title VARCHAR(255),
    media_url VARCHAR(2048) NOT NULL,
    thumbnail_url VARCHAR(2048),
    description TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_media_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE
);

CREATE INDEX idx_person_media_person
ON person_media(person_id);

SHOW TABLES;

DESCRIBE person_media;
