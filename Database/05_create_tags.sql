
USE ideonix;

CREATE TABLE IF NOT EXISTS tags (
    tag_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    tag_name VARCHAR(100) NOT NULL UNIQUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS content_tags (
    content_id BIGINT UNSIGNED NOT NULL,
    tag_id BIGINT UNSIGNED NOT NULL,

    PRIMARY KEY (content_id, tag_id),

    CONSTRAINT fk_content_tags_content
        FOREIGN KEY (content_id)
        REFERENCES contents(content_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_content_tags_tag
        FOREIGN KEY (tag_id)
        REFERENCES tags(tag_id)
        ON DELETE CASCADE
);

SHOW TABLES;

DESCRIBE tags;
DESCRIBE content_tags;
