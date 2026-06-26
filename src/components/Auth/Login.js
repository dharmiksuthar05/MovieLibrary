import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../../redux/actions/authActions';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [validationError, setValidationError] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setValidationError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (isRegister) {
      if (!formData.name.trim()) {
        setValidationError('Name is required');
        return;
      }
      if (formData.password.length < 6) {
        setValidationError('Password must be at least 6 characters');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setValidationError('Passwords do not match');
        return;
      }
      dispatch(register(formData.name, formData.email, formData.password));
    } else {
      dispatch(login(formData.email, formData.password));
    }
  };

  // Redirect on successful auth
  const { isAuthenticated } = useSelector((state) => state.auth);
  if (isAuthenticated) {
    navigate('/');
    return null;
  }

  return (
    <div className="auth-page" id="auth-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="auth-card">
              <div className="auth-header text-center mb-4">
                <div className="auth-icon mb-3">🎬</div>
                <h2 className="auth-title">
                  {isRegister ? 'Create Account' : 'Welcome Back'}
                </h2>
                <p className="auth-subtitle">
                  {isRegister
                    ? 'Join Movie Library today'
                    : 'Sign in to your account'}
                </p>
              </div>

              {/* Demo credentials hint */}
              {!isRegister && (
                <div className="alert alert-info alert-demo mb-3" id="demo-credentials">
                  <i className="bi bi-info-circle me-2"></i>
                  <strong>Demo:</strong> demo@movie.com / demo123
                </div>
              )}

              {/* Error messages */}
              {(error || validationError) && (
                <div className="alert alert-danger" id="auth-error">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {validationError || error}
                </div>
              )}

              <form onSubmit={handleSubmit} id="auth-form">
                {isRegister && (
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-person me-1"></i>Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      id="input-name"
                    />
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label">
                    <i className="bi bi-envelope me-1"></i>Email
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    id="input-email"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    <i className="bi bi-lock me-1"></i>Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    id="input-password"
                  />
                </div>

                {isRegister && (
                  <div className="mb-3">
                    <label className="form-label">
                      <i className="bi bi-lock me-1"></i>Confirm Password
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      required
                      id="input-confirm-password"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 btn-auth-submit"
                  disabled={loading}
                  id="btn-submit"
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      {isRegister ? 'Creating Account...' : 'Signing In...'}
                    </>
                  ) : (
                    <>
                      <i className={`bi ${isRegister ? 'bi-person-plus' : 'bi-box-arrow-in-right'} me-2`}></i>
                      {isRegister ? 'Create Account' : 'Sign In'}
                    </>
                  )}
                </button>
              </form>

              <div className="auth-footer text-center mt-4">
                <p className="text-muted">
                  {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <button
                    className="btn btn-link p-0 auth-toggle"
                    onClick={() => {
                      setIsRegister(!isRegister);
                      setValidationError('');
                    }}
                    id="btn-toggle-auth"
                  >
                    {isRegister ? 'Sign In' : 'Create Account'}
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
