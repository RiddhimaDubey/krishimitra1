import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './FertilizerInput.css';

const FertilizerInput = () => {
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [predictionResult, setPredictionResult] = useState(null);
  
  const [formData, setFormData] = useState({
    cropType: 'Rice',
    soilType: 'Alluvial',
    n: '',
    p: '',
    k: '',
    temperature: '',
    humidity: '',
    moisture: ''
  });

  const cropTypes = ['Rice', 'Maize', 'Chickpea', 'Pigeonpeas', 'Kidneybeans', 'Mothbeans', 'Mungbean', 'Blackgram', 'Lentil', 'Soybean', 'Wheat', 'Sugarcane', 'Groundnut', 'Cotton', 'Jute', 'Coconut', 'Coffee'];
  const soilTypes = ['Alluvial', 'Red', 'Black (Regur)', 'Desert', 'Laterite', 'Mountain', 'Alkaline', 'Peaty & Marshy'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    const n = parseFloat(formData.n);
    const p = parseFloat(formData.p);
    const k = parseFloat(formData.k);
    
    if (isNaN(n) || n < 0 || n > 140) {
      newErrors.n = t('Valid Nitrogen value (0-140 kg/ha)', 'वैध नाइट्रोजन मान (0-140 किग्रा/हेक्टेयर)');
    }
    
    if (isNaN(p) || p < 0 || p > 140) {
      newErrors.p = t('Valid Phosphorus value (0-140 kg/ha)', 'वैध फॉस्फोरस मान (0-140 किग्रा/हेक्टेयर)');
    }
    
    if (isNaN(k) || k < 0 || k > 140) {
      newErrors.k = t('Valid Potassium value (0-140 kg/ha)', 'वैध पोटैशियम मान (0-140 किग्रा/हेक्टेयर)');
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
      const res = await fetch('/api/soil/fertilizer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          n: parseFloat(formData.n) || 0,
          p: parseFloat(formData.p) || 0,
          k: parseFloat(formData.k) || 0,
          temperature: parseFloat(formData.temperature) || 25,
          humidity: parseFloat(formData.humidity) || 50,
          moisture: parseFloat(formData.moisture) || 40,
          cropType: formData.cropType,
          soilType: formData.soilType
        }),
      });
      const json = await res.json();
      if (!json.success || !json.data) throw new Error(json.message || 'Fertilizer prediction failed');
      const result = json.data;
      
      setPredictionResult(result);
    } catch (error) {
      console.error('Prediction error:', error);
      alert(t('Prediction failed. Please try again.', 'पूर्वानुमान विफल। कृपया पुनः प्रयास करें।'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      cropType: 'Rice',
      soilType: 'Loamy',
      n: '',
      p: '',
      k: '',
      temperature: '',
      humidity: '',
      moisture: ''
    });
    setPredictionResult(null);
    setErrors({});
  };

  const getNpkStatusColor = (status) => {
    if (status === 'Low') return '#e74c3c';
    if (status === 'High') return '#f39c12';
    return '#27ae60';
  };

  const fertilizerIcons = {
    'Urea': 'N',
    'DAP': 'P',
    'NPK': 'NPK',
    'MOP': 'K',
    'SSP': 'P',
    'Compost': 'ORG',
    'Zinc Sulphate': 'Zn'
  };

  return (
    <div className="fertilizer-container">
      <div className="fertilizer-header">
        <h2>{t('Fertilizer Recommendation', 'उर्वरक सिफारिश')}</h2>
        <p>{t('Get AI-powered fertilizer recommendations based on your soil and crop type', 'अपनी मिट्टी और फसल प्रकार के आधार पर AI-संचालित उर्वरक सिफारिशें प्राप्त करें')}</p>
      </div>

      <form className="fertilizer-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3 className="section-title">{t('Crop & Soil Information', 'फसल और मिट्टी की जानकारी')}</h3>
          <div className="form-grid two-col">
            <div className="form-group">
              <label>{t('Crop Type', 'फसल का प्रकार')} *</label>
              <select
                name="cropType"
                value={formData.cropType}
                onChange={handleChange}
                className="form-select"
              >
                {cropTypes.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>{t('Soil Type', 'मिट्टी का प्रकार')} *</label>
              <select
                name="soilType"
                value={formData.soilType}
                onChange={handleChange}
                className="form-select"
              >
                {soilTypes.map(soil => (
                  <option key={soil} value={soil}>{soil}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">{t('NPK Values from Soil Health Card', 'मिट्टी स्वास्थ्य कार्ड से NPK मान')}</h3>
          <div className="form-grid three-col">
            <div className="form-group">
              <label>{t('Nitrogen (N)', 'नाइट्रोजन (N)')} *</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="n"
                  value={formData.n}
                  onChange={handleChange}
                  placeholder="0-140"
                  min="0"
                  max="140"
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
                  placeholder="0-140"
                  min="0"
                  max="140"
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
                  placeholder="0-140"
                  min="0"
                  max="140"
                  className={errors.k ? 'error' : ''}
                />
                <span className="unit">kg/ha</span>
              </div>
              {errors.k && <span className="error-text">{errors.k}</span>}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">{t('Environmental Conditions', 'पर्यावरणीय स्थितियां')}</h3>
          <div className="form-grid three-col">
            <div className="form-group">
              <label>{t('Temperature', 'तापमान')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleChange}
                  placeholder="25"
                  min="15"
                  max="40"
                />
                <span className="unit">C</span>
              </div>
            </div>
            <div className="form-group">
              <label>{t('Humidity', 'आर्द्रता')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="humidity"
                  value={formData.humidity}
                  onChange={handleChange}
                  placeholder="50"
                  min="10"
                  max="100"
                />
                <span className="unit">%</span>
              </div>
            </div>
            <div className="form-group">
              <label>{t('Moisture', 'नमी')}</label>
              <div className="input-with-unit">
                <input
                  type="number"
                  name="moisture"
                  value={formData.moisture}
                  onChange={handleChange}
                  placeholder="40"
                  min="20"
                  max="70"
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
                {t('Get Recommendation', 'सिफारिश प्राप्त करें')}
              </>
            )}
          </button>
        </div>
      </form>

      {predictionResult && (
        <div className="fertilizer-result">
          <h3>{t('Recommended Fertilizer', 'अनुशंसित उर्वरक')}</h3>
          
          {predictionResult.fertilizer && (
            <div className="fertilizer-card">
              <div className="fertilizer-icon">
                {fertilizerIcons[predictionResult.fertilizer.name] || 'NPK'}
              </div>
              <div className="fertilizer-info">
                <h4>{predictionResult.fertilizer.fullName}</h4>
                <p className="fertilizer-desc">{predictionResult.fertilizer.description}</p>
                <div className="fertilizer-usage">
                  <strong>{t('Usage:', 'उपयोग:')}</strong> {predictionResult.fertilizer.usage}
                </div>
                <div className="fertilizer-confidence">
                  {t('Confidence:', 'विश्वास:')} {predictionResult.fertilizer.confidence}%
                </div>
              </div>
            </div>
          )}
          
          {predictionResult.npkAnalysis && (
            <div className="npk-analysis">
              <h4>{t('NPK Status Analysis', 'NPK स्थिति विश्लेषण')}</h4>
              <div className="npk-grid">
                <div className="npk-item">
                  <span className="npk-label">N (Nitrogen)</span>
                  <span 
                    className="npk-status" 
                    style={{ backgroundColor: getNpkStatusColor(predictionResult.npkAnalysis.n_status) }}
                  >
                    {predictionResult.npkAnalysis.n_status}
                  </span>
                </div>
                <div className="npk-item">
                  <span className="npk-label">P (Phosphorus)</span>
                  <span 
                    className="npk-status" 
                    style={{ backgroundColor: getNpkStatusColor(predictionResult.npkAnalysis.p_status) }}
                  >
                    {predictionResult.npkAnalysis.p_status}
                  </span>
                </div>
                <div className="npk-item">
                  <span className="npk-label">K (Potassium)</span>
                  <span 
                    className="npk-status" 
                    style={{ backgroundColor: getNpkStatusColor(predictionResult.npkAnalysis.k_status) }}
                  >
                    {predictionResult.npkAnalysis.k_status}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FertilizerInput;
