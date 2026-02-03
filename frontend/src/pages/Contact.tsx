import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import { 
  MapPin, Phone, Mail, Clock, Send, 
  MessageSquare, User, Building, ExternalLink 
} from 'lucide-react';

function Contact() {
  const { language } = useLanguage();
  // Safe fallback if translation key is missing
  const t = translations[language]?.contact || {
    title: language === 'mr' ? 'संपर्क साधा' : 'Contact Us',
    subtitle: language === 'mr' ? 'तुमच्या शंका आणि प्रस्तावांसाठी आम्ही सदैव तत्पर आहोत.' : 'We are always ready to help with your queries and suggestions.',
    formTitle: language === 'mr' ? 'संदेश पाठवा' : 'Send a Message',
    name: language === 'mr' ? 'पूर्ण नाव' : 'Full Name',
    email: language === 'mr' ? 'ईमेल पत्ता' : 'Email Address',
    subject: language === 'mr' ? 'विषय' : 'Subject',
    message: language === 'mr' ? 'तुमचा संदेश' : 'Your Message',
    submit: language === 'mr' ? 'पाठवा' : 'Send Message',
    infoTitle: language === 'mr' ? 'संपर्क माहिती' : 'Contact Information',
    addressTitle: language === 'mr' ? 'कार्यालय पत्ता' : 'Office Address',
    phoneTitle: language === 'mr' ? 'फोन क्रमांक' : 'Phone Number',
    emailTitle: language === 'mr' ? 'ईमेल' : 'Email',
    timingTitle: language === 'mr' ? 'वेळ' : 'Office Hours',
    mapTitle: language === 'mr' ? 'नकाशा' : 'Location Map',
    openMaps: language === 'mr' ? 'गुगल मॅप्सवर पहा' : 'View on Google Maps'
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    alert("Message sent! (Demo)");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Hero Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            <MessageSquare className="w-6 h-6 text-blue-400 mr-2" />
            <span className="text-sm font-semibold tracking-wider uppercase">Citizen Support</span>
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
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Information Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Info Card */}
            <div className="bg-white rounded-xl shadow-lg border-t-4 border-blue-600 overflow-hidden">
              <div className="p-6 bg-slate-50 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <Building className="w-5 h-5 mr-2 text-blue-600" />
                  {t.infoTitle}
                </h2>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Address */}
                <div className="flex items-start">
                  <div className="bg-blue-50 p-3 rounded-lg mr-4 shrink-0">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-1">{t.addressTitle}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Gram Panchayat Office Tandgaon,<br />
                      Taluka Goregaon, District Gondia,<br />
                      Maharashtra - 441601
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start">
                  <div className="bg-green-50 p-3 rounded-lg mr-4 shrink-0">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-1">{t.phoneTitle}</h3>
                    <p className="text-gray-600 text-sm font-medium">022-12345678</p>
                    <p className="text-gray-400 text-xs mt-1">Mon-Fri, 9am - 5pm</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start">
                  <div className="bg-orange-50 p-3 rounded-lg mr-4 shrink-0">
                    <Mail className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-1">{t.emailTitle}</h3>
                    <p className="text-gray-600 text-sm font-medium">gp.tandgaon@gmail.com</p>
                  </div>
                </div>

                {/* Timing */}
                <div className="flex items-start pt-4 border-t border-gray-100">
                  <div className="bg-purple-50 p-3 rounded-lg mr-4 shrink-0">
                    <Clock className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-1">{t.timingTitle}</h3>
                    <p className="text-gray-600 text-sm">
                      <span className="block font-semibold">Monday - Friday:</span> 9:00 AM - 5:00 PM
                    </p>
                    <p className="text-red-500 text-xs mt-1 font-medium">Closed on Sat/Sun</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
               <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-bold text-gray-700">{t.mapTitle}</h3>
                  <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-xs text-blue-600 flex items-center hover:underline">
                    {t.openMaps} <ExternalLink className="w-3 h-3 ml-1"/>
                  </a>
               </div>
               {/* Embed Google Map Iframe */}
               <iframe
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7429.695678216488!2d80.25714658857433!3d21.395895160852017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2bafee492f2b4b%3A0x2e8f94b33234054c!2sTanda%2C%20Maharashtra%20441614!5e0!3m2!1sen!2sin!4v1766791940596!5m2!1sen!2sin"
                 width="100%"
                 height="100%"
                 style={{border:0}}
                 allowFullScreen=""
                 loading="lazy"
                 referrerPolicy="no-referrer-when-downgrade"
               ></iframe>
            </div>

          </div>

          {/* Contact Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden h-full">
              <div className="bg-slate-800 p-6 text-white">
                <h2 className="text-2xl font-bold flex items-center">
                  <Send className="w-6 h-6 mr-3 text-blue-400" />
                  {t.formTitle}
                </h2>
                <p className="text-slate-300 text-sm mt-1">Fill out the form below and we will get back to you shortly.</p>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{t.name}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{t.email}</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t.subject}</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white"
                    placeholder="Regarding Water Supply / Property Tax..."
                    required
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t.message}</label>
                  <textarea
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors bg-gray-50 focus:bg-white"
                    placeholder="Type your message here..."
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg hover:shadow-blue-200 transition-all transform hover:-translate-y-1 flex items-center justify-center"
                  >
                    {t.submit}
                    <Send className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;