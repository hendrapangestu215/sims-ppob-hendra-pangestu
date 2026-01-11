import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import { loginValidationSchema } from '../utils/validation';
import { login } from '../store/slices/authSlice';
import { toast } from 'react-toastify';
import './Login.css';

// Import assets
import Logo from '../assets/Website Assets/Logo.png';
import IllustrationImage from '../assets/Website Assets/Illustrasi Login.png';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);
  
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await dispatch(login({
        email: values.email,
        password: values.password,
      })).unwrap();

      toast.success('Login berhasil!');
      navigate('/');
    } catch (err) {
      toast.error(err?.message || 'Login gagal. Silakan cek email dan password Anda');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-form-wrapper">
          <div className="login-header">
            <div className="logo-section">
              <img src={Logo} alt="SIMS PPOB Logo" className="logo" />
              <span className="logo-text">SIMS PPOB</span>
            </div>
            <h1 className="login-title">Masuk atau buat akun untuk memulai</h1>
          </div>

          <Formik
            initialValues={{
              email: '',
              password: '',
            }}
            validationSchema={loginValidationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form className="login-form">
                <div className="form-group">
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    </span>
                    <Field
                      type="email"
                      name="email"
                      placeholder="masukkan email anda"
                      className={`form-input ${errors.email && touched.email ? 'error' : ''}`}
                    />
                  </div>
                  {errors.email && touched.email && (
                    <span className="error-message">{errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                    </span>
                    <Field
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      placeholder="masukkan password"
                      className={`form-input ${errors.password && touched.password ? 'error' : ''}`}
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                          <line x1="1" y1="1" x2="23" y2="23"/>
                        </svg>
                      )}
                    </button>
                  </div>
                  {errors.password && touched.password && (
                    <span className="error-message">{errors.password}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="login-button"
                  disabled={isSubmitting || loading}
                >
                  {isSubmitting || loading ? 'Memproses...' : 'Masuk'}
                </button>

                <p className="register-link">
                  belum punya akun? registrasi{' '}
                  <Link to="/register" className="link">
                    di sini
                  </Link>
                </p>
              </Form>
            )}
          </Formik>
        </div>
      </div>

      <div className="login-right">
        <img src={IllustrationImage} alt="Illustration" className="illustration" />
      </div>
    </div>
  );
};

export default Login;
