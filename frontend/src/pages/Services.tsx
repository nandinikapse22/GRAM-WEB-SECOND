import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import { 
  FileText, Clock, CreditCard, CheckCircle, 
  Download, ExternalLink, Globe, Building2, 
  Briefcase, FileCheck, ArrowRight 
} from 'lucide-react';

function Services() {
  const { language } = useLanguage();
  const t = translations[language].services;

  // Helper to rotate icons for visual variety since services are dynamic
  const getServiceIcon = (index) => {
    const icons = [FileText, Briefcase, Building2, FileCheck];
    const IconComponent = icons[index % icons.length];
    return <IconComponent className="w-6 h-6 text-white" />;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Hero Header - Standardized Government Style */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            <Briefcase className="w-6 h-6 text-blue-400 mr-2" />
            <span className="text-sm font-semibold tracking-wider uppercase">Citizen Services Portal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight shadow-black drop-shadow-md">
            {t.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
            {t.subtitle}
          </p>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mt-8"></div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 -mt-8 relative z-20">
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {t.services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full group">
              
              {/* Card Header */}
              <div className="bg-slate-50 p-6 border-b border-gray-100 relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-600"></div>
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 leading-snug group-hover:text-blue-700 transition-colors">
                            {service.title}
                        </h3>
                        {service.englishTitle && (
                            <p className="text-sm text-gray-500 mt-1 font-medium">{service.englishTitle}</p>
                        )}
                    </div>
                    <div className="bg-blue-600 p-2 rounded-lg shadow-sm group-hover:bg-blue-700 transition-colors">
                        {getServiceIcon(index)}
                    </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow space-y-4">
                
                {/* Eligibility */}
                <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 mr-3 shrink-0" />
                    <div>
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-0.5">{t.eligibility}</span>
                        <p className="text-sm text-gray-700 leading-relaxed">{service.eligibility}</p>
                    </div>
                </div>

                {/* Documents */}
                <div className="flex items-start">
                    <FileCheck className="w-5 h-5 text-orange-500 mt-0.5 mr-3 shrink-0" />
                    <div>
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-0.5">{t.documents}</span>
                        <p className="text-sm text-gray-700 leading-relaxed">{service.documents}</p>
                    </div>
                </div>

                {/* Grid for Time & Fee */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                        <div className="flex items-center text-blue-700 mb-1">
                            <Clock className="w-4 h-4 mr-1.5" />
                            <span className="text-xs font-bold uppercase">{t.processingTime}</span>
                        </div>
                        <p className="text-sm font-semibold text-gray-800">{service.processingTime}</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                        <div className="flex items-center text-green-700 mb-1">
                            <CreditCard className="w-4 h-4 mr-1.5" />
                            <span className="text-xs font-bold uppercase">{t.fee}</span>
                        </div>
                        <p className="text-sm font-semibold text-gray-800">{service.fee}</p>
                    </div>
                </div>
              </div>

              {/* Card Footer / Actions */}
              <div className="p-4 bg-gray-50 border-t border-gray-100 grid grid-cols-2 gap-3">
                <a href="#" className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                    <Download className="w-4 h-4 mr-2" />
                    {t.downloadForm}
                </a>
                <a href="#" className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                    {t.applyOnline}
                    <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Process / Application Info Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="bg-slate-800 p-6 text-center">
            <h2 className="text-2xl font-bold text-white">{t.processInfo}</h2>
            <p className="text-slate-300 text-sm mt-1">Choose your preferred method of application</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Online Section */}
            <div className="p-10 border-b md:border-b-0 md:border-r border-gray-200 hover:bg-blue-50/30 transition-colors">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 text-blue-600">
                    <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{t.onlineApplication}</h3>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                {t.onlineDesc}
              </p>
              <a href="#" className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 font-bold">
                {t.startOnlineApplication}
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>

            {/* Offline Section */}
            <div className="p-10 hover:bg-orange-50/30 transition-colors">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4 text-orange-600">
                    <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{t.offlineApplication}</h3>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                {t.offlineDesc}
              </p>
              <div className="bg-gray-100 p-4 rounded-lg inline-block border-l-4 border-orange-500">
                  <div className="flex items-center text-gray-800 font-semibold">
                      <Clock className="w-5 h-5 mr-2 text-orange-600" />
                      {t.officeHours}
                  </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Services;