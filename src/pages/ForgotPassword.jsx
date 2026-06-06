import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';

const ForgotPassword = () => {
  const { requestReset } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const validate = () => {
    if (!email) {
      setError("Email address is required.");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    setError('');
    return true;
  };

  const handleTextChange = (val) => {
    setEmail(val);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please enter a valid email.");
      return;
    }

    setIsLoading(true);
    // Simulate server response delay
    setTimeout(() => {
      try {
        requestReset(email);
        toast.success("Reset link sent successfully!");
        setIsSent(true);
        setIsLoading(false);
      } catch (err) {
        toast.error(err.message || "Something went wrong.");
        setError(err.message || "Failed to locate account.");
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 160px)' }}>
      {isLoading && <Loader message="Generating reset token..." />}
      
      <div className="card glass-card p-4 p-md-5 w-100 animate-slide-up" style={{ maxWidth: '480px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-key fs-1 text-primary mb-2" style={{ color: 'var(--accent-color)' }}></i>
          <h2 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Forgot Password</h2>
          <p className="text-muted small">We'll help you securely reset your credentials</p>
        </div>

        {!isSent ? (
          <form onSubmit={handleSubmit} noValidate>
            <p className="text-secondary small mb-4 text-center">
              Enter the email address associated with your student career profile, and we will simulate sending a password reset link.
            </p>

            {/* Email input */}
            <div className="form-floating mb-4">
              <input
                type="email"
                className={`form-control glass-input ${error ? 'is-invalid border-danger' : ''}`}
                id="forgotEmail"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => handleTextChange(e.target.value)}
                aria-invalid={error ? "true" : "false"}
                aria-describedby={error ? "forgot-email-error" : undefined}
              />
              <label htmlFor="forgotEmail">Email Address</label>
              {error && (
                <span id="forgot-email-error" className="validation-error">
                  <i className="bi bi-exclamation-circle-fill"></i> {error}
                </span>
              )}
            </div>

            {/* Submit */}
            <button type="submit" className="w-100 glass-btn-primary mb-3">
              <i className="bi bi-envelope-paper-fill"></i> Send Reset Link
            </button>

            <div className="text-center mt-3">
              <Link to="/login" className="small fw-bold text-decoration-none" style={{ color: 'var(--accent-color)' }}>
                <i className="bi bi-arrow-left"></i> Back to Login
              </Link>
            </div>
          </form>
        ) : (
          <div className="text-center animate-fade-in">
            <div className="alert alert-success d-flex align-items-center gap-2 text-start p-3 border-0 bg-success bg-opacity-10 text-success mb-4 rounded-3">
              <i className="bi bi-check-circle-fill fs-4"></i>
              <div>
                <strong>Simulation Success!</strong> Reset token generated for <code>{email}</code>.
              </div>
            </div>
            <p className="text-secondary small mb-4">
              A secure password reset link has been dispatched. For this mock portal submission, click the button below to update your password immediately.
            </p>
            <Link to="/reset-password" className="w-100 glass-btn-primary mb-3">
              <i className="bi bi-shield-lock-fill"></i> Proceed to Reset Password
            </Link>
            <div className="mt-2">
              <button onClick={() => setIsSent(false)} type="button" className="btn btn-link small text-decoration-none" style={{ color: 'var(--accent-color)' }}>
                Resend Email
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
