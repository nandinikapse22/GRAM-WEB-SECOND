import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Message {
  name: string;
  email: string;
  message: string;
  createdAt: string;
  isRead?: boolean;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    schemes: 0,
    notices: 0,
    gallery: 0,
    messages: 0,
    unreadMessages: 0
  });
  const [recentMessages, setRecentMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [adminUser, setAdminUser] = useState<any>(null);

  // Decode JWT token to get admin user info
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      try {
        // Decode JWT token (base64 decode)
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64));
        const decoded = JSON.parse(jsonPayload);
        setAdminUser(decoded);
      } catch (error) {
        console.error('Error decoding token:', error);
        setAdminUser(null);
      }
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      setLoading(false);
      return; // Don't fetch if not authenticated
    }

    const fetchStats = async () => {
      try {
        // Fetch schemes count
        const schemesRes = await fetch('http://localhost:5000/api/schemes', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (schemesRes.ok) {
          const schemes = await schemesRes.json();
          setStats(prev => ({ ...prev, schemes: schemes.length }));
        }

        // Fetch notices count
        const noticesRes = await fetch('http://localhost:5000/api/notices', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (noticesRes.ok) {
          const notices = await noticesRes.json();
          setStats(prev => ({ ...prev, notices: notices.length }));
        }

        // Fetch gallery count
        const galleryRes = await fetch('http://localhost:5000/api/gallery', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (galleryRes.ok) {
          const gallery = await galleryRes.json();
          setStats(prev => ({ ...prev, gallery: gallery.length }));
        }

        // Fetch recent messages
        const messagesRes = await fetch('http://localhost:5000/api/contact/messages', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (messagesRes.ok) {
          const messages = await messagesRes.json();
          const unread = messages.filter((msg: any) => !msg.isRead).length;
          setStats(prev => ({ 
            ...prev, 
            messages: messages.length,
            unreadMessages: unread
          }));
          setRecentMessages(messages.slice(0, 5)); // Show last 5 messages
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Schemes',
      count: stats.schemes,
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
      color: 'green',
      link: '/admin/schemes',
      description: 'Manage government schemes'
    },
    {
      title: 'Notices',
      count: stats.notices,
      icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z',
      color: 'orange',
      link: '/admin/notices',
      description: 'Post and manage notices'
    },
    {
      title: 'Gallery',
      count: stats.gallery,
      icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
      color: 'blue',
      link: '/admin/gallery',
      description: 'Upload and manage images'
    },
    {
      title: 'Messages',
      count: stats.messages,
      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      color: 'pink',
      link: '/admin/contact',
      description: 'View contact messages',
      badge: stats.unreadMessages > 0 ? stats.unreadMessages : undefined
    }
  ];

  const colorClasses = {
    green: {
      bg: 'from-green-50 to-green-100',
      icon: 'bg-green-500',
      text: 'text-green-700',
      border: 'border-green-200'
    },
    orange: {
      bg: 'from-orange-50 to-orange-100',
      icon: 'bg-orange-500',
      text: 'text-orange-700',
      border: 'border-orange-200'
    },
    blue: {
      bg: 'from-blue-50 to-blue-100',
      icon: 'bg-blue-500',
      text: 'text-blue-700',
      border: 'border-blue-200'
    },
    pink: {
      bg: 'from-pink-50 to-pink-100',
      icon: 'bg-pink-500',
      text: 'text-pink-700',
      border: 'border-pink-200'
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Welcome to Admin Dashboard</h1>
        <p className="text-green-100">Manage your Gram Panchayat content efficiently</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const colors = colorClasses[card.color as keyof typeof colorClasses];
          return (
            <Link
              key={index}
              to={card.link}
              className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-gray-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 ${colors.icon} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.icon} />
                  </svg>
                </div>
                {card.badge && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {card.badge} new
                  </span>
                )}
              </div>
              <h3 className={`text-3xl font-bold ${colors.text} mb-1`}>{card.count}</h3>
              <p className="text-gray-600 font-medium mb-1">{card.title}</p>
              <p className="text-sm text-gray-500">{card.description}</p>
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Messages */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              Recent Messages
            </h2>
          </div>
          <div className="p-6">
            {recentMessages.length > 0 ? (
              <div className="space-y-4">
                {recentMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border transition-all duration-200 ${
                      msg.isRead 
                        ? 'bg-gray-50 border-gray-200' 
                        : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          msg.isRead ? 'bg-gray-200' : 'bg-blue-500'
                        }`}>
                          <span className={`font-semibold ${
                            msg.isRead ? 'text-gray-600' : 'text-white'
                          }`}>
                            {msg.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">{msg.name}</h4>
                          <p className="text-sm text-gray-500">{msg.email}</p>
                        </div>
                      </div>
                      {!msg.isRead && (
                        <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">New</span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">{msg.message}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(msg.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p className="text-gray-500">No messages yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Quick Stats
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-700">Total Schemes</span>
              </div>
              <span className="text-2xl font-bold text-green-600">{stats.schemes}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-700">Total Notices</span>
              </div>
              <span className="text-2xl font-bold text-orange-600">{stats.notices}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-700">Gallery Items</span>
              </div>
              <span className="text-2xl font-bold text-blue-600">{stats.gallery}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-pink-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-700">Messages</span>
              </div>
              <span className="text-2xl font-bold text-pink-600">{stats.messages}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
