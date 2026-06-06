import React from 'react';

const Loader = ({ message = 'Loading portal...' }) => {
  return (
    <div 
      className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center animate-fade-in"
      style={{
        zIndex: 9999,
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(15px)',
        WebkitBackdropFilter: 'blur(15px)'
      }}
    >
      <div className="card glass-card p-4 d-flex flex-column align-items-center border-0 shadow-lg text-center" style={{ maxWidth: '300px' }}>
        <div className="spinner-border text-primary mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <h5 className="mb-0 font-weight-bold" style={{ color: 'var(--text-primary)' }}>{message}</h5>
        <small className="text-muted mt-2">Preparing your workspace</small>
      </div>
    </div>
  );
};

export default Loader;
