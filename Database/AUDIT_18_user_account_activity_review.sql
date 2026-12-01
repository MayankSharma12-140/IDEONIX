
USE ideonix;

-- 1. Inspect user-related tables
SELECT
    TABLE_NAME,
    TABLE_ROWS,
    CREATE_TIME
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_TYPE = 'BASE TABLE'
  AND TABLE_NAME IN (
      'users',
      'user_preferences',
      'user_search_history',
      'user_login_history',
      'user_sessions',
      'activity_logs',
      'notifications'
  )
ORDER BY TABLE_NAME;

-- 2. Count registered users
SELECT COUNT(*) AS total_users
FROM users;

-- 3. Count user preferences
SELECT COUNT(*) AS total_user_preferences
FROM user_preferences;

-- 4. Count user search history
SELECT COUNT(*) AS total_search_records
FROM user_search_history;

-- 5. Count user activity logs
SELECT COUNT(*) AS total_activity_records
FROM activity_logs;

-- 6. Count user notifications
SELECT COUNT(*) AS total_notifications
FROM notifications;
