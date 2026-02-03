import { useLanguage } from '../contexts/LanguageContext';
import { useState, useEffect } from 'react';
import { 
  Image as ImageIcon, Search, Filter, 
  ZoomIn, Grid3X3, List 
} from 'lucide-react';

function Gallery() {
  const { t } = useLanguage();
  const [galleryData, setGalleryData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/gallery');
      const data = await response.json();
      setGalleryData(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching gallery:', error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-8 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            <ImageIcon className="w-6 h-6 text-purple-400 mr-2" />
            <span className="text-sm font-semibold tracking-wider uppercase">Photo Gallery</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight shadow-black drop-shadow-md">
            {t('gallery.title', 'दालन', 'Photo Gallery')}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
            {t('gallery.subtitle', 'आमच्या गावाच्या सुंदर दृश्य आणि क्षण', 'Explore beautiful moments and scenic views of our village')}
          </p>
          <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full mt-8"></div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12 -mt-6 md:-mt-8 relative z-20">

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 mb-6 md:mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                    type="text" 
                    placeholder="Search images..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none bg-gray-50"
                />
            </div>
            <div className="flex gap-3 w-full md:w-auto">
                <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm">
                    <Filter className="w-4 h-4 mr-2" /> Filter
                </button>
                <div className="flex bg-gray-100 rounded-lg p-1">
                    <button 
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}
                    >
                        <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button 
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-600 hover:text-gray-800'}`}
                    >
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
        
        {/* Gallery Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : galleryData.length === 0 ? (
          <div className="text-center py-12">
            <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No images found in gallery</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6' 
            : 'space-y-4'
          }>
            {galleryData.map((item) => (
              <div 
                key={item._id} 
                className={viewMode === 'grid'
                  ? 'bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer'
                  : 'bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer flex'
                }
                onClick={() => setSelectedImage(item)}
              >
                <div className={viewMode === 'grid' ? 'h-48 bg-gray-100 overflow-hidden' : 'w-48 h-32 bg-gray-100 overflow-hidden flex-shrink-0'}>
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className={viewMode === 'grid' ? 'p-4' : 'p-4 flex-grow'}>
                  <h3 className="font-bold text-gray-800 truncate mb-2" title={item.title}>
                    {item.title}
                  </h3>
                  <div className="flex items-center text-purple-600 text-sm font-medium">
                    <ZoomIn className="w-4 h-4 mr-1" />
                    View
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-16">
            <p className="text-gray-500 text-sm">
              {t('gallery.footer', 'अधिक फोटो साठी नियमितपणे भेट द्या.', 'Visit regularly for more photos.')}
            </p>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={`http://localhost:5000${selectedImage.image}`}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="text-white text-xl font-semibold">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
