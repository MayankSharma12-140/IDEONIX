USE ideonix;

CREATE TABLE IF NOT EXISTS person_achievements (
    achievement_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    achievement_title VARCHAR(255) NOT NULL,
    organization VARCHAR(255),
    description TEXT,
    achievement_date DATE,
    certificate_url VARCHAR(2048),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_achievements_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE
);

SHOW TABLES;

DESCRIBE person_achievements;