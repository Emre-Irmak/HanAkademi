-- Supabase SQL Migration Script for Han Akademi

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Delete existing tables if they exist (Be careful!)
-- DROP TABLE IF EXISTS achievements, admins, announcements, classes, events, faq, globals, global_lists, jobs, messages, news, slides, teachers;

-- 1. achievements
CREATE TABLE achievements (
  id varchar(50) PRIMARY KEY,
  title varchar(255) NOT NULL,
  description text NOT NULL,
  year integer NOT NULL,
  category varchar(100) NOT NULL,
  students jsonb NOT NULL,
  "hasDetails" boolean DEFAULT true
);

-- 2. admins
CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  username varchar(50) UNIQUE NOT NULL,
  password varchar(255) NOT NULL
);

-- 3. announcements
CREATE TABLE announcements (
  id varchar(50) PRIMARY KEY,
  title varchar(255) NOT NULL,
  date varchar(50) NOT NULL,
  importance varchar(50) NOT NULL,
  content text NOT NULL,
  "hasDetails" boolean DEFAULT true
);

-- 4. classes
CREATE TABLE classes (
  id varchar(50) PRIMARY KEY,
  grade integer NOT NULL,
  name varchar(100) NOT NULL,
  "studentCount" integer NOT NULL,
  teachers jsonb NOT NULL,
  image varchar(255) NOT NULL,
  description text NOT NULL,
  lessons jsonb NOT NULL,
  activities jsonb NOT NULL,
  goals jsonb NOT NULL
);

-- 5. events
CREATE TABLE events (
  id varchar(50) PRIMARY KEY,
  title varchar(255) NOT NULL,
  date varchar(50) NOT NULL,
  time varchar(50) NOT NULL,
  location varchar(255) NOT NULL,
  category varchar(100) NOT NULL,
  image varchar(255) NOT NULL,
  description text NOT NULL,
  "hasDetails" boolean DEFAULT true
);

-- 6. faq
CREATE TABLE faq (
  id varchar(50) PRIMARY KEY,
  question text NOT NULL,
  answer text NOT NULL
);

-- 7. globals
CREATE TABLE globals (
  key_name varchar(255) PRIMARY KEY,
  value_text text NOT NULL
);

-- 8. global_lists
CREATE TABLE global_lists (
  list_key varchar(255) PRIMARY KEY,
  json_data jsonb NOT NULL
);

-- 9. jobs
CREATE TABLE jobs (
  id varchar(50) PRIMARY KEY,
  position varchar(255) NOT NULL,
  department varchar(255) NOT NULL,
  type varchar(100) NOT NULL,
  qualifications jsonb NOT NULL
);

-- 10. messages
CREATE TABLE messages (
  id varchar(50) PRIMARY KEY,
  name varchar(255) NOT NULL,
  email varchar(255) NOT NULL,
  phone varchar(100),
  message text NOT NULL,
  date varchar(100) NOT NULL,
  read_status boolean DEFAULT false
);

-- 11. news
CREATE TABLE news (
  id varchar(50) PRIMARY KEY,
  title varchar(255) NOT NULL,
  date varchar(50) NOT NULL,
  category varchar(100) NOT NULL,
  image varchar(255) NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  "hasDetails" boolean DEFAULT true
);

-- 12. slides
CREATE TABLE slides (
  id varchar(50) PRIMARY KEY,
  image varchar(255) NOT NULL,
  title varchar(255) NOT NULL
);

-- 13. teachers
CREATE TABLE teachers (
  id varchar(50) PRIMARY KEY,
  name varchar(255) NOT NULL,
  title varchar(255) NOT NULL,
  department varchar(255) NOT NULL,
  image varchar(255) NOT NULL,
  bio text NOT NULL
);

-- DATA INSERTION --

