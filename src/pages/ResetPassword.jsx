import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import PasswordStrength from '../components/PasswordStrength';

const ResetPassword = () => {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [targetEmail, setTargetEmail] = useState('');

  useEffect(() => {
    const email = localStorage.getItem('reset_email_target');
    if (email) {
      setTargetEmail(email);
    }
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!password) {
      newErrors.password = "New password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTextChange = (field, val) => {
    if (field === 'password') setPassword(val);
    if (field === 'confirmPassword') setConfirmPassword(val);

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please resolve the validation issues.");
      return;
    }

    setIsLoading(true);
    // Simulate server response delay
    setTimeout(() => {
      try {
        resetPassword(password);
        toast.success("Password Updated successfully!");
        navigate('/login');
      } catch (err) {
        toast.error(err.message || "Failed to update password.");
        setIsLoading(false);
      }
    }, 1500);
  };

  if (!targetEmail) {
    return (
      <div className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 160px)' }}>
        <div className="card glass-card p-4 p-md-5 w-100 text-center animate-slide-up" style={{ maxWidth: '480px' }}>
          <i className="bi bi-exclamation-triangle-fill fs-1 text-warning mb-3"></i>
          <h3 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>Session Invalid</h3>
          <p className="text-secondary small mb-4">
            For security reasons, you cannot access this reset form directly without verification. Please request a new password recovery link.
          </p>
          <Link to="/forgot-password" className="w-100 glass-btn-primary">
            Request Password Reset
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 160px)' }}>
      {isLoading && <Loader message="Updating credentials..." />}
      
      <div className="card glass-card p-4 p-md-5 w-100 animate-slide-up" style={{ maxWidth: '480px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-shield-lock fs-1 text-primary mb-2" style={{ color: 'var(--accent-color)' }}></i>
          <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Reset Password</h2>
          <p className="text-muted small">Update credentials for <code>{targetEmail}</code></p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* New Password */}
          <div className="form-floating mb-3 position-relative">
            <input
              type={showPassword ? 'text' : 'password'}
              className={`form-control glass-input ${errors.password ? 'is-invalid border-danger' : ''}`}
              id="resetPassword"
              placeholder="New Password"
              value={password}
              onChange={(e) => handleTextChange('password', e.target.value)}
              aria-invalid={errors.password ? "true" : "false"}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
            <label htmlFor="resetPassword">New Password</label>
            <button
              type="button"
              className="btn btn-link position-absolute end-0 top-50 translate-middle-y me-3 text-secondary p-0"
              onClick={() => setShowPassword(!showPassword)}
              style={{ zIndex: 10, border: 'none', background: 'transparent' }}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <i className="bi bi-eye-slash-fill fs-5"></i> : <i className="bi bi-eye-fill fs-5"></i>}
            </button>
            {errors.password && (
              <span id="password-error" className="validation-error">
                <i className="bi bi-exclamation-circle-fill"></i> {errors.password}
              </span>
            )}
          </div>

          {/* Password Strength */}
          <PasswordStrength password={password} />

          {/* Confirm Password */}
          <div className="form-floating mb-4 mt-3 position-relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              className={`form-control glass-input ${errors.confirmPassword ? 'is-invalid border-danger' : ''}`}
              id="resetConfirmPassword"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => handleTextChange('confirmPassword', e.target.value)}
              aria-invalid={errors.confirmPassword ? "true" : "false"}
              aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
            />
            <label htmlFor="resetConfirmPassword">Confirm Password</label>
            <button
              type="button"
              className="btn btn-link position-absolute end-0 top-50 translate-middle-y me-3 text-secondary p-0"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{ zIndex: 10, border: 'none', background: 'transparent' }}
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            >
              {showConfirmPassword ? <i className="bi bi-eye-slash-fill fs-5"></i> : <i className="bi bi-eye-fill fs-5"></i>}
            </button>
            {errors.confirmPassword && (
              <span id="confirm-error" className="validation-error">
                <i className="bi bi-exclamation-circle-fill"></i> {errors.confirmPassword}
              </span>
            )}
          </div>

          {/* Submit */}
          <button type="submit" className="w-100 glass-btn-primary mb-3">
            <i className="bi bi-patch-check-fill"></i> Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
