import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <h3 className="footer-logo">KrishiMitra 🌾</h3>
            <p className="footer-desc">
              {t('AI-powered crop recommendations for Indian village panchayats.', 
                 'भारतीय ग्राम पंचायतों के लिए एआई-आधारित फसल सिफारिशें।')}
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4>{t('Quick Links', 'त्वरित लिंक')}</h4>
              <a href="/">{t('Home', 'होम')}</a>
              <a href="/upload">{t('Upload Report', 'रिपोर्ट अपलोड करें')}</a>
              <a href="/Dashboard">{t('Dashboard', 'डैशबोर्ड')}</a>
            </div>

            <div className="footer-col">
              <h4>{t('Contact', 'संपर्क')}</h4>
              <p>📧 support@krishimitra.gov.in</p>
              <p>📞 1800-XXX-XXXX</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{t('Powered by AI for Panchayats ', 'पंचायतों के लिए एआई द्वारा संचालित')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
