import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import PasswordStrength from '../components/PasswordStrength';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    terms: false
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    if (!formData.email) {
      newErrors.email = "Email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.mobile) {
      newErrors.mobile = "Mobile number is required.";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!formData.terms) {
      newErrors.terms = "You must agree to the Terms & Conditions.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTextChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
    
    // Clear errors in real-time
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleCheckChange = (field, checked) => {
    setFormData(prev => ({ ...prev, [field]: checked }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please correct the validation errors.");
      return;
    }

    setIsLoading(true);
    // Simulate server response delay
    setTimeout(() => {
      try {
        register({
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          password: formData.password
        });
        toast.success("Registration Successful!");
        navigate('/login');
      } catch (err) {
        toast.error(err.message || "Failed to create account.");
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 160px)' }}>
      {isLoading && <Loader message="Creating your career account..." />}
      
      <div className="card glass-card p-4 p-md-5 w-100 animate-slide-up" style={{ maxWidth: '540px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-person-badge fs-1 text-primary mb-2" style={{ color: 'var(--accent-color)' }}></i>
          <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Student Registration</h2>
          <p className="text-muted small">Begin your professional career journey</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="form-floating mb-3">
            <input
              type="text"
              className={`form-control glass-input ${errors.name ? 'is-invalid border-danger' : ''}`}
              id="regName"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => handleTextChange('name', e.target.value)}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            <label htmlFor="regName">Full Name</label>
            {errors.name && (
              <span id="name-error" className="validation-error">
                <i className="bi bi-exclamation-circle-fill"></i> {errors.name}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="form-floating mb-3">
            <input
              type="email"
              className={`form-control glass-input ${errors.email ? 'is-invalid border-danger' : ''}`}
              id="regEmail"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => handleTextChange('email', e.target.value)}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            <label htmlFor="regEmail">Email Address</label>
            {errors.email && (
              <span id="email-error" className="validation-error">
                <i className="bi bi-exclamation-circle-fill"></i> {errors.email}
              </span>
            )}
          </div>

          {/* Mobile Number */}
          <div className="form-floating mb-3">
            <input
              type="tel"
              className={`form-control glass-input ${errors.mobile ? 'is-invalid border-danger' : ''}`}
              id="regMobile"
              placeholder="9876543210"
              value={formData.mobile}
              onChange={(e) => handleTextChange('mobile', e.target.value)}
              aria-invalid={errors.mobile ? "true" : "false"}
              aria-describedby={errors.mobile ? "mobile-error" : undefined}
            />
            <label htmlFor="regMobile">Mobile Number (10 digits)</label>
            {errors.mobile && (
              <span id="mobile-error" className="validation-error">
                <i className="bi bi-exclamation-circle-fill"></i> {errors.mobile}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="form-floating mb-3 position-relative">
            <input
              type={showPassword ? 'text' : 'password'}
              className={`form-control glass-input ${errors.password ? 'is-invalid border-danger' : ''}`}
              id="regPassword"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => handleTextChange('password', e.target.value)}
              aria-invalid={errors.password ? "true" : "false"}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
            <label htmlFor="regPassword">Password</label>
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

          {/* Password Strength Widget */}
          <PasswordStrength password={formData.password} />

          {/* Confirm Password */}
          <div className="form-floating mb-3 mt-3 position-relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              className={`form-control glass-input ${errors.confirmPassword ? 'is-invalid border-danger' : ''}`}
              id="regConfirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => handleTextChange('confirmPassword', e.target.value)}
              aria-invalid={errors.confirmPassword ? "true" : "false"}
              aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
            />
            <label htmlFor="regConfirmPassword">Confirm Password</label>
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

          {/* Terms & Conditions Checkbox */}
          <div className="mb-4">
            <div className="form-check glass-checkbox">
              <input
                className="form-check-input"
                type="checkbox"
                id="regTerms"
                checked={formData.terms}
                onChange={(e) => handleCheckChange('terms', e.target.checked)}
              />
              <label className="form-check-label small text-secondary" style={{ cursor: 'pointer' }} htmlFor="regTerms">
                I agree to the <a href="#" onClick={(e) => { e.preventDefault(); toast.info("Terms & Conditions viewed!"); }} className="text-decoration-none fw-semibold" style={{ color: 'var(--accent-color)' }}>Terms & Conditions</a> and Privacy Policy.
              </label>
            </div>
            {errors.terms && (
              <span className="validation-error mt-1">
                <i className="bi bi-exclamation-circle-fill"></i> {errors.terms}
              </span>
            )}
          </div>

          {/* Submit */}
          <button type="submit" className="w-100 glass-btn-primary mb-3">
            <i className="bi bi-person-plus-fill"></i> Complete Registration
          </button>

          <div className="text-center mt-3">
            <span className="small text-secondary">Already have an account? </span>
            <Link to="/login" className="small fw-bold text-decoration-none" style={{ color: 'var(--accent-color)' }}>
              Sign In Instead
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
