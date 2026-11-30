USE ideonix;

-- 1. Check for bookmarks with invalid user IDs
SELECT
    b.bookmark_id,
    b.user_id,
    b.idea_id
FROM bookmarks b
LEFT JOIN users u
    ON b.user_id = u.user_id
WHERE u.user_id IS NULL;

-- 2. Count invalid user references
SELECT
    COUNT(*) AS invalid_bookmark_users
FROM bookmarks b
LEFT JOIN users u
    ON b.user_id = u.user_id
WHERE u.user_id IS NULL;

-- 3. Check whether the user_id column is indexed
SHOW INDEX FROM bookmarks;

-- 4. Inspect bookmarks structure
DESCRIBE bookmarks;