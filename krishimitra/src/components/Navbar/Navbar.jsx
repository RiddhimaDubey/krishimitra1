import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, toggleLanguage, t } = useLanguage();
  const { user, logout } = useAuth();

  const isHomePage = location.pathname === '/';

  const menuItems = [
    { path: '/', labelEn: 'Home', labelHi: 'होम' },
    { path: '/upload', labelEn: 'Upload Soil', labelHi: 'मिट्टी अपलोड' },
    { path: '/weather', labelEn: 'Weather', labelHi: 'मौसम' },
    { path: '/fertilizer', labelEn: 'Fertilizer', labelHi: 'उर्वरक' },
    { path: '/roi-calculator', labelEn: 'ROI Calculator', labelHi: 'ROI कैलकुलेटर' },
    { path: '/innovative-farming', labelEn: 'Innovative Farming', labelHi: 'आधुनिक खेती' },
  ];

  useEffect(() => {
    setIsMenuOpen(false);
    setShowUserMenu(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navbarClass = isHomePage
    ? `navbar ${isScrolled ? 'scrolled' : ''}`
    : 'navbar scrolled';

  return (
    <nav className={navbarClass}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <img src="/logo.png" alt="KrishiMitra" className="navbar-logo-img" />
          <span className="navbar-logo-text">KrishiMitra</span>
        </Link>

        <div className="navbar-links">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              {t(item.labelEn, item.labelHi)}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <button className="lang-btn" onClick={toggleLanguage}>
            {language === 'en' ? 'हिंदी' : 'English'}
          </button>
          
          <div className="user-menu-container">
            {(!user) && (
              <>
                <Link to="/login" className="login-btn">Login</Link>
                <Link to="/login" className="signup-btn">Sign Up</Link>
              </>
            )}
            <button 
              className="user-btn" 
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              {user?.picture ? (
                <img src={user.picture} alt={user.name} className="user-avatar-img" />
              ) : (
                <span className="user-avatar">{user?.name?.charAt(0) || 'U'}</span>
              )}
            </button>
            
            {showUserMenu && (
              <div className="user-dropdown">
                <div className="user-info">
                  {user?.picture && (
                    <img src={user.picture} alt={user.name} className="dropdown-avatar" />
                  )}
                  <span className="user-name">{user?.name}</span>
                  <span className="user-email">{user?.email}</span>
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                  {t('Logout', 'लॉगआउट')}
                </button>
              </div>
            )}
          </div>
          
          <button className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className={isMenuOpen ? 'bar open' : 'bar'}></span>
            <span className={isMenuOpen ? 'bar open' : 'bar'}></span>
            <span className={isMenuOpen ? 'bar open' : 'bar'}></span>
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-user-info">
          {user?.picture ? (
            <img src={user.picture} alt={user.name} className="mobile-user-avatar-img" />
          ) : (
            <span className="mobile-user-avatar">{user?.name?.charAt(0) || 'U'}</span>
          )}
          <div>
            <span className="mobile-user-name">{user?.name}</span>
            <span className="mobile-user-email">{user?.email}</span>
          </div>
        </div>
        
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`mobile-link ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            {t(item.labelEn, item.labelHi)}
          </Link>
        ))}
        
        <button className="mobile-logout-btn" onClick={handleLogout}>
          {t('Logout', 'लॉगआउट')}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
