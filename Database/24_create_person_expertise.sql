USE ideonix;

CREATE TABLE IF NOT EXISTS person_expertise (
    expertise_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    expertise_title VARCHAR(255) NOT NULL,
    description TEXT,
    experience_years DECIMAL(4,1),
    proficiency_level ENUM('beginner', 'intermediate', 'advanced', 'expert')
        DEFAULT 'intermediate',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_expertise_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE
);

SHOW TABLES;

DESCRIBE person_expertise;