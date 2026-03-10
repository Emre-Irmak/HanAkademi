import { useState, useEffect, useCallback, memo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu, X, Instagram } from 'lucide-react'

const Navbar = memo(() => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAdminDropdownOpen, setIsAdminDropdownOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { isAdmin, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = useCallback(() => {
    setIsOpen(!isOpen)
  }, [isOpen])

  const closeMenu = () => {
    setIsOpen(false)
  }

  const isActive = (path: string) => location.pathname === path

  const navigationLinks = [
    { path: '/', label: 'Ana Sayfa' },
    { path: '/kurumsal', label: 'Kurumsal' },
    { path: '/siniflar', label: 'Sınıflarımız' },
    { path: '/egitim', label: 'Eğitim' },
    { path: '/etkinlikler', label: 'Etkinlikler' },
    { path: '/basarilar', label: 'Başarılarımız' },
    { path: '/duyurular', label: 'Duyurular' },
    { path: '/yayinlar', label: 'Yayınlar' },
    { path: '/iletisim', label: 'İletişim' },
  ]

  if (isAdmin) {
    navigationLinks.push({ path: '/bildirimler', label: 'Bildirimler' })
  }

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-white shadow-lg'
        : 'bg-gradient-to-r from-primary-500 to-secondary-500 shadow-md'
        }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group" onClick={closeMenu}>
            <img
              src="/photos/hanlogo.png"
              alt="Adana Han Akademi Logo"
              className="w-12 h-12 object-contain rounded-full hover:shadow-lg transition-shadow"
            />
            <span
              className={`font-bold text-xl hidden md:block transition-colors ${isScrolled ? 'text-accent-900' : 'text-white'
                }`}
            >
              Adana Han Akademi
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigationLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActive(link.path)
                  ? isScrolled
                    ? 'bg-primary-500 text-white'
                    : 'bg-white bg-opacity-20 text-white'
                  : isScrolled
                    ? 'text-accent-700 hover:text-primary-500'
                    : 'text-white hover:bg-white hover:bg-opacity-10'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social Links - Desktop */}
          <div className="hidden md:flex items-center space-x-1">
            <a
              href="https://wa.me/905010869493"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center p-2 rounded-full transition-all hover:scale-110 ${isScrolled
                ? 'text-[#25D366] hover:bg-[#25D366]/10'
                : 'text-white hover:bg-white/20'
                }`}
              title="WhatsApp'tan Bize Ulaşın"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-6 h-6">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/hanakademi_egitimkurumlari/"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center p-2 rounded-full transition-all hover:scale-110 ${isScrolled
                ? 'text-pink-600 hover:bg-pink-50'
                : 'text-white hover:bg-white/20'
                }`}
            >
              <Instagram className="w-6 h-6" />
            </a>
          </div>

          {/* Admin Mode Display */}
          {isAdmin && (
            <div className="hidden md:block relative ml-4">
              <button
                onClick={() => setIsAdminDropdownOpen(!isAdminDropdownOpen)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold shadow-md hover:bg-green-700 transition"
              >
                Admin Mode ON
              </button>

              {isAdminDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-50 py-1 transition-opacity border border-gray-100">
                  <button
                    onClick={() => {
                      logout()
                      setIsAdminDropdownOpen(false)
                      navigate('/')
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    Çıkış Yap
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled
              ? 'text-accent-900 hover:bg-accent-100'
              : 'text-white hover:bg-white hover:bg-opacity-10'
              }`}
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 bg-white rounded-b-xl mt-2 shadow-xl animate-slide-up max-h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="space-y-1 px-4 py-2">
              {navigationLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-2 rounded-lg transition-colors ${isActive(link.path)
                    ? 'bg-primary-100 text-primary-700 font-semibold'
                    : 'text-accent-700 hover:bg-accent-100'
                    }`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              ))}

              <div className="grid grid-cols-2 gap-2 mt-3">
                <a
                  href="https://wa.me/905010869493"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1 sm:space-x-2 w-full p-2 rounded-lg bg-[#25D366] text-white font-medium shadow-md hover:bg-[#128C7E] transition-all text-sm sm:text-base"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://www.instagram.com/hanakademi_egitimkurumlari/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1 sm:space-x-2 w-full p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium shadow-md hover:from-purple-600 hover:to-pink-600 transition-all text-sm sm:text-base"
                >
                  <Instagram className="w-5 h-5" />
                  <span>Instagram</span>
                </a>
              </div>

              {isAdmin && (
                <button
                  onClick={() => {
                    logout()
                    closeMenu()
                    navigate('/')
                  }}
                  className="w-full mt-3 bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-red-700 transition"
                >
                  Admin Modundan Çıkış Yap
                </button>
              )}
              {isAdmin && (
                <Link
                  to="/bildirimler"
                  className={`block px-3 py-2 mt-2 rounded-md text-base font-medium ${location.pathname === '/bildirimler'
                    ? 'text-primary-500 bg-primary-50'
                    : 'text-accent-600 hover:text-primary-500 hover:bg-primary-50'
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  Bildirimler
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
})

Navbar.displayName = 'Navbar'

export default Navbar