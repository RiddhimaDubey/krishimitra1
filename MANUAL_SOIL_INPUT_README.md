# Manual Soil Input System

## Overview
This system allows users to manually input soil health card data for crop prediction and soil analysis.

## Files Created

### 1. Python ML Server (`app_extended.py`)
**Location**: `krishimitra.py-crop/krishimitra.py-crop/`

**Endpoints**:
- `POST /predict` - Basic crop prediction (N, P, K, temperature, humidity, pH, rainfall)
- `POST /predict-extended` - Full analysis with all soil parameters

**Features**:
- Crop recommendation based on ML model
- Soil deficiency detection
- Fertilizer recommendations
- Crop information (season, water, profit, duration)

**Run Command**:
```bash
cd krishimitra.py-crop/krishimitra.py-crop
python app_extended.py
```

### 2. Backend Controller (`CropPredictionController.java`)
**Location**: `back/src/main/java/com/example/krishi/demo/controller/`

**Endpoints**:
- `POST /api/soil/predict` - Basic crop prediction
- `POST /api/soil/predict-extended` - Full soil analysis with all parameters
- `GET /api/soil/health` - Check ML server status

**Run Command**:
```bash
cd back
./mvnw spring-boot:run
```

### 3. Frontend API (`cropPrediction.js`)
**Location**: `krishimitra/src/api/`

**Functions**:
- `predictCropManual(data)` - Call basic prediction
- `predictCropExtended(data)` - Call extended analysis
- `checkMLHealth()` - Check ML server status

### 4. Manual Input Component (`ManualSoilInput.jsx`)
**Location**: `krishimitra/src/components/ManualSoilInput/`

**Input Fields**:
1. **Location Details**
   - Village Name
   - Field Area (acres)

2. **Macro-Nutrients (Primary)**
   - Nitrogen (N) - kg/ha
   - Phosphorus (P) - kg/ha
   - Potassium (K) - kg/ha

3. **Secondary Nutrient**
   - Sulphur (S) - kg/ha

4. **Micro-Nutrients**
   - Zinc (Zn) - ppm
   - Iron (Fe) - ppm
   - Copper (Cu) - ppm
   - Manganese (Mn) - ppm
   - Boron (Bo) - ppm

5. **Physical & Chemical Parameters**
   - pH (Acidity)
   - EC (Electrical Conductivity) - dS/m
   - Organic Carbon (OC) - %

6. **Climate Conditions**
   - Temperature - °C
   - Humidity - %
   - Rainfall - mm

## How to Run

### Step 1: Start Python ML Server
```bash
cd krishimitra.py-crop/krishimitra.py-crop
python app_extended.py
# Runs on http://localhost:5000
```

### Step 2: Start Backend
```bash
cd back
./mvnw spring-boot:run
# Runs on http://localhost:8080
```

### Step 3: Start Frontend
```bash
cd krishimitra
npm run dev
# Runs on http://localhost:5173
```

### Step 4: Access the Application
1. Go to http://localhost:5173
2. Login or register
3. Go to Upload page (from navbar)
4. Click "Manual Entry" tab
5. Fill in the soil health card values
6. Click "Analyze & Predict Crop"

## Soil Parameters Reference

| Parameter | Symbol | Unit | Normal Range |
|-----------|--------|------|-------------|
| Nitrogen | N | kg/ha | 40-80 |
| Phosphorus | P | kg/ha | 20-40 |
| Potassium | K | kg/ha | 40-60 |
| Sulphur | S | kg/ha | 10-20 |
| Zinc | Zn | ppm | 0.5-2.0 |
| Iron | Fe | ppm | 2.5-10 |
| Copper | Cu | ppm | 0.2-2.0 |
| Manganese | Mn | ppm | 2.0-10 |
| Boron | Bo | ppm | 0.5-1.5 |
| pH | pH | - | 6.0-7.5 |
| EC | EC | dS/m | 0-4.0 |
| Organic Carbon | OC | % | 0.5-2.0 |

## Supported Crops
The ML model supports 22 crops:
rice, maize, chickpea, kidneybeans, pigeonpeas, mothbeans, mungbean, blackgram, lentil, pomegranate, banana, mango, grapes, watermelon, muskmelon, apple, orange, papaya, coconut, cotton, jute, coffee

## Features

1. **Automatic Deficiency Detection**: Identifies which nutrients are low or high
2. **Fertilizer Recommendations**: Suggests appropriate fertilizers based on deficiencies
3. **Crop Information**: Shows season, water requirement, profit potential, and duration
4. **Soil Quality Assessment**: Rates soil as Good, Fair, or Poor
5. **Bilingual Support**: Works in both English and Hindi
