
USE ideonix;

CREATE TABLE IF NOT EXISTS person_awards (
    award_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    award_name VARCHAR(255) NOT NULL,
    issuing_organization VARCHAR(255),
    award_date DATE,
    award_url VARCHAR(2048),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_awards_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE
);

CREATE INDEX idx_person_awards_person
ON person_awards(person_id);

SHOW TABLES;

DESCRIBE person_awards;
