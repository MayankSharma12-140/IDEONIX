USE ideonix;

-- Add the missing foreign key to bookmarks
ALTER TABLE bookmarks
ADD CONSTRAINT fk_bookmarks_user
FOREIGN KEY (user_id)
REFERENCES users(user_id)
ON DELETE CASCADE;

-- Verify the foreign key
SHOW CREATE TABLE bookmarks;

-- Verify the constraint
SELECT
    CONSTRAINT_NAME,
    TABLE_NAME,
    COLUMN_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM information_schema.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_NAME = 'bookmarks'
  AND CONSTRAINT_NAME = 'fk_bookmarks_user';