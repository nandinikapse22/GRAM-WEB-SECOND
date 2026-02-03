import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-12 border-t-4 border-blue-600">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <img src="/images/logo.png" alt="Gram Panchayat Logo" className="h-12 w-12 mb-4 rounded-full" />
            <h4 className="text-xl font-bold mb-4">{t('footer.title', 'ग्राम पंचायत तांडागोंदिया', 'Gram Panchayat Tandgaon')}</h4>
            <p className="text-gray-300 leading-relaxed">{t('footer.description', 'शाश्वत विकासासाठी समुदायाला समर्पितपणे आणि पारदर्शकतेने सेवा देत आहे.', 'Serving the community with dedication and transparency for sustainable development.')}</p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">{t('footer.quickLinks', 'द्रुत दुवे', 'Quick Links')}</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-white hover:underline transition-colors">{t('footer.about', 'आमच्याबद्दल', 'About Us')}</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white hover:underline transition-colors">{t('footer.services', 'सेवा', 'Services')}</Link></li>
              <li><Link to="/schemes" className="text-gray-300 hover:text-white hover:underline transition-colors">{t('footer.schemes', 'योजना', 'Schemes')}</Link></li>
              <li><Link to="/notices" className="text-gray-300 hover:text-white hover:underline transition-colors">{t('footer.notices', 'सूचना', 'Notices')}</Link></li>
            </ul>
 
          </div>

          

          <div>
            <h4 className="text-xl font-bold mb-6">{t('footer.contactInfo', 'संपर्क माहिती', 'Contact Info')}</h4>
            <div className="space-y-3">
              <p className="flex items-center text-gray-300">
                <span className="mr-2">📞</span> {t('footer.phone', 'फोन: ०७१८३-२३४५६७', 'Phone: 07183-234567')}
              </p>
              <p className="flex items-center text-gray-300">
                <span className="mr-2">✉️</span> {t('footer.email', 'ईमेल: gp.tandgaon@gmail.com', 'Email: gp.tandgaon@gmail.com')}
              </p>
              <p className="flex items-center text-gray-300">
                <span className="mr-2">🕒</span> {t('footer.officeHours', 'कार्यालयीन वेळ: सकाळी ९ ते संध्याकाळी ५', 'Office Hours: 9 AM - 5 PM')}
              </p>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">{t('footer.address', 'पत्ता', 'Address')}</h4>
            <div className="text-gray-300 leading-relaxed">
              <p>{t('footer.address.line1', 'ग्राम पंचायत तांडागोंदिया', 'Gram Panchayat Tandgaon')}</p>
              <p>{t('footer.address.line2', 'ता. गोरेगाव', 'Taluka Goregaon')}</p>
              <p>{t('footer.address.line3', 'जिल्हा गोंदिया, महाराष्ट्र', 'District Gondia, Maharashtra')}</p>
              <p>{t('footer.address.pin', 'पिन कोड: ४४१६०१', 'Pin Code: 441601')}</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-blue-700 text-center">
          <p className="text-gray-400">&copy; 2025 {t('footer.copyright', 'ग्राम पंचायत तांडागोंदिया. सर्व हक्क राखीव.', 'Gram Panchayat Tandgaon. All rights reserved.')}</p>
          <p className="text-gray-500 text-sm mt-2">{t('footer.designNote', 'बेहतर शासन आणि समुदाय सेवा साठी डिझाइन केले.', 'Designed for better governance and community service')}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;