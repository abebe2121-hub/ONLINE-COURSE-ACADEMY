-- 1. Create the database
CREATE DATABASE IF NOT EXISTS online_course_academy
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- 2. Create the database user
CREATE USER IF NOT EXISTS 'online_course_academy'@'localhost'
IDENTIFIED BY 'Abebe2121%';

-- 3. Grant permissions
GRANT ALL PRIVILEGES ON online_course_academy.*
TO 'online_course_academy'@'localhost';

-- 4. Apply permissions
FLUSH PRIVILEGES;