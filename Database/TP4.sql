USE ideonix;

SELECT bookmark_id, user_id, idea_id
FROM bookmarks;


USE ideonix;

SELECT * FROM users WHERE user_id = 2;

SELECT * FROM bookmarks WHERE bookmark_id = 1 AND user_id = 2;

SELECT * FROM ideas WHERE idea_id = 2;


USE ideonix;

DESCRIBE collections;

DESCRIBE collection_ideas;

SHOW CREATE TABLE collections;

SHOW CREATE TABLE collection_ideas;

SELECT
    TABLE_NAME,
    COLUMN_NAME,
    COLUMN_TYPE,
    IS_NULLABLE,
    COLUMN_KEY
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
AND TABLE_NAME IN ('collections', 'collection_ideas')
ORDER BY TABLE_NAME, ORDINAL_POSITION;