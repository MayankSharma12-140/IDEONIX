USE ideonix;

CREATE TABLE IF NOT EXISTS content_duplicates (
    duplicate_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content_id_1 BIGINT UNSIGNED NOT NULL,
    content_id_2 BIGINT UNSIGNED NOT NULL,
    similarity_score DECIMAL(5,2),
    detection_method VARCHAR(100),
    review_status ENUM(
        'pending',
        'confirmed',
        'rejected'
    ) NOT NULL DEFAULT 'pending',
    reviewed_by BIGINT UNSIGNED,
    reviewed_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_content_duplicates_first
        FOREIGN KEY (content_id_1)
        REFERENCES contents(content_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_content_duplicates_second
        FOREIGN KEY (content_id_2)
        REFERENCES contents(content_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_content_duplicates_reviewer
        FOREIGN KEY (reviewed_by)
        REFERENCES users(user_id)
        ON DELETE SET NULL,

    UNIQUE KEY uq_content_duplicate_pair
        (content_id_1, content_id_2),

    INDEX idx_duplicate_review_status (review_status)
);

SHOW TABLES;

DESCRIBE content_duplicates;