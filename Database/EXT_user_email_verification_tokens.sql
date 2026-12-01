USE ideonix;

CREATE TABLE IF NOT EXISTS user_email_verification_tokens (
    verification_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    token_hash VARCHAR(255) NOT NULL UNIQUE,
    expires_at DATETIME NOT NULL,
    verified_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_email_verification_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    INDEX idx_email_verification_user (user_id),
    INDEX idx_email_verification_expiry (expires_at)
);

DESCRIBE user_email_verification_tokens;

SHOW TABLES LIKE 'user_email_verification_tokens';