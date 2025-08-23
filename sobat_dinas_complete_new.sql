-- Database Sobat Dinas - Complete Setup
-- Jalankan script ini untuk membuat database dari awal

-- 1. Buat database
CREATE DATABASE IF NOT EXISTS sobat_dinas;
USE sobat_dinas;

-- 2. Drop semua tabel yang ada (jika ada)
DROP TABLE IF EXISTS tryout_results;
DROP TABLE IF EXISTS user_answers;
DROP TABLE IF EXISTS package_sessions;
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS user_packages;
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS packages;
DROP TABLE IF EXISTS users;

-- 3. Buat tabel users
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  status ENUM('active', 'blocked') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4. Buat tabel packages
CREATE TABLE packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  discount_price DECIMAL(10,2),
  features JSON,
  session_count INT DEFAULT 0,
  duration_months INT DEFAULT 3,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Buat tabel sessions (independen)
CREATE TABLE sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  duration_minutes INT DEFAULT 100,
  question_count INT DEFAULT 110,
  twk_count INT DEFAULT 30,
  tiu_count INT DEFAULT 35,
  tkp_count INT DEFAULT 45,
  order_number INT NOT NULL,
  status ENUM('active', 'inactive', 'deleted') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Buat tabel package_sessions (many-to-many)
CREATE TABLE package_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  package_id INT NOT NULL,
  session_id INT NOT NULL,
  order_number INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_package_session (package_id, session_id)
);

-- 7. Buat tabel questions
CREATE TABLE questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id INT,
  category ENUM('TWK', 'TIU', 'TKP') NOT NULL,
  subcategory VARCHAR(100),
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  option_e TEXT NOT NULL,
  correct_answer ENUM('A', 'B', 'C', 'D', 'E') NOT NULL,
  explanation TEXT,
  difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'medium',
  order_number INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_session_order (session_id, order_number)
);

-- 8. Buat tabel user_packages
CREATE TABLE user_packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  package_id INT NOT NULL,
  status ENUM('active', 'expired') DEFAULT 'active',
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
);

-- 9. Buat tabel transactions
CREATE TABLE transactions (
  id VARCHAR(50) PRIMARY KEY,
  user_id INT NOT NULL,
  package_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(100),
  payment_proof VARCHAR(255),
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
);

-- 10. Buat tabel user_answers
CREATE TABLE user_answers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  session_id INT NOT NULL,
  question_id INT NOT NULL,
  selected_answer ENUM('A', 'B', 'C', 'D', 'E'),
  is_correct BOOLEAN DEFAULT FALSE,
  is_flagged BOOLEAN DEFAULT FALSE,
  answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_question (user_id, question_id)
);

-- 11. Buat tabel tryout_results
CREATE TABLE tryout_results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  session_id INT NOT NULL,
  twk_score DECIMAL(5,2) DEFAULT 0,
  tiu_score DECIMAL(5,2) DEFAULT 0,
  tkp_score DECIMAL(5,2) DEFAULT 0,
  total_score DECIMAL(5,2) DEFAULT 0,
  time_taken_minutes INT DEFAULT 0,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE
);

-- 12. Insert sample users
INSERT INTO users (name, email, password, role) VALUES 
('Admin', 'admin@sobatdinas.com', MD5('admin123'), 'admin'),
('User Test', 'user@test.com', MD5('user123'), 'user');

-- 13. Insert sample sessions
INSERT INTO sessions (name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number) VALUES 
('Sesi SKD 1', 'Sesi tryout SKD pertama dengan soal TWK, TIU, dan TKP', 100, 110, 30, 35, 45, 1),
('Sesi SKD 2', 'Sesi tryout SKD kedua dengan variasi soal yang berbeda', 100, 110, 30, 35, 45, 2),
('Sesi SKD 3', 'Sesi tryout SKD ketiga dengan tingkat kesulitan menengah', 100, 110, 30, 35, 45, 3);

-- 14. Insert sample packages
INSERT INTO packages (name, price, discount_price, features, session_count, duration_months) VALUES 
('Paket Hemat', 200000, 150000, JSON_ARRAY('3x Sesi Tryout SKD', 'Masa aktif 3 bulan', 'Peringkat nasional'), 3, 3),
('Paket Rekomendasi', 400000, 350000, JSON_ARRAY('5x Sesi Tryout SKD Premium', 'Masa aktif 6 bulan', 'Peringkat nasional', 'Analisis detail'), 5, 6),
('Paket Intensif', 850000, 750000, JSON_ARRAY('10x Sesi Tryout SKD Intensif', 'Masa aktif 12 bulan', 'Peringkat nasional', 'Analisis detail', 'Konsultasi'), 10, 12);