-- achievements
INSERT INTO achievements (id, title, description, year, category, students, "hasDetails") VALUES
('1771632263246', 'Yeni Başarı', 'Yeni başarı açıklaması', 2026, 'Genel', '["Öğrenci Adı","Yeni Öğrenci","Yeni Öğrenci","Yeni Öğrenci","Yeni Öğrenci","Yeni Öğrenci"]', true),
('1771632265363', 'Yeni Başarı', 'Yeni başarı açıklaması', 2026, 'Genel', '["Öğrenci Adı"]', true),
('1771632267095', 'Yeni Başarı', 'Yeni başarı açıklaması', 2026, 'Genel', '["Öğrenci Adı"]', true),
('1771634673765', 'Yeni Başarı', 'Yeni başarı açıklaması', 2026, 'Genel', '["Öğrenci Adı"]', true),
('1771634674963', 'Yeni Başarı', 'Yeni başarı açıklaması', 2026, 'Genel', '["Öğrenci Adı"]', true);

-- admins
INSERT INTO admins (id, username, password) VALUES
(1, 'admin1', 'Q8p74a01'),
(2, 'admin2', 'AGk658f9'),
(3, 'admin3', '96f8ss5L');

-- announcements
INSERT INTO announcements (id, title, date, importance, content, "hasDetails") VALUES
('1771632268969', 'Yeni Duyuru', '2026-02-21', 'normal', 'Duyuru içeriği buraya gelecek.', true),
('1771632272990', 'Yeni Duyuru', '2026-02-21', 'normal', 'Duyuru içeriği buraya gelecek.', true),
('1771632275077', 'Yeni Duyuru', '2026-02-21', 'urgent', 'Duyuru içeriği buraya gelecek.', true),
('1771634692645', 'Yeni Duyuru', '2026-02-21', 'urgent', 'Duyuru içeriği buraya gelecek.', true),
('1772234680372', 'Yeni Duyuru', '2026-02-27', 'normal', 'Duyuru içeriği buraya gelecek.', true);

