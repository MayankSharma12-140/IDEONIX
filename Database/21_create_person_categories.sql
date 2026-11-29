USE ideonix;

CREATE TABLE IF NOT EXISTS person_categories (
    category_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL,
    slug VARCHAR(120) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY uq_person_category_name (category_name),
    UNIQUE KEY uq_person_category_slug (slug)
);

SHOW TABLES;

DESCRIBE person_categories;