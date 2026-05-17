import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const dashboardData = JSON.parse(sessionStorage.getItem('dashboardData') || '{}');
  
  useEffect(() => {
    if (!dashboardData.crop) {
      navigate('/upload', { replace: true });
    }
  }, [dashboardData.crop, navigate]);

  const cropInfo = {
    rice: {
      name: 'Rice', nameHi: 'धान', icon: '🌾', iconBg: '#22c55e',
      season: 'Kharif (Monsoon)', seasonHi: 'खरीफ (मानसून)',
      duration: '120-150 days', durationHi: '120-150 दिन',
      water: '200-250 cm', waterHi: '200-250 सेमी',
      temp: '20-35°C', tempHi: '20-35°C',
      soil: 'Heavy clay loams', soilHi: 'भारी चिकनाई दोमट',
      profit: '₹45,000-60,000/acre', profitHi: '₹45,000-60,000/एकड़',
      planting: {
        step1: { en: 'Prepare field by puddling (flooding and plowing)', hi: 'खेत की जुताई करें (जल प्रवाहित करके)' },
        step2: { en: 'Nursery preparation: Sow seeds in raised beds', hi: 'नर्सरी तैयार करें: बीज उठाई बिस्तरों में बोएं' },
        step3: { en: 'Transplant 25-30 day old seedlings at 20x15cm spacing', hi: '25-30 दिन के पौधे 20x15 सेमी दूरी पर रोपें' },
        step4: { en: 'Maintain 5-10cm water level in field', hi: 'खेत में 5-10 सेमी पानी का स्तर बनाए रखें' },
        step5: { en: 'Apply NPK fertilizer: 60:30:30 kg/acre', hi: 'NPK उर्वरक: 60:30:30 किग्रा/एकड़' }
      },
      tips: {
        en: ['Use certified seeds', 'Practice SRI method for higher yield', 'Install drainage system', 'Monitor for pests like stem borer'],
        hi: ['प्रमाणित बीज का उपयोग करें', 'उच्च उपज के लिए SRI विधि अपनाएं', 'जल निकासी प्रणाली स्थापित करें', 'तना छेदक जैसे कीटों की निगरानी करें']
      }
    },
    wheat: {
      name: 'Wheat', nameHi: 'गेहूं', icon: '🌾', iconBg: '#f59e0b',
      season: 'Rabi (Winter)', seasonHi: 'रबी (सर्दी)',
      duration: '120-150 days', durationHi: '120-150 दिन',
      water: '30-40 cm', waterHi: '30-40 सेमी',
      temp: '10-25°C', tempHi: '10-25°C',
      soil: 'Well-drained loamy soils', soilHi: 'अच्छी जल निकासी वाली दोमट मिट्टी',
      profit: '₹40,000-55,000/acre', profitHi: '₹40,000-55,000/एकड़',
      planting: {
        step1: { en: 'Prepare firm seedbed with fine tilth', hi: 'अच्छी जुताई के साथ बीज बिस्तर तैयार करें' },
        step2: { en: 'Sow seeds at 4-5cm depth with 20cm row spacing', hi: '4-5 सेमी गहराई पर 20 सेमी पंक्ति दूरी पर बीज बोएं' },
        step3: { en: 'Apply basal dose of DAP (50 kg/acre)', hi: 'DAP (50 किग्रा/एकड़) की आधार खुराक दें' },
        step4: { en: 'First irrigation at 21 days (crown root initiation)', hi: '21 दिनों पर पहली सिंचाई (क्राउन रूट शुरुआत)' },
        step5: { en: 'Second irrigation at 40-45 days (tillering)', hi: '40-45 दिनों पर दूसरी सिंचाई (टिलरिंग)' }
      },
      tips: {
        en: ['Use improved varieties like HD 2967', 'Apply zinc sulfate if soil deficient', 'Harvest when grain moisture is 20-25%', 'Avoid late sowing after December'],
        hi: ['HD 2967 जैसी उन्नत किस्मों का उपयोग करें', 'मिट्टी में कमी होने पर जिंक सल्फेट लगाएं', 'जब दाने की नमी 20-25% हो तो कटाई करें', 'दिसंबर के बाद बुवाई से बचें']
      }
    },
    maize: {
      name: 'Maize', nameHi: 'मक्का', icon: '🌽', iconBg: '#eab308',
      season: 'Kharif/Rabi', seasonHi: 'खरीफ/रबी',
      duration: '90-120 days', durationHi: '90-120 दिन',
      water: '50-80 cm', waterHi: '50-80 सेमी',
      temp: '18-27°C', tempHi: '18-27°C',
      soil: 'Well-drained fertile loamy soil', soilHi: 'अच्छी जल निकासी वाली उपजाऊ दोमट मिट्टी',
      profit: '₹35,000-50,000/acre', profitHi: '₹35,000-50,000/एकड़',
      planting: {
        step1: { en: 'Prepare field with 2-3 plowings', hi: '2-3 बार जुताई करके खेत तैयार करें' },
        step2: { en: 'Sow seeds at 60x20cm spacing', hi: '60x20 सेमी दूरी पर बीज बोएं' },
        step3: { en: 'Apply 120:60:40 kg NPK per acre', hi: '120:60:40 किग्रा NPK प्रति एकड़ दें' },
        step4: { en: 'Irrigate at critical stages: knee high, flowering, grain filling', hi: 'महत्वपूर्ण चरणों पर सिंचाई: घुटने ऊंचाई, फूल आना, दाना भरना' },
        step5: { en: 'Harvest when husk turns brown', hi: 'जब छिलका भूरा हो जाए तो कटाई करें' }
      },
      tips: {
        en: ['Use hybrid seeds for higher yield', 'Apply zinc sulfate 5 kg/acre', 'Ensure proper drainage', 'Control corn borer with IPM'],
        hi: ['उच्च उपज के लिए संकर बीज का उपयोग करें', 'जिंक सल्फेट 5 किग्रा/एकड़ दें', 'सही जल निकासी सुनिश्चित करें', 'IPM से मकई छेदक को नियंत्रित करें']
      }
    },
    cotton: {
      name: 'Cotton', nameHi: 'कपास', icon: '🌿', iconBg: '#84cc16',
      season: 'Kharif (Summer)', seasonHi: 'खरीफ (गर्मी)',
      duration: '150-180 days', durationHi: '150-180 दिन',
      water: '60-80 cm', waterHi: '60-80 सेमी',
      temp: '25-35°C', tempHi: '25-35°C',
      soil: 'Black cotton soil (vertisols)', soilHi: 'काली कपास मिट्टी (वर्टिसोल्स)',
      profit: '₹50,000-80,000/acre', profitHi: '₹50,000-80,000/एकड़',
      planting: {
        step1: { en: 'Prepare field with deep plowing in summer', hi: 'गर्मियों में गहरी जुताई करें' },
        step2: { en: 'Sow seeds in rows 90cm apart, plant to plant 30cm', hi: '90 सेमी दूरी पर पंक्तियों में बीज बोएं' },
        step3: { en: 'Apply 50:25:25 kg NPK/acre as basal', hi: '50:25:25 किग्रा NPK/एकड़ आधार खुराक के रूप में दें' },
        step4: { en: 'Thinning at 25-30 days after sowing', hi: 'बुवाई के 25-30 दिन बाद पतला करें' },
        step5: { en: 'Apply gypsum 200 kg/acre at flowering', hi: 'फूल आने पर जिप्सम 200 किग्रा/एकड़ दें' }
      },
      tips: {
        en: ['Use Bt cotton seeds', 'Practice IPM for pink bollworm', 'Avoid excessive nitrogen', 'Harvest when 60% bolls open'],
        hi: ['Bt कपास बीज का उपयोग करें', 'पिंक बॉलवर्म के लिए IPM अपनाएं', 'अधिक नाइट्रोजन से बचें', 'जब 60% बॉल खुल जाएं तो कटाई करें']
      }
    },
    soybean: {
      name: 'Soybean', nameHi: 'सोयाबीन', icon: '🫘', iconBg: '#65a30d',
      season: 'Kharif (Monsoon)', seasonHi: 'खरीफ (मानसून)',
      duration: '90-120 days', durationHi: '90-120 दिन',
      water: '45-65 cm', waterHi: '45-65 सेमी',
      temp: '20-30°C', tempHi: '20-30°C',
      soil: 'Well-drained loamy to clay loam', soilHi: 'अच्छी जल निकासी वाली दोमट',
      profit: '₹35,000-50,000/acre', profitHi: '₹35,000-50,000/एकड़',
      planting: {
        step1: { en: 'Prepare fine seedbed with 2-3 plowings', hi: '2-3 बार जुताई करके अच्छा बीज बिस्तर बनाएं' },
        step2: { en: 'Treat seeds with Rhizobium culture before sowing', hi: 'बुवाई से पहले बीजों को राइज़ोबियम संवर्धन से उपचारित करें' },
        step3: { en: 'Sow seeds at 45x5cm spacing, 3-4cm depth', hi: '45x5 सेमी दूरी पर, 3-4 सेमी गहराई पर बीज बोएं' },
        step4: { en: 'Apply 20:60:20 kg NPK/acre as basal', hi: '20:60:20 किग्रा NPK/एकड़ आधार खुराक के रूप में दें' },
        step5: { en: 'First irrigation at 40-45 days, second at pod filling', hi: '40-45 दिनों पर पहली सिंचाई, दूसरी फली भरते समय' }
      },
      tips: {
        en: ['Use high yielding varieties like JS 95-60', 'Inoculate with Rhizobium for nitrogen fixation', 'Avoid water stagnation', 'Harvest when leaves turn yellow'],
        hi: ['JS 95-60 जैसी उच्च उपज किस्मों का उपयोग करें', 'नाइट्रोजन स्थिरीकरण के लिए राइज़ोबियम से ग्रस्त करें', 'पानी जमाव से बचें', 'जब पत्तियां पीली हों तो कटाई करें']
      }
    },
    chickpea: {
      name: 'Chickpea', nameHi: 'चना', icon: '🫘', iconBg: '#d97706',
      season: 'Rabi (Winter)', seasonHi: 'रबी (सर्दी)',
      duration: '90-120 days', durationHi: '90-120 दिन',
      water: '25-35 cm', waterHi: '25-35 सेमी',
      temp: '15-30°C', tempHi: '15-30°C',
      soil: 'Sandy loam to clay loam', soilHi: 'रेतीली दोमट से चिकनाई दोमट',
      profit: '₹30,000-45,000/acre', profitHi: '₹30,000-45,000/एकड़',
      planting: {
        step1: { en: 'Prepare fine seedbed with 1-2 plowings', hi: '1-2 बार जुताई करके अच्छा बीज बिस्तर बनाएं' },
        step2: { en: 'Treat seeds with Rhizobium and carbendazim', hi: 'बीजों को राइज़ोबियम और कार्बेंडाजिम से उपचारित करें' },
        step3: { en: 'Sow seeds at 30x10cm spacing, 5-8cm depth', hi: '30x10 सेमी दूरी पर, 5-8 सेमी गहराई पर बीज बोएं' },
        step4: { en: 'Apply 20:50:20 kg NPK/acre as basal', hi: '20:50:20 किग्रा NPK/एकड़ आधार खुराक के रूप में दें' },
        step5: { en: 'One irrigation at pod development stage', hi: 'फली विकास चरण पर एक सिंचाई करें' }
      },
      tips: {
        en: ['Use desi varieties for drought tolerance', 'Avoid excessive irrigation', 'Harvest when plants turn yellow', 'Store in dry place'],
        hi: ['सूखा सहिष्णुता के लिए देसी किस्मों का उपयोग करें', 'अधिक सिंचाई से बचें', 'जब पौधे पीले हों तो कटाई करें', 'सूखी जगह में भंडारित करें']
      }
    },

    sugarcane: {
      name: 'Sugarcane', nameHi: 'गन्ना', icon: '🎋', iconBg: '#65a30d',
      season: 'Annual', seasonHi: 'वार्षिक',
      duration: '300-365 days', durationHi: '300-365 दिन',
      water: '150-250 cm', waterHi: '150-250 सेमी',
      temp: '20-35°C', tempHi: '20-35°C',
      soil: 'Deep fertile loamy soil', soilHi: 'गहरी उपजाऊ दोमट मिट्टी',
      profit: '₹80,000-1,20,000/acre', profitHi: '₹80,000-1,20,000/एकड़',
      planting: {
        step1: { en: 'Prepare land with deep plowing and harrowing', hi: 'गहरी जुताई और हैरोइंग से जमीन तैयार करें' },
        step2: { en: 'Set seed cane in furrows 120cm apart', hi: '120 सेमी दूरी पर नालियों में बीज गन्ना लगाएं' },
        step3: { en: 'Apply 25 tonnes FYM and 100:50:50 kg NPK/acre', hi: '25 टन FYM और 100:50:50 किग्रा NPK/एकड़ दें' },
        step4: { en: 'Earthing up at 45 and 90 days after planting', hi: 'रोपण के 45 और 90 दिन बाद मिट्टी चढ़ाएं' },
        step5: { en: 'Give last irrigation 2-3 weeks before harvest', hi: 'कटाई से 2-3 सप्ताह पहले अंतिम सिंचाई दें' }
      },
      tips: {
        en: ['Use seed treatment with fungicides', 'Practice trash mulching to conserve moisture', 'Remove dried leaves periodically', 'Harvest at 14-16 month age'],
        hi: ['कवकनाशी से बीज उपचार का प्रयोग करें', 'नमी संरक्षण के लिए ट्रैश मल्चिंग करें', 'समय-समय पर सूखी पत्तियां हटाएं', '14-16 महीने की उम्र में कटाई करें']
      }
    },
    groundnut: {
      name: 'Groundnut', nameHi: 'मूंगफली', icon: '🥜', iconBg: '#ca8a04',
      season: 'Kharif (Monsoon)', seasonHi: 'खरीफ (मानसून)',
      duration: '120-150 days', durationHi: '120-150 दिन',
      water: '45-65 cm', waterHi: '45-65 सेमी',
      temp: '25-30°C', tempHi: '25-30°C',
      soil: 'Well-drained sandy loam to loamy soil', soilHi: 'अच्छी जल निकासी वाली रेतीली दोमट से दोमट मिट्टी',
      profit: '₹40,000-60,000/acre', profitHi: '₹40,000-60,000/एकड़',
      planting: {
        step1: { en: 'Prepare fine seedbed with 2-3 plowings', hi: '2-3 बार जुताई करके अच्छा बीज बिस्तर बनाएं' },
        step2: { en: 'Treat seeds with carbendazim and rhizobium', hi: 'बीजों को कार्बेंडाजिम और राइज़ोबियम से उपचारित करें' },
        step3: { en: 'Sow seeds at 30x10cm spacing, 5-6cm deep', hi: '30x10 सेमी दूरी पर, 5-6 सेमी गहराई पर बीज बोएं' },
        step4: { en: 'Apply 20:40:40 kg NPK/acre', hi: '20:40:40 किग्रा NPK/एकड़ दें' },
        step5: { en: 'Apply gypsum 200 kg/acre at pegging stage', hi: 'पेगिंग चरण पर जिप्सम 200 किग्रा/एकड़ दें' }
      },
      tips: {
        en: ['Use bold seeded varieties', 'Inoculate with rhizobium culture', 'Ensure proper drainage', 'Harvest when leaves turn yellow and start falling'],
        hi: ['बड़े बीज वाली किस्मों का उपयोग करें', 'राइज़ोबियम संवर्धन से ग्रस्त करें', 'सही जल निकासी सुनिश्चित करें', 'जब पत्ते पीले और गिरने लगें तो कटाई करें']
      }
    }
  };

  const crop = dashboardData.crop || 'rice';
  const cropData = cropInfo[crop] || cropInfo.rice;

  return (
    <div className="dashboard-page">
      <Navbar />
      
      <main className="dashboard-main">
        <div className="dashboard-container">
          <div className="dashboard-header">
            <h1>🌱 Crop Recommendation Dashboard</h1>
            <p>Complete guide for your recommended crop</p>
          </div>

          <div className="crop-hero-card" style={{ background: `linear-gradient(135deg, ${cropData.iconBg}, ${cropData.iconBg}dd)` }}>
            <div className="crop-hero-icon">{cropData.icon}</div>
            <div className="crop-hero-info">
              <h2>{cropData.name} <span className="crop-hi">({cropData.nameHi})</span></h2>
              <p className="confidence-badge">Recommended Crop</p>
            </div>
          </div>

          <div className="quick-stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <span className="stat-label">Duration</span>
                <span className="stat-value">{cropData.duration}</span>
                <span className="stat-hi">{cropData.durationHi}</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💧</div>
              <div className="stat-content">
                <span className="stat-label">Water Required</span>
                <span className="stat-value">{cropData.water}</span>
                <span className="stat-hi">{cropData.waterHi}</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🌡️</div>
              <div className="stat-content">
                <span className="stat-label">Temperature</span>
                <span className="stat-value">{cropData.temp}</span>
                <span className="stat-hi">{cropData.tempHi}</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🌍</div>
              <div className="stat-content">
                <span className="stat-label">Soil Type</span>
                <span className="stat-value">{cropData.soil}</span>
                <span className="stat-hi">{cropData.soilHi}</span>
              </div>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="guide-card">
              <h3>🌱 How to Plant</h3>
              <div className="steps-list">
                {Object.values(cropData.planting).map((step, idx) => (
                  <div key={idx} className="step-item">
                    <div className="step-number">{idx + 1}</div>
                    <div className="step-content">
                      <p className="step-en">{step.en}</p>
                      <p className="step-hi">{step.hi}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="tips-card">
              <h3>💡 Expert Tips</h3>
              <ul className="tips-list">
                {cropData.tips.en.map((tip, idx) => (
                  <li key={idx}>
                    <span className="tip-icon">✓</span>
                    <div>
                      <p className="tip-en">{tip}</p>
                      <p className="tip-hi">{cropData.tips.hi[idx]}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="season-info">
                <h4>📆 Best Season</h4>
                <p className="season-text">{cropData.season}</p>
                <p className="season-hi">{cropData.seasonHi}</p>
              </div>

              <div className="profit-info">
                <h4>💰 Expected Profit</h4>
                <p className="profit-text">{cropData.profit}</p>
                <p className="profit-hi">{cropData.profitHi}</p>
              </div>
            </div>
          </div>

          {dashboardData.soilData && (
            <div className="soil-summary-card">
              <h3>🌍 Your Soil Analysis</h3>
              <div className="soil-stats-grid">
                <div className="soil-stat">
                  <span className="soil-label">N (Nitrogen)</span>
                  <span className="soil-value">{dashboardData.soilData.n || 0} kg/ha</span>
                </div>
                <div className="soil-stat">
                  <span className="soil-label">P (Phosphorus)</span>
                  <span className="soil-value">{dashboardData.soilData.p || 0} kg/ha</span>
                </div>
                <div className="soil-stat">
                  <span className="soil-label">K (Potassium)</span>
                  <span className="soil-value">{dashboardData.soilData.k || 0} kg/ha</span>
                </div>
                <div className="soil-stat">
                  <span className="soil-label">pH Level</span>
                  <span className="soil-value">{dashboardData.soilData.ph || 7}</span>
                </div>
              </div>
            </div>
          )}

          <div className="action-buttons">
            <button onClick={() => window.location.href = '/fertilizer'} className="btn-fertilizer">
              🌿 Get Fertilizer Recommendation
            </button>
            <button onClick={() => window.location.href = '/upload'} className="btn-back">
              ← Back to Upload
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
