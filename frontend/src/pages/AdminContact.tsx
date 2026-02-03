import React, { useState, useEffect } from 'react';

const AdminContact = () => {
  const [contactData, setContactData] = useState({
    heroTitle: 'Contact Us',
    heroSubtitle: 'Get in touch with us',
    formTitle: 'Send Us a Message',
    formDescription: 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
    contactInfoTitle: 'Contact Information',
    addressTitle: 'Address',
    addressText: 'Gram Panchayat Tandgaon, District XYZ, Maharashtra',
    phoneTitle: 'Phone',
    phoneText: '+91 12345 67890',
    emailTitle: 'Email',
    emailText: 'info@tandgaon-grampanchayat.com',
    officeHoursTitle: 'Office Hours',
    officeHoursText: 'Monday to Friday: 9:00 AM - 5:00 PM',
  });
  const [messages, setMessages] = useState<any[]>([]);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch contact data and messages
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    const fetchData = async () => {
      try {
        const [contactRes, messagesRes] = await Promise.all([
          fetch('http://localhost:5000/api/contact'),
          fetch('http://localhost:5000/api/contact/messages', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
        ]);
        if (contactRes.ok) {
          const contact = await contactRes.json();
          setContactData(contact);
        }
        if (messagesRes.ok) {
          const msgs = await messagesRes.json();
          setMessages(msgs);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  // Handle contact submit
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        alert('You must be logged in as admin to update content. Please login first.');
        setLoading(false);
        return;
      }
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(contactData),
      });
      if (response.ok) {
        alert('Contact information updated successfully!');
        setIsEditingContact(false);
      } else {
        const text = await response.text();
        if (text === '"Invalid token"') {
          alert('Token expired. Please login again.');
        } else {
          alert('Failed to update contact information');
        }
      }
    } catch (error) {
      console.error('Error updating contact:', error);
      alert('Error updating contact information');
    } finally {
      setLoading(false);
    }
  };

  // Mark message as read
  const markAsRead = async (id: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:5000/api/contact/messages/${id}/read`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        setMessages(prev => prev.map(msg => msg._id === id ? { ...msg, isRead: true } : msg));
      }
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  // Delete message
  const deleteMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`http://localhost:5000/api/contact/messages/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        setMessages(prev => prev.filter(msg => msg._id !== id));
        alert('Message deleted successfully!');
      }
    } catch (error) {
      console.error('Error deleting message:', error);
      alert('Error deleting message');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-1">Contact Management</h1>
            <p className="text-green-100">Manage contact information and user messages</p>
          </div>
        </div>
      </div>

      {/* Contact Information Management */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Contact Information
            </h2>
            <button
              type="button"
              className={`px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
                isEditingContact
                  ? 'bg-white/20 text-white hover:bg-white/30'
                  : 'bg-white text-green-700 hover:bg-green-50'
              }`}
              onClick={() => setIsEditingContact(!isEditingContact)}
            >
              {isEditingContact ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Cancel
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Info
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-6">
          {!isEditingContact ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                <h3 className="text-green-700 font-bold mb-1">Hero Title</h3>
                <p className="text-gray-600 text-sm">{contactData.heroTitle}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                <h3 className="text-green-700 font-bold mb-1">Hero Subtitle</h3>
                <p className="text-gray-600 text-sm">{contactData.heroSubtitle}</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="text-blue-700 font-bold mb-1">Form Title</h3>
                <p className="text-gray-600 text-sm">{contactData.formTitle}</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                <h3 className="text-orange-700 font-bold mb-1">Form Description</h3>
                <p className="text-gray-600 text-sm">{contactData.formDescription}</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                <h3 className="text-purple-700 font-bold mb-1">Address</h3>
                <p className="text-gray-600 text-sm">{contactData.addressText}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                <h3 className="text-green-700 font-bold mb-1">Phone</h3>
                <p className="text-gray-600 text-sm">{contactData.phoneText}</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="text-blue-700 font-bold mb-1">Email</h3>
                <p className="text-gray-600 text-sm">{contactData.emailText}</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                <h3 className="text-orange-700 font-bold mb-1">Office Hours</h3>
                <p className="text-gray-600 text-sm">{contactData.officeHoursText}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Hero Title</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    value={contactData.heroTitle}
                    onChange={(e) => setContactData(prev => ({ ...prev, heroTitle: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Hero Subtitle</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    value={contactData.heroSubtitle}
                    onChange={(e) => setContactData(prev => ({ ...prev, heroSubtitle: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Form Title</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    value={contactData.formTitle}
                    onChange={(e) => setContactData(prev => ({ ...prev, formTitle: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Form Description</label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    rows="1"
                    value={contactData.formDescription}
                    onChange={(e) => setContactData(prev => ({ ...prev, formDescription: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
                    rows="2"
                    value={contactData.addressText}
                    onChange={(e) => setContactData(prev => ({ ...prev, addressText: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    value={contactData.phoneText}
                    onChange={(e) => setContactData(prev => ({ ...prev, phoneText: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    value={contactData.emailText}
                    onChange={(e) => setContactData(prev => ({ ...prev, emailText: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Office Hours</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    value={contactData.officeHoursText}
                    onChange={(e) => setContactData(prev => ({ ...prev, officeHoursText: e.target.value }))}
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button type="submit" className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg flex items-center gap-2" disabled={loading}>
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Updating...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Update Contact Info
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-colors flex items-center gap-2"
                  onClick={() => setIsEditingContact(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* User Messages Management */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            User Messages ({messages.length})
          </h2>
        </div>

        <div className="p-6">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p className="text-gray-500 font-medium">No messages yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg._id} className={`p-4 rounded-xl border transition-all ${msg.isRead ? 'bg-gray-50 border-gray-200' : 'bg-white border-green-300 shadow-sm'}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">
                        {msg.name} <span className="text-gray-500 font-normal text-sm">({msg.email})</span>
                        {!msg.isRead && <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full ml-2">New</span>}
                      </h3>
                      <p className="font-semibold text-gray-600 text-sm">{msg.subject}</p>
                    </div>
                    <div className="flex gap-2">
                      {!msg.isRead && (
                        <button
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          onClick={() => markAsRead(msg._id)}
                          title="Mark as Read"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </button>
                      )}
                      <button
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        onClick={() => deleteMessage(msg._id)}
                        title="Delete Message"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border-t border-gray-100">
                    <p className="text-gray-800 mb-3">{msg.message}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      {msg.phone && (
                        <small className="text-gray-500 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2v3a2 2 0 110 4v3a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2zm12 0V5a2 2 0 012-2v3a2 2 0 110 4v3a2 2 0 01-2 2h-2a2 2 0 01-2-2V8a2 2 0 012-2z" />
                          </svg>
                          {msg.phone}
                        </small>
                      )}
                      <small className="text-gray-500 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {new Date(msg.createdAt).toLocaleString()}
                      </small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminContact;
