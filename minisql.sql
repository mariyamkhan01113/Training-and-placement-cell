USE mariyam_mini_db;

-- drives table (job_drives)
CREATE TABLE IF NOT EXISTS job_drives (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company VARCHAR(100),
  role VARCHAR(100),
  eligibility TEXT,
  drive_date DATE
);

-- users table (for register/login)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  password VARCHAR(255),
  branch VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
SELECT * FROM users;
SELECT * FROM job_drives
