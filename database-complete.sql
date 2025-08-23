-- Complete Database Schema for Sobat Dinas
-- Run this SQL to create all tables and initial data

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(10) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    is_active BOOLEAN DEFAULT true,
    email_verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Packages table
CREATE TABLE packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    original_price INTEGER NOT NULL,
    price INTEGER NOT NULL,
    features JSONB NOT NULL DEFAULT '[]',
    duration_months INTEGER NOT NULL,
    tryout_count INTEGER NOT NULL,
    is_popular BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Questions table
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category VARCHAR(10) NOT NULL CHECK (category IN ('TWK', 'TIU', 'TKP')),
    sub_category VARCHAR(100),
    question_text TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    option_e TEXT NOT NULL,
    correct_answer CHAR(1) NOT NULL CHECK (correct_answer IN ('A', 'B', 'C', 'D', 'E')),
    explanation TEXT,
    difficulty VARCHAR(10) DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    is_active BOOLEAN DEFAULT true,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tryout sessions table
CREATE TABLE tryout_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    duration_minutes INTEGER DEFAULT 100,
    total_questions INTEGER DEFAULT 110,
    twk_count INTEGER DEFAULT 30,
    tiu_count INTEGER DEFAULT 35,
    tkp_count INTEGER DEFAULT 45,
    passing_grade_twk INTEGER DEFAULT 65,
    passing_grade_tiu INTEGER DEFAULT 80,
    passing_grade_tkp INTEGER DEFAULT 166,
    is_active BOOLEAN DEFAULT true,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tryout session questions (many-to-many)
CREATE TABLE tryout_session_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tryout_session_id UUID REFERENCES tryout_sessions(id) ON DELETE CASCADE,
    question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
    question_order INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(tryout_session_id, question_id),
    UNIQUE(tryout_session_id, question_order)
);

-- User answers table
CREATE TABLE user_answers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tryout_session_id UUID REFERENCES tryout_sessions(id) ON DELETE CASCADE,
    question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
    selected_answer CHAR(1) CHECK (selected_answer IN ('A', 'B', 'C', 'D', 'E')),
    is_flagged BOOLEAN DEFAULT false,
    answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, tryout_session_id, question_id)
);

-- Tryout results table
CREATE TABLE tryout_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tryout_session_id UUID REFERENCES tryout_sessions(id) ON DELETE CASCADE,
    twk_score INTEGER DEFAULT 0,
    tiu_score INTEGER DEFAULT 0,
    tkp_score INTEGER DEFAULT 0,
    total_score INTEGER DEFAULT 0,
    twk_status VARCHAR(15) DEFAULT 'TIDAK LULUS' CHECK (twk_status IN ('LULUS', 'TIDAK LULUS')),
    tiu_status VARCHAR(15) DEFAULT 'TIDAK LULUS' CHECK (tiu_status IN ('LULUS', 'TIDAK LULUS')),
    tkp_status VARCHAR(15) DEFAULT 'TIDAK LULUS' CHECK (tkp_status IN ('LULUS', 'TIDAK LULUS')),
    overall_status VARCHAR(15) DEFAULT 'TIDAK LULUS' CHECK (overall_status IN ('LULUS', 'TIDAK LULUS')),
    rank INTEGER,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, tryout_session_id)
);

-- Transactions table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    package_id UUID REFERENCES packages(id) ON DELETE CASCADE,
    amount INTEGER NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    payment_proof TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
    verified_by UUID REFERENCES users(id),
    verified_at TIMESTAMP,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User packages (purchased packages)
CREATE TABLE user_packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    package_id UUID REFERENCES packages(id) ON DELETE CASCADE,
    transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
    expires_at TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notifications table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error')),
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Settings table
CREATE TABLE settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,
    value JSONB NOT NULL,
    description TEXT,
    updated_by UUID REFERENCES users(id),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_questions_category ON questions(category);
