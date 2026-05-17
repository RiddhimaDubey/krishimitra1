const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';

function today() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

function futureDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function offsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}

const mockCities = {
  delhi: { lat: 28.7, lon: 77.1, name: 'Delhi', region: 'Delhi', country: 'India', tz_id: 'Asia/Kolkata' },
  mumbai: { lat: 19.07, lon: 72.87, name: 'Mumbai', region: 'Maharashtra', country: 'India', tz_id: 'Asia/Kolkata' },
  bangalore: { lat: 12.97, lon: 77.59, name: 'Bangalore', region: 'Karnataka', country: 'India', tz_id: 'Asia/Kolkata' },
  kolkata: { lat: 22.57, lon: 88.36, name: 'Kolkata', region: 'West Bengal', country: 'India', tz_id: 'Asia/Kolkata' },
  chennai: { lat: 13.08, lon: 80.27, name: 'Chennai', region: 'Tamil Nadu', country: 'India', tz_id: 'Asia/Kolkata' },
  hyderabad: { lat: 17.38, lon: 78.48, name: 'Hyderabad', region: 'Telangana', country: 'India', tz_id: 'Asia/Kolkata' },
  pune: { lat: 18.52, lon: 73.85, name: 'Pune', region: 'Maharashtra', country: 'India', tz_id: 'Asia/Kolkata' },
  lucknow: { lat: 26.84, lon: 80.94, name: 'Lucknow', region: 'Uttar Pradesh', country: 'India', tz_id: 'Asia/Kolkata' },
  bhopal: { lat: 23.25, lon: 77.41, name: 'Bhopal', region: 'Madhya Pradesh', country: 'India', tz_id: 'Asia/Kolkata' },
  indore: { lat: 22.71, lon: 75.86, name: 'Indore', region: 'Madhya Pradesh', country: 'India', tz_id: 'Asia/Kolkata' },
  jabalpur: { lat: 23.17, lon: 79.95, name: 'Jabalpur', region: 'Madhya Pradesh', country: 'India', tz_id: 'Asia/Kolkata' },
  gwalior: { lat: 26.21, lon: 78.17, name: 'Gwalior', region: 'Madhya Pradesh', country: 'India', tz_id: 'Asia/Kolkata' },
  ujjain: { lat: 23.17, lon: 75.77, name: 'Ujjain', region: 'Madhya Pradesh', country: 'India', tz_id: 'Asia/Kolkata' },
  sagar: { lat: 23.84, lon: 78.74, name: 'Sagar', region: 'Madhya Pradesh', country: 'India', tz_id: 'Asia/Kolkata' },
  nagpur: { lat: 21.14, lon: 79.08, name: 'Nagpur', region: 'Maharashtra', country: 'India', tz_id: 'Asia/Kolkata' },
  jaipur: { lat: 26.91, lon: 75.78, name: 'Jaipur', region: 'Rajasthan', country: 'India', tz_id: 'Asia/Kolkata' },
  ahmedabad: { lat: 23.02, lon: 72.57, name: 'Ahmedabad', region: 'Gujarat', country: 'India', tz_id: 'Asia/Kolkata' },
  surat: { lat: 21.17, lon: 72.83, name: 'Surat', region: 'Gujarat', country: 'India', tz_id: 'Asia/Kolkata' },
};

