import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './ManualSoilInput.css';

const ManualSoilInput = ({ onPredictionComplete }) => {
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [predictionResult, setPredictionResult] = useState(null);
  
  const [formData, setFormData] = useState({
    villageName: '',
    fieldArea: '',
    n: '',
    p: '',
    k: '',
    s: '',
    zn: '',
    fe: '',
    cu: '',
    mn: '',
    bo: '',
    ph: '',
    ec: '',
    oc: '',
    temperature: '',
    humidity: '',
    rainfall: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.villageName.trim()) {
      newErrors.villageName = t('Village name is required', 'गांव का नाम आवश्यक है');
    }
    
    const n = parseFloat(formData.n);
    const p = parseFloat(formData.p);
    const k = parseFloat(formData.k);
    const ph = parseFloat(formData.ph);
    
    if (isNaN(n) || n < 0 || n > 200) {
      newErrors.n = t('Valid Nitrogen value (0-200 kg/ha)', 'वैध नाइट्रोजन मान (0-200 किग्रा/हेक्टेयर)');
    }
    
    if (isNaN(p) || p < 0 || p > 200) {
      newErrors.p = t('Valid Phosphorus value (0-200 kg/ha)', 'वैध फॉस्फोरस मान (0-200 किग्रा/हेक्टेयर)');
    }
    
    if (isNaN(k) || k < 0 || k > 200) {
      newErrors.k = t('Valid Potassium value (0-200 kg/ha)', 'वैध पोटैशियम मान (0-200 किग्रा/हेक्टेयर)');
    }
    
    if (isNaN(ph) || ph < 0 || ph > 14) {
      newErrors.ph = t('Valid pH value (0-14)', 'वैध pH मान (0-14)');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setPredictionResult(null);
    
    try {
      const response = await fetch('/api/soil/predict-extended', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          n: parseFloat(formData.n) || 0,
          p: parseFloat(formData.p) || 0,
          k: parseFloat(formData.k) || 0,
          s: parseFloat(formData.s) || 0,
          zn: parseFloat(formData.zn) || 0,
          fe: parseFloat(formData.fe) || 0,
          cu: parseFloat(formData.cu) || 0,
          mn: parseFloat(formData.mn) || 0,
          bo: parseFloat(formData.bo) || 0,
          ph: parseFloat(formData.ph) || 7,
          ec: parseFloat(formData.ec) || 0,
          oc: parseFloat(formData.oc) || 0,
          temperature: parseFloat(formData.temperature) || 25,
          humidity: parseFloat(formData.humidity) || 50,
          rainfall: parseFloat(formData.rainfall) || 100,
          villageName: formData.villageName,
          fieldArea: parseFloat(formData.fieldArea) || 0
        })
      });
      
      const result = await response.json();
      
      if (result.success && result.data) {
        const cropName = result.data.prediction?.crop || 'rice';
        sessionStorage.setItem('dashboardData', JSON.stringify({
          crop: cropName,
          confidence: result.data.prediction?.confidence || 85,
          soilData: {
            n: parseFloat(formData.n) || 0,
            p: parseFloat(formData.p) || 0,
            k: parseFloat(formData.k) || 0,
            ph: parseFloat(formData.ph) || 7
          }
        }));
        window.location.href = '/dashboard';
      } else {
        alert(t('Prediction failed', 'पूर्वानुमान विफल'));
      }
    } catch (error) {
      console.error('Prediction error:', error);
      alert(t('Server error. Please try again.', 'सर्वर त्रुटि। कृपया पुनः प्रयास करें।'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      villageName: '',
      fieldArea: '',
      n: '',
      p: '',
      k: '',
      s: '',
      zn: '',
      fe: '',
      cu: '',
      mn: '',
      bo: '',
      ph: '',
      ec: '',
      oc: '',
      temperature: '',
      humidity: '',
      rainfall: ''
    });
    setPredictionResult(null);
    setErrors({});
  };

  const cropIcons = {
    rice: '🌾', maize: '🌽', chickpea: '🫘', kidneybeans: '🫘', pigeonpeas: '🫘',
    mothbeans: '🫘', mungbean: '🫘', blackgram: '🫘', lentil: '🫘',
    coconut: '🥥', cotton: '🌿', jute: '🌾', coffee: '☕', soybean: '🫘',
    groundnut: '🥜', sugarcane: '🎋', wheat: '🌾'
  };

  return (
    <div className="manual-soil-container">
      <div className="manual-soil-header">
        <h2>{t('Manual Soil Input', 'मैन्युअल मिट्टी इनपुट')}</h2>
        <p>{t('Enter your soil health card values manually', 'अपने मिट्टी स्वास्थ्य कार्ड के मान मैन्युअल रूप से दर्ज करें')}</p>
      </div>

      <form className="manual-soil-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3 className="section-title">{t('Location Details', 'स्थान विवरण')}</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>{t('Village Name', 'गांव का नाम')} *</label>
              <input
                type="text"
                name="villageName"
                value={formData.villageName}
                onChange={handleChange}
                placeholder={t('Enter village name', 'गांव का नाम दर्ज करें')}
                className={errors.villageName ? 'error' : ''}
              />
              {errors.villageName && <span className="error-text">{errors.villageName}</span>}
            </div>
            <div className="form-group">
              <label>{t('Field Area', 'खेत का क्षेत्र')} (acres)</label>
              <input
                type="number"
                name="fieldArea"
                value={formData.fieldArea}
                onChange={handleChange}
                placeholder={t('Enter area in acres', 'एकड़ में क्षेत्र दर्ज करें')}
                min="0"
                step="0.1"
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">{t('Macro-Nutrients (Primary)', 'मैक्रो-न्यूट्रिएंट्स (प्राथमिक)')}</h3>
          <div className="form-grid three-col">
            <div className="form-group">
              <label>{t('Nitrogen (N)', 'नाइट्रोजन (N)')} *</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="n"
                  value={formData.n}
                  onChange={handleChange}
                  placeholder="0-200"
                  min="0"
                  max="200"
                  step="0.1"
                  className={errors.n ? 'error' : ''}
                />
                <span className="unit">kg/ha</span>
              </div>
              {errors.n && <span className="error-text">{errors.n}</span>}
            </div>
            <div className="form-group">
              <label>{t('Phosphorus (P)', 'फॉस्फोरस (P)')} *</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="p"
                  value={formData.p}
                  onChange={handleChange}
                  placeholder="0-200"
                  min="0"
                  max="200"
                  step="0.1"
                  className={errors.p ? 'error' : ''}
                />
                <span className="unit">kg/ha</span>
              </div>
              {errors.p && <span className="error-text">{errors.p}</span>}
            </div>
            <div className="form-group">
              <label>{t('Potassium (K)', 'पोटैशियम (K)')} *</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="k"
                  value={formData.k}
                  onChange={handleChange}
                  placeholder="0-200"
                  min="0"
                  max="200"
                  step="0.1"
                  className={errors.k ? 'error' : ''}
                />
                <span className="unit">kg/ha</span>
              </div>
              {errors.k && <span className="error-text">{errors.k}</span>}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">{t('Secondary Nutrient', 'द्वितीयक पोषक तत्व')}</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>{t('Sulphur (S)', 'सल्फर (S)')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="s"
                  value={formData.s}
                  onChange={handleChange}
                  placeholder="0-100"
                  min="0"
                  max="100"
                  step="0.1"
                />
                <span className="unit">kg/ha</span>
              </div>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">{t('Micro-Nutrients', 'सूक्ष्म-न्यूट्रिएंट्स')}</h3>
          <div className="form-grid five-col">
            <div className="form-group">
              <label>{t('Zinc (Zn)', 'जिंक (Zn)')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="zn"
                  value={formData.zn}
                  onChange={handleChange}
                  placeholder="0-10"
                  min="0"
                  max="10"
                  step="0.01"
                />
                <span className="unit">ppm</span>
              </div>
            </div>
            <div className="form-group">
              <label>{t('Iron (Fe)', 'आयरन (Fe)')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="fe"
                  value={formData.fe}
                  onChange={handleChange}
                  placeholder="0-50"
                  min="0"
                  max="50"
                  step="0.1"
                />
                <span className="unit">ppm</span>
              </div>
            </div>
            <div className="form-group">
              <label>{t('Copper (Cu)', 'कॉपर (Cu)')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="cu"
                  value={formData.cu}
                  onChange={handleChange}
                  placeholder="0-10"
                  min="0"
                  max="10"
                  step="0.01"
                />
                <span className="unit">ppm</span>
              </div>
            </div>
            <div className="form-group">
              <label>{t('Manganese (Mn)', 'मैंगनीज (Mn)')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="mn"
                  value={formData.mn}
                  onChange={handleChange}
                  placeholder="0-50"
                  min="0"
                  max="50"
                  step="0.1"
                />
                <span className="unit">ppm</span>
              </div>
            </div>
            <div className="form-group">
              <label>{t('Boron (Bo)', 'बोरोन (Bo)')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="bo"
                  value={formData.bo}
                  onChange={handleChange}
                  placeholder="0-5"
                  min="0"
                  max="5"
                  step="0.01"
                />
                <span className="unit">ppm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">{t('Physical & Chemical Parameters', 'भौतिक एवं रासायनिक मापदंड')}</h3>
          <div className="form-grid three-col">
            <div className="form-group">
              <label>{t('pH (Acidity)', 'pH (अम्लता)')} *</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="ph"
                  value={formData.ph}
                  onChange={handleChange}
                  placeholder="0-14"
                  min="0"
                  max="14"
                  step="0.1"
                  className={errors.ph ? 'error' : ''}
                />
                <span className="unit">pH</span>
              </div>
              {errors.ph && <span className="error-text">{errors.ph}</span>}
            </div>
            <div className="form-group">
              <label>{t('EC (Salinity)', 'EC (लवणता)')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="ec"
                  value={formData.ec}
                  onChange={handleChange}
                  placeholder="0-16"
                  min="0"
                  max="16"
                  step="0.1"
                />
                <span className="unit">dS/m</span>
              </div>
            </div>
            <div className="form-group">
              <label>{t('Organic Carbon (OC)', 'जैविक कार्बन (OC)')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="oc"
                  value={formData.oc}
                  onChange={handleChange}
                  placeholder="0-3"
                  min="0"
                  max="3"
                  step="0.01"
                />
                <span className="unit">%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-reset" onClick={handleReset}>
            {t('Reset', 'रीसेट')}
          </button>
          <button type="submit" className="btn-submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner"></span>
                {t('Analyzing...', 'विश्लेषण हो रहा है...')}
              </>
            ) : (
              <>
                {t('Analyze & Predict Crop', 'विश्लेषण करें और फसल का पूर्वानुमान करें')}
              </>
            )}
          </button>
        </div>
      </form>

      {predictionResult && (
        <div className="prediction-result">
          <h3>{t('Prediction Result', 'पूर्वानुमान परिणाम')}</h3>
          
          {predictionResult.prediction && (
            <div className="crop-prediction-card">
              <div className="crop-icon">{cropIcons[predictionResult.prediction.crop] || '🌱'}</div>
              <div className="crop-info">
                <h4>{predictionResult.prediction.crop}</h4>
                <div className="crop-confidence">
                  {t('Confidence', 'विश्वसनीयता')}: {predictionResult.prediction.confidence}%
                </div>
                {predictionResult.prediction.details && (
                  <div className="crop-details">
                    <span>{t('Season', 'मौसम')}: {predictionResult.prediction.details.season}</span>
                    <span>{t('Water', 'पानी')}: {predictionResult.prediction.details.water}</span>
                    <span>{t('Profit', 'लाभ')}: {predictionResult.prediction.details.profit}</span>
                    <span>{t('Duration', 'अवधि')}: {predictionResult.prediction.details.duration}</span>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {predictionResult.soilAnalysis && (
            <div className="soil-analysis">
              <div className={`soil-quality ${predictionResult.soilAnalysis.quality.toLowerCase()}`}>
                {t('Soil Quality', 'मिट्टी की गुणवत्ता')}: {predictionResult.soilAnalysis.quality}
              </div>
              
              {predictionResult.soilAnalysis.deficiencies && predictionResult.soilAnalysis.deficiencies.length > 0 && (
                <div className="deficiencies-section">
                  <h4>{t('Deficiencies Found', 'पाई गई कमियां')}</h4>
                  <ul className="deficiencies-list">
                    {predictionResult.soilAnalysis.deficiencies.map((def, idx) => (
                      <li key={idx} className={def.includes('LOW') ? 'low' : def.includes('HIGH') ? 'high' : ''}>
                        {def}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {predictionResult.soilAnalysis.recommendations && predictionResult.soilAnalysis.recommendations.length > 0 && (
                <div className="recommendations-section">
                  <h4>{t('Recommendations', 'सिफारिशें')}</h4>
                  <ul className="recommendations-list">
                    {predictionResult.soilAnalysis.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManualSoilInput;
