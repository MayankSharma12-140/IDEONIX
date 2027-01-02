SELECT SUBSTRING(
    COLUMN_TYPE,
    6,
    LENGTH(COLUMN_TYPE) - 6
) AS allowed_processing_types
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
AND TABLE_NAME = 'content_processing_history'
AND COLUMN_NAME = 'processing_type';

SELECT
    TRIM(BOTH "'" FROM
        SUBSTRING_INDEX(SUBSTRING_INDEX(COLUMN_TYPE, ',', 1), ',', -1)
    ) AS enum_value
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
AND TABLE_NAME = 'content_processing_history'
AND COLUMN_NAME = 'processing_type'

UNION ALL

SELECT TRIM(BOTH "'" FROM SUBSTRING_INDEX(SUBSTRING_INDEX(COLUMN_TYPE, ',', 2), ',', -1))
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
AND TABLE_NAME = 'content_processing_history'
AND COLUMN_NAME = 'processing_type'

UNION ALL

SELECT TRIM(BOTH "'" FROM SUBSTRING_INDEX(SUBSTRING_INDEX(COLUMN_TYPE, ',', 3), ',', -1))
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
AND TABLE_NAME = 'content_processing_history'
AND COLUMN_NAME = 'processing_type'

UNION ALL

SELECT TRIM(BOTH "'" FROM SUBSTRING_INDEX(SUBSTRING_INDEX(COLUMN_TYPE, ',', 4), ',', -1))
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
AND TABLE_NAME = 'content_processing_history'
AND COLUMN_NAME = 'processing_type';


USE ideonix;

SHOW TABLES;

USE ideonix;

DESCRIBE content_quality_checks;


USE ideonix;

SHOW COLUMNS FROM content_quality_checks
LIKE 'check_status';

USE ideonix;

SELECT content_id, content_title
FROM contents;


USE ideonix;

SHOW TABLES;


USE ideonix;

DESCRIBE content_segments;


USE ideonix;

SELECT content_id, content_title
FROM contents;


USE ideonix;

SHOW TABLES;


USE ideonix;

DESCRIBE content_translations;


USE ideonix;

SELECT content_id, content_title
FROM contents;


USE ideonix;

SHOW TABLES;

USE ideonix;

DESCRIBE idea_segments;


USE ideonix;

SELECT idea_id, idea_title
FROM ideas;

SELECT segment_id, content_id, segment_index, speaker_label
FROM content_segments;

USE ideonix;

SELECT idea_id, idea_title
FROM ideas;

USE ideonix;

SELECT * FROM content_segments;