const conditions = [
  { text: 'Sunny', icon: '//cdn.weatherapi.com/weather/64x64/day/113.png', code: 1000 },
  { text: 'Partly cloudy', icon: '//cdn.weatherapi.com/weather/64x64/day/116.png', code: 1003 },
  { text: 'Cloudy', icon: '//cdn.weatherapi.com/weather/64x64/day/119.png', code: 1006 },
  { text: 'Overcast', icon: '//cdn.weatherapi.com/weather/64x64/day/122.png', code: 1009 },
  { text: 'Mist', icon: '//cdn.weatherapi.com/weather/64x64/day/143.png', code: 1030 },
  { text: 'Light rain', icon: '//cdn.weatherapi.com/weather/64x64/day/296.png', code: 1183 },
  { text: 'Moderate rain', icon: '//cdn.weatherapi.com/weather/64x64/day/302.png', code: 1189 },
  { text: 'Heavy rain', icon: '//cdn.weatherapi.com/weather/64x64/day/308.png', code: 1195 },
  { text: 'Thunderstorm', icon: '//cdn.weatherapi.com/weather/64x64/day/386.png', code: 1273 },
  { text: 'Fog', icon: '//cdn.weatherapi.com/weather/64x64/day/248.png', code: 1135 },
];

const hiConditions = {
  'Sunny': 'धूप', 'Partly cloudy': 'आंशिक बादल', 'Cloudy': 'बादल', 'Overcast': 'घटाटोप',
  'Mist': 'कोहरा', 'Light rain': 'हल्की बारिश', 'Moderate rain': 'मध्यम बारिश',
  'Heavy rain': 'भारी बारिश', 'Thunderstorm': 'तूफान', 'Fog': 'कोहरा',
};

const mockAQI = {
  co: 340.2, o3: 85.4, no2: 22.1, so2: 8.3, pm2_5: 42.6, pm10: 68.9,
  'us-epa-index': 2, 'gb-defra-index': 4,
};

const moonPhases = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous',
  'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];

function getCityKey(q) {
  const ql = q.toLowerCase().replace(', india', '').trim();
  const city = mockCities[ql];
  return city || mockCities.sagar;
}

function rng(seed) {
  let s = seed;
  return function (min, max, decimals = 1) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    const val = min + r * (max - min);
    return parseFloat(val.toFixed(decimals));
  };
}

function mockCurrentWeatherData(cityKey, lang) {
  const rand = rng(42);
  const ci = Math.floor(rand(0, conditions.length, 0));
  const condition = conditions[ci];
  const text = lang === 'hi' ? (hiConditions[condition.text] || condition.text) : condition.text;
  const isDay = 1;
  const now = new Date();
  return {
    location: {
      ...cityKey,
      localtime_epoch: Math.floor(now.getTime() / 1000),
      localtime: now.toISOString().replace('T', ' ').substring(0, 16),
    },
    current: {
      last_updated_epoch: Math.floor(now.getTime() / 1000),
      last_updated: now.toISOString().replace('T', ' ').substring(0, 16),
      temp_c: rand(18, 38),
      temp_f: rand(64, 100),
      is_day: isDay,
      condition: { text, icon: condition.icon, code: condition.code },
      wind_mph: rand(2, 18),
      wind_kph: rand(3, 29),
      wind_degree: Math.floor(rand(0, 360, 0)),
      wind_dir: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(rand(0, 7, 0))],
      pressure_mb: rand(1005, 1025),
      pressure_in: rand(29.6, 30.3),
      precip_mm: ci > 4 ? rand(0, 15) : 0,
      precip_in: ci > 4 ? rand(0, 0.6) : 0,
      humidity: rand(40, 90, 0),
      cloud: rand(0, 100, 0),
      feelslike_c: rand(16, 40),
      feelslike_f: rand(61, 104),
      windchill_c: rand(14, 36),
      windchill_f: rand(57, 97),
      heatindex_c: rand(18, 42),
      heatindex_f: rand(64, 108),
      dewpoint_c: rand(8, 22),
      dewpoint_f: rand(46, 72),
      vis_km: rand(5, 16),
      vis_miles: rand(3, 10),
      uv: rand(0, 11),
      gust_mph: rand(5, 30),
      gust_kph: rand(8, 48),
      air_quality: mockAQI,
    },
  };
}

