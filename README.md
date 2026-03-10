# Han Akademi - Dershane / Eğitim Kurumu Web Sitesi

Han Akademi, öğrencilere yönelik eğitim hizmetleri sunan bir dershane/eğitim kurumu için geliştirilmiş, tam kapsamlı ve dinamik bir web uygulamasıdır. Proje, hem öğrencilere ve velilere kurumu tanıtan modern bir arayüz sunmakta hem de yöneticilerin site içeriğini kolayca güncelleyebileceği entegre bir "Admin Modu" barındırmaktadır.

## 🚀 Kullanılan Teknolojiler

Proje, modern web geliştirme standartlarına uygun olarak tasarlanmış bir Full-Stack uygulamadır.

### Frontend (İstemci Tarafı)
- **React 19:** Kullanıcı arayüzünü oluşturmak için kullanılan temel modern JavaScript kütüphanesi.
- **TypeScript:** Koda tip güvenliği sağlayarak hata oranını düşüren ve geliştirici deneyimini artıran dil.
- **Vite:** Çok hızlı bir geliştirme sunucusu ve build aracı.
- **Tailwind CSS:** Modern, utility-first CSS framework'ü. Hızlı ve responsive tasarımlar yapabilmeyi sağlar.
- **Framer Motion:** Sitedeki pürüzsüz ve profesyonel animasyonların/geçişlerin yönetimini sağlayan kütüphane.
- **React Router DOM:** Sayfalar arası yönlendirme (routing) işlemleri için kullanıldı.
- **Lucide React:** Modern ve temiz ikon seti.
- **Axios:** Backend API ile haberleşmek (HTTP istekleri atmak) için kullanıldı.

### Backend (Sunucu Tarafı) & Veritabanı
- **Node.js & Express.js:** Sunucu tarafı API mimarisi ve HTTP isteklerinin yönetimi için kullanıldı.
- **Supabase (PostgreSQL):** Bulut tabanlı veritabanı yönetim sistemi. Dinamik veriler (sınıflar, duyurular, etkinlikler, mesajlar vb.) PostgreSQL üzerinde tutulur.
- **@supabase/supabase-js:** Veritabanı işlemleri için kullanılan resmi Supabase istemci kütüphanesi.
- **Multer:** Admin paneli üzerinden sisteme yüklenen resimlerin dosya sistemine (`uploads` klasörü) kaydedilmesini sağlayan middleware.
- **CORS & Dotenv:** Güvenlik politikaları ve ortam değişkenleri yönetimi.

---

## 🏗️ Sitede Bulunan Bölümler ve Sayfalar (Frontend Detayları)

Site, bir eğitim kurumunun ihtiyaç duyabileceği tüm modülleri içerir:

1. **Ana Sayfa (`Home.tsx`):**
   - Karşılama slider'ı, öne çıkan duyurular, istatistikler, misyon/vizyon özetleri.
2. **Kurumsal (`Kurumsal.tsx`):**
   - Kurumun tarihçesi, eğitim felsefesi, kurucu mesajı ve öğretmen kadrosu detaylı bir şekilde listelenir.
3. **Eğitim (`Egitim.tsx`):**
   - Kurumun uyguladığı eğitim modelleri, rehberlik hizmetleri ve branş dersleri hakkında bilgiler.
4. **Sınıflar (`Siniflar.tsx`):**
   - Farklı yaş/sınıf gruplarına (LGS, YKS, Ara Sınıflar) yönelik sunulan programların detayları.
5. **Yayınlar (`Yayinlar.tsx` & `YayinDetay.tsx`):**
   - Kurumda kullanılan soru bankaları, deneme sınavları ve konu anlatımlı materyallerin tanıtımı.
6. **Etkinlikler (`Etkinlikler.tsx` & `EtkinlikDetay.tsx`):**
   - Gerçekleşecek veya gerçekleşmiş seminer, kamp, gezi gibi organizasyonların listelendiği bölüm.
7. **Başarılar (`Basarilar.tsx` & `BasariDetay.tsx`):**
   - Kurumun geçmiş yıllardaki YKS/LGS Türkiye dereceleri, yerleştirme istatistikleri ve şampiyon öğrencilerin listesi.
8. **Duyurular (`Duyurular.tsx` & `DuyuruDetay.tsx`):**
   - Veli ve öğrencileri ilgilendiren önemli haberler, sınav tarihleri, tatil günleri gibi ilanlar.
9. **İnsan Kaynakları (`InsanKaynaklari.tsx`):**
   - Kurumdaki açık pozisyonların listelendiği ve potansiyel öğretmenlerin/çalışanların başvuru yapabileceği platform.
10. **SSS (Sıkça Sorulan Sorular) (`SSS.tsx`):**
    - Velilerin ve öğrencilerin merak ettiği temel konuların akordeon yapısıyla cevaplandığı bölüm.
