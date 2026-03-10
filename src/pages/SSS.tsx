import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { ChevronDown, Trash2, Plus } from 'lucide-react'
import EditableText from '../components/EditableText'

const SSS = () => {
  const [openId, setOpenId] = useState<string | null>(null)
  const { data, addItem, deleteItem, globalLists, addGlobalListItem, deleteGlobalListItem, updateGlobalListItem } = useData()
  const { isAdmin } = useAuth()

  const handleAddFaq = () => {
    const newFaq = {
      id: Date.now().toString(),
      question: 'Yeni Soru?',
      answer: 'Yeni cevap buraya gelecek.',
    }
    addItem('faq', newFaq)
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="sss.hero.title"
            defaultText="Sıkça Sorulan Sorular"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="sss.hero.desc"
            defaultText="Adana Han Akademi hakkında merak ettiğiniz her şeyin cevabını burada bulabilirsiniz."
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <div className="space-y-4">
            {data.faq?.map((faq) => (
              <div
                key={faq.id}
                className="border border-accent-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow relative"
              >
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Bu soruyu silmek istediğinize emin misiniz?')) {
                        deleteItem('faq', faq.id)
                      }
                    }}
                    className="absolute top-4 right-12 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 z-10 shadow-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full p-6 bg-white hover:bg-accent-50 transition-colors flex items-center justify-between text-left pr-24"
                >
                  <h3 className="h4-title text-accent-900 flex-grow">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-primary-500 flex-shrink-0 transition-transform duration-300 ${openId === faq.id ? 'rotate-180' : ''
                      }`}
                  />
                </button>
                {openId === faq.id && (
                  <div className="px-6 py-4 bg-primary-50 border-t border-accent-200 animate-slide-up">
                    <p className="text-accent-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}

            {isAdmin && (
              <div
                onClick={handleAddFaq}
                className="card-hover border-4 border-dashed border-primary-200 flex flex-col items-center justify-center cursor-pointer min-h-[100px] hover:border-primary-500 hover:bg-primary-50 transition-colors rounded-lg mt-8"
              >
                <div className="bg-primary-100 p-2 rounded-full mb-2">
                  <Plus className="w-8 h-8 text-primary-500" />
                </div>
                <h3 className="text-lg font-bold text-primary-500">Yeni Soru Ekle</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Additional Categories */}
      <section className="section-padding bg-accent-50">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <EditableText
              id="sss.other.title"
              defaultText="Diğer Konular"
              elementType="h2"
              className="h2-title text-center block"
            />
            {isAdmin && (
              <button
                onClick={() => {
                  addGlobalListItem('sss.other', {
                    icon: '🌟',
                    title: 'Yeni Kategori',
                    items: ['Yeni Konu 1', 'Yeni Konu 2'],
                  })
                }}
                className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Kategori Ekle</span>
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(globalLists['sss.other'] || [
              {
                icon: '📚',
                title: 'Kayıt ve Giriş',
                items: ['Kayıt Tarihleri', 'Gerekli Belgeler', 'Öğrenci Profili'],
              },
              {
                icon: '🎓',
                title: 'Akademik İşler',
                items: ['Müfredat', 'Sınav Takvimi', 'Dönem Sonuçları'],
              },
              {
                icon: '💳',
                title: 'Ücretlendirme',
                items: ['Ücret Tarifesi', 'Ödeme Seçenekleri', 'Destek Programları'],
              },
              {
                icon: '🏫',
                title: 'Kampüs Olanakları',
                items: ['Spor', 'Teknoloji', 'Sosyal Aktiviteler'],
              },
              {
                icon: '👨‍👩‍👧',
                title: 'Veli Bilgileri',
                items: ['İletişim Kanalları', 'Toplantı Tarihleri', 'Rapor Alma'],
              },
              {
                icon: '✉️',
                title: 'Teknik Destek',
                items: ['Sistem Sorunları', 'Kütüphane Erişimi', 'E-posta Desteği'],
              },
            ]).map((category: any, i: number) => (
              <div key={i} className="card relative group/card">
                {isAdmin && (
                  <button
                    onClick={() => {
                      if (confirm('Kategoriyi silmek istiyor musunuz?')) {
                        deleteGlobalListItem('sss.other', i)
                      }
                    }}
                    className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover/card:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <EditableText id={`sss.other.${i}.icon`} defaultText={category.icon} elementType="div" className="text-4xl mb-4 block" />
                <div className="flex items-center justify-between mb-4">
                  <EditableText
                    id={`sss.other.${i}.title`}
                    defaultText={category.title}
                    elementType="h3"
                    className="h4-title text-primary-500 block pr-6"
                  />
                  {isAdmin && (
                    <button
                      onClick={() => {
                        const newCat = { ...category, items: [...(category.items || []), 'Yeni Konu'] };
                        updateGlobalListItem('sss.other', i, newCat);
                      }}
                      className="p-1 bg-primary-100 text-primary-500 rounded-full hover:bg-primary-200 transition-colors"
                      title="Konu Ekle"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <ul className="space-y-2">
                  {(category.items || []).map((item: string, j: number) => (
                    <li key={j} className="text-accent-700 hover:text-primary-500 flex items-start justify-between group/item">
                      <div className="flex items-start flex-1 cursor-pointer">
                        <span className="mr-2 mt-1 flex-shrink-0">•</span>
                        <EditableText
                          id={`sss.other.${i}.item.${j}`}
                          defaultText={item}
                          elementType="span"
                          className="block w-full"
                        />
                      </div>
                      {isAdmin && (
                        <button
                          onClick={() => {
                            if (confirm('Konuyu silmek istiyor musunuz?')) {
                              const newItems = [...(category.items || [])];
                              newItems.splice(j, 1);
                              updateGlobalListItem('sss.other', i, { ...category, items: newItems });
                            }
                          }}
                          className="p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover/item:opacity-100 transition-opacity ml-2 flex-shrink-0"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center flex flex-col items-center">
          <EditableText
            id="sss.cta.title"
            defaultText="Aranızda İlgili Sorunuz Var mı?"
            elementType="h2"
            className="h2-title mb-6 text-primary-500 block"
          />
          <EditableText
            id="sss.cta.desc"
            defaultText="SSS bölümünde cevabını bulamadığınız sorularınız için bize ulaşabilirsiniz. Müdürlüğümüz en kısa sürede yanıt vermeyi sağlayacaktır."
            elementType="p"
            className="body-lg mb-8 max-w-2xl mx-auto block"
            multiline
          />
          <a
            href="mailto:info@hanakademi.com"
            className="btn-primary inline-block"
          >
            E-Mail Gönder
          </a>
        </div>
      </section>
    </div>
  )
}

export default SSS