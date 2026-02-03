import React, { useState, useEffect } from 'react';

const AdminSettings = () => {
  const [adminData, setAdminData] = useState({
    username: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    // Get admin info from token
    const token = localStorage.getItem('adminToken');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setAdminData(prev => ({ ...prev, username: payload.username }));
      } catch (error) {
        console.error('Error parsing token:', error);
      }
    }
  }, []);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (adminData.newPassword !== adminData.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }

    if (adminData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters long' });
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('http://localhost:5000/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: adminData.currentPassword,
          newPassword: adminData.newPassword,
        }),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Password changed successfully!' });
        setAdminData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
      } else {
        const data = await response.json();
        setMessage({ type: 'error', text: data.message || 'Failed to change password' });
      }
    } catch (error) {
      console.error('Error changing password:', error);
      setMessage({ type: 'error', text: 'Error changing password' });
    } finally {
      setLoading(false);
    }
  };

  // UI STYLING CONSTANTS
  const cardStyles = {
    card: {
      border: 'none',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      backgroundColor: '#fff',
      overflow: 'hidden',
      height: '100%',
      padding: '20px'
    }
  };

  return (
    <div className="container-fluid px-4 py-3">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0" style={{ color: '#2c3e50' }}>
          <i className="fas fa-cog me-2 text-primary"></i>Settings
        </h3>
      </div>

      {/* Account Information */}
      <div className="row mb-4">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-user-circle me-2 text-secondary"></i>Account Information
              </h5>
            </div>

            <div className="row g-4">
              <div className="col-md-6">
                <div className="p-3 bg-light rounded-3 border">
                  <h6 className="text-primary fw-bold mb-2">Username</h6>
                  <p className="mb-0 text-muted">{adminData.username}</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="p-3 bg-light rounded-3 border">
                  <h6 className="text-success fw-bold mb-2">Role</h6>
                  <p className="mb-0 text-muted">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="row">
        <div className="col-12">
          <div style={cardStyles.card}>
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h5 className="mb-0 fw-bold" style={{ color: '#2c3e50' }}>
                <i className="fas fa-lock me-2 text-secondary"></i>Change Password
              </h5>
            </div>

            {message.text && (
              <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-danger'} mb-4`} role="alert">
                {message.text}
              </div>
            )}

            <form onSubmit={handlePasswordChange}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label small fw-bold">Current Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={adminData.currentPassword}
                    onChange={(e) => setAdminData({ ...adminData, currentPassword: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-bold">New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={adminData.newPassword}
                    onChange={(e) => setAdminData({ ...adminData, newPassword: e.target.value })}
                    required
                    minLength={6}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-bold">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={adminData.confirmPassword}
                    onChange={(e) => setAdminData({ ...adminData, confirmPassword: e.target.value })}
                    required
                    minLength={6}
                  />
                </div>
              </div>
              <div className="d-flex gap-2 mt-4">
                <button type="submit" className="btn admin-btn-primary" disabled={loading}>
                  {loading ? (
                    <><span className="spinner-border spinner-border-sm me-2" role="status"></span>Updating...</>
                  ) : (
                    <><i className="fas fa-save me-2"></i>Change Password</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;