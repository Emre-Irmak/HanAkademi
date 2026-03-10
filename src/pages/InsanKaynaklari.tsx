import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Briefcase, CheckCircle, Trash2, Plus } from 'lucide-react'
import EditableText from '../components/EditableText'

const defaultWhyList = [
  {
    id: 'anlamli',
    icon: '🎯',
    title: 'Anlamlı İş',
    desc: 'Geleceğin liderlerini yetiştirme misyonuyla çalışın.',
  },
  {
    id: 'profesyonel',
    icon: '💼',
    title: 'Profesyonel Ortam',
    desc: 'Modern tesislerde ve teknoloji destekli ortamda çalışın.',
  },
  {
    id: 'kariyer',
    icon: '📈',
    title: 'Kariyer Gelişimi',
    desc: 'Sürekli eğitim ve mesleki gelişim fırsatları.',
  },
  {
    id: 'takim',
    icon: '🤝',
    title: 'Takım Ruhu',
    desc: 'Dengeli ve yardımsever bir çalışma ekibi.',
  },
  {
    id: 'maas',
    icon: '💰',
    title: 'Rekabetçi Maaş',
    desc: 'Sektörde rekabetçi ve adil ücretlendirme.',
  },
  {
    id: 'katki',
    icon: '🏆',
    title: 'Başarıya Katkı',
    desc: 'Öğrencilerin başarısını doğrudan etkileme.',
  },
]

