import { useState, useEffect } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Users, BookOpen, Award, Trash2, Plus } from 'lucide-react'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'

const Siniflar = () => {
  const { data, addItem, deleteItem, updateItem, globalLists, addGlobalListItem, deleteGlobalListItem } = useData()
  const { isAdmin } = useAuth()

  const [selectedGrade, setSelectedGrade] = useState(5)
  const filteredClasses = data.classes.filter((c: any) => c.grade === selectedGrade)

  const [selectedClassId, setSelectedClassId] = useState<string | null>(null)

  // Keep selection in sync with current grade and data
  useEffect(() => {
    if (filteredClasses.length > 0) {
      const exists = filteredClasses.find((c: any) => c.id === selectedClassId)
      if (!exists) {
        setSelectedClassId(filteredClasses[0].id)
      }
    } else {
      setSelectedClassId(null)
    }
  }, [selectedGrade, data.classes, selectedClassId])

  const selectedClass = filteredClasses.find((c: any) => c.id === selectedClassId) || filteredClasses[0] || null;

  const grades = [5, 6, 7, 8]

  const handleAddClass = () => {
    const newClass = {
      id: Date.now().toString(),
      grade: selectedGrade,
      name: `${selectedGrade}. Sınıf Yeni`,
      studentCount: 0,
      teachers: ['Yeni Öğretmen'],
      image: 'https://images.unsplash.com/photo-1427504494282-f183d0982daf?w=800&h=600&fit=crop',
      description: 'Yeni sınıf açıklaması',
      lessons: [],
      activities: [],
      goals: []
    };
    addItem('classes', newClass);
    setSelectedClassId(newClass.id);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="siniflar.hero.title"
            defaultText="Sınıflarımız"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="siniflar.hero.desc"
            defaultText="Adana Han Akademi'de her sınıf özel bir öğrenme ortamı. Dinamik öğretim yöntemleriyle geleceğin liderleri yetiştiriyoruz."
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* Grade Selection */}
      <section className="py-12 bg-white border-b">
        <div className="container-custom">
          <h2 className="h3-title mb-8 text-center">Sınıf Seçiniz</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {grades.map((grade) => (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`py-6 rounded-lg font-bold text-xl transition-all duration-300 ${selectedGrade === grade
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg scale-105'
                  : 'bg-accent-100 text-accent-700 hover:bg-accent-200'
                  }`}
              >
                {grade}. Sınıf
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="section-padding bg-accent-50">
        <div className="container-custom">
          <h2 className="h2-title mb-12">{selectedGrade}. Sınıflar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredClasses.map((cls) => (
              <div
                key={cls.id}
                onClick={() => setSelectedClassId(cls.id)}
                className={`card-hover cursor-pointer border-2 transition-all duration-300 relative ${selectedClass?.id === cls.id
                  ? 'border-primary-500 shadow-2xl'
                  : 'border-transparent'
                  }`}
              >
                {isAdmin && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Bu sınıfı silmek istediğinize emin misiniz?')) {
                        deleteItem('classes', cls.id)
                      }
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 z-10 shadow-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <EditableImage
                  id={`class_img_${cls.id}`}
                  defaultUrl={cls.image}
                  className="w-full h-48 rounded-lg mb-6 overflow-hidden"
                />
                <h3 className="h3-title mb-4 text-primary-500">
                  <EditableText id={`siniflar.cls.${cls.id}.name`} defaultText={cls.name} elementType="span" />
                </h3>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-primary-500" />
                    <EditableText id={`siniflar.cls.${cls.id}.studentCount`} defaultText={`${cls.studentCount} Öğrenci`} elementType="span" className="text-accent-700 block" />
                  </div>
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-5 h-5 text-primary-500" />
                    <EditableText id={`siniflar.cls.${cls.id}.teachers`} defaultText={cls.teachers.join(', ')} elementType="span" className="text-accent-700 block" />
                  </div>
                </div>
                <EditableText id={`siniflar.cls.${cls.id}.desc`} defaultText={cls.description} elementType="p" className="text-accent-700 block" multiline />
              </div>
            ))}

            {isAdmin && (
              <div
                onClick={handleAddClass}
                className="card-hover border-4 border-dashed border-primary-200 flex flex-col items-center justify-center cursor-pointer min-h-[350px] hover:border-primary-500 hover:bg-primary-50 transition-colors"
              >
                <div className="bg-primary-100 p-4 rounded-full mb-4">
                  <Plus className="w-12 h-12 text-primary-500" />
                </div>
                <h3 className="h3-title text-primary-500">Yeni Sınıf Ekle</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Detailed View */}
      {selectedClass && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <h2 className="h2-title mb-12">Sınıf Detayları: {selectedClass.name}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left - Image */}
              <div className="lg:col-span-1">
                <EditableImage
                  id={`class_img_detail_${selectedClass.id}`}
                  defaultUrl={selectedClass.image}
                  className="w-full h-80 rounded-xl shadow-xl mb-6 overflow-hidden"
                />
                <div className="card">
                  <h3 className="h4-title mb-4 text-primary-500">Hızlı Bilgi</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-primary-500 font-semibold">Sınıf Seviyesi</p>
                      <p className="text-lg text-accent-900">{selectedClass.grade}. Sınıf</p>
                    </div>
                    <div>
                      <p className="text-sm text-primary-500 font-semibold">Toplam Öğrenci</p>
                      <EditableText id={`siniflar.cls.${selectedClass.id}.studentCount`} defaultText={`${selectedClass.studentCount} Öğrenci`} elementType="p" className="text-lg text-accent-900 block" />
                    </div>
                    <div>
                      <p className="text-sm text-primary-500 font-semibold">Sınıf Öğretmenleri</p>
                      <EditableText id={`siniflar.cls.${selectedClass.id}.teachers`} defaultText={selectedClass.teachers.join(', ')} elementType="div" className="text-lg text-accent-900 block" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Details */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h3 className="h3-title mb-4 text-primary-500">Sınıf Hakkında</h3>
                  <EditableText id={`siniflar.cls.${selectedClass.id}.desc`} defaultText={selectedClass.description} elementType="p" className="body-lg block" multiline />
                </div>

                <div>
                  <h3 className="h3-title mb-4 text-primary-500 flex items-center justify-between">
                    <span>Derslerin Yapısı</span>
                    {isAdmin && (
                      <button
                        onClick={() => {
                          const clsLessons = selectedClass.lessons || [];
                          const newItem = { subject: 'Yeni Ders', hours: 2, desc: 'Ders açıklaması' };
                          updateItem('classes', selectedClass.id, { lessons: [...clsLessons, newItem] });
                        }}
                        className="p-1 bg-primary-100 text-primary-500 rounded-full hover:bg-primary-200 transition-colors"
                        title="Yeni Ders Ekle"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    )}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(selectedClass.lessons || []).map((lesson: any, i: number) => (
                      <div key={i} className="card relative group">
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (confirm('Bu dersi silmek istiyor musunuz?')) {
                                const clsLessons = [...(selectedClass.lessons || [])];
                                clsLessons.splice(i, 1);
                                updateItem('classes', selectedClass.id, { lessons: clsLessons });
                              }
                            }}
                            className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Dersi Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        <EditableText id={`siniflar.cls.${selectedClass.id}.lesson.${i}.subject`} defaultText={lesson.subject} elementType="h4" className="font-bold text-primary-500 mb-2 block pr-6" />
                        <EditableText id={`siniflar.cls.${selectedClass.id}.lesson.${i}.hours`} defaultText={`${lesson.hours} saat/hafta`} elementType="p" className="text-sm text-accent-600 mb-2 block" />
                        <EditableText id={`siniflar.cls.${selectedClass.id}.lesson.${i}.desc`} defaultText={lesson.desc} elementType="p" className="text-sm text-accent-700 block" multiline />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="h3-title mb-4 text-primary-500 flex items-center justify-between">
                    <span>Etkinlikler & Proje</span>
                    {isAdmin && (
                      <button
                        onClick={() => {
                          const clsActs = selectedClass.activities || [];
                          updateItem('classes', selectedClass.id, { activities: [...clsActs, 'Yeni Etkinlik'] });
                        }}
                        className="p-1 bg-primary-100 text-primary-500 rounded-full hover:bg-primary-200 transition-colors"
                        title="Etkinlik Ekle"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    )}
                  </h3>
                  <div className="space-y-3">
                    {(selectedClass.activities || []).map((activity: string, i: number) => (
                      <div
                        key={i}
                        className="flex items-center space-x-3 p-3 bg-primary-50 rounded-lg relative group"
                      >
                        <Award className="w-5 h-5 text-primary-500 flex-shrink-0" />
                        <EditableText id={`siniflar.cls.${selectedClass.id}.activity.${i}`} defaultText={activity} elementType="span" className="text-accent-700 block flex-1" />
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (confirm('Etkinliği silmek istiyor musunuz?')) {
                                const clsActs = [...(selectedClass.activities || [])];
                                clsActs.splice(i, 1);
                                updateItem('classes', selectedClass.id, { activities: clsActs });
                              }
                            }}
                            className="p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-primary-50 p-6 rounded-lg border-l-4 border-primary-500">
                  <h3 className="h4-title mb-3 text-primary-500 flex items-center justify-between">
                    <span>Öğrenci Başarı Hedefleri</span>
                    {isAdmin && (
                      <button
                        onClick={() => {
                          const clsGoals = selectedClass.goals || [];
                          updateItem('classes', selectedClass.id, { goals: [...clsGoals, 'Yeni Hedef'] });
                        }}
                        className="p-1 bg-primary-100 text-primary-500 rounded-full hover:bg-primary-200 transition-colors"
                        title="Hedef Ekle"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    )}
                  </h3>
                  <ul className="space-y-2 text-accent-700">
                    {(selectedClass.goals || []).map((goal: string, i: number) => (
                      <li key={i} className="flex items-start justify-between group">
                        <EditableText id={`siniflar.cls.${selectedClass.id}.goal.${i}`} defaultText={goal} elementType="span" className="block flex-1" />
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (confirm('Hedefi silmek istiyor musunuz?')) {
                                const clsGoals = [...(selectedClass.goals || [])];
                                clsGoals.splice(i, 1);
                                updateItem('classes', selectedClass.id, { goals: clsGoals });
                              }
                            }}
                            className="p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity ml-2"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Section */}
      <section className="section-padding bg-gradient-to-r from-primary-500/10 to-secondary-500/10">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <h2 className="h2-title text-center md:text-left mb-4 md:mb-0">Sınıflarımızda Neler Olur?</h2>
            {isAdmin && (
              <button
                onClick={() => {
                  addGlobalListItem('siniflar.why', {
                    title: 'Yeni Başlık',
                    desc: 'Yeni açıklama metni buraya gelecek.',
                  })
                }}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Yeni Madde Ekle</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(globalLists['siniflar.why'] || [
              {
                title: 'Kişiselleştirilmiş Eğitim',
                desc: 'Her öğrencinin kendine özgü öğrenme hızına ve stiline göre eğitim sunuyoruz.',
              },
              {
                title: 'Teknoloji Entegrasyonu',
                desc: 'Akıllı tahta, tablet ve bilgisayar destekli öğretim yöntemleri kullanıyoruz.',
              },
              {
                title: 'Sosyal Gelişim',
                desc: 'Grup projeleri, tartışmalar ve sunumlar ile sosyal beceri geliştiriyoruz.',
              },
              {
                title: 'Anadal Destekleme',
                desc: 'Zorluk yaşayan öğrencilere özel destek ve rehberlik sağlıyoruz.',
              },
              {
                title: 'Üstün Başarı',
                desc: 'İleri seviyelendirme ve zenginleştirme programları sunuyoruz.',
              },
              {
                title: 'Güvenli Ortam',
                desc: 'Öğrencilerin fiziksel ve duygusal olarak güvenli hissetmesi sağlıyoruz.',
              },
            ]).map((item: any, i: number) => (
              <div key={i} className="card text-center relative group">
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Bu maddeyi silmek istediğinize emin misiniz?')) {
                        deleteGlobalListItem('siniflar.why', i)
                      }
                    }}
                    className="absolute top-2 right-2 bg-red-100 text-red-500 p-2 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    title="Maddeyi Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <EditableText id={`siniflar.why.${i}.title`} defaultText={item.title} elementType="h4" className="h4-title text-primary-500 mb-3 block" />
                <EditableText id={`siniflar.why.${i}.desc`} defaultText={item.desc} elementType="p" className="text-accent-700 block" multiline />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Siniflar