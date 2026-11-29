
USE ideonix;

CREATE TABLE IF NOT EXISTS content_topics (
    content_id BIGINT UNSIGNED NOT NULL,
    topic_id BIGINT UNSIGNED NOT NULL,

    PRIMARY KEY (content_id, topic_id),

    CONSTRAINT fk_content_topics_content
        FOREIGN KEY (content_id)
        REFERENCES contents(content_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_content_topics_topic
        FOREIGN KEY (topic_id)
        REFERENCES topics(topic_id)
        ON DELETE CASCADE
);

SHOW TABLES;

DESCRIBE content_topics;
