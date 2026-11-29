USE ideonix;

CREATE TABLE IF NOT EXISTS person_verifications (
    verification_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    verification_status ENUM('pending', 'verified', 'rejected')
        DEFAULT 'pending',
    verification_method VARCHAR(100),
    verified_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_person_verifications_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_person_verification (person_id)
);

SHOW TABLES;

DESCRIBE person_verifications;