function mockForecastData(cityKey, days, lang) {
  const base = mockCurrentWeatherData(cityKey, lang);
  const forecastday = [];
  for (let d = 0; d < days; d++) {
    const rand = rng(d * 100 + 7);
    const ci = Math.floor(rand(0, conditions.length, 0));
    const condition = conditions[ci];
    const text = lang === 'hi' ? (hiConditions[condition.text] || condition.text) : condition.text;
    const date = futureDate(d);
    const dd = offsetDate(d);
    const hours = [];
    for (let h = 0; h < 24; h++) {
      const hr = rng(h * 3 + d * 100);
      const hci = Math.floor(hr(0, conditions.length, 0));
      const hcond = conditions[hci];
      const htext = lang === 'hi' ? (hiConditions[hcond.text] || hcond.text) : hcond.text;
      const htemp = hr(16, 36);
      const timeStr = `${date} ${String(h).padStart(2, '0')}:00`;
      hours.push({
        time_epoch: Math.floor(new Date(`${date}T${String(h).padStart(2, '0')}:00:00`).getTime() / 1000),
        time: timeStr,
        temp_c: htemp,
        temp_f: hr(61, 97),
        condition: { text: htext, icon: hcond.icon, code: hcond.code },
        wind_mph: hr(2, 20),
        wind_kph: hr(3, 32),
        wind_degree: Math.floor(hr(0, 360, 0)),
        wind_dir: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(hr(0, 7, 0))],
        pressure_mb: hr(1005, 1025),
        pressure_in: hr(29.6, 30.3),
        precip_mm: hci > 4 ? hr(0, 10) : 0,
        precip_in: hci > 4 ? hr(0, 0.4) : 0,
        snow_cm: 0,
        humidity: hr(40, 90, 0),
        cloud: hr(0, 100, 0),
        feelslike_c: hr(14, 38),
        feelslike_f: hr(57, 100),
        windchill_c: hr(12, 34),
        windchill_f: hr(54, 93),
        heatindex_c: hr(16, 40),
        heatindex_f: hr(61, 104),
        dewpoint_c: hr(6, 20),
        dewpoint_f: hr(43, 68),
        will_it_rain: hci > 4 && hci < 9 ? 1 : 0,
        will_it_snow: 0,
        is_day: h >= 6 && h < 18 ? 1 : 0,
        vis_km: hr(5, 16),
        vis_miles: hr(3, 10),
        chance_of_rain: hci > 4 ? Math.floor(hr(20, 90, 0)) : 0,
        chance_of_snow: 0,
        gust_mph: hr(5, 28),
        gust_kph: hr(8, 45),
        uv: hr(0, 11),
      });
    }
    const maxt = Math.max(...hours.map(h => h.temp_c));
    const mint = Math.min(...hours.map(h => h.temp_c));
    const avgt = hours.reduce((s, h) => s + h.temp_c, 0) / hours.length;
    const maxw = Math.max(...hours.map(h => h.wind_kph));
    const totp = hours.reduce((s, h) => s + h.precip_mm, 0);
    const avgh = Math.round(hours.reduce((s, h) => s + h.humidity, 0) / hours.length);
    const totSnow = 0;
    forecastday.push({
      date,
      date_epoch: Math.floor(new Date(date).getTime() / 1000),
      day: {
        maxtemp_c: maxt, maxtemp_f: maxt * 9 / 5 + 32,
        mintemp_c: mint, mintemp_f: mint * 9 / 5 + 32,
        avgtemp_c: avgt, avgtemp_f: avgt * 9 / 5 + 32,
        maxwind_mph: maxw * 0.621, maxwind_kph: maxw,
        totalprecip_mm: totp, totalprecip_in: totp / 25.4,
        totalsnow_cm: totSnow,
        avgvis_km: 10, avgvis_miles: 6,
        avghumidity: avgh,
        condition: { text, icon: condition.icon, code: condition.code },
        uv: rand(0, 11),
        daily_will_it_rain: ci > 4 ? 1 : 0,
        daily_will_it_snow: 0,
        daily_chance_of_rain: ci > 4 ? Math.floor(rand(30, 90, 0)) : 0,
        daily_chance_of_snow: 0,
      },
      astro: {
        sunrise: '06:15 AM', sunset: '06:45 PM',
        moonrise: '08:30 PM', moonset: '07:45 AM',
        moon_phase: moonPhases[d % moonPhases.length],
        moon_illumination: `${Math.floor(rand(0, 100, 0))}`,
        is_moon_up: d % 2 === 0 ? 1 : 0,
        is_sun_up: 1,
      },
      air_quality: mockAQI,
      hour: hours,
    });
  }
  return {
    location: { ...cityKey, localtime_epoch: base.location.localtime_epoch, localtime: base.location.localtime },
    current: base.current,
    forecast: { forecastday },
  };
}

