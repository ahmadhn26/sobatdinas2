-- Complete MySQL Database for Sobat Dinas with Sample Data
CREATE DATABASE IF NOT EXISTS sobat_dinas;
USE sobat_dinas;

-- Users table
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

-- Packages table
CREATE TABLE packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  discount_price DECIMAL(10,2),
  features JSON,
  tryout_count INT DEFAULT 0,
  duration_months INT DEFAULT 3,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tryout sessions table (ditempatkan sebelum questions untuk menghindari error foreign key)
CREATE TABLE tryout_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  duration_minutes INT DEFAULT 100,
  twk_count INT DEFAULT 30,
  tiu_count INT DEFAULT 35,
  tkp_count INT DEFAULT 45,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  package_id INT NULL,
  FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE SET NULL
);

-- Questions table
CREATE TABLE questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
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
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  session_id INT NULL,
  FOREIGN KEY (session_id) REFERENCES tryout_sessions(id) ON DELETE SET NULL
);

-- User packages table
CREATE TABLE user_packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  package_name VARCHAR(255) NOT NULL,
  status ENUM('active', 'expired') DEFAULT 'active',
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Transactions table
CREATE TABLE transactions (
  id VARCHAR(50) PRIMARY KEY,
  user_id INT NOT NULL,
  package_name VARCHAR(255) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(100),
  payment_proof VARCHAR(255),
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tryout results table
CREATE TABLE tryout_results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  session_id INT NOT NULL,
  twk_score INT DEFAULT 0,
  tiu_score INT DEFAULT 0,
  tkp_score INT DEFAULT 0,
  total_score INT DEFAULT 0,
  status ENUM('passed', 'failed') DEFAULT 'failed',
  answers JSON,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES tryout_sessions(id) ON DELETE CASCADE
);

-- Junction table for package_questions (many-to-many relationship)
CREATE TABLE package_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  package_id INT NOT NULL,
  question_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_package_question (package_id, question_id)
);

-- Insert sample data into users
INSERT INTO users (name, email, phone, password, role, status) VALUES
('Admin Sobat Dinas', 'admin@sobatdinas.id', '+6281234567890', '$2b$10$hash', 'admin', 'active'),
('Budi Santoso', 'budi@gmail.com', '+6281234567891', '$2b$10$hash', 'user', 'active'),
('Siti Nurhaliza', 'siti@gmail.com', '+6281234567892', '$2b$10$hash', 'user', 'active'),
('Ahmad Fauzi', 'ahmad@gmail.com', '+6281234567893', '$2b$10$hash', 'user', 'blocked'),
('Rina Puspita', 'rina@gmail.com', '+6281234567894', '$2b$10$hash', 'user', 'active');

-- Insert sample data into packages
INSERT INTO packages (name, price, discount_price, features, tryout_count, duration_months) VALUES
('Paket Hemat', 200000.00, 150000.00, '["5x Tryout SKD Premium", "Masa aktif 3 bulan", "Peringkat per sesi"]', 5, 3),
('Paket Rekomendasi', 500000.00, 400000.00, '["15x Tryout SKD Premium", "Masa aktif 6 bulan", "Peringkat nasional", "Analisis kelemahan"]', 15, 6),
('Paket Intensif', 1000000.00, 850000.00, '["30x Tryout SKD Premium", "5x Tryout SKB", "Masa aktif 1 tahun", "Semua fitur premium"]', 30, 12);

-- Insert sample data into tryout_sessions
INSERT INTO tryout_sessions (name, description, duration_minutes, twk_count, tiu_count, tkp_count, package_id) VALUES
('Tryout SKD #1', 'Simulasi ujian SKD pertama dengan soal-soal terbaru', 100, 30, 35, 45, 1),
('Tryout SKD #2', 'Simulasi ujian SKD kedua dengan tingkat kesulitan sedang', 100, 30, 35, 45, 2),
('Tryout SKD #3', 'Simulasi ujian SKD ketiga dengan soal-soal HOTS', 100, 30, 35, 45, 3);

-- Insert sample data into questions
INSERT INTO questions (category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, session_id) VALUES
('TWK', 'Pancasila', 'Sila pertama Pancasila adalah...', 'Ketuhanan Yang Maha Esa', 'Kemanusiaan yang Adil dan Beradab', 'Persatuan Indonesia', 'Kerakyatan yang Dipimpin oleh Hikmat', 'Keadilan Sosial', 'A', 'Sila pertama Pancasila adalah Ketuhanan Yang Maha Esa yang mengandung makna pengakuan terhadap Tuhan Yang Maha Esa.', 'easy', 1),
('TIU', 'Matematika', 'Hasil dari 15 + 25 × 2 adalah...', '55', '65', '80', '90', '100', 'B', 'Menggunakan aturan operasi hitung: 15 + (25 × 2) = 15 + 50 = 65', 'medium', 1),
('TKP', 'Integritas', 'Ketika menemukan dompet di jalan, sikap yang paling tepat adalah...', 'Mengambil uangnya saja', 'Membiarkannya', 'Melaporkan ke polisi', 'Memberikan ke teman', 'Menyimpannya', 'C', 'Melaporkan ke polisi adalah sikap yang menunjukkan integritas dan tanggung jawab sebagai warga negara yang baik.', 'easy', 1);

-- Insert sample data into transactions
INSERT INTO transactions (id, user_id, package_name, amount, payment_method, status) VALUES
('TRX001', 2, 'Paket Rekomendasi', 400000.00, 'Transfer Bank BCA', 'pending'),
('TRX002', 3, 'Paket Hemat', 150000.00, 'Transfer Bank Mandiri', 'approved'),
('TRX003', 5, 'Paket Intensif', 850000.00, 'E-Wallet OVO', 'pending');

-- Insert sample data into user_packages
INSERT INTO user_packages (user_id, package_name, status, expires_at) VALUES
(3, 'Paket Hemat', 'active', DATE_ADD(NOW(), INTERVAL 3 MONTH));

-- Insert sample data into tryout_results
INSERT INTO tryout_results (user_id, session_id, twk_score, tiu_score, tkp_score, total_score, status, answers) VALUES
(2, 1, 80, 115, 157, 352, 'failed', '{"1": "A", "2": "B", "3": "C"}'),
(3, 1, 85, 125, 180, 390, 'passed', '{"1": "A", "2": "B", "3": "C"}'),
(3, 2, 90, 130, 185, 405, 'passed', '{"1": "A", "2": "B", "3": "C"}');

-- Insert sample data into package_questions
INSERT INTO package_questions (package_id, question_id) VALUES
(1, 1),
(1, 2),
(2, 2),
(2, 3),
(3, 1),
(3, 3);