USE ideonix;

DESCRIBE bookmarks;

SHOW CREATE TABLE bookmarks;


USE ideonix;

SELECT user_id FROM users;

SELECT idea_id FROM ideas;

USE ideonix;

DESCRIBE users;

USE ideonix;

INSERT INTO users (
    full_name,
    email,
    password_hash,
    is_active
)
VALUES (
    'IDEONIX Test User',
    'testuser@ideonix.com',
    'temporary_test_hash',
    TRUE
);

SELECT user_id, full_name, email
FROM users;


