import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Load remembered email
  useEffect(() => {
    const rememberedEmail = localStorage.getItem('remembered_email');
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = "Email field is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password field is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTextChange = (field, val) => {
    if (field === 'email') setEmail(val);
    if (field === 'password') setPassword(val);
    
    // Clear field-specific error in real time
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix form errors.");
      return;
    }

    setIsLoading(true);
    // Simulate server response delay
    setTimeout(() => {
      try {
        login(email, password, rememberMe);
        toast.success("Login Successful!");
        navigate('/dashboard');
      } catch (err) {
        toast.error(err.message || "Invalid Email or Password.");
        setIsLoading(false);
      }
    }, 1200);
  };

  const handleSocialLogin = (provider) => {
    toast.info(`${provider} sign-in is UI-only for this task submission.`);
  };

  return (
    <div className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 160px)' }}>
      {isLoading && <Loader message="Logging you in..." />}
      
      <div className="card glass-card p-4 p-md-5 w-100 animate-slide-up" style={{ maxWidth: '480px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-person-lock fs-1 text-primary mb-2" style={{ color: 'var(--accent-color)' }}></i>
          <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Welcome Back</h2>
          <p className="text-muted small">Access your career portal workspace</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Email input */}
          <div className="form-floating mb-3">
            <input
              type="email"
              className={`form-control glass-input ${errors.email ? 'is-invalid border-danger' : ''}`}
              id="floatingEmail"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => handleTextChange('email', e.target.value)}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            <label htmlFor="floatingEmail">Email Address</label>
            {errors.email && (
              <span id="email-error" className="validation-error">
                <i className="bi bi-exclamation-circle-fill"></i> {errors.email}
              </span>
            )}
          </div>

          {/* Password input */}
          <div className="form-floating mb-3 position-relative">
            <input
              type={showPassword ? 'text' : 'password'}
              className={`form-control glass-input ${errors.password ? 'is-invalid border-danger' : ''}`}
              id="floatingPassword"
              placeholder="Password"
              value={password}
              onChange={(e) => handleTextChange('password', e.target.value)}
              aria-invalid={errors.password ? "true" : "false"}
              aria-describedby={errors.password ? "password-error" : undefined}
              style={{ paddingRight: '50px !important' }}
            />
            <label htmlFor="floatingPassword">Password</label>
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

          {/* Remember me & Forgot Link */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check glass-checkbox">
              <input
                className="form-check-input"
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label className="form-check-label small text-secondary" htmlFor="rememberMe">
                Remember Me
              </label>
            </div>
            <Link to="/forgot-password" className="small fw-semibold text-decoration-none" style={{ color: 'var(--accent-color)' }}>
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button type="submit" className="w-100 glass-btn-primary mb-3">
            <i className="bi bi-box-arrow-in-right"></i> Sign In
          </button>

          <div className="text-center my-3 text-muted position-relative">
            <hr className="my-3" style={{ opacity: 0.15 }} />
            <span className="px-2 position-absolute start-50 translate-middle" style={{ top: '0', fontSize: '0.85rem', background: 'var(--card-bg)', backdropFilter: 'blur(16px)', border: '1px solid var(--card-border)', borderRadius: '20px', color: 'var(--text-muted)' }}>or continue with</span>
          </div>

          {/* Social icons */}
          <div className="row g-2 mb-4">
            <div className="col-6">
              <button type="button" onClick={() => handleSocialLogin('Google')} className="social-btn w-100">
                <i className="bi bi-google text-danger"></i> Google
              </button>
            </div>
            <div className="col-6">
              <button type="button" onClick={() => handleSocialLogin('GitHub')} className="social-btn w-100">
                <i className="bi bi-github"></i> GitHub
              </button>
            </div>
          </div>

          <div className="text-center mt-3">
            <span className="small text-secondary">New to the portal? </span>
            <Link to="/register" className="small fw-bold text-decoration-none" style={{ color: 'var(--accent-color)' }}>
              Create an Account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