const InsanKaynaklari = () => {
  const { data, addItem, deleteItem, updateItem, globalLists, addGlobalListItem, deleteGlobalListItem } = useData()
  const { isAdmin } = useAuth()

  const handleAddJob = () => {
    const newJob = {
      id: Date.now().toString(),
      position: 'Yeni Pozisyon',
      department: 'Bölüm',
      type: 'Tam Zamanlı',
      qualifications: ['Yeni nitelik 1', 'Yeni nitelik 2'],
    }
    addItem('jobs', newJob)
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="ik.hero.title"
            defaultText="İnsan Kaynakları"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="ik.hero.desc"
            defaultText="Adana Han Akademi ailesi büyüyor. Yetenekli eğitimciler ve profesyoneller arıyoruz."
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <EditableText
              id="ik.why.title"
              defaultText="Neden Adana Han Akademi'de Çalışmalısınız?"
              elementType="h2"
              className="h2-title text-center block"
            />
            {isAdmin && (
              <button
                onClick={() => {
                  addGlobalListItem('ik.why', {
                    id: Date.now().toString(),
                    icon: '🌟',
                    title: 'Yeni Özellik',
                    desc: 'Açıklama.',
                  }, defaultWhyList)
                }}
                className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Madde Ekle</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(globalLists['ik.why'] || defaultWhyList).map((benefit: any, i: number) => {
              const cId = benefit.id || `idx_${i}`;
              return (
                <div key={i} className="card relative group">
                  {isAdmin && (
                    <button
                      onClick={() => {
                        if (confirm('Bu maddeyi silmek istiyor musunuz?')) {
                          deleteGlobalListItem('ik.why', i, defaultWhyList)
                        }
                      }}
                      className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <EditableText id={`ik.why.${cId}.icon`} defaultText={benefit.icon} elementType="div" className="text-4xl mb-4 block" />
                  <EditableText id={`ik.why.${cId}.title`} defaultText={benefit.title} elementType="h3" className="h4-title text-primary-500 mb-3 block pr-6" />
                  <EditableText id={`ik.why.${cId}.desc`} defaultText={benefit.desc} elementType="p" className="text-accent-700 block" multiline />
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding bg-primary-50">
        <div className="container-custom">
          <EditableText
            id="ik.jobs.title"
            defaultText="Açık Pozisyonlar"
            elementType="h2"
            className="h2-title text-center mb-12 block"
          />
          <div className="space-y-6 max-w-3xl mx-auto">
            {data.jobs?.map((job) => (
              <div key={job.id} className="card border-l-4 border-primary-500 hover:shadow-xl transition-shadow relative">
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Bu ilanı silmek istediğinize emin misiniz?')) {
                        deleteItem('jobs', job.id)
                      }
                    }}
                    className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 z-10 shadow-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Briefcase className="w-6 h-6 text-primary-500" />
                      <h3 className="h4-title text-primary-500">{job.position}</h3>
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm">
                      <span className="flex items-center space-x-1 text-accent-600">
                        <span>{job.department}</span>
                      </span>
                      <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full">
                        {job.type}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="my-4 pt-4 border-t border-accent-200">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-semibold text-accent-900">Gerekli Nitelikler:</p>
                    {isAdmin && (
                      <button
                        onClick={() => {
                          const quals = job.qualifications || [];
                          updateItem('jobs', job.id, { qualifications: [...quals, 'Yeni Nitelik'] });
                        }}
                        className="p-1 bg-primary-100 text-primary-500 rounded-full hover:bg-primary-200 transition-colors"
                        title="Nitelik Ekle"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <ul className="space-y-2">
                    {job.qualifications.map((qual, j) => (
                      <li key={j} className="flex items-start justify-between text-accent-700 group/qual">
                        <div className="flex items-start space-x-2 flex-1">
                          <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                          <EditableText id={`ik.job.${job.id}.qual.${j}`} defaultText={qual} elementType="span" className="block w-full" />
                        </div>
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (confirm('Niteliği silmek istiyor musunuz?')) {
                                const quals = [...job.qualifications];
                                quals.splice(j, 1);
                                updateItem('jobs', job.id, { qualifications: quals });
                              }
                            }}
                            className="p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover/qual:opacity-100 transition-opacity ml-2 flex-shrink-0"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                {!isAdmin && <button className="btn-primary btn-sm mt-4">Başvur</button>}
              </div>
            ))}

            {isAdmin && (
              <div
                onClick={handleAddJob}
                className="card-hover border-4 border-dashed border-primary-200 flex flex-col items-center justify-center cursor-pointer min-h-[200px] hover:border-primary-500 hover:bg-primary-50 transition-colors"
              >
                <div className="bg-primary-100 p-4 rounded-full mb-4">
                  <Plus className="w-12 h-12 text-primary-500" />
                </div>
                <h3 className="h3-title text-primary-500">Yeni İş İlanı Ekle</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Application Info */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8">
            <EditableText id="ik.process.title" defaultText="Başvuru Süreci" elementType="h2" className="h2-title text-center text-primary-500 block" />
            {isAdmin && (
              <button
                onClick={() => {
                  const currentList = globalLists['ik.process'] || [];
                  addGlobalListItem('ik.process', {
                    step: currentList.length + 1,
                    title: 'Yeni Adım',
                    desc: 'Açıklama.',
                  })
                }}
                className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Adım Ekle</span>
              </button>
            )}
          </div>
          <div className="space-y-6">
            {(globalLists['ik.process'] || [
              {
                step: 1,
                title: 'Başvuru',
                desc: 'Özgeçmiş ve motivasyon mektubunuzu gönderin.',
              },
              {
                step: 2,
                title: 'İlk Görüşme',
                desc: 'Uygun adaylarla telefon veya video görüşme yapılır.',
              },
              {
                step: 3,
                title: 'İkinci Görüşme',
                desc: 'Ofis ziyareti ve yönetim ile görüşme.',
              },
              {
                step: 4,
                title: 'Referans Kontrolü',
                desc: 'Referanslarınız sorgulanır.',
              },
              {
                step: 5,
                title: 'Teklifin Sunulması',
                desc: 'Onaylanan adaylara resmi teklif sunulur.',
              },
            ]).map((item: any, i: number) => (
              <div key={i} className="flex items-start space-x-4 relative group">
                <div className="w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <div className="flex-grow">
                  <EditableText id={`ik.process.${i}.title`} defaultText={item.title} elementType="h3" className="font-bold text-accent-900 mb-1 block pr-8" />
                  <EditableText id={`ik.process.${i}.desc`} defaultText={item.desc} elementType="p" className="text-accent-700 block" multiline />
                </div>
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Aşmayı silmek istiyor musunuz?')) {
                        deleteGlobalListItem('ik.process', i)
                      }
                    }}
                    className="absolute top-0 right-0 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-primary-50 rounded-lg border-l-4 border-primary-500">
            <EditableText
              id="ik.apply.title"
              defaultText="Başvuru Yapmak İçin:"
              elementType="p"
              className="text-accent-900 font-semibold mb-3 block"
            />
            <EditableText
              id="ik.apply.text"
              defaultText="Özgeçmiş ve motivasyon mektubunuzu hr@hanakademi.com adresine gönderin."
              elementType="p"
              className="text-accent-700 block"
              multiline
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default InsanKaynaklari