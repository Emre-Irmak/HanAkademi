import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { Calendar, Clock, MapPin, Trash2, Plus, Eye, EyeOff } from 'lucide-react'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'

const Etkinlikler = () => {
  const { data, addItem, deleteItem, updateItem } = useData()
  const { isAdmin } = useAuth()

  const handleAddEvent = () => {
    const newEvent = {
      id: Date.now().toString(),
      title: 'Yeni Etkinlik Başlığı',
      date: '2026-04-01',
      time: '10:00 - 12:00',
      location: 'Etkinlik Alanı',
      category: 'Genel',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      description: 'Etkinlik açıklaması buraya gelecek.',
      hasDetails: true
    }
    addItem('events', newEvent)
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="etkinlikler.hero.title"
            defaultText="Etkinliklerimiz"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="etkinlikler.hero.desc"
            defaultText="Akademik çalışmaların yanı sıra, sosyal ve kültürel gelişim için düzenli etkinlikler organize ediyoruz."
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* Events Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <EditableText
            id="etkinlikler.list.title"
            defaultText="Yaklaşan Etkinlikler"
            elementType="h2"
            className="h2-title mb-12 block"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.events.map((event) => (
              <div key={event.id} className="card-hover relative transition-all duration-300">
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Bu etkinliği silmek istediğinize emin misiniz?')) {
                        deleteItem('events', event.id)
                      }
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 z-10 shadow-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <EditableImage
                  id={`event_img_${event.id}`}
                  defaultUrl={event.image}
                  className="w-full h-48 rounded-lg mb-6 overflow-hidden"
                />
                <div className="mb-4">
                  <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {event.category}
                  </span>
                </div>
                <h3 className="h4-title mb-4 text-primary-500">{event.title}</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center space-x-2 text-accent-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{event.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-accent-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-accent-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{event.location}</span>
                  </div>
                </div>
                <EditableText id={`event.${event.id}.desc`} defaultText={event.description.substring(0, 100) + '...'} elementType="p" className="text-accent-700 mb-6 block" multiline />
                <div className="mt-auto flex flex-col md:flex-row items-center justify-between gap-2 w-full">
                  {(event.hasDetails !== false || isAdmin) && (
                    <Link
                      to={`/etkinlikler/${event.id}`}
                      className={`w-full flex-[4] btn-secondary btn-sm text-center block ${event.hasDetails === false ? 'opacity-50 pointer-events-none' : ''}`}
                      onClick={(e) => {
                        if (event.hasDetails === false && !isAdmin) e.preventDefault();
                      }}
                    >
                      Detaylı Bilgiler
                    </Link>
                  )}
                  {isAdmin && (
                    <button
                      onClick={() => updateItem('events', event.id, { hasDetails: event.hasDetails === false ? true : false })}
                      className={`flex-[1] flex justify-center items-center p-2 rounded border transition-colors ${event.hasDetails === false ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' : 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100'}`}
                      title={event.hasDetails === false ? "Detay Butonu Kapalı (Açmak için tıkla)" : "Detay Butonu Açık (Kapatmak için tıkla)"}
                    >
                      {event.hasDetails === false ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isAdmin && (
              <div
                onClick={handleAddEvent}
                className="card-hover border-4 border-dashed border-primary-200 flex flex-col items-center justify-center cursor-pointer min-h-[350px] hover:border-primary-500 hover:bg-primary-50 transition-colors"
              >
                <div className="bg-primary-100 p-4 rounded-full mb-4">
                  <Plus className="w-12 h-12 text-primary-500" />
                </div>
                <h3 className="h3-title text-primary-500">Yeni Etkinlik Ekle</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-primary-50">
        <div className="container-custom">
          <h2 className="h2-title text-center mb-12">Etkinlik Kategorileri</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '📚',
                title: 'Akademik Etkinlikler',
                desc: 'Olimpiyatlar, yarışmalar, seminerler ve bilim fuarları.',
                examples: ['Matematik Olimpiyatı', 'Bilim Fuarı', 'Yazının Yarışması'],
              },
              {
                icon: '🎊',
                title: 'Sosyal Etkinlikler',
                desc: 'Piknikler, sınıf etkinlikleri ve okulsal kutlamalar.',
                examples: ['Spor Günü', 'Tiyatro Oyunu', 'Bahar Festivali'],
              },
              {
                icon: '🎨',
                title: 'Sanat & Kültür',
                desc: 'Sanat sergileri, konserler, kütüphane çalışmaları.',
                examples: ['Sanat Sergisi', 'Müzik Konseyi', 'Edebiyat Kulübü'],
              },
            ].map((cat, i) => (
              <div key={i} className="card">
                <div className="text-5xl mb-4">{cat.icon}</div>
                <h3 className="h4-title text-primary-500 mb-3">{cat.title}</h3>
                <p className="text-accent-700 mb-4">{cat.desc}</p>
                <div className="pt-4 border-t border-accent-200">
                  <p className="text-sm font-semibold text-primary-500 mb-2">Örnek Etkinlikler:</p>
                  <ul className="space-y-1">
                    {cat.examples.map((ex, j) => (
                      <li key={j} className="text-sm text-accent-700">• {ex}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Etkinlikler