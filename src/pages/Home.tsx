import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Trash2, Plus } from 'lucide-react'
import { memo, useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'
import EditableVideo from '../components/EditableVideo'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'

const API_URL = '/api'

const defaultFeatures = [
  {
    id: 'kaliteli',
    icon: '📚',
    title: 'Kaliteli Eğitim',
    description: 'En güncel müfredat ve öğretim yöntemleriyle eğitim sunuyoruz.',
  },
  {
    id: 'deneyimli',
    icon: '👨‍🏫',
    title: 'Deneyimli Kadro',
    description: 'Alanında uzman ve deneyimli öğretmen ve rehberlerimiz.',
  },
  {
    id: 'basarili',
    icon: '🏆',
    title: 'Başarılı Öğrenciler',
    description: 'Yüzde 95 başarı oranı ile öğrencilerimiz gurur kaynağımız.',
  },
  {
    id: 'modern',
    icon: '⚡',
    title: 'Modern Tesisler',
    description: 'Son teknoloji laboratuvar ve bilgisayar sınıflarına sahibiz.',
  },
];

const Home = memo(() => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { data, addItem, deleteItem, globalLists, addGlobalListItem, deleteGlobalListItem } = useData()
  const { isAdmin } = useAuth()

  const slides = data.slides || []

  useEffect(() => {
    if (slides.length <= 1 || isAdmin) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [slides.length, isAdmin])

  const nextSlide = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddSlideClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const imageUrl = response.data.url;

      const newSlide = {
        id: Date.now().toString(),
        image: imageUrl,
        title: 'Yeni Slayt Başlığı'
      }
      addItem('slides', newSlide)

      // Auto-switch to the newly added slide
      setCurrentSlide(slides.length);
    } catch (error) {
      console.error('Upload failed', error);
      alert('Resim yükleme başarısız oldu.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = ''; // Reset input
    }
  }

  const handleDeleteSlide = (id: string) => {
    if (confirm('Bu resmi kaldırmak istediğinize emin misiniz?')) {
      deleteItem('slides', id)
      if (currentSlide >= slides.length - 1) {
        setCurrentSlide(Math.max(0, slides.length - 2))
      }
    }
  }
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-r from-primary-500 to-secondary-500 text-white flex items-center relative overflow-hidden">
        <EditableVideo
          id="home.hero.bgvideo"
          defaultUrl=""
          className="absolute inset-0 z-0"
          videoClassName="opacity-30 absolute inset-0 w-full h-full object-cover"
          backgroundMode={true}
        />
        <div className="container-custom relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-slide-up">
              <EditableText
                id="home.hero.title"
                defaultText="Geleceğiniz Burada Başlıyor"
                elementType="h1"
                className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
              />
              <EditableText
                id="home.hero.desc"
                defaultText="Adana Han Akademi'de kaliteli eğitim, modern öğretim yöntemleri ve kişisel gelişim bir arada. Öğrencilerimizin potansiyelini ortaya çıkarmak için buradayız."
                elementType="p"
                className="text-xl text-white/90 mb-8 leading-relaxed"
                multiline
              />
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/siniflar" className="btn-primary btn-lg">
                  Sınıflarımızı Keşfet <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link to="/iletisim" className="btn bg-white text-primary-500 hover:bg-primary-50 btn-lg">
                  Bize Ulaşın
                </Link>
              </div>
            </div>

            {/* Right Image Carousel */}
            <div className="relative h-96 lg:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl bg-accent-200">

              {isAdmin && (
                <div className="absolute top-4 right-4 z-30 flex space-x-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    onClick={handleAddSlideClick}
                    className="bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600 shadow-lg"
                    title="Yeni Resim Ekle"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                  {slides.length > 0 && (
                    <button
                      onClick={() => handleDeleteSlide(slides[currentSlide].id)}
                      className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 shadow-lg"
                      title="Geçerli Resmi Sil"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              )}

              <AnimatePresence initial={false}>
                {slides.length > 0 ? (
                  <motion.div
                    key={slides[currentSlide].id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <EditableImage
                      id={`home.slide.${slides[currentSlide].id}.image`}
                      defaultUrl={slides[currentSlide].image}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-accent-100 text-accent-500">
                    <p className="font-semibold text-lg">Gösterilecek resim kalmadı.</p>
                    {isAdmin && <p className="text-sm mt-2">Sağ üstteki "+" butonuyla ekleyebilirsiniz.</p>}
                  </div>
                )}
              </AnimatePresence>

              {/* Slide Title Overlay */}
              {slides.length > 0 && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                  <EditableText
                    id={`home.slide.${slides[currentSlide].id}.title`}
                    defaultText={slides[currentSlide].title}
                    elementType="p"
                    className="text-white text-xl font-semibold block"
                  />
                </div>
              )}

              {/* Navigation Buttons */}
              {slides.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition-all backdrop-blur-sm z-20"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition-all backdrop-blur-sm z-20"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Slide Indicators */}
              {slides.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80'
                        }`}
                      aria-label={`Slide ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tanıtım Videosu */}
      <section className="section-padding bg-white">
        <div className="container-custom flex flex-col items-center">
          <h2 className="h2-title text-center mb-8 text-primary-500">Tanıtım Videomuz</h2>
          <div className="w-full max-w-3xl aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-primary-200">
            <EditableVideo
              id="home.intro.video"
              defaultUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <EditableText
              id="home.features.title"
              defaultText="Neden Adana Han Akademi?"
              elementType="h2"
              className="h2-title text-center block"
            />
            {isAdmin && (
              <button
                onClick={() => {
                  addGlobalListItem('home.features', {
                    id: Date.now().toString(),
                    icon: '🌟',
                    title: 'Yeni Özellik',
                    description: 'Özellik açıklaması.',
                  }, defaultFeatures)
                }}
                className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Özellik Ekle</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(globalLists['home.features'] || defaultFeatures).map((feature: any, index: number) => {
              const cId = feature.id || `idx_${index}`;
              return (
                <div
                  key={index}
                  className="card-hover group relative"
                >
                  {isAdmin && (
                    <button
                      onClick={() => {
                        if (confirm('Özelliği silmek istiyor musunuz?')) {
                          deleteGlobalListItem('home.features', index, defaultFeatures)
                        }
                      }}
                      className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="text-4xl mb-4">
                    <EditableText id={`home.feature.${cId}.icon`} defaultText={feature.icon} elementType="span" />
                  </div>
                  <EditableText
                    id={`home.feature.${cId}.title`}
                    defaultText={feature.title}
                    elementType="h3"
                    className="h4-title mb-3 block pr-6"
                  />
                  <EditableText
                    id={`home.feature.${cId}.desc`}
                    defaultText={feature.description}
                    elementType="p"
                    className="text-accent-600 block"
                    multiline
                  />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Başarılarımız Önizleme */}
      <section className="section-padding bg-accent-50">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-10">
            <div>
              <EditableText id="home.preview.achievements.title" defaultText="Başarılarımız" elementType="h2" className="h2-title mb-1 block" />
              <EditableText id="home.preview.achievements.desc" defaultText="Öğrencilerimizin gurur verici başarıları" elementType="p" className="text-accent-500 text-sm block" />
            </div>
            <Link to="/basarilar" className="btn-outline">
              Tümünü Gör <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(data.achievements || []).slice(0, 3).map((ach) => (
              <div key={ach.id} className="card-hover flex flex-col h-full bg-white">
                <div className="flex items-center gap-3 mb-3">
                  <div style={{ background: 'linear-gradient(135deg, #d97706, #b45309)', borderRadius: '10px', padding: '10px', flexShrink: 0 }}>
                    <span style={{ fontSize: '22px' }}>🏆</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#d97706', background: '#fef3c7', padding: '3px 10px', borderRadius: '20px', border: '1px solid #fde68a' }}>
                    {ach.year} • {ach.category}
                  </span>
                </div>
                <h3 className="h4-title mb-2 block">{ach.title}</h3>
                <p className="text-accent-600 text-sm flex-1 leading-relaxed">{ach.description}</p>
                {ach.students && ach.students.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-accent-100 flex flex-wrap gap-1">
                    {ach.students.slice(0, 3).map((s: string, i: number) => (
                      <span key={i} style={{ fontSize: '11px', background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '12px', fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Duyurular Önizleme */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-10">
            <div>
              <EditableText id="home.preview.announcements.title" defaultText="Son Duyurular" elementType="h2" className="h2-title mb-1 block" />
              <EditableText id="home.preview.announcements.desc" defaultText="Okuldaki önemli gelişmeler ve bildirimler" elementType="p" className="text-accent-500 text-sm block" />
            </div>
            <Link to="/duyurular" className="btn-outline">
              Tümünü Gör <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(data.announcements || []).slice(0, 4).map((ann) => {
              const urgentStyle = { borderColor: '#ef4444', background: '#fef2f2' }
              const importantStyle = { borderColor: '#f59e0b', background: '#fffbeb' }
              const normalStyle = { borderColor: '#3b82f6', background: '#eff6ff' }
              const dotColor = ann.importance === 'urgent' ? '#ef4444' : ann.importance === 'important' ? '#f59e0b' : '#3b82f6'
              const labelText = ann.importance === 'urgent' ? 'ACİL' : ann.importance === 'important' ? 'ÖNEMLİ' : 'NORMAL'
              const s = ann.importance === 'urgent' ? urgentStyle : ann.importance === 'important' ? importantStyle : normalStyle
              return (
                <div key={ann.id} style={{ borderLeft: `4px solid ${s.borderColor}`, background: s.background, borderRadius: '10px', padding: '16px 20px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: dotColor, flexShrink: 0, marginTop: 6 }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span style={{ fontWeight: 700, fontSize: '15px', color: '#1e293b' }}>{ann.title}</span>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: dotColor, background: 'white', padding: '1px 8px', borderRadius: '10px', border: `1px solid ${dotColor}` }}>{labelText}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>{ann.date}</p>
                    <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.5 }}>{ann.content.substring(0, 120)}...</p>
                  </div>
                  <Link to={`/duyurular/${ann.id}`} style={{ flexShrink: 0, color: dotColor, fontWeight: 600, fontSize: '13px', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                    Detay <ArrowRight style={{ width: 14, height: 14 }} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Yayınlar Önizleme */}
      <section className="section-padding bg-accent-50">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-10">
            <div>
              <EditableText id="home.preview.news.title" defaultText="Son Yayınlar" elementType="h2" className="h2-title mb-1 block" />
              <EditableText id="home.preview.news.desc" defaultText="En güncel haberler ve makaleler" elementType="p" className="text-accent-500 text-sm block" />
            </div>
            <Link to="/yayinlar" className="btn-outline">
              Tümünü Gör <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(data.news || []).slice(0, 3).map((item) => (
              <div key={item.id} className="card-hover flex flex-col h-full bg-white overflow-hidden">
                <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=800&h=400&fit=crop' }}
                  />
                  <span style={{ position: 'absolute', top: 10, left: 10, background: '#d97706', color: 'white', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '12px' }}>
                    {item.category}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>{item.date}</p>
                  <h3 className="h4-title mb-2 block" style={{ lineHeight: 1.3 }}>{item.title}</h3>
                  <p className="text-accent-600 text-sm flex-1 leading-relaxed">{item.excerpt}</p>
                  <Link to={`/yayinlar/${item.id}`} className="text-primary-500 font-semibold hover:text-primary-600 mt-4 flex items-center gap-1 text-sm">
                    Devamını Oku <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container-custom text-center">
          <EditableText
            id="home.cta.title"
            defaultText="Başarıya Doğru Yolculuğunuza Başlayın"
            elementType="h2"
            className="h2-title text-white mb-6 block"
          />
          <EditableText
            id="home.cta.desc"
            defaultText="Adana Han Akademi ailesi üyesi olarak sizde başarılarımızın bir parçası olabilirsiniz."
            elementType="p"
            className="text-xl text-white/90 mb-10 max-w-2xl mx-auto block"
            multiline
          />
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/siniflar"
              className="btn bg-white text-primary-600 hover:bg-primary-50"
            >
              Kayıt Bilgileri <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/iletisim"
              className="btn border-2 border-white text-white hover:bg-white hover:bg-opacity-10"
            >
              Bize Sorun
            </Link>
          </div>
        </div>
      </section>
      <section className="h-96 w-full relative z-0">
        <iframe
          src="https://maps.google.com/maps?q=Orhangazi,%20Kozan%20Cad.%20No:502/A,%2001250%20Sar%C4%B1%C3%A7am/Adana&t=&z=14&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Adana Han Akademi Konum"
        ></iframe>
      </section>
    </div>
  )
})

Home.displayName = 'Home'

export default Home