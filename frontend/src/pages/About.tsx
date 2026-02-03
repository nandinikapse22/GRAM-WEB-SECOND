import { useLanguage } from '../contexts/LanguageContext';
import { 
  History, Users, Home, Languages, 
  Sprout, Map, UserCheck, MapPin, 
  Landmark, Phone, Mail, FileText 
} from 'lucide-react';

function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Hero Section - Official Header Style */}
      <section className="bg-slate-900 text-white py-8 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-900 to-slate-900 opacity-90"></div>
        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            <Landmark className="w-6 h-6 text-green-400 mr-2" />
            <span className="text-sm font-semibold tracking-wider uppercase">Gram Panchayat Administration</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
            {t('about.hero.title', 'ग्रामपंचायत तांडागोंदिया बद्दल', 'About Gram Panchayat Tandgaon')}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light">
            {t('about.hero.subtitle', 'आमच्या गावाची समृद्ध परंपरा आणि भविष्याचे दर्शन', 'Discover our village\'s rich heritage and vision for the future')}
          </p>
          <div className="w-24 h-1 bg-green-500 mx-auto rounded-full mt-8"></div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12 -mt-6 md:-mt-8 relative z-20">
        
        {/* History Section - Document Style */}
        <section className="mb-8 md:mb-12">
          <div className="bg-white p-4 md:p-8 rounded-lg shadow-lg border-t-4 border-green-600">
            <div className="flex items-start md:items-center mb-6 border-b border-gray-100 pb-4">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <History className="w-8 h-8 text-green-700" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{t('about.history.title', 'गावाचा इतिहास आणि पार्श्वभूमी', 'Village History & Background')}</h2>
                <p className="text-sm text-gray-500">Established heritage and cultural significance</p>
              </div>
            </div>
            <div className="prose max-w-none text-slate-700 leading-relaxed text-lg">
              <p>
                {t('about.history.content', 'तांडागोंदिया गावाला शतकानुशतके इतिहास आहे. हे गाव प्राचीन काळापासून कृषी आणि ग्रामीण संस्कृतीचे केंद्र म्हणून ओळखले जाते. गावाच्या इतिहासात अनेक सामाजिक आणि सांस्कृतिक परंपरा जपल्या गेल्या आहेत. गावाच्या विकासात अनेक महत्त्वपूर्ण घटना घडल्या आहेत. स्वातंत्र्योत्तर काळात गावाने शिक्षण आणि आरोग्य क्षेत्रात मोठी प्रगती केली आहे. आजही गावातील रहिवासी परंपरागत मूल्ये जपताना आधुनिक विकासाच्या वाटेवर चालत आहेत.', 'Tandgaon village has a history spanning centuries. This village has been known as a center of agriculture and rural culture since ancient times. Many social and cultural traditions have been preserved in the village\'s history. Many important events have occurred in the village\'s development. In the post-independence period, the village has made great progress in education and health sectors. Even today, the village residents are walking on the path of modern development while preserving traditional values.')}
              </p>
            </div>
          </div>
        </section>

        {/* Statistics Section - Data Cards */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
             <div className="h-8 w-1 bg-blue-600 mr-3"></div>
             <h2 className="text-2xl font-bold text-gray-800">{t('about.statistics.title', 'गावाची आकडेवारी', 'Village Statistics')}</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Population */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border border-gray-200 hover:border-blue-400 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{t('about.statistics.population.label', 'एकूण लोकसंख्या', 'Total Population')}</p>
                   <h3 className="text-3xl font-bold text-gray-800 mt-1">{t('about.statistics.population.value', '५,०००', '5,000')}</h3>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                  <Users className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>

            {/* Houses */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border border-gray-200 hover:border-orange-400 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{t('about.statistics.houses.label', 'घरांची संख्या', 'Number of Houses')}</p>
                   <h3 className="text-3xl font-bold text-gray-800 mt-1">{t('about.statistics.houses.value', '१,२००', '1,200')}</h3>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg text-orange-600">
                  <Home className="w-6 h-6" />
                </div>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className="bg-orange-600 h-1.5 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>

            {/* Language */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border border-gray-200 hover:border-purple-400 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{t('about.statistics.language.label', 'मुख्य भाषा', 'Main Language')}</p>
                   <h3 className="text-2xl font-bold text-gray-800 mt-1">{t('about.statistics.language.value', 'मराठी', 'Marathi')}</h3>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg text-purple-600">
                  <Languages className="w-6 h-6" />
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2">Official State Language</p>
            </div>

            {/* Occupation */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border border-gray-200 hover:border-green-400 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{t('about.statistics.occupation.label', 'मुख्य व्यवसाय', 'Main Occupation')}</p>
                   <h3 className="text-2xl font-bold text-gray-800 mt-1">{t('about.statistics.occupation.value', 'शेती', 'Agriculture')}</h3>
                </div>
                <div className="bg-green-50 p-3 rounded-lg text-green-600">
                  <Sprout className="w-6 h-6" />
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2">Primary Economic Activity</p>
            </div>
          </div>
        </section>

        {/* Wards Section - Official Table */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-8 py-5 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center">
                 <Map className="w-6 h-6 text-gray-500 mr-3" />
                 <h2 className="text-xl font-bold text-gray-800">{t('about.wards.title', 'वार्ड माहिती', 'Ward Information')}</h2>
              </div>
              <span className="text-xs font-semibold bg-gray-200 text-gray-600 px-3 py-1 rounded-full">Administrative Divisions</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="px-6 py-4 text-left font-bold text-gray-700 text-sm uppercase tracking-wider w-1/4">
                      {t('about.wards.table.wardNumber', 'वार्ड क्रमांक', 'Ward Number')}
                    </th>
                    <th className="px-6 py-4 text-left font-bold text-gray-700 text-sm uppercase tracking-wider">
                      {t('about.wards.table.wardName', 'वार्ड नाव/क्षेत्र', 'Ward Name/Area')}
                    </th>
                    <th className="px-6 py-4 text-right font-bold text-gray-700 text-sm uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { number: t('about.wards.1.number', '१', '1'), name: t('about.wards.1.name', 'पश्चिम भाग', 'West Area') },
                    { number: t('about.wards.2.number', '२', '2'), name: t('about.wards.2.name', 'पूर्व भाग', 'East Area') },
                    { number: t('about.wards.3.number', '३', '3'), name: t('about.wards.3.name', 'दक्षिण भाग', 'South Area') },
                    { number: t('about.wards.4.number', '४', '4'), name: t('about.wards.4.name', 'उत्तर भाग', 'North Area') },
                    { number: t('about.wards.5.number', '५-१२', '5-12'), name: t('about.wards.5.name', 'इतर क्षेत्रे', 'Other Areas') }
                  ].map((ward, index) => (
                    <tr key={index} className="hover:bg-blue-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-blue-800 bg-gray-50/50">{ward.number}</td>
                      <td className="px-6 py-4 text-gray-700 font-medium">{ward.name}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Office Bearers & Map Grid */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Office Bearers */}
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
               <div className="bg-slate-800 px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <UserCheck className="w-5 h-5 mr-3 text-green-400" />
                    {t('about.officeBearers.title', 'कार्यकारी अधिकारी', 'Office Bearers')}
                  </h2>
               </div>
              <div className="p-6 space-y-4">
                {[
                  { name: t('about.officeBearers.1.name', 'राजेश शर्मा', 'Rajesh Sharma'), position: t('about.officeBearers.1.position', 'सरपंच', 'Sarpanch'), role: 'Head of Village' },
                  { name: t('about.officeBearers.2.name', 'प्रिया पटेल', 'Priya Patel'), position: t('about.officeBearers.2.position', 'उपसरपंच', 'Deputy Sarpanch'), role: 'Assistant Head' },
                  { name: t('about.officeBearers.3.name', 'अमित कुमार', 'Amit Kumar'), position: t('about.officeBearers.3.position', 'ग्राम सेवक', 'Gram Sevak'), role: 'Government Officer' }
                ].map((member, index) => (
                  <div key={index} className="flex items-center p-4 border border-gray-100 rounded-lg hover:shadow-md transition-shadow bg-gray-50">
                    <div className="w-16 h-16 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      <UserCheck className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="ml-4 flex-grow">
                      <h3 className="font-bold text-lg text-gray-800">{member.name}</h3>
                      <div className="flex items-center text-blue-700 font-medium text-sm mb-1">
                         {member.position}
                      </div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{member.role}</p>
                    </div>
                    <div className="hidden sm:flex flex-col gap-2">
                        <button className="p-2 bg-white rounded-full border border-gray-200 text-gray-500 hover:text-green-600 hover:border-green-600 transition-colors">
                            <Phone className="w-4 h-4"/>
                        </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Section */}
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden flex flex-col">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center">
                    <MapPin className="w-5 h-5 mr-3 text-red-500" />
                    {t('about.map.title', 'गावाचा नकाशा', 'Village Map')}
                  </h2>
              </div>
              <div className="flex-grow p-4 bg-slate-100 flex items-center justify-center min-h-[300px] relative group">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7429.695678216488!2d80.25714658857433!3d21.395895160852017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2bafee492f2b4b%3A0x2e8f94b33234054c!2sTanda%2C%20Maharashtra%20441614!5e0!3m2!1sen!2sin!4v1766791940596!5m2!1sen!2sin"
                  width="90%"
                  height="100%"
                  style={{border:0}}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

export default About;