USE ideonix;

CREATE TABLE IF NOT EXISTS content_segments (
    segment_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    content_id BIGINT UNSIGNED NOT NULL,
    segment_index INT UNSIGNED NOT NULL,
    start_seconds DECIMAL(10,2) NOT NULL,
    end_seconds DECIMAL(10,2) NOT NULL,
    speaker_label VARCHAR(150),
    segment_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_content_segments_content
        FOREIGN KEY (content_id)
        REFERENCES contents(content_id)
        ON DELETE CASCADE,

    UNIQUE KEY uq_content_segment_index
        (content_id, segment_index)
);

SHOW TABLES;

DESCRIBE content_segments;