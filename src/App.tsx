import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useLayoutEffect } from 'react'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import './index.css'
import Navbar from './components/Navbar'
import AdminPanel from './components/AdminPanel'
import Footer from './components/Footer'
import Home from './pages/Home'
import Kurumsal from './pages/Kurumsal'
import Siniflar from './pages/Siniflar'
import Egitim from './pages/Egitim'
import Etkinlikler from './pages/Etkinlikler'
import EtkinlikDetay from './pages/EtkinlikDetay'
import Basarilar from './pages/Basarilar'
import BasariDetay from './pages/BasariDetay'
import Duyurular from './pages/Duyurular'
import DuyuruDetay from './pages/DuyuruDetay'
import Yayinlar from './pages/Yayinlar'
import YayinDetay from './pages/YayinDetay'
import Bildirimler from './pages/Bildirimler'
import Iletisim from './pages/Iletisim'
import InsanKaynaklari from './pages/InsanKaynaklari'
import SSS from './pages/SSS'
import Admin from './pages/Admin'

function ScrollToTopOnRouteChange() {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);
  return null;
}


// Inner component — DataProvider içinde çalışır, isLoading'e erişebilir
function AppContent() {

  return (
    <AuthProvider>
      <Router>
        <ScrollToTopOnRouteChange />
        <div className="flex flex-col min-h-screen bg-white relative">
          <Navbar />
          <AdminPanel />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/kurumsal" element={<Kurumsal />} />
              <Route path="/siniflar" element={<Siniflar />} />
              <Route path="/egitim" element={<Egitim />} />
              <Route path="/etkinlikler" element={<Etkinlikler />} />
              <Route path="/etkinlikler/:id" element={<EtkinlikDetay />} />
              <Route path="/basarilar" element={<Basarilar />} />
              <Route path="/basarilar/:id" element={<BasariDetay />} />
              <Route path="/duyurular" element={<Duyurular />} />
              <Route path="/duyurular/:id" element={<DuyuruDetay />} />
              <Route path="/yayinlar" element={<Yayinlar />} />
              <Route path="/yayinlar/:id" element={<YayinDetay />} />
              <Route path="/iletisim" element={<Iletisim />} />
              <Route path="/insan-kaynaklari" element={<InsanKaynaklari />} />
              <Route path="/sss" element={<SSS />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/bildirimler" element={<Bildirimler />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  )
}

export default App
