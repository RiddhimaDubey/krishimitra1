import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Footer from '../components/Footer/Footer';
import AIChat from '../components/AIChat/AIChat';
import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const Home = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  const steps = [
    { num: '01', titleEn: 'Upload Report', titleHi: 'रिपोर्ट अपलोड करें', descEn: 'Upload your soil health card in PDF or image format', descHi: 'PDF या छवि में मिट्टी स्वास्थ्य कार्ड अपलोड करें' },
    { num: '02', titleEn: 'AI Analysis', titleHi: 'AI विश्लेषण', descEn: 'Our AI analyzes soil nutrients and local conditions', descHi: 'हमारा AI मिट्टी के पोषक तत्वों का विश्लेषण करता है' },
    { num: '03', titleEn: 'Get Recommendations', titleHi: 'सिफारिशें प्राप्त करें', descEn: 'Receive personalized crop suggestions with tips', descHi: 'व्यक्तिगत फसल सुझाव प्राप्त करें' },
    { num: '04', titleEn: 'Track Progress', titleHi: 'प्रगति देखें', descEn: 'Monitor results and optimize for better yields', descHi: 'परिणामों की निगरानी करें' },
  ];

  const crops = [
    { name: 'Rice', nameHi: 'धान', icon: '🌾' },
    { name: 'Maize', nameHi: 'मक्का', icon: '🌽' },
    { name: 'Chickpea', nameHi: 'चना', icon: '🫘' },
    { name: 'Pigeonpeas', nameHi: 'अरहर', icon: '🫘' },
    { name: 'Kidneybeans', nameHi: 'राजमा', icon: '🫘' },
    { name: 'Mothbeans', nameHi: 'मोठ', icon: '🫘' },
    { name: 'Mungbean', nameHi: 'मूंग', icon: '🫘' },
    { name: 'Blackgram', nameHi: 'उड़द', icon: '🫘' },
    { name: 'Lentil', nameHi: 'मसूर', icon: '🫘' },
    { name: 'Soybean', nameHi: 'सोयाबीन', icon: '🫘' },
    { name: 'Wheat', nameHi: 'गेहूं', icon: '🌾' },
    { name: 'Sugarcane', nameHi: 'गन्ना', icon: '🎋' },
    { name: 'Groundnut', nameHi: 'मूंगफली', icon: '🥜' },
    { name: 'Cotton', nameHi: 'कपास', icon: '🌿' },
    { name: 'Jute', nameHi: 'जूट', icon: '🌾' },
    { name: 'Coconut', nameHi: 'नारियल', icon: '🥥' },
    { name: 'Coffee', nameHi: 'कॉफी', icon: '☕' },
  ];

  const testimonials = [
    { name: 'Ramesh Kumar', village: 'Rampur, UP', textEn: 'KrishiMitra helped increase my wheat yield by 30%.', textHi: 'कृषिमित्र ने मेरी गेहूं की पैदावार 30% बढ़ाई।' },
    { name: 'Sunita Devi', village: 'Bihar Sharif', textEn: 'Easy to use and very helpful for my soil type.', textHi: 'उपयोग में आसान और बहुत उपयोगी।' },
    { name: 'Mohan Singh', village: 'Jhansi, MP', textEn: 'The AI analysis saved me from planting wrong crops.', textHi: 'एआई विश्लेषण ने गलत फसल लगाने से बचाया।' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home">
      <Navbar />
      <Hero />

      <section className="section steps">
        <div className="container">
          <h2 className="title">{t('How It Works', 'यह कैसे काम करता है')}</h2>
          <div className="steps-grid">
            {steps.map((step, i) => (
              <div key={i} className="step-card">
                <span className="step-num">{step.num}</span>
                <h3>{t(step.titleEn, step.titleHi)}</h3>
                <p>{t(step.descEn, step.descHi)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wave wave-steps-crops">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,0 C480,100 960,20 1440,100 L1440,120 L0,120 Z" fill="#f0fdf0"/>
        </svg>
      </div>

      <section className="section crops">
        <div className="container">
          <h2 className="title">{t('Supported Crops', 'समर्थित फसलें')}</h2>
          <div className="crops-grid">
            {crops.map((crop, i) => (
              <div key={i} className="crop-item">
                <span className="crop-icon">{crop.icon}</span>
                <span className="crop-name">{t(crop.name, crop.nameHi)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wave wave-crops-about">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,0 C480,100 960,20 1440,100 L1440,120 L0,120 Z" fill="#fff"/>
        </svg>
      </div>

      <section className="section about">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2 className="title-left">{t('Why KrishiMitra?', 'क्यों कृषिमित्र?')}</h2>
              <p>{t('Designed for Indian village panchayats, combining traditional farming with modern AI.', 'भारतीय ग्राम पंचायतों के लिए डिज़ाइन किया गया, पारंपरिक खेती को आधुनिक AI से जोड़ता है।')}</p>
              <ul className="features-list">
                <li><span>✓</span> {t('All major Indian crops', 'सभी प्रमुख फसलें')}</li>
                <li><span>✓</span> {t('Local weather data', 'स्थानीय मौसम डेटा')}</li>
                <li><span>✓</span> {t('Works offline', 'ऑफ़लाइन काम करता है')}</li>
                <li><span>✓</span> {t('Hindi & English', 'हिंदी और अंग्रेजी')}</li>
              </ul>
              <Link to="/upload" className="btn-start">{t('Get Started', 'शुरू करें')} →</Link>
            </div>
            <div className="about-img">
              <img src="/farm.jpg" alt="Farm" />
            </div>
          </div>
        </div>
      </section>

      <div className="wave wave-about-testimonials">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,0 C480,100 960,20 1440,100 L1440,120 L0,120 Z" fill="#f0fdf0"/>
        </svg>
      </div>

      <section className="section testimonials">
        <div className="container">
          <h2 className="title">{t('What Farmers Say', 'किसानों की राय')}</h2>
          <div className="testimonial-box">
            <p className="quote">"{t(testimonials[currentSlide].textEn, testimonials[currentSlide].textHi)}"</p>
            <div className="author">
              <span className="avatar">👨‍🌾</span>
              <div>
                <span className="name">{testimonials[currentSlide].name}</span>
                <span className="village">{testimonials[currentSlide].village}</span>
              </div>
            </div>
            <div className="dots">
              {testimonials.map((_, i) => (
                <span key={i} className={i === currentSlide ? 'dot active' : 'dot'} onClick={() => setCurrentSlide(i)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section cta">
        <div className="wave wave-top">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,120 C480,0 960,120 1440,0 L1440,0 L0,0 Z" fill="#f0fdf0"/>
          </svg>
        </div>
        <div className="container">
          <h2>{t('Ready to Improve Your Yield?', 'पैदावार बढ़ाने के लिए तैयार?')}</h2>
          <p>{t('Join thousands of farmers', 'हजारों किसानों से जुड़ें')}</p>
          <div className="cta-buttons">
            <Link to="/upload" className="btn-cta">{t('Upload Soil Report', 'मिट्टी रिपोर्ट अपलोड करें')}</Link>
            <Link to="/roi-calculator" className="btn-cta-secondary">{t('Calculate ROI', 'ROI गणना करें')}</Link>
          </div>
        </div>
      </section>

      <Footer />
      <AIChat />
    </div>
  );
};

export default Home;
