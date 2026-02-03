import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

function Navbar() {
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
   const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
   const { language, setLanguage, t } = useLanguage();
   const location = useLocation();
   const dropdownRef = useRef<HTMLDivElement>(null);
  
   useEffect(() => {
     function handleClickOutside(event: MouseEvent) {
       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
         setIsLangDropdownOpen(false);
       }
     }
     document.addEventListener('mousedown', handleClickOutside);
     return () => document.removeEventListener('mousedown', handleClickOutside);
   }, []);

   const navItems = [
 
     { path: '/', label: t('nav.home', 'मुख्यपृष्ठ', 'Home') },
 
     { path: '/about', label: t('nav.about', 'गाव बद्दल', 'About Village') },
 
      { path: '/services', label: t('nav.services', 'सेवा', 'Services') },

      { path: '/gallery', label: t('nav.gallery', 'दालन', 'Gallery') },

      { path: '/schemes', label: t('nav.schemes', 'योजना', 'Schemes') },
 
     { path: '/notices', label: t('nav.notices', 'सूचना', 'Notices') },
 
     { path: '/contact', label: t('nav.contact', 'संपर्क', 'Contact') },
 
   ];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 z-40 bg-blue-900 text-white p-4 shadow-md w-full">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <img
              src="/images/logo.png"
              alt="Gram Panchayat Logo"
              className="h-12 w-12 rounded-full"
            />
            <div>
              <Link to="/" className={`text-sm md:text-xl font-bold block whitespace-normal md:whitespace-nowrap leading-tight ${language === 'mr' ? '' : 'hidden md:block'}`}><span>ग्राम</span> <span className="block md:inline">पंचायत तांडागोंदिया</span></Link>
              <Link to="/" className={`text-sm block whitespace-nowrap leading-tight ${language === 'en' ? '' : 'hidden md:block'}`}><span className="block md:inline">Village</span> <span className="block md:inline">Panchayat</span> <span className="block md:inline">Tandagaondiya</span></Link>
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`hover:underline ${location.pathname === item.path ? 'underline' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Admin Button */}
          <Link
            to="/admin/login"
            className="px-4 py-2 bg-blue-800 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors text-white"
          >
            Admin
          </Link>

          {/* Language Selector */}
          <div className="flex items-center space-x-4">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center space-x-2 px-3 py-2 bg-blue-800 hover:bg-blue-700 rounded-lg text-sm font-medium transition-all duration-200 text-white border border-blue-700 hover:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                aria-label="Select language"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.22 18.22 0 0112 10.5c.806 0 1.588.084 2.352.25M21 12a9 9 0 01-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{language === 'mr' ? 'मराठी' : 'English'}</span>
                <svg className={`w-4 h-4 ml-1 transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isLangDropdownOpen && (
                <div className="absolute right-0 top-full mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-[1000]">
                  <button
                    onClick={() => { setLanguage('mr'); setIsLangDropdownOpen(false); }}
                    className={`flex items-center justify-center w-full px-3 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg ${language === 'mr' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'}`}
                  >
                    मराठी
                  </button>
                  <button
                    onClick={() => { setLanguage('en'); setIsLangDropdownOpen(false); }}
                    className={`flex items-center justify-center w-full px-3 py-2 text-sm hover:bg-gray-100 last:rounded-b-lg ${language === 'en' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'}`}
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={toggleSidebar}
              className="md:hidden p-2 hover:bg-blue-800 rounded"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[10000] md:hidden ${isSidebarOpen ? '' : 'pointer-events-none'}`}>
        <div className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`} onClick={closeSidebar}></div>
        <div className={`fixed left-0 top-0 h-screen w-[260px] bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">Menu</h2>
              <button
                onClick={closeSidebar}
                className="p-2 hover:bg-gray-100 rounded"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          <nav className="p-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={closeSidebar}
                    className={`block px-4 py-2 rounded hover:bg-gray-100 transition-colors ${
                      location.pathname === item.path ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/admin/login"
                  onClick={closeSidebar}
                  className={`block px-4 py-2 rounded hover:bg-gray-100 transition-colors ${
                    location.pathname === '/admin/login' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                  }`}
                >
                  Admin
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}

export default Navbar;