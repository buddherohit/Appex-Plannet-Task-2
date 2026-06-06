import React from 'react';

const Footer = () => {
  return (
    <footer className="footer mt-auto py-4 glass-nav" style={{ borderBottom: 'none', borderTop: '1px solid var(--card-border)' }}>
      <div className="container">
        <div className="row justify-content-between align-items-center text-center">
          <div className="col-md-4 text-md-start mb-3 mb-md-0">
            <span className="fw-bold" style={{ color: 'var(--text-primary)' }}>
              <i className="bi bi-mortarboard-fill text-primary me-2" style={{ color: 'var(--accent-color)' }}></i>
              EduCareerHub
            </span>
            <p className="small mb-0 text-muted mt-1">&copy; {new Date().getFullYear()} Student Career Portal. All rights reserved.</p>
          </div>
          <div className="col-md-4 mb-3 mb-md-0">
            <div className="d-flex justify-content-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="GitHub">
                <i className="bi bi-github"></i>
              </a>
            </div>
          </div>
          <div className="col-md-4 text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3" style={{ fontSize: '0.875rem' }}>
              <a href="#" className="footer-link">Privacy Policy</a>
              <a href="#" className="footer-link">Terms of Service</a>
              <a href="#" className="footer-link">Support</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
