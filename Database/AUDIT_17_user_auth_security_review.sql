
USE ideonix;

-- 1. Inspect authentication table structures
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    COLUMN_TYPE,
    IS_NULLABLE,
    COLUMN_KEY
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'ideonix'
  AND TABLE_NAME IN (
      'user_sessions',
      'user_login_history',
      'user_password_reset_tokens',
      'user_email_verification_tokens'
  )
ORDER BY TABLE_NAME, ORDINAL_POSITION;

-- 2. Count authentication records
SELECT 'user_sessions' AS table_name,
       COUNT(*) AS total_records
FROM user_sessions
UNION ALL
SELECT 'user_login_history', COUNT(*)
FROM user_login_history
UNION ALL
SELECT 'user_password_reset_tokens', COUNT(*)
FROM user_password_reset_tokens
UNION ALL
SELECT 'user_email_verification_tokens', COUNT(*)
FROM user_email_verification_tokens;

-- 3. Review login history
SELECT *
FROM user_login_history
ORDER BY logged_in_at DESC
LIMIT 20;

-- 4. Review active and revoked sessions
SELECT
    COUNT(*) AS total_sessions,
    SUM(revoked_at IS NULL) AS not_revoked,
    SUM(revoked_at IS NOT NULL) AS revoked
FROM user_sessions;
