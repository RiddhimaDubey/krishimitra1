import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useLanguage } from '../../context/LanguageContext';
import './UploadSoil.css';

const UploadSoil = () => {
  const { t } = useLanguage();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);

  const [villageName, setVillageName] = useState('');
  const [fieldArea, setFieldArea] = useState('');
  const [temperature, setTemperature] = useState('25');
  const [humidity, setHumidity] = useState('50');
  const [rainfall, setRainfall] = useState('100');

  const [showEdit, setShowEdit] = useState(false);
  const [extracted, setExtracted] = useState(null);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      setAnalysisResult(null);
      setError(null);
      setShowEdit(false);
      setExtracted(null);
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => setPreview(reader.result);
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(null);
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
    },
    maxFiles: 1,
    maxSize: 10485760,
  });

  const cropIcons = {
    rice: '🌾', maize: '🌽', chickpea: '🫘', kidneybeans: '🫘', pigeonpeas: '🫘',
    mothbeans: '🫘', mungbean: '🫘', blackgram: '🫘', lentil: '🫘',
    coconut: '🥥', cotton: '🌿', jute: '🌾', coffee: '☕', soybean: '🫘',
    groundnut: '🥜', sugarcane: '🎋', wheat: '🌾'
  };

  const handleOcrExtract = async () => {
    if (!file) return;
    setOcrLoading(true);
    setError(null);
    setExtracted(null);
    setShowEdit(false);

    const fd = new FormData();
    fd.append('file', file);

    try {
      const res = await fetch('/ocr/extract', { method: 'POST', body: fd });
      const result = await res.json();
      if (result.success) {
        setExtracted({
          n: result.data.n ?? 50,
          p: result.data.p ?? 50,
          k: result.data.k ?? 50,
          ph: result.data.ph ?? 7.0,
          s: result.data.s ?? 10,
          zn: result.data.zn ?? 0.8,
          fe: result.data.fe ?? 4.5,
          cu: result.data.cu ?? 1.2,
          mn: result.data.mn ?? 6.0,
          bo: result.data.bo ?? 0.5,
          ec: result.data.ec ?? 0.5,
          oc: result.data.oc ?? 0.6,
        });
        setShowEdit(true);
      } else {
        setError(t('OCR extraction failed. Try manual entry.', 'OCR निष्कर्षण विफल। मैन्युअल दर्ज करें।'));
      }
    } catch {
      setError(t('OCR server error. Check if backend is running.', 'OCR सर्वर त्रुटि। जांचें कि बैकएंड चल रहा है।'));
    } finally {
      setOcrLoading(false);
    }
  };

  const handleAutoWeather = async () => {
    setWeatherLoading(true);
    try {
      const res = await fetch('/weather/auto');
      const result = await res.json();
      if (result.success) {
        setTemperature(String(result.temperature));
        setHumidity(String(result.humidity));
        setRainfall(String(result.rainfall));
      }
    } catch {
      // silent
    } finally {
      setWeatherLoading(false);
    }
  };

  const handlePredictWithOcr = async (e) => {
    e.preventDefault();
    if (!file) {
      setError(t('Please upload a soil report first', 'कृपया पहले मिट्टी रिपोर्ट अपलोड करें'));
      return;
    }
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setError(null);

    const body = {
      n: parseFloat(extracted?.n ?? 50),
      p: parseFloat(extracted?.p ?? 50),
      k: parseFloat(extracted?.k ?? 50),
      ph: parseFloat(extracted?.ph ?? 7),
      s: parseFloat(extracted?.s ?? 10),
      zn: parseFloat(extracted?.zn ?? 0.8),
      fe: parseFloat(extracted?.fe ?? 4.5),
      cu: parseFloat(extracted?.cu ?? 1.2),
      mn: parseFloat(extracted?.mn ?? 6),
      bo: parseFloat(extracted?.bo ?? 0.5),
      ec: parseFloat(extracted?.ec ?? 0.5),
      oc: parseFloat(extracted?.oc ?? 0.6),
      temperature: parseFloat(temperature) || 25,
      humidity: parseFloat(humidity) || 50,
      rainfall: parseFloat(rainfall) || 100,
      villageName: villageName || 'Demo Village',
      fieldArea: parseFloat(fieldArea) || 1,
    };

    try {
      const res = await fetch('/api/soil/predict-extended', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const result = await res.json();
      if (result.success && result.data) {
        sessionStorage.setItem('dashboardData', JSON.stringify({
          crop: result.data.prediction?.crop || 'rice',
          confidence: result.data.prediction?.confidence || 85,
          soilData: result.data.soilData || body,
        }));
        window.location.href = '/dashboard';
      } else {
        setError(t('Analysis failed. Please try again.', 'विश्लेषण विफल। कृपया पुनः प्रयास करें।'));
      }
    } catch {
      setError(t('Server error. Please check if backend is running.', 'सर्वर त्रुटि। कृपया जांचें कि बैकएंड चल रहा है।'));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleQuickPredict = async (e) => {
    e.preventDefault();
    if (!file) {
      setError(t('Please upload a soil report first', 'कृपया पहले मिट्टी रिपोर्ट अपलोड करें'));
      return;
    }
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setError(null);

    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('villageName', villageName || 'Demo Village');
    uploadData.append('fieldArea', fieldArea || '1');
    uploadData.append('expectedRainfall', rainfall || '100');
    uploadData.append('temperature', temperature || '25');

    try {
      const response = await fetch('/api/soil/upload', {
        method: 'POST',
        body: uploadData,
      });
      const result = await response.json();
      if (result.success && result.data) {
        sessionStorage.setItem('dashboardData', JSON.stringify({
          crop: result.data.recommendedCrop,
          confidence: result.data.cropConfidence,
          soilData: result.data.soilData || { n: 50, p: 50, k: 50, ph: 7 }
        }));
        window.location.href = '/dashboard';
      } else {
        setError(t('Analysis failed. Please try again.', 'विश्लेषण विफल। कृपया पुनः प्रयास करें।'));
      }
    } catch {
      setError(t('Server error. Please check if backend is running.', 'सर्वर त्रुटि। कृपया जांचें कि बैकएंड चल रहा है।'));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    setAnalysisResult(null);
    setError(null);
    setShowEdit(false);
    setExtracted(null);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  };

  const handleExtractedChange = (key, val) => {
    setExtracted(prev => ({ ...prev, [key]: val }));
  };

  return (
    <div className="upload-container">
      <div className="upload-header">
        <h1 className="upload-title">
          {t('Upload Your Soil Health Card', 'अपना मिट्टी स्वास्थ्य कार्ड अपलोड करें')}
        </h1>
        <p className="upload-subtitle">
          {t('Upload your card, extract values with AI, and get crop recommendations', 'अपना कार्ड अपलोड करें, AI से मान निकालें, और फसल सिफारिशें प्राप्त करें')}
        </p>
      </div>

      <form className="upload-form" onSubmit={handlePredictWithOcr}>
        <div className="dropzone-wrapper">
          <div
            {...getRootProps()}
            className={`dropzone ${isDragActive ? 'dropzone-active' : ''}`}
          >
            <input {...getInputProps()} />
            <div className="dropzone-content">
              <span className="dropzone-icon">📁</span>
              {isDragActive ? (
                <p className="dropzone-text">{t('Drop the file here...', 'फाइल यहां छोड़ें...')}</p>
              ) : (
                <>
                  <p className="dropzone-text">
                    {t('Drag & drop your soil report here', 'अपनी मिट्टी रिपोर्ट यहां खींचें और छोड़ें')}
                  </p>
                  <p className="dropzone-subtext">{t('or click to browse', 'या ब्राउज़ करने के लिए क्लिक करें')}</p>
                  <p className="dropzone-formats">
                    {t('Accepted: PDF, JPG, PNG (Max 10MB)', 'स्वीकृत: PDF, JPG, PNG (अधिकतम 10MB)')}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {file && (
          <div className="file-preview">
            <div className="file-info">
              {preview ? (
                <img src={preview} alt="Preview" className="file-image-preview" />
              ) : (
                <div className="file-pdf-icon">📄</div>
              )}
              <div className="file-details">
                <span className="file-name">{file.name}</span>
                <span className="file-size">{formatFileSize(file.size)}</span>
              </div>
              <button type="button" className="file-remove-btn" onClick={removeFile}>
                ✕
              </button>
            </div>
          </div>
        )}

        <div className="weather-section">
          <div className="weather-header">
            <h3>{t('Location & Weather', 'स्थान और मौसम')}</h3>
            <button type="button" className="auto-weather-btn" onClick={handleAutoWeather} disabled={weatherLoading}>
              {weatherLoading ? '⏳' : '↻'} {t('Auto-fill', 'ऑटो-भरें')}
            </button>
          </div>
          <div className="weather-grid">
            <div className="form-group">
              <label>{t('Village Name', 'गांव का नाम')}</label>
              <input type="text" value={villageName} onChange={e => setVillageName(e.target.value)} placeholder="e.g. Rampur" />
            </div>
            <div className="form-group">
              <label>{t('Field Area (acre)', 'खेत का क्षेत्रफल (एकड़)')}</label>
              <input type="number" value={fieldArea} onChange={e => setFieldArea(e.target.value)} placeholder="1" min="0.1" step="0.1" />
            </div>
            <div className="form-group">
              <label>{t('Temperature (°C)', 'तापमान (°C)')}</label>
              <input type="number" value={temperature} onChange={e => setTemperature(e.target.value)} placeholder="25" />
            </div>
            <div className="form-group">
              <label>{t('Humidity (%)', 'आर्द्रता (%)')}</label>
              <input type="number" value={humidity} onChange={e => setHumidity(e.target.value)} placeholder="50" min="0" max="100" />
            </div>
            <div className="form-group">
              <label>{t('Rainfall (mm)', 'वर्षा (मिमी)')}</label>
              <input type="number" value={rainfall} onChange={e => setRainfall(e.target.value)} placeholder="100" min="0" />
            </div>
          </div>
        </div>

        {file && !showEdit && (
          <button type="button" className="ocr-btn" onClick={handleOcrExtract} disabled={ocrLoading}>
            {ocrLoading ? (
              <><span className="spinner"></span> {t('Extracting...', 'निकाला जा रहा है...')}</>
            ) : (
              <><span className="btn-icon">🔍</span> {t('Extract Values from Card', 'कार्ड से मान निकालें')}</>
            )}
          </button>
        )}

        {showEdit && extracted && (
          <div className="ocr-edit-section">
            <h3>{t('Extracted Values — Edit if needed', 'निकाले गए मान — आवश्यकता हो तो संपादित करें')}</h3>
            <div className="ocr-edit-grid">
              <div className="ocr-field">
                <label>N (Nitrogen)</label>
                <input type="number" step="0.1" value={extracted.n} onChange={e => handleExtractedChange('n', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>P (Phosphorus)</label>
                <input type="number" step="0.1" value={extracted.p} onChange={e => handleExtractedChange('p', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>K (Potassium)</label>
                <input type="number" step="0.1" value={extracted.k} onChange={e => handleExtractedChange('k', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>pH</label>
                <input type="number" step="0.1" value={extracted.ph} onChange={e => handleExtractedChange('ph', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>EC</label>
                <input type="number" step="0.01" value={extracted.ec} onChange={e => handleExtractedChange('ec', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>OC (Organic Carbon)</label>
                <input type="number" step="0.01" value={extracted.oc} onChange={e => handleExtractedChange('oc', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>S (Sulphur)</label>
                <input type="number" step="0.1" value={extracted.s} onChange={e => handleExtractedChange('s', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>Zn (Zinc)</label>
                <input type="number" step="0.01" value={extracted.zn} onChange={e => handleExtractedChange('zn', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>Fe (Iron)</label>
                <input type="number" step="0.01" value={extracted.fe} onChange={e => handleExtractedChange('fe', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>Cu (Copper)</label>
                <input type="number" step="0.01" value={extracted.cu} onChange={e => handleExtractedChange('cu', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>Mn (Manganese)</label>
                <input type="number" step="0.01" value={extracted.mn} onChange={e => handleExtractedChange('mn', e.target.value)} />
              </div>
              <div className="ocr-field">
                <label>Bo (Boron)</label>
                <input type="number" step="0.01" value={extracted.bo} onChange={e => handleExtractedChange('bo', e.target.value)} />
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="error-message-box">{error}</div>
        )}

        <div className="button-group">
          <button
            type="submit"
            className={`submit-btn ${isAnalyzing ? 'submit-btn-loading' : ''}`}
            disabled={isAnalyzing || !file}
          >
            {isAnalyzing ? (
              <><span className="spinner"></span> {t('Analyzing...', 'विश्लेषण हो रहा है...')}</>
            ) : (
              <><span className="btn-icon">📊</span> {t('Predict with OCR Data', 'OCR डेटा से भविष्यवाणी करें')}</>
            )}
          </button>
          <button
            type="button"
            className="quick-btn"
            onClick={handleQuickPredict}
            disabled={isAnalyzing || !file}
          >
            <span className="btn-icon">⚡</span>
            {t('Quick Predict (Default)', 'त्वरित भविष्यवाणी (डिफ़ॉल्ट)')}
          </button>
        </div>
      </form>

      {analysisResult && (
        <div className="analysis-result">
          <h3>{t('Recommended Crop', 'अनुशंसित फसल')}</h3>
          <div className="crop-card">
            <div className="crop-icon">
              {cropIcons[analysisResult.recommendedCrop] || '🌱'}
            </div>
            <div className="crop-details">
              <h4>{analysisResult.recommendedCrop}</h4>
              <p className="confidence">
                {t('Confidence', 'विश्वसनीयता')}: {analysisResult.cropConfidence}%
              </p>
              {analysisResult.cropDetails && (
                <div className="crop-meta">
                  <span>{t('Season', 'मौसम')}: {analysisResult.cropDetails.season}</span>
                  <span>{t('Water', 'पानी')}: {analysisResult.cropDetails.water}</span>
                </div>
              )}
            </div>
          </div>
          {analysisResult.soilQuality && (
            <div className={`soil-quality ${analysisResult.soilQuality.toLowerCase()}`}>
              {t('Soil Quality', 'मिट्टी की गुणवत्ता')}: {analysisResult.soilQuality}
            </div>
          )}
          {analysisResult.recommendations && analysisResult.recommendations.length > 0 && (
            <div className="recommendations">
              <h4>{t('Recommendations', 'सिफारिशें')}</h4>
              <ul>
                {analysisResult.recommendations.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadSoil;
