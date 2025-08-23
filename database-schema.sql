-- Database Schema untuk Website Sobat Dinas
-- Sistem Tryout SKD CPNS & Sekolah Kedinasan

-- 1. Tabel Users (Pengguna)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    is_active BOOLEAN DEFAULT TRUE,
    email_verified_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Tabel Paket Tryout
CREATE TABLE packages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    discount_price DECIMAL(10,2) NULL,
    features JSON, -- Array fitur paket
    duration_months INT NOT NULL, -- Masa aktif dalam bulan
    max_attempts INT NOT NULL, -- Jumlah tryout yang bisa dikerjakan
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. Tabel User Packages (Paket yang dibeli user)
CREATE TABLE user_packages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    package_id INT NOT NULL,
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expiry_date TIMESTAMP NOT NULL,
    attempts_used INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE
);

-- 4. Tabel Bank Soal
CREATE TABLE questions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    category ENUM('TWK', 'TIU', 'TKP') NOT NULL,
    sub_category VARCHAR(50), -- Sub materi (misal: Pancasila, Logika, dll)
    question_text TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    option_e TEXT NOT NULL,
    correct_answer ENUM('A', 'B', 'C', 'D', 'E') NOT NULL,
    explanation TEXT, -- Pembahasan soal
    difficulty ENUM('mudah', 'sedang', 'sulit') DEFAULT 'sedang',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 5. Tabel Sesi Tryout
CREATE TABLE tryout_sessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    duration_minutes INT DEFAULT 100, -- Durasi ujian dalam menit
    total_questions INT DEFAULT 110, -- Total soal (30 TWK + 35 TIU + 45 TKP)
    twk_questions INT DEFAULT 30,
    tiu_questions INT DEFAULT 35,
    tkp_questions INT DEFAULT 45,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 6. Tabel Soal per Sesi Tryout
CREATE TABLE tryout_questions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tryout_session_id INT NOT NULL,
    question_id INT NOT NULL,
    question_order INT NOT NULL, -- Urutan soal dalam tryout
    FOREIGN KEY (tryout_session_id) REFERENCES tryout_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    UNIQUE KEY unique_session_question (tryout_session_id, question_id)
);

-- 7. Tabel Hasil Tryout User
CREATE TABLE user_tryout_results (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    tryout_session_id INT NOT NULL,
    user_package_id INT NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NULL,
    duration_seconds INT NULL, -- Durasi pengerjaan dalam detik
    twk_score INT DEFAULT 0,
    tiu_score INT DEFAULT 0,
    tkp_score INT DEFAULT 0,
    total_score INT DEFAULT 0,
    is_passed BOOLEAN DEFAULT FALSE,
    status ENUM('in_progress', 'completed', 'timeout') DEFAULT 'in_progress',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (tryout_session_id) REFERENCES tryout_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (user_package_id) REFERENCES user_packages(id) ON DELETE CASCADE
);

-- 8. Tabel Jawaban User
CREATE TABLE user_answers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_tryout_result_id INT NOT NULL,
    question_id INT NOT NULL,
    user_answer ENUM('A', 'B', 'C', 'D', 'E') NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    is_doubtful BOOLEAN DEFAULT FALSE, -- Apakah user ragu-ragu
    answered_at TIMESTAMP NULL,
    FOREIGN KEY (user_tryout_result_id) REFERENCES user_tryout_results(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    UNIQUE KEY unique_result_question (user_tryout_result_id, question_id)
);

-- 9. Tabel Transaksi Pembayaran
CREATE TABLE transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    package_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('transfer_bank', 'ewallet', 'credit_card') NOT NULL,
    payment_proof VARCHAR(255) NULL, -- Path file bukti transfer
    status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
    verified_by INT NULL, -- Admin yang verifikasi
    verified_at TIMESTAMP NULL,
    notes TEXT NULL, -- Catatan admin
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (package_id) REFERENCES packages(id) ON DELETE CASCADE,
    FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
);

-- 10. Tabel Pengaturan Website
CREATE TABLE settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT NOT NULL,
    description TEXT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 11. Tabel Notifikasi
CREATE TABLE notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('info', 'success', 'warning', 'error') DEFAULT 'info',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert Data Default

-- Insert default admin user
INSERT INTO users (name, email, password, role) VALUES 
('Administrator', 'admin@sobatdinas.id', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insert default packages
INSERT INTO packages (name, description, price, discount_price, features, duration_months, max_attempts) VALUES 
('Paket Hemat', 'Paket tryout untuk latihan dasar', 200000.00, 150000.00, '["5x Tryout SKD Premium", "Masa aktif 3 bulan", "Peringkat per sesi"]', 3, 5),
('Paket Rekomendasi', 'Paket tryout terlengkap dan terpopuler', 500000.00, 400000.00, '["15x Tryout SKD Premium", "Masa aktif 6 bulan", "Peringkat nasional", "Analisis kelemahan"]', 6, 15),
('Paket Intensif', 'Paket tryout untuk persiapan maksimal', 1000000.00, 850000.00, '["30x Tryout SKD Premium", "5x Tryout SKB", "Masa aktif 1 tahun", "Semua fitur premium"]', 12, 35);

-- Insert default settings
INSERT INTO settings (setting_key, setting_value, description) VALUES 
('site_name', 'Sobat Dinas', 'Nama website'),
('contact_email', 'support@sobatdinas.id', 'Email kontak'),
('contact_phone', '+62 812-3456-7890', 'Nomor WhatsApp'),
('twk_passing_grade', '65', 'Passing grade TWK'),
('tiu_passing_grade', '80', 'Passing grade TIU'),
('tkp_passing_grade', '166', 'Passing grade TKP'),
('total_passing_grade', '311', 'Total passing grade SKD');

-- Insert sample questions (contoh soal TWK)
INSERT INTO questions (category, sub_category, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty) VALUES 
('TWK', 'Pancasila', 'Pancasila sebagai dasar negara Indonesia ditetapkan pada tanggal...', '17 Agustus 1945', '18 Agustus 1945', '1 Juni 1945', '22 Juni 1945', '29 Mei 1945', 'B', 'Pancasila sebagai dasar negara ditetapkan pada tanggal 18 Agustus 1945 dalam sidang PPKI.', 'mudah'),
('TIU', 'Logika', 'Jika semua A adalah B, dan semua B adalah C, maka...', 'Semua A adalah C', 'Semua C adalah A', 'Tidak ada A yang C', 'Sebagian A adalah C', 'Tidak dapat disimpulkan', 'A', 'Berdasarkan silogisme, jika A⊆B dan B⊆C, maka A⊆C (semua A adalah C).', 'sedang'),
('TKP', 'Integritas', 'Ketika menemukan uang di jalan, sikap yang paling tepat adalah...', 'Mengambil dan menyimpannya', 'Membiarkannya saja', 'Melaporkan ke pihak berwajib', 'Memberikan ke orang terdekat', 'Menggunakan untuk keperluan pribadi', 'C', 'Melaporkan ke pihak berwajib menunjukkan sikap jujur dan bertanggung jawab.', 'mudah');

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_user_packages_user_id ON user_packages(user_id);
CREATE INDEX idx_user_packages_expiry ON user_packages(expiry_date);
CREATE INDEX idx_questions_category ON questions(category);
CREATE INDEX idx_user_tryout_results_user_id ON user_tryout_results(user_id);
CREATE INDEX idx_user_answers_result_id ON user_answers(user_tryout_result_id);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
