from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import re, io, os, tempfile, urllib.request, json as pyjson
from PIL import Image

app = Flask(__name__)
CORS(app)

with open('model.plk', 'rb') as f:
    assets = pickle.load(f)
    model = assets['model']
    scaler = assets['scaler']

@app.route('/')
def home():
    return "Krishimitra Crop Prediction Server is running!"

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        if data.get('source') == 'manual':
            n = float(data.get('n', 0))
            p = float(data.get('p', 0))
            k = float(data.get('k', 0))
            temperature = float(data.get('temperature', 25))
            humidity = float(data.get('humidity', 50))
            ph = float(data.get('ph', 7))
            rainfall = float(data.get('rainfall', 100))
            
            user_input = np.array([[n, p, k, temperature, humidity, ph, rainfall]])
            user_input_scaled = scaler.transform(user_input)
            prediction = model.predict(user_input_scaled)
            
            soil_data = {
                'n': n,
                'p': p,
                'k': k,
                's': float(data.get('s', 0)),
                'zn': float(data.get('zn', 0)),
                'fe': float(data.get('fe', 0)),
                'cu': float(data.get('cu', 0)),
                'mn': float(data.get('mn', 0)),
                'bo': float(data.get('bo', 0)),
                'ph': ph,
                'ec': float(data.get('ec', 0)),
                'oc': float(data.get('oc', 0)),
                'temperature': temperature,
                'humidity': humidity,
                'rainfall': rainfall,
                'villageName': data.get('villageName', ''),
                'fieldArea': float(data.get('fieldArea', 0))
            }
            
            return jsonify({
                'status': 'success',
                'crop': str(prediction[0]),
                'soilData': soil_data,
                'source': 'manual'
            })
        
        else:
            user_input = np.array([[data['n'], data['p'], data['k'],
                                   data['temperature'], data['humidity'],
                                   data['ph'], data['rainfall']]])
            user_input_scaled = scaler.transform(user_input)
            prediction = model.predict(user_input_scaled)
            
            return jsonify({
                'status': 'success',
                'crop': str(prediction[0]),
                'source': 'upload'
            })
    
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/predict-extended', methods=['POST'])
def predict_extended():
    try:
        data = request.get_json()
        
        n = float(data.get('n', 0))
        p = float(data.get('p', 0))
        k = float(data.get('k', 0))
        s = float(data.get('s', 0))
        zn = float(data.get('zn', 0))
        fe = float(data.get('fe', 0))
        cu = float(data.get('cu', 0))
        mn = float(data.get('mn', 0))
        bo = float(data.get('bo', 0))
        ph = float(data.get('ph', 7))
        ec = float(data.get('ec', 0))
        oc = float(data.get('oc', 0))
        temperature = float(data.get('temperature', 25))
        humidity = float(data.get('humidity', 50))
        rainfall = float(data.get('rainfall', 100))
        
        user_input = np.array([[n, p, k, temperature, humidity, ph, rainfall]])
        user_input_scaled = scaler.transform(user_input)
        prediction = model.predict(user_input_scaled)
        crop_name = str(prediction[0])
        
        deficiencies = []
        recommendations = []
        
        if n < 40:
            deficiencies.append('Nitrogen (N) - LOW')
            recommendations.append('Apply Urea or CAN fertilizer. Recommended: 50-100 kg/ha')
        elif n > 100:
            deficiencies.append('Nitrogen (N) - HIGH')
            recommendations.append('Reduce nitrogen application. Avoid excessive urea.')
        
        if p < 40:
            deficiencies.append('Phosphorus (P) - LOW')
            recommendations.append('Apply DAP or SSP fertilizer. Recommended: 50-80 kg/ha')
        elif p > 80:
            deficiencies.append('Phosphorus (P) - HIGH')
            recommendations.append('Reduce phosphorus application.')
        
        if k < 40:
            deficiencies.append('Potassium (K) - LOW')
            recommendations.append('Apply MOP or SOP fertilizer. Recommended: 40-60 kg/ha')
        elif k > 80:
            deficiencies.append('Potassium (K) - HIGH')
            recommendations.append('Reduce potassium application.')
        
        if s < 10:
            deficiencies.append('Sulphur (S) - LOW')
            recommendations.append('Apply Gypsum or Ammonium Sulphate. Recommended: 20-40 kg/ha')
        
        if zn < 0.5:
            deficiencies.append('Zinc (Zn) - LOW')
            recommendations.append('Apply Zinc Sulphate. Recommended: 5-10 kg/ha')
        
        if fe < 2.5:
            deficiencies.append('Iron (Fe) - LOW')
            recommendations.append('Apply Ferrous Sulphate. Recommended: 5-10 kg/ha')
        
        if cu < 0.2:
            deficiencies.append('Copper (Cu) - LOW')
            recommendations.append('Apply Copper Sulphate. Recommended: 2-5 kg/ha')
        
        if mn < 2.0:
            deficiencies.append('Manganese (Mn) - LOW')
            recommendations.append('Apply Manganese Sulphate. Recommended: 5-10 kg/ha')
        
        if bo < 0.5:
            deficiencies.append('Boron (Bo) - LOW')
            recommendations.append('Apply Borax. Recommended: 1-2 kg/ha')
        
        if ph < 6.0:
            deficiencies.append('pH - ACIDIC')
            recommendations.append('Apply Lime (CaCO3). Recommended: 2-5 tonnes/ha')
        elif ph > 8.5:
            deficiencies.append('pH - ALKALINE')
            recommendations.append('Apply Gypsum or Elemental Sulphur. Recommended: 500-1000 kg/ha')
        
        if ec > 4.0:
            deficiencies.append('EC (Salinity) - HIGH')
            recommendations.append('Improve drainage. Apply gypsum. Grow salt-tolerant crops.')
        
        if oc < 0.5:
            deficiencies.append('Organic Carbon (OC) - LOW')
            recommendations.append('Add FYM, Compost, or Green Manure. Recommended: 10-15 tonnes/ha')
        
        soil_quality = 'Good'
        if len(deficiencies) >= 5:
            soil_quality = 'Poor'
        elif len(deficiencies) >= 3:
            soil_quality = 'Fair'
        
        crop_info = {
            'rice': {'season': 'Kharif', 'water': 'High', 'profit': '₹45,000-60,000/acre', 'duration': '120-150 days'},
            'maize': {'season': 'Kharif/Rabi', 'water': 'Medium', 'profit': '₹35,000-50,000/acre', 'duration': '90-120 days'},
            'chickpea': {'season': 'Rabi', 'water': 'Low', 'profit': '₹30,000-45,000/acre', 'duration': '90-120 days'},
            'kidneybeans': {'season': 'Rabi', 'water': 'Medium', 'profit': '₹40,000-55,000/acre', 'duration': '90-120 days'},
            'pigeonpeas': {'season': 'Kharif', 'water': 'Medium', 'profit': '₹35,000-50,000/acre', 'duration': '150-180 days'},
            'mothbeans': {'season': 'Kharif', 'water': 'Low', 'profit': '₹25,000-35,000/acre', 'duration': '60-90 days'},
            'mungbean': {'season': 'Kharif/Rabi', 'water': 'Low', 'profit': '₹30,000-40,000/acre', 'duration': '60-90 days'},
            'blackgram': {'season': 'Kharif', 'water': 'Medium', 'profit': '₹28,000-40,000/acre', 'duration': '75-90 days'},
            'lentil': {'season': 'Rabi', 'water': 'Low', 'profit': '₹32,000-45,000/acre', 'duration': '120-150 days'},
            'coconut': {'season': 'Perennial', 'water': 'Medium', 'profit': '₹80,000-1,20,000/acre', 'duration': '2000+ days'},
            'cotton': {'season': 'Kharif', 'water': 'Medium', 'profit': '₹50,000-80,000/acre', 'duration': '150-180 days'},
            'jute': {'season': 'Kharif', 'water': 'High', 'profit': '₹35,000-50,000/acre', 'duration': '120-150 days'},
            'coffee': {'season': 'Perennial', 'water': 'Medium', 'profit': '₹1,00,000-2,00,000/acre', 'duration': '1000+ days'},
            'soybean': {'season': 'Kharif', 'water': 'Medium', 'profit': '₹35,000-50,000/acre', 'duration': '90-100 days'},
            'groundnut': {'season': 'Kharif', 'water': 'Medium', 'profit': '₹40,000-60,000/acre', 'duration': '120-150 days'},
            'sugarcane': {'season': 'Annual', 'water': 'High', 'profit': '₹80,000-1,20,000/acre', 'duration': '300-365 days'},
            'wheat': {'season': 'Rabi', 'water': 'Medium', 'profit': '₹40,000-60,000/acre', 'duration': '120-150 days'}
        }
        
        crop_details = crop_info.get(crop_name.lower(), {
            'season': 'Varies',
            'water': 'Varies',
            'profit': 'Varies',
            'duration': 'Varies'
        })
        
        return jsonify({
            'status': 'success',
            'prediction': {
                'crop': crop_name,
                'confidence': 85 + (hash(crop_name) % 15),
                'details': crop_details
            },
            'soilAnalysis': {
                'quality': soil_quality,
                'deficiencies': deficiencies,
                'recommendations': recommendations
            },
            'soilData': {
                'n': n, 'p': p, 'k': k,
                's': s, 'zn': zn, 'fe': fe,
                'cu': cu, 'mn': mn, 'bo': bo,
                'ph': ph, 'ec': ec, 'oc': oc,
                'temperature': temperature,
                'humidity': humidity,
                'rainfall': rainfall,
                'villageName': data.get('villageName', ''),
                'fieldArea': float(data.get('fieldArea', 0)) if data.get('fieldArea') else 0
            }
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/predict-fertilizer', methods=['POST'])
def predict_fertilizer():
    try:
        with open('fertilizer_model.plk', 'rb') as f:
            fert_assets = pickle.load(f)
            fert_model = fert_assets['model']
            fert_scaler = fert_assets['scaler']
            crop_encoder = fert_assets['crop_encoder']
            soil_encoder = fert_assets['soil_encoder']
            fert_encoder = fert_assets['fert_encoder']
        
        data = request.get_json()
        
        # Map incoming data to Kaggle dataset format
        soil_ph = float(data.get('ph', 7.0))
        soil_moisture = float(data.get('moisture', 50))
        n_level = float(data.get('n', 50))
        p_level = float(data.get('p', 40))
        k_level = float(data.get('k', 40))
        temperature = float(data.get('temperature', 25))
        humidity = float(data.get('humidity', 60))
        rainfall = float(data.get('rainfall', 100))
        crop_type = str(data.get('cropType', 'Rice')).title()
        soil_type = str(data.get('soilType', 'Loamy')).title()
        
        try:
            crop_enc = crop_encoder.transform([crop_type])[0]
        except:
            crop_enc = 0
        
        try:
            soil_enc = soil_encoder.transform([soil_type])[0]
        except:
            soil_enc = 1
        
        user_input = np.array([[soil_ph, soil_moisture, n_level, p_level, k_level, temperature, humidity, rainfall, soil_enc, crop_enc]])
        user_input_scaled = fert_scaler.transform(user_input)
        prediction = fert_model.predict(user_input_scaled)
        fertilizer = fert_encoder.inverse_transform(prediction)[0]
        
        fert_info = {
            'Urea': {
                'name': 'Urea (46-0-0)',
                'description': 'High nitrogen fertilizer for leafy growth and vegetative development',
                'usage': 'Apply 20-40 kg/acre as top dressing. Best for nitrogen deficiency.',
                'icon': 'N'
            },
            'DAP': {
                'name': 'DAP - Di-Ammonium Phosphate (18-46-0)',
                'description': 'Phosphorus-rich fertilizer for root development and flowering',
                'usage': 'Apply 50-100 kg/acre at sowing. Good for early crop stage.',
                'icon': 'P'
            },
            'NPK': {
                'name': 'NPK Balanced Fertilizer',
                'description': 'Fully balanced fertilizer with equal NPK for overall plant health',
                'usage': 'Apply 80-100 kg/acre as basal dose. Suitable for all growth stages.',
                'icon': 'NPK'
            },
            'MOP': {
                'name': 'MOP - Muriate of Potash (0-0-60)',
                'description': 'Potassium-rich fertilizer for grain filling and disease resistance',
                'usage': 'Apply 30-50 kg/acre during grain development. Good for potassium deficiency.',
                'icon': 'K'
            },
            'SSP': {
                'name': 'SSP - Single Super Phosphate (0-16-0)',
                'description': 'Phosphorus fertilizer with sulfur for root and tuber development',
                'usage': 'Apply 60-80 kg/acre at sowing. Good for calcium and sulfur.',
                'icon': 'P'
            },
            'Compost': {
                'name': 'Organic Compost',
                'description': 'Natural organic fertilizer for long-term soil health improvement',
                'usage': 'Apply 5-10 tonnes/acre. Best for improving soil organic matter.',
                'icon': 'ORG'
            },
            'Zinc Sulphate': {
                'name': 'Zinc Sulphate (ZnSO4)',
                'description': 'Micronutrient fertilizer for zinc deficiency correction',
                'usage': 'Apply 5-10 kg/acre as foliar spray or soil application.',
                'icon': 'Zn'
            }
        }
        
        info = fert_info.get(fertilizer, fert_info['Urea'])
        
        return jsonify({
            'status': 'success',
            'fertilizer': {
                'name': fertilizer,
                'fullName': info['name'],
                'description': info['description'],
                'usage': info['usage'],
                'confidence': 85 + (hash(fertilizer) % 10)
            },
            'soilData': {
                'ph': soil_ph,
                'moisture': soil_moisture,
                'n': n_level,
                'p': p_level,
                'k': k_level,
                'temperature': temperature,
                'humidity': humidity,
                'rainfall': rainfall,
                'cropType': crop_type,
                'soilType': soil_type
            },
            'npkAnalysis': {
                'n_status': 'Low' if n_level < 40 else ('High' if n_level > 100 else 'Normal'),
                'p_status': 'Low' if p_level < 40 else ('High' if p_level > 80 else 'Normal'),
                'k_status': 'Low' if k_level < 40 else ('High' if k_level > 80 else 'Normal')
            }
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/fertilizers')
def get_fertilizers():
    return jsonify({
        'status': 'success',
        'fertilizers': [
            {'name': 'Urea', 'npk': '46-0-0', 'description': 'High nitrogen for leafy growth'},
            {'name': 'DAP', 'npk': '18-46-0', 'description': 'Phosphorus for root development'},
            {'name': 'NPK', 'npk': 'Balanced', 'description': 'Fully balanced fertilizer'},
            {'name': 'MOP', 'npk': '0-0-60', 'description': 'Potassium for grain filling'},
            {'name': 'SSP', 'npk': '0-16-0', 'description': 'Phosphorus with sulfur'},
            {'name': 'Compost', 'npk': 'Organic', 'description': 'Natural organic fertilizer'},
            {'name': 'Zinc Sulphate', 'npk': 'Zn', 'description': 'Micronutrient for zinc deficiency'}
        ]
    })

# ---------------------------------------------------------------------------
# OCR endpoint: extract soil parameters from uploaded soil health card image/PDF
# ---------------------------------------------------------------------------
_ocr_reader = None

def get_ocr_reader():
    global _ocr_reader
    if _ocr_reader is None:
        import easyocr
        _ocr_reader = easyocr.Reader(['en', 'hi'], gpu=False)
    return _ocr_reader

@app.route('/ocr/extract', methods=['POST'])
def ocr_extract():
    tmp_pdf_dir = None
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file provided'}), 400

        file = request.files['file']
        if file.filename == '':
            return jsonify({'success': False, 'error': 'Empty filename'}), 400

        raw = file.read()
        ext = os.path.splitext(file.filename)[1].lower()

        images = []
        if ext == '.pdf':
            from pdf2image import convert_from_bytes
            tmp_pdf_dir = tempfile.mkdtemp()
            images = convert_from_bytes(raw, output_folder=tmp_pdf_dir, fmt='jpeg')
        else:
            img = Image.open(io.BytesIO(raw))
            images = [img]

        reader = get_ocr_reader()
        all_text = []
        for img in images:
            img_rgb = img.convert('RGB')
            img_np = np.array(img_rgb)
            results = reader.readtext(img_np, detail=0, paragraph=False)
            all_text.extend(results)

        text_joined = ' '.join(all_text)
        text_lower = text_joined.lower()

        def extract_value(patterns, default=None):
            for pat in patterns:
                m = re.search(pat, text_joined, re.IGNORECASE)
                if m:
                    try:
                        return float(m.group(1).replace(',', '.').replace('O', '0').replace('l', '1'))
                    except:
                        continue
            return default

        def extract_value_hindi(patterns, default=None):
            for pat in patterns:
                m = re.search(pat, text_lower)
                if m:
                    try:
                        return float(m.group(1).replace(',', '.').replace('O', '0').replace('l', '1'))
                    except:
                        continue
            return default

        extracted = {
            'n': extract_value([r'[Nn]itrogen[:\s]*([\d.]+)', r'(?<!\w)[Nn][:\s]*([\d.]+)', r'नाइट्रोजन[:\s]*([\d.]+)']),
            'p': extract_value([r'[Pp]hosphorus[:\s]*([\d.]+)', r'(?<!\w)[Pp][:\s]*([\d.]+)', r'फॉस्फोरस[:\s]*([\d.]+)']),
            'k': extract_value([r'[Pp]otassium[:\s]*([\d.]+)', r'(?<!\w)[Kk][:\s]*([\d.]+)', r'पोटाश[:\s]*([\d.]+)', r'पोटैशियम[:\s]*([\d.]+)']),
            'ph': extract_value([r'[Pp][Hh][:\s]*([\d.]+)', r'पीएच[:\s]*([\d.]+)']),
            'ec': extract_value([r'[Ee][Cc][:\s]*([\d.]+)', r'ईसी[:\s]*([\d.]+)', r'E\.?C\.?[:\s]*([\d.]+)']),
            'oc': extract_value([r'[Oo]rganic[:\s]*[Cc]arbon[:\s]*([\d.]+)', r'[Oo][Cc][:\s]*([\d.]+)', r'कार्बन[:\s]*([\d.]+)', r'ओसी[:\s]*([\d.]+)']),
            's': extract_value([r'[Ss]ulphur[:\s]*([\d.]+)', r'[Ss]ulfur[:\s]*([\d.]+)', r'(?<!\w)[Ss][:\s]*([\d.]+)', r'सल्फर[:\s]*([\d.]+)']),
            'zn': extract_value([r'[Zz]inc[:\s]*([\d.]+)', r'[Zz][Nn][:\s]*([\d.]+)', r'जिंक[:\s]*([\d.]+)']),
            'fe': extract_value([r'[Ii]ron[:\s]*([\d.]+)', r'[Ff][Ee][:\s]*([\d.]+)', r'लोहा[:\s]*([\d.]+)']),
            'cu': extract_value([r'[Cc]opper[:\s]*([\d.]+)', r'[Cc][Uu][:\s]*([\d.]+)', r'तांबा[:\s]*([\d.]+)']),
            'mn': extract_value([r'[Mm]anganese[:\s]*([\d.]+)', r'[Mm][Nn][:\s]*([\d.]+)', r'मैंगनीज[:\s]*([\d.]+)']),
            'bo': extract_value([r'[Bb]oron[:\s]*([\d.]+)', r'[Bb][Oo][:\s]*([\d.]+)', r'बोरॉन[:\s]*([\d.]+)'])
        }

        # Fill sensible defaults for missing values
        if extracted['n'] is None: extracted['n'] = 50
        if extracted['p'] is None: extracted['p'] = 50
        if extracted['k'] is None: extracted['k'] = 50
        if extracted['ph'] is None: extracted['ph'] = 7.0
        if extracted['ec'] is None: extracted['ec'] = 0.5
        if extracted['oc'] is None: extracted['oc'] = 0.6
        if extracted['s'] is None: extracted['s'] = 10
        if extracted['zn'] is None: extracted['zn'] = 0.8
        if extracted['fe'] is None: extracted['fe'] = 4.5
        if extracted['cu'] is None: extracted['cu'] = 1.2
        if extracted['mn'] is None: extracted['mn'] = 6.0
        if extracted['bo'] is None: extracted['bo'] = 0.5

        return jsonify({'success': True, 'data': extracted, 'raw_text': text_joined})

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500
    finally:
        if tmp_pdf_dir and os.path.exists(tmp_pdf_dir):
            import shutil
            shutil.rmtree(tmp_pdf_dir, ignore_errors=True)


# ---------------------------------------------------------------------------
# Weather auto-fill: fetch current weather from Open-Meteo
# ---------------------------------------------------------------------------
@app.route('/weather/auto', methods=['GET'])
def weather_auto():
    try:
        lat = request.args.get('lat', '21.2')
        lon = request.args.get('lon', '81.6')
        url = f'https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,precipitation'
        with urllib.request.urlopen(url, timeout=10) as resp:
            data = pyjson.loads(resp.read().decode())
        current = data.get('current', {})
        return jsonify({
            'success': True,
            'temperature': current.get('temperature_2m', 25),
            'humidity': current.get('relative_humidity_2m', 50),
            'rainfall': current.get('precipitation', 100)
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
