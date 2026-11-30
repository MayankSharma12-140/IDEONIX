
USE ideonix;

CREATE TABLE IF NOT EXISTS person_projects (
    project_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    project_name VARCHAR(255) NOT NULL,
    project_description TEXT,
    project_url VARCHAR(2048),
    technologies TEXT,
    start_date DATE,
    end_date DATE,
    is_current TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_projects_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE
);

CREATE INDEX idx_person_projects_person
ON person_projects(person_id);

SHOW TABLES;

DESCRIBE person_projects;
