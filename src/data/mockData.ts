// Unsplash image URLs for placeholder images
const PLACEHOLDER_IMAGES = {
  classroom: 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop',
  teacher: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=600&fit=crop',
  students: 'https://images.unsplash.com/photo-1523240795612-9a054649f1b6?w=800&h=600&fit=crop',
  event: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  award: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b3?w=800&h=600&fit=crop',
  book: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=800&h=600&fit=crop',
  graduation: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
  sport: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop',
  art: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=600&fit=crop',
  science: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
  project: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
};

export interface Class {
  id: string;
  grade: number;
  name: string;
  studentCount: number;
  teachers: string[];
  image: string;
  description: string;
  lessons: { subject: string; hours: number; desc: string }[];
  activities: string[];
  goals: string[];
}

export interface Slide {
  id: string;
  image: string;
  title: string;
}

export interface News {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  excerpt: string;
  content: string;
  hasDetails?: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image: string;
  description: string;
  hasDetails?: boolean;
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  department: string;
  image: string;
  bio: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: number;
  category: string;
  students: string[];
  hasDetails?: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  importance: 'normal' | 'important' | 'urgent';
  content: string;
  hasDetails?: boolean;
}

export interface Job {
  id: string;
  position: string;
  department: string;
  type: string;
  qualifications: string[];
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  read: boolean;
}

// Default arrays for new / existing classes
const defaultLessons = [
  { subject: 'Matematik', hours: 6, desc: 'Analitik düşünme ve problem çözme' },
  { subject: 'Türkçe', hours: 5, desc: 'Yazılı ve sözlü iletişim' },
  { subject: 'İngilizce', hours: 4, desc: 'Modern dil eğitimi' },
  { subject: 'Fen Bilgisi', hours: 4, desc: 'Laboratuvar ve deneyler' },
];

const defaultActivities = [
  '📚 Haftalık Kitap Okuma Programı',
  '🔬 Bilim Laboratuvarı Deneyleri',
  '🎨 Sanat ve Tasarım Projeleri',
  '⚽ Spor ve Rekreasyon Faaliyetleri',
  '🌍 Sosyal Sorumluluk Projeleri',
  '💻 Bilgisayar Programlama Dersleri',
];

const defaultGoals = [
  '✓ Akademik müfredatta yüksek performans',
  '✓ Sosyal beceri gelişimi',
  '✓ Liderlik ve ekip çalışması',
  '✓ Yaratıcılık ve inovasyonun teşviki'
];