11. **İletişim (`Iletisim.tsx`):**
    - Kurumun adresi, harita konumu, iletişim numaraları ve ziyaretçilerin doldurabileceği iletişim/mesaj formu.
12. **Admin Girişi (`Admin.tsx`):**
    - Sitenin yöneticilerinin giriş yapabilmesi için ayrılmış güvenli login sayfası.

---

## ⚙️ Admin Modu Çalışma Mantığı (Detaylı Kılavuz)

Projenin en can alıcı noktası **Entegre Admin (Yönetici) Modu**dur. Geleneksel web sitelerinden farklı olarak, ayrı bir "Admin Paneli" (Dashboard) tasarımı oluşturmak yerine, **Admin özellikleri doğrudan sitenin kendi arayüzüne (in-place editing) entegre edilmiştir.**

### 1. Giriş ve Yetkilendirme (Authentication)
- Admin, `/admin` (veya ilgili login rotası) sayfasına giderek kullanıcı adı ve şifresini (`admins` veritabanı tablosundan kontrol edilir) girer. (Örn: `admin1`)
- Bilgiler doğruysa, backend (`POST /api/login`) başarılı yanıt döner.
- Frontend'de bulunan `AuthContext` (React Context API), kullanıcının "Giriş Yapmış (Logged In)" durumunu aktif hale getirir.

### 2. Arayüzün Değişimi (In-Place Editing)
- Admin yetkisi alındıktan sonra, normal bir ziyaretçi olarak gezilen site, admin için **düzenlenebilir bir formata** dönüşür.
- Sitedeki metinlerin, başlıkların veya listelerin yanında/üzerinde **düzenleme (kalem/edit), silme (çöp kutusu/delete) ve yeni ekleme (+ Ekle)** butonları belirir.

### 3. Statik ve Genel Metinlerin Yönetimi (Globals)
- Sitedeki "Hakkımızda yazısı", "Ana sayfa sloganı" gibi tekil metinler veritabanında `globals` tablosunda `(key_name, value_text)` şeklinde tutulur.
- Admin bu metinlere tıkladığında içeriği değiştirip kaydettiğinde, işlem `POST /api/globals` endpoint'ine gönderilir ve veritabanı anında güncellenir.
- Liste formatındaki statik yapılar (örneğin eğitim modeli maddeleri) `global_lists` tablosunda JSON formatında tutularak yine aynı mantıkla yönetilir.

### 4. Dinamik Koleksiyonların Yönetimi (Duyurular, Etkinlikler, Sınıflar, Slider vb.)
- Veritabanında her dinamik içerik için ayrı tablolar bulunur (`classes`, `news`, `events`, `teachers`, `achievements`, vb.).
- Express.js backend sunucusunda yazılmış **dinamik ve jenerik endpoint'ler** bulunur:
  - `POST /api/:collection`: Yeni veri ekleme.
  - `PUT /api/:collection/:id`: Mevcut veriyi güncelleme.
  - `DELETE /api/:collection/:id`: Veriyi silme.
- Admin, örneğin "Etkinlikler" sayfasına geldiğinde "Yeni Etkinlik Ekle" butonunu görür. Tıkladığında bir Modal/Form açılır. Verileri doldurup kaydettiğinde `POST /api/events` endpoint'ine istek atılarak veritabanına kaydedilir ve sayfa anında güncellenir.
- Mevcut bir etkinliğin üzerindeki "Düzenle" butonuna basarak güncelleme yapabilir.

### 5. Görsel Yönetimi (Multer Entegrasyonu)
- Sistem, öğretmen fotoğrafları, etkinlik kapak resimleri veya başarı görselleri gibi her türlü görselin yüklenmesine olanak tanır.
- Admin bir görsel eklediğinde form data olarak `POST /api/upload` adresine gönderilir.
- Backend tarafında Multer kütüphanesi bu fotoğrafı alır, ismini eşsiz bir değere (timestamp) dönüştürür ve projedeki `server/uploads` dizinine fiziksel olarak kaydeder.
- Resmin kaydedildiği URL yolu anında veritabanındaki ilgili tablo sütununa (örn: `image` sütunu) metin olarak yazılır.

### 6. İletişim Formları ve Bildirimler
- Sitenin İletişim formundan atılan mesajlar `messages` tablosuna kaydedilir.
- Admin giriş yaptığı zaman, sistemde okunmamış mesajlar varsa, menüde "Bildirimler" ikonunda badge (uyarı işareti) çıkar. Admin bu panelden gelen mesajları okuyup silebilir veya "okundu" şeklinde işaretleyebilir.

### Özetle Admin Deneyimi:
Bu yapı sayesinde yönetici, kod bilgisine veya karmaşık yönetim panellerine ihtiyaç duymadan, **tıpkı siteyi gezer gibi ilgili sayfalara gidip göze batan bir yazıyı anında değiştirebilir, yeni bir haber ekleyebilir veya bir personeli kadrodan çıkarabilir.**
