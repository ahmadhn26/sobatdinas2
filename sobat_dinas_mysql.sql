-- Database: sobat_dinas
-- MySQL Schema for Sobat Dinas Tryout Website

CREATE DATABASE IF NOT EXISTS sobat_dinas;
USE sobat_dinas;

-- Users table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role ENUM('admin', 'user') DEFAULT 'user',
    status ENUM('active', 'blocked') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Packages table
CREATE TABLE packages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    features JSON,
    tryout_count INT DEFAULT 0,
    duration_months INT DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- User packages (purchased packages)
CREATE TABLE user_packages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    package_id INT NOT NULL,
    package_name VARCHAR(255),
    price_paid DECIMAL(10,2),
    status ENUM('active', 'expired', 'pending') DEFAULT 'pending',
    expires_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
);

-- Questions table
CREATE TABLE questions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    category ENUM('TWK', 'TIU', 'TKP') NOT NULL,
    sub_category VARCHAR(100),
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    option_e TEXT NOT NULL,
    correct_answer ENUM('A', 'B', 'C', 'D', 'E') NOT NULL,
    explanation TEXT,
    difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'medium',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tryouts table
CREATE TABLE tryouts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    duration_minutes INT DEFAULT 100,
    twk_count INT DEFAULT 30,
    tiu_count INT DEFAULT 35,
    tkp_count INT DEFAULT 45,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tryout questions (many-to-many relationship)
CREATE TABLE tryout_questions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tryout_id INT NOT NULL,
    question_id INT NOT NULL,
    question_order INT NOT NULL,
    FOREIGN KEY (tryout_id) REFERENCES tryouts(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    UNIQUE KEY unique_tryout_question (tryout_id, question_id)
);

-- Tryout results
CREATE TABLE tryout_results (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    tryout_id INT NOT NULL,
    answers JSON,
    twk_score INT DEFAULT 0,
    tiu_score INT DEFAULT 0,
    tkp_score INT DEFAULT 0,
    total_score INT DEFAULT 0,
    duration_seconds INT,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (tryout_id) REFERENCES tryouts(id) ON DELETE CASCADE
);

