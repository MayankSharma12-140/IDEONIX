
USE ideonix;

CREATE TABLE IF NOT EXISTS bookmarks (
    bookmark_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT UNSIGNED NOT NULL,
    idea_id BIGINT UNSIGNED NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY uq_user_idea (user_id, idea_id),

    CONSTRAINT fk_bookmarks_idea
        FOREIGN KEY (idea_id)
        REFERENCES ideas(idea_id)
        ON DELETE CASCADE
);

SHOW TABLES;

DESCRIBE bookmarks;
