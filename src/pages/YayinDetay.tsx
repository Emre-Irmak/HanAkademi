import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { Calendar, Tag, ArrowLeft } from 'lucide-react'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'

const YayinDetay = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { data } = useData()

    const publication = data.news?.find((item) => item.id === id)

    if (!publication) {
        return (
            <div className="pt-32 pb-20 text-center min-h-screen">
                <h2 className="h2-title text-primary-500 mb-4">Yayın Bulunamadı</h2>
                <button onClick={() => navigate('/yayinlar')} className="btn-primary">
                    Yayınlara Dön
                </button>
            </div>
        )
    }

    return (
        <div className="pt-20 min-h-screen bg-accent-50">
            {/* Hero Section / Cover Image */}
            <section className="relative h-[40vh] md:h-[50vh] w-full">
                <EditableImage
                    id={`yayinlar.${publication.id}.img`}
                    defaultUrl={publication.image}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 pointer-events-none" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 pointer-events-none">
                    <div className="container-custom pointer-events-auto">
                        <button
                            onClick={() => navigate('/yayinlar')}
                            className="text-white/80 hover:text-white flex items-center mb-6 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2" />
                            Yayınlara Dön
                        </button>
                        <div className="flex items-center space-x-4 mb-4 text-white/90">
                            <span className="flex items-center bg-primary-500/80 px-3 py-1 rounded-full text-sm font-semibold">
                                <Tag className="w-4 h-4 mr-1" />
                                <EditableText id={`yayinlar.${publication.id}.category`} defaultText={publication.category} elementType="span" />
                            </span>
                            <span className="flex items-center text-sm">
                                <Calendar className="w-4 h-4 mr-1" />
                                <EditableText id={`yayinlar.${publication.id}.date`} defaultText={publication.date} elementType="span" />
                            </span>
                        </div>
                        <EditableText
                            id={`yayinlar.${publication.id}.title`}
                            defaultText={publication.title}
                            elementType="h1"
                            className="text-3xl md:text-5xl font-bold text-white mb-4 block"
                        />
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="section-padding">
                <div className="container-custom max-w-4xl">
                    <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 -mt-24 relative z-10">
                        <EditableText
                            id={`yayinlar.${publication.id}.excerpt`}
                            defaultText={publication.excerpt}
                            elementType="p"
                            className="text-xl text-primary-600 font-medium mb-8 pb-8 border-b border-accent-100 block"
                            multiline
                        />

                        <div className="prose prose-lg max-w-none text-accent-700 space-y-6">
                            <EditableText
                                id={`yayinlar.${publication.id}.content`}
                                defaultText={publication.content}
                                elementType="div"
                                className="whitespace-pre-wrap block"
                                multiline
                            />

                            <div className="pt-6 border-t border-accent-100">
                                <EditableText
                                    id={`yayinlar.${publication.id}.extendedContent`}
                                    defaultText="Buraya yayının devamını, detaylı analizleri veya ek bilgileri girebilirsiniz. Tıklayarak düzenlemeye başlayın."
                                    elementType="div"
                                    className="whitespace-pre-wrap block"
                                    multiline
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default YayinDetay
