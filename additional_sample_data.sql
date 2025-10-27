-- Additional sample data for testing dynamic functionality

-- Add more tryout sessions for each package
INSERT INTO tryout_sessions (name, description, duration_minutes, twk_count, tiu_count, tkp_count, package_id) VALUES
-- Package 1 (Paket Hemat) - 5 sessions total
('Tryout SKD #1.2', 'Simulasi ujian SKD sesi 2 untuk Paket Hemat', 100, 30, 35, 45, 1),
('Tryout SKD #1.3', 'Simulasi ujian SKD sesi 3 untuk Paket Hemat', 100, 30, 35, 45, 1),
('Tryout SKD #1.4', 'Simulasi ujian SKD sesi 4 untuk Paket Hemat', 100, 30, 35, 45, 1),
('Tryout SKD #1.5', 'Simulasi ujian SKD sesi 5 untuk Paket Hemat', 100, 30, 35, 45, 1),

-- Package 2 (Paket Rekomendasi) - additional sessions
('Tryout SKD #2.2', 'Simulasi ujian SKD sesi 2 untuk Paket Rekomendasi', 100, 30, 35, 45, 2),
('Tryout SKD #2.3', 'Simulasi ujian SKD sesi 3 untuk Paket Rekomendasi', 100, 30, 35, 45, 2),
('Tryout SKD #2.4', 'Simulasi ujian SKD sesi 4 untuk Paket Rekomendasi', 100, 30, 35, 45, 2),
('Tryout SKD #2.5', 'Simulasi ujian SKD sesi 5 untuk Paket Rekomendasi', 100, 30, 35, 45, 2),

-- Package 3 (Paket Intensif) - additional sessions  
('Tryout SKD #3.2', 'Simulasi ujian SKD sesi 2 untuk Paket Intensif', 100, 30, 35, 45, 3),
('Tryout SKD #3.3', 'Simulasi ujian SKD sesi 3 untuk Paket Intensif', 100, 30, 35, 45, 3),
('Tryout SKD #3.4', 'Simulasi ujian SKD sesi 4 untuk Paket Intensif', 100, 30, 35, 45, 3);

-- Add more sample questions for different sessions
INSERT INTO questions (category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, session_id) VALUES
-- Questions for session 1 (additional)
('TWK', 'UUD 1945', 'UUD 1945 disahkan pada tanggal...', '17 Agustus 1945', '18 Agustus 1945', '19 Agustus 1945', '20 Agustus 1945', '21 Agustus 1945', 'B', 'UUD 1945 disahkan pada tanggal 18 Agustus 1945 oleh PPKI.', 'easy', 1),
('TIU', 'Logika', 'Jika semua A adalah B, dan semua B adalah C, maka...', 'Semua A adalah C', 'Semua C adalah A', 'Tidak ada A yang C', 'Sebagian A adalah C', 'Tidak dapat ditentukan', 'A', 'Berdasarkan silogisme, jika A⊆B dan B⊆C maka A⊆C.', 'medium', 1),
('TKP', 'Pelayanan Publik', 'Sebagai ASN, ketika menghadapi masyarakat yang komplain, sikap terbaik adalah...', 'Menyalahkan sistem', 'Mendengarkan dengan sabar dan mencari solusi', 'Menyuruh datang lain waktu', 'Mengarahkan ke unit lain', 'Mengabaikan keluhan', 'B', 'ASN harus memberikan pelayanan prima dengan mendengarkan dan mencari solusi terbaik.', 'easy', 1),

-- Questions for session 2
('TWK', 'Bhinneka Tunggal Ika', 'Semboyan Bhinneka Tunggal Ika berasal dari kitab...', 'Sutasoma', 'Arjunawiwaha', 'Bharatayuddha', 'Ramayana', 'Mahabharata', 'A', 'Bhinneka Tunggal Ika berasal dari kitab Sutasoma karangan Mpu Tantular.', 'medium', 2),
('TIU', 'Aritmatika', 'Rata-rata dari 8, 12, 16, 20 adalah...', '12', '14', '16', '18', '20', 'B', 'Rata-rata = (8+12+16+20)/4 = 56/4 = 14', 'easy', 2),
('TKP', 'Kerja Tim', 'Dalam kerja tim, jika ada rekan yang tidak berkontribusi, sikap terbaik adalah...', 'Melaporkan ke atasan', 'Mengerjakan tugasnya juga', 'Mengajak diskusi dan mencari solusi bersama', 'Mengabaikannya', 'Mengeluarkannya dari tim', 'C', 'Pendekatan kolaboratif dengan diskusi adalah cara terbaik menyelesaikan masalah tim.', 'medium', 2),

-- Questions for session 3
('TWK', 'Sejarah', 'Proklamasi kemerdekaan Indonesia dibacakan oleh...', 'Soekarno', 'Hatta', 'Soekarno-Hatta', 'Sjahrir', 'Tan Malaka', 'A', 'Proklamasi kemerdekaan Indonesia dibacakan oleh Ir. Soekarno pada 17 Agustus 1945.', 'easy', 3),
('TIU', 'Geometri', 'Luas segitiga dengan alas 10 cm dan tinggi 8 cm adalah...', '40 cm²', '80 cm²', '18 cm²', '90 cm²', '100 cm²', 'A', 'Luas segitiga = 1/2 × alas × tinggi = 1/2 × 10 × 8 = 40 cm²', 'easy', 3),
('TKP', 'Adaptabilitas', 'Ketika ada perubahan kebijakan di kantor, sikap yang tepat adalah...', 'Menolak perubahan', 'Menerima dan beradaptasi dengan cepat', 'Menunggu orang lain dulu', 'Komplain ke atasan', 'Pindah ke unit lain', 'B', 'ASN harus memiliki kemampuan adaptasi yang baik terhadap perubahan kebijakan.', 'medium', 3);

-- Add more user packages for testing
INSERT INTO user_packages (user_id, package_name, status, expires_at) VALUES
(2, 'Paket Rekomendasi', 'active', DATE_ADD(NOW(), INTERVAL 6 MONTH)),
(1, 'Paket Intensif', 'active', DATE_ADD(NOW(), INTERVAL 12 MONTH));

-- Add more tryout results for testing
INSERT INTO tryout_results (user_id, session_id, twk_score, tiu_score, tkp_score, total_score, status, answers) VALUES
(1, 1, 75, 110, 160, 345, 'failed', '{"1": "A", "2": "B", "3": "C"}'),
(1, 2, 80, 120, 170, 370, 'passed', '{"1": "A", "2": "B", "3": "C"}'),
(2, 3, 85, 125, 175, 385, 'passed', '{"1": "A", "2": "B", "3": "C"}');