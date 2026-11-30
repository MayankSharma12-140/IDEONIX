
USE ideonix;

CREATE TABLE IF NOT EXISTS person_interests (
    interest_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    interest_name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_interests_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_person_interest (person_id, interest_name)
);

CREATE INDEX idx_person_interests_person
ON person_interests(person_id);

SHOW TABLES;

DESCRIBE person_interests;
