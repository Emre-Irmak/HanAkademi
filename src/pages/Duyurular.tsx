import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { AlertCircle, Info, AlertTriangle, Trash2, Plus, ArrowRight, Eye, EyeOff } from 'lucide-react'
import EditableText from '../components/EditableText'
import VeliGorusmeSaatleri from '../components/VeliGorusmeSaatleri'

const Duyurular = () => {
  const { data, addItem, deleteItem, updateItem } = useData()
  const { isAdmin } = useAuth()

  const handleAddAnnouncement = () => {
    const newAnnouncement = {
      id: Date.now().toString(),
      title: 'Yeni Duyuru',
      date: new Date().toISOString().split('T')[0],
      importance: 'normal' as const,
      content: 'Duyuru içeriği buraya gelecek.',
      hasDetails: true
    }
    addItem('announcements', newAnnouncement)
  }

  const getImportanceIcon = (importance: string) => {
    switch (importance) {
      case 'urgent':
        return <AlertTriangle className="w-5 h-5 flex-shrink-0" />
      case 'important':
        return <AlertCircle className="w-5 h-5 flex-shrink-0" />
      default:
        return <Info className="w-5 h-5 flex-shrink-0" />
    }
  }

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'urgent':
        return 'bg-red-100 border-red-500 text-red-700'
      case 'important':
        return 'bg-yellow-100 border-yellow-500 text-yellow-700'
      default:
        return 'bg-blue-100 border-blue-500 text-blue-700'
    }
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="duyurular.hero.title"
            defaultText="Duyurular"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="duyurular.hero.desc"
            defaultText="Okul hakkındaki tüm önemli duyuruları bu sayfadan takip edebilirsiniz."
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* Veli Görüşme Saatleri */}
      <VeliGorusmeSaatleri />

      {/* Announcements */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <div className="space-y-6">
            {data.announcements?.map((announcement) => (
              <div
                key={announcement.id}
                className={`card border-l-4 relative transition-all duration-300 ${getImportanceColor(announcement.importance)}`}
              >
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Bu duyuruyu silmek istediğinize emin misiniz?')) {
                        deleteItem('announcements', announcement.id)
                      }
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 z-10 shadow-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3 pr-10">
                    <div className={`mt-1 ${announcement.importance === 'urgent' ? 'text-red-500' : announcement.importance === 'important' ? 'text-yellow-500' : 'text-blue-500'}`}>
                      {getImportanceIcon(announcement.importance)}
                    </div>
                    <div>
                      <EditableText
                        id={`duyuru.${announcement.id}.title`}
                        defaultText={announcement.title}
                        elementType="h3"
                        className="h4-title block"
                      />
                      <EditableText
                        id={`duyuru.${announcement.id}.date`}
                        defaultText={announcement.date}
                        elementType="p"
                        className="text-sm text-accent-600 mt-1 block"
                      />
                    </div>
                  </div>
                  {isAdmin ? (
                    <select
                      value={announcement.importance}
                      onChange={(e) => updateItem('announcements', announcement.id, { importance: e.target.value })}
                      className={`text-xs ml-2 flex-shrink-0 font-semibold px-3 py-1 rounded-full uppercase outline-none cursor-pointer ${announcement.importance === 'urgent' ? 'bg-red-500 text-white' :
                        announcement.importance === 'important' ? 'bg-yellow-500 text-white' :
                          'bg-blue-500 text-white'
                        }`}
                    >
                      <option value="urgent" className="bg-white text-black">ACİL</option>
                      <option value="important" className="bg-white text-black">ÖNEMLİ</option>
                      <option value="normal" className="bg-white text-black">NORMAL</option>
                    </select>
                  ) : (
                    <span
                      className={`text-xs ml-2 flex-shrink-0 font-semibold px-3 py-1 rounded-full uppercase block ${announcement.importance === 'urgent' ? 'bg-red-500 text-white' :
                        announcement.importance === 'important' ? 'bg-yellow-500 text-white' :
                          'bg-blue-500 text-white'
                        }`}
                    >
                      {announcement.importance === 'urgent' ? 'ACİL' : announcement.importance === 'important' ? 'ÖNEMLİ' : 'NORMAL'}
                    </span>
                  )}
                </div>
                <div className="flex flex-col space-y-4 mt-4">
                  <EditableText
                    id={`duyuru.${announcement.id}.content`}
                    defaultText={announcement.content.substring(0, 150) + '...'}
                    elementType="p"
                    className="text-accent-700 leading-relaxed block"
                    multiline
                  />

                  <div className="flex items-center justify-between w-full">
                    {(announcement.hasDetails !== false || isAdmin) && (
                      <Link
                        to={`/duyurular/${announcement.id}`}
                        className={`font-semibold flex items-center transition-colors w-fit ${announcement.hasDetails === false ? 'text-accent-400' : 'text-primary-500 hover:text-primary-600'}`}
                        onClick={(e) => {
                          if (announcement.hasDetails === false && !isAdmin) e.preventDefault();
                        }}
                      >
                        Detayları Gör <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    )}

                    {isAdmin && (
                      <button
                        onClick={() => updateItem('announcements', announcement.id, { hasDetails: announcement.hasDetails === false ? true : false })}
                        className={`flex items-center space-x-1 text-xs px-2 py-1 rounded border transition-colors ml-auto ${announcement.hasDetails === false ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' : 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100'}`}
                        title={announcement.hasDetails === false ? "Detay Butonu Kapalı (Açmak için tıkla)" : "Detay Butonu Açık (Kapatmak için tıkla)"}
                      >
                        {announcement.hasDetails === false ? <><EyeOff className="w-3 h-3" /><span>Gizli</span></> : <><Eye className="w-3 h-3" /><span>Açık</span></>}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isAdmin && (
              <div
                onClick={handleAddAnnouncement}
                className="card-hover border-4 border-dashed border-primary-200 flex flex-col items-center justify-center cursor-pointer min-h-[150px] hover:border-primary-500 hover:bg-primary-50 transition-colors"
              >
                <div className="bg-primary-100 p-4 rounded-full mb-4">
                  <Plus className="w-12 h-12 text-primary-500" />
                </div>
                <h3 className="h3-title text-primary-500">Yeni Duyuru Ekle</h3>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Duyurular