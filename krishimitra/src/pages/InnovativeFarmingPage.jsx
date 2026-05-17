import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './InnovativeFarmingPage.css';

const InnovativeFarmingPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('mushroom');
  const [expandedPlants, setExpandedPlants] = useState(new Set(['rosemary']));

  const togglePlant = (plantId) => {
    setExpandedPlants((prev) => {
      const next = new Set(prev);
      if (next.has(plantId)) {
        next.delete(plantId);
      } else {
        next.add(plantId);
      }
      return next;
    });
  };

  const tabs = [
    { id: 'mushroom', label: t('Mushroom', 'मशरूम'), icon: '🍄' },
    { id: 'medicinal', label: t('Medicinal Plants', 'औषधीय पौधे'), icon: '🌿' },
  ];

  const medicinalPlants = [
    {
      id: 'rosemary',
      name: t('Rosemary', 'रोजमेरी'),
      icon: '🌿',
      preview: t('Aromatic herb – Oil, cosmetics, culinary', 'सुगंधित जड़ी बूटी – तेल, सौंदर्य प्रसाधन, पाक'),
    },
    {
      id: 'ashwagandha',
      name: t('Ashwagandha', 'अश्वगंधा'),
      icon: '🌱',
      preview: t('Indian Ginseng – Ayurvedic rejuvenator', 'भारतीय जिनसेंग – आयुर्वेदिक कायाकल्प'),
    },
    {
      id: 'brahmi',
      name: t('Brahmi', 'ब्राह्मी'),
      icon: '🌊',
      preview: t('Memory enhancer – Nerve tonic', 'स्मरण शक्ति बढ़ाने वाला – तंत्रिका टॉनिक'),
    },
    {
      id: 'kalmegh',
      name: t('Kalmegh', 'कालमेघ'),
      icon: '💚',
      preview: t('King of Bitters – Liver & fever treatment', 'कड़वा राजा – यकृत और बुखार का इलाज'),
    },
    {
      id: 'turmeric',
      name: t('Turmeric', 'हल्दी'),
      icon: '🟡',
      preview: t('Indian Saffron – Anti-cancer spice', 'भारतीय केसर – एंटी-कैंसर मसाला'),
    },
  ];

  const ashwagandhaInfo = {
    basics: [
      { label: t('Scientific Name', 'वैज्ञानिक नाम'), value: 'Withania somnifera (विथानिया सोम्निफेरा)' },
      { label: t('Common Name', 'सामान्य नाम'), value: t('Indian Ginseng', 'भारतीय जिनसेंग') },
      { label: t('Economic Part', 'आर्थिक भाग'), value: t('Roots, seeds, leaves', 'जड़ें, बीज, पत्तियां') },
      { label: t('Medicinal System', 'औषधीय प्रणाली'), value: t('Ayurveda & Unani', 'आयुर्वेद और उनानी') },
    ],
    medicinalProperties: [
      t('Best rejuvenating agent in Ayurveda', 'आयुर्वेद में सबसे अच्छा कायाकल्प एजेंट'),
      t('Treats rheumatic pain, joint inflammation, nervous disorders, epilepsy', 'गठिया दर्द, जोड़ों की सूजन, तंत्रिका विकार, मिर्गी का इलाज'),
      t('Roots used as tonic, sedative, for senile debility and ulcers', 'जड़ें टॉनिक, शांतिदायक, वृद्धावस्था की कमजोरी और अल्सर में उपयोग'),
      t('Leaves applied for carbuncles, inflammation, conjunctivitis', 'पत्तियां फोड़े, सूजन, नेत्रश्लेष्मलाशोथ में उपयोग'),
      t('Used in herbal tea, powders, tablets, syrups', 'हर्बल चाय, पाउडर, गोलियां, सिरप में उपयोग'),
    ],
    soilClimate: [
      { label: t('Soil', 'मिट्टी'), value: t('Sandy loam/light red soil, pH 7.5-8.0, good drainage', 'बलुई दोम/हल्की लाल मिट्टी, pH 7.5-8.0, अच्छी जल निकासी') },
      { label: t('Climate', 'जलवायु'), value: t('Semi-tropical, 500-750mm rainfall', 'अर्ध-उष्णकटिबंधीय, 500-750mm वर्षा') },
      { label: t('Temperature', 'तापमान'), value: '20-38°C (tolerates 10°C) (20-38°C, 10°C सहन करता है)' },
      { label: t('Altitude', 'ऊंचाई'), value: t('Sea level to 1500m', 'समुद्र तल से 1500m तक') },
      { label: t('Major States', 'प्रमुख राज्य'), value: t('MP, Rajasthan, Punjab, Haryana, UP, Gujarat, Maharashtra', 'MP, राजस्थान, पंजाब, हरियाणा, UP, गुजरात, महाराष्ट्र') },
    ],
    variety: [
      t('Jawahar variety: High alkaloid, short stature, suitable for high density planting', 'जवाहर किस्म: उच्च एल्कलॉइड, छोटा कद, उच्च घनत्व रोपण के लिए उपयुक्त'),
      t('Matures in 180 days', '180 दिनों में पकती है'),
      t('Total withanolides content: 0.30% in dry roots', 'सूखी जड़ों में कुल विथानोलाइड्स सामग्री: 0.30%'),
    ],
    propagation: [
      t('Propagated by seeds', 'बीजों द्वारा प्रचार'),
      t('Nursery: June-July, 35 days old seedlings transplanted', 'नर्सरी: जून-जुलाई, 35 दिन की पौध प्रत्यारोपित'),
      t('Seed rate: 5 kg/ha (transplanting), 10-12 kg/ha (broadcasting)', 'बीज दर: 5 kg/ha (प्रत्यारोपण), 10-12 kg/ha (बोआई)'),
      t('Seed treatment: Carbendazim to control wilt and seed-borne diseases', 'बीज उपचार: झुलसा और बीजनित रोगों के लिए Carbendazim'),
      t('Spacing: 60cm × 30cm (55,000 plants/ha)', 'दूरी: 60cm × 30cm (55,000 पौध/हेक्टेयर)'),
      t('Sowing depth: 1-3 cm, cover with light soil', 'बोवाई गहराई: 1-3 cm, हल्की मिट्टी से ढकें'),
    ],
    manure: [
      { label: t('FYM', 'FYM'), value: '10 tonnes/ha (10 टन/हेक्टेयर)' },
      { label: t('Vermicompost', 'वर्मीकंपोस्ट'), value: '1 tonne/ha (1 टन/हेक्टेयर)' },
      { label: t('Nitrogen', 'नाइट्रोजन'), value: '15 kg/ha (15 kg/हेक्टेयर)' },
      { label: t('Phosphorus', 'फास्फोरस'), value: '15 kg/ha (15 kg/हेक्टेयर)' },
    ],
    irrigation: [
      t('Excess rainfall or water is harmful', 'अधिक वर्षा या पानी हानिकारक है'),
      t('Light shower after transplanting ensures better establishment', 'प्रत्यारोपण के बाद हल्की बारिश बेहतर स्थापना सुनिश्चित करती है'),
      t('Life-saving irrigation may be applied if required', 'आवश्यकता होने पर जीवन रक्षक सिंचाई'),
      t('Under irrigated conditions: Once in 10 days', 'सिंचित स्थिति में: 10 दिनों में एक बार'),
    ],
    cropProtection: [
      t('No serious pest reported', 'कोई गंभीर कीट रिपोर्ट नहीं'),
      t('Insect damage: 2-3 sprays of Rogor or Nuvan @ 0.6%', 'कीट नुकसान: 2-3 बार Rogor या Nuvan @ 0.6% छिड़काव'),
      t('Aphids & mites: 0.5% malathion + 0.1-0.3% kelthane at 10-15 day intervals', 'एफिड और माइट: 0.5% मालाथियान + 0.1-0.3% केलथेन 10-15 दिन के अंतराल पर'),
      t('Seedling rot/blight in high temp & humidity – use disease-free seeds', 'उच्च तापमान और आर्द्रता में पौध सड़न/झुलसा – रोग मुक्त बीज उपयोग करें'),
      t('Apply Carbofuran @ 2-2.5 kg/ha at sowing or use neem cake', 'बोवाई पर Carbofuran @ 2-2.5 kg/ha या नीम की खली उपयोग करें'),
    ],
    harvesting: [
      t('Harvest at 150-180 days after sowing (January-March)', 'बोवाई के 150-180 दिनों में कटाई (जनवरी-मार्च)'),
      t('Maturity: Leaves dry out, berries turn yellow-red', 'पक्कावट: पत्तियां सूख जाती हैं, बेरी पीली-लाल हो जाती हैं'),
      t('Dig out roots carefully without damaging lateral roots', 'पार्श्व जड़ों को नुकसान पहुंचाए बिना सावधानी से जड़ें खोदें'),
      t('Cut stem 1-2 cm above ground, wash roots', 'जमीन से 1-2 cm ऊपर तना काटें, जड़ें धोएं'),
      t('Cut into 7-10 cm pieces, dry to 10-12% moisture', '7-10 cm टुकड़ों में काटें, 10-12% नमी तक सुखाएं'),
      t('Grade roots: A (upto 7cm, 1-1.5cm dia), B, C, Lower', 'जड़ों की ग्रेडिंग: A (7cm तक, 1-1.5cm व्यास), B, C, निम्न'),
      t('Store in tin containers to avoid moisture & fungal attack', 'नमी और फफूंदी से बचाने के लिए टिन容器中 स्टोर करें'),
    ],
    yield: [
      { product: t('Dry Roots', 'सूखी जड़ें'), value: '3-5 quintals/ha (max 6.5-7 quintals)' },
      { product: t('Seeds', 'बीज'), value: '50-75 kg/ha' },
      { product: t('Alkaloid Content', 'एल्कलॉइड सामग्री'), value: '0.13-0.31%' },
    ],
    economics: {
      cost: '₹22,400',
      rootPrice: '₹70/kg',
      seedPrice: '₹60/kg',
    },
    market: [
      t('Neemuch & Mandasaur (MP) are world-famous markets', 'नीमच और मंदसौर (MP) विश्व प्रसिद्ध बाजार हैं'),
      t('Domestic demand: ~7,000 tonnes/year', 'घरेलू मांग: ~7,000 टन/वर्ष'),
      t('Production: ~1,500 tonnes (huge growth potential)', 'उत्पादन: ~1,500 टन (विशाल विकास क्षमता)'),
    ],
  };

  const brahmiInfo = {
    basics: [
      { label: t('Scientific Name', 'वैज्ञानिक नाम'), value: 'Bacopa monnieri (बकोपा मोनियरी)' },
      { label: t('Family', 'परिवार'), value: 'Scrophulariaceae (स्क्रोफुलारिएसी)' },
      { label: t('Economic Part', 'आर्थिक भाग'), value: t('Whole plant', 'संपूर्ण पौधा') },
      { label: t('Type', 'प्रकार'), value: t('Creeping annual herb', 'बेलदार वार्षिक जड़ी बूटी') },
    ],
    medicinalUses: [
      t('Nerve tonic, treatment for epilepsy and insanity', 'तंत्रिका टॉनिक, मिर्गी और उन्माद का इलाज'),
      t('Memory enhancement and vitality boost – "Celestial Drug"', 'स्मरण शक्ति और जीवनशक्ति बढ़ाता है – "दिव्य औषधि"'),
      t('Treats rheumatism, asthma, hoarseness, cough, fever, diabetes', 'गठिया, अस्थमा, स्वरभंग, खांसी, बुखार, मधुमेह का इलाज'),
      t('Siddha medicine: painful joints, peripheral neuritis, constipation', 'सिद्ध चिकित्सा: दर्दनाक जोड़, परिधीय तंत्रिकाशोथ, कब्ज'),
      t('Used in convulsions, mental retardation, chest congestion, laryngitis', 'मिर्गी, मानसिक मंदता, छाती जाम, स्वरयंत्रशोथ में उपयोग'),
    ],
    soilClimate: [
      { label: t('Soil', 'मिट्टी'), value: t('Acidic, poorly drained, marshy areas', 'अम्लीय, खराब जल निकासी, दलदली क्षेत्र') },
      { label: t('Climate', 'जलवायु'), value: t('Sub-tropical and tropical', 'उपोष्णकटिबंधीय और उष्णकटिबंधीय') },
      { label: t('Temperature', 'तापमान'), value: '33-40°C' },
      { label: t('Humidity', 'आर्द्रता'), value: '60-65%' },
      { label: t('Habitat', 'आवास'), value: t('Along canals, water bodies, marshy areas', 'नहरों, जलाशयों, दलदली क्षेत्रों के किनारे') },
    ],
    propagation: [
      t('Propagated by soft herbaceous cuttings (5-6 cm with leaves & nodes)', 'मुलायम शाकीय कलम द्वारा प्रचार (पत्तियों और नोड्स सहित 5-6 cm)'),
      t('62,500 cuttings/hectare', '62,500 कलम/हेक्टेयर'),
      t('Planting spacing: 10 × 10 cm', 'रोपण दूरी: 10 × 10 cm'),
      t('Best planting time: July-August', 'सर्वोत्तम रोपण समय: जुलाई-अगस्त'),
      t('Flood irrigation immediately after planting', 'रोपण के तुरंत बाद बाढ़ सिंचाई'),
    ],
    manure: [
      { label: t('FYM (Basal)', 'FYM (बेसल)'), value: '5 tonnes/ha (5 टन/हेक्टेयर)' },
      { label: t('Nitrogen', 'नाइट्रोजन'), value: '100 kg/ha (100 kg/हेक्टेयर)' },
      { label: t('Phosphorus', 'फास्फोरस'), value: '60 kg/ha (60 kg/हेक्टेयर)' },
      { label: t('Potassium', 'पोटैशियम'), value: '60 kg/ha (60 kg/हेक्टेयर)' },
    ],
    irrigation: [
      t('Water immediately after transplanting for survival', 'बचाव के लिए प्रत्यारोपण के तुरंत बाद पानी दें'),
      t('Irrigate every 7-8 days subsequently', 'इसके बाद हर 7-8 दिनों में सिंचाई'),
      t('Avoid irrigation during rainy season', 'बरसात के मौसम में सिंचाई से बचें'),
    ],
    pests: [
      t('Grasshoppers commonly observed', 'टिड्डी आम तौर पर देखी जाती है'),
      t('Control with neem-based insecticide', 'नीम आधारित कीटनाशक से नियंत्रण'),
      t('0.2% Nuvocron or Rogor spray', '0.2% Nuvocron या Rogor छिड़काव'),
    ],
    harvesting: [
      t('Best harvest time: October-November (maximum biomass)', 'सर्वोत्तम कटाई समय: अक्टूबर-नवंबर (अधिकतम बायोमास)'),
      t('After November, senescence sets in – loss of biomass & alkaloid', 'नवंबर के बाद जीर्णता शुरू – बायोमास और एल्कलॉइड में हानि'),
      t('Ratoon crop possible: cut 4-5 cm above base, rest regenerates', 'राटून फसल संभव: आधार से 4-5 cm ऊपर काटें, बाकी पुनः बढ़ता है'),
      t('Dry in shade at room temperature, turn over alternately', 'कमरे के तापमान पर छाया में सुखाएं, बारी-बारी से पलटें'),
    ],
    yield: [
      { product: t('Fresh Herbage', 'ताजी हरी घास'), value: '300 quintals/ha (300 क्विंटल/हेक्टेयर)' },
      { product: t('Dry Herbage (1st harvest)', 'सूखी हरी घास (पहली कटाई)'), value: '60 quintals/ha (60 क्विंटल/हेक्टेयर)' },
      { product: t('Ratoon Crop (additional)', 'राटून फसल (अतिरिक्त)'), value: '40 quintals/ha dry (40 क्विंटल/हेक्टेयर सूखा)' },
    ],
  };

  const kalmeghInfo = {
    basics: [
      { label: t('Common Names', 'सामान्य नाम'), value: t('Kirayat, Hara-chiretta, Kalpnath', 'किरायत, हरा-चिरैता, कल्पनाथ') },
      { label: t('Economic Part', 'आर्थिक भाग'), value: t('Whole plant', 'संपूर्ण पौधा') },
      { label: t('Type', 'प्रकार'), value: t('Bitter annual herb, 50cm-1m height', 'कड़वी वार्षिक जड़ी बूटी, 50cm-1m ऊंचाई') },
      { label: t('Active Principle', 'सक्रिय तत्व'), value: t('Andrographolide (high at flower initiation)', 'एंड्रोग्राफोलाइड (फूल शुरू होने पर उच्च)') },
    ],
    soilClimate: [
      { label: t('Soil', 'मिट्टी'), value: t('Loam to lateritic soils, moderate fertility', 'दोम से लेटेराइटिक मिट्टी, मध्यम उर्वरता') },
      { label: t('Special', 'विशेष'), value: t('Can grow on shady wastelands', 'छायादार बंजर भूमि पर उग सकता है') },
      { label: t('Climate', 'जलवायु'), value: t('Hot and humid with ample sunshine', 'पर्याप धूप के साथ गर्म और आर्द्र') },
      { label: t('Growth', 'वृद्धि'), value: t('Luxuriant growth with monsoon onset', 'मानसून शुरू होने पर भरपूर वृद्धि') },
    ],
    propagation: [
      t('Propagated by seeds (dormant for 5-6 months)', 'बीजों द्वारा प्रचार (5-6 महीने सुप्त)'),
      t('Nursery: May, cover with thin soil/compost layer', 'नर्सरी: मई, पतली मिट्टी/कंपोस्ट परत से ढकें'),
      t('Mulch beds and irrigate regularly till germination (6-7 days)', 'अंकुरण तक बिस्तर मल्च और नियमित सिंचाई (6-7 दिन)'),
      t('Remove mulch after germination to avoid elongation', 'अंकुरण के बाद लंबाई से बचने के लिए मल्च हटाएं'),
      t('Transplant: Second fortnight of June', 'प्रत्यारोपण: जून का दूसरा पखवाड़ा'),
      t('Spacing: 45-60cm row × 30-45cm plant', 'दूरी: 45-60cm पंक्ति × 30-45cm पौधा'),
    ],
    manure: [
      t('Chemical-free cultivation: Use only organic manures', 'रसायन मुक्त खेती: केवल जैविक खाद उपयोग करें'),
      t('FYM, vermicompost, green manure as per requirement', 'जरूरत के अनुसार FYM, वर्मीकंपोस्ट, हरी खाद'),
      t('Bio-pesticides: Neem, Dhatura, cow urine', 'जैव-कीटनाशक: नीम, धतूरा, गौमूत्र'),
    ],
    irrigation: [
      t('2-3 irrigations required before monsoon', 'मानसून से पहले 2-3 सिंचाई आवश्यक'),
      t('Monsoon rainfall sufficient for annual crop in Northern states', 'उत्तरी राज्यों में वार्षिक फसल के लिए मानसून वर्षा पर्याप्त'),
      t('Autumn irrigation shows little effect on biomass yield', 'शरद ऋतु सिंचाई का बायोमास उपज पर कम प्रभाव'),
    ],
    harvesting: [
      t('Harvest at 90-100 days (when flowering starts)', '90-100 दिनों में कटाई (जब फूल शुरू हो)'),
      t('Andrographolide content highest at flower initiation', 'फूल शुरू होने पर एंड्रोग्राफोलाइड सामग्री सबसे अधिक'),
      t('Dry entire plant in shade, then powder', 'पूरे पौधे को छाया में सुखाएं, फिर पाउडर बनाएं'),
    ],
    yield: [
      { product: t('Dried Herb', 'सूखी जड़ी बूटी'), value: '3.5-4.0 tonnes/ha (3.5-4.0 टन/हेक्टेयर)' },
    ],
    economics: {
      cost: '₹10,000',
      return: '₹43,000',
      netIncome: '₹33,000',
    },
  };

  const turmericInfo = {
    basics: [
      { label: t('Scientific Name', 'वैज्ञानिक नाम'), value: 'Curcuma longa L. (कुरकुमा लोंगा)' },
      { label: t('Common Name', 'सामान्य नाम'), value: t('Indian Saffron', 'भारतीय केसर') },
      { label: t('Family', 'परिवार'), value: 'Zingiberaceae (जिंजिबरेसी)' },
      { label: t('Economic Part', 'आर्थिक भाग'), value: t('Rhizomes (dried)', 'प्रकंद (सूखे)') },
      { label: t('Maturity', 'पक्कावट'), value: t('7-9 months after planting', 'रोपण के 7-9 महीने बाद') },
    ],
    medicinalCommercial: [
      t('Anti-cancer and anti-viral activities', 'एंटी-कैंसर और एंटी-वायरल गतिविधियां'),
      t('Used in drug industry, cosmetics, food colorant', 'दवा उद्योग, सौंदर्य प्रसाधन, खाद्य रंगक में उपयोग'),
      t('Condiment, flavoring, curry powder ingredient', 'मसाला, स्वाद, करी पाउडर सामग्री'),
      t('Kum-kum for religious/ceremonial use', 'धार्मिक/समारोह उपयोग के लिए कुमकुम'),
      t('Starch extraction from specific varieties', 'विशिष्ट किस्मों से स्टार्च निष्कर्षण'),
    ],
    globalScenario: [
      t('India: 78% of global production (11 lakh tonnes/year)', 'भारत: वैश्विक उत्पादन का 78% (11 लाख टन/वर्ष)'),
      t('Largest producer, consumer, and exporter', 'सबसे बड़ा उत्पादक, उपभोक्ता और निर्यातक'),
      t('Major importers: UAE (18%), USA (11%), Japan (9%)', 'प्रमुख आयातक: UAE (18%), USA (11%), जापान (9%)'),
      t('Indian turmeric has highest curcumin content', 'भारतीय हल्दी में सबसे अधिक करक्यूमिन सामग्री'),
      t('Export: 5,150 tonnes valued at ₹164.80 crores', 'निर्यात: 5,150 टन ₹164.80 करोड़ मूल्य'),
    ],
    soilClimate: [
      { label: t('Climate', 'जलवायु'), value: t('Warm and humid, tropical', 'गर्म और आर्द्र, उष्णकटिबंधीय') },
      { label: t('Temperature', 'तापमान'), value: '20-30°C' },
      { label: t('Rainfall', 'वर्षा'), value: '1500mm+ per annum (1500mm+ प्रति वर्ष)' },
      { label: t('Altitude', 'ऊंचाई'), value: t('Sea level to 1500m', 'समुद्र तल से 1500m तक') },
      { label: t('Soil', 'मिट्टी'), value: t('Rich loamy, good drainage; light black loam, red soils, clayey loams', 'समृद्ध दोम, अच्छी निकासी; हल्की काली दोम, लाल मिट्टी, चिकनी दोम') },
      { label: t('Note', 'नोट'), value: t('Cannot tolerate water stagnation or alkalinity', 'पानी जमाव या क्षारीयता सहन नहीं कर सकता') },
    ],
    varieties: [
      t('Alleppey type: 3.5-5.5% volatile oils, 4-7% curcumin (USA preference)', 'एलेप्पी प्रकार: 3.5-5.5% वाष्पशील तेल, 4-7% करक्यूमिन (USA पसंद)'),
      t('Madras type: 2% volatile oils, 2% curcumin (UK/Middle East preference)', 'मद्रास प्रकार: 2% वाष्पशील तेल, 2% करक्यूमिन (UK/मध्य पूर्व पसंद)'),
      t('Lakadong (Meghalaya): 5-5.05% curcumin – highest', 'लाकाडोंग (मेघालय): 5-5.05% करक्यूमिन – सर्वोच्च'),
      t('Other: Patna (deep colour), Duggirala, Tekurpeta, Kasturi Pasupa', 'अन्य: पटना (गहरा रंग), दुग्गिराला, टेकुरपेटा, कस्तूरी पसुपा'),
    ],
    propagation: [
      t('Propagated by rhizomes (mother rhizomes and fingers)', 'प्रकंद द्वारा प्रचार (मातृ प्रकंद और उंगलियां)'),
      t('Seed rate: 1000 kg/acre (pure), 125-200 kg/acre (intercrop)', 'बीज दर: 1000 kg/एकड़ (शुद्ध), 125-200 kg/एकड़ (अंतर फसल)'),
      t('Spacing: 45-60cm between ridges, 15-20cm between plants', 'दूरी: कतारों के बीच 45-60cm, पौधों के बीच 15-20cm'),
      t('Planting: April-July (pre-monsoon showers)', 'रोपण: अप्रैल-जुलाई (मानसून पूर्व बारिश)'),
      t('Fingers cut into 4-5cm pieces with at least one sound bud', 'उंगलियां 4-5cm टुकड़ों में काटें, कम से कम एक स्वस्थ कली'),
      t('Apply 25g neem cake + Trichoderma in each pit at planting', 'रोपण पर प्रत्येक गड्ढे में 25g नीम की खली + Trichoderma'),
    ],
    manure: [
      { label: t('Cow Dung/Compost', 'गोबर/कंपोस्ट'), value: '2-3 tonnes/acre (2-3 टन/एकड़)' },
      { label: t('Neem Cake', 'नीम की खली'), value: '0.8 tonnes/acre (0.8 टन/एकड़)' },
      { label: t('Mulching (at planting)', 'मल्चिंग (रोपण पर)'), value: '4-5 tonnes green leaves/acre (4-5 टन हरी पत्ती/एकड़)' },
      { label: t('Mulching (50th day)', 'मल्चिंग (50वें दिन)'), value: '2 tonnes/acre (2 टन/एकड़)' },
    ],
    intercropping: [
      t('Intercrop with: mango, jackfruit, litchi, coconut, arecanut', 'अंतर फसल: आम, जैकफ्रूट, लीची, नारियल, सुपारी'),
      t('Rotation with: sugarcane, chilli, onion, garlic, vegetables, pulses', 'फसल चक्र: गन्ना, मिर्च, प्याज, लहसुन, सब्जियां, दालें'),
      t('Castor & pigeon pea on borders for shade', 'छाया के लिए किनारों पर अरंडी और अरहर'),
      t('Organic: 25-50 feet buffer zone, 2-year conversion period', 'जैविक: 25-50 फीट बफर जोन, 2 साल रूपांतरण अवधि'),
    ],
    plantProtection: [
      t('No major diseases reported', 'कोई प्रमुख बीमारी रिपोर्ट नहीं'),
      t('Shoot borer: Remove larvae manually, spray 0.5% neem oil', 'शूट बोरर: लार्वा हाथ से हटाएं, 0.5% नीम तेल छिड़काव'),
      t('Leaf spot/blotch: Bordeaux mixture 1%', 'पत्ती धब्बा/चकत्ता: बोर्डो मिश्रण 1%'),
      t('Rhizome rot: Apply Trichoderma at planting', 'प्रकंद सड़न: रोपण पर Trichoderma लगाएं'),
    ],
    harvesting: [
      t('Harvest at 7 months (aromatic), 8 months (intermediate), 9 months (late)', '7 महीने (सुगंधित), 8 महीने (मध्यम), 9 महीने (देर से)'),
      t('Plough land and gather rhizomes by hand', 'जमीन जोतें और प्रकंद हाथ से इकट्ठा करें'),
      t('Average yield: 8-10 tonnes green turmeric/acre', 'औसत उपज: 8-10 टन हरी हल्दी/एकड़'),
    ],
    curing: [
      t('Separate fingers from mother rhizomes (mothers kept as seed)', 'उंगलियों को मातृ प्रकंद से अलग करें (माताएं बीज के लिए रखें)'),
      t('Boil in water until soft (within 2-3 days of harvest)', 'नरम होने तक पानी में उबालें (कटाई के 2-3 दिनों के भीतर)'),
      t('Sun dry on bamboo mats/cement floor (5-7cm layers)', 'बांस की चटाई/सीमेंट फर्श पर धूप में सुखाएं (5-7cm परतें)'),
      t('Drying time: 10-15 days; Recovery: 20-25% dry product', 'सुखाने का समय: 10-15 दिन; प्राप्ति: 20-25% सूखा उत्पाद'),
      t('Polish manually or mechanically for better appearance', 'बेहतर外观 के लिए हाथ या मशीन से पॉलिश करें'),
      t('Artificial drying at 60°C gives brighter color', '60°C पर कृत्रिम सुखाने से चमकीला रंग मिलता है'),
    ],
    seedPreservation: [
      t('Store under shade covered with turmeric leaves', 'हल्दी की पत्तियों से ढककर छाया में स्टोर करें'),
      t('Can plaster heap with earth + cow dung', 'मिट्टी + गोबर से ढेर पलस्तर कर सकते हैं'),
      t('Store in pits with sawdust, cover with wooden planks for aeration', 'बुरादे के साथ गड्ढों में स्टोर करें, हवा के लिए लकड़ी के तख्ते से ढकें'),
    ],
    yield: [
      { product: t('Green Turmeric', 'हरी हल्दी'), value: '8,000-10,000 kg/acre (8,000-10,000 kg/एकड़)' },
      { product: t('Exceptional Yield', 'असाधारण उपज'), value: 'Up to 12,000 kg/acre (12,000 kg/एकड़ तक)' },
      { product: t('Dry Recovery', 'सूखी प्राप्ति'), value: '20-25% (20-25%)' },
    ],
    economics: {
      cost: '₹34,800',
      salePrice: '₹25/kg',
      netIncome: '₹23,900',
    },
    tradingCenters: [
      t('Andhra Pradesh: Nizamabad, Duggirala', 'आंध्र प्रदेश: निजामाबाद, दुग्गिराला'),
      t('Maharashtra: Sangli', 'महाराष्ट्र: सांगली'),
      t('Tamil Nadu: Salem, Erode, Dharmapuri, Coimbatore', 'तमिलनाडु: Salem, Erode, Dharmapuri, Coimbatore'),
      t('Seasons: February-May and August-October', 'मौसम: फरवरी-मई और अगस्त-अक्टूबर'),
    ],
  };

  const rosemaryInfo = {
    basics: [
      { label: t('Scientific Name', 'वैज्ञानिक नाम'), value: 'Rosmarinus officinalis (रोज़मेरिनस ऑफिसिनैलिस)' },
      { label: t('Family', 'परिवार'), value: 'Lamiaceae (लैमिएसी)' },
      { label: t('Economic Part', 'आर्थिक भाग'), value: t('Leaves, flowers, essential oil', 'पत्तियां, फूल, आवश्यक तेल') },
      { label: t('Type', 'प्रकार'), value: t('Perennial evergreen shrub', 'सदाबहार झाड़ी') },
      { label: t('Origin', 'उत्पत्ति'), value: t('Mediterranean region', 'भूमध्यसागरीय क्षेत्र') },
    ],
    ootyFeatures: [
      t('Developed by IIHR, Bangalore for Indian conditions', 'IIHR, बैंगलोर द्वारा भारतीय स्थितियों के लिए विकसित'),
      t('High essential oil content: 1.2-1.5% in leaves', 'पत्तियों में उच्च आवश्यक तेल सामग्री: 1.2-1.5%'),
      t('Camphor content: 8-12% in essential oil', 'आवश्यक तेल में कपूर सामग्री: 8-12%'),
      t('Adapted to subtropical and temperate climates', 'उपोष्णकटिबंधीय और समशीतोष्ण जलवायु के लिए अनुकूलित'),
      t('Drought tolerant once established', 'स्थापित होने के बाद सूखा सहनशील'),
      t('Resistant to most pests and diseases', 'अधिकांश कीटों और रोगों के प्रति प्रतिरोधी'),
    ],
    soilClimate: [
      { label: t('Soil', 'मिट्टी'), value: t('Well-drained sandy loam, pH 6.0-7.5', 'अच्छी जल निकासी बलुई दोम, pH 6.0-7.5') },
      { label: t('Climate', 'जलवायु'), value: t('Subtropical to temperate', 'उपोष्णकटिबंधीय से समशीतोष्ण') },
      { label: t('Temperature', 'तापमान'), value: '15-30°C (tolerates light frost) (15-30°C, हल्की पाला सहन करता है)' },
      { label: t('Rainfall', 'वर्षा'), value: '600-1200mm per annum (600-1200mm प्रति वर्ष)' },
      { label: t('Altitude', 'ऊंचाई'), value: t('500-2000m above sea level', 'समुद्र तल से 500-2000m ऊपर') },
      { label: t('Major States', 'प्रमुख राज्य'), value: t('Tamil Nadu, Karnataka, Himachal Pradesh, Uttarakhand', 'तमिलनाडु, कर्नाटक, हिमाचल प्रदेश, उत्तराखंड') },
    ],
    propagation: [
      t('Propagated by stem cuttings (semi-hardwood, 10-15 cm long)', 'तना कलम द्वारा प्रचार (अर्ध-कठोर, 10-15 cm लंबा)'),
      t('Cutting treatment: IBA 1000 ppm for better rooting', 'कलम उपचार: बेहतर जड़ने के लिए IBA 1000 ppm'),
      t('Rooting media: Cocopeat + perlite (1:1)', 'रूटिंग माध्यम: कोकोपीट + perlite (1:1)'),
      t('Rooting time: 4-6 weeks under mist chamber', 'रूटिंग समय: मिस्ट चैंबर में 4-6 सप्ताह'),
      t('Seed propagation possible but slow (60-90 days germination)', 'बीज प्रचार संभव लेकिन धीमा (60-90 दिन अंकुरण)'),
    ],
    planting: [
      t('Transplanting: July-August or February-March', 'प्रत्यारोपण: जुलाई-अगस्त या फरवरी-मार्च'),
      t('Spacing: 60cm × 60cm (27,000 plants/ha)', 'दूरी: 60cm × 60cm (27,000 पौध/हेक्टेयर)'),
      t('Pit size: 30cm × 30cm × 30cm', 'गड्ढे का आकार: 30cm × 30cm × 30cm'),
      t('Fill pits with FYM + soil + neem cake mixture', 'गड्ढों को FYM + मिट्टी + नीम की खली मिश्रण से भरें'),
      t('Irrigate immediately after transplanting', 'प्रत्यारोपण के तुरंत बाद सिंचाई करें'),
    ],
    irrigation: [
      t('Drip irrigation recommended – 2-3 liters/plant/week', 'ड्रिप सिंचाई अनुशंसित – 2-3 लीटर/पौधा/सप्ताह'),
      t('Avoid waterlogging – roots are sensitive to excess water', 'जल जमाव से बचें – जड़ें अतिरिक्त पानी के प्रति संवेदनशील हैं'),
      t('Reduce irrigation during winter months', 'सर्दियों में सिंचाई कम करें'),
      t('Drought tolerant but regular irrigation improves yield', 'सूखा सहनशील लेकिन नियमित सिंचाई उपज बढ़ाती है'),
    ],
    manure: [
      { label: t('FYM', 'FYM'), value: '5 tonnes/ha (5 टन/हेक्टेयर)' },
      { label: t('Vermicompost', 'वर्मीकंपोस्ट'), value: '500 kg/ha (500 kg/हेक्टेयर)' },
      { label: t('Nitrogen', 'नाइट्रोजन'), value: '30 kg/ha (30 kg/हेक्टेयर)' },
      { label: t('Phosphorus', 'फास्फोरस'), value: '20 kg/ha (20 kg/हेक्टेयर)' },
      { label: t('Potassium', 'पोटैशियम'), value: '15 kg/ha (15 kg/हेक्टेयर)' },
    ],
    foliarSpray: [
      t('Seaweed extract @ 5 ml/liter – monthly for growth', 'सीवीड एक्सट्रैक्ट @ 5 ml/लीटर – वृद्धि के लिए मासिक'),
      t('Panchagavya @ 3% – improves oil quality', 'पंचगव्य @ 3% – तेल गुणवत्ता सुधारता है'),
      t('Micronutrient spray (Zn, B) – once in 3 months', 'सूक्ष्म तत्व छिड़काव (Zn, B) – हर 3 महीने में एक बार'),
    ],
    weedManagement: [
      t('First weeding: 30 days after transplanting', 'पहली निराई: प्रत्यारोपण के 30 दिनों बाद'),
      t('Second weeding: 60 days after transplanting', 'दूसरी निराई: प्रत्यारोपण के 60 दिनों बाद'),
      t('Mulching with dry leaves – conserves moisture', 'सूखी पत्तियों से मल्चिंग – नमी बनाए रखती है'),
      t('Hand weeding preferred – avoid herbicides', 'हाथ निराई प्राथमिक – शाकनाशक से बचें'),
    ],
    cropProtection: [
      t('Powdery mildew: Spray sulfur @ 2 g/liter', 'पाउडरी फफूंदी: सल्फर @ 2 g/लीटर छिड़काव'),
      t('Root rot: Avoid waterlogging, use Trichoderma', 'जड़ सड़न: जल जमाव से बचें, Trichoderma उपयोग करें'),
      t('Aphids: Neem oil @ 3 ml/liter spray', 'एफिड: नीम तेल @ 3 ml/लीटर छिड़काव'),
      t('Spider mites: Wettable sulfur @ 2 g/liter', 'मकड़ी माइट: वेटेबल सल्फर @ 2 g/लीटर'),
      t('Generally pest-resistant – minimal intervention needed', 'आम तौर पर कीट-प्रतिरोधी – न्यूनतम हस्तक्षेप आवश्यक'),
    ],
    harvesting: [
      t('First harvest: 4-5 months after transplanting', 'पहली कटाई: प्रत्यारोपण के 4-5 महीने बाद'),
      t('Cut stems 15-20 cm above ground level', 'जमीन से 15-20 cm ऊपर तने काटें'),
      t('Harvest in morning hours for maximum oil content', 'अधिकतम तेल सामग्री के लिए सुबह कटाई'),
      t('2-3 harvests per year after first year', 'पहले साल के बाद साल में 2-3 कटाई'),
      t('Flowering stage – highest essential oil concentration', 'फूल अवस्था – सबसे अधिक आवश्यक तेल सांद्रता'),
    ],
    processing: [
      t('Remove leaves and flowers from stems manually', 'तनों से पत्तियां और फूल हाथ से अलग करें'),
      t('Dry in shade at 30-35°C for 5-7 days', '30-35°C पर छाया में 5-7 दिन सुखाएं'),
      t('Turn leaves daily for uniform drying', 'समान सुखाने के लिए पत्तियां रोज़ पलटें'),
      t('Moisture content should reach 8-10%', 'नमी सामग्री 8-10% तक पहुंचनी चाहिए'),
      t('Store dried leaves in airtight containers', 'सूखी पत्तियां एयरटाइट कंटेनरों में स्टोर करें'),
    ],
    oilExtraction: [
      t('Steam distillation method for essential oil', 'आवश्यक तेल के लिए भाप आसवन विधि'),
      t('Distillation time: 2-3 hours per batch', 'आसवन समय: प्रति बैच 2-3 घंटे'),
      t('Oil recovery: 1.2-1.5% from fresh leaves', 'तेल प्राप्ति: ताजी पत्तियों से 1.2-1.5%'),
      t('Store oil in dark glass bottles, cool place', 'तेल को गहरी कांच की बोतलों में, ठंडी जगह स्टोर करें'),
      t('Shelf life: 2-3 years with proper storage', 'उपयुक्त भंडारण से शेल्फ लाइफ: 2-3 साल'),
    ],
    yieldSummary: [
      { product: t('Fresh Leaves (Year 1)', 'ताजी पत्तियां (वर्ष 1)'), yield: '3-4 tonnes/ha (3-4 टन/हेक्टेयर)' },
      { product: t('Fresh Leaves (Year 2+)', 'ताजी पत्तियां (वर्ष 2+)'), yield: '5-7 tonnes/ha (5-7 टन/हेक्टेयर)' },
      { product: t('Dried Leaves', 'सूखी पत्तियां'), yield: '1.2-1.8 tonnes/ha (1.2-1.8 टन/हेक्टेयर)' },
      { product: t('Essential Oil', 'आवश्यक तेल'), yield: '50-75 liters/ha (50-75 लीटर/हेक्टेयर)' },
    ],
    economics: {
      cost: '₹45,000',
      income: '₹1,20,000',
    },
    medicinalBenefits: [
      t('Improves memory and concentration – "Herb of Remembrance"', 'स्मरण शक्ति और एकाग्रता सुधारता है – "स्मरण की जड़ी बूटी"'),
      t('Rich in antioxidants – fights free radical damage', 'एंटीऑक्सीडेंट से भरपूर – मुक्त कण क्षति से लड़ता है'),
      t('Anti-inflammatory properties – reduces joint pain', 'विरोधी भड़काऊ गुण – जोड़ों के दर्द को कम करता है'),
      t('Promotes hair growth – used in hair oils and shampoos', 'बाल विकास को बढ़ावा – बाल तेल और शैंपू में उपयोग'),
      t('Improves digestion – carminative properties', 'पाचन सुधारता है – वातहर गुण'),
      t('Antimicrobial – effective against bacteria and fungi', 'एंटीमाइक्रोबियल – बैक्टीरिया और कवक के खिलाफ प्रभावी'),
      t('Reduces stress and anxiety – aromatherapy benefits', 'तनाव और चिंता कम करता है – एरोमाथेरेपी लाभ'),
    ],
  };

  const renderMushroom = () => (
    <div className="ifp-tab-content">
      <div className="ifp-intro-box">
        <h3 className="ifp-intro-title">{t('Mushroom Farming in India', 'भारत में मशरूम खेती')}</h3>
        <p className="ifp-intro-text">{t('Mushroom farming is one of the most profitable agribusiness ideas for farmers, beginners, and startups. With growing awareness about healthy eating, mushrooms are gaining popularity as a rich source of protein, vitamins, and medicinal benefits.', 'मशरूम खेती किसानों, शुरुआती लोगों और स्टार्टअप्स के लिए सबसे अधिक लाभदायक कृषि व्यवसायों में से एक है। स्वस्थ खान-पान के बारे में बढ़ती जागरूकता के साथ, मशरूम प्रोटीन, विटामिन और औषधीय लाभों के समृद्ध स्रोत के रूप में लोकप्रिय हो रहे हैं।')}</p>
        <div className="ifp-benefits-grid">
          {[
            { icon: '🏡', text: t('Requires less land compared to traditional farming', 'पारंपरिक खेती की तुलना में कम जमीन की आवश्यकता') },
            { icon: '💧', text: t('Limited water requirements', 'सीमित पानी की आवश्यकता') },
            { icon: '⏱️', text: t('Shorter growing cycle', 'छोटा वृद्धि चक्र') },
            { icon: '💰', text: t('Low investment, high returns', 'कम निवेश, उच्च रिटर्न') },
            { icon: '🏙️', text: t('Suitable for both rural and urban areas', 'ग्रामी और शहरी दोनों क्षेत्रों के लिए उपयुक्त') },
            { icon: '📈', text: t('Scalable from basic infrastructure', 'बुनियादी ढांचे से विस्तार योग्य') },
          ].map((b, i) => (
            <div key={i} className="ifp-benefit-item">
              <span className="ifp-benefit-icon">{b.icon}</span>
              <span className="ifp-benefit-text">{b.text}</span>
            </div>
          ))}
        </div>
      </div>

      <h3 className="ifp-section-title">{t('Types of Mushroom Farming', 'मशरूम खेती के प्रकार')}</h3>
      <div className="ifp-variety-grid">
        {[
          { name: t('Button Mushroom', 'बटन मशरूम'), icon: '⚪', temp: '14–18°C', investment: t('High', 'अधिक'), profit: t('Medium', 'मध्यम'), difficulty: t('High', 'कठिन'), bestFor: t('Commercial farming', 'व्यावसायिक खेती'), features: [t('Most widely consumed mushroom in India', 'भारत में सबसे अधिक खपत किया जाने वाला मशरूम'), t('Used in households, hotels, and restaurants', 'घरों, होटलों और रेस्टोरेंट में उपयोग'), t('Requires controlled growing environment', 'नियंत्रित वातावरण की आवश्यकता'), t('High market demand year-round', 'पूरे साल उच्च बाजार मांग'), t('Stable profit but needs higher investment', 'स्थिर मुनाफा लेकिन अधिक निवेश आवश्यक')] },
          { name: t('Oyster Mushroom', 'ऑयस्टर मशरूम'), icon: '🦪', temp: '20–30°C', investment: t('Low', 'कम'), profit: t('High', 'उच्च'), difficulty: t('Easy', 'आसान'), bestFor: t('Beginners & small-scale farmers', 'शुरुआती और छोटे किसान'), features: [t('Easiest variety to grow', 'उगाने में सबसे आसान किस्म'), t('Can be grown throughout the year', 'पूरे साल उगाया जा सकता है'), t('Grows on agricultural waste like paddy straw', 'धान की भूसे जैसी कृषि अपशिष्ट पर उगता है'), t('Low investment with high profit margin', 'कम निवेश में उच्च मुनाफा'), t('Ideal for beginners and first-time farmers', 'शुरुआती किसानों के लिए आदर्श')] },
          { name: t('Milky Mushroom', 'मिल्की मशरूम'), icon: '🥛', temp: '25–35°C', investment: t('Medium', 'मध्यम'), profit: t('Medium–High', 'मध्यम-उच्च'), difficulty: t('Easy', 'आसान'), bestFor: t('Tropical regions', 'उष्णकटिबंधीय क्षेत्र'), features: [t('Grows well in warm climates', 'गर्म जलवायु में अच्छी वृद्धि'), t('Ideal for many parts of India', 'भारत के कई हिस्सों के लिए आदर्श'), t('Longer shelf life than other mushrooms', 'अन्य मशरूम की तुलना में लंबी शेल्फ लाइफ'), t('Popular in southern Indian markets', 'दक्षिण भारतीय बाजारों में लोकप्रिय'), t('Offers stable and consistent profits', 'स्थिर और निरंतर मुनाफा')] },
          { name: t('Shiitake Mushroom', 'शिटाके मशरूम'), icon: '🍄‍🟫', temp: '18–25°C', investment: t('Low–High', 'कम-अधिक'), profit: t('Very High', 'बहुत उच्च'), difficulty: t('Moderate', 'मध्यम'), bestFor: t('Advanced / Export farming', 'उन्नत / निर्यात खेती'), features: [t('Premium variety with excellent export value', 'उत्कृष्ट निर्यात मूल्य वाली प्रीमियम किस्म'), t('Used in health supplements and gourmet cooking', 'स्वास्थ्य पूरक और गोरमेट खाना पकाने में उपयोग'), t('High demand in international markets', 'अंतरराष्ट्रीय बाजारों में उच्च मांग'), t('Requires controlled environment setup', 'नियंत्रित वातावरण सेटअप की आवश्यकता'), t('Best for experienced or high-investment farmers', 'अनुभवी या उच्च निवेश वाले किसानों के लिए सर्वोत्तम')] },
          { name: t('Paddy Straw Mushroom', 'पैडी स्ट्रॉ मशरूम'), icon: '🌾', temp: '30–38°C', investment: t('Low', 'कम'), profit: t('Medium', 'मध्यम'), difficulty: t('Easy', 'आसान'), bestFor: t('Rural farmers', 'ग्रामी किसान'), features: [t('Fast-growing variety', 'तेजी से उगने वाली किस्म'), t('Suitable for hot and humid conditions', 'गर्म और आर्द्र स्थितियों के लिए उपयुक्त'), t('Very low investment required', 'बहुत कम निवेश आवश्यक'), t('Quick returns on investment', 'निवेश पर त्वरित रिटर्न'), t('Short shelf life – sell immediately after harvest', 'कम शेल्फ लाइफ - कटाई के बाद तुरंत बेचें')] },
        ].map((v, i) => (
          <div key={i} className="ifp-variety-card">
            <div className="ifp-variety-header">
              <span className="ifp-variety-icon">{v.icon}</span>
              <h4 className="ifp-variety-name">{v.name}</h4>
            </div>
            <div className="ifp-variety-specs">
              <div className="ifp-spec">
                <span className="ifp-spec-label">{t('Temperature', 'तापमान')}</span>
                <span className="ifp-spec-value">{v.temp}</span>
              </div>
              <div className="ifp-spec">
                <span className="ifp-spec-label">{t('Investment', 'निवेश')}</span>
                <span className="ifp-spec-value">{v.investment}</span>
              </div>
              <div className="ifp-spec">
                <span className="ifp-spec-label">{t('Profit', 'मुनाफा')}</span>
                <span className="ifp-spec-value">{v.profit}</span>
              </div>
              <div className="ifp-spec">
                <span className="ifp-spec-label">{t('Difficulty', 'कठिनाई')}</span>
                <span className="ifp-spec-value">{v.difficulty}</span>
              </div>
              <div className="ifp-spec ifp-spec-full">
                <span className="ifp-spec-label">{t('Best For', 'सर्वोत्तम')}</span>
                <span className="ifp-spec-value">{v.bestFor}</span>
              </div>
            </div>
            <ul className="ifp-variety-features">
              {v.features.map((f, j) => <li key={j}>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="ifp-comparison-table-wrapper">
        <h3 className="ifp-section-title">{t('Mushroom Farming Comparison', 'मशरूम खेती तुलना')}</h3>
        <table className="ifp-comparison-table">
          <thead><tr><th>{t('Type', 'प्रकार')}</th><th>{t('Temperature', 'तापमान')}</th><th>{t('Investment', 'निवेश')}</th><th>{t('Profit', 'मुनाफा')}</th><th>{t('Difficulty', 'कठिनाई')}</th></tr></thead>
          <tbody>
            <tr><td>{t('Button', 'बटन')}</td><td>14–18°C</td><td>{t('High', 'अधिक')}</td><td>{t('Medium', 'मध्यम')}</td><td>{t('High', 'कठिन')}</td></tr>
            <tr><td>{t('Oyster', 'ऑयस्टर')}</td><td>20–30°C</td><td>{t('Low', 'कम')}</td><td>{t('High', 'उच्च')}</td><td>{t('Easy', 'आसान')}</td></tr>
            <tr><td>{t('Milky', 'मिल्की')}</td><td>25–35°C</td><td>{t('Medium', 'मध्यम')}</td><td>{t('Medium', 'मध्यम')}</td><td>{t('Easy', 'आसान')}</td></tr>
            <tr><td>{t('Paddy Straw', 'पैडी स्ट्रॉ')}</td><td>30–38°C</td><td>{t('Low', 'कम')}</td><td>{t('Medium', 'मध्यम')}</td><td>{t('Easy', 'आसान')}</td></tr>
            <tr><td>{t('Shiitake', 'शिटाके')}</td><td>18–25°C</td><td>{t('Low–High', 'कम-अधिक')}</td><td>{t('Very High', 'बहुत उच्च')}</td><td>{t('Moderate', 'मध्यम')}</td></tr>
          </tbody>
        </table>
      </div>

      <div className="ifp-profitability-box">
        <h3 className="ifp-section-title">{t('Which Mushroom is More Profitable?', 'कौन सा मशरूम अधिक लाभदायक है?')}</h3>
        <div className="ifp-profit-grid">
          {[
            { for: t('Beginners', 'शुरुआती'), pick: t('Oyster mushroom – low investment, fast returns', 'ऑयस्टर मशरूम – कम निवेश, तेज रिटर्न'), icon: '👨‍🌾' },
            { for: t('Low Investment', 'कम निवेश'), pick: t('Paddy straw – quick income with minimal setup', 'पैडी स्ट्रॉ – न्यूनतम सेटअप के साथ त्वरित आय'), icon: '💵' },
            { for: t('Hot Climate', 'गर्म जलवायु'), pick: t('Milky mushroom – grows well, stable profits', 'मिल्की मशरूम – अच्छी वृद्धि, स्थिर मुनाफा'), icon: '☀️' },
            { for: t('High Profit Margins', 'उच्च मुनाफा मार्जिन'), pick: t('Shiitake – premium variety, export demand', 'शिटाके – प्रीमियम किस्म, निर्यात मांग'), icon: '💎' },
            { for: t('Large-Scale Commercial', 'बड़े पैमाने पर व्यावसायिक'), pick: t('Button mushroom – consistent demand, steady income', 'बटन मशरूम – स्थिर मांग, नियमित आय'), icon: '🏭' },
          ].map((p, i) => (
            <div key={i} className="ifp-profit-card">
              <span className="ifp-profit-icon">{p.icon}</span>
              <p className="ifp-profit-for">{t('For', 'के लिए')}: {p.for}</p>
              <p className="ifp-profit-pick">{p.pick}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-market-demand">
        <h3 className="ifp-section-title">{t('Market Demand in India', 'भारत में बाजार मांग')}</h3>
        <div className="ifp-demand-factors">
          {[
            t('Growing health awareness among consumers', 'उपभोक्ताओं में बढ़ती स्वास्थ्य जागरूकता'),
            t('Rising vegetarian and vegan population', 'बढ़ते शाकाहारी और वीगन आबादी'),
            t('Rapid expansion of HORECA sector (Hotels, Restaurants, Catering)', 'HORECA क्षेत्र (होटल, रेस्तरां, केटरिंग) का तेज विस्तार'),
            t('Increasing demand for organic and functional foods', 'जैविक और कार्यात्मक खाद्य पदार्थों की बढ़ती मांग'),
            t('Popular among women entrepreneurs, self-help groups, and agri-startups', 'महिला उद्यमियों, स्वयं सहायता समूहों और कृषि स्टार्टअप्स में लोकप्रिय'),
            t('Value-added products: dried mushrooms, mushroom powder, pickles', 'मूल्यवर्धित उत्पाद: सूखे मशरूम, मशरूम पाउडर, अचार'),
          ].map((d, i) => (
            <div key={i} className="ifp-demand-item">
              <span className="ifp-demand-check">✓</span>
              <span>{d}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-medicinal-mushrooms">
        <h3 className="ifp-section-title">{t('Medicinal Mushrooms', 'औषधीय मशरूम')}</h3>
        <p className="ifp-medicinal-intro">{t('Medicinal mushrooms are gaining attention for their health benefits and are widely used in the nutraceutical and healthcare industries.', 'औषधीय मशरूम अपने स्वास्थ्य लाभों के लिए ध्यान आकर्षित कर रहे हैं और न्यूट्रास्युटिकल और स्वास्थ्य उद्योगों में व्यापक रूप से उपयोग किए जाते हैं।')}</p>
        <div className="ifp-med-mush-grid">
          {[
            { name: t('Reishi', 'रेइशी'), benefits: [t('Boosts immunity', 'रोग प्रतिरक्षा बढ़ाता है'), t('Reduces stress', 'तनाव कम करता है')] },
            { name: t('Cordyceps', 'कॉर्डिसेप्स'), benefits: [t('Enhances energy', 'ऊर्जा बढ़ाता है'), t('Improves stamina', 'सहनशक्ति सुधारता है')] },
            { name: t("Lion's Mane", 'लायंस मेन'), benefits: [t('Supports brain health', 'मस्तिष्क स्वास्थ्य का समर्थन करता है'), t('Improves memory', 'स्मरण शक्ति सुधारता है')] },
          ].map((m, i) => (
            <div key={i} className="ifp-med-mush-card">
              <h4>{m.name}</h4>
              <ul>{m.benefits.map((b, j) => <li key={j}>{b}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="ifp-med-mush-note">{t('These mushrooms offer premium pricing and strong export potential.', 'ये मशरूम प्रीमियम मूल्य निर्धारण और मजबूत निर्यात क्षमता प्रदान करते हैं।')}</p>
      </div>
    </div>
  );

  const renderMedicinal = () => (
    <div className="ifp-tab-content">
      <div className="ifp-plant-accordion">
        {medicinalPlants.map((plant) => {
          const isExpanded = expandedPlants.has(plant.id);
          return (
            <div key={plant.id} className={`ifp-plant-card ${isExpanded ? 'expanded' : ''}`}>
              <div className="ifp-plant-header" onClick={() => togglePlant(plant.id)}>
                <span className="ifp-plant-icon">{plant.icon}</span>
                <div className="ifp-plant-title-group">
                  <h4 className="ifp-plant-name">{plant.name}</h4>
                  <span className="ifp-plant-preview">{plant.preview}</span>
                </div>
                <span className={`ifp-plant-arrow ${isExpanded ? 'open' : ''}`}>▼</span>
              </div>
              <div className={`ifp-plant-body ${isExpanded ? 'open' : ''}`}>
                {plant.id === 'rosemary' && renderRosemaryContent()}
                {plant.id === 'ashwagandha' && renderAshwagandhaContent()}
                {plant.id === 'brahmi' && renderBrahmiContent()}
                {plant.id === 'kalmegh' && renderKalmeghContent()}
                {plant.id === 'turmeric' && renderTurmericContent()}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderRosemaryContent = () => (
    <div className="ifp-plant-content-inner">
      <div className="ifp-basics-grid">
        <h4 className="ifp-sub-title">{t('Basic Information', 'मूल जानकारी')}</h4>
        <div className="ifp-basics-cards">
          {rosemaryInfo.basics.map((b, i) => (
            <div key={i} className="ifp-basic-card">
              <span className="ifp-basic-label">{b.label}</span>
              <span className="ifp-basic-value">{b.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-ooty-section">
        <h4 className="ifp-sub-title">{t('Ooty-1 Variety – Special Features', 'ऊटी-1 किस्म – विशेष विशेषताएं')}</h4>
        <div className="ifp-ooty-features-grid">
          {rosemaryInfo.ootyFeatures.map((f, i) => (
            <div key={i} className="ifp-ooty-feature">
              <span className="ifp-feature-check">✓</span>
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-soil-climate-section">
        <h4 className="ifp-sub-title">{t('Soil & Climate Requirements', 'मिट्टी और जलवायु आवश्यकताएं')}</h4>
        <div className="ifp-soil-cards">
          {rosemaryInfo.soilClimate.map((s, i) => (
            <div key={i} className="ifp-soil-card">
              <span className="ifp-soil-label">{s.label}</span>
              <span className="ifp-soil-value">{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-propagation-section">
        <h4 className="ifp-sub-title">{t('Propagation & Seedling Preparation', 'प्रचार और पौध तैयारी')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.propagation.map((p, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-planting-section">
        <h4 className="ifp-sub-title">{t('Planting Details', 'रोपण विवरण')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.planting.map((p, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-irrigation-section">
        <h4 className="ifp-sub-title">{t('Irrigation', 'सिंचाई')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.irrigation.map((p, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-manure-section">
        <h4 className="ifp-sub-title">{t('Manure & Fertilizer Schedule', 'खाद और उर्वरक अनुसूची')}</h4>
        <div className="ifp-manure-grid">
          {rosemaryInfo.manure.map((m, i) => (
            <div key={i} className="ifp-manure-card">
              <span className="ifp-manure-label">{m.label}</span>
              <span className="ifp-manure-value">{m.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-foliar-section">
        <h4 className="ifp-sub-title">{t('Foliar Spray Schedule', 'फोलियर स्प्रे अनुसूची')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.foliarSpray.map((f, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-weed-section">
        <h4 className="ifp-sub-title">{t('Weed Management', 'खरपतवार प्रबंधन')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.weedManagement.map((w, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{w}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-protection-section">
        <h4 className="ifp-sub-title">{t('Crop Protection', 'फसल सुरक्षा')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.cropProtection.map((c, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-harvest-section">
        <h4 className="ifp-sub-title">{t('Harvesting', 'कटाई')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.harvesting.map((h, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-processing-section">
        <h4 className="ifp-sub-title">{t('Leaf Processing', 'पत्ती प्रसंस्करण')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.processing.map((p, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-oil-section">
        <h4 className="ifp-sub-title">{t('Oil Extraction', 'तेल निष्कर्षण')}</h4>
        <div className="ifp-steps-list">
          {rosemaryInfo.oilExtraction.map((o, i) => (
            <div key={i} className="ifp-step-item">
              <span className="ifp-step-num">{i + 1}</span>
              <span>{o}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-yield-section">
        <h4 className="ifp-sub-title">{t('Yield Summary', 'उपज सारांश')}</h4>
        <div className="ifp-yield-cards">
          {rosemaryInfo.yieldSummary.map((y, i) => (
            <div key={i} className="ifp-yield-card">
              <span className="ifp-yield-product">{y.product}</span>
              <span className="ifp-yield-value">{y.yield}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ifp-economics-section">
        <h4 className="ifp-sub-title">{t('Economics (Per Acre)', 'अर्थशास्त्र (प्रति एकड़)')}</h4>
        <div className="ifp-eco-cards">
          <div className="ifp-eco-card ifp-eco-cost">
            <span className="ifp-eco-label">{t('Investment Cost', 'निवेश लागत')}</span>
            <span className="ifp-eco-value">{rosemaryInfo.economics.cost}</span>
          </div>
          <div className="ifp-eco-card ifp-eco-income">
            <span className="ifp-eco-label">{t('Income', 'आय')}</span>
            <span className="ifp-eco-value">{rosemaryInfo.economics.income}</span>
          </div>
        </div>
      </div>

      <div className="ifp-medicinal-benefits-section">
        <h4 className="ifp-sub-title">{t('Rosemary Medicinal Benefits', 'रोजमेरी के औषधीय लाभ')}</h4>
        <div className="ifp-med-benefits-grid">
          {rosemaryInfo.medicinalBenefits.map((b, i) => (
            <div key={i} className="ifp-med-benefit">
              <span className="ifp-med-benefit-num">{i + 1}</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAshwagandhaContent = () => (
    <div className="ifp-plant-content-inner">
      <div className="ifp-basics-grid">
        <h4 className="ifp-sub-title">{t('Basic Information', 'मूल जानकारी')}</h4>
        <div className="ifp-basics-cards">{ashwagandhaInfo.basics.map((b, i) => (<div key={i} className="ifp-basic-card"><span className="ifp-basic-label">{b.label}</span><span className="ifp-basic-value">{b.value}</span></div>))}</div>
      </div>
      <div className="ifp-medicinal-section">
        <h4 className="ifp-sub-title">{t('Medicinal Properties & Uses', 'औषधीय गुण और उपयोग')}</h4>
        <div className="ifp-steps-list">{ashwagandhaInfo.medicinalProperties.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-soil-climate-section">
        <h4 className="ifp-sub-title">{t('Soil & Climate', 'मिट्टी और जलवायु')}</h4>
        <div className="ifp-soil-cards">{ashwagandhaInfo.soilClimate.map((s, i) => (<div key={i} className="ifp-soil-card"><span className="ifp-soil-label">{s.label}</span><span className="ifp-soil-value">{s.value}</span></div>))}</div>
      </div>
      <div className="ifp-variety-section">
        <h4 className="ifp-sub-title">{t('Variety – Jawahar', 'किस्म – जवाहर')}</h4>
        <div className="ifp-steps-list">{ashwagandhaInfo.variety.map((v, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{v}</span></div>))}</div>
      </div>
      <div className="ifp-propagation-section">
        <h4 className="ifp-sub-title">{t('Propagation & Planting', 'प्रचार और रोपण')}</h4>
        <div className="ifp-steps-list">{ashwagandhaInfo.propagation.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-manure-section">
        <h4 className="ifp-sub-title">{t('Manure & Fertilizer', 'खाद और उर्वरक')}</h4>
        <div className="ifp-manure-grid">{ashwagandhaInfo.manure.map((m, i) => (<div key={i} className="ifp-manure-card"><span className="ifp-manure-label">{m.label}</span><span className="ifp-manure-value">{m.value}</span></div>))}</div>
      </div>
      <div className="ifp-irrigation-section">
        <h4 className="ifp-sub-title">{t('Irrigation', 'सिंचाई')}</h4>
        <div className="ifp-steps-list">{ashwagandhaInfo.irrigation.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-protection-section">
        <h4 className="ifp-sub-title">{t('Pests & Diseases', 'कीट और रोग')}</h4>
        <div className="ifp-steps-list">{ashwagandhaInfo.cropProtection.map((c, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{c}</span></div>))}</div>
      </div>
      <div className="ifp-harvest-section">
        <h4 className="ifp-sub-title">{t('Harvesting & Processing', 'कटाई और प्रसंस्करण')}</h4>
        <div className="ifp-steps-list">{ashwagandhaInfo.harvesting.map((h, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{h}</span></div>))}</div>
      </div>
      <div className="ifp-yield-section">
        <h4 className="ifp-sub-title">{t('Yield', 'उपज')}</h4>
        <div className="ifp-yield-cards">{ashwagandhaInfo.yield.map((y, i) => (<div key={i} className="ifp-yield-card"><span className="ifp-yield-product">{y.product}</span><span className="ifp-yield-value">{y.value}</span></div>))}</div>
      </div>
      <div className="ifp-economics-section">
        <h4 className="ifp-sub-title">{t('Economics', 'अर्थशास्त्र')}</h4>
        <div className="ifp-eco-cards">
          <div className="ifp-eco-card ifp-eco-cost"><span className="ifp-eco-label">{t('Cost', 'लागत')}</span><span className="ifp-eco-value">{ashwagandhaInfo.economics.cost}/ha</span></div>
          <div className="ifp-eco-card ifp-eco-income"><span className="ifp-eco-label">{t('Root Price', 'जड़ मूल्य')}</span><span className="ifp-eco-value">{ashwagandhaInfo.economics.rootPrice}</span></div>
        </div>
      </div>
      <div className="ifp-market-section">
        <h4 className="ifp-sub-title">{t('Market', 'बाजार')}</h4>
        <div className="ifp-steps-list">{ashwagandhaInfo.market.map((m, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{m}</span></div>))}</div>
      </div>
    </div>
  );

  const renderBrahmiContent = () => (
    <div className="ifp-plant-content-inner">
      <div className="ifp-basics-grid">
        <h4 className="ifp-sub-title">{t('Basic Information', 'मूल जानकारी')}</h4>
        <div className="ifp-basics-cards">{brahmiInfo.basics.map((b, i) => (<div key={i} className="ifp-basic-card"><span className="ifp-basic-label">{b.label}</span><span className="ifp-basic-value">{b.value}</span></div>))}</div>
      </div>
      <div className="ifp-medicinal-section">
        <h4 className="ifp-sub-title">{t('Medicinal Uses', 'औषधीय उपयोग')}</h4>
        <div className="ifp-steps-list">{brahmiInfo.medicinalUses.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-soil-climate-section">
        <h4 className="ifp-sub-title">{t('Soil & Climate', 'मिट्टी और जलवायु')}</h4>
        <div className="ifp-soil-cards">{brahmiInfo.soilClimate.map((s, i) => (<div key={i} className="ifp-soil-card"><span className="ifp-soil-label">{s.label}</span><span className="ifp-soil-value">{s.value}</span></div>))}</div>
      </div>
      <div className="ifp-propagation-section">
        <h4 className="ifp-sub-title">{t('Propagation', 'प्रचार')}</h4>
        <div className="ifp-steps-list">{brahmiInfo.propagation.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-manure-section">
        <h4 className="ifp-sub-title">{t('Manure & Fertilizer', 'खाद और उर्वरक')}</h4>
        <div className="ifp-manure-grid">{brahmiInfo.manure.map((m, i) => (<div key={i} className="ifp-manure-card"><span className="ifp-manure-label">{m.label}</span><span className="ifp-manure-value">{m.value}</span></div>))}</div>
      </div>
      <div className="ifp-irrigation-section">
        <h4 className="ifp-sub-title">{t('Irrigation', 'सिंचाई')}</h4>
        <div className="ifp-steps-list">{brahmiInfo.irrigation.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-protection-section">
        <h4 className="ifp-sub-title">{t('Pests', 'कीट')}</h4>
        <div className="ifp-steps-list">{brahmiInfo.pests.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-harvest-section">
        <h4 className="ifp-sub-title">{t('Harvesting & Processing', 'कटाई और प्रसंस्करण')}</h4>
        <div className="ifp-steps-list">{brahmiInfo.harvesting.map((h, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{h}</span></div>))}</div>
      </div>
      <div className="ifp-yield-section">
        <h4 className="ifp-sub-title">{t('Yield', 'उपज')}</h4>
        <div className="ifp-yield-cards">{brahmiInfo.yield.map((y, i) => (<div key={i} className="ifp-yield-card"><span className="ifp-yield-product">{y.product}</span><span className="ifp-yield-value">{y.value}</span></div>))}</div>
      </div>
    </div>
  );

  const renderKalmeghContent = () => (
    <div className="ifp-plant-content-inner">
      <div className="ifp-basics-grid">
        <h4 className="ifp-sub-title">{t('Basic Information', 'मूल जानकारी')}</h4>
        <div className="ifp-basics-cards">{kalmeghInfo.basics.map((b, i) => (<div key={i} className="ifp-basic-card"><span className="ifp-basic-label">{b.label}</span><span className="ifp-basic-value">{b.value}</span></div>))}</div>
      </div>
      <div className="ifp-soil-climate-section">
        <h4 className="ifp-sub-title">{t('Soil & Climate', 'मिट्टी और जलवायु')}</h4>
        <div className="ifp-soil-cards">{kalmeghInfo.soilClimate.map((s, i) => (<div key={i} className="ifp-soil-card"><span className="ifp-soil-label">{s.label}</span><span className="ifp-soil-value">{s.value}</span></div>))}</div>
      </div>
      <div className="ifp-propagation-section">
        <h4 className="ifp-sub-title">{t('Propagation & Planting', 'प्रचार और रोपण')}</h4>
        <div className="ifp-steps-list">{kalmeghInfo.propagation.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-manure-section">
        <h4 className="ifp-sub-title">{t('Manure (Organic Only)', 'खाद (केवल जैविक)')}</h4>
        <div className="ifp-steps-list">{kalmeghInfo.manure.map((m, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{m}</span></div>))}</div>
      </div>
      <div className="ifp-irrigation-section">
        <h4 className="ifp-sub-title">{t('Irrigation', 'सिंचाई')}</h4>
        <div className="ifp-steps-list">{kalmeghInfo.irrigation.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-harvest-section">
        <h4 className="ifp-sub-title">{t('Harvesting', 'कटाई')}</h4>
        <div className="ifp-steps-list">{kalmeghInfo.harvesting.map((h, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{h}</span></div>))}</div>
      </div>
      <div className="ifp-yield-section">
        <h4 className="ifp-sub-title">{t('Yield', 'उपज')}</h4>
        <div className="ifp-yield-cards">{kalmeghInfo.yield.map((y, i) => (<div key={i} className="ifp-yield-card"><span className="ifp-yield-product">{y.product}</span><span className="ifp-yield-value">{y.value}</span></div>))}</div>
      </div>
      <div className="ifp-economics-section">
        <h4 className="ifp-sub-title">{t('Economics', 'अर्थशास्त्र')}</h4>
        <div className="ifp-eco-cards">
          <div className="ifp-eco-card ifp-eco-cost"><span className="ifp-eco-label">{t('Cost', 'लागत')}</span><span className="ifp-eco-value">{kalmeghInfo.economics.cost}/ha</span></div>
          <div className="ifp-eco-card ifp-eco-income"><span className="ifp-eco-label">{t('Return', 'रिटर्न')}</span><span className="ifp-eco-value">{kalmeghInfo.economics.return}/ha</span></div>
          <div className="ifp-eco-card ifp-eco-profit"><span className="ifp-eco-label">{t('Net Income', 'शुद्ध आय')}</span><span className="ifp-eco-value">{kalmeghInfo.economics.netIncome}/ha</span></div>
        </div>
      </div>
    </div>
  );

  const renderTurmericContent = () => (
    <div className="ifp-plant-content-inner">
      <div className="ifp-basics-grid">
        <h4 className="ifp-sub-title">{t('Basic Information', 'मूल जानकारी')}</h4>
        <div className="ifp-basics-cards">{turmericInfo.basics.map((b, i) => (<div key={i} className="ifp-basic-card"><span className="ifp-basic-label">{b.label}</span><span className="ifp-basic-value">{b.value}</span></div>))}</div>
      </div>
      <div className="ifp-medicinal-section">
        <h4 className="ifp-sub-title">{t('Medicinal & Commercial Uses', 'औषधीय और व्यावसायिक उपयोग')}</h4>
        <div className="ifp-steps-list">{turmericInfo.medicinalCommercial.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-global-section">
        <h4 className="ifp-sub-title">{t('Global & Indian Scenario', 'वैश्विक और भारतीय परिदृश्य')}</h4>
        <div className="ifp-steps-list">{turmericInfo.globalScenario.map((g, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{g}</span></div>))}</div>
      </div>
      <div className="ifp-soil-climate-section">
        <h4 className="ifp-sub-title">{t('Soil & Climate', 'मिट्टी और जलवायु')}</h4>
        <div className="ifp-soil-cards">{turmericInfo.soilClimate.map((s, i) => (<div key={i} className="ifp-soil-card"><span className="ifp-soil-label">{s.label}</span><span className="ifp-soil-value">{s.value}</span></div>))}</div>
      </div>
      <div className="ifp-variety-section">
        <h4 className="ifp-sub-title">{t('Varieties', 'किस्में')}</h4>
        <div className="ifp-steps-list">{turmericInfo.varieties.map((v, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{v}</span></div>))}</div>
      </div>
      <div className="ifp-propagation-section">
        <h4 className="ifp-sub-title">{t('Propagation & Planting', 'प्रचार और रोपण')}</h4>
        <div className="ifp-steps-list">{turmericInfo.propagation.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-manure-section">
        <h4 className="ifp-sub-title">{t('Manure & Mulching', 'खाद और मल्चिंग')}</h4>
        <div className="ifp-manure-grid">{turmericInfo.manure.map((m, i) => (<div key={i} className="ifp-manure-card"><span className="ifp-manure-label">{m.label}</span><span className="ifp-manure-value">{m.value}</span></div>))}</div>
      </div>
      <div className="ifp-intercrop-section">
        <h4 className="ifp-sub-title">{t('Intercropping & Rotation', 'अंतर फसल और फसल चक्र')}</h4>
        <div className="ifp-steps-list">{turmericInfo.intercropping.map((p, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{p}</span></div>))}</div>
      </div>
      <div className="ifp-protection-section">
        <h4 className="ifp-sub-title">{t('Plant Protection', 'पौध सुरक्षा')}</h4>
        <div className="ifp-steps-list">{turmericInfo.plantProtection.map((c, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{c}</span></div>))}</div>
      </div>
      <div className="ifp-harvest-section">
        <h4 className="ifp-sub-title">{t('Harvesting', 'कटाई')}</h4>
        <div className="ifp-steps-list">{turmericInfo.harvesting.map((h, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{h}</span></div>))}</div>
      </div>
      <div className="ifp-curing-section">
        <h4 className="ifp-sub-title">{t('Curing Process', 'क्योरिंग प्रक्रिया')}</h4>
        <div className="ifp-steps-list">{turmericInfo.curing.map((c, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{c}</span></div>))}</div>
      </div>
      <div className="ifp-seed-section">
        <h4 className="ifp-sub-title">{t('Seed Preservation', 'बीज संरक्षण')}</h4>
        <div className="ifp-steps-list">{turmericInfo.seedPreservation.map((s, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{s}</span></div>))}</div>
      </div>
      <div className="ifp-yield-section">
        <h4 className="ifp-sub-title">{t('Yield', 'उपज')}</h4>
        <div className="ifp-yield-cards">{turmericInfo.yield.map((y, i) => (<div key={i} className="ifp-yield-card"><span className="ifp-yield-product">{y.product}</span><span className="ifp-yield-value">{y.value}</span></div>))}</div>
      </div>
      <div className="ifp-economics-section">
        <h4 className="ifp-sub-title">{t('Economics', 'अर्थशास्त्र')}</h4>
        <div className="ifp-eco-cards">
          <div className="ifp-eco-card ifp-eco-cost"><span className="ifp-eco-label">{t('Cost', 'लागत')}</span><span className="ifp-eco-value">{turmericInfo.economics.cost}/acre</span></div>
          <div className="ifp-eco-card ifp-eco-income"><span className="ifp-eco-label">{t('Sale Price', 'विक्रय मूल्य')}</span><span className="ifp-eco-value">{turmericInfo.economics.salePrice}</span></div>
          <div className="ifp-eco-card ifp-eco-profit"><span className="ifp-eco-label">{t('Net Income', 'शुद्ध आय')}</span><span className="ifp-eco-value">{turmericInfo.economics.netIncome}/acre</span></div>
        </div>
      </div>
      <div className="ifp-market-section">
        <h4 className="ifp-sub-title">{t('Trading Centers', 'व्यापार केंद्र')}</h4>
        <div className="ifp-steps-list">{turmericInfo.tradingCenters.map((tc, i) => (<div key={i} className="ifp-step-item"><span className="ifp-step-num">{i + 1}</span><span>{tc}</span></div>))}</div>
      </div>
    </div>
  );

  return (
    <div className="ifp-page">
      <Navbar />
      <section className="ifp-hero">
        <div className="ifp-hero-content">
          <h1 className="ifp-hero-title">{t('Innovative Farming', 'आधुनिक खेती')}</h1>
          <p className="ifp-hero-subtitle">{t('Learn about high-value crops and modern farming techniques for better profits', 'बेहतर मुनाफे के लिए उच्च मूल्य वाली फसलों और आधुनिक खेती तकनीकों के बारे में जानें')}</p>
        </div>
        <div className="ifp-hero-wave">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,64 C480,120 960,0 1440,64 L1440,120 L0,120 Z" fill="#ffffff"/>
          </svg>
        </div>
      </section>
      <section className="ifp-content-section">
        <div className="container">
          <div className="ifp-tabs">
            {tabs.map((tab) => (
              <button key={tab.id} className={`ifp-tab-btn ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
                <span className="ifp-tab-icon">{tab.icon}</span>
                <span className="ifp-tab-label">{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="ifp-content">
            {activeTab === 'mushroom' && renderMushroom()}
            {activeTab === 'medicinal' && renderMedicinal()}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default InnovativeFarmingPage;
