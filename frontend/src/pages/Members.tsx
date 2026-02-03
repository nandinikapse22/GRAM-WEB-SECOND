import { useLanguage } from "../contexts/LanguageContext";
import { useUsers } from "../contexts/UsersContext";
import { translations } from "../translations";
import {
  Users, Calendar, FileText, Download,
  Phone, Mail, MapPin, Award, UserCheck,
  Clock, CheckCircle, ChevronRight
} from 'lucide-react';

function Members() {
  const { language } = useLanguage();
  const { users } = useUsers();
  const t = translations[language].members;

  const baseUrl = (import.meta as any).env.BASE_URL || '/';
  // Local people images (from public folder)
  const peopleImages = [
    `${baseUrl}images/people1.jpg`,
    `${baseUrl}images/people2.jpg`,
    `${baseUrl}images/people3.jpg`,
    `${baseUrl}images/people4.jpg`,
    `${baseUrl}images/people5.jpg`,
    `${baseUrl}images/people6.jpg`,
    `${baseUrl}images/people7.jpg`,
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Hero Header - Standardized Government Style */}
      <section className="bg-slate-900 text-white py-8 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
            <Users className="w-6 h-6 text-orange-400 mr-2" />
            <span className="text-sm font-semibold tracking-wider uppercase">Governance & Administration</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight shadow-black drop-shadow-md">
            {t.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">
            {t.subtitle}
          </p>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mt-8"></div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12 -mt-6 md:-mt-8 relative z-20">

        {/* ================= OFFICE BEARERS (VIP Cards) ================= */}
        <section className="mb-8 md:mb-16">
          <div className="flex items-center mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
             <div className="bg-orange-100 p-2 rounded-md mr-3">
                <UserCheck className="w-6 h-6 text-orange-600" />
             </div>
             <h2 className="text-2xl font-bold text-gray-800">
               {t.officeBearers}
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {users.slice(0, 2).map((user, index) => (
              <div
                key={user.id}
                className="bg-white rounded-xl shadow-lg border-t-4 border-orange-500 overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="pt-8 pb-4 bg-gradient-to-b from-orange-50 to-white text-center relative">
                   {/* Decorative Pattern */}
                   <div className="absolute top-2 right-2 opacity-10">
                       <Award className="w-16 h-16 text-orange-500" />
                   </div>
                  <img
                    src={peopleImages[index % peopleImages.length]}
                    alt={user.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white shadow-md group-hover:scale-105 transition-transform"
                    onError={(e) => console.error('Member image failed to load:', (e.target as HTMLImageElement).src)}
                  />
                  <h3 className="text-xl font-bold text-gray-800 px-4">
                    {user.name}
                  </h3>
                  <div className="inline-block bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full mt-2 uppercase tracking-wide">
                     {user.role}
                  </div>
                  <p className="text-gray-500 text-sm mt-2 px-4 italic">
                    {user.role}
                  </p>
                </div>

                {/* Contact Actions */}
                <div className="border-t border-gray-100 p-4 grid grid-cols-2 gap-2">
                    <button className="flex items-center justify-center py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors text-sm font-medium">
                        <Phone className="w-4 h-4 mr-2" /> Call
                    </button>
                    <button className="flex items-center justify-center py-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition-colors text-sm font-medium">
                        <Mail className="w-4 h-4 mr-2" /> Email
                    </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= WARD MEMBERS (Grid List) ================= */}
        <section className="mb-8 md:mb-16">
          <div className="flex items-center mb-8 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
             <div className="bg-blue-100 p-2 rounded-md mr-3">
                <Users className="w-6 h-6 text-blue-600" />
             </div>
             <h2 className="text-2xl font-bold text-gray-800">
               {t.wardMembers}
             </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.slice(2).map((user, index) => (
              <div
                key={user.id}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 flex items-center space-x-4"
              >
                <img
                  src={peopleImages[index % peopleImages.length]}
                  alt={user.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-gray-100 shrink-0"
                  onError={(e) => console.error('Ward member image failed to load:', (e.target as HTMLImageElement).src)}
                />

                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-800 truncate">
                    {user.name}
                  </h3>
                  <div className="flex items-center text-blue-700 font-medium text-sm mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    Ward 1
                  </div>
                  <p className="text-gray-500 text-xs mt-1 truncate">
                    Ward 1
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* ================= MEETING SCHEDULE ================= */}
            <section className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col h-full">
              <div className="bg-slate-800 p-4 flex items-center justify-between">
                 <div className="flex items-center text-white">
                    <Calendar className="w-5 h-5 mr-3" />
                    <h2 className="text-lg font-bold">
                        {t.meetingSchedule}
                    </h2>
                 </div>
                 <span className="text-xs bg-slate-700 text-slate-200 px-2 py-1 rounded">Upcoming</span>
              </div>

              <div className="overflow-x-auto flex-grow">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 font-semibold">{t.meetingType}</th>
                      <th className="px-6 py-3 font-semibold">{t.date}</th>
                      <th className="px-6 py-3 font-semibold text-right">{t.time}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {t.meetings.map((meeting, index) => (
                      <tr key={index} className="hover:bg-blue-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">
                            {meeting.type}
                            <div className="text-xs text-gray-500 font-normal mt-1 flex items-center md:hidden">
                                <MapPin className="w-3 h-3 mr-1"/> {meeting.venue}
                            </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                            <div className="flex items-center">
                                <Calendar className="w-3 h-3 mr-2 text-blue-500"/>
                                {meeting.date}
                            </div>
                        </td>
                        <td className="px-6 py-4 text-right text-gray-600 whitespace-nowrap">
                            <div className="flex items-center justify-end">
                                <Clock className="w-3 h-3 mr-2 text-green-500"/>
                                {meeting.time}
                            </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-gray-50 p-3 text-center border-t border-gray-200">
                 <a href="#" className="text-blue-600 text-xs font-bold hover:underline">View Full Calendar</a>
              </div>
            </section>

            {/* ================= MEETING RESOLUTIONS ================= */}
            <section className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden flex flex-col h-full">
               <div className="bg-green-700 p-4 flex items-center justify-between">
                 <div className="flex items-center text-white">
                    <FileText className="w-5 h-5 mr-3" />
                    <h2 className="text-lg font-bold">
                        {t.meetingResolutions}
                    </h2>
                 </div>
              </div>

              <div className="p-6 space-y-4 flex-grow bg-slate-50">
                {t.resolutions.map((resolution, index) => (
                  <div
                    key={index}
                    className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 hover:border-green-400 transition-colors group"
                  >
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-green-700 transition-colors">
                            {resolution.title}
                            </h3>
                            <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                            {resolution.desc}
                            </p>
                        </div>
                        <div className="bg-green-50 p-2 rounded text-green-600 shrink-0 ml-4">
                            <FileText className="w-6 h-6" />
                        </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-xs text-gray-400 flex items-center">
                            <CheckCircle className="w-3 h-3 mr-1"/> Approved
                        </span>
                        <a
                        href="#"
                        className="inline-flex items-center text-sm font-semibold text-green-600 hover:text-green-800 transition-colors"
                        >
                        {index === 0 ? t.downloadFullResolutions : t.downloadResolutions}
                        <Download className="w-4 h-4 ml-2" />
                        </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
        </div>

      </div>
    </div>
  );
}

export default Members;