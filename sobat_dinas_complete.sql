-- Complete MySQL Database for Sobat Dinas with Corrected Structure
-- Structure: Packages → Sessions → Questions (110 questions per session)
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

-- Packages table (Paket Tryout)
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

-- Sessions table (Sesi dalam setiap paket)
CREATE TABLE sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  package_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  duration_minutes INT DEFAULT 100,
  question_count INT DEFAULT 110,
  twk_count INT DEFAULT 30,
  tiu_count INT DEFAULT 35,
  tkp_count INT DEFAULT 45,
  order_number INT NOT NULL,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE,
  UNIQUE KEY unique_package_order (package_id, order_number)
);

-- Questions table (Bank soal per sesi, 110 soal per sesi)
CREATE TABLE questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id INT NOT NULL,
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

-- User packages table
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

-- Transactions table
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

-- User answers table
CREATE TABLE user_answers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  session_id INT NOT NULL,
  question_id INT NOT NULL,
  selected_answer ENUM('A', 'B', 'C', 'D', 'E') NULL,
  is_flagged BOOLEAN DEFAULT FALSE,
  answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_session_question (user_id, session_id, question_id)
);

-- Session results table
CREATE TABLE session_results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  session_id INT NOT NULL,
  twk_score INT DEFAULT 0,
  tiu_score INT DEFAULT 0,
  tkp_score INT DEFAULT 0,
  total_score INT DEFAULT 0,
  twk_status ENUM('LULUS', 'TIDAK LULUS') DEFAULT 'TIDAK LULUS',
  tiu_status ENUM('LULUS', 'TIDAK LULUS') DEFAULT 'TIDAK LULUS',
  tkp_status ENUM('LULUS', 'TIDAK LULUS') DEFAULT 'TIDAK LULUS',
  overall_status ENUM('LULUS', 'TIDAK LULUS') DEFAULT 'TIDAK LULUS',
  rank_position INT DEFAULT 0,
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_session (user_id, session_id)
);

-- Insert sample data
INSERT INTO users (name, email, phone, password, role, status) VALUES
('Admin Sobat Dinas', 'admin@sobatdinas.id', '+6281234567890', '$2b$10$hash', 'admin', 'active'),
('Budi Santoso', 'budi@gmail.com', '+6281234567891', '$2b$10$hash', 'user', 'active'),
('Siti Nurhaliza', 'siti@gmail.com', '+6281234567892', '$2b$10$hash', 'user', 'active'),
('Ahmad Fauzi', 'ahmad@gmail.com', '+6281234567893', '$2b$10$hash', 'user', 'blocked'),
('Rina Puspita', 'rina@gmail.com', '+6281234567894', '$2b$10$hash', 'user', 'active');

INSERT INTO packages (name, price, discount_price, features, session_count, duration_months) VALUES
('Paket Hemat', 200000.00, 150000.00, '["5x Sesi Tryout SKD Premium", "Masa aktif 3 bulan", "Peringkat per sesi"]', 5, 3),
('Paket Rekomendasi', 500000.00, 400000.00, '["15x Sesi Tryout SKD Premium", "Masa aktif 6 bulan", "Peringkat nasional", "Analisis kelemahan"]', 15, 6),
('Paket Intensif', 1000000.00, 850000.00, '["30x Sesi Tryout SKD Premium", "5x Sesi Tryout SKB", "Masa aktif 1 tahun", "Semua fitur premium"]', 30, 12);

-- Insert sessions for each package
INSERT INTO sessions (package_id, name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number) VALUES
-- Paket Hemat (5 sessions)
(1, 'Sesi 1 - Dasar SKD', 'Sesi dasar untuk mengenal format SKD', 100, 110, 30, 35, 45, 1),
(1, 'Sesi 2 - Menengah SKD', 'Sesi menengah dengan soal yang lebih menantang', 100, 110, 30, 35, 45, 2),
(1, 'Sesi 3 - Lanjutan SKD', 'Sesi lanjutan dengan tingkat kesulitan tinggi', 100, 110, 30, 35, 45, 3),
(1, 'Sesi 4 - Simulasi Ujian 1', 'Simulasi ujian yang mirip dengan ujian sebenarnya', 100, 110, 30, 35, 45, 4),
(1, 'Sesi 5 - Simulasi Ujian Final', 'Simulasi ujian final untuk persiapan akhir', 100, 110, 30, 35, 45, 5),

