import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Trophy, ArrowLeft, Plus, Trash2 } from 'lucide-react'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'

const BasariDetay = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { data, globalLists, addGlobalListItem, deleteGlobalListItem, updateItem } = useData()
    const { isAdmin } = useAuth()

    const achievement = data.achievements?.find((item) => item.id === id)

    if (!achievement) {
        return (
            <div className="pt-32 pb-20 text-center min-h-screen">
                <h2 className="h2-title text-primary-500 mb-4">Başarı Bulunamadı</h2>
                <button onClick={() => navigate('/basarilar')} className="btn-primary">
                    Başarılara Dön
                </button>
            </div>
        )
    }

    const listKey = `basari.${achievement.id}.gallery`
    const galleryItems = globalLists[listKey] || []

    return (
        <div className="pt-20 min-h-screen bg-white">
            <div className="container-custom max-w-4xl py-12">
                <button
                    onClick={() => navigate('/basarilar')}
                    className="text-accent-500 hover:text-primary-500 flex items-center mb-8 transition-colors font-medium"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Başarılara Dön
                </button>

                {/* Header Sub info */}
                <div className="flex items-center space-x-3 mb-6">
                    <Trophy className="w-8 h-8 text-primary-500" />
                    <EditableText
                        id={`basarilar.ach.${achievement.id}.category`}
                        defaultText={achievement.category}
                        elementType="span"
                        className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold"
                    />
                    <EditableText
                        id={`basarilar.ach.${achievement.id}.year`}
                        defaultText={achievement.year.toString()}
                        elementType="span"
                        className="text-xl font-bold text-secondary-500 block"
                    />
                </div>

                {/* Title */}
                <EditableText
                    id={`basarilar.ach.${achievement.id}.title`}
                    defaultText={achievement.title}
                    elementType="h1"
                    className="text-3xl md:text-5xl font-bold text-primary-500 mb-8 block"
                />

                {/* Content */}
                <div className="prose prose-lg max-w-none text-accent-700 space-y-6 mb-12">
                    <EditableText
                        id={`basarilar.ach.${achievement.id}.desc`}
                        defaultText={achievement.description}
                        elementType="div"
                        className="whitespace-pre-wrap block text-xl text-primary-600 font-medium"
                        multiline
                    />

                    <div className="pt-6 border-t border-accent-100">
                        <EditableText
                            id={`basarilar.ach.${achievement.id}.extendedContent`}
                            defaultText="Bu başarının hikayesini, detaylarını ve öğrenci görüşlerini buraya ekleyebilirsiniz."
                            elementType="div"
                            className="whitespace-pre-wrap block text-lg"
                            multiline
                        />
                    </div>
                </div>

                {/* Students list for reference */}
                {(achievement.students?.length > 0 || isAdmin) && (
                    <div className="bg-primary-50 rounded-xl p-6 mb-12 border-l-4 border-primary-500">
                        <h3 className="h4-title text-primary-500 mb-4">Başarıda Emeği Geçen Öğrenciler</h3>
                        <div className="flex flex-wrap gap-2 items-center">
                            {achievement.students?.map((student: string, j: number) => (
                                <div key={j} className="bg-white border border-primary-200 text-primary-700 px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1 group">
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
                                            title="Öğrenciyi Sil"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    )}
                                </div>
                            ))}
                            {isAdmin && (
                                <button
                                    onClick={() => {
                                        const newStudents = [...(achievement.students || []), 'Yeni Öğrenci'];
                                        updateItem('achievements', achievement.id, { students: newStudents });
                                    }}
                                    className="px-3 py-2 text-sm bg-primary-100 text-primary-500 rounded-full hover:bg-primary-200 transition-colors flex items-center shadow-sm font-medium"
                                >
                                    <Plus className="w-4 h-4 mr-1" /> Ekle
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Photo Gallery Section */}
                <div className="border-t border-accent-200 pt-12">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-primary-600">Fotoğraf Galerisi</h2>
                        {isAdmin && (
                            <button
                                onClick={() => {
                                    addGlobalListItem(listKey, {
                                        image: 'https://images.unsplash.com/photo-1523240795612-9a054649f1b6?w=600&h=400&fit=crop',
                                        caption: 'Fotoğraf Açıklaması'
                                    })
                                }}
                                className="btn-primary flex items-center space-x-2 text-sm"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Fotoğraf Ekle</span>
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
                            <p className="text-accent-500 italic">Başarıya ait fotoğraf bulunmamaktadır.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BasariDetay
