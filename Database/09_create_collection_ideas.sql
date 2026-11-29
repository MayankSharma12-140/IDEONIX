USE ideonix;

CREATE TABLE IF NOT EXISTS collection_ideas (
    collection_id BIGINT UNSIGNED NOT NULL,
    idea_id BIGINT UNSIGNED NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (collection_id, idea_id),

    CONSTRAINT fk_collection_ideas_collection
        FOREIGN KEY (collection_id)
        REFERENCES collections(collection_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_collection_ideas_idea
        FOREIGN KEY (idea_id)
        REFERENCES ideas(idea_id)
        ON DELETE CASCADE
);

SHOW TABLES;

DESCRIBE collection_ideas;