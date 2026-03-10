import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Trash2, Mail, MailOpen, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import type { Message } from '../data/mockData'

const Bildirimler = () => {
    const { data, updateItem, deleteItem } = useData()
    const { isAdmin } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (!isAdmin) {
            navigate('/') // Redirect non-admins to home natively
        }
    }, [isAdmin, navigate])

    if (!isAdmin) return null // Prevent rendering completely if not admin

    const messages = data.messages || []
    const unreadCount = messages.filter((m: Message) => !m.read).length

    return (
        <div className="pt-20 min-h-screen bg-accent-50">
            {/* Header */}
            <section className="bg-primary-500 text-white py-12">
                <div className="container-custom">
                    <h1 className="h1-title mb-4">Bildirimler</h1>
                    <div className="flex items-center space-x-2 text-primary-100">
                        <Mail className="w-5 h-5" />
                        <p className="text-lg">Gelen İletişim Formları</p>
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom max-w-5xl">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-primary-600">Gelen Mesajlar</h2>
                        <span className="bg-primary-100 text-primary-700 font-semibold px-4 py-1.5 rounded-full">
                            {unreadCount} Okunmamış YENİ Mesaj
                        </span>
                    </div>

                    {messages.length === 0 ? (
                        <div className="bg-white p-12 rounded-xl border border-accent-200 text-center shadow-sm">
                            <AlertCircle className="w-16 h-16 text-accent-400 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-accent-700 mb-2">Henüz mesajınız yok</h3>
                            <p className="text-accent-500">İletişim formundan gönderilen mesajlar burada listelenecektir.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Sort messages: Unread first, then date descending */}
                            {[...messages].sort((a: Message, b: Message) => {
                                if (a.read === b.read) return new Date(b.date).getTime() - new Date(a.date).getTime();
                                return a.read ? 1 : -1;
                            }).map((message: Message) => (
                                <div
                                    key={message.id}
                                    className={`relative p-6 rounded-xl border transition-all ${!message.read ? 'bg-white border-primary-200 shadow-md border-l-4 border-l-primary-500' : 'bg-accent-50/50 border-accent-200'}`}
                                >
                                    <div className="flex justify-between items-start mb-4 pr-12">
                                        <div>
                                            <div className="flex items-center space-x-3 mb-1">
                                                <h3 className={`text-xl ${!message.read ? 'font-bold text-primary-600' : 'font-semibold text-accent-700'}`}>
                                                    {message.name}
                                                </h3>
                                                {!message.read && (
                                                    <span className="bg-secondary-500 text-white text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Yeni</span>
                                                )}
                                            </div>
                                            <div className="flex flex-wrap text-sm text-accent-500 gap-4 mt-2">
                                                <div className="flex items-center bg-accent-100 px-3 py-1 rounded-full text-accent-700">
                                                    <span className="font-semibold mr-2">Email:</span> {message.email}
                                                </div>
                                                <div className="flex items-center bg-accent-100 px-3 py-1 rounded-full text-accent-700">
                                                    <span className="font-semibold mr-2">Tel:</span> {message.phone}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-sm text-accent-500 font-medium whitespace-nowrap">
                                            {new Date(message.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>

                                    <div className="p-4 bg-accent-100 rounded-lg text-accent-800 leading-relaxed">
                                        {message.message}
                                    </div>

                                    <div className="absolute top-6 right-6 flex flex-col items-center space-y-2">
                                        <button
                                            onClick={() => updateItem('messages', message.id, { read: !message.read })}
                                            className={`p-2 rounded-full transition-colors ${message.read ? 'bg-accent-200 text-accent-600 hover:bg-accent-300' : 'bg-primary-100 text-primary-600 hover:bg-primary-200'}`}
                                            title={message.read ? "Okunmadı olarak işaretle" : "Okundu olarak işaretle"}
                                        >
                                            {message.read ? <Mail className="w-5 h-5" /> : <MailOpen className="w-5 h-5" />}
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (confirm('Bu mesajı kalıcı olarak silmek istiyor musunuz?')) {
                                                    deleteItem('messages', message.id)
                                                }
                                            }}
                                            className="p-2 bg-red-100 text-red-500 rounded-full hover:bg-red-200 transition-colors"
                                            title="Mesajı Sil"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}

export default Bildirimler
