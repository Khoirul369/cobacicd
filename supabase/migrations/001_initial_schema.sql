-- Profile (single row for hero section)
CREATE TABLE profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  avatar_url TEXT,
  email TEXT NOT NULL DEFAULT '',
  phone TEXT,
  location TEXT,
  resume_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Portfolio items
CREATE TABLE portfolio_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  project_url TEXT,
  github_url TEXT,
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  sort_order INT NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Work experience
CREATE TABLE experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company TEXT NOT NULL,
  position TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Skills
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  proficiency INT NOT NULL DEFAULT 80 CHECK (proficiency >= 0 AND proficiency <= 100),
  icon TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Social links
CREATE TABLE social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  url TEXT NOT NULL,
  icon TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

-- Contact form messages
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can read profile" ON profile FOR SELECT USING (true);
CREATE POLICY "Public can read portfolio" ON portfolio_items FOR SELECT USING (true);
CREATE POLICY "Public can read experiences" ON experiences FOR SELECT USING (true);
CREATE POLICY "Public can read skills" ON skills FOR SELECT USING (true);
CREATE POLICY "Public can read social links" ON social_links FOR SELECT USING (true);

-- Public can submit contact messages
CREATE POLICY "Public can insert contact messages" ON contact_messages FOR INSERT WITH CHECK (true);

-- Authenticated admin policies (full CRUD)
CREATE POLICY "Admin can manage profile" ON profile FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin can manage portfolio" ON portfolio_items FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin can manage experiences" ON experiences FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin can manage skills" ON skills FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin can manage social links" ON social_links FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin can manage contact messages" ON contact_messages FOR ALL USING (auth.role() = 'authenticated');

-- Seed default profile
INSERT INTO profile (name, title, bio, email, phone, location) VALUES (
  'Rizky Pratama',
  'Full Stack Developer & UI Enthusiast',
  'Halo! Saya Rizky, developer asal Bandung yang suka bikin aplikasi web yang rapi dan enak dipakai. Sudah 5+ tahun ngoprek di dunia web, dari landing page sederhana sampai sistem internal perusahaan. Saat ini fokus di Next.js, React, dan Supabase.',
  'rizky.pratama@email.com',
  '+62 812-3456-7890',
  'Bandung, Indonesia'
);

-- Seed sample portfolio
INSERT INTO portfolio_items (title, description, project_url, github_url, tech_stack, sort_order, is_featured) VALUES
  ('Warung Online', 'Website toko online UMKM dengan katalog produk, keranjang belanja, dan dashboard admin. Klien bisa kelola stok sendiri tanpa ribet.', 'https://example.com/warung', 'https://github.com/rizky/warung-online', ARRAY['Next.js', 'Supabase', 'Midtrans'], 1, true),
  ('Absensi Karyawan', 'Sistem absensi karyawan berbasis web dengan fitur clock-in/out, laporan kehadiran bulanan, dan export ke Excel.', 'https://example.com/absensi', 'https://github.com/rizky/absensi-app', ARRAY['React', 'Laravel', 'MySQL'], 2, true),
  ('Booking Lapangan Futsal', 'Aplikasi booking lapangan futsal real-time. User bisa lihat jadwal kosong, booking, dan bayar lewat QRIS.', 'https://example.com/futsal', NULL, ARRAY['Next.js', 'Prisma', 'PostgreSQL'], 3, true),
  ('Blog Pribadi', 'Blog sederhana buat nulis catatan coding dan tutorial. Support markdown dan dark mode.', 'https://example.com/blog', 'https://github.com/rizky/my-blog', ARRAY['Astro', 'Tailwind CSS'], 4, false),
  ('Kasir Toko Kelontong', 'Aplikasi kasir offline-first buat toko kelontong. Bisa jalan tanpa internet, sync otomatis kalau online.', NULL, 'https://github.com/rizky/kasir-app', ARRAY['Vue.js', 'IndexedDB', 'PWA'], 5, false);

-- Seed sample experiences
INSERT INTO experiences (company, position, description, start_date, end_date, is_current, sort_order) VALUES
  ('CV Solusi Digital Nusantara', 'Senior Full Stack Developer', 'Ngurusin tim 4 orang, bikin arsitektur microservice buat sistem inventory perusahaan retail. Stack utama: Next.js + Supabase + Docker.', '2023-03-01', NULL, true, 1),
  ('PT Kreasi Web Indonesia', 'Full Stack Developer', 'Develop fitur payment gateway dan integrasi API pihak ketiga. Juga handle bug fixing dan code review buat junior dev.', '2021-01-15', '2023-02-28', false, 2),
  ('Freelance (Upwork & Sribulancer)', 'Web Developer', 'Ngerjain 20+ project freelance: company profile, landing page, sistem booking, dan toko online. Klien dari Indonesia, Malaysia, dan Singapura.', '2019-06-01', '2020-12-31', false, 3),
  ('Kampus Institut Teknologi Bandung', 'Asisten Praktikum Pemrograman Web', 'Bantu dosen ngajar HTML, CSS, JavaScript, dan PHP ke mahasiswa semester 3. Bikin modul praktikum dan soal ujian.', '2018-08-01', '2019-05-31', false, 4);

-- Seed sample skills
INSERT INTO skills (name, category, proficiency, sort_order) VALUES
  ('Next.js', 'Frontend', 92, 1),
  ('React', 'Frontend', 95, 2),
  ('TypeScript', 'Frontend', 88, 3),
  ('Tailwind CSS', 'Frontend', 93, 4),
  ('Vue.js', 'Frontend', 70, 5),
  ('Node.js', 'Backend', 82, 6),
  ('Laravel', 'Backend', 75, 7),
  ('Supabase', 'Backend', 90, 8),
  ('PostgreSQL', 'Database', 80, 9),
  ('MySQL', 'Database', 78, 10),
  ('Docker', 'DevOps', 65, 11),
  ('Git & GitHub', 'Tools', 92, 12),
  ('Figma', 'Design', 72, 13);

-- Seed social links
INSERT INTO social_links (platform, url, sort_order) VALUES
  ('GitHub', 'https://github.com/rizkypratama', 1),
  ('LinkedIn', 'https://linkedin.com/in/rizkypratama', 2),
  ('Instagram', 'https://instagram.com/rizky.dev', 3),
  ('Email', 'mailto:rizky.pratama@email.com', 4);

-- Seed sample contact messages
INSERT INTO contact_messages (name, email, subject, message, is_read) VALUES
  ('Andi Wijaya', 'andi@tokoabc.com', 'Penawaran Kerja Website', 'Halo Rizky, kami butuh developer buat bikin website toko online. Budget sekitar 15-20 juta. Bisa diskusi?', false),
  ('Siti Nurhaliza', 'siti@startup.co.id', 'Kolaborasi Project', 'Hai, saya founder startup edukasi. Tertarik kolaborasi buat platform kursus online. Bisa ketemuan minggu depan?', true),
  ('Budi Hartono', 'budi.h@gmail.com', 'Tanya soal freelance', 'Mas Rizky, berapa rate freelance per jam? Saya butuh bantuan migrasi website dari WordPress ke Next.js.', false);
