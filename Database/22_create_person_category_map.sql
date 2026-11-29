USE ideonix;

CREATE TABLE IF NOT EXISTS person_category_map (
    person_id BIGINT UNSIGNED NOT NULL,
    category_id BIGINT UNSIGNED NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (person_id, category_id),

    CONSTRAINT fk_person_category_map_person
        FOREIGN KEY (person_id)
        REFERENCES persons(person_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_person_category_map_category
        FOREIGN KEY (category_id)
        REFERENCES person_categories(category_id)
        ON DELETE CASCADE
);

SHOW TABLES;

DESCRIBE person_category_map;