const mockSearchResults = [
  { id: 2801268, name: 'Sagar', region: 'Madhya Pradesh', country: 'India', lat: 23.84, lon: 78.74, url: 'sagar-madhya-pradesh-india' },
  { id: 2801269, name: 'Bhopal', region: 'Madhya Pradesh', country: 'India', lat: 23.25, lon: 77.41, url: 'bhopal-madhya-pradesh-india' },
  { id: 2801270, name: 'Indore', region: 'Madhya Pradesh', country: 'India', lat: 22.71, lon: 75.86, url: 'indore-madhya-pradesh-india' },
  { id: 2801271, name: 'Jabalpur', region: 'Madhya Pradesh', country: 'India', lat: 23.17, lon: 79.95, url: 'jabalpur-madhya-pradesh-india' },
  { id: 2801272, name: 'Gwalior', region: 'Madhya Pradesh', country: 'India', lat: 26.21, lon: 78.17, url: 'gwalior-madhya-pradesh-india' },
  { id: 2801273, name: 'Ujjain', region: 'Madhya Pradesh', country: 'India', lat: 23.17, lon: 75.77, url: 'ujjain-madhya-pradesh-india' },
  { id: 2801274, name: 'Delhi', region: 'Delhi', country: 'India', lat: 28.7, lon: 77.1, url: 'delhi-india' },
  { id: 2801275, name: 'Mumbai', region: 'Maharashtra', country: 'India', lat: 19.07, lon: 72.87, url: 'mumbai-maharashtra-india' },
  { id: 2801276, name: 'Bangalore', region: 'Karnataka', country: 'India', lat: 12.97, lon: 77.59, url: 'bangalore-karnataka-india' },
  { id: 2801277, name: 'Kolkata', region: 'West Bengal', country: 'India', lat: 22.57, lon: 88.36, url: 'kolkata-west-bengal-india' },
  { id: 2801278, name: 'Chennai', region: 'Tamil Nadu', country: 'India', lat: 13.08, lon: 80.27, url: 'chennai-tamil-nadu-india' },
  { id: 2801279, name: 'Hyderabad', region: 'Telangana', country: 'India', lat: 17.38, lon: 78.48, url: 'hyderabad-telangana-india' },
  { id: 2801280, name: 'Pune', region: 'Maharashtra', country: 'India', lat: 18.52, lon: 73.85, url: 'pune-maharashtra-india' },
  { id: 2801281, name: 'Lucknow', region: 'Uttar Pradesh', country: 'India', lat: 26.84, lon: 80.94, url: 'lucknow-uttar-pradesh-india' },
  { id: 2801282, name: 'Nagpur', region: 'Maharashtra', country: 'India', lat: 21.14, lon: 79.08, url: 'nagpur-maharashtra-india' },
  { id: 2801283, name: 'Jaipur', region: 'Rajasthan', country: 'India', lat: 26.91, lon: 75.78, url: 'jaipur-rajasthan-india' },
  { id: 2801284, name: 'Ahmedabad', region: 'Gujarat', country: 'India', lat: 23.02, lon: 72.57, url: 'ahmedabad-gujarat-india' },
  { id: 2801285, name: 'Surat', region: 'Gujarat', country: 'India', lat: 21.17, lon: 72.83, url: 'surat-gujarat-india' },
];

