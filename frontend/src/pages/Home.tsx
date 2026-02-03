import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Megaphone, FileText, ClipboardList, Phone, 
  Bus, Droplets, Trash2, Users, 
  Eye, Target, HeartHandshake, 
  MapPin, Mail, Clock, ArrowRight, Download, Calendar
} from 'lucide-react';

function Home() {
  const { t } = useLanguage();

  const baseUrl = (import.meta as any).env.BASE_URL || '/';
  const images = [
    `${baseUrl}images/village1.jpg`,
    `${baseUrl}images/village2.jpg`,
    `${baseUrl}images/village3.jpeg`,
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* --- HERO BANNER (UPDATED) --- */}
      {/* Changed h-[400px] to min-h-[550px] to ensure enough space for text + overlapping cards */}
      <section className="relative min-h-[550px] md:min-h-[650px] lg:min-h-[750px] overflow-hidden flex items-center">
        
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src={images[currentImage]}
            alt="Village View"
            className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
            onError={(e) => console.error('Carousel image failed to load:', (e.target as HTMLImageElement).src)}
          />
          {/* Professional Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
        </div>

        {/* Content Layer */}
        {/* Added 'pb-24 md:pb-32' to push text up, making room for the overlapping cards */}
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center pb-24 md:pb-32 pt-20">
          <div className="max-w-3xl text-white animate-fade-in">
            <div className="flex items-center gap-4 mb-6">
                 <img
                 src={`${baseUrl}images/logo.png`}
                 alt="Logo"
                 className="h-20 w-20 md:h-24 md:w-24 bg-white rounded-full p-1 shadow-lg"
                 onError={(e) => console.error('Logo image failed to load:', (e.target as HTMLImageElement).src)}
                 />
                <div className="h-0.5 w-12 bg-orange-500 hidden md:block"></div>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight shadow-black drop-shadow-lg">
              {t('hero.title', 'ग्राम पंचायत तांडागोंदिया', 'Gram Panchayat Tandgaon')}
            </h1>
            
            <h2 className="text-xl md:text-2xl text-gray-200 mb-8 font-medium tracking-wide border-l-4 border-orange-500 pl-4">
              {t('hero.subtitle', 'ग्राम पंचायत तांडागोंदिया', 'Gram Panchayat Tandgaon')}
            </h2>
            
            <p className="text-lg md:text-xl text-gray-100 mb-10 leading-relaxed max-w-2xl bg-black/30 p-4 rounded-lg backdrop-blur-sm border border-white/10">
              {t('home.introduction', 'तांडागोंदिया हे गाव त्याच्या समृद्ध सांस्कृतिक वारशासाठी आणि समुदायिक भावनेसाठी प्रसिद्ध आहे.', 'Tandgaon is a vibrant village known for its rich cultural heritage and community spirit.')}
            </p>
            
            {/* Vision Tag */}
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-3 shadow-xl">
              <Target className="text-orange-400 w-6 h-6 flex-shrink-0" />
              <p className="text-base font-semibold">
                {t('hero.vision', 'दृष्टी: शाश्वत विकासासह तांडागोंदिया हे आदर्श गाव बनवणे.', 'Vision: To make Tandgaon a model village with sustainable development.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- QUICK ACTION CARDS (UPDATED) --- */}
      {/* Kept the negative margin, but the Hero is now taller to accommodate it */}
      <section className="relative z-20 -mt-20 md:-mt-24 px-4 mb-12 md:mb-16">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { to: "/notices", icon: <Megaphone className="w-8 h-8"/>, title: t('quickAction.notices', 'सूचना', 'Notices'), desc: t('quickAction.noticesDesc', 'नवीनतम घोषणा आणि बातम्या', 'Latest announcements'), color: "border-l-4 border-green-600" },
              { to: "/schemes", icon: <ClipboardList className="w-8 h-8"/>, title: t('quickAction.schemes', 'योजना', 'Schemes'), desc: t('quickAction.schemesDesc', 'सरकारी योजना आणि प्रकल्प', 'Government schemes'), color: "border-l-4 border-blue-600" },
              { to: "/services", icon: <FileText className="w-8 h-8"/>, title: t('quickAction.services', 'सेवा', 'Services'), desc: t('quickAction.servicesDesc', 'नागरिक सेवा आणि प्रमाणपत्रे', 'Citizen services'), color: "border-l-4 border-purple-600" },
              { to: "/contact", icon: <Phone className="w-8 h-8"/>, title: t('quickAction.contact', 'संपर्क', 'Contact'), desc: t('quickAction.contactDesc', 'आमच्याशी संपर्क साधा', 'Get in touch'), color: "border-l-4 border-orange-600" }
            ].map((item, idx) => (
              <Link key={idx} to={item.to} className="group">
                <div className={`bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col justify-center items-start ${item.color}`}>
                  <div className="bg-gray-50 p-3 rounded-full mb-4 group-hover:bg-gray-100 transition-colors text-gray-700 group-hover:text-gray-900">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-blue-700 transition-colors">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ... Rest of your Our Services, Vision/Mission, and Footer sections remain the same ... */}
      
      {/* Our Services - Official Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200 pb-4">
            <div>
                <h6 className="text-orange-600 font-bold uppercase tracking-wider text-sm mb-2">Citizen Services</h6>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">{t('services.title', 'आमच्या सेवा', 'Our Services')}</h2>
            </div>
            <Link to="/services" className="hidden md:flex items-center text-blue-700 font-semibold hover:underline">
               {t('services.viewAll', 'सर्व सेवा पहा', 'View All Services')} <ArrowRight className="w-4 h-4 ml-2"/>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service Item 1 */}
            <div className="bg-gray-50 p-4 md:p-8 rounded-xl border border-gray-100 hover:border-green-400 hover:shadow-md transition-all duration-300 group">
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-6 text-green-700 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Bus className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-gray-800">{t('services.roads.title', 'रस्ते आणि वाहतूक', 'Roads and Transport')}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{t('services.roads.description', 'गावातील रस्त्यांची देखभाल आणि वाहतूक सुविधा', 'Maintenance of village roads and transport facilities')}</p>
            </div>

            {/* Service Item 2 */}
            <div className="bg-gray-50 p-4 md:p-8 rounded-xl border border-gray-100 hover:border-blue-400 hover:shadow-md transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Droplets className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-gray-800">{t('services.water.title', 'पाणी पुरवठा', 'Water Supply')}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{t('services.water.description', 'स्वच्छ पाण्याची पुरवठा व्यवस्था', 'Clean water supply system')}</p>
            </div>

            {/* Service Item 3 (Featured) */}
            <div className="bg-green-700 p-4 md:p-8 rounded-xl shadow-lg relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Trash2 className="w-32 h-32 text-white" />
               </div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 rounded-lg flex items-center justify-center mb-6 text-white backdrop-blur-sm">
                    <Trash2 className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-white">{t('services.cleanliness.title', 'स्वच्छता अभियान', 'Cleanliness Campaign')}</h4>
                <p className="text-green-100 text-sm leading-relaxed mb-4">{t('services.cleanliness.description', 'स्वच्छता आणि आरोग्याबाबत जनजागृती', 'Public awareness about cleanliness and health')}</p>
                <span className="inline-block bg-yellow-400 text-green-900 text-xs px-2 py-1 rounded font-bold uppercase">Priority Initiative</span>
              </div>
            </div>

            {/* Service Item 4 */}
            <div className="bg-gray-50 p-4 md:p-8 rounded-xl border border-gray-100 hover:border-purple-400 hover:shadow-md transition-all duration-300 group">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-6 text-purple-700 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <Users className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-gray-800">{t('services.welfare.title', 'कल्याणकारी योजना', 'Welfare Schemes')}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{t('services.welfare.description', 'सरकारी योजनांचा लाभ', 'Benefits of government schemes')}</p>
            </div>
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/services" className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-medium">
               {t('services.viewAll', 'सर्व सेवा पहा', 'View All Services')}
            </Link>
          </div>
        </div>
      </section>

      {/* Vision / Mission / Tagline - Clean Cards */}
      <section className="py-12 md:py-20 bg-slate-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{t('home.visionMissionTitle', 'दृष्टी आणि मिशन', 'Vision & Mission')}</h2>
            <div className="w-20 h-1 bg-gray-300 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="bg-white p-4 md:p-8 rounded-xl shadow-sm border-t-4 border-blue-600 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 text-center">{t('home.visionTitle', 'दृष्टी', 'Vision')}</h3>
              <p className="text-gray-600 text-center leading-relaxed">{t('home.vision', 'शाश्वत विकासासह तांडागोंदिया हे आदर्श गाव बनवणे.', 'To make Tandgaon a model village with sustainable development.')}</p>
            </div>

            {/* Mission */}
            <div className="bg-white p-4 md:p-8 rounded-xl shadow-sm border-t-4 border-green-600 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Target className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 text-center">{t('home.missionTitle', 'मिशन', 'Mission')}</h3>
              <p className="text-gray-600 text-center leading-relaxed">{t('home.mission', 'नागरिकांच्या कल्याणासाठी गुणवत्तापूर्ण सेवा पुरवणे आणि गावाच्या विकासासाठी नवीन उपक्रम राबवणे.', 'To provide quality services for citizen welfare and implement new initiatives for village development.')}</p>
            </div>

            {/* Tagline */}
            <div className="bg-white p-4 md:p-8 rounded-xl shadow-sm border-t-4 border-purple-600 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                <HeartHandshake className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 text-center">{t('home.taglineTitle', 'टॅगलाइन', 'Tagline')}</h3>
              <p className="text-gray-600 text-center leading-relaxed font-medium italic">"{t('home.tagline', 'एकत्र राहून, एकत्र वाढूया!', 'Together we live, together we grow!')}"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notices - News Ticker Style */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
             <div>
                <h2 className="text-3xl font-bold text-gray-800">{t('home.notices.title', 'महत्वाच्या सूचना', 'Important Notices')}</h2>
                <p className="text-gray-500 mt-1">Updates from the Sarpanch and Gram Sevak</p>
             </div>
             <Link to="/notices" className="mt-4 md:mt-0 px-6 py-2 border border-gray-300 rounded-full hover:bg-gray-50 text-gray-700 font-medium transition-colors">
               {t('home.notices.viewAll', 'सर्व सूचना पहा', 'View Archive')}
             </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: t('home.notices.notice1.title', 'नवीन पाणी पुरवठा प्रकल्प', 'New Water Supply Project'), desc: t('home.notices.notice1.desc', 'गावातील पाणी पुरवठा सुधारण्यासाठी नवीन प्रकल्प सुरू करण्याची घोषणा.', 'Announcement of new project to improve water supply in the village.'), date: t('home.notices.notice1.date', '२० डिसेंबर २०२४', '20 Dec 2024'), type: 'Project' },
              { title: t('home.notices.notice2.title', 'ग्रामसभा बैठक', 'Gram Sabha Meeting'), desc: t('home.notices.notice2.desc', '१५ डिसेंबर रोजी ग्रामसभा बैठक आयोजित करण्यात आली आहे.', 'Gram Sabha meeting has been organized on December 15th.'), date: t('home.notices.notice2.date', '१८ डिसेंबर २०२४', '18 Dec 2024'), type: 'Meeting' },
              { title: t('home.notices.notice3.title', 'मोफत आरोग्य शिबिर', 'Free Health Camp'), desc: t('home.notices.notice3.desc', 'ग्रामपंचायततर्फे मोफत आरोग्य शिबिर आयोजित. वैद्यकीय तपासणी उपलब्ध.', 'Free health camp organized by Gram Panchayat.'), date: t('home.notices.notice3.date', '१५ डिसेंबर २०२४', '15 Dec 2024'), type: 'Event' }
            ].map((notice, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow flex flex-col h-full">
                <div className="flex justify-between items-center mb-4">
                  <span className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1"/> {notice.date}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded font-semibold bg-gray-100 text-gray-600`}>
                    {notice.type}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-800 line-clamp-2">{notice.title}</h3>
                <p className="text-gray-600 mb-6 text-sm flex-grow">{notice.desc}</p>
                <div className="border-t border-gray-100 pt-4">
                  <Link to="/notices" className="text-blue-600 text-sm font-semibold flex items-center hover:text-blue-800">
                      {t('notices.downloadPdf', 'वाचा', 'Read More')} <ArrowRight className="w-3 h-3 ml-1"/>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Details Section - Footer Style */}
      <section className="py-20 bg-gray-100 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
               <h2 className="text-3xl font-bold mb-6" style={{color:"black"}}>{t('home.contact.title', 'संपर्क माहिती', 'Contact Details')}</h2>
               <p className="text-black mb-8 max-w-md">
                 We are here to serve you. Visit the Gram Panchayat office during working hours for any assistance or inquiries.
               </p>
               <Link to="/contact" className="inline-flex items-center px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-bold shadow-lg">
                 {t('home.getInTouch', 'संपर्क साधा', 'Get in Touch')} <Phone className="w-5 h-5 ml-2"/>
               </Link>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-slate-700 p-3 rounded-lg mr-4">
                    <MapPin className="text-green-400 w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-200">{t('home.contact.addressTitle', 'पत्ता', 'Office Address')}</h3>
                    <p className="text-gray-400 text-sm mt-1 leading-relaxed max-w-xs">{t('home.contact.address', 'ग्रामपंचायत कार्यालय तांडा, ता. गोरेगाव, जिल्हा गोंदिया, महाराष्ट्र, पिन कोड: ४४१६०१', 'Gram Panchayat Office Tandgaon, Taluka Goregaon, District Gondia, Maharashtra, Pin Code: 441601')}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start">
                      <div className="bg-slate-700 p-3 rounded-lg mr-4">
                        <Phone className="text-blue-400 w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-200">{t('home.contact.phoneTitle', 'फोन नंबर', 'Phone Number')}</h3>
                        <p className="text-gray-400 text-sm mt-1">{t('home.contact.phone', '०२२-१२३४५६७८', '022-12345678')}</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-slate-700 p-3 rounded-lg mr-4">
                        <Mail className="text-orange-400 w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-200">{t('home.contact.emailTitle', 'ईमेल आयडी', 'Email ID')}</h3>
                        <p className="text-gray-400 text-sm mt-1">{t('home.contact.email', 'gp.tandgaon@gmail.com', 'gp.tandgaon@gmail.com')}</p>
                      </div>
                    </div>
                </div>

                <div className="flex items-start pt-4 border-t border-slate-700">
                  <div className="bg-slate-700 p-3 rounded-lg mr-4">
                    <Clock className="text-purple-400 w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-200">{t('home.contact.hoursTitle', 'कार्यालयीन वेळ', 'Office Working Hours')}</h3>
                    <p className="text-gray-400 text-sm mt-1">{t('home.contact.hours', 'सकाळी ९:०० ते संध्याकाळी ५:०० (शनिवार आणि रविवार सुट्टी)', '9:00 AM to 5:00 PM (Saturday and Sunday closed)')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;