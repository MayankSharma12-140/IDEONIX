USE ideonix;

CREATE TABLE IF NOT EXISTS idea_versions (
    version_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    idea_id BIGINT UNSIGNED NOT NULL,
    version_number INT UNSIGNED NOT NULL,
    idea_title VARCHAR(255) NOT NULL,
    idea_text TEXT NOT NULL,
    explanation TEXT,
    category VARCHAR(100),
    changed_by BIGINT UNSIGNED,
    change_note VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_idea_versions_idea
        FOREIGN KEY (idea_id)
        REFERENCES ideas(idea_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_idea_versions_user
        FOREIGN KEY (changed_by)
        REFERENCES users(user_id)
        ON DELETE SET NULL,

    UNIQUE KEY uq_idea_version (idea_id, version_number)
);

SHOW TABLES;

DESCRIBE idea_versions;