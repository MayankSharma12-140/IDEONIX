
USE ideonix;

CREATE TABLE IF NOT EXISTS person_social_links (
    social_link_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    platform VARCHAR(100) NOT NULL,
    profile_url VARCHAR(2048) NOT NULL,
    username VARCHAR(255),
    is_verified TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_social_links_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_person_social_platform (person_id, platform)
);

CREATE INDEX idx_person_social_links_person
ON person_social_links(person_id);

SHOW TABLES;

DESCRIBE person_social_links;