-- Paket Rekomendasi (15 sessions) - Sample 3 sessions
(2, 'Sesi 1 - Pengenalan SKD', 'Sesi pengenalan untuk paket rekomendasi', 100, 110, 30, 35, 45, 1),
(2, 'Sesi 2 - TWK Fundamental', 'Fokus pada Test Wawasan Kebangsaan', 100, 110, 30, 35, 45, 2),
(2, 'Sesi 3 - TIU Logika', 'Fokus pada Test Intelegensi Umum', 100, 110, 30, 35, 45, 3),

-- Paket Intensif (30 sessions) - Sample 3 sessions
(3, 'Sesi 1 - Intensive Start', 'Sesi pembuka paket intensif', 100, 110, 30, 35, 45, 1),
(3, 'Sesi 2 - Advanced TWK', 'TWK tingkat lanjut', 100, 110, 30, 35, 45, 2),
(3, 'Sesi 3 - Advanced TIU', 'TIU tingkat lanjut', 100, 110, 30, 35, 45, 3);

-- Sample questions for Session 1 of Paket Hemat (110 questions total)
-- TWK Questions (30 questions)
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES
(1, 'TWK', 'Pancasila', 'Sila pertama Pancasila adalah...', 'Ketuhanan Yang Maha Esa', 'Kemanusiaan yang Adil dan Beradab', 'Persatuan Indonesia', 'Kerakyatan yang Dipimpin oleh Hikmat', 'Keadilan Sosial', 'A', 'Sila pertama Pancasila adalah Ketuhanan Yang Maha Esa yang mengandung makna pengakuan terhadap Tuhan Yang Maha Esa.', 'easy', 1),
(1, 'TWK', 'UUD 1945', 'Pasal berapa yang mengatur tentang Presiden dalam UUD 1945?', 'Pasal 4', 'Pasal 5', 'Pasal 6', 'Pasal 7', 'Pasal 8', 'A', 'Pasal 4 UUD 1945 mengatur tentang kekuasaan Presiden.', 'medium', 2);

-- TIU Questions (35 questions) - Sample
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES
(1, 'TIU', 'Matematika', 'Hasil dari 15 + 25 × 2 adalah...', '55', '65', '80', '90', '100', 'B', 'Menggunakan aturan operasi hitung: 15 + (25 × 2) = 15 + 50 = 65', 'medium', 31),
(1, 'TIU', 'Logika', 'Jika semua A adalah B, dan semua B adalah C, maka...', 'Semua A adalah C', 'Tidak ada A yang C', 'Sebagian A adalah C', 'Tidak dapat disimpulkan', 'Semua C adalah A', 'A', 'Berdasarkan silogisme: A→B dan B→C, maka A→C', 'medium', 32);

-- TKP Questions (45 questions) - Sample
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES
(1, 'TKP', 'Integritas', 'Ketika menemukan dompet di jalan, sikap yang paling tepat adalah...', 'Mengambil uangnya saja', 'Membiarkannya', 'Melaporkan ke polisi', 'Memberikan ke teman', 'Menyimpannya', 'C', 'Melaporkan ke polisi adalah sikap yang menunjukkan integritas dan tanggung jawab sebagai warga negara yang baik.', 'easy', 66),
(1, 'TKP', 'Pelayanan Publik', 'Saat melayani masyarakat, hal terpenting yang harus diperhatikan adalah...', 'Kecepatan', 'Keramahan', 'Ketepatan', 'Kesabaran', 'Semua benar', 'E', 'Pelayanan publik yang baik memerlukan kombinasi kecepatan, keramahan, ketepatan, dan kesabaran.', 'medium', 67);

-- Sample transactions
INSERT INTO transactions (id, user_id, package_id, amount, payment_method, status) VALUES
('TRX001', 2, 2, 400000.00, 'Transfer Bank BCA', 'pending'),
('TRX002', 3, 1, 150000.00, 'Transfer Bank Mandiri', 'approved'),
('TRX003', 5, 3, 850000.00, 'E-Wallet OVO', 'pending');

-- Sample user packages
INSERT INTO user_packages (user_id, package_id, status, expires_at) VALUES
(3, 1, 'active', DATE_ADD(NOW(), INTERVAL 3 MONTH));

-- Sample session results
INSERT INTO session_results (user_id, session_id, twk_score, tiu_score, tkp_score, total_score, twk_status, tiu_status, tkp_status, overall_status, rank_position) VALUES
(2, 1, 80, 115, 157, 352, 'TIDAK LULUS', 'LULUS', 'LULUS', 'TIDAK LULUS', 15),
(3, 1, 85, 125, 180, 390, 'LULUS', 'LULUS', 'LULUS', 'LULUS', 8),
(3, 2, 90, 130, 185, 405, 'LULUS', 'LULUS', 'LULUS', 'LULUS', 5);


