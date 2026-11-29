USE ideonix;

CREATE TABLE IF NOT EXISTS person_social_accounts (
    account_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    platform VARCHAR(100) NOT NULL,
    username VARCHAR(255),
    profile_url VARCHAR(2048) NOT NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_social_accounts_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_person_platform (person_id, platform)
);

SHOW TABLES;

DESCRIBE person_social_accounts;