import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import './Hero.css';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          {t('AI-Powered Crop Recommendations', 'एआई आधारित फसल सिफारिशें')}
        </h1>
        
        <p className="hero-subtitle">
          {t(
            'Upload your soil health card and get personalized crop recommendations based on soil analysis, weather patterns, and market data.',
            'अपना मिट्टी स्वास्थ्य कार्ड अपलोड करें और मिट्टी विश्लेषण, मौसम पैटर्न और बाजार डेटा के आधार पर फसल सिफारिशें प्राप्त करें।'
          )}
        </p>

        <div className="hero-buttons">
          <Link to="/upload" className="btn-primary">
            📤 {t('Upload Soil Report', 'मिट्टी रिपोर्ट अपलोड करें')}
          </Link>
          <Link to="/dashboard" className="btn-secondary">
            📊 {t('View Dashboard', 'डैशबोर्ड देखें')}
          </Link>
        </div>
      </div>

      <div className="hero-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,64 C480,120 960,0 1440,64 L1440,120 L0,120 Z" fill="#ffffff"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
