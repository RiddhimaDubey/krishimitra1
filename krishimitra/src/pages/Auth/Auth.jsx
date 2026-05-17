import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPhoneLogin, setShowPhoneLogin] = useState(false);
  const [phoneLoginMode, setPhoneLoginMode] = useState('login');
  const [otpStep, setOtpStep] = useState('phone');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    village: '',
    phone: '',
    role: 'FARMER',
  });
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const { login, signup } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.expired) {
      setSubmitError(t('Session expired. Please login again.', 'सत्र समाप्त। कृपया फिर से लॉगिन करें।'));
      window.history.replaceState({}, document.title);
    }
  }, [location.state, t]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
    
    // Auto-verify when all 6 digits are entered
    if (newOtp.every(digit => digit !== '') && index === 5) {
      setTimeout(() => handleVerifyOtp(), 100);
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = t('Email is required', 'ईमेल आवश्यक है');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('Invalid email format', 'अमान्य ईमेल प्रारूप');
    }

    if (!formData.password) {
      newErrors.password = t('Password is required', 'पासवर्ड आवश्यक है');
    } else if (formData.password.length < 6) {
      newErrors.password = t('Password must be at least 6 characters', 'पासवर्ड कम से कम 6 अक्षर का होना चाहिए');
    }

    if (!isLogin) {
      if (!formData.name.trim()) {
        newErrors.name = t('Name is required', 'नाम आवश्यक है');
      }
      if (!formData.village.trim()) {
        newErrors.village = t('Village name is required', 'गांव का नाम आवश्यक है');
      }
      if (!formData.phone.trim()) {
        newErrors.phone = t('Phone number is required', 'फोन नंबर आवश्यक है');
      } else if (!/^[0-9]{10}$/.test(formData.phone)) {
        newErrors.phone = t('Invalid phone number', 'अमान्य फोन नंबर');
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePhone = () => {
    const newErrors = {};
    if (phoneLoginMode === 'signup') {
      if (!formData.name.trim()) {
        newErrors.name = t('Name is required', 'नाम आवश्यक है');
      }
      if (!formData.village.trim()) {
        newErrors.village = t('Village name is required', 'गांव का नाम आवश्यक है');
      }
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t('Phone number is required', 'फोन नंबर आवश्यक है');
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = t('Invalid phone number', 'अमान्य फोन नंबर');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setSubmitError('');

    try {
      if (isLogin) {
        await login({
          email: formData.email,
          password: formData.password,
        });
      } else {
        await signup({
          email: formData.email,
          password: formData.password,
          name: formData.name,
          village: formData.village,
          phone: formData.phone,
          role: formData.role,
        });
      }

      navigate('/');
    } catch (error) {
      const fallbackMessage = t('Something went wrong. Please try again.', 'कुछ गलत हो गया। कृपया दोबारा प्रयास करें।');
      setSubmitError(error?.message || fallbackMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    const email = prompt(t('Enter your Google email', 'अपना Google ईमेल दर्ज करें'));
    if (email && /\S+@\S+\.\S+/.test(email)) {
      const userData = {
        id: Date.now(),
        name: email.split('@')[0],
        email: email,
        picture: null,
        village: '',
        phone: '',
      };
      login(userData);
      navigate('/');
    }
  };

  const handleSendOtp = async () => {
    if (!validatePhone()) return;

    setIsLoading(true);
    setSubmitError('');

    try {
      const isSignup = phoneLoginMode === 'signup';
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: formData.phone, isSignup: isSignup.toString() }),
      });
      const data = await res.json();
      
      if (data.success) {
        setOtpStep('otp');
        setResendTimer(30);
        
        // Show OTP for testing - remove in production
        if (data.data) {
          alert(`OTP for testing: ${data.data}`);
        }
        
        const timer = setInterval(() => {
          setResendTimer((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        setSubmitError(data.message || t('Failed to send OTP', 'OTP भेजने में विफल'));
      }
    } catch (error) {
      setSubmitError(t('Something went wrong', 'कुछ गलत हो गया'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setSubmitError(t('Please enter valid OTP', 'कृपया वैध OTP दर्ज करें'));
      return;
    }

    setIsLoading(true);
    setSubmitError('');

    try {
      const isSignup = phoneLoginMode === 'signup';
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          phone: formData.phone, 
          otp: otpValue,
          isSignup: isSignup.toString(),
          name: formData.name,
          village: formData.village,
          role: formData.role
        }),
      });
      const data = await res.json();
      console.log('OTP Verify Response:', data);
      
      if (data.success && data.data) {
        const { token, refreshToken, user } = data.data;
        localStorage.setItem('krishimitra_token', token);
        localStorage.setItem('krishimitra_refresh', refreshToken);
        localStorage.setItem('krishimitra_user', JSON.stringify(user));
        login(user);
        navigate('/');
      } else {
        console.log('OTP verification failed:', data.message);
        setSubmitError(data.message || t('Invalid OTP', 'अमान्य OTP'));
      }
    } catch (error) {
      console.log('OTP verify error:', error);
      setSubmitError(t('Something went wrong', 'कुछ गलत हो गया'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = () => {
    if (resendTimer === 0) {
      handleSendOtp();
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setSubmitError('');
    setFormData({
      name: '',
      email: '',
      password: '',
      village: '',
      phone: '',
      role: 'FARMER',
    });
  };

  const closePhoneLogin = () => {
    setShowPhoneLogin(false);
    setPhoneLoginMode('login');
    setOtpStep('phone');
    setOtp(['', '', '', '', '', '']);
    setErrors({});
    setSubmitError('');
  };

  const togglePhoneMode = () => {
    setPhoneLoginMode(phoneLoginMode === 'login' ? 'signup' : 'login');
    setOtpStep('phone');
    setOtp(['', '', '', '', '', '']);
    setErrors({});
    setSubmitError('');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-brand">
            <img src="/logo.png" alt="KrishiMitra" className="auth-logo" />
            <h1 className="auth-title">KrishiMitra</h1>
            <p className="auth-tagline">
              {t('AI-Powered Crop Recommendations', 'एआई आधारित फसल सिफारिशें')}
            </p>
          </div>
          <div className="auth-features">
            <div className="auth-feature">
              <span className="feature-icon">🌾</span>
              <span>{t('Smart Crop Suggestions', 'स्मार्ट फसल सुझाव')}</span>
            </div>
            <div className="auth-feature">
              <span className="feature-icon">📊</span>
              <span>{t('Soil Analysis', 'मिट्टी विश्लेषण')}</span>
            </div>
            <div className="auth-feature">
              <span className="feature-icon">💰</span>
              <span>{t('ROI Calculator', 'ROI कैलकुलेटर')}</span>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-container">
            {!showPhoneLogin ? (
              <>
                <h2 className="auth-form-title">
                  {isLogin ? t('Welcome Back', 'वापसी पर स्वागत है') : t('Create Account', 'खाता बनाएं')}
                </h2>
                <p className="auth-form-subtitle">
                  {isLogin
                    ? t('Login to continue', 'जारी रखने के लिए लॉगिन करें')
                    : t('Join thousands of farmers', 'हजारों किसानों से जुड़ें')}
                </p>

                <div className="social-login-section">
                  <button type="button" className="google-login-btn" onClick={handleGoogleLogin}>
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    {t('Continue with Google', 'Google से जारी रखें')}
                  </button>
                  
                  <button type="button" className="phone-login-btn" onClick={() => setShowPhoneLogin(true)}>
                    <span>📱</span>
                    {t('Continue with Phone', 'फोन से जारी रखें')}
                  </button>
                </div>

                <div className="auth-divider">
                  <span>{t('or use email', 'या ईमेल का उपयोग करें')}</span>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                  {!isLogin && (
                    <div className="form-group">
                      <label className="form-label">{t('Full Name', 'पूरा नाम')}</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`form-input ${errors.name ? 'error' : ''}`}
                        placeholder={t('Enter your name', 'अपना नाम दर्ज करें')}
                      />
                      {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">{t('Email', 'ईमेल')}</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder={t('Enter your email', 'अपना ईमेल दर्ज करें')}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t('Password', 'पासवर्ड')}</label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`form-input ${errors.password ? 'error' : ''}`}
                      placeholder={t('Enter your password', 'अपना पासवर्ड दर्ज करें')}
                    />
                    {errors.password && <span className="error-text">{errors.password}</span>}
                  </div>

                  {!isLogin && (
                    <>
                      <div className="form-group">
                        <label className="form-label">{t('Village', 'गांव')}</label>
                        <input
                          type="text"
                          name="village"
                          value={formData.village}
                          onChange={handleChange}
                          className={`form-input ${errors.village ? 'error' : ''}`}
                          placeholder={t('Enter your village', 'अपना गांव दर्ज करें')}
                        />
                        {errors.village && <span className="error-text">{errors.village}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label">{t('Phone Number', 'फोन नंबर')}</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`form-input ${errors.phone ? 'error' : ''}`}
                          placeholder={t('Enter 10-digit number', '10 अंकों का नंबर दर्ज करें')}
                        />
                        {errors.phone && <span className="error-text">{errors.phone}</span>}
                      </div>

                      <div className="form-group">
                        <label className="form-label">{t('Role', 'भूमिका')}</label>
                        <select
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          className="form-input"
                        >
                          <option value="FARMER">{t('Farmer', 'किसान')}</option>
                          <option value="PANCHAYAT_OFFICER">{t('Panchayat Officer', 'पंचायत अधिकारी')}</option>
                          <option value="ADMIN">{t('Admin', 'एडमिन')}</option>
                        </select>
                      </div>
                    </>
                  )}

                  {isLogin && (
                    <div className="form-options">
                      <label className="checkbox-label">
                        <input type="checkbox" />
                        <span>{t('Remember me', 'मुझे याद रखें')}</span>
                      </label>
                    </div>
                  )}

                  <button type="submit" className="auth-submit-btn" disabled={isLoading}>
                    {isLoading ? (
                      <span className="spinner"></span>
                    ) : isLogin ? (
                      t('Login', 'लॉगिन')
                    ) : (
                      t('Sign Up', 'साइन अप')
                    )}
                  </button>

                  {submitError && (
                    <p className="form-error-message">
                      {submitError}
                    </p>
                  )}
                </form>

                <p className="auth-switch">
                  {isLogin ? (
                    <>
                      {t("Don't have an account?", 'खाता नहीं है?')}{' '}
                      <button type="button" onClick={toggleMode} className="switch-btn">
                        {t('Sign Up', 'साइन अप')}
                      </button>
                    </>
                  ) : (
                    <>
                      {t('Already have an account?', 'पहले से खाता है?')}{' '}
                      <button type="button" onClick={toggleMode} className="switch-btn">
                        {t('Login', 'लॉगिन')}
                      </button>
                    </>
                  )}
                </p>
              </>
            ) : (
              <div className="phone-login-container">
                <button type="button" className="back-btn" onClick={closePhoneLogin}>
                  ← {t('Back', 'वापस')}
                </button>
                
                <h2 className="auth-form-title">
                  {otpStep === 'phone' 
                    ? (phoneLoginMode === 'signup' ? t('Sign Up with Phone', 'फोन से साइन अप करें') : t('Login with Phone', 'फोन से लॉगिन करें'))
                    : t('Enter OTP', 'OTP दर्ज करें')}
                </h2>
                <p className="auth-form-subtitle">
                  {otpStep === 'phone'
                    ? t('Enter your phone number to continue', 'जारी रखने के लिए अपना फोन नंबर दर्ज करें')
                    : t(`We sent a 6-digit code to +91 ${formData.phone}`, `हमने +91 ${formData.phone} पर 6 अंकों का कोड भेजा है`)}
                </p>

                {otpStep === 'phone' ? (
                  <form className="auth-form" onSubmit={(e) => { e.preventDefault(); handleSendOtp(); }}>
                    {phoneLoginMode === 'signup' && (
                      <>
                        <div className="form-group">
                          <label className="form-label">{t('Full Name', 'पूरा नाम')}</label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`form-input ${errors.name ? 'error' : ''}`}
                            placeholder={t('Enter your name', 'अपना नाम दर्ज करें')}
                          />
                          {errors.name && <span className="error-text">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                          <label className="form-label">{t('Village', 'गांव')}</label>
                          <input
                            type="text"
                            name="village"
                            value={formData.village}
                            onChange={handleChange}
                            className={`form-input ${errors.village ? 'error' : ''}`}
                            placeholder={t('Enter your village', 'अपना गांव दर्ज करें')}
                          />
                          {errors.village && <span className="error-text">{errors.village}</span>}
                        </div>

                        <div className="form-group">
                          <label className="form-label">{t('Role', 'भूमिका')}</label>
                          <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="form-input"
                          >
                            <option value="FARMER">{t('Farmer', 'किसान')}</option>
                            <option value="PANCHAYAT_OFFICER">{t('Panchayat Officer', 'पंचायत अधिकारी')}</option>
                            <option value="ADMIN">{t('Admin', 'एडमिन')}</option>
                          </select>
                        </div>
                      </>
                    )}

                    <div className="form-group">
                      <label className="form-label">{t('Phone Number', 'फोन नंबर')}</label>
                      <div className="phone-input-wrapper">
                        <span className="country-code">+91</span>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`form-input phone-input ${errors.phone ? 'error' : ''}`}
                          placeholder={t('Enter 10-digit number', '10 अंकों का नंबर दर्ज करें')}
                          maxLength={10}
                        />
                      </div>
                      {errors.phone && <span className="error-text">{errors.phone}</span>}
                    </div>

                    <button type="submit" className="auth-submit-btn" disabled={isLoading}>
                      {isLoading ? (
                        <span className="spinner"></span>
                      ) : (
                        t('Send OTP', 'OTP भेजें')
                      )}
                    </button>

                    {submitError && (
                      <p className="form-error-message">
                        {submitError}
                      </p>
                    )}

                    <p className="auth-switch phone-switch">
                      {phoneLoginMode === 'login' ? (
                        <>
                          {t("Don't have an account?", 'खाता नहीं है?')}{' '}
                          <button type="button" onClick={togglePhoneMode} className="switch-btn">
                            {t('Sign Up', 'साइन अप')}
                          </button>
                        </>
                      ) : (
                        <>
                          {t('Already have an account?', 'पहले से खाता है?')}{' '}
                          <button type="button" onClick={togglePhoneMode} className="switch-btn">
                            {t('Login', 'लॉगिन')}
                          </button>
                        </>
                      )}
                    </p>
                  </form>
                ) : (
                  <div className="otp-form">
                    <div className="otp-inputs">
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          id={`otp-${index}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(index, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(index, e)}
                          className="otp-input"
                          autoFocus={index === 0}
                        />
                      ))}
                    </div>

                    <button type="button" className="auth-submit-btn" onClick={handleVerifyOtp} disabled={isLoading}>
                      {isLoading ? (
                        <span className="spinner"></span>
                      ) : (
                        t('Verify & Login', 'सत्यापित करें और लॉगिन करें')
                      )}
                    </button>

                    <div className="resend-section">
                      {resendTimer > 0 ? (
                        <p className="resend-text">
                          {t('Resend OTP in', 'OTP भेजें')} {resendTimer}s
                        </p>
                      ) : (
                        <button type="button" className="resend-btn" onClick={handleResendOtp}>
                          {t('Resend OTP', 'OTP दोबारा भेजें')}
                        </button>
                      )}
                    </div>

                    {submitError && (
                      <p className="form-error-message">
                        {submitError}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
