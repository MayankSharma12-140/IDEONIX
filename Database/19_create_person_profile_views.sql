USE ideonix;

CREATE TABLE IF NOT EXISTS person_profile_views (
    view_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NULL,
    viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_profile_views_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_person_profile_views_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE SET NULL
);

CREATE INDEX idx_person_profile_views_person
ON person_profile_views(person_id);

SHOW TABLES;

DESCRIBE person_profile_views;