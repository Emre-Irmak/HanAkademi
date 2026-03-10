import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { AlertCircle, Info, AlertTriangle, ArrowLeft, Plus, Trash2 } from 'lucide-react'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'

const DuyuruDetay = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { data, globalLists, addGlobalListItem, deleteGlobalListItem } = useData()
    const { isAdmin } = useAuth()

    const announcement = data.announcements?.find((item) => item.id === id)

    if (!announcement) {
        return (
            <div className="pt-32 pb-20 text-center min-h-screen">
                <h2 className="h2-title text-primary-500 mb-4">Duyuru Bulunamadı</h2>
                <button onClick={() => navigate('/duyurular')} className="btn-primary">
                    Duyurulara Dön
                </button>
            </div>
        )
    }

    const getImportanceIcon = (importance: string) => {
        switch (importance) {
            case 'urgent':
                return <AlertTriangle className="w-6 h-6 flex-shrink-0" />
            case 'important':
                return <AlertCircle className="w-6 h-6 flex-shrink-0" />
            default:
                return <Info className="w-6 h-6 flex-shrink-0" />
        }
    }

    const getImportanceColor = (importance: string) => {
        switch (importance) {
            case 'urgent':
                return 'bg-red-50 border-red-500 text-red-700'
            case 'important':
                return 'bg-yellow-50 border-yellow-500 text-yellow-700'
            default:
                return 'bg-blue-50 border-blue-500 text-blue-700'
        }
    }

    const listKey = `duyuru.${announcement.id}.gallery`
    const galleryItems = globalLists[listKey] || []

    return (
        <div className="pt-20 min-h-screen bg-white">
            <div className="container-custom max-w-4xl py-12">
                <button
                    onClick={() => navigate('/duyurular')}
                    className="text-accent-500 hover:text-primary-500 flex items-center mb-8 transition-colors font-medium"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Duyurulara Dön
                </button>

                {/* Announcement Header */}
                <div className={`rounded-xl border-l-4 p-8 mb-12 relative ${getImportanceColor(announcement.importance)}`}>
                    <div className="flex items-center space-x-3 mb-6">
                        <div className={`${announcement.importance === 'urgent' ? 'text-red-500' : announcement.importance === 'important' ? 'text-yellow-500' : 'text-blue-500'}`}>
                            {getImportanceIcon(announcement.importance)}
                        </div>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase ${announcement.importance === 'urgent' ? 'bg-red-500 text-white' :
                            announcement.importance === 'important' ? 'bg-yellow-500 text-white' :
                                'bg-blue-500 text-white'
                            }`}>
                            {announcement.importance === 'urgent' ? 'ACİL' : announcement.importance === 'important' ? 'ÖNEMLİ' : 'NORMAL'}
                        </span>
                        <EditableText
                            id={`duyuru.${announcement.id}.date`}
                            defaultText={announcement.date}
                            elementType="span"
                            className="text-sm font-medium opacity-80"
                        />
                    </div>

                    <EditableText
                        id={`duyuru.${announcement.id}.title`}
                        defaultText={announcement.title}
                        elementType="h1"
                        className="text-3xl md:text-4xl font-bold mb-6 block"
                    />

                    <div className="prose prose-lg max-w-none opacity-90">
                        <EditableText
                            id={`duyuru.${announcement.id}.content`}
                            defaultText={announcement.content}
                            elementType="div"
                            className="whitespace-pre-wrap block"
                            multiline
                        />
                        <div className="pt-6 mt-6 border-t border-black/10">
                            <EditableText
                                id={`duyuru.${announcement.id}.extendedContent`}
                                defaultText="Buraya duyurunun detaylarını veya ek açıklamalarını girebilirsiniz."
                                elementType="div"
                                className="whitespace-pre-wrap block text-lg"
                                multiline
                            />
                        </div>
                    </div>
                </div>

                {/* Photo Gallery Section */}
                <div className="border-t border-accent-200 pt-12">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-primary-600">Duyuru Görselleri</h2>
                        {isAdmin && (
                            <button
                                onClick={() => {
                                    addGlobalListItem(listKey, {
                                        image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop',
                                        caption: 'Görsel Açıklaması'
                                    })
                                }}
                                className="btn-primary flex items-center space-x-2 text-sm"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Görsel Ekle</span>
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {galleryItems.map((item: any, i: number) => (
                            <div key={i} className="card relative group bg-accent-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                                {isAdmin && (
                                    <button
                                        onClick={() => {
                                            if (confirm('Bu görseli silmek istiyor musunuz?')) {
                                                deleteGlobalListItem(listKey, i)
                                            }
                                        }}
                                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 z-10 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                                <EditableImage
                                    id={`${listKey}.${i}.img`}
                                    defaultUrl={item.image}
                                    className="w-full h-48 sm:h-64 object-cover"
                                />
                                <div className="p-4 bg-white">
                                    <EditableText
                                        id={`${listKey}.${i}.caption`}
                                        defaultText={item.caption}
                                        elementType="p"
                                        className="text-accent-600 text-center text-sm font-medium italic"
                                        multiline
                                    />
                                </div>
                            </div>
                        ))}
                        {galleryItems.length === 0 && !isAdmin && (
                            <p className="text-accent-500 italic">Duyuruya ait görsel bulunmamaktadır.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DuyuruDetay
