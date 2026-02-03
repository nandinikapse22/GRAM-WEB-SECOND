import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import { 
  Hammer, CheckCircle, ClipboardList, 
  Calendar, ArrowRight, Construction 
} from 'lucide-react';

function Schemes() {
  const { language } = useLanguage();
  const t = translations[language].schemes;

  // Helper for status colors
  const filterSchemes = (englishStatus, marathiStatus) => {
    return t.schemes.filter(s => 
      s.status.toLowerCase() === englishStatus.toLowerCase() || 
      s.status === marathiStatus
    );
  };
  

  const ongoingSchemes = filterSchemes('Ongoing', 'चालू');
  const completedSchemes = filterSchemes('Completed', 'पूर्ण');
const plannedSchemes = filterSchemes('Planned', 'नियोजित');

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            <Construction className="w-6 h-6 text-emerald-400 mr-2" />
            <span className="text-sm font-semibold tracking-wider uppercase">Development Projects</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight shadow-black drop-shadow-md">
            {t.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
            {t.subtitle}
          </p>
          <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full mt-8"></div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 -mt-8 relative z-20">

        {/* ================= ONGOING PROJECTS ================= */}
        
        {ongoingSchemes.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
               <div className="bg-green-100 p-2 rounded-md mr-3">
                  <Hammer className="w-6 h-6 text-green-600" />
               </div>
               <div>
                 <h2 className="text-2xl font-bold text-gray-800">{t.ongoing}</h2>
                 <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Active Development</p>
               </div>
            </div>

            {/* CHANGED: Using Flexbox with justify-center to fix left alignment */}
            <div className="flex flex-wrap justify-center gap-8">
              {ongoingSchemes.map((scheme, index) => (
                <SchemeCard
                  key={index}
                  data={scheme}
                  colors={{ badge: 'text-green-700 bg-green-100', bar: 'bg-green-600' }}
                  labels={{ start: t.startLabel, progress: t.progressLabel }}
                />
              ))}
            </div>
          </section>
        )}

        {/* ================= COMPLETED PROJECTS ================= */}
        {completedSchemes.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
               <div className="bg-blue-100 p-2 rounded-md mr-3">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
               </div>
               <div>
                 <h2 className="text-2xl font-bold text-gray-800">{t.completed}</h2>
                 <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Successfully Delivered</p>
               </div>
            </div>

            {/* CHANGED: Using Flexbox with justify-center */}
            <div className="flex flex-wrap justify-center gap-8">
              {completedSchemes.map((scheme, index) => (
                <SchemeCard
                  key={index}
                  data={scheme}
                  colors={{ badge: 'text-blue-700 bg-blue-100', bar: 'bg-blue-600' }}
                  labels={{ start: t.startLabel, progress: t.progressLabel }}
                />
              ))}
            </div>
          </section>
        )}

        {/* ================= PLANNED PROJECTS ================= */}
        {plannedSchemes.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
               <div className="bg-amber-100 p-2 rounded-md mr-3">
                  <ClipboardList className="w-6 h-6 text-amber-600" />
               </div>
               <div>
                 <h2 className="text-2xl font-bold text-gray-800">{t.planned}</h2>
                 <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Future Initiatives</p>
               </div>
            </div>

            {/* CHANGED: Using Flexbox with justify-center */}
            <div className="flex flex-wrap justify-center gap-8">
              {plannedSchemes.map((scheme, index) => (
                <SchemeCard
                  key={index}
                  data={scheme}
                  colors={{ badge: 'text-amber-700 bg-amber-100', bar: 'bg-amber-500' }}
                  labels={{ start: t.startLabel, progress: t.progressLabel }}
                />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}

// Extracted Card Component with Fixed Widths for Flexbox
function SchemeCard({ data, colors, labels }) {
  const baseUrl = (import.meta as any).env.BASE_URL || '/';
  // Map scheme titles to their specific images
  const getSchemeImage = (title) => {
    const imageMap = {
      "Swachh Bharat Mission": `${baseUrl}images/swachh_bharat.jpg`,
      "स्वच्छ भारत मिशन": `${baseUrl}images/swachh_bharat.jpg`,
      "MGNREGA": `${baseUrl}images/rojgar.png`,
      "मनरेगा": `${baseUrl}images/rojgar.png`,
      "Pradhan Mantri Awas Yojana": `${baseUrl}images/awasyojana.png`,
      "प्रधानमंत्री आवास योजना": `${baseUrl}images/awasyojana.png`,
      "Road Development Project": `${baseUrl}images/road.png`,
      "रस्ते विकास प्रकल्प": `${baseUrl}images/road.png`,
      "Digital Village": `${baseUrl}images/digitalg.png`,
      "डिजिटल गाव": `${baseUrl}images/digitalg.png`,
      "Solar Energy Project": `${baseUrl}images/solar.png`,
      "सौर ऊर्जा प्रकल्प": `${baseUrl}images/solar.png`
    };
    return imageMap[title] || `${baseUrl}images/village.jpg`; // fallback
  };

  const img = getSchemeImage(data.title);

  const handleImgError = (e) => {
    // Prevent infinite loop if fallback fails
    if (e.target.src !== "/uploads/images/village.jpg") {
        e.target.src = "/uploads/images/village.jpg";
    }
  };

  return (
    // Added specific widths: w-full for mobile, w-[45%] for tablet, w-[30%] for desktop
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full w-full md:w-[45%] lg:w-[30%] max-w-sm">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden shrink-0">

        <img
          src={img}
          alt={data.title}
          onError={(e) => {
            console.error('Scheme image failed to load:', (e.target as HTMLImageElement).src);
            handleImgError(e);
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4">
           <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm ${colors.badge}`}>
             {data.status}
           </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-700 transition-colors">
            {data.title}
        </h3>
        <p className="text-gray-600 text-sm mb-6 leading-relaxed flex-grow">
            {data.desc}
        </p>

        {/* Meta Data */}
        <div className="space-y-4 mt-auto">
            <div className="flex items-center text-sm text-gray-500">
                <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                <span className="font-medium mr-1">{labels.start}:</span> {data.date}
            </div>

            {/* Progress Bar */}
            <div>
                <div className="flex justify-between items-end mb-1">
                    <span className="text-xs font-bold text-gray-500 uppercase">{labels.progress}</span>
                    <span className="text-xs font-bold text-gray-700">{data.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${colors.bar}`}
                        style={{ width: `${data.progress}%` }}
                    ></div>
                </div>
            </div>
        </div>
      </div>
      
      {/* Footer Link */}
      <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-end">
         <button className="text-xs font-bold text-blue-600 flex items-center hover:underline">
            View Details <ArrowRight className="w-3 h-3 ml-1" />
         </button>
      </div>
    </div>
  );
}

export default Schemes;