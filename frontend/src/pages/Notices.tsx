import { useLanguage } from '../contexts/LanguageContext';
import { useState, useEffect } from 'react';
import { 
  Megaphone, Calendar, FileText, 
  Download, Search, Filter, Bell, 
  ArrowRight, AlertCircle 
} from 'lucide-react';

function Notices() {
  const { t } = useLanguage();
  const [noticesData, setNoticesData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/notices');
      const data = await response.json();
      setNoticesData(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching notices:', error);
      setLoading(false);
    }
  };

  // Helper to get color classes based on category color
  const getColorClasses = (color: string) => {
    const maps = {
      blue: { border: 'border-l-blue-500', bg: 'bg-blue-50', text: 'text-blue-700', icon: 'text-blue-600' },
      green: { border: 'border-l-green-500', bg: 'bg-green-50', text: 'text-green-700', icon: 'text-green-600' },
      red: { border: 'border-l-red-500', bg: 'bg-red-50', text: 'text-red-700', icon: 'text-red-600' },
      purple: { border: 'border-l-purple-500', bg: 'bg-purple-50', text: 'text-purple-700', icon: 'text-purple-600' },
      orange: { border: 'border-l-orange-500', bg: 'bg-orange-50', text: 'text-orange-700', icon: 'text-orange-600' },
      teal: { border: 'border-l-teal-500', bg: 'bg-teal-50', text: 'text-teal-700', icon: 'text-teal-600' },
    };
    return maps[color as keyof typeof maps] || maps.blue;
  };

  // Helper to format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-8 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            <Megaphone className="w-6 h-6 text-red-400 mr-2" />
            <span className="text-sm font-semibold tracking-wider uppercase">Public Announcements</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight shadow-black drop-shadow-md">
            {t('notices.title', 'सूचना आणि बातम्या', 'Notices & News')}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
            {t('notices.subtitle', 'सूचना आणि बातम्या', 'Stay informed about the latest village updates and official announcements.')}
          </p>
          <div className="w-24 h-1 bg-red-500 mx-auto rounded-full mt-8"></div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12 -mt-6 md:-mt-8 relative z-20">

        {/* Filter & Search Bar (Visual Only) */}
        <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 mb-6 md:mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                    type="text" 
                    placeholder="Search notices..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-gray-50"
                />
            </div>
            <div className="flex gap-3 w-full md:w-auto">
                <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm">
                    <Filter className="w-4 h-4 mr-2" /> Filter
                </button>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">
                    <Bell className="w-4 h-4 mr-2" /> Subscribe
                </button>
            </div>
        </div>
        
        {/* Notices Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : noticesData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 font-medium">No notices found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {noticesData.map((notice) => {
              const colors = getColorClasses('blue');
              return (
                <div 
                  key={notice._id} 
                  className={`bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-xl transition-all duration-300 group flex flex-col border-l-4 ${colors.border}`}
                >
                  <div className="p-4 md:p-6 flex-grow">
                      <div className="flex justify-between items-start mb-4">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide ${colors.bg} ${colors.text}`}>
                              {notice.category || 'Notice'}
                          </span>
                          <div className="flex items-center text-gray-400 text-sm">
                              <Calendar className="w-4 h-4 mr-1" />
                              {formatDate(notice.date)}
                          </div>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3 text-gray-800 leading-snug group-hover:text-blue-700 transition-colors">
                          {notice.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                          {notice.description}
                      </p>
                  </div>

                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                      <div className="flex items-center text-xs text-gray-500">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Important
                      </div>
                      {notice.pdf && (
                        <a 
                            href={notice.pdf} 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                        >
                            {t('notices.downloadPdf', 'PDF डाउनलोड करा', 'Download PDF')}
                            <Download className="w-4 h-4 ml-2" />
                        </a>
                      )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer / Pagination */}
        <div className="text-center mt-16">
            <button className="inline-flex items-center px-6 py-3 border border-gray-300 bg-white text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                View Archived Notices <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          <p className="text-gray-500 text-sm mt-4">
            {t('notices.footer', 'अधिक सूचना आणि बातम्या साठी नियमितपणे भेट द्या.', 'For more notices and news, visit regularly.')}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Notices;
