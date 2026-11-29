
USE ideonix;

CREATE TABLE IF NOT EXISTS idea_topics (
    idea_id BIGINT UNSIGNED NOT NULL,
    topic_id BIGINT UNSIGNED NOT NULL,

    PRIMARY KEY (idea_id, topic_id),

    CONSTRAINT fk_idea_topics_idea
        FOREIGN KEY (idea_id)
        REFERENCES ideas(idea_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_idea_topics_topic
        FOREIGN KEY (topic_id)
        REFERENCES topics(topic_id)
        ON DELETE CASCADE
);

SHOW TABLES;

DESCRIBE idea_topics;