export async function searchLocations(query) {
  if (!query || query.length < 2) return [];
  if (!API_KEY) {
    const q = query.toLowerCase();
    return mockSearchResults.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.region.toLowerCase().includes(q) ||
      r.country.toLowerCase().includes(q)
    ).slice(0, 6);
  }
  const res = await fetch(`${BASE_URL}/search.json?key=${API_KEY}&q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Search failed');
  return res.json();
}

export async function getCurrentWeather(location, lang = 'en') {
  if (!API_KEY) {
    const cityKey = getCityKey(location);
    const data = mockCurrentWeatherData(cityKey, lang);
    return { success: true, data };
  }
  const res = await fetch(`${BASE_URL}/current.json?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=yes&lang=${lang}`);
  if (!res.ok) throw new Error('Failed to fetch current weather');
  const data = await res.json();
  return { success: true, data };
}

export async function getForecast(location, days = 7, lang = 'en') {
  if (!API_KEY) {
    const cityKey = getCityKey(location);
    const data = mockForecastData(cityKey, days, lang);
    return { success: true, data };
  }
  const res = await fetch(`${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(location)}&days=${days}&aqi=yes&alerts=yes&lang=${lang}`);
  if (!res.ok) throw new Error('Failed to fetch forecast');
  const data = await res.json();
  return { success: true, data };
}

export async function getAstronomy(location, date, lang = 'en') {
  const dt = date || today();
  if (!API_KEY) {
    const cityKey = getCityKey(location);
    const d = new Date();
    const moonIdx = d.getDate() % moonPhases.length;
    return {
      success: true,
      data: {
        location: { ...cityKey, localtime_epoch: Math.floor(d.getTime() / 1000), localtime: d.toISOString().replace('T', ' ').substring(0, 16) },
        astronomy: {
          astro: {
            sunrise: '06:15 AM', sunset: '06:45 PM',
            moonrise: '08:30 PM', moonset: '07:45 AM',
            moon_phase: moonPhases[moonIdx],
            moon_illumination: `${(moonIdx / moonPhases.length * 100).toFixed(0)}`,
            is_moon_up: d.getHours() >= 20 || d.getHours() < 7 ? 1 : 0,
            is_sun_up: d.getHours() >= 6 && d.getHours() < 18 ? 1 : 0,
          }
        }
      }
    };
  }
  const res = await fetch(`${BASE_URL}/astronomy.json?key=${API_KEY}&q=${encodeURIComponent(location)}&dt=${dt}&lang=${lang}`);
  if (!res.ok) throw new Error('Failed to fetch astronomy');
  const data = await res.json();
  return { success: true, data };
}

export function getMockAlerts() {
  return {
    alerts: {
      alert: [
        {
          headline: 'Heat Wave Warning for Central India',
          msgtype: 'Alert',
          severity: 'Moderate',
          urgency: 'Expected',
          areas: 'Madhya Pradesh; Maharashtra; Rajasthan',
          category: 'Met',
          certainty: 'Likely',
          event: 'Heat Wave',
          note: 'Temperatures expected to exceed 42°C in coming days',
          effective: new Date().toISOString(),
          expires: new Date(Date.now() + 86400000 * 2).toISOString(),
          desc: 'Heat wave conditions are very likely to prevail over parts of Madhya Pradesh, Maharashtra and Rajasthan during the next 48 hours. Maximum temperatures are expected to be 4-6°C above normal.',
          instruction: 'Avoid heat exposure, keep hydrated, and protect livestock from direct sunlight. Postpone outdoor agricultural activities during peak heat hours (11 AM - 4 PM).',
        },
      ],
    },
  };
}

export function isApiKeySet() {
  return !!API_KEY;
}