// Classes Data
export const classesData: Class[] = [
  {
    id: '1',
    grade: 5,
    name: '5. Sınıf A',
    studentCount: 28,
    teachers: ['Ayşe Yılmaz', 'Mehmet Kaya'],
    image: PLACEHOLDER_IMAGES.classroom,
    description: 'Dinamik ve yaratıcı öğrenme ortamında temel konuları derinlemesine işliyoruz.',
    lessons: [...defaultLessons], activities: [...defaultActivities], goals: [...defaultGoals]
  },
  {
    id: '2',
    grade: 5,
    name: '5. Sınıf B',
    studentCount: 26,
    teachers: ['Fatih Öz', 'Zeynep Demir'],
    image: PLACEHOLDER_IMAGES.classroom,
    description: 'Öğrencilerimizin bireysel gelişimi ve akademik başarılarına odaklanıyoruz.',
    lessons: [...defaultLessons], activities: [...defaultActivities], goals: [...defaultGoals]
  },
  {
    id: '3',
    grade: 6,
    name: '6. Sınıf A',
    studentCount: 30,
    teachers: ['Gamze Çetin', 'Ali Eren'],
    image: PLACEHOLDER_IMAGES.classroom,
    description: 'Analitik düşünme ve problem çözme becerilerini geliştiriyoruz.',
    lessons: [...defaultLessons], activities: [...defaultActivities], goals: [...defaultGoals]
  },
  {
    id: '4',
    grade: 6,
    name: '6. Sınıf B',
    studentCount: 27,
    teachers: ['Ahmet Şahin', 'Nur Aslan'],
    image: PLACEHOLDER_IMAGES.classroom,
    description: 'Matematikten edebiyata, bilimden sosyal bilimlere geniş perspektif sunuyoruz.',
    lessons: [...defaultLessons], activities: [...defaultActivities], goals: [...defaultGoals]
  },
  {
    id: '5',
    grade: 7,
    name: '7. Sınıf A',
    studentCount: 29,
    teachers: ['Emine Kurt', 'Kerem Turan'],
    image: PLACEHOLDER_IMAGES.classroom,
    description: 'Ortaokul müfredatıyla uyumlu, projeler tabanlı öğretim yöntemiyle çalışıyoruz.',
    lessons: [...defaultLessons], activities: [...defaultActivities], goals: [...defaultGoals]
  },
  {
    id: '6',
    grade: 7,
    name: '7. Sınıf B',
    studentCount: 25,
    teachers: ['Selim Polat', 'Burak Aksoy'],
    image: PLACEHOLDER_IMAGES.classroom,
    description: 'Eleştirel düşünme ve yaratıcılığı merkeze alan eğitim felsefesi.',
    lessons: [...defaultLessons], activities: [...defaultActivities], goals: [...defaultGoals]
  },
  {
    id: '7',
    grade: 8,
    name: '8. Sınıf A',
    studentCount: 31,
    teachers: ['Hülya Sever', 'Emre Çakır'],
    image: PLACEHOLDER_IMAGES.classroom,
    description: 'LGS hazırlığında yoğun destekle öğrenme motivasyonunu koruyoruz.',
    lessons: [...defaultLessons], activities: [...defaultActivities], goals: [...defaultGoals]
  },
  {
    id: '8',
    grade: 8,
    name: '8. Sınıf B',
    studentCount: 28,
    teachers: ['Serpil Uyar', 'Faruk Kaplan'],
    image: PLACEHOLDER_IMAGES.classroom,
    description: 'Akademik mükemmelliğin yanında sosyal gelişime de önem veriyoruz.',
    lessons: [...defaultLessons], activities: [...defaultActivities], goals: [...defaultGoals]
  },
];

// Slides Data
export const slidesData: Slide[] = [
  {
    id: '1',
    image: '/photos/2025-2026-egitim-yili-kitap-slider.jpg',
    title: '2025-2026 Eğitim Yılı',
  },
  {
    id: '2',
    image: '/photos/Bursluluk-Lise-Sonuçları-Açıklandı-Slider-1400x450.jpg',
    title: 'Bursluluk Başarısı',
  },
  {
    id: '3',
    image: '/photos/yks-2025.jpg',
    title: 'YKS 2025 Hazırlığı',
  },
];

// News Data
export const newsData: News[] = [
  {
    id: '1',
    title: 'Yıl Sonu Projeleri Başladı',
    date: '2026-02-15',
    category: 'Akademik',
    image: PLACEHOLDER_IMAGES.project,
    excerpt: 'Öğrencilerim bu yıl işlemiş oldukları konularla ilgili yıl sonu projelerine başladılar.',
    content: 'Bu sensenin eğitim yılında öğrencilerimiz oldukça başarılı oldular. Yıl sonu projelerinde de bu başarılarını sürdürmeleri için tüm destekleri veriyoruz.',
  },
  {
    id: '2',
    title: 'Bilim ve Teknoloji Haftası',
    date: '2026-02-10',
    category: 'Etkinlik',
    image: PLACEHOLDER_IMAGES.science,
    excerpt: 'Han Akademi\'de Bilim ve Teknoloji Haftası kutlaması gerçekleştirildi.',
    content: 'Öğrencilerimiz bilimsel deneyleri, robotik projelerini ve teknoloji uygulamalarını sergilediler. Velilerimiz de katıldığı projeleri takip ederek beğenilerini ifade ettiler.',
  },
  {
    id: '3',
    title: 'Başarı Burslular Veda Ayı',
    date: '2026-02-05',
    category: 'Söyleşi',
    image: PLACEHOLDER_IMAGES.award,
    excerpt: 'Geçen yıl mezun olan başarılı öğrencilerimiz bu yıl tekrar görüş dağıtmaya geldiler.',
    content: 'Üniversiteye yerleşen öğrencilerimiz onların aldığı üniversitelerde yapabileceği branşlar ve kariyer yolları hakkında yeni öğrencilerimize bilgi verdiler.',
  },
  {
    id: '4',
    title: 'Kütüphane Yenilenme Projesi',
    date: '2026-01-28',
    category: 'Tesis',
    image: PLACEHOLDER_IMAGES.book,
    excerpt: 'Okulumuzun kütüphanesi modernleştirme çalışmaları başladı.',
    content: 'Dijital kütüphane sistemi kurulurken, yeni kitaplar ve kaynaklar ekleniyor. Öğrenciler ruh hallerinde daha geniş seçeneklerden yararlanabilecekler.',
  },
];

