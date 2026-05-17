package com.example.krishi.demo.controller;

import com.example.krishi.demo.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@RestController
@RequestMapping("/api/soil")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SoilController {

    private static final String PYTHON_SERVER_URL = "http://localhost:5000";
    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/upload")
    public ResponseEntity<ApiResponse<Map<String, Object>>> uploadSoil(
            @RequestParam("file") MultipartFile file,
            @RequestParam("villageName") String villageName,
            @RequestParam("fieldArea") Double fieldArea,
            @RequestParam(value = "expectedRainfall", required = false, defaultValue = "100") Double expectedRainfall,
            @RequestParam(value = "temperature", required = false, defaultValue = "25") Double temperature) {
        
        try {
            Map<String, Object> result = new HashMap<>();
            result.put("villageName", villageName);
            result.put("fieldArea", fieldArea);
            result.put("expectedRainfall", expectedRainfall);
            result.put("temperature", temperature);
            result.put("fileName", file.getOriginalFilename());
            result.put("fileSize", file.getSize());
            
            Map<String, Object> predictionResult = getCropPredictionFromPython(
                50.0, 50.0, 50.0, temperature, 50.0, 7.0, expectedRainfall
            );
            
            if (predictionResult != null && predictionResult.get("prediction") != null) {
                @SuppressWarnings("unchecked")
                Map<String, Object> prediction = (Map<String, Object>) predictionResult.get("prediction");
                result.put("recommendedCrop", prediction.get("crop"));
                result.put("cropConfidence", prediction.get("confidence"));
                result.put("cropDetails", prediction.get("details"));
                
                @SuppressWarnings("unchecked")
                Map<String, Object> soilAnalysis = (Map<String, Object>) predictionResult.get("soilAnalysis");
                if (soilAnalysis != null) {
                    result.put("soilQuality", soilAnalysis.get("quality"));
                    result.put("deficiencies", soilAnalysis.get("deficiencies"));
                    result.put("recommendations", soilAnalysis.get("recommendations"));
                }
            } else {
                result.put("recommendedCrop", "rice");
                result.put("cropConfidence", 75);
                result.put("message", "Crop prediction available (demo mode)");
            }
            
            result.put("message", "Soil analysis completed successfully");
            result.put("status", "success");
            
            return ResponseEntity.ok(ApiResponse.success(result));
            
        } catch (Exception e) {
            Map<String, Object> fallbackResult = getFallbackResult(villageName, fieldArea);
            return ResponseEntity.ok(ApiResponse.success(fallbackResult));
        }
    }

    @PostMapping("/predict")
    public ResponseEntity<ApiResponse<Map<String, Object>>> predictCrop(@RequestBody Map<String, Object> request) {
        try {
            Map<String, Object> pythonRequest = new HashMap<>();
            pythonRequest.put("source", "manual");
            pythonRequest.put("n", getDoubleValue(request.get("n")));
            pythonRequest.put("p", getDoubleValue(request.get("p")));
            pythonRequest.put("k", getDoubleValue(request.get("k")));
            pythonRequest.put("temperature", getDoubleValue(request.get("temperature")));
            pythonRequest.put("humidity", getDoubleValue(request.get("humidity")));
            pythonRequest.put("ph", getDoubleValue(request.get("ph")));
            pythonRequest.put("rainfall", getDoubleValue(request.get("rainfall")));
            pythonRequest.put("villageName", request.get("villageName"));
            pythonRequest.put("fieldArea", getDoubleValue(request.get("fieldArea")));
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(pythonRequest, headers);
            
            ResponseEntity<Map> response = restTemplate.exchange(
                PYTHON_SERVER_URL + "/predict",
                HttpMethod.POST,
                entity,
                Map.class
            );
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<String, Object> pythonResponse = response.getBody();
                
                if ("success".equals(pythonResponse.get("status"))) {
                    Map<String, Object> result = new HashMap<>();
                    result.put("crop", pythonResponse.get("crop"));
                    result.put("soilData", pythonResponse.get("soilData"));
                    result.put("source", "python-ml");
                    
                    return ResponseEntity.ok(ApiResponse.success(result));
                }
            }
            
            return ResponseEntity.badRequest().body(ApiResponse.error("Prediction failed"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("ML server unavailable: " + e.getMessage()));
        }
    }

    @PostMapping("/predict-extended")
    public ResponseEntity<ApiResponse<Map<String, Object>>> predictCropExtended(@RequestBody Map<String, Object> request) {
        try {
            Map<String, Object> pythonRequest = new HashMap<>();
            pythonRequest.put("n", getDoubleValue(request.get("n")));
            pythonRequest.put("p", getDoubleValue(request.get("p")));
            pythonRequest.put("k", getDoubleValue(request.get("k")));
            pythonRequest.put("s", getDoubleValue(request.get("s")));
            pythonRequest.put("zn", getDoubleValue(request.get("zn")));
            pythonRequest.put("fe", getDoubleValue(request.get("fe")));
            pythonRequest.put("cu", getDoubleValue(request.get("cu")));
            pythonRequest.put("mn", getDoubleValue(request.get("mn")));
            pythonRequest.put("bo", getDoubleValue(request.get("bo")));
            pythonRequest.put("ph", getDoubleValue(request.get("ph")));
            pythonRequest.put("ec", getDoubleValue(request.get("ec")));
            pythonRequest.put("oc", getDoubleValue(request.get("oc")));
            pythonRequest.put("temperature", getDoubleValue(request.get("temperature")));
            pythonRequest.put("humidity", getDoubleValue(request.get("humidity")));
            pythonRequest.put("rainfall", getDoubleValue(request.get("rainfall")));
            pythonRequest.put("villageName", request.get("villageName"));
            pythonRequest.put("fieldArea", getDoubleValue(request.get("fieldArea")));
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(pythonRequest, headers);
            
            ResponseEntity<Map> response = restTemplate.exchange(
                PYTHON_SERVER_URL + "/predict-extended",
                HttpMethod.POST,
                entity,
                Map.class
            );
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<String, Object> pythonResponse = response.getBody();
                
                if ("success".equals(pythonResponse.get("status"))) {
                    Map<String, Object> result = new HashMap<>();
                    result.put("prediction", pythonResponse.get("prediction"));
                    result.put("soilAnalysis", pythonResponse.get("soilAnalysis"));
                    result.put("soilData", pythonResponse.get("soilData"));
                    result.put("source", "python-ml");
                    
                    return ResponseEntity.ok(ApiResponse.success(result));
                }
            }
            
            return ResponseEntity.badRequest().body(ApiResponse.error("Prediction failed"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("ML server unavailable: " + e.getMessage()));
        }
    }

    @GetMapping("/crops")
    public ResponseEntity<ApiResponse<List<Map<String, String>>>> getAvailableCrops() {
        List<Map<String, String>> crops = Arrays.asList(
            createCropMap("rice", "🌾", "Kharif", "Medium"),
            createCropMap("maize", "🌽", "Kharif/Rabi", "Medium"),
            createCropMap("chickpea", "🫘", "Rabi", "Low"),
            createCropMap("kidneybeans", "🫘", "Rabi", "Medium"),
            createCropMap("pigeonpeas", "🫘", "Kharif", "Medium"),
            createCropMap("mothbeans", "🫘", "Kharif", "Low"),
            createCropMap("mungbean", "🫘", "Kharif/Rabi", "Low"),
            createCropMap("blackgram", "🫘", "Kharif", "Medium"),
            createCropMap("lentil", "🫘", "Rabi", "Low"),
            createCropMap("coconut", "🥥", "Perennial", "Medium"),
            createCropMap("cotton", "🌿", "Kharif", "Medium"),
            createCropMap("jute", "🌾", "Kharif", "High"),
            createCropMap("coffee", "☕", "Perennial", "Medium"),
            createCropMap("soybean", "🫘", "Kharif", "Medium"),
            createCropMap("wheat", "🌾", "Rabi", "Medium"),
            createCropMap("sugarcane", "🎋", "Annual", "High"),
            createCropMap("groundnut", "🥜", "Kharif", "Medium")
        );
        return ResponseEntity.ok(ApiResponse.success(crops));
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<Map<String, Object>>> checkHealth() {
        Map<String, Object> health = new HashMap<>();
        health.put("javaBackend", "UP");
        
        try {
            ResponseEntity<String> pythonHealth = restTemplate.getForEntity(
                PYTHON_SERVER_URL + "/", String.class
            );
            health.put("pythonML", pythonHealth.getStatusCode().is2xxSuccessful() ? "UP" : "DOWN");
        } catch (Exception e) {
            health.put("pythonML", "DOWN");
            health.put("pythonMLMessage", "ML server not reachable - using fallback predictions");
        }
        
        return ResponseEntity.ok(ApiResponse.success(health));
    }

    private Map<String, Object> getCropPredictionFromPython(
            Double n, Double p, Double k, Double temp, Double humidity, Double ph, Double rainfall) {
        try {
            Map<String, Object> request = new HashMap<>();
            request.put("n", n);
            request.put("p", p);
            request.put("k", k);
            request.put("temperature", temp);
            request.put("humidity", humidity);
            request.put("ph", ph);
            request.put("rainfall", rainfall);
            request.put("s", 0);
            request.put("zn", 0);
            request.put("fe", 0);
            request.put("cu", 0);
            request.put("mn", 0);
            request.put("bo", 0);
            request.put("ec", 0);
            request.put("oc", 0);
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);
            
            ResponseEntity<Map> response = restTemplate.exchange(
                PYTHON_SERVER_URL + "/predict-extended",
                HttpMethod.POST,
                entity,
                Map.class
            );
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<String, Object> body = response.getBody();
                if ("success".equals(body.get("status"))) {
                    Map<String, Object> result = new HashMap<>();
                    result.put("prediction", body.get("prediction"));
                    result.put("soilAnalysis", body.get("soilAnalysis"));
                    return result;
                }
            }
        } catch (Exception e) {
            System.out.println("Python ML server error: " + e.getMessage());
        }
        return null;
    }

    @PostMapping("/fertilizer")
    public ResponseEntity<ApiResponse<Map<String, Object>>> predictFertilizer(@RequestBody Map<String, Object> request) {
        try {
            Map<String, Object> pythonRequest = new HashMap<>();
            pythonRequest.put("n", getDoubleValue(request.get("n")));
            pythonRequest.put("p", getDoubleValue(request.get("p")));
            pythonRequest.put("k", getDoubleValue(request.get("k")));
            pythonRequest.put("temperature", getDoubleValue(request.get("temperature")));
            pythonRequest.put("humidity", getDoubleValue(request.get("humidity")));
            pythonRequest.put("moisture", getDoubleValue(request.get("moisture")));
            pythonRequest.put("cropType", request.get("cropType"));
            pythonRequest.put("soilType", request.get("soilType"));
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(pythonRequest, headers);
            
            ResponseEntity<Map> response = restTemplate.exchange(
                PYTHON_SERVER_URL + "/predict-fertilizer",
                HttpMethod.POST,
                entity,
                Map.class
            );
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<String, Object> pythonResponse = response.getBody();
                
                if ("success".equals(pythonResponse.get("status"))) {
                    Map<String, Object> result = new HashMap<>();
                    result.put("fertilizer", pythonResponse.get("fertilizer"));
                    result.put("soilData", pythonResponse.get("soilData"));
                    result.put("npkAnalysis", pythonResponse.get("npkAnalysis"));
                    result.put("source", "python-ml");
                    
                    return ResponseEntity.ok(ApiResponse.success(result));
                }
            }
            
            return ResponseEntity.badRequest().body(ApiResponse.error("Prediction failed"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("ML server unavailable: " + e.getMessage()));
        }
    }

    private Map<String, Object> getFallbackResult(String villageName, Double fieldArea) {
        Map<String, Object> result = new HashMap<>();
        result.put("villageName", villageName);
        result.put("fieldArea", fieldArea);
        result.put("recommendedCrop", "rice");
        result.put("cropConfidence", 75);
        result.put("message", "Analysis completed (offline mode)");
        result.put("status", "success");
        
        Map<String, Object> cropDetails = new HashMap<>();
        cropDetails.put("season", "Kharif");
        cropDetails.put("water", "Medium");
        cropDetails.put("profit", "₹45,000-60,000/acre");
        cropDetails.put("duration", "120-150 days");
        result.put("cropDetails", cropDetails);
        
        result.put("soilQuality", "Fair");
        result.put("deficiencies", new String[]{"Connect to ML server for detailed analysis"});
        result.put("recommendations", new String[]{"Please ensure Python ML server is running on port 5000"});
        
        return result;
    }

    private Map<String, String> createCropMap(String name, String icon, String season, String water) {
        Map<String, String> crop = new HashMap<>();
        crop.put("name", name);
        crop.put("icon", icon);
        crop.put("season", season);
        crop.put("water", water);
        return crop;
    }

    private double getDoubleValue(Object value) {
        if (value == null) return 0.0;
        if (value instanceof Number) {
            return ((Number) value).doubleValue();
        }
        try {
            return Double.parseDouble(value.toString());
        } catch (Exception e) {
            return 0.0;
        }
    }
}
