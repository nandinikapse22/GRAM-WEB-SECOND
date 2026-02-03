import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import SlidingNotice from './components/SlidingNotice';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Schemes from './pages/Schemes';
import Notices from './pages/Notices';
import Contact from './pages/Contact';
import Inventory from './pages/Inventory';
import AdminLogin from './pages/AdminLogin';
import Admin from './pages/Admin';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminServices from './pages/AdminServices';
import AdminSettings from './pages/AdminSettings';
import AdminSchemes from './pages/AdminSchemes';
import AdminNotices from './pages/AdminNotices';
import AdminGallery from './pages/AdminGallery';
import AdminContact from './pages/AdminContact';
import { useLanguage } from './contexts/LanguageContext';

function App() {
  const { language } = useLanguage();
  const fontClass = 'font-poppins';
  const location = useLocation();

  return (
    <div className={`App ${fontClass} ${location.pathname.startsWith('/admin') ? '' : 'pt-28'}`}>
      {!location.pathname.startsWith('/admin') && <Navbar />}
      {!location.pathname.startsWith('/admin') && <SlidingNotice />}
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/notices" element={<Notices />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/inventory" element={<Inventory />} />
        {/* Admin Login Route - Separate from Admin Layout */}
        <Route path="/admin/login" element={<AdminLogin />} />
        {/* Admin Protected Routes - Wrapped with AdminLayout */}
        <Route path="/admin" element={<Admin />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          {/* <Route path="users" element={<AdminUsers />} /> */}
          <Route path="services" element={<AdminServices />} />
          <Route path="schemes" element={<AdminSchemes />} />
          <Route path="notices" element={<AdminNotices />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="contact" element={<AdminContact />} />
          {/* <Route path="settings" element={<AdminSettings />} /> */}
        </Route>
      </Routes>
      {!location.pathname.startsWith('/admin') && <Footer />}
    </div>
  );
}

export default App;