USE ideonix;

CREATE TABLE IF NOT EXISTS idea_segments (
    idea_id BIGINT UNSIGNED NOT NULL,
    segment_id BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (idea_id, segment_id),

    CONSTRAINT fk_idea_segments_idea
        FOREIGN KEY (idea_id)
        REFERENCES ideas(idea_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_idea_segments_segment
        FOREIGN KEY (segment_id)
        REFERENCES content_segments(segment_id)
        ON DELETE CASCADE
);

CREATE INDEX idx_idea_segments_segment
ON idea_segments(segment_id);

SHOW TABLES;

DESCRIBE idea_segments;