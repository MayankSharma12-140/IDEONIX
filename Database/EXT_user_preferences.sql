
USE ideonix;

CREATE TABLE IF NOT EXISTS user_preferences (
    preference_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,

    theme ENUM('light', 'dark', 'system') DEFAULT 'system',
    language VARCHAR(50) DEFAULT 'English',
    timezone VARCHAR(100) DEFAULT 'Asia/Kolkata',

    email_notifications BOOLEAN DEFAULT TRUE,
    push_notifications BOOLEAN DEFAULT TRUE,
    marketing_notifications BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_user_preferences_user
        UNIQUE (user_id),

    CONSTRAINT fk_user_preferences_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

USE ideonix;

DESCRIBE user_preferences;

SHOW TABLES LIKE 'user_preferences';