-- Transactions table
CREATE TABLE transactions (
    id VARCHAR(50) PRIMARY KEY,
    user_id INT NOT NULL,
    package_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(100),
    payment_proof VARCHAR(255),
    status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
    verified_by INT NULL,
    verified_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE,
    FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Notifications table
CREATE TABLE notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('info', 'success', 'warning', 'error') DEFAULT 'info',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- FAQ table
CREATE TABLE faqs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category VARCHAR(100),
    order_index INT DEFAULT 0,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Settings table
CREATE TABLE settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (name, email, password, role) VALUES
('Admin Sobat Dinas', 'admin@sobatdinas.id', MD5('admin123'), 'admin'),
('Budi Santoso', 'budi@gmail.com', MD5('user123'), 'user'),
('Siti Nurhaliza', 'siti@gmail.com', MD5('user123'), 'user'),
('Ahmad Fauzi', 'ahmad@gmail.com', MD5('user123'), 'user');

INSERT INTO packages (name, description, price, original_price, features, tryout_count, duration_months) VALUES
('Paket Hemat', 'Paket tryout ekonomis untuk persiapan dasar', 150000.00, 200000.00, '["5x Tryout SKD Premium", "Masa aktif 3 bulan", "Peringkat per sesi"]', 5, 3),
('Paket Rekomendasi', 'Paket paling populer dengan fitur lengkap', 400000.00, 500000.00, '["15x Tryout SKD Premium", "Masa aktif 6 bulan", "Peringkat nasional", "Analisis kelemahan"]', 15, 6),
('Paket Intensif', 'Paket premium untuk persiapan maksimal', 850000.00, 1000000.00, '["30x Tryout SKD Premium", "5x Tryout SKB", "Masa aktif 1 tahun", "Semua fitur premium"]', 30, 12);

INSERT INTO questions (category, sub_category, question, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty) VALUES
('TWK', 'Pancasila', 'Pancasila sebagai dasar negara Indonesia memiliki 5 sila. Sila pertama berbunyi...', 'Ketuhanan Yang Maha Esa', 'Kemanusiaan yang adil dan beradab', 'Persatuan Indonesia', 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan', 'Keadilan sosial bagi seluruh rakyat Indonesia', 'A', 'Sila pertama Pancasila adalah Ketuhanan Yang Maha Esa, yang menekankan kepercayaan kepada Tuhan Yang Maha Esa.', 'easy'),
('TWK', 'UUD 1945', 'UUD 1945 mengalami beberapa kali perubahan. Perubahan pertama UUD 1945 dilakukan pada tahun...', '1998', '1999', '2000', '2001', '2002', 'B', 'Perubahan pertama UUD 1945 dilakukan pada tahun 1999 dalam Sidang Umum MPR.', 'medium'),
('TIU', 'Verbal', 'Sinonim dari kata "PRESTISE" adalah...', 'Martabat', 'Kekayaan', 'Kepandaian', 'Keberanian', 'Kesombongan', 'A', 'Prestise memiliki arti martabat atau kehormatan seseorang di mata masyarakat.', 'medium'),
('TKP', 'Pelayanan Publik', 'Sebagai ASN, ketika menghadapi masyarakat yang komplain, sikap yang paling tepat adalah...', 'Mendengarkan dengan sabar dan mencari solusi', 'Menyalahkan sistem yang ada', 'Menyuruh komplain ke atasan', 'Mengabaikan komplain tersebut', 'Marah karena merasa disalahkan', 'A', 'ASN harus memberikan pelayanan terbaik dengan mendengarkan keluhan masyarakat dan mencari solusi yang tepat.', 'easy');

INSERT INTO tryouts (name, description, category) VALUES
('Tryout SKD #1', 'Tryout perdana dengan soal standar CPNS 2025', 'SKD'),
('Tryout SKD #2', 'Tryout dengan tingkat kesulitan menengah', 'SKD'),
('Tryout SKD #3', 'Tryout dengan soal HOTS dan analisis mendalam', 'SKD');

INSERT INTO faqs (question, answer, category, order_index) VALUES
('Apa bedanya tryout gratis dan premium?', 'Tryout gratis memberikan akses terbatas dengan 1-2 sesi tryout dan pembahasan dasar. Tryout premium memberikan akses penuh dengan multiple sesi, analisis mendalam, peringkat nasional, dan pembahasan lengkap dari tim ahli.', 'Umum', 1),
('Bagaimana sistem penilaian dan passing grade?', 'Sistem penilaian menggunakan standar CAT BKN 2025: TIU/TWK (Benar +5, Salah 0), TKP (Skor 1-5). Passing grade: TWK minimal 65, TIU minimal 80, TKP minimal 166.', 'Penilaian', 2),
('Berapa lama paket aktif setelah pembelian?', 'Masa aktif bervariasi per paket: Paket Hemat (3 bulan), Paket Rekomendasi (6 bulan), Paket Intensif (1 tahun). Masa aktif dimulai sejak pembayaran diverifikasi.', 'Paket', 3);

INSERT INTO settings (setting_key, setting_value, description) VALUES
('site_name', 'Sobat Dinas', 'Nama website'),
('contact_email', 'support@sobatdinas.id', 'Email kontak support'),
('contact_whatsapp', '+62 812-3456-7890', 'Nomor WhatsApp support'),
('twk_passing_grade', '65', 'Passing grade untuk TWK'),
('tiu_passing_grade', '80', 'Passing grade untuk TIU'),
('tkp_passing_grade', '166', 'Passing grade untuk TKP');

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_tryout_results_user ON tryout_results(user_id);
CREATE INDEX idx_tryout_results_tryout ON tryout_results(tryout_id);
CREATE INDEX idx_tryout_results_score ON tryout_results(total_score);
CREATE INDEX idx_questions_category ON questions(category);
CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
