-- Database Sobat Dinas Setup
CREATE DATABASE IF NOT EXISTS sobat_dinas;
USE sobat_dinas;

-- Drop existing tables
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS package_sessions;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS packages;
DROP TABLE IF EXISTS users;

-- Create tables
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE packages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  discount_price DECIMAL(10,2),
  session_count INT DEFAULT 0,
  status ENUM('active', 'inactive') DEFAULT 'active'
);

CREATE TABLE sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  order_number INT NOT NULL,
  status ENUM('active', 'inactive', 'deleted') DEFAULT 'active'
);

CREATE TABLE package_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  package_id INT NOT NULL,
  session_id INT NOT NULL,
  order_number INT NOT NULL,
  FOREIGN KEY (package_id) REFERENCES packages(id),
  FOREIGN KEY (session_id) REFERENCES sessions(id)
);

CREATE TABLE questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id INT,
  category ENUM('TWK', 'TIU', 'TKP') NOT NULL,
  question_text TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  option_e TEXT NOT NULL,
  correct_answer ENUM('A', 'B', 'C', 'D', 'E') NOT NULL,
  explanation TEXT,
  order_number INT NOT NULL,
  FOREIGN KEY (session_id) REFERENCES sessions(id)
);

-- Insert sample data
INSERT INTO users (name, email, password, role) VALUES 
('Admin', 'admin@sobatdinas.com', MD5('admin123'), 'admin'),
('User Test', 'user@test.com', MD5('user123'), 'user');

INSERT INTO sessions (name, description, order_number) VALUES 
('Sesi SKD 1', 'Sesi tryout SKD pertama', 1),
('Sesi SKD 2', 'Sesi tryout SKD kedua', 2),
('Sesi SKD 3', 'Sesi tryout SKD ketiga', 3);

INSERT INTO packages (name, price, discount_price, session_count) VALUES 
('Paket Hemat', 200000, 150000, 3),
('Paket Rekomendasi', 400000, 350000, 5),
('Paket Intensif', 850000, 750000, 10);

INSERT INTO package_sessions (package_id, session_id, order_number) VALUES 
(1, 1, 1), (1, 2, 2), (1, 3, 3),
(2, 1, 1), (2, 2, 2), (2, 3, 3),
(3, 1, 1), (3, 2, 2), (3, 3, 3);

INSERT INTO questions (session_id, category, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, order_number) VALUES 
(1, 'TWK', 'Sila Pancasila yang menjadi dasar dan tujuan dalam pembangunan nasional adalah...', 'Sila Pertama', 'Sila Kedua', 'Sila Ketiga', 'Sila Keempat', 'Sila Kelima', 'E', 'Sila Kelima menjadi dasar dan tujuan dalam pembangunan nasional.', 1),
(1, 'TIU', 'Jika semua A adalah B, dan semua B adalah C, maka...', 'Semua A adalah C', 'Semua C adalah A', 'Beberapa A adalah C', 'Tidak ada hubungan A dan C', 'Semua C adalah B', 'A', 'Berdasarkan silogisme, jika semua A adalah B dan semua B adalah C, maka semua A adalah C.', 31),
(1, 'TKP', 'Ketika ada warga yang mengeluh tentang pelayanan yang lambat, sikap yang tepat adalah...', 'Mengabaikan keluhan', 'Membalas dengan kasar', 'Mendengarkan dan berusaha memperbaiki', 'Menyalahkan warga', 'Mengalihkan ke bagian lain', 'C', 'Sikap yang tepat adalah mendengarkan keluhan dan berusaha memperbaiki pelayanan.', 66);

-- Insert soal bank (session_id = NULL)
INSERT INTO questions (session_id, category, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, order_number) VALUES 
(NULL, 'TWK', 'Sila Pancasila yang mengajarkan tentang persatuan dan kesatuan bangsa adalah...', 'Sila Pertama', 'Sila Kedua', 'Sila Ketiga', 'Sila Keempat', 'Sila Kelima', 'C', 'Sila Ketiga mengajarkan tentang persatuan dan kesatuan bangsa.', 1),
(NULL, 'TIU', 'Berapakah hasil dari 25% dari 400?', '50', '75', '100', '125', '150', 'C', '25% dari 400 = 25/100 × 400 = 100', 31),
(NULL, 'TKP', 'Jika menemukan dokumen rahasia di tempat kerja, tindakan yang tepat adalah...', 'Membaca isinya', 'Mengabaikan saja', 'Menyerahkan kepada atasan', 'Membagikan dengan teman', 'Menyimpan untuk diri sendiri', 'C', 'Tindakan yang tepat adalah menyerahkan kepada atasan.', 66);

SELECT 'Database setup completed!' as message;
