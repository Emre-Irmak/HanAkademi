import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Calendar, Clock, MapPin, ArrowLeft, Plus, Trash2 } from 'lucide-react'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'

const EtkinlikDetay = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { data, globalLists, addGlobalListItem, deleteGlobalListItem } = useData()
    const { isAdmin } = useAuth()

    const event = data.events?.find((item) => item.id === id)

    if (!event) {
        return (
            <div className="pt-32 pb-20 text-center min-h-screen">
                <h2 className="h2-title text-primary-500 mb-4">Etkinlik Bulunamadı</h2>
                <button onClick={() => navigate('/etkinlikler')} className="btn-primary">
                    Etkinliklere Dön
                </button>
            </div>
        )
    }

    const listKey = `etkinlik.${event.id}.gallery`
    const galleryItems = globalLists[listKey] || []

    return (
        <div className="pt-20 min-h-screen bg-white">
            <div className="container-custom max-w-4xl py-12">
                <button
                    onClick={() => navigate('/etkinlikler')}
                    className="text-accent-500 hover:text-primary-500 flex items-center mb-8 transition-colors font-medium"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Etkinliklere Dön
                </button>

                {/* Hero / Cover Image for the Event */}
                <div className="relative w-full h-[40vh] md:h-[50vh] rounded-2xl overflow-hidden mb-8 shadow-lg">
                    <EditableImage
                        id={`etkinlik_img_${event.id}`}
                        defaultUrl={event.image}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                    <div className="absolute bottom-6 left-6 right-6 pointer-events-none text-white">
                        <span className="inline-block bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold mb-3 pointer-events-auto shadow-sm">
                            <EditableText id={`event.${event.id}.category`} defaultText={event.category} elementType="span" />
                        </span>
                        <EditableText
                            id={`event.${event.id}.title`}
                            defaultText={event.title}
                            elementType="h1"
                            className="text-3xl md:text-5xl font-bold block mb-2 text-white drop-shadow-md pointer-events-auto"
                        />
                    </div>
                </div>

                {/* Event Info Bar */}
                <div className="bg-primary-50 rounded-xl p-6 mb-10 border border-primary-100 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                    <div className="flex items-center space-x-3 text-primary-700">
                        <Calendar className="w-6 h-6 text-primary-500 flex-shrink-0" />
                        <div>
                            <p className="text-xs font-semibold uppercase text-primary-500 opacity-80 mb-0.5">Tarih</p>
                            <EditableText id={`event.${event.id}.date`} defaultText={event.date} elementType="div" className="font-bold block" />
                        </div>
                    </div>
                    <div className="h-px w-full md:w-px md:h-10 bg-primary-200" />
                    <div className="flex items-center space-x-3 text-primary-700">
                        <Clock className="w-6 h-6 text-primary-500 flex-shrink-0" />
                        <div>
                            <p className="text-xs font-semibold uppercase text-primary-500 opacity-80 mb-0.5">Saat</p>
                            <EditableText id={`event.${event.id}.time`} defaultText={event.time} elementType="div" className="font-bold block" />
                        </div>
                    </div>
                    <div className="h-px w-full md:w-px md:h-10 bg-primary-200" />
                    <div className="flex items-center space-x-3 text-primary-700">
                        <MapPin className="w-6 h-6 text-primary-500 flex-shrink-0" />
                        <div>
                            <p className="text-xs font-semibold uppercase text-primary-500 opacity-80 mb-0.5">Konum</p>
                            <EditableText id={`event.${event.id}.location`} defaultText={event.location} elementType="div" className="font-bold block" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none text-accent-700 space-y-6 mb-12">
                    <EditableText
                        id={`event.${event.id}.desc`}
                        defaultText={event.description}
                        elementType="div"
                        className="whitespace-pre-wrap block text-xl text-primary-600 font-medium leading-relaxed"
                        multiline
                    />

                    <div className="pt-6 border-t border-accent-100">
                        <EditableText
                            id={`event.${event.id}.extendedContent`}
                            defaultText="Etkinliğin tam programı, konuşmacılar veya katılımcı bilgileri gibi daha fazla detayı buraya girebilirsiniz."
                            elementType="div"
                            className="whitespace-pre-wrap block text-lg leading-relaxed"
                            multiline
                        />
                    </div>
                </div>

                {/* Photo Gallery Section */}
                <div className="border-t border-accent-200 pt-12">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-primary-600">Etkinlik Görselleri</h2>
                        {isAdmin && (
                            <button
                                onClick={() => {
                                    addGlobalListItem(listKey, {
                                        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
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
                            <p className="text-accent-500 italic">Etkinliğe ait görsel bulunmamaktadır.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EtkinlikDetay
