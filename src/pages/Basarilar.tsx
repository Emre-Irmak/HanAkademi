import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { Trophy, Trash2, Plus, ArrowRight, Eye, EyeOff } from 'lucide-react'
import EditableText from '../components/EditableText'

const Basarilar = () => {
  const { data, addItem, deleteItem, updateItem, globalLists, addGlobalListItem, deleteGlobalListItem } = useData()
  const { isAdmin } = useAuth()

  const handleAddAchievement = () => {
    const newAchievement = {
      id: Date.now().toString(),
      title: 'Yeni Başarı',
      description: 'Yeni başarı açıklaması',
      year: new Date().getFullYear(),
      category: 'Genel',
      students: ['Öğrenci Adı'],
      hasDetails: true
    }
    addItem('achievements', newAchievement)
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="basarilar.hero.title"
            defaultText="Başarılarımız"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="basarilar.hero.desc"
            defaultText="Adana Han Akademi öğrencilerinin ulusal ve uluslararası başarılarından gurur duyuyoruz."
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-8">
            {data.achievements?.map((achievement) => (
              <div key={achievement.id} className="card-hover border-l-4 border-primary-500 relative">
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Bu başarıyı silmek istediğinize emin misiniz?')) {
                        deleteItem('achievements', achievement.id)
                      }
                    }}
                    className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 z-10 shadow-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <div className="flex items-start justify-between mb-4 pr-12">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Trophy className="w-6 h-6 text-primary-500" />
                      <EditableText id={`basarilar.ach.${achievement.id}.category`} defaultText={achievement.category} elementType="span" className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold" />
                    </div>
                    <EditableText id={`basarilar.ach.${achievement.id}.title`} defaultText={achievement.title} elementType="h3" className="h3-title text-primary-500" />
                  </div>
                  <div className="text-right">
                    <EditableText id={`basarilar.ach.${achievement.id}.year`} defaultText={achievement.year.toString()} elementType="span" className="text-3xl font-bold text-secondary-500 block" />
                  </div>
                </div>
                <EditableText id={`basarilar.ach.${achievement.id}.desc`} defaultText={achievement.description} elementType="p" className="body-lg mb-6 block" multiline />
                <div className="flex flex-wrap gap-2 items-center">
                  {achievement.students.map((student: string, j: number) => (
                    <div key={j} className="bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm flex items-center space-x-1 group">
                      <EditableText id={`basarilar.ach.${achievement.id}.student.${j}`} defaultText={student} elementType="span" />
                      {isAdmin && (
                        <button
                          onClick={() => {
                            if (confirm('Öğrenciyi silmek istiyor musunuz?')) {
                              const newStudents = [...achievement.students];
                              newStudents.splice(j, 1);
                              updateItem('achievements', achievement.id, { students: newStudents });
                            }
                          }}
                          className="p-0.5 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity ml-1"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                  {isAdmin && (
                    <button
                      onClick={() => {
                        const newStudents = [...achievement.students, 'Yeni Öğrenci'];
                        updateItem('achievements', achievement.id, { students: newStudents });
                      }}
                      className="px-2 py-1 text-xs bg-primary-100 text-primary-500 rounded-full hover:bg-primary-200 transition-colors flex items-center shadow-sm"
                    >
                      <Plus className="w-3 h-3 mr-1" /> Ekle
                    </button>
                  )}
                </div>

                <div className="mt-6 pt-6 border-t border-accent-100 flex items-center justify-between w-full">
                  {(achievement.hasDetails !== false || isAdmin) && (
                    <Link
                      to={`/basarilar/${achievement.id}`}
                      className={`font-semibold flex items-center transition-colors w-fit ${achievement.hasDetails === false ? 'text-accent-400' : 'text-primary-500 hover:text-primary-600'}`}
                      onClick={(e) => {
                        if (achievement.hasDetails === false && !isAdmin) e.preventDefault();
                      }}
                    >
                      Detayları Gör <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  )}

                  {isAdmin && (
                    <button
                      onClick={() => updateItem('achievements', achievement.id, { hasDetails: achievement.hasDetails === false ? true : false })}
                      className={`flex items-center space-x-1 text-xs px-2 py-1 rounded border transition-colors ml-auto ${achievement.hasDetails === false ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' : 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100'}`}
                      title={achievement.hasDetails === false ? "Detay Butonu Kapalı (Açmak için tıkla)" : "Detay Butonu Açık (Kapatmak için tıkla)"}
                    >
                      {achievement.hasDetails === false ? <><EyeOff className="w-3 h-3" /><span>Gizli</span></> : <><Eye className="w-3 h-3" /><span>Açık</span></>}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isAdmin && (
              <div
                onClick={handleAddAchievement}
                className="card-hover border-4 border-dashed border-primary-200 flex flex-col items-center justify-center cursor-pointer min-h-[150px] hover:border-primary-500 hover:bg-primary-50 transition-colors"
              >
                <div className="bg-primary-100 p-4 rounded-full mb-4">
                  <Plus className="w-12 h-12 text-primary-500" />
                </div>
                <h3 className="h3-title text-primary-500">Yeni Başarı Ekle</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-primary-50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <EditableText
              id="basarilar.stats.title"
              defaultText="Başarı İstatistikleri"
              elementType="h2"
              className="h2-title text-center block"
            />
            {isAdmin && (
              <button
                onClick={() => {
                  addGlobalListItem('basarilar.stats', {
                    number: '99',
                    label: 'Yeni Etiket',
                  })
                }}
                className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni İstatistik Ekle</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(globalLists['basarilar.stats'] || [
              { number: '1500+', label: 'Mezun Öğrenci' },
              { number: '95%', label: 'LGS Başarı Oranı' },
              { number: '50+', label: 'Ulusal Ödülü' },
              { number: '15+', label: 'Uluslararası Başarı' },
            ]).map((stat: any, i: number) => (
              <div key={i} className="card text-center relative group">
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('İstatistiği silmek istiyor musunuz?')) {
                        deleteGlobalListItem('basarilar.stats', i)
                      }
                    }}
                    className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <EditableText
                  id={`basarilar.stat.${i}.num`}
                  defaultText={stat.number}
                  elementType="div"
                  className="text-4xl font-bold text-primary-500 mb-2 block"
                />
                <EditableText
                  id={`basarilar.stat.${i}.lbl`}
                  defaultText={stat.label}
                  elementType="p"
                  className="text-lg text-accent-700 block"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Basarilar