-- 15. Insert package_sessions
INSERT INTO package_sessions (package_id, session_id, order_number) VALUES 
(1, 1, 1), (1, 2, 2), (1, 3, 3),
(2, 1, 1), (2, 2, 2), (2, 3, 3),
(3, 1, 1), (3, 2, 2), (3, 3, 3);

-- 16. Insert sample questions (TWK)
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES 
(1, 'TWK', 'Pancasila', 'Sila Pancasila yang menjadi dasar dan tujuan dalam pembangunan nasional adalah...', 'Sila Pertama', 'Sila Kedua', 'Sila Ketiga', 'Sila Keempat', 'Sila Kelima', 'E', 'Sila Kelima (Keadilan Sosial Bagi Seluruh Rakyat Indonesia) menjadi dasar dan tujuan dalam pembangunan nasional.', 'medium', 1),
(1, 'TWK', 'UUD 1945', 'Menurut UUD 1945, kekuasaan membentuk undang-undang berada di tangan...', 'Presiden', 'DPR', 'MPR', 'MA', 'MK', 'B', 'Menurut Pasal 20 ayat (1) UUD 1945, kekuasaan membentuk undang-undang berada di tangan DPR.', 'easy', 2),
(1, 'TWK', 'NKRI', 'Bentuk negara Indonesia adalah...', 'Kerajaan', 'Republik', 'Federasi', 'Konfederasi', 'Monarki', 'B', 'Indonesia adalah negara kesatuan yang berbentuk republik.', 'easy', 3);

-- 17. Insert sample questions (TIU)
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES 
(1, 'TIU', 'Logika', 'Jika semua A adalah B, dan semua B adalah C, maka...', 'Semua A adalah C', 'Semua C adalah A', 'Beberapa A adalah C', 'Tidak ada hubungan A dan C', 'Semua C adalah B', 'A', 'Berdasarkan silogisme, jika semua A adalah B dan semua B adalah C, maka semua A adalah C.', 'medium', 31),
(1, 'TIU', 'Matematika', 'Berapakah hasil dari 15% dari 200?', '20', '25', '30', '35', '40', 'C', '15% dari 200 = 15/100 × 200 = 30', 'easy', 32),
(1, 'TIU', 'Bahasa Indonesia', 'Kata yang berantonim dengan "menggembirakan" adalah...', 'Menyenangkan', 'Membahagiakan', 'Menyedihkan', 'Mengasyikkan', 'Menghiburkan', 'C', 'Antonim dari "menggembirakan" adalah "menyedihkan".', 'easy', 33);

-- 18. Insert sample questions (TKP)
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES 
(1, 'TKP', 'Pelayanan Publik', 'Ketika ada warga yang mengeluh tentang pelayanan yang lambat, sikap yang tepat adalah...', 'Mengabaikan keluhan', 'Membalas dengan kasar', 'Mendengarkan dan berusaha memperbaiki', 'Menyalahkan warga', 'Mengalihkan ke bagian lain', 'C', 'Sikap yang tepat adalah mendengarkan keluhan dan berusaha memperbaiki pelayanan.', 'medium', 66),
(1, 'TKP', 'Integritas', 'Jika menemukan uang di kantor, tindakan yang tepat adalah...', 'Mengambil untuk diri sendiri', 'Mengabaikan saja', 'Menyerahkan kepada atasan', 'Membagikan dengan teman', 'Menyembunyikan', 'C', 'Tindakan yang tepat adalah menyerahkan kepada atasan untuk ditindaklanjuti.', 'easy', 67),
(1, 'TKP', 'Kerjasama', 'Dalam bekerja tim, jika ada perbedaan pendapat, sikap yang tepat adalah...', 'Memaksakan pendapat sendiri', 'Mengabaikan pendapat lain', 'Mendiskusikan untuk mencapai kesepakatan', 'Mengundurkan diri dari tim', 'Menyalahkan anggota lain', 'C', 'Sikap yang tepat adalah mendiskusikan untuk mencapai kesepakatan bersama.', 'medium', 68);

-- 19. Verifikasi database
SELECT 'Database created successfully!' as message;
SELECT COUNT(*) as users_count FROM users;
SELECT COUNT(*) as sessions_count FROM sessions;
SELECT COUNT(*) as packages_count FROM packages;
SELECT COUNT(*) as questions_count FROM questions;
SELECT COUNT(*) as package_sessions_count FROM package_sessions;