import { Link } from 'react-router-dom'
import EditableText from '../components/EditableText'
import EditableImage from '../components/EditableImage'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Plus, Trash2 } from 'lucide-react'

const defaultTeachers = [
  { id: 'fatma', name: 'Fatma Şahin', branch: 'Matematik', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop' },
  { id: 'ahmet', name: 'Ahmet Yılmaz', branch: 'Fizik', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop' },
  { id: 'elif', name: 'Elif Demir', branch: 'Edebiyat', image: 'https://images.unsplash.com/photo-1580894732444-8ecded790047?w=400&h=400&fit=crop' }
];

const defaultAtaturk = [
  { id: 'a1', text: 'Cumhuriyet Devleti\'nin laik ve demokratik niteliğine saygı' },
  { id: 'a2', text: 'Milli egemenlik ve kamu yararını esas alan eğitim' },
  { id: 'a3', text: 'Bilim ve teknolojiye dayanarak ileriye gitme ilkesi' },
  { id: 'a4', text: 'Türk milletinin tarihî ve kültürel değerlerine bağlılık' },
];

const defaultFelsefe = [
  { id: 'f1', title: 'Bütün Yönlü Gelişim', desc: 'Öğrencilerimizin akademik, sosyal, duygusal ve zihinsel gelişimini dengeli şekilde destekliyoruz.' },
  { id: 'f2', title: 'Öğrenci-Merkezci Yaklaşım', desc: 'Her öğrencinin benzersiz olduğunu kabul ederek, bireysel öğrenme stilleri ve ihtiyaçlarına göre eğitim sunuyoruz.' },
  { id: 'f3', title: 'Eleştirel Düşünme', desc: 'Bilgiyi pasif olarak alınması değil, sorgulamayı ve analiz etmeyi teşvik ediyoruz.' }
];

const defaultMgmt = [
  { id: 'm1', name: 'Ayşe Yılmaz', role: 'Müdür', desc: '20 yıllık eğitim yönetimi deneyimi ile Adana Han Akademi\'yi yönetmektedir.', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop' },
  { id: 'm2', name: 'Mehmet Kaya', role: 'Müdür Yardımcısı', desc: 'Akademik programları ve öğretim kalitesinden sorumludur.', image: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=400&h=400&fit=crop' }
];

const Kurumsal = () => {
  const { globalLists, addGlobalListItem, deleteGlobalListItem } = useData()
  const { isAdmin } = useAuth()
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="hero-section-padding bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="container-custom">
          <EditableText
            id="kurumsal.hero.title"
            defaultText="Kurumsal Bilgileri"
            elementType="h1"
            className="h1-title text-white mb-6 block"
          />
          <EditableText
            id="kurumsal.hero.desc"
            defaultText="Adana Han Akademi'nin tarihçesi, eğitim felsefesi ve yönetim yapısı"
            elementType="p"
            className="text-xl text-white/90 block"
            multiline
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Top Navigation for Desktop */}
          <div className="hidden lg:flex justify-center mb-12 sticky top-24 z-20">
            <nav className="flex space-x-2 bg-white/90 backdrop-blur-md shadow-lg rounded-full px-6 py-3 border border-gray-100 flex-wrap justify-center text-center">
              {[
                { title: 'Tarihçe', anchor: 'tarihce' },
                { title: 'Eğitim Felsefesi', anchor: 'felsefe' },
                { title: 'Yönetim', anchor: 'yonetim' },
                { title: 'Öğretmenlerimiz', anchor: 'ogretmenler' },
                { title: 'Atatürk İlkeleri', anchor: 'ataturk' },
              ].map((item) => (
                <a
                  key={item.anchor}
                  href={`#${item.anchor}`}
                  className="px-5 py-2 text-accent-700 hover:text-primary-500 hover:bg-primary-50 rounded-full transition-all font-semibold whitespace-nowrap"
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {/* Mobile Sidebar Navigation */}
            <div className="lg:hidden">
              <div className="card sticky top-24 z-20">
                <h3 className="h4-title mb-4 text-primary-500">Bölümler</h3>
                <nav className="space-y-2">
                  {[
                    { title: 'Tarihçe', anchor: 'tarihce' },
                    { title: 'Eğitim Felsefesi', anchor: 'felsefe' },
                    { title: 'Yönetim', anchor: 'yonetim' },
                    { title: 'Öğretmenlerimiz', anchor: 'ogretmenler' },
                    { title: 'Atatürk İlkeleri', anchor: 'ataturk' },
                  ].map((item) => (
                    <a
                      key={item.anchor}
                      href={`#${item.anchor}`}
                      className="block px-4 py-2 text-accent-600 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-colors font-medium"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="w-full lg:max-w-5xl lg:mx-auto space-y-12">
              {/* Tarihçe */}
              <section id="tarihce">
                <EditableText
                  id="kurumsal.history.title"
                  defaultText="Tarihçemiz"
                  elementType="h2"
                  className="h2-title mb-6 text-primary-500 block"
                />
                <div className="space-y-6">
                  <EditableImage
                    id="kurumsal.history.image"
                    defaultUrl="https://images.unsplash.com/photo-1507842217343-583f20270319?w=800&h=400&fit=crop"
                    className="w-full max-w-xl mx-auto aspect-[16/9] rounded-xl overflow-hidden object-cover shadow-lg block"
                  />
                  <EditableText
                    id="kurumsal.history.p1"
                    defaultText="Adana Han Akademi, 2010 yılında eğitim sektöründe değişim yaratmak amacıyla kurulmuştur. Son 15 yıl içerisinde binlerce öğrenciye kaliteli eğitim hizmeti sunmuş, onların başarılarına tanıklık etmiştir."
                    elementType="p"
                    className="body-lg block"
                    multiline
                  />
                  <EditableText
                    id="kurumsal.history.p2"
                    defaultText="Kurulduğu günden bu yana, Adana Han Akademi, sadece akademik başarıyı değil, aynı zamanda öğrencilerimizin sosyal, kültürel ve bireysel gelişimini de önemsemektedir. Modern tesisleri, deneyimli kadrosu ve öğrenci-merkezci yaklaşımıyla eğitim sektöründe öncü konumdadır."
                    elementType="p"
                    className="body-lg block"
                    multiline
                  />
                  <EditableText
                    id="kurumsal.history.p3"
                    defaultText="2015 yılında yeni kampusunda taşınan Adana Han Akademi, günümüzde 8 sınıfa 200+ öğrenciye ev sahipliği yapmaktadır."
                    elementType="p"
                    className="body-lg block"
                    multiline
                  />
                </div>
              </section>

              {/* Eğitim Felsefesi */}
              <section id="felsefe" className="pt-12 border-t">
                <div className="flex flex-col md:flex-row items-center justify-between mb-6">
                  <EditableText
                    id="kurumsal.felsefe.title"
                    defaultText="Eğitim Felsefemiz"
                    elementType="h2"
                    className="h2-title text-primary-500 block"
                  />
                  {isAdmin && (
                    <button
                      onClick={() => {
                        addGlobalListItem('kurumsal.felsefe', {
                          id: Date.now().toString(),
                          title: 'Yeni Kural',
                          desc: 'Bunun açıklaması buraya gelecek.'
                        }, defaultFelsefe)
                      }}
                      className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Yeni Madde Ekle</span>
                    </button>
                  )}
                </div>
                <div className="bg-primary-50 p-8 md:p-10 rounded-xl mb-6 flex flex-col items-center text-center shadow-sm">
                  <EditableText
                    id="kurumsal.felsefe.quote"
                    defaultText="“Eğitim, dünyayı değiştirmek için kullanabileceğiniz en güçlü silahtır.”"
                    elementType="p"
                    className="text-2xl md:text-3xl text-primary-700 italic font-bold mb-4 block"
                    multiline
                  />
                  <EditableText
                    id="kurumsal.felsefe.quote.author"
                    defaultText="Nelson Mandela"
                    elementType="p"
                    className="text-lg text-primary-600 font-semibold block"
                  />
                </div>
                <div className="space-y-6">
                  {(globalLists['kurumsal.felsefe'] || defaultFelsefe).map((item: any, i: number) => {
                    const cId = item.id || `idx_${i}`;
                    return (
                      <div key={cId} className="bg-primary-50/50 p-6 rounded-xl border border-primary-100 relative group">
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (confirm('Maddeyi silmek istiyor musunuz?')) {
                                deleteGlobalListItem('kurumsal.felsefe', i, defaultFelsefe)
                              }
                            }}
                            className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        <EditableText
                          id={`kurumsal.felsefe.${cId}.title`}
                          defaultText={item.title}
                          elementType="h3"
                          className="text-lg text-primary-700 italic font-semibold mb-3 block pr-6"
                        />
                        <EditableText
                          id={`kurumsal.felsefe.${cId}.desc`}
                          defaultText={item.desc}
                          elementType="p"
                          className="text-sm text-primary-600 font-medium block"
                          multiline
                        />
                      </div>
                    )
                  })}
                </div>
              </section>

              {/* Yönetim */}
              <section id="yonetim" className="pt-12 border-t">
                <div className="flex flex-col md:flex-row items-center justify-between mb-6">
                  <EditableText
                    id="kurumsal.mgmt.title"
                    defaultText="Yönetim"
                    elementType="h2"
                    className="h2-title text-primary-500 block"
                  />
                  {isAdmin && (
                    <button
                      onClick={() => {
                        addGlobalListItem('kurumsal.mgmt', {
                          id: Date.now().toString(),
                          name: 'Yeni Yönetici',
                          role: 'Pozisyon',
                          desc: 'Açıklaması',
                          image: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=400&h=400&fit=crop'
                        }, defaultMgmt)
                      }}
                      className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Yeni Yönetici Ekle</span>
                    </button>
                  )}
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {(globalLists['kurumsal.mgmt'] || defaultMgmt).map((mgmt: any, i: number) => {
                      const cId = mgmt.id || `idx_${i}`;
                      return (
                        <div key={cId} className="card relative group flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">
                          {isAdmin && (
                            <button
                              onClick={() => {
                                if (confirm('Yöneticiyi silmek istiyor musunuz?')) {
                                  deleteGlobalListItem('kurumsal.mgmt', i, defaultMgmt)
                                }
                              }}
                              className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                          <EditableImage
                            id={`kurumsal.mgmt.${cId}.image`}
                            defaultUrl={mgmt.image || 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=400&h=400&fit=crop'}
                            className="w-24 h-24 rounded-full object-cover border-4 border-primary-100 flex-shrink-0"
                          />
                          <div className="flex-1">
                            <EditableText id={`kurumsal.mgmt.${cId}.name`} defaultText={mgmt.name} elementType="h3" className="h4-title mb-2 block sm:pr-8" />
                            <EditableText id={`kurumsal.mgmt.${cId}.role`} defaultText={mgmt.role} elementType="p" className="text-primary-500 font-semibold mb-3 block" />
                            <EditableText id={`kurumsal.mgmt.${cId}.desc`} defaultText={mgmt.desc} elementType="p" className="text-accent-700 block" multiline />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </section>

              {/* Öğretmenlerimiz */}
              <section id="ogretmenler" className="pt-12 border-t">
                <div className="flex flex-col md:flex-row items-center justify-between mb-6">
                  <EditableText
                    id="kurumsal.teachers.title"
                    defaultText="Öğretmenlerimiz"
                    elementType="h2"
                    className="h2-title text-primary-500 block"
                  />
                  {isAdmin && (
                    <button
                      onClick={() => {
                        addGlobalListItem('kurumsal.teachers', {
                          id: Date.now().toString(),
                          name: 'Yeni Öğretmen',
                          branch: 'Branşı',
                          image: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=400&h=400&fit=crop'
                        }, defaultTeachers)
                      }}
                      className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Yeni Öğretmen Ekle</span>
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(globalLists['kurumsal.teachers'] || defaultTeachers).map((teacher: any, i: number) => {
                    const cId = teacher.id || `idx_${i}`;
                    return (
                      <div key={cId} className="card relative group flex flex-col items-center text-center">
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (confirm('Öğretmeni silmek istiyor musunuz?')) {
                                deleteGlobalListItem('kurumsal.teachers', i, defaultTeachers)
                              }
                            }}
                            className="absolute top-2 right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        <EditableImage
                          id={`kurumsal.teachers.${cId}.image`}
                          defaultUrl={teacher.image}
                          className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-primary-100"
                        />
                        <EditableText id={`kurumsal.teachers.${cId}.name`} defaultText={teacher.name} elementType="h3" className="h4-title mb-1 block" />
                        <EditableText id={`kurumsal.teachers.${cId}.branch`} defaultText={teacher.branch} elementType="p" className="text-primary-500 font-medium block" />
                      </div>
                    )
                  })}
                </div>
              </section>

              {/* Atatürk İlkeleri */}
              <section id="ataturk" className="pt-12 border-t">
                <div className="flex flex-col md:flex-row items-center justify-between mb-6">
                  <EditableText
                    id="kurumsal.ataturk.title"
                    defaultText="Atatürk İlkeleri ve İnkılap Tarihi"
                    elementType="h2"
                    className="h2-title text-primary-500 block"
                  />
                  {isAdmin && (
                    <button
                      onClick={() => {
                        addGlobalListItem('kurumsal.ataturk', {
                          id: Date.now().toString(),
                          text: 'Yeni Bir İlke/Açıklama Eklenebilir.'
                        }, defaultAtaturk)
                      }}
                      className="btn-primary flex items-center space-x-2 p-2 text-sm mt-4 md:mt-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Yeni Madde Ekle</span>
                    </button>
                  )}
                </div>

                <div className="mb-8 flex justify-center">
                  <EditableImage
                    id="kurumsal.ataturk.image"
                    defaultUrl="https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&h=400&fit=crop"
                    className="w-full max-w-3xl aspect-[16/9] rounded-xl overflow-hidden object-cover shadow-lg"
                  />
                </div>

                <div className="space-y-4">
                  {(globalLists['kurumsal.ataturk'] || defaultAtaturk).map((item: any, index: number) => {
                    const cId = item.id || `idx_${index}`;
                    return (
                      <div key={cId} className="flex items-start justify-between p-4 bg-accent-50 rounded-lg group">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <span className="text-sm font-bold">{index + 1}</span>
                          </div>
                          <EditableText
                            id={`kurumsal.ataturk.${cId}.text`}
                            defaultText={item.text}
                            elementType="p"
                            className="text-accent-700 block w-full"
                            multiline
                          />
                        </div>
                        {isAdmin && (
                          <button
                            onClick={() => {
                              if (confirm('Satırı silmek istiyor musunuz?')) {
                                deleteGlobalListItem('kurumsal.ataturk', index, defaultAtaturk)
                              }
                            }}
                            className="p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200 opacity-0 group-hover:opacity-100 transition-opacity ml-4"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary-50">
        <div className="container-custom text-center">
          <EditableText
            id="kurumsal.cta.title"
            defaultText="Daha Fazla Bilgi Almak İstiyorsanız"
            elementType="h2"
            className="h2-title mb-6 block"
          />
          <Link to="/iletisim" className="btn-primary btn-lg">
            <EditableText id="kurumsal.cta.btn" defaultText="Bize Ulaşın" elementType="span" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Kurumsal