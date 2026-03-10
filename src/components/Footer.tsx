import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Plus, Trash2, Link as LinkIcon } from 'lucide-react'
import { memo } from 'react'
import EditableText from './EditableText'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'

const defaultSocials = [
  { id: 'fb', icon: 'Facebook', url: 'https://facebook.com' },
  { id: 'tw', icon: 'Twitter', url: 'https://twitter.com' },
  { id: 'ig', icon: 'Instagram', url: 'https://instagram.com' },
  { id: 'in', icon: 'Linkedin', url: 'https://linkedin.com' },
]

const IconMap: Record<string, any> = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
}

const SocialIcon = ({ name }: { name: string }) => {
  const normalizedName = name.trim().toLowerCase()
  const Icon = IconMap[normalizedName] || LinkIcon
  return <Icon className="w-5 h-5" />
}

const Footer = memo(() => {
  const currentYear = new Date().getFullYear()
  const { globalLists, addGlobalListItem, deleteGlobalListItem } = useData()
  const { isAdmin } = useAuth()

  return (
    <footer className="bg-accent-900 text-white mt-20">
      {/* Main Footer Content */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/photos/hanlogo.png"
                alt="Adana Han Akademi Logo"
                className="w-12 h-12 object-contain rounded-full bg-white p-0.5"
              />
              <h3 className="text-xl font-bold">Adana Han Akademi</h3>
            </div>
            <EditableText
              id="footer.desc"
              defaultText="Kaliteli eğitim sunarak geleceğin liderlerini yetiştiriyoruz."
              elementType="p"
              className="text-accent-200 mb-4 block"
              multiline
            />
            <div className="flex flex-col space-y-2 relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-accent-300 font-semibold">Sosyal Medya</span>
                {isAdmin && (
                  <button
                    onClick={() => {
                      addGlobalListItem('footer.socials', {
                        id: Date.now().toString(),
                        icon: 'Instagram',
                        url: 'https://'
                      }, defaultSocials)
                    }}
                    className="p-1 bg-primary-500 rounded-full hover:bg-primary-600 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-4">
                {(globalLists['footer.socials'] || defaultSocials).map((social: any, i: number) => {
                  const cId = social.id || `idx_${i}`;
                  return (
                    <div key={i} className="flex flex-col items-center gap-2 group relative">
                      {isAdmin && (
                        <button
                          onClick={() => {
                            if (confirm('Bu sosyal medya linkini silmek istiyor musunuz?')) {
                              deleteGlobalListItem('footer.socials', i, defaultSocials)
                            }
                          }}
                          className="absolute -top-3 -right-3 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-md"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}

                      <a
                        href={isAdmin ? undefined : social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors text-white relative"
                        onClick={(e) => {
                          if (isAdmin) e.preventDefault();
                        }}
                      >
                        <SocialIcon name={social.icon} />
                      </a>

                      {isAdmin && (
                        <div className="w-32 mt-1 bg-accent-800 p-2 rounded shadow-lg flex flex-col gap-2 relative z-20">
                          <div>
                            <span className="text-[10px] text-accent-300 block mb-1">İkon (örn: twitter):</span>
                            <EditableText
                              id={`footer.socials.${cId}.icon`}
                              defaultText={social.icon}
                              elementType="div"
                              className="text-xs text-white bg-accent-900 rounded px-1 py-0.5 w-full"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] text-accent-300 block mb-1">URL (Link):</span>
                            <EditableText
                              id={`footer.socials.${cId}.url`}
                              defaultText={social.url}
                              elementType="div"
                              className="text-xs text-white bg-accent-900 rounded px-1 py-0.5 w-full overflow-hidden"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary-400">Hızlı Linkler</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/kurumsal"
                  className="text-accent-200 hover:text-primary-400 transition-colors"
                >
                  Kurumsal Bilgiler
                </Link>
              </li>
              <li>
                <Link
                  to="/siniflar"
                  className="text-accent-200 hover:text-primary-400 transition-colors"
                >
                  Sınıflarımız
                </Link>
              </li>
              <li>
                <Link
                  to="/etkinlikler"
                  className="text-accent-200 hover:text-primary-400 transition-colors"
                >
                  Etkinlikler
                </Link>
              </li>
              <li>
                <Link
                  to="/basarilar"
                  className="text-accent-200 hover:text-primary-400 transition-colors"
                >
                  Başarılarımız
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary-400">Bilgiler</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/duyurular"
                  className="text-accent-200 hover:text-primary-400 transition-colors"
                >
                  Duyurular
                </Link>
              </li>
              <li>
                <Link
                  to="/yayinlar"
                  className="text-accent-200 hover:text-primary-400 transition-colors"
                >
                  Yayınlar
                </Link>
              </li>
              <li>
                <Link
                  to="/sss"
                  className="text-accent-200 hover:text-primary-400 transition-colors"
                >
                  Sıkça Sorulan Sorular
                </Link>
              </li>
              <li>
                <Link
                  to="/insan-kaynaklari"
                  className="text-accent-200 hover:text-primary-400 transition-colors"
                >
                  İnsan Kaynakları
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary-400">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-accent-300">Telefon</p>
                  <EditableText id="footer.phone" defaultText="(0312) 123 45 67" elementType="p" className="text-accent-200 block" />
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-accent-300">Email</p>
                  <EditableText id="footer.email" defaultText="info@hanakademi.com" elementType="p" className="text-accent-200 block" />
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-400 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-accent-300">Adres</p>
                  <EditableText id="footer.address" defaultText="Ankara, Türkiye" elementType="p" className="text-accent-200 block" multiline />
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent-700"></div>

        {/* Bottom Footer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-accent-300 text-sm mb-4 md:mb-0">
            &copy; {currentYear} Adana Han Akademi | Tüm Hakları Saklıdır. |{' '}
            <a href="#" className="hover:text-primary-400 transition-colors">
              Gizlilik Politikası
            </a>{' '}
            |{' '}
            <a href="#" className="hover:text-primary-400 transition-colors">
              Kullanım Şartları
            </a>
          </p>
          <p className="text-accent-400 text-sm">
            Designed with <span className="text-red-500">❤️</span> for Excellence
          </p>
        </div>
      </div>
    </footer>
  )
})

Footer.displayName = 'Footer'

export default Footer