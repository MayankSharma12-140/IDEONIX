USE ideonix;

CREATE TABLE IF NOT EXISTS user_login_history (
    login_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED,
    email VARCHAR(255) NOT NULL,
    login_status ENUM('success', 'failed') NOT NULL,
    failure_reason VARCHAR(255),
    ip_address VARCHAR(45),
    device_info VARCHAR(255),
    logged_in_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_user_login_history_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE SET NULL,

    INDEX idx_login_history_user (user_id),
    INDEX idx_login_history_email (email),
    INDEX idx_login_history_date (logged_in_at),
    INDEX idx_login_history_status (login_status)
);

DESCRIBE user_login_history;

SHOW TABLES LIKE 'user_login_history';