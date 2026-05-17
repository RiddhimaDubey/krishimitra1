import { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { useLanguage } from '../context/LanguageContext';
import { searchLocations, getCurrentWeather, getForecast, getAstronomy, getMockAlerts, isApiKeySet } from '../api/weatherApi';
import './WeatherPage.css';

const cityGroups = {
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Satna', 'Rewa', 'Katni', 'Dhar', 'Mandsaur', 'Khargone', 'Burhanpur', 'Hoshangabad', 'Itarsi'],
  'Major Cities': ['Delhi', 'Mumbai', 'Kolkata', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Lucknow', 'Nagpur', 'Jaipur', 'Ahmedabad', 'Surat'],
};

const mapTypes = [
  { id: 'temp', labelEn: 'Temperature', labelHi: 'तापमान', path: 'tmp2m' },
  { id: 'precip', labelEn: 'Precipitation', labelHi: 'वर्षा', path: 'precip' },
  { id: 'wind', labelEn: 'Wind Speed', labelHi: 'हवा की गति', path: 'wind' },
  { id: 'pressure', labelEn: 'Pressure', labelHi: 'दबाव', path: 'pressure' },
];

function WeatherPage() {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('Sagar');
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [astronomy, setAstronomy] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeMap, setActiveMap] = useState('temp');
  const [unit, setUnit] = useState('C');
  const searchRef = useRef(null);
  const debounceRef = useRef(null);

  const fetchWeather = useCallback(async (loc) => {
    setLoading(true);
    setError(null);
    try {
      const [currentRes, forecastRes, astroRes] = await Promise.all([
        getCurrentWeather(loc, language),
        getForecast(loc, 7, language),
        getAstronomy(loc, undefined, language),
      ]);
      setCurrent(currentRes.data);
      setForecast(forecastRes.data);
      setAstronomy(astroRes.data);

      if (!isApiKeySet()) {
        setAlerts(getMockAlerts());
      } else if (forecastRes.data.alerts) {
        setAlerts(forecastRes.data);
      } else {
        setAlerts(null);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  }, [language]);

  useEffect(() => {
    fetchWeather(selectedLocation);
  }, [selectedLocation, fetchWeather]);

  useEffect(() => {
    function handleClick(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearchInput = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (val.length >= 2) {
      debounceRef.current = setTimeout(async () => {
        try {
          const results = await searchLocations(val);
          setSearchResults(results);
          setShowSearch(results.length > 0);
        } catch {
          setSearchResults([]);
        }
      }, 300);
    } else {
      setSearchResults([]);
      setShowSearch(false);
    }
  };

  const selectSearchResult = (result) => {
    const loc = result.name;
    setSelectedLocation(loc);
    setSearchQuery('');
    setShowSearch(false);
  };

  const selectSavedCity = (e) => {
    setSelectedLocation(e.target.value);
  };

  const celsiusToF = (c) => (c * 9 / 5 + 32).toFixed(1);
  const displayTemp = (c) => unit === 'C' ? `${Math.round(c)}°C` : `${Math.round(celsiusToF(c))}°F`;
  const displaySpeed = (kph) => unit === 'C' ? `${Math.round(kph)} km/h` : `${Math.round(kph * 0.621)} mph`;

  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    const parts = timeStr.split(' ');
    if (parts.length >= 2) return parts[1].substring(0, 5);
    return timeStr;
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (d.toDateString() === today.toDateString()) return t('Today', 'आज');
    if (d.toDateString() === tomorrow.toDateString()) return t('Tomorrow', 'कल');
    return d.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  const getWeatherIcon = (code) => {
    if (code === 1000) return '☀️';
    if (code === 1003) return '🌤️';
    if (code >= 1006 && code <= 1009) return '☁️';
    if (code === 1030 || code === 1135) return '🌫️';
    if (code >= 1150 && code <= 1201) return '🌧️';
    if (code >= 1225) return '🌨️';
    if (code >= 1273) return '⛈️';
    return '🌤️';
  };

  const getAdvice = (condition, tempC) => {
    const c = (condition || '').toLowerCase();
    const items = [];
    if (c.includes('rain') || c.includes('thunder') || c.includes('drizzle')) {
      items.push(t('Rain expected — delay irrigation and cover harvested crops', 'बारिश संभावित — सिंचाई स्थगित करें और फसलों को ढकें'));
      items.push(t('Ensure proper drainage in fields', 'खेतों में जल निकासी सुनिश्चित करें'));
    } else if (c.includes('sunny') || c.includes('clear')) {
      items.push(t('Good day for harvesting and drying crops', 'फसल कटाई और सुखाने के लिए अच्छा दिन'));
      if (tempC > 35) items.push(t('High temperature — provide shade to livestock', 'उच्च तापमान — पशुओं को छाया प्रदान करें'));
    } else if (c.includes('cloud')) {
      items.push(t('Cloudy conditions — good for transplanting seedlings', 'बादल छाए रहेंगे — पौध रोपाई के लिए उपयुक्त'));
    } else if (c.includes('fog') || c.includes('mist')) {
      items.push(t('Low visibility — delay spraying operations', 'कम दृश्यता — छिड़काव कार्य स्थगित करें'));
    } else if (c.includes('snow')) {
      items.push(t('Snow expected — protect tender crops', 'बर्फबारी संभावित — कोमल फसलों की रक्षा करें'));
    }
    if (tempC > 40) items.push(t('Extreme heat — avoid field work during midday', 'भीषण गर्मी — दोपहर में खेत के काम से बचें'));
    if (tempC < 10) items.push(t('Cold conditions — protect crops from frost', 'ठंड की स्थिति — फसलों को पाले से बचाएं'));
    if (!items.length) items.push(t('Favorable weather for routine farm operations', 'नियमित कृषि कार्यों के लिए अनुकूल मौसम'));
    return items;
  };

  const getMapTileUrl = (mapType) => {
    const now = new Date();
    const utcDate = now.toISOString().split('T')[0].replace(/-/g, '');
    const utcHour = String(now.getUTCHours()).padStart(2, '0');
    const basePath = mapTypes.find(m => m.id === mapType)?.path || 'tmp2m';
    return `https://weathermaps.weatherapi.com/${basePath}/tiles/{utcDate}{utcHour}/{z}/{x}/{y}.png`
      .replace('{utcDate}', utcDate)
      .replace('{utcHour}', utcHour);
  };

  const currentData = current?.current;
  const locationData = current?.location || forecast?.location;
  const forecastDays = forecast?.forecast?.forecastday || [];
  const currentHour = new Date().getHours();

  return (
    <div className="weather-page">
      <Navbar />
      <main className="weather-main">
        <div className="weather-container">
          <div className="weather-header-section">
            <h1 className="weather-title">
              🌤️ {t('Weather Service', 'मौसम सेवा')}
            </h1>
            <p className="weather-subtitle">
              {t('Real-time weather, 7-day forecast & farming advice', 'वास्तविक मौसम, 7 दिन का पूर्वानुमान और कृषि सलाह')}
            </p>
            {!isApiKeySet() && (
              <div className="weather-demo-notice">
                🔑 {t('Demo mode — connect API key for live data', 'डेमो मोड — लाइव डेटा के लिए API कुंजी जोड़ें')}
              </div>
            )}
          </div>

          <div className="weather-controls">
            <div className="weather-search-wrapper" ref={searchRef}>
              <input
                type="text"
                className="weather-search-input"
                placeholder={t('Search city...', 'शहर खोजें...')}
                value={searchQuery}
                onChange={handleSearchInput}
                onFocus={() => searchResults.length > 0 && setShowSearch(true)}
              />
              {showSearch && searchResults.length > 0 && (
                <div className="weather-search-results">
                  {searchResults.map((r, i) => (
                    <div key={r.id || i} className="search-result-item" onClick={() => selectSearchResult(r)}>
                      <span className="search-result-name">{r.name}</span>
                      <span className="search-result-region">{r.region}, {r.country}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <select className="weather-city-select" value={selectedLocation} onChange={selectSavedCity}>
              {Object.entries(cityGroups).map(([group, cities]) => (
                <optgroup key={group} label={group}>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </optgroup>
              ))}
            </select>

            <div className="weather-unit-toggle">
              <button className={`unit-btn ${unit === 'C' ? 'active' : ''}`} onClick={() => setUnit('C')}>°C</button>
              <button className={`unit-btn ${unit === 'F' ? 'active' : ''}`} onClick={() => setUnit('F')}>°F</button>
            </div>
          </div>

          {loading && (
            <div className="weather-loading">
              <div className="weather-spinner"></div>
              <p>{t('Loading weather data...', 'मौसम डेटा लोड हो रहा है...')}</p>
            </div>
          )}

          {error && (
            <div className="weather-error">
              <p>⚠️ {error}</p>
              <button className="weather-retry-btn" onClick={() => fetchWeather(selectedLocation)}>
                {t('Retry', 'पुनः प्रयास')}
              </button>
            </div>
          )}

          {!loading && !error && currentData && (
            <div className="weather-content">
              <div className="weather-grid-main">
                <div className="weather-card current-weather-card">
                  <div className="current-weather-header">
                    <div className="current-location">
                      <h2>{locationData?.name}, {locationData?.region}</h2>
                      <span className="current-country">{locationData?.country}</span>
                    </div>
                    <span className="current-localtime">{locationData?.localtime}</span>
                  </div>
                  <div className="current-weather-body">
                    <div className="current-temp-section">
                      <span className="current-icon">{getWeatherIcon(currentData.condition?.code)}</span>
                      <div className="current-temp-block">
                        <span className="current-temp">{displayTemp(currentData.temp_c)}</span>
                        <span className="current-condition">{currentData.condition?.text}</span>
                      </div>
                    </div>
                    <div className="current-feels">
                      {t('Feels like', 'महसूस होता है')} {displayTemp(currentData.feelslike_c)}
                    </div>
                  </div>
                  <div className="current-details-grid">
                    <div className="current-detail">
                      <span className="cd-icon">💧</span>
                      <span className="cd-label">{t('Humidity', 'नमी')}</span>
                      <span className="cd-value">{currentData.humidity}%</span>
                    </div>
                    <div className="current-detail">
                      <span className="cd-icon">💨</span>
                      <span className="cd-label">{t('Wind', 'हवा')}</span>
                      <span className="cd-value">{displaySpeed(currentData.wind_kph)}</span>
                    </div>
                    <div className="current-detail">
                      <span className="cd-icon">🌡️</span>
                      <span className="cd-label">{t('Pressure', 'दबाव')}</span>
                      <span className="cd-value">{currentData.pressure_mb} mb</span>
                    </div>
                    <div className="current-detail">
                      <span className="cd-icon">👁️</span>
                      <span className="cd-label">{t('Visibility', 'दृश्यता')}</span>
                      <span className="cd-value">{unit === 'C' ? `${currentData.vis_km} km` : `${currentData.vis_miles} mi`}</span>
                    </div>
                    <div className="current-detail">
                      <span className="cd-icon">☀️</span>
                      <span className="cd-label">{t('UV Index', 'यूवी सूचकांक')}</span>
                      <span className="cd-value">{currentData.uv}</span>
                    </div>
                    <div className="current-detail">
                      <span className="cd-icon">🌧️</span>
                      <span className="cd-label">{t('Precipitation', 'वर्षण')}</span>
                      <span className="cd-value">{currentData.precip_mm} mm</span>
                    </div>
                  </div>
                </div>

                <div className="weather-card air-quality-card">
                  <h3 className="card-title">🌿 {t('Air Quality', 'वायु गुणवत्ता')}</h3>
                  {currentData.air_quality ? (
                    <>
                      <div className="aqi-main">
                        <span className={`aqi-badge aqi-${currentData.air_quality['us-epa-index']}`}>
                          {['', t('Good', 'अच्छा'), t('Moderate', 'मध्यम'), t('Unhealthy for Sensitive Groups', 'संवेदनशील के लिए अस्वस्थ'), t('Unhealthy', 'अस्वस्थ'), t('Very Unhealthy', 'बहुत अस्वस्थ'), t('Hazardous', 'खतरनाक')][currentData.air_quality['us-epa-index']] || 'N/A'}
                        </span>
                        <span className="aqi-label">US EPA Index</span>
                      </div>
                      <div className="aqi-grid">
                        <div className="aqi-item"><span>PM2.5</span><span>{currentData.air_quality.pm2_5} µg/m³</span></div>
                        <div className="aqi-item"><span>PM10</span><span>{currentData.air_quality.pm10} µg/m³</span></div>
                        <div className="aqi-item"><span>O₃</span><span>{currentData.air_quality.o3} µg/m³</span></div>
                        <div className="aqi-item"><span>NO₂</span><span>{currentData.air_quality.no2} µg/m³</span></div>
                        <div className="aqi-item"><span>SO₂</span><span>{currentData.air_quality.so2} µg/m³</span></div>
                        <div className="aqi-item"><span>CO</span><span>{currentData.air_quality.co} µg/m³</span></div>
                      </div>
                    </>
                  ) : (
                    <p className="aqi-na">{t('Air quality data not available', 'वायु गुणवत्ता डेटा उपलब्ध नहीं')}</p>
                  )}
                </div>
              </div>

              <div className="weather-card hourly-card">
                <h3 className="card-title">🕐 {t('Hourly Forecast', 'घंटेवार पूर्वानुमान')}</h3>
                <div className="hourly-scroll">
                  {forecastDays[0]?.hour?.filter(h => {
                    const hHour = parseInt(h.time.split(' ')[1]?.split(':')[0] || '0');
                    return hHour >= currentHour;
                  }).slice(0, 24).map((h, i) => (
                    <div key={i} className="hourly-item">
                      <span className="hourly-time">{formatTime(h.time)}</span>
                      <span className="hourly-icon">{getWeatherIcon(h.condition?.code)}</span>
                      <span className="hourly-temp">{displayTemp(h.temp_c)}</span>
                      <span className="hourly-rain">{h.chance_of_rain > 0 ? `${h.chance_of_rain}%` : ''}</span>
                    </div>
                  ))}
                  {(!forecastDays[0]?.hour || forecastDays[0].hour.length === 0) && (
                    <p className="hourly-empty">{t('Hourly data not available', 'घंटेवार डेटा उपलब्ध नहीं')}</p>
                  )}
                </div>
              </div>

              <div className="weather-card forecast-card">
                <h3 className="card-title">📅 {t('7-Day Forecast', '7 दिन का पूर्वानुमान')}</h3>
                <div className="forecast-list">
                  {forecastDays.map((day, i) => (
                    <div key={i} className="forecast-day">
                      <span className="forecast-date">{formatDate(day.date)}</span>
                      <span className="forecast-icon">{getWeatherIcon(day.day.condition?.code)}</span>
                      <div className="forecast-temps">
                        <span className="forecast-high">{displayTemp(day.day.maxtemp_c)}</span>
                        <span className="forecast-sep">/</span>
                        <span className="forecast-low">{displayTemp(day.day.mintemp_c)}</span>
                      </div>
                      <span className="forecast-condition">{day.day.condition?.text}</span>
                      <span className="forecast-rain">
                        {day.day.daily_chance_of_rain > 0 ? `🌧️ ${day.day.daily_chance_of_rain}%` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="weather-grid-side">
                {astronomy?.astronomy?.astro && (
                  <div className="weather-card astronomy-card">
                    <h3 className="card-title">🌙 {t('Astronomy', 'खगोलीय')}</h3>
                    <div className="astro-grid">
                      <div className="astro-item">
                        <span className="astro-icon">🌅</span>
                        <span className="astro-label">{t('Sunrise', 'सूर्योदय')}</span>
                        <span className="astro-value">{astronomy.astronomy.astro.sunrise}</span>
                      </div>
                      <div className="astro-item">
                        <span className="astro-icon">🌇</span>
                        <span className="astro-label">{t('Sunset', 'सूर्यास्त')}</span>
                        <span className="astro-value">{astronomy.astronomy.astro.sunset}</span>
                      </div>
                      <div className="astro-item">
                        <span className="astro-icon">🌙</span>
                        <span className="astro-label">{t('Moonrise', 'चंद्रोदय')}</span>
                        <span className="astro-value">{astronomy.astronomy.astro.moonrise}</span>
                      </div>
                      <div className="astro-item">
                        <span className="astro-icon">🌑</span>
                        <span className="astro-label">{t('Moonset', 'चंद्रास्त')}</span>
                        <span className="astro-value">{astronomy.astronomy.astro.moonset}</span>
                      </div>
                      <div className="astro-item astro-full">
                        <span className="astro-icon">🌓</span>
                        <span className="astro-label">{t('Moon Phase', 'चंद्र कला')}</span>
                        <span className="astro-value">{astronomy.astronomy.astro.moon_phase}</span>
                      </div>
                      <div className="astro-item astro-full">
                        <span className="astro-icon">💡</span>
                        <span className="astro-label">{t('Illumination', 'रोशनी')}</span>
                        <span className="astro-value">{astronomy.astronomy.astro.moon_illumination}%</span>
                      </div>
                    </div>
                  </div>
                )}

                {alerts?.alerts?.alert?.length > 0 && (
                  <div className="weather-card alerts-card">
                    <h3 className="card-title">⚠️ {t('Weather Alerts', 'मौसम चेतावनी')}</h3>
                    {alerts.alerts.alert.map((alert, i) => (
                      <div key={i} className="alert-item">
                        <div className="alert-header">
                          <span className={`alert-severity alert-${alert.severity?.toLowerCase() || 'moderate'}`}>
                            {alert.severity}
                          </span>
                          <span className="alert-event">{alert.event}</span>
                        </div>
                        <p className="alert-headline">{alert.headline}</p>
                        {alert.desc && <p className="alert-desc">{alert.desc}</p>}
                        {alert.instruction && (
                          <div className="alert-instruction">
                            <strong>📋 {t('Instruction', 'निर्देश')}:</strong> {alert.instruction}
                          </div>
                        )}
                        {alert.areas && <span className="alert-areas">📍 {alert.areas}</span>}
                        {alert.expires && <span className="alert-expires">⏰ {t('Expires', 'समाप्ति')}: {alert.expires}</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="weather-card advice-card">
                <h3 className="card-title">💡 {t('Farming Advice', 'कृषि सलाह')}</h3>
                <div className="advice-list">
                  {getAdvice(currentData.condition?.text, currentData.temp_c).map((advice, i) => (
                    <div key={i} className="advice-item">
                      <span className="advice-bullet">🌱</span>
                      <span>{advice}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="weather-card map-card">
                <h3 className="card-title">🗺️ {t('Weather Map', 'मौसम मानचित्र')}</h3>
                <div className="map-type-tabs">
                  {mapTypes.map(mt => (
                    <button
                      key={mt.id}
                      className={`map-tab ${activeMap === mt.id ? 'active' : ''}`}
                      onClick={() => setActiveMap(mt.id)}
                    >
                      {t(mt.labelEn, mt.labelHi)}
                    </button>
                  ))}
                </div>
                <div className="weather-map-container">
                  <img
                    src={getMapTileUrl(activeMap)}
                    alt={`${activeMap} map`}
                    className="weather-map-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="map-fallback" style={{ display: 'none' }}>
                    <span>🗺️</span>
                    <p>{t('Weather map tiles available with active API key', 'सक्रिय API कुंजी के साथ मौसम मानचित्र उपलब्ध')}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default WeatherPage;
