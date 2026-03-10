import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Calendar, Tag, ArrowRight, Eye, EyeOff } from 'lucide-react'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'

const Yayinlar = () => {
    const { data, addItem, deleteItem, updateItem } = useData()
    const { isAdmin } = useAuth()

    const handleAddPublication = () => {
        const newPublication = {
            id: Date.now().toString(),
            title: 'Yeni Yayın Başlığı',
            date: new Date().toISOString().split('T')[0],
            category: 'Haberler',
            image: 'https://images.unsplash.com/photo-1546422904-90eab23c3d7e?w=800&h=400&fit=crop',
            excerpt: 'Yayının kısa özeti burada yer alacak.',
            content: 'Yayının tam içeriği burada bulunacak. Öğrencilerimiz ve velilerimiz detaylara buradan ulaşabilir.',
            hasDetails: true
        }
        addItem('news', newPublication)
    }

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                <div className="container-custom">
                    <EditableText
                        id="yayinlar.hero.title"
                        defaultText="Yayınlar & Haberler"
                        elementType="h1"
                        className="h1-title text-white mb-6 block"
                    />
                    <EditableText
                        id="yayinlar.hero.desc"
                        defaultText="Adana Han Akademi'den en güncel haberler, yayınlanan makaleler ve duyurular."
                        elementType="p"
                        className="text-xl text-white/90 block"
                        multiline
                    />
                </div>
            </section>

            {/* Publications Grid */}
            <section className="section-padding bg-accent-50">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {data.news?.map((item) => (
                            <div key={item.id} className="card-hover flex flex-col h-full relative group bg-white">
                                {isAdmin && (
                                    <button
                                        onClick={() => {
                                            if (confirm('Bu yayını silmek istediğinize emin misiniz?')) {
                                                deleteItem('news', item.id)
                                            }
                                        }}
                                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 z-10 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}

                                <EditableImage
                                    id={`yayinlar.${item.id}.img`}
                                    defaultUrl={item.image}
                                    className="w-full h-48 object-cover rounded-t-lg"
                                />

                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center justify-between mb-3 text-sm text-accent-500">
                                        <div className="flex items-center">
                                            <Tag className="w-4 h-4 mr-1 text-primary-500" />
                                            <EditableText id={`yayinlar.${item.id}.category`} defaultText={item.category} elementType="span" />
                                        </div>
                                        <div className="flex items-center">
                                            <Calendar className="w-4 h-4 mr-1 text-primary-500" />
                                            <EditableText id={`yayinlar.${item.id}.date`} defaultText={item.date} elementType="span" />
                                        </div>
                                    </div>

                                    <EditableText
                                        id={`yayinlar.${item.id}.title`}
                                        defaultText={item.title}
                                        elementType="h3"
                                        className="h3-title mb-3 block"
                                    />

                                    <EditableText
                                        id={`yayinlar.${item.id}.excerpt`}
                                        defaultText={item.excerpt}
                                        elementType="p"
                                        className="text-accent-600 mb-4 block font-medium"
                                        multiline
                                    />

                                    <div className="border-t border-accent-200 mt-auto pt-4 flex flex-col space-y-4">
                                        <EditableText
                                            id={`yayinlar.${item.id}.content`}
                                            defaultText={item.content.substring(0, 100) + '...'}
                                            elementType="p"
                                            className="text-sm text-accent-700 block"
                                            multiline
                                        />
                                        <div className="flex items-center justify-between">
                                            {(item.hasDetails !== false || isAdmin) && (
                                                <Link
                                                    to={`/yayinlar/${item.id}`}
                                                    className={`font-semibold flex items-center transition-colors ${item.hasDetails === false ? 'text-accent-400' : 'text-primary-500 hover:text-primary-600'}`}
                                                    onClick={(e) => {
                                                        if (item.hasDetails === false && !isAdmin) e.preventDefault();
                                                    }}
                                                >
                                                    Detayları Gör <ArrowRight className="w-4 h-4 ml-1" />
                                                </Link>
                                            )}
                                            {isAdmin && (
                                                <button
                                                    onClick={() => updateItem('news', item.id, { hasDetails: item.hasDetails === false ? true : false })}
                                                    className={`flex items-center space-x-1 text-xs px-2 py-1 rounded border transition-colors ${item.hasDetails === false ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' : 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100'}`}
                                                    title={item.hasDetails === false ? "Detay Butonu Kapalı (Açmak için tıkla)" : "Detay Butonu Açık (Kapatmak için tıkla)"}
                                                >
                                                    {item.hasDetails === false ? <><EyeOff className="w-3 h-3" /><span>Gizli</span></> : <><Eye className="w-3 h-3" /><span>Açık</span></>}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {isAdmin && (
                            <div
                                onClick={handleAddPublication}
                                className="card-hover border-4 border-dashed border-primary-200 flex flex-col items-center justify-center cursor-pointer min-h-[400px] hover:border-primary-500 hover:bg-primary-50 transition-colors bg-transparent"
                            >
                                <div className="bg-primary-100 p-4 rounded-full mb-4">
                                    <Plus className="w-12 h-12 text-primary-500" />
                                </div>
                                <h3 className="h3-title text-primary-500">Yeni Yayın Ekle</h3>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Yayinlar