// Events Data
export const eventsData: Event[] = [
  {
    id: '1',
    title: 'Matematik Olimpiyatı',
    date: '2026-03-20',
    time: '14:00 - 17:00',
    location: 'Büyük Salon',
    category: 'Akademik',
    image: PLACEHOLDER_IMAGES.students,
    description: 'Tüm sınıflardan seçilen öğrencilerim katılacağı matematik olimpiyatı.',
  },
  {
    id: '2',
    title: 'Spor Günü',
    date: '2026-03-15',
    time: '09:00 - 15:00',
    location: 'Spor Tesisleri',
    category: 'Sosyal',
    image: PLACEHOLDER_IMAGES.sport,
    description: 'Okulumuzda geleneksel spor günü. Atletizm, futbol, basketbol ve daha birçok branşta yarışmalar.',
  },
  {
    id: '3',
    title: 'Sanat Sergisi',
    date: '2026-03-10',
    time: '16:00 - 18:00',
    location: 'Resepsiyon Salonu',
    category: 'Sanat',
    image: PLACEHOLDER_IMAGES.art,
    description: 'Sanat dersleri kapsamında hazırlanan tablo, heykel ve diğer eserler sergileniyor.',
  },
  {
    id: '4',
    title: 'Bilim Fuarı',
    date: '2026-03-05',
    time: '13:00 - 17:00',
    location: 'Bahçe',
    category: 'Akademik',
    image: PLACEHOLDER_IMAGES.science,
    description: 'Öğrencilerimizin bilimsel projeleri sergilenecek, deneyler yapılacak.',
  },
];

// Teachers Data
export const teachersData: Teacher[] = [
  {
    id: '1',
    name: 'Ayşe Yılmaz',
    title: 'Müdür',
    department: 'İdari',
    image: PLACEHOLDER_IMAGES.teacher,
    bio: 'Han Akademi Müdürü, 20 yıllık eğitim deneyimi, eğitim yönetimi uzmanı.',
  },
  {
    id: '2',
    name: 'Mehmet Kaya',
    title: 'Matematik Öğretmeni',
    department: 'Matematik',
    image: PLACEHOLDER_IMAGES.teacher,
    bio: 'Matematik öğretmeni, FİZİK olimpiyat hazırlayıcısı, 10+ yıl deneyim.',
  },
  {
    id: '3',
    name: 'Fatih Öz',
    title: 'Türkçe Öğretmeni',
    department: 'Türkçe',
    image: PLACEHOLDER_IMAGES.teacher,
    bio: 'Türkçe ve Edebiyat Öğretmeni, yaratıcı yazı çalışmaları yaptırıyor.',
  },
  {
    id: '4',
    name: 'Zeynep Demir',
    title: 'İngilizce Öğretmeni',
    department: 'Dil',
    image: PLACEHOLDER_IMAGES.teacher,
    bio: 'İngilizce Öğretmeni, Cambridge sınavları hazırlama konusunda uzman.',
  },
];

// Achievements Data
export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: number;
  category: string;
  students: string[];
}

export const achievementsData: Achievement[] = [
  {
    id: '1',
    title: 'Uluslararası Matematik Olimpiyatı Bronz Madalyası',
    description: 'Öğrencimiz Ali Eren uluslararası katılımcı matematikte bronz madalyası kazanmıştır.',
    year: 2025,
    category: 'Uluslararası',
    students: ['Ali Eren'],
  },
  {
    id: '2',
    title: 'Bilim Fuarı Proje Yarışmasında Birinci Oldu',
    description: 'Robotik Projemiz Ülke çapında düzenlenen bilim fuarında birinci seçildi.',
    year: 2025,
    category: 'Bilim',
    students: ['Ahmet Can', 'Melis Kara', 'Yüce Acar'],
  },
  {
    id: '3',
    title: 'Bölge Satranç Şampiyonası',
    description: 'Han Akademi öğrencileri bölge satranç şampiyonasında ikincilik kazandı.',
    year: 2025,
    category: 'Bilişsel Oyunlar',
    students: ['Barış Şen'],
  },
  {
    id: '4',
    title: 'Ulusal Yazım Yarışmasında Finale Gitti',
    description: 'Öğrencilerimiz yazım konusunda ulusal yangışmada finale varmayı başardı.',
    year: 2024,
    category: 'Yazışma',
    students: ['Elif Başbakan', 'Caner Özcelik'],
  },
];

// Announcements Data
export const announcementsData: Announcement[] = [
  {
    id: '1',
    title: 'Bahar Tatili Öncesi Uyarılar',
    date: '2026-02-18',
    importance: 'important',
    content: 'Bahar tatili öncesinde tüm öğrencilerimizden dikkat edilen alanlar hakkında uyarılar yapılmıştır.',
  },
  {
    id: '2',
    title: 'Okul İçi Etkinlikler Programı',
    date: '2026-02-16',
    importance: 'normal',
    content: 'Bu ay yapılacak etkinliklerin tam programı öğrencilere dağıtılmıştır.',
  },
  {
    id: '3',
    title: 'Acil Durum Bildirim',
    date: '2026-02-14',
    importance: 'urgent',
    content: 'Acil durum sonrası okul binasının güvenliği kontrol edildi ve tüm sistemler test edildi.',
  },
];

// FAQ Data
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQ[] = [
  {
    id: '1',
    question: 'Han Akademi kayıtları nasıl yapılır?',
    answer: 'Kayıtlar Eylül ayında başlar. Okul müdürlüğüne başvurarak kayıt formlarını alabilirsiniz. Online başvuru sistemimiz de bulunmaktadır.',
  },
  {
    id: '2',
    question: 'Özel ders olanaklarınız var mı?',
    answer: 'Evet, her öğrenci için ihtiyaca göre özel ders desteği sağlanmaktadır. Bu hizret ek ücretlidir.',
  },
  {
    id: '3',
    question: 'Psikolojik rehverlç hizmetleri sağlanıyor mu?',
    answer: 'Evet, okulumuzda deneyimli rehber öğretmenler ve okul psikoloji tutanağı bulunmaktadır.',
  },
  {
    id: '4',
    question: 'Sporlar için ekstra ücret var mı?',
    answer: 'Temel spor aktiviteleri ücretsiz olup, özel spor projeleri için ek ücret söz konusu olabilir.',
  },
  {
    id: '5',
    question: 'Öğretim dili nedir?',
    answer: 'Eğitim dili Türkçe olup, İngilizce dersleri de yoğun şekilde uygulanmaktadır.',
  },
  {
    id: '6',
    question: 'Velilerle iletişim ne sıklıkla yapılır?',
    answer: 'Veliler ile ay başında resmi toplantılara ek olarak gerektiğinde özel görüşmeler yapılmaktadır.',
  },
];

// Jobs Data
export const jobsData: Job[] = [
  {
    id: '1',
    position: 'Matematik Öğretmeni',
    department: 'Akademik',
    type: 'Tam Zamanlı',
    qualifications: [
      'Matematik veya öğretmen yetiştirme lisansı',
      '3+ yıl öğretmen deneyimi',
      'LGS hazırlığında başarılı olmuş olmak',
    ],
  },
  {
    id: '2',
    position: 'İngilizce Öğretmeni',
    department: 'Akademik',
    type: 'Tam Zamanlı',
    qualifications: [
      'İngilizce Eğitimi lisansı',
      'Native speaker veya C1 seviyesi İngilizce',
      '2+ yıl eğitim deneyimi',
    ],
  },
  {
    id: '3',
    position: 'Okul Rehber Öğretmeni',
    department: 'Rehberlik',
    type: 'Tam Zamanlı',
    qualifications: [
      'Rehberlik ve Psikolojik Danışmanlık lisansı',
      'Okul öncesi veya ortaokul deneyimi',
      'Grup danışmanlığında deneyim',
    ],
  }
];

export const messagesData: Message[] = [];

export default {
  classes: classesData,
  news: newsData,
  events: eventsData,
  teachers: teachersData,
  achievements: achievementsData,
  announcements: announcementsData,
  faq: faqData,
  jobs: jobsData,
  slides: slidesData,
  messages: messagesData,
};