
USE ideonix;

CREATE TABLE IF NOT EXISTS person_experiences (
    experience_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    job_title VARCHAR(255) NOT NULL,
    employment_type ENUM(
        'full_time',
        'part_time',
        'internship',
        'freelance',
        'contract',
        'other'
    ) DEFAULT 'full_time',
    location VARCHAR(255),
    start_date DATE,
    end_date DATE,
    is_current TINYINT(1) DEFAULT 0,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_experiences_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE
);

CREATE INDEX idx_person_experiences_person
ON person_experiences(person_id);

SHOW TABLES;

DESCRIBE person_experiences;