CREATE INDEX idx_questions_difficulty ON questions(difficulty);
CREATE INDEX idx_questions_active ON questions(is_active);
CREATE INDEX idx_tryout_results_user ON tryout_results(user_id);
CREATE INDEX idx_tryout_results_session ON tryout_results(tryout_session_id);
CREATE INDEX idx_tryout_results_score ON tryout_results(total_score DESC);
CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_user_answers_user_session ON user_answers(user_id, tryout_session_id);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read);

-- Insert initial data
INSERT INTO users (email, name, password_hash, role) VALUES
('admin@sobatdinas.id', 'Admin Sobat Dinas', '$2b$10$hash', 'admin'),
('budi@gmail.com', 'Budi Santoso', '$2b$10$hash', 'user'),
('siti@gmail.com', 'Siti Nurhaliza', '$2b$10$hash', 'user');

INSERT INTO packages (name, slug, description, original_price, price, features, duration_months, tryout_count, is_popular) VALUES
('Paket Hemat', 'hemat', 'Paket tryout hemat untuk latihan dasar', 200000, 150000, '["5x Tryout SKD Premium", "Masa aktif 3 bulan", "Peringkat per sesi", "Pembahasan lengkap"]', 3, 5, false),
('Paket Rekomendasi', 'rekomendasi', 'Paket paling populer dengan fitur lengkap', 500000, 400000, '["15x Tryout SKD Premium", "Masa aktif 6 bulan", "Peringkat nasional", "Analisis kelemahan", "Konsultasi gratis"]', 6, 15, true),
('Paket Intensif', 'intensif', 'Paket premium dengan mentoring 1-on-1', 1000000, 850000, '["30x Tryout SKD Premium", "5x Tryout SKB (opsional)", "Masa aktif 1 tahun", "Semua fitur premium", "Mentoring 1-on-1"]', 12, 30, false);

INSERT INTO settings (key, value, description) VALUES
('site_name', '"Sobat Dinas"', 'Nama website'),
('contact_email', '"support@sobatdinas.id"', 'Email kontak'),
('contact_whatsapp', '"+62 812-3456-7890"', 'Nomor WhatsApp'),
('passing_grade_twk', '65', 'Passing grade TWK'),
('passing_grade_tiu', '80', 'Passing grade TIU'),
('passing_grade_tkp', '166', 'Passing grade TKP');

-- Sample questions
INSERT INTO questions (category, sub_category, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty) VALUES
('TWK', 'Pancasila', 'Sila pertama Pancasila adalah...', 'Ketuhanan Yang Maha Esa', 'Kemanusiaan yang Adil dan Beradab', 'Persatuan Indonesia', 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan', 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', 'A', 'Sila pertama Pancasila adalah Ketuhanan Yang Maha Esa yang mengandung makna pengakuan terhadap Tuhan Yang Maha Esa.', 'easy'),
('TIU', 'Logika', 'Jika semua A adalah B, dan semua B adalah C, maka...', 'Semua A adalah C', 'Semua C adalah A', 'Tidak ada A yang C', 'Sebagian A adalah C', 'Tidak dapat disimpulkan', 'A', 'Berdasarkan silogisme, jika semua A adalah B dan semua B adalah C, maka dapat disimpulkan bahwa semua A adalah C.', 'medium'),
('TKP', 'Integritas', 'Ketika menemukan uang di jalan, sikap yang paling tepat adalah...', 'Mengambil dan menyimpannya', 'Melaporkan kepada pihak berwajib', 'Membiarkannya saja', 'Bertanya kepada orang sekitar', 'Mengambil sebagian saja', 'B', 'Melaporkan kepada pihak berwajib menunjukkan sikap jujur dan bertanggung jawab sesuai dengan nilai integritas.', 'easy');

-- Sample tryout session
INSERT INTO tryout_sessions (name, description) VALUES
('Tryout SKD Premium #1', 'Tryout perdana dengan soal-soal pilihan terbaik');
