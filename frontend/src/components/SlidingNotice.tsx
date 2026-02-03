import { useLanguage } from '../contexts/LanguageContext';

function SlidingNotice() {
  const { t } = useLanguage();

  const noticeText = t(
    'notice.text',
    'जाणार आहे | विद्यार्थ्यांसाठी शिष्यवृत्ती योजना अंतर्गत अर्ज मागवण्यात येत आहेत | हर घर नळजल योजना सुरू आहे | पावसाळ्याआधी रस्त्यांची दुरुस्ती केली जाणार आहे',
    'Important announcement | Scholarship applications are open for students | Har Ghar Nal Jal scheme started | Road repairs will be completed before monsoon'
  );

  return (
    <div className="bg-green-600 text-white py-2 overflow-hidden fixed top-20 z-30 w-full">
      <div className="container mx-auto px-4">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            📢
          </div>
          <span className="font-medium whitespace-nowrap">
            {t('notice.label', 'नवीन अपडेट:', 'Latest Updates:')}
          </span>
          <div className="flex-1 overflow-hidden">
            <div className="marquee-container">
              <div className="marquee-content">
                <span className="inline-block px-4">{noticeText}</span>
                <span className="inline-block px-4">{noticeText}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SlidingNotice;