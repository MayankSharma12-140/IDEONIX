
USE ideonix;

CREATE TABLE IF NOT EXISTS user_search_history (
    search_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT UNSIGNED NOT NULL,

    search_query VARCHAR(500) NOT NULL,

    search_type ENUM(
        'all',
        'persons',
        'content',
        'ideas',
        'topics'
    ) DEFAULT 'all',

    results_count INT UNSIGNED DEFAULT 0,

    searched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_user_search_history_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    INDEX idx_search_history_user_date (
        user_id,
        searched_at
    ),

    INDEX idx_search_history_type (
        search_type
    )
);

DESCRIBE user_search_history;

SHOW TABLES LIKE 'user_search_history';