-- classes
INSERT INTO classes (id, grade, name, "studentCount", teachers, image, description, lessons, activities, goals) VALUES
('1771634814367', 5, '5. Sınıf Yeni', 0, '["Yeni Öğretmen"]', 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop', 'Yeni sınıf açıklaması', '[]', '[]', '[]'),
('1771634815211', 5, '5. Sınıf Yeni', 0, '["Yeni Öğretmen"]', 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop', 'Yeni sınıf açıklaması', '[]', '[]', '[]'),
('1771634817130', 6, '6. Sınıf Yeni', 0, '["Yeni Öğretmen"]', 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop', 'Yeni sınıf açıklaması', '[]', '[]', '[]'),
('1771634818201', 7, '7. Sınıf Yeni', 0, '["Yeni Öğretmen"]', 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop', 'Yeni sınıf açıklaması', '[]', '[]', '[]'),
('1771634819261', 8, '8. Sınıf Yeni', 0, '["Yeni Öğretmen"]', 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop', 'Yeni sınıf açıklaması', '[{"subject":"Yeni Ders","hours":2,"desc":"Ders açıklaması"},{"subject":"Yeni Ders","hours":2,"desc":"Ders açıklaması"},{"subject":"Yeni Ders","hours":2,"desc":"Ders açıklaması"}]', '["Yeni Etkinlik","Yeni Etkinlik","Yeni Etkinlik"]', '["Yeni Hedef","Yeni Hedef","Yeni Hedef","Yeni Hedef"]'),
('1771634820247', 8, '8. Sınıf Yeni', 0, '["Yeni Öğretmen"]', 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop', 'Yeni sınıf açıklaması', '[]', '[]', '[]'),
('1771634821376', 8, '8. Sınıf Yeni', 0, '["Yeni Öğretmen"]', 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop', 'Yeni sınıf açıklaması', '[]', '[]', '[]'),
('1771641510849', 5, '5. Sınıf Yeni', 0, '["Yeni Öğretmen"]', 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop', 'Yeni sınıf açıklaması', '[{"subject":"Yeni Ders","hours":2,"desc":"Ders açıklaması"},{"subject":"Yeni Ders","hours":2,"desc":"Ders açıklaması"}]', '["Yeni Etkinlik","Yeni Etkinlik","Yeni Etkinlik","Yeni Etkinlik"]', '["Yeni Hedef","Yeni Hedef","Yeni Hedef","Yeni Hedef","Yeni Hedef"]');

-- events
INSERT INTO events (id, title, date, time, location, category, image, description, "hasDetails") VALUES
('1771633946860', 'Yeni Etkinlik Başlığı', '2026-04-01', '10:00 - 12:00', 'Etkinlik Alanı', 'Genel', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', 'Etkinlik açıklaması buraya gelecek.', true),
('1771633947924', 'Yeni Etkinlik Başlığı', '2026-04-01', '10:00 - 12:00', 'Etkinlik Alanı', 'Genel', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', 'Etkinlik açıklaması buraya gelecek.', true),
('1771633949210', 'Yeni Etkinlik Başlığı', '2026-04-01', '10:00 - 12:00', 'Etkinlik Alanı', 'Genel', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', 'Etkinlik açıklaması buraya gelecek.', true),
('1771634661229', 'Yeni Etkinlik Başlığı', '2026-04-01', '10:00 - 12:00', 'Etkinlik Alanı', 'Genel', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', 'Etkinlik açıklaması buraya gelecek.', true),
('1771634661807', 'Yeni Etkinlik Başlığı', '2026-04-01', '10:00 - 12:00', 'Etkinlik Alanı', 'Genel', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', 'Etkinlik açıklaması buraya gelecek.', true),
('1772229759747', 'Yeni Etkinlik Başlığı', '2026-04-01', '10:00 - 12:00', 'Etkinlik Alanı', 'Genel', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', 'Etkinlik açıklaması buraya gelecek.', true),
('1772234195790', 'Yeni Etkinlik Başlığı', '2026-04-01', '10:00 - 12:00', 'Etkinlik Alanı', 'Genel', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', 'Etkinlik açıklaması buraya gelecek.', true);

-- faq
INSERT INTO faq (id, question, answer) VALUES
('1771640234216', 'Yeni Soru?', 'Yeni cevap buraya gelecek.'),
('1771640240550', 'Yeni Soru?', 'Yeni cevap buraya gelecek.'),
('1771640244881', 'Yeni Soru?', 'Yeni cevap buraya gelecek.');

-- globals
INSERT INTO globals (key_name, value_text) VALUES
('basarilar.ach.1771632263246.student.1', 'Yeni Öğrenci'),
('basarilar.ach.1771632263246.student.2', 'Yeni Öğrenci'),
('basarilar.hero.desc', ''),
('basarilar.hero.title', 'Başarılarımız'),
('class_img_1771634814367', 'http://localhost:3001/uploads/1771639698186-175495132.png'),
('class_img_1771634815211', 'http://localhost:3001/uploads/1771639705896-714545433.png'),
('class_img_detail_1771634814367', 'http://localhost:3001/uploads/1771680867120-321799908.png'),
('class.1771634814367.image', 'http://localhost:3001/uploads/1771642599482-654107620.png'),
('class.1771634814367.name', '5. Sınıf Yeni'),
('class.1771634815211.image', 'http://localhost:3001/uploads/1771642595526-121958995.png'),
('class.1771634817130.image', 'http://localhost:3001/uploads/1771642591640-822730935.png'),
('class.1771634818201.image', 'http://localhost:3001/uploads/1771642603203-923571268.png'),
('duyuru.1771632268969.content', ''),
('egitim.level.1.feature.2', 'Yeni Özellik'),
('egitim.level.1.grade', 'Yeni Sınıf'),
('egitim.levels.title', 'Eğitim Seviyeleri'),
('egitim.methods.image', 'http://localhost:3001/uploads/1771680876581-722874244.png'),
('egitim.why.0.desc', 'Her öğrencinin başarısı için net hedefler belirliyoruz ve işlerine devam ediyoruz.'),
('egitim.why.0.icon', '🎯'),
('egitim.why.0.title', 'Hedef Odaklı Eğitim'),
('etkinlikler.list.title', 'Yaklaşan Etkinlikler'),
('event_img_1771633947924', 'http://localhost:3001/uploads/1771639594439-882525443.png'),
('event.1771633946860.date', '2026-04-01'),
('event.1771633946860.extendedContent', 'Etkinliğin tam programı, konuşmacılar veya katılımcı bilgileri gibi daha fazla detayı buraya girebilirsiniz.'),
('event.1771633946860.title', 'Yeni Etkinlik asdasd'),
('footer.address', 'Adana, Türkiye'),
('footer.desc', 'Kaliteli eğitim sunarak geleceğin liderlerini yetiştiriyoruz.'),
('footer.email', 'info@hanakademi.com'),
('footer.phone', '(0312) 123 45 67'),
('footer.socials.1771641537395.icon', 'Instagram'),
('footer.socials.1771641623283.icon', 'Instagram'),
('footer.socials.fb.icon', 'Facebook'),
('footer.socials.fb.url', 'https://facebook.com'),
('footer.socials.tw.icon', 'Twitter'),
('footer.socials.tw.url', 'https://twitter.com'),
('home.classes.title', 'Sınıflarımız'),
('home.feature.1771641504669.desc', 'Her öğrencimize haftalık program hazırlayıp ilerlemelerini takip ediyoruz'),
('home.feature.1771641504669.title', 'Öğrenciye Özel Programlar'),
('home.feature.basarili.desc', 'Yüzde 95 başarı oranı ile öğrencilerimiz gurur kaynağımız.'),
('home.feature.basarili.icon', '🏆'),
('home.feature.basarili.title', 'Başarılı Öğrenciler'),
('home.feature.deneyimli.desc', 'Alanında uzman ve deneyimli öğretmen ve rehberlerimiz.'),
('home.feature.deneyimli.icon', '👨‍🏫'),
('home.feature.deneyimli.title', 'Deneyimli Kadro'),
('home.feature.modern.desc', 'Az sayıda öğrencili geniş dersliklerimizde öğrencilerimize özel ders seviyesinde eğitim veriyoruz.'),
('home.feature.modern.title', 'Modern Derslikler'),
('home.features.title', 'Neden Adana Han Akademi?'),
('home.hero.bgvideo', 'http://localhost:3001/uploads/1772230071625-772713370.mp4'),
('home.hero.desc', 'Adana Han Akademi''de kaliteli eğitim, modern öğretim yöntemleri ve kişisel gelişim bir arada. Öğrencilerimizin potansiyelini ortaya çıkarmak için buradayız.'),
('home.hero.title', 'Geleceğiniz Burada Başlıyor'),
('home.intro.video', 'http://localhost:3001/uploads/1772230084674-291932764.mp4'),
('home.slide.1771633405150.image', 'http://localhost:3001/uploads/1771639920842-109154213.png'),
('home.slide.1771633787245.image', 'http://localhost:3001/uploads/1771639913853-259656358.png'),
('home.slide.1771633806206.image', 'http://localhost:3001/uploads/1771639907417-747467457.png'),
('home.slide.1771639650497.image', 'http://localhost:3001/uploads/1771639900143-604401762.png'),
('home.slide.1772229438844.title', 'Yeni Slayt Başlığı'),
('ik.apply.text', 'Özgeçmiş ve motivasyon mektubunuzu hr@hanakademi.com adresine gönderin.'),
('ik.why.1771640501565.desc', 'Açıklama.'),
('iletisim.contact.0.icon', '☎️'),
('iletisim.contact.1.icon', '📧'),
('iletisim.contact.1.title', 'Email'),
('iletisim.contact.1771635432144.title', 'tel'),
('iletisim.contact.1771635432893.title', 'telephone'),
('iletisim.contact.1771635507771.content', 'info@hanakademi.com'),
('iletisim.contact.1771636644915.content', '+ 90 545 655 80 90'),
('iletisim.contact.1771636644915.icon', '☎️'),
('iletisim.contact.1771636644915.subtext', ''),
('iletisim.contact.1771636644915.title', 'Telefon'),
('iletisim.contact.1771636708988.content', 'hanakademi@gmail.com'),
('iletisim.contact.1771636708988.icon', '📧'),
('iletisim.contact.1771636708988.subtext', ''),
('iletisim.contact.1771636708988.title', 'E-mail'),
('iletisim.contact.1771636744716.content', 'Kozan Cad. No:502 D:a Orhangazi, Kozan Cad. No:502 D:a, 01250 Sarıçam/Adana'),
('iletisim.contact.1771636744716.icon', '📍'),
('iletisim.contact.1771636744716.subtext', ''),
('iletisim.contact.1771636744716.title', 'Konum'),
('iletisim.contact.3.title', 'Tel'),
('iletisim.hero.desc', ''),
('iletisim.hero.title', ''),
('iletisim.hours.sat.time', '09:00 - 13:00'),
('iletisim.hours.sun.label', ''),
('iletisim.hours.sun.time', 'Kapalı'),
('kurumsal.ataturk.1771642836267.text', 'Cumhuriyetçilik: Halkın kendi kendini yönetmesi esastır.'),
('kurumsal.ataturk.1771642847004.text', 'Milliyetçilik: Milletin birlik ve beraberliğini güçlendirmeyi amaçlar.'),
('kurumsal.ataturk.1771642871465.text', 'ata'),
('kurumsal.ataturk.1771642888821.text', 'Halkçılık: Herkes kanun önünde eşittir, ayrıcalık yoktur.'),
('kurumsal.ataturk.1771642889233.text', 'Laiklik: Din ve devlet işleri birbirinden ayrıdır.'),
('kurumsal.ataturk.1771643136090.text', 'Devletçilik: Ekonomide devlet gerektiğinde aktif rol alır.'),
('kurumsal.ataturk.1772230729838.text', 'İnkılapçılık: Sürekli yenilik ve ilerleme hedeflenir.'),
('kurumsal.ataturk.image', 'http://localhost:3001/uploads/1772230404397-102729748.jpg'),
('kurumsal.ataturk.title', 'Atatürk İlkeleri'),
('kurumsal.felsefe.1771643121834.desc', 'Maria Montessori'),
('kurumsal.felsefe.1771643121834.title', '“Eğitimin amacı çocuğun öğrenme isteğini uyandırmaktır.”'),
('kurumsal.felsefe.1772231184044.desc', 'Malcolm'),
('kurumsal.felsefe.1772231184044.title', '“Eğitim geleceğin pasaportudur; çünkü yarın bugünden hazırlananlara aittir.”'),
('kurumsal.felsefe.idx_0.desc', 'Albert Einstein'),
('kurumsal.felsefe.idx_0.title', '“Eğitim, gerçekleri öğrenmek değil; zihni düşünmeye alıştırmaktır.”'),
('kurumsal.felsefe.idx_1.desc', 'Immanuel Kant'),
('kurumsal.felsefe.idx_1.title', '“İnsan ancak eğitimle insan olur.”'),
('kurumsal.felsefe.idx_2.title', 'Yeni Kuralasdasda'),
('kurumsal.felsefe.quote', '“Eğitim, dünyayı değiştirmek için kullanabileceğiniz en güçlü silahtır.”                               '),
('kurumsal.history.image', 'http://localhost:3001/uploads/1772230874073-282248151.png'),
('kurumsal.history.p1', 'Han Akademi, ______ yılında ______ tarafından, bireylerin mesleki ve kişisel gelişimlerine katkı sağlamak amacıyla kurulmuştur. Kurulduğu günden bu yana eğitimde kaliteyi, erişilebilirliği ve güncel bilgi aktarımını temel ilke edinmiştir.'),
('kurumsal.history.p2', 'Faaliyetlerine ilk olarak ______ alanında eğitim programlarıyla başlayan kurumumuz, zamanla eğitim yelpazesini genişleterek ______, ______ ve ______ gibi farklı alanlarda da programlar sunmaya başlamıştır. Eğitim içeriklerimiz, alanında uzman eğitmenler ve güncel müfredatlarla sürekli olarak geliştirilmekte ve katılımcıların günümüz iş dünyasına hazır bireyler olarak yetişmesi hedeflenmektedir.'),
('kurumsal.history.p3', 'Han Akademi, bugüne kadar ______’den fazla katılımcıya eğitim vererek onların kariyer yolculuklarına katkıda bulunmuş; kalite odaklı yaklaşımı sayesinde eğitim sektöründe güvenilir ve tercih edilen kurumlar arasında yerini almıştır.                  \nGelecekte de yenilikçi eğitim modelleri, dijital öğrenme çözümleri ve uluslararası standartlara uygun programlarla bireylerin gelişimini desteklemeye devam edecektir.'),
('kurumsal.mgmt.idx_1.role', 'Pozisyon'),
('kurumsal.mgmt.title', 'Yönetim'),
('kurumsal.teachers.ahmet.branch', 'Fizik'),
('kurumsal.teachers.ahmet.image', 'http://localhost:3001/uploads/1771639618154-881939007.png'),
('kurumsal.teachers.ahmet.name', 'Ahmet Yılmaz'),
('kurumsal.teachers.elif.image', 'http://localhost:3001/uploads/1771642629582-401606462.png'),
('siniflar.cls.1771641510849.activity.1', 'Yeni Etkinlikişsdlkalsjd'),
('siniflar.hero.desc', 'Adana Han Akademi''de her sınıf özel bir öğrenme ortamı. Dinamik öğretim yöntemleriyle geleceğin liderleri yetiştiriyoruz.');

-- global_lists
INSERT INTO global_lists (list_key, json_data) VALUES
('duyuru.1771632268969.gallery', '[{"image":"https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop","caption":"Görsel Açıklaması"},{"image":"https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop","caption":"Görsel Açıklaması"}]'),
('egitim.levels', '[{"grade":"Yeni Sınıf","title":"Yeni Başlık","desc":"Yeni Açıklama","features":["Özellik 1","Özellik 2"]},{"grade":"Yeni Sınıf","title":"Yeni Başlık","desc":"Yeni Açıklama","features":["Özellik 1","Özellik 2","Yeni Özellik"]}]'),
('home.features', '[{"id":"kaliteli","icon":"📚","title":"Kaliteli Eğitim","description":"En güncel müfredat ve öğretim yöntemleriyle eğitim sunuyoruz."},{"id":"deneyimli","icon":"👨‍🏫","title":"Deneyimli Kadro","description":"Alanında uzman ve deneyimli öğretmen ve rehberlerimiz."},{"id":"basarili","icon":"🏆","title":"Başarılı Öğrenciler","description":"Yüzde 95 başarı oranı ile öğrencilerimiz gurur kaynağımız."},{"id":"modern","icon":"⚡","title":"Modern Tesisler","description":"Son teknoloji laboratuvar ve bilgisayar sınıflarına sahibiz."},{"id":"1771641504669","icon":"🌟","title":"Yeni Özellik","description":"Özellik açıklaması."}]'),
('ik.why', '[{"id":"anlamli","icon":"🎯","title":"Anlamlı İş","desc":"Geleceğin liderlerini yetiştirme misyonuyla çalışın."},{"id":"profesyonel","icon":"💼","title":"Profesyonel Ortam","desc":"Modern tesislerde ve teknoloji destekli ortamda çalışın."},{"id":"kariyer","icon":"📈","title":"Kariyer Gelişimi","desc":"Sürekli eğitim ve mesleki gelişim fırsatları."},{"id":"takim","icon":"🤝","title":"Takım Ruhu","desc":"Dengeli ve yardımsever bir çalışma ekibi."},{"id":"maas","icon":"💰","title":"Rekabetçi Maaş","desc":"Sektörde rekabetçi ve adil ücretlendirme."},{"id":"katki","icon":"🏆","title":"Başarıya Katkı","desc":"Öğrencilerin başarısını doğrudan etkileme."},{"id":"1771640496747","icon":"🌟","title":"Yeni Özellik","desc":"Açıklama."},{"id":"1771640501565","icon":"🌟","title":"Yeni Özellik","desc":"Açıklama."}]'),
('iletisim.contacts', '[{"id":"1771636644915","icon":"📞","title":"Yeni İletişim","content":"Detay","subtext":"Açıklama"},{"id":"1771636708988","icon":"📞","title":"Yeni İletişim","content":"Detay","subtext":"Açıklama"},{"id":"1771636744716","icon":"📞","title":"Yeni İletişim","content":"Detay","subtext":"Açıklama"}]'),
('kurumsal.ataturk', '[{"id":"1771642836267","text":"Yeni Bir İlke/Açıklama Eklenebilir."},{"id":"1771642847004","text":"Yeni Bir İlke/Açıklama Eklenebilir."},{"id":"1771642888821","text":"Yeni Bir İlke/Açıklama Eklenebilir."},{"id":"1771642889233","text":"Yeni Bir İlke/Açıklama Eklenebilir."},{"id":"1771643136090","text":"Yeni Bir İlke/Açıklama Eklenebilir."},{"id":"1772230729838","text":"Yeni Bir İlke/Açıklama Eklenebilir."}]'),
('kurumsal.felsefe', '[{"title":"Yeni Kural","desc":"Bunun açıklaması buraya gelecek."},{"title":"Yeni Kural","desc":"Bunun açıklaması buraya gelecek."},{"id":"1771643121834","title":"Yeni Kural","desc":"Bunun açıklaması buraya gelecek."},{"id":"1772231184044","title":"Yeni Kural","desc":"Bunun açıklaması buraya gelecek."}]'),
('kurumsal.mgmt', '[{"name":"Yeni Yönetici","role":"Pozisyon","desc":"Açıklaması"},{"name":"Yeni Yönetici","role":"Pozisyon","desc":"Açıklaması"},{"name":"Yeni Yönetici","role":"Pozisyon","desc":"Açıklaması"}]'),
('kurumsal.teachers', '[{"id":"fatma","name":"Fatma Şahin","branch":"Matematik","image":"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"},{"id":"ahmet","name":"Ahmet Yılmaz","branch":"Fizik","image":"https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"},{"id":"elif","name":"Elif Demir","branch":"Edebiyat","image":"https://images.unsplash.com/photo-1580894732444-8ecded790047?w=400&h=400&fit=crop"},{"id":"1772234558971","name":"Yeni Öğretmen","branch":"Branşı","image":"https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=400&h=400&fit=crop"}]'),
('test', '["test"]');

-- jobs
INSERT INTO jobs (id, position, department, type, qualifications) VALUES
('1771640517005', 'Yeni Pozisyon', 'Bölüm', 'Tam Zamanlı', '["Yeni nitelik 1","Yeni nitelik 2"]'),
('1771640520084', 'Yeni Pozisyon', 'Bölüm', 'Tam Zamanlı', '["Yeni nitelik 1","Yeni nitelik 2"]'),
('1771640522282', 'Yeni Pozisyon', 'Bölüm', 'Tam Zamanlı', '["Yeni nitelik 1","Yeni nitelik 2"]');

-- messages
INSERT INTO messages (id, name, email, phone, message, date, read_status) VALUES
('1771632249199', 'Emre IRMAK', 'irmakemre2022@gmail.com', '05411032227', 'sadasdasda', '2026-02-21T00:04:09.199Z', true),
('1771636783163', 'Emre IRMAK', 'irmakemre2022@gmail.com', '05411032227', 'Kozan Cad. No:502 D:a\nOrhangazi, Kozan Cad. No:502 D:a, 01250 Sarıçam/Adana', '2026-02-21T01:19:43.163Z', true),
('1771636795341', 'Emre IRMAK', 'irmakemre2022@gmail.com', '05411032227', 'asdasdasdasd', '2026-02-21T01:19:55.341Z', true),
('1772233657625', 'Emre IRMAK', 'irmakemre2022@gmail.com', '05411032227', 'dgsdajkhsdlkajdkasjdlkaslkd', '2026-02-27T23:07:37.625Z', true),
('1772234235969', 'Emre IRMAK', 'irmakemre2022@gmail.com', '05411032227', 'asdamsdhajsdaşdsl', '2026-02-27T23:17:15.969Z', true),
('1772234703573', 'Emre IRMAK', 'irmakemre2022@gmail.com', '05411032227', 'deneme ', '2026-02-27T23:25:03.573Z', true);

-- news
INSERT INTO news (id, title, date, category, image, excerpt, content, "hasDetails") VALUES
('1771632286103', 'Yeni Yayın Başlığı', '2026-02-21', 'Haberler', 'https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=800&h=400&fit=crop', 'Yayının kısa özeti burada yer alacak.', 'Yayının tam içeriği burada bulunacak. Öğrencilerimiz ve velilerimiz detaylara buradan ulaşabilir.', true),
('1771632289030', 'Yeni Yayın Başlığı', '2026-02-21', 'Haberler', 'https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=800&h=400&fit=crop', 'Yayının kısa özeti burada yer alacak.', 'Yayının tam içeriği burada bulunacak. Öğrencilerimiz ve velilerimiz detaylara buradan ulaşabilir.', true),
('1772229807709', 'Yeni Yayın Başlığı', '2026-02-27', 'Haberler', 'https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=800&h=400&fit=crop', 'Yayının kısa özeti burada yer alacak.', 'Yayının tam içeriği burada bulunacak. Öğrencilerimiz ve velilerimiz detaylara buradan ulaşabilir.', true);

-- slides
INSERT INTO slides (id, image, title) VALUES
('1772229323422', 'http://localhost:3001/uploads/1772229323414-322364090.webp', 'Yeni Slayt Başlığı'),
('1772229362063', 'http://localhost:3001/uploads/1772229362060-978307697.webp', 'Yeni Slayt Başlığı'),
('1772229378696', 'http://localhost:3001/uploads/1772229378692-509381552.webp', 'Yeni Slayt Başlığı'),
('1772229438844', 'http://localhost:3001/uploads/1772229438835-40334781.jpeg', 'Yeni Slayt Başlığı');

-- teachers (if any, currently empty in SQL)
-- INSERT INTO teachers (id, name, title, department, image, bio) VALUES ...

-- RLS (Row Level Security) - Disabling for all tables as requested
ALTER TABLE achievements DISABLE ROW LEVEL SECURITY;
ALTER TABLE admins DISABLE ROW LEVEL SECURITY;
ALTER TABLE announcements DISABLE ROW LEVEL SECURITY;
ALTER TABLE classes DISABLE ROW LEVEL SECURITY;
ALTER TABLE events DISABLE ROW LEVEL SECURITY;
ALTER TABLE faq DISABLE ROW LEVEL SECURITY;
ALTER TABLE globals DISABLE ROW LEVEL SECURITY;
ALTER TABLE global_lists DISABLE ROW LEVEL SECURITY;
ALTER TABLE jobs DISABLE ROW LEVEL SECURITY;
ALTER TABLE messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE news DISABLE ROW LEVEL SECURITY;
ALTER TABLE slides DISABLE ROW LEVEL SECURITY;
ALTER TABLE teachers DISABLE ROW LEVEL SECURITY;
