import { ArrowRight, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'

const Egitim = () => {
  const { globalLists, addGlobalListItem, deleteGlobalListItem, updateGlobalListItem } = useData()
  const { isAdmin } = useAuth()
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="egitim.hero.title"
            defaultText="Eğitim Programlarımız"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="egitim.hero.desc"
            defaultText="Neden Adana Han Akademi? Kaliteli eğitim, deneyimli öğretmen ve başarılı öğrenciler."
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* Why Adana Han Akademi */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <EditableText
              id="egitim.why.title"
              defaultText="Neden Adana Han Akademi?"
              elementType="h2"
              className="h2-title text-center block"
            />
            {isAdmin && (
              <button
                onClick={() => {
                  addGlobalListItem('egitim.why', {
                    icon: '🌟',
                    title: 'Yeni Özellik',
                    desc: 'Açıklama buraya.'
                  })
                }}
                className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Madde Ekle</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(globalLists['egitim.why'] || [
              {
                icon: '🎯',
                title: 'Hedef Odaklı Eğitim',
                desc: 'Her öğrencinin başarısı için net hedefler belirliyoruz ve işlerine devam ediyoruz.',
              },
              {
                icon: '👨‍🏫',
                title: 'Deneyimli Öğretmenler',
                desc: '15+ yıl eğitim deneyimine sahip, alanında uzman öğretmenler.',
              },
              {
                icon: '📚',
                title: 'Zengin Müfredat',
                desc: 'Ulusal müfredata göre hazırlanan, modern ve güncel eğitim içeriği.',
              },
              {
                icon: '💻',
                title: 'Teknoloji Destekli',
                desc: 'Akıllı tahta, online platformlar ve dijital öğrenme araçları.',
              },
              {
                icon: '🏆',
                title: 'Başarı Odaklı',
                desc: 'Yüzde 95 başarı oranı ile LGS hazırlığında öncü kurumuz.',
              },
              {
                icon: '🤝',
                title: 'Aile İle İşbirliği',
                desc: 'Velilerle düzenli iletişim ve işbirliği progra  mları.',
              },
            ]).map((item: any, i: number) => (
              <div key={i} className="card-hover relative group">
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Bu maddeyi silmek istiyor musunuz?')) {
                        deleteGlobalListItem('egitim.why', i)
                      }
                    }}
                    className="absolute top-4 right-4 p-2 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                <EditableText id={`egitim.why.${i}.icon`} defaultText={item.icon} elementType="div" className="text-4xl mb-4 block" />
                <EditableText
                  id={`egitim.why.${i}.title`}
                  defaultText={item.title}
                  elementType="h3"
                  className="h4-title mb-3 block pr-8"
                />
                <EditableText
                  id={`egitim.why.${i}.desc`}
                  defaultText={item.desc}
                  elementType="p"
                  className="text-accent-700 block"
                  multiline
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section-padding bg-primary-50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <EditableText
              id="egitim.levels.title"
              defaultText="Eğitim Seviyeleri"
              elementType="h2"
              className="h2-title text-center block"
            />
            {isAdmin && (
              <button
                onClick={() => {
                  addGlobalListItem('egitim.levels', {
                    grade: 'Yeni Sınıf',
                    title: 'Yeni Başlık',
                    desc: 'Yeni Açıklama',
                    features: ['Özellik 1', 'Özellik 2'],
                  })
                }}
                className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Seviye Ekle</span>
              </button>
            )}
          </div>
          <div className="space-y-8">
            {(globalLists['egitim.levels'] || [
              {
                grade: '5. Sınıf',
                title: 'Uyum ve Temellerin Sağlamlaştırılması',
                desc: 'Ortaokulun ilk yılında öğrencilerimizin uyumunu hızlandırırız ve akademik temelleri sağlamlaştırırız.',
                features: ['Arkadaşlık ve sosyal uyum', 'Temel akademik beceriler', 'Sorumluluk bilinci'],
              },
              {
                grade: '6. Sınıf',
                title: 'Entelektüel Gelişim ve Keşif',
                desc: '6. sınıfda öğrenciler kendi ilgilerini keşfetmeye, analiz becerilerini geliştirmeye başlıyorlar.',
                features: ['Analiz ve sentez', 'Araştırma becerileri', 'Projeler ve sunumlar'],
              },
              {
                grade: '7. Sınıf',
                title: 'Derinleşme ve Uzmanlaşma',
                desc: 'Konular derinleşir ve öğrenciler seçmeli derslerde ilgilerine göre yönelmeye başlarlar.',
                features: ['Derinlemesine öğrenme', 'Disiplinler arası projeler', 'Başarı gelişme'],
              },
              {
                grade: '8. Sınıf',
                title: 'LGS Hazırlığı ve Belge',
                desc: '8. sınıfda yapılandırılan Liselere Giriş Sınavı hazırlığı ile akademik başarı tepe noktasına çıkartılır.',
                features: ['Sınav hazırlığı', 'Stratejik öğrenme', 'Rehberlik ve motivasyon'],
              },
            ]).map((prog: any, i: number) => (
              <div key={i} className="card border-l-4 border-primary-500 relative group/card">
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Seviyeyi silmek istiyor musunuz?')) {
                        deleteGlobalListItem('egitim.levels', i)
                      }
                    }}
                    className="absolute top-4 right-4 p-2 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover/card:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                <EditableText
                  id={`egitim.level.${i}.grade`}
                  defaultText={prog.grade}
                  elementType="h3"
                  className="h3-title text-primary-500 mb-2 block pr-8"
                />
                <EditableText
                  id={`egitim.level.${i}.title`}
                  defaultText={prog.title}
                  elementType="h4"
                  className="h4-title mb-3 block"
                />
                <EditableText
                  id={`egitim.level.${i}.desc`}
                  defaultText={prog.desc}
                  elementType="p"
                  className="body-lg mb-6 block"
                  multiline
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(prog.features || []).map((f: string, j: number) => (
                    <div key={j} className="bg-primary-50 p-3 rounded-lg flex items-center justify-between group/feature">
                      <EditableText
                        id={`egitim.level.${i}.feature.${j}`}
                        defaultText={f}
                        elementType="p"
                        className="text-sm text-primary-700 font-semibold block flex-1"
                      />
                      {isAdmin && (
                        <button
                          onClick={() => {
                            if (confirm('Özelliği silmek istiyor musunuz?')) {
                              const newFeatures = [...(prog.features || [])];
                              newFeatures.splice(j, 1);
                              updateGlobalListItem('egitim.levels', i, { ...prog, features: newFeatures });
                            }
                          }}
                          className="p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover/feature:opacity-100 transition-opacity ml-2"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                  {isAdmin && (
                    <button
                      onClick={() => {
                        const newFeatures = [...(prog.features || []), 'Yeni Özellik'];
                        updateGlobalListItem('egitim.levels', i, { ...prog, features: newFeatures });
                      }}
                      className="bg-primary-100/50 p-3 rounded-lg flex items-center justify-center text-primary-500 hover:bg-primary-100 transition-colors border border-dashed border-primary-300"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      <span className="text-sm font-semibold">Özellik Ekle</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methods */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <EditableText
              id="egitim.methods.title"
              defaultText="Öğretim Yöntemlerimiz"
              elementType="h2"
              className="h2-title text-center block"
            />
            {isAdmin && (
              <button
                onClick={() => {
                  addGlobalListItem('egitim.methods', {
                    title: 'Yeni Yöntem',
                    desc: 'Açıklama.',
                  })
                }}
                className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Yöntem Ekle</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              {(globalLists['egitim.methods'] || [
                {
                  title: 'Aktif Öğrenme',
                  desc: 'Öğrencilerin pasif alıcı değil, aktif katılımcı olduğu öğretim.',
                },
                {
                  title: 'Proje Tabanlı Öğrenme',
                  desc: 'Gerçek hayat problemlerini çözen projeler yoluyla öğrenme.',
                },
                {
                  title: 'İşbirlikçi Öğrenme',
                  desc: 'Grup çalışması ve akran öğrenmesi ile sosyal beceri geliştirme.',
                },
              ]).map((method: any, i: number) => (
                <div key={i} className="card relative group">
                  {isAdmin && (
                    <button
                      onClick={() => {
                        if (confirm('Yöntemi silmek istiyor musunuz?')) {
                          deleteGlobalListItem('egitim.methods', i)
                        }
                      }}
                      className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <EditableText
                    id={`egitim.method.${i}.title`}
                    defaultText={method.title}
                    elementType="h3"
                    className="h4-title text-primary-500 mb-3 block pr-8"
                  />
                  <EditableText
                    id={`egitim.method.${i}.desc`}
                    defaultText={method.desc}
                    elementType="p"
                    className="text-accent-700 block"
                    multiline
                  />
                </div>
              ))}
            </div>
            <EditableImage
              id="egitim.methods.image"
              defaultUrl="https://images.unsplash.com/photo-1423666639041-f56000c27a7a?w=500&h=500&fit=crop"
              className="rounded-xl shadow-lg h-96 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom text-center">
          <EditableText
            id="egitim.cta.title"
            defaultText="Eğitim Programlarımız Hakkında Daha Fazla Bilgi Almak İstiyorsanız"
            elementType="h2"
            className="h2-title text-white mb-8 block"
          />
          <Link to="/iletisim" className="btn bg-white text-primary-500 hover:bg-primary-50">
            <EditableText id="egitim.cta.link" defaultText="İletişime Geçin" elementType="span" /> <ArrowRight className="ml-2 w-5 h-5 inline" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Egitim