import { useState } from 'react'
import { Send, Trash2, Plus } from 'lucide-react'
import EditableText from '../components/EditableText'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'

const defaultContacts = [
  {
    id: 'tel',
    icon: '☎️',
    title: 'Telefon',
    content: '(0312) 123 45 67',
    subtext: 'Pazartesi-Cuma: 08:00 - 17:00',
  },
  {
    id: 'email',
    icon: '📧',
    title: 'Email',
    content: 'info@hanakademi.com',
    subtext: '24 saat içinde yanıt verilir',
  },
  {
    id: 'adres',
    icon: '📍',
    title: 'Adres',
    content: 'Cinnah Cad. No: 123',
    subtext: 'Ankara, Türkiye - 06100',
  },
];

const Iletisim = () => {
  const { globalLists, addGlobalListItem, deleteGlobalListItem, addItem } = useData()
  const { isAdmin } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Save to global data
    const newMessage = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      date: new Date().toISOString(),
      read: false
    }
    addItem('messages', newMessage)

    alert('Mesajınız başarıyla iletildi. En kısa sürede size dönüş yapacağız.')
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="iletisim.hero.title"
            defaultText="İletişim"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="iletisim.hero.desc"
            defaultText="Sorularınız var mı? Bize ulaşın, size yardımcı olmaktan mutluluk duyarız."
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="flex items-center justify-between mb-2">
                <EditableText
                  id="iletisim.contact.title"
                  defaultText="Bize Ulaşın"
                  elementType="h2"
                  className="h3-title text-primary-500 block"
                />
                {isAdmin && (
                  <button
                    onClick={() => {
                      addGlobalListItem('iletisim.contacts', {
                        id: Date.now().toString(),
                        icon: '📞',
                        title: 'Yeni İletişim',
                        content: 'Detay',
                        subtext: 'Açıklama',
                      }, defaultContacts)
                    }}
                    className="btn-primary flex items-center space-x-1 p-2 text-xs"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Ekle</span>
                  </button>
                )}
              </div>
              {(globalLists['iletisim.contacts'] || defaultContacts).map((contact: any, i: number) => {
                const cId = contact.id || `idx_${i}`;
                return (
                  <div key={i} className="card relative group">
                    {isAdmin && (
                      <button
                        onClick={() => {
                          if (confirm('İletişim bilgisini silmek istiyor musunuz?')) {
                            deleteGlobalListItem('iletisim.contacts', i, defaultContacts)
                          }
                        }}
                        className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                    <div className="flex items-center space-x-4 mb-4 pr-8">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-500 text-2xl">
                        <EditableText id={`iletisim.contact.${cId}.icon`} defaultText={contact.icon} elementType="span" />
                      </div>
                      <EditableText
                        id={`iletisim.contact.${cId}.title`}
                        defaultText={contact.title}
                        elementType="h3"
                        className="h4-title text-primary-500 block"
                      />
                    </div>
                    <EditableText
                      id={`iletisim.contact.${cId}.content`}
                      defaultText={contact.content}
                      elementType="p"
                      className="font-semibold text-accent-900 mb-1 block"
                    />
                    <EditableText
                      id={`iletisim.contact.${cId}.subtext`}
                      defaultText={contact.subtext}
                      elementType="p"
                      className="text-sm text-accent-600 block"
                    />
                  </div>
                )
              })}

              {/* Business Hours */}
              <div className="card bg-primary-50 border-l-4 border-primary-500">
                <EditableText
                  id="iletisim.hours.title"
                  defaultText="Çalışma Saatleri"
                  elementType="h3"
                  className="h4-title text-primary-500 mb-4 block"
                />
                <div className="space-y-4">
                  <div className="flex flex-col mb-2">
                    <EditableText
                      id="iletisim.hours.weekday.label"
                      defaultText="Pazartesi-Cuma:"
                      elementType="span"
                      className="font-semibold text-accent-900"
                    />
                    <EditableText
                      id="iletisim.hours.weekday.time"
                      defaultText="08:00 - 17:00"
                      elementType="span"
                      className="text-accent-700"
                    />
                  </div>
                  <div className="flex flex-col mb-2">
                    <EditableText
                      id="iletisim.hours.sat.label"
                      defaultText="Cumartesi:"
                      elementType="span"
                      className="font-semibold text-accent-900"
                    />
                    <EditableText
                      id="iletisim.hours.sat.time"
                      defaultText="09:00 - 13:00"
                      elementType="span"
                      className="text-accent-700"
                    />
                  </div>
                  <div className="flex flex-col">
                    <EditableText
                      id="iletisim.hours.sun.label"
                      defaultText="Pazar:"
                      elementType="span"
                      className="font-semibold text-accent-900"
                    />
                    <EditableText
                      id="iletisim.hours.sun.time"
                      defaultText="Kapalı"
                      elementType="span"
                      className="text-accent-700"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card">
                <h2 className="h2-title mb-8 text-primary-500">Bize Mesaj Gönderin</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-accent-900 mb-3">
                        Adınız Soyadınız
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="İstediğiniz adı girin"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-accent-900 mb-3">
                        Email Adresiniz
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="ornek@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-accent-900 mb-3">
                      Telefon Numaranız
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="(0312) 123 45 67"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-accent-900 mb-3">
                      Mesajınız
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="input-field h-32 resize-none"
                      placeholder="Mesajınızı burada yazınız..."
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center"
                  >
                    Mesajı Gönder
                    <Send className="ml-2 w-5 h-5" />
                  </button>
                </form>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-lg overflow-hidden shadow-lg h-80 bg-accent-200">
                <iframe
                  src="https://maps.google.com/maps?q=Orhangazi,%20Kozan%20Cad.%20No:502/A,%2001250%20Sar%C4%B1%C3%A7am/Adana&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Adana Han Akademi Konum İletişim"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Iletisim