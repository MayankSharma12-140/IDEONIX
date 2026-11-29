CREATE DATABASE IF NOT EXISTS ideonix;

USE ideonix;

SHOW DATABASES;



USE ideonix;

CREATE TABLE IF NOT EXISTS persons (
    person_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    slug VARCHAR(180) NOT NULL UNIQUE,
    profession VARCHAR(100),
    bio TEXT,
    profile_image_url VARCHAR(2048),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);
SHOW TABLES;

DESCRIBE persons;



USE ideonix;

CREATE TABLE IF NOT EXISTS sources (
    source_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT UNSIGNED NOT NULL,
    source_type ENUM(
        'interview',
        'speech',
        'podcast',
        'article',
        'social_media'
    ) NOT NULL,
    title VARCHAR(255) NOT NULL,
    source_url VARCHAR(2048) NOT NULL,
    publisher VARCHAR(150),
    published_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_sources_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_source_url (source_url(500))
);

DESCRIBE sources;


USE ideonix;

CREATE TABLE IF NOT EXISTS contents (
    content_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    source_id BIGINT UNSIGNED NOT NULL,
    content_title VARCHAR(255) NOT NULL,
    content_type ENUM(
        'interview',
        'speech',
        'podcast',
        'article',
        'social_media'
    ) NOT NULL,
    description TEXT,
    transcript LONGTEXT,
    language VARCHAR(50) DEFAULT 'English',
    duration_seconds INT UNSIGNED,
    thumbnail_url VARCHAR(2048),
    processing_status ENUM(
        'pending',
        'processing',
        'completed',
        'failed'
    ) DEFAULT 'pending',
    published_at DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_contents_source
        FOREIGN KEY (source_id)
        REFERENCES sources(source_id)
        ON DELETE CASCADE
);

DESCRIBE contents;




USE ideonix;

CREATE TABLE IF NOT EXISTS ideas (
    idea_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content_id BIGINT UNSIGNED NOT NULL,
    idea_title VARCHAR(255) NOT NULL,
    idea_text TEXT NOT NULL,
    explanation TEXT,
    category VARCHAR(100),
    keywords JSON,
    confidence_score DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_ideas_content
        FOREIGN KEY (content_id)
        REFERENCES contents(content_id)
        ON DELETE CASCADE
);

DESCRIBE ideas;


