
USE ideonix;

CREATE TABLE IF NOT EXISTS person_publications (
    publication_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    publication_title VARCHAR(255) NOT NULL,
    publication_type ENUM(
        'article',
        'research_paper',
        'book',
        'journal',
        'other'
    ) DEFAULT 'article',
    publisher VARCHAR(255),
    publication_date DATE,
    publication_url VARCHAR(2048),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_publications_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE
);

CREATE INDEX idx_person_publications_person
ON person_publications(person_id);

SHOW TABLES;

DESCRIBE person_publications;
