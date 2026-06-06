import React from 'react';

const PasswordStrength = ({ password }) => {
  if (!password) return null;

  const getStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score += 1;
    if (/\d/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    // Length check constraint
    if (pwd.length < 8) {
      return { level: 'Weak', percentage: 25, color: 'var(--strength-weak)', textClass: 'text-danger' };
    }

    if (score <= 1) {
      return { level: 'Weak', percentage: 25, color: 'var(--strength-weak)', textClass: 'text-danger' };
    } else if (score <= 3) {
      return { level: 'Medium', percentage: 60, color: 'var(--strength-medium)', textClass: 'text-warning' };
    } else {
      return { level: 'Strong', percentage: 100, color: 'var(--strength-strong)', textClass: 'text-success' };
    }
  };

  const strength = getStrength(password);

  return (
    <div className="mt-2 animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-1">
        <small className="text-muted" style={{ fontSize: '0.8rem' }}>Password Strength:</small>
        <small className={`fw-bold ${strength.textClass}`} style={{ fontSize: '0.8rem' }}>{strength.level}</small>
      </div>
      <div className="progress strength-bar" style={{ height: '6px' }}>
        <div
          className="progress-bar"
          role="progressbar"
          style={{
            width: `${strength.percentage}%`,
            backgroundColor: strength.color,
            transition: 'width 0.4s ease, background-color 0.4s ease'
          }}
          aria-valuenow={strength.percentage}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
      <ul className="list-unstyled mt-2 mb-0" style={{ fontSize: '0.75rem', opacity: 0.85 }}>
        <li className={password.length >= 8 ? 'text-success' : 'text-muted'}>
          <i className={`bi ${password.length >= 8 ? 'bi-check-circle-fill' : 'bi-circle'} me-1`}></i>
          At least 8 characters
        </li>
        <li className={(/[a-z]/.test(password) && /[A-Z]/.test(password)) ? 'text-success' : 'text-muted'}>
          <i className={`bi ${(/[a-z]/.test(password) && /[A-Z]/.test(password)) ? 'bi-check-circle-fill' : 'bi-circle'} me-1`}></i>
          Uppercase & Lowercase letters
        </li>
        <li className={/\d/.test(password) ? 'text-success' : 'text-muted'}>
          <i className={`bi ${/\d/.test(password) ? 'bi-check-circle-fill' : 'bi-circle'} me-1`}></i>
          At least 1 number
        </li>
        <li className={/[^A-Za-z0-9]/.test(password) ? 'text-success' : 'text-muted'}>
          <i className={`bi ${/[^A-Za-z0-9]/.test(password) ? 'bi-check-circle-fill' : 'bi-circle'} me-1`}></i>
          At least 1 special character
        </li>
      </ul>
    </div>
  );
};

export default PasswordStrength;
