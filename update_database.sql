-- Script untuk update database dari struktur lama ke struktur baru
-- Jalankan script ini di MySQL untuk memperbaiki struktur database

USE sobat_dinas;

-- 1. Backup data sessions yang ada (jika ada)
CREATE TABLE IF NOT EXISTS sessions_backup AS SELECT * FROM sessions;

-- 2. Drop foreign key constraints yang ada (tanpa IF EXISTS)
-- Cek dulu apakah constraint ada, lalu drop
SET @sql = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
   WHERE TABLE_SCHEMA = 'sobat_dinas' 
   AND TABLE_NAME = 'questions' 
   AND CONSTRAINT_NAME = 'questions_ibfk_1') > 0,
  'ALTER TABLE questions DROP FOREIGN KEY questions_ibfk_1',
  'SELECT "questions_ibfk_1 does not exist" as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
   WHERE TABLE_SCHEMA = 'sobat_dinas' 
   AND TABLE_NAME = 'user_answers' 
   AND CONSTRAINT_NAME = 'user_answers_ibfk_2') > 0,
  'ALTER TABLE user_answers DROP FOREIGN KEY user_answers_ibfk_2',
  'SELECT "user_answers_ibfk_2 does not exist" as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @sql = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE 
   WHERE TABLE_SCHEMA = 'sobat_dinas' 
   AND TABLE_NAME = 'tryout_results' 
   AND CONSTRAINT_NAME = 'tryout_results_ibfk_2') > 0,
  'ALTER TABLE tryout_results DROP FOREIGN KEY tryout_results_ibfk_2',
  'SELECT "tryout_results_ibfk_2 does not exist" as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 3. Drop tabel sessions lama
DROP TABLE IF EXISTS sessions;

-- 4. Buat tabel sessions baru tanpa package_id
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

-- 5. Buat tabel package_sessions untuk menghubungkan paket dengan sesi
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

-- 6. Restore foreign key constraints untuk questions
ALTER TABLE questions ADD CONSTRAINT questions_ibfk_1 
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE;

-- 7. Restore foreign key constraints untuk user_answers
ALTER TABLE user_answers ADD CONSTRAINT user_answers_ibfk_2 
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE;

-- 8. Restore foreign key constraints untuk tryout_results
ALTER TABLE tryout_results ADD CONSTRAINT tryout_results_ibfk_2 
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE;

-- 9. Insert sample sessions
INSERT INTO sessions (name, description, duration_minutes, question_count, twk_count, tiu_count, tkp_count, order_number) VALUES 
('Sesi SKD 1', 'Sesi tryout SKD pertama dengan soal TWK, TIU, dan TKP', 100, 110, 30, 35, 45, 1),
('Sesi SKD 2', 'Sesi tryout SKD kedua dengan variasi soal yang berbeda', 100, 110, 30, 35, 45, 2),
('Sesi SKD 3', 'Sesi tryout SKD ketiga dengan tingkat kesulitan menengah', 100, 110, 30, 35, 45, 3);

-- 10. Insert sample questions (TWK)
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES 
(1, 'TWK', 'Pancasila', 'Sila Pancasila yang menjadi dasar dan tujuan dalam pembangunan nasional adalah...', 'Sila Pertama', 'Sila Kedua', 'Sila Ketiga', 'Sila Keempat', 'Sila Kelima', 'E', 'Sila Kelima (Keadilan Sosial Bagi Seluruh Rakyat Indonesia) menjadi dasar dan tujuan dalam pembangunan nasional.', 'medium', 1),
(1, 'TWK', 'UUD 1945', 'Menurut UUD 1945, kekuasaan membentuk undang-undang berada di tangan...', 'Presiden', 'DPR', 'MPR', 'MA', 'MK', 'B', 'Menurut Pasal 20 ayat (1) UUD 1945, kekuasaan membentuk undang-undang berada di tangan DPR.', 'easy', 2),
(1, 'TWK', 'NKRI', 'Bentuk negara Indonesia adalah...', 'Kerajaan', 'Republik', 'Federasi', 'Konfederasi', 'Monarki', 'B', 'Indonesia adalah negara kesatuan yang berbentuk republik.', 'easy', 3);

-- 11. Insert sample questions (TIU)
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES 
(1, 'TIU', 'Logika', 'Jika semua A adalah B, dan semua B adalah C, maka...', 'Semua A adalah C', 'Semua C adalah A', 'Beberapa A adalah C', 'Tidak ada hubungan A dan C', 'Semua C adalah B', 'A', 'Berdasarkan silogisme, jika semua A adalah B dan semua B adalah C, maka semua A adalah C.', 'medium', 31),
(1, 'TIU', 'Matematika', 'Berapakah hasil dari 15% dari 200?', '20', '25', '30', '35', '40', 'C', '15% dari 200 = 15/100 × 200 = 30', 'easy', 32),
(1, 'TIU', 'Bahasa Indonesia', 'Kata yang berantonim dengan "menggembirakan" adalah...', 'Menyenangkan', 'Membahagiakan', 'Menyedihkan', 'Mengasyikkan', 'Menghiburkan', 'C', 'Antonim dari "menggembirakan" adalah "menyedihkan".', 'easy', 33);

-- 12. Insert sample questions (TKP)
INSERT INTO questions (session_id, category, subcategory, question_text, option_a, option_b, option_c, option_d, option_e, correct_answer, explanation, difficulty, order_number) VALUES 
(1, 'TKP', 'Pelayanan Publik', 'Ketika ada warga yang mengeluh tentang pelayanan yang lambat, sikap yang tepat adalah...', 'Mengabaikan keluhan', 'Membalas dengan kasar', 'Mendengarkan dan berusaha memperbaiki', 'Menyalahkan warga', 'Mengalihkan ke bagian lain', 'C', 'Sikap yang tepat adalah mendengarkan keluhan dan berusaha memperbaiki pelayanan.', 'medium', 66),
(1, 'TKP', 'Integritas', 'Jika menemukan uang di kantor, tindakan yang tepat adalah...', 'Mengambil untuk diri sendiri', 'Mengabaikan saja', 'Menyerahkan kepada atasan', 'Membagikan dengan teman', 'Menyembunyikan', 'C', 'Tindakan yang tepat adalah menyerahkan kepada atasan untuk ditindaklanjuti.', 'easy', 67),
(1, 'TKP', 'Kerjasama', 'Dalam bekerja tim, jika ada perbedaan pendapat, sikap yang tepat adalah...', 'Memaksakan pendapat sendiri', 'Mengabaikan pendapat lain', 'Mendiskusikan untuk mencapai kesepakatan', 'Mengundurkan diri dari tim', 'Menyalahkan anggota lain', 'C', 'Sikap yang tepat adalah mendiskusikan untuk mencapai kesepakatan bersama.', 'medium', 68);

-- 13. Update packages untuk menghubungkan dengan sesi
UPDATE packages SET session_count = 3 WHERE id = 1;
UPDATE packages SET session_count = 5 WHERE id = 2;
UPDATE packages SET session_count = 10 WHERE id = 3;

-- 14. Insert package_sessions untuk menghubungkan paket dengan sesi
INSERT INTO package_sessions (package_id, session_id, order_number) VALUES 
(1, 1, 1),
(1, 2, 2),
(1, 3, 3),
(2, 1, 1),
(2, 2, 2),
(2, 3, 3),
(3, 1, 1),
(3, 2, 2),
(3, 3, 3);

-- 15. Hapus backup table (opsional)
-- DROP TABLE IF EXISTS sessions_backup;

SELECT 'Database updated successfully!' as message;