USE ideonix;

CREATE TABLE IF NOT EXISTS person_profile_stats (
    stats_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    total_views BIGINT UNSIGNED DEFAULT 0,
    total_followers BIGINT UNSIGNED DEFAULT 0,
    total_content BIGINT UNSIGNED DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_profile_stats_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_person_profile_stats (person_id)
);

SHOW TABLES;

DESCRIBE person_profile_stats;