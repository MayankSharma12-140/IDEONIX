USE ideonix;

CREATE TABLE IF NOT EXISTS source_discovery_queue (
    discovery_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    source_type ENUM(
        'interview',
        'speech',
        'podcast',
        'article',
        'social_media'
    ) NOT NULL,
    discovered_url VARCHAR(2048) NOT NULL,
    discovered_title VARCHAR(255),
    discovered_from VARCHAR(255),
    discovery_status ENUM(
        'pending',
        'approved',
        'rejected',
        'imported'
    ) NOT NULL DEFAULT 'pending',
    reviewed_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_source_discovery_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_discovered_url (discovered_url(500)),
    INDEX idx_discovery_status (discovery_status),
    INDEX idx_discovery_person (person_id)
);

SHOW TABLES;

DESCRIBE source_discovery_queue;