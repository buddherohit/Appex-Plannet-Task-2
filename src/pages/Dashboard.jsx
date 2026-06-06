import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate('/login');
  };

  // Safeguard check
  if (!currentUser) return null;

  const stats = [
    { label: "Profile Completion", val: "85%", icon: "bi-person-check-fill", color: "#6366f1" },
    { label: "Applications Sent", val: "14 Sent", icon: "bi-briefcase-fill", color: "#10b981" },
    { label: "Mock Interviews", val: "3 Finished", icon: "bi-mic-fill", color: "#f59e0b" },
    { label: "Career Readiness", val: "820/1000", icon: "bi-graph-up-arrow", color: "#ec4899" }
  ];

  const activities = [
    { id: 1, title: "Submitted application for Frontend Developer Intern", comp: "Stripe Inc.", date: "2 hours ago", icon: "bi-check-circle" },
    { id: 2, title: "Resume reviewed by AI Optimizer tool", comp: "Career Builder", date: "Yesterday", icon: "bi-cpu" },
    { id: 3, title: "Scheduled interview with Engineering Panel", comp: "Uber Technologies", date: "June 10, 2:00 PM", icon: "bi-calendar-event" },
    { id: 4, title: "Added HTML/CSS & React skill credentials", comp: "Self Profile", date: "3 days ago", icon: "bi-patch-check" }
  ];

  return (
    <div className="container py-5 animate-fade-in">
      {/* Header section */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-5">
        <div>
          <h1 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Dashboard Workspace</h1>
          <p className="text-secondary mb-0">Welcome back, <strong style={{ color: 'var(--accent-color)' }}>{currentUser.name}</strong>! Ready to excel today?</p>
        </div>
        <button onClick={handleLogout} className="glass-btn-secondary text-danger d-flex align-items-center gap-2 align-self-start align-self-md-center" type="button">
          <i className="bi bi-box-arrow-right"></i> Logout Session
        </button>
      </div>

      <div className="row g-4">
        {/* Profile Card */}
        <div className="col-lg-4">
          <div className="card glass-card p-4 h-100">
            <h4 className="fw-bold mb-4" style={{ color: 'var(--text-primary)' }}>Student Profile</h4>
            <div className="text-center mb-4">
              <div className="position-relative d-inline-block">
                <div className="rounded-circle d-flex align-items-center justify-content-center border border-primary border-3" style={{ width: '96px', height: '96px', background: 'rgba(99, 102, 241, 0.1)' }}>
                  <i className="bi bi-person-fill text-primary" style={{ fontSize: '3rem', color: 'var(--accent-color)' }}></i>
                </div>
                <span className="position-absolute bottom-0 end-0 bg-success border border-white border-2 rounded-circle p-2" title="Active session status"></span>
              </div>
              <h5 className="fw-bold mt-3 mb-1" style={{ color: 'var(--text-primary)' }}>{currentUser.name}</h5>
              <span className="badge px-3 py-1 rounded-pill mb-2" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-color)' }}>Student Associate</span>
            </div>

            <hr style={{ opacity: 0.15 }} />

            <div className="d-flex flex-column gap-3 mt-3">
              <div className="d-flex align-items-center gap-3">
                <div className="text-secondary"><i className="bi bi-envelope-at fs-5"></i></div>
                <div>
                  <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Registered Email</small>
                  <span className="fw-semibold" style={{ color: 'var(--text-secondary)' }}>{currentUser.email}</span>
                </div>
              </div>
              
              <div className="d-flex align-items-center gap-3">
                <div className="text-secondary"><i className="bi bi-phone fs-5"></i></div>
                <div>
                  <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Mobile Number</small>
                  <span className="fw-semibold" style={{ color: 'var(--text-secondary)' }}>{currentUser.mobile}</span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div className="text-secondary"><i className="bi bi-shield-check fs-5"></i></div>
                <div>
                  <small className="text-muted d-block" style={{ fontSize: '0.8rem' }}>Account Verification</small>
                  <span className="fw-semibold text-success">Verified Student User</span>
                </div>
              </div>
            </div>

            <button className="glass-btn-primary w-100 mt-4" onClick={() => toast.info("Profile editing is a mock feature.")} type="button">
              <i className="bi bi-pencil-square"></i> Edit Profile Information
            </button>
          </div>
        </div>

        {/* Stats and Recent Activity */}
        <div className="col-lg-8">
          <div className="row g-3 mb-4">
            {stats.map((stat, i) => (
              <div className="col-sm-6" key={i}>
                <div className="dashboard-stat-card">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <small className="text-muted d-block mb-1" style={{ fontSize: '0.85rem' }}>{stat.label}</small>
                      <h3 className="fw-bold mb-0" style={{ color: 'var(--text-primary)' }}>{stat.val}</h3>
                    </div>
                    <div className="dashboard-stat-icon" style={{ background: `linear-gradient(135deg, ${stat.color} 0%, rgba(99, 102, 241, 0.5) 100%)` }}>
                      <i className={`bi ${stat.icon}`}></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card glass-card p-4">
            <h4 className="fw-bold mb-4" style={{ color: 'var(--text-primary)' }}>Recent Activities</h4>
            <div className="d-flex flex-column gap-3">
              {activities.map(act => (
                <div className="p-3 rounded-3 d-flex align-items-center justify-content-between gap-3" style={{ background: 'rgba(255,255,255, 0.02)', border: '1px solid var(--card-border)' }} key={act.id}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center text-primary" style={{ width: '40px', height: '40px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-color) !important' }}>
                      <i className={`bi ${act.icon} fs-5`} style={{ color: 'var(--accent-color)' }}></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-semibold" style={{ color: 'var(--text-primary)' }}>{act.title}</h6>
                      <small className="text-muted">{act.comp}</small>
                    </div>
                  </div>
                  <span className="small text-muted text-nowrap">{act.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
