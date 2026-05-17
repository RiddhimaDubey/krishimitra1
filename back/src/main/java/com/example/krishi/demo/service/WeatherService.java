package com.example.krishi.demo.service;

import com.example.krishi.demo.dto.WeatherResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class WeatherService {

    private final RestTemplate restTemplate;

    private static final Map<String, double[]> INDIAN_CITIES = new HashMap<>();
    static {
        INDIAN_CITIES.put("delhi", new double[]{77.10, 28.70});
        INDIAN_CITIES.put("mumbai", new double[]{72.87, 19.07});
        INDIAN_CITIES.put("kolkata", new double[]{88.36, 22.57});
        INDIAN_CITIES.put("chennai", new double[]{80.27, 13.08});
        INDIAN_CITIES.put("bangalore", new double[]{77.59, 12.97});
        INDIAN_CITIES.put("hyderabad", new double[]{78.48, 17.38});
        INDIAN_CITIES.put("pune", new double[]{73.85, 18.52});
        INDIAN_CITIES.put("ahmedabad", new double[]{72.58, 23.02});
        INDIAN_CITIES.put("jaipur", new double[]{75.78, 26.91});
        INDIAN_CITIES.put("jodhpur", new double[]{73.11, 26.23});
        INDIAN_CITIES.put("lucknow", new double[]{80.94, 26.84});
        INDIAN_CITIES.put("kanpur", new double[]{80.32, 26.44});
        INDIAN_CITIES.put("varanasi", new double[]{82.98, 25.31});
        INDIAN_CITIES.put("patna", new double[]{85.13, 25.59});
        INDIAN_CITIES.put("prayagraj", new double[]{81.84, 25.44});
        INDIAN_CITIES.put("bhopal", new double[]{77.41, 23.25});
        INDIAN_CITIES.put("indore", new double[]{75.86, 22.71});
        INDIAN_CITIES.put("jabalpur", new double[]{79.95, 23.17});
        INDIAN_CITIES.put("gwalior", new double[]{78.17, 26.21});
        INDIAN_CITIES.put("ujjain", new double[]{75.77, 23.17});
        INDIAN_CITIES.put("sagar", new double[]{78.74, 23.84});
        INDIAN_CITIES.put("satna", new double[]{80.83, 24.57});
        INDIAN_CITIES.put("rewa", new double[]{81.30, 24.54});
        INDIAN_CITIES.put("katni", new double[]{80.40, 23.98});
        INDIAN_CITIES.put("dhar", new double[]{75.30, 22.60});
        INDIAN_CITIES.put("mandsaur", new double[]{75.07, 24.07});
        INDIAN_CITIES.put("neemuch", new double[]{74.87, 24.44});
        INDIAN_CITIES.put("khargone", new double[]{75.61, 21.82});
        INDIAN_CITIES.put("barwani", new double[]{74.56, 22.03});
        INDIAN_CITIES.put("burhanpur", new double[]{76.23, 21.30});
        INDIAN_CITIES.put("hoshangabad", new double[]{77.82, 22.73});
        INDIAN_CITIES.put("itarsi", new double[]{77.32, 22.61});
        INDIAN_CITIES.put("sehore", new double[]{77.06, 23.43});
        INDIAN_CITIES.put("rajgarh", new double[]{76.16, 24.04});
        INDIAN_CITIES.put("ranchi", new double[]{85.30, 23.34});
        INDIAN_CITIES.put("nagpur", new double[]{79.08, 21.14});
        INDIAN_CITIES.put("aurangabad", new double[]{75.34, 19.88});
        INDIAN_CITIES.put("nashik", new double[]{73.79, 20.00});
        INDIAN_CITIES.put("chandigarh", new double[]{76.78, 30.73});
        INDIAN_CITIES.put("ludhiana", new double[]{75.85, 30.90});
        INDIAN_CITIES.put("amritsar", new double[]{74.87, 31.63});
        INDIAN_CITIES.put("gurgaon", new double[]{77.02, 28.46});
        INDIAN_CITIES.put("faridabad", new double[]{77.32, 28.42});
        INDIAN_CITIES.put("surat", new double[]{72.82, 21.17});
        INDIAN_CITIES.put("vadodara", new double[]{73.18, 22.31});
        INDIAN_CITIES.put("rajkot", new double[]{70.80, 22.30});
        INDIAN_CITIES.put("guwahati", new double[]{91.76, 26.14});
        INDIAN_CITIES.put("srinagar", new double[]{74.79, 34.08});
        INDIAN_CITIES.put("coimbatore", new double[]{76.96, 11.01});
    }

    public WeatherService() {
        this.restTemplate = new RestTemplate();
    }

    public WeatherResponse getWeather(String location, String language) {
        boolean isHindi = "hi".equalsIgnoreCase(language);
        
        if (location == null || location.isEmpty()) {
            location = "Delhi";
        }
        
        String cityName = location.replace(", India", "").replace(",IN", "").trim().toLowerCase();
        double[] coords = getCoordinates(cityName);
        
        try {
            String url = String.format(
                "http://www.7timer.info/bin/api.pl?lon=%.2f&lat=%.2f&product=civillight&output=json",
                coords[0], coords[1]
            );
            
            String response = restTemplate.getForObject(url, String.class);
            
            if (response != null && !response.isEmpty()) {
                String weather = extractWeather(response);
                String temp = extractTemp(response);
                
                WeatherResponse weatherResponse = new WeatherResponse();
                weatherResponse.setLocation(locationName(cityName) + ", India");
                weatherResponse.setTemperature(temp + "°C");
                weatherResponse.setHumidity(estimateHumidity(weather) + "%");
                weatherResponse.setWindSpeed("10 km/h");
                weatherResponse.setRainfall(estimateRainfall(weather));
                weatherResponse.setCondition(translateCondition(weather, isHindi));
                weatherResponse.setForecast(generateForecast(weather, isHindi));
                weatherResponse.setAdvice(generateAdvice(weather, isHindi));
                
                return weatherResponse;
            }
        } catch (Exception e) {
            System.err.println("7Timer API error: " + e.getMessage());
        }
        
        return getFallbackWeather(locationName(cityName), language);
    }

    private String extractWeather(String json) {
        Pattern pattern = Pattern.compile("\"weather\"\\s*:\\s*\"([^\"]+)\"");
        Matcher matcher = pattern.matcher(json);
        if (matcher.find()) {
            return matcher.group(1);
        }
        return "clear";
    }

    private String extractTemp(String json) {
        Pattern pattern = Pattern.compile("\"temp2m\"\\s*:\\s*(-?\\d+)");
        Matcher matcher = pattern.matcher(json);
        if (matcher.find()) {
            return matcher.group(1);
        }
        return "25";
    }

    public String getWeatherImageUrl(String location) {
        String city = location.replace(", India", "").replace(",IN", "").trim().toLowerCase();
        double[] coords = getCoordinates(city);
        return String.format(
            "http://www.7timer.info/bin/astro.php?lon=%.2f&lat=%.2f&ac=0&lang=en&unit=metric&output=internal&tzshift=0",
            coords[0], coords[1]
        );
    }

    private double[] getCoordinates(String city) {
        if (INDIAN_CITIES.containsKey(city.toLowerCase())) {
            return INDIAN_CITIES.get(city.toLowerCase());
        }
        return new double[]{77.10, 28.70};
    }

    private String locationName(String city) {
        String[] names = {"Delhi", "Mumbai", "Kolkata", "Chennai", "Bangalore", "Hyderabad"};
        int hash = Math.abs(city.hashCode() % names.length);
        return names[hash];
    }

    private String translateCondition(String condition, boolean isHindi) {
        Map<String, String> enToHi = new HashMap<>();
        enToHi.put("clear", "साफ");
        enToHi.put("sunny", "धूप");
        enToHi.put("partlycloudy", "आंशिक बादल");
        enToHi.put("cloudy", "बादल");
        enToHi.put("overcast", "मघ्यम बादल");
        enToHi.put("lightrain", "हल्की बारिश");
        enToHi.put("rain", "बारिश");
        enToHi.put("heavyrain", "भारी बारिश");
        enToHi.put("thunderstorm", "तूफान");
        enToHi.put("snow", "बर्फबारी");
        enToHi.put("fog", "कोहरा");
        
        if (isHindi) {
            return enToHi.getOrDefault(condition.toLowerCase(), condition);
        }
        return formatCondition(condition);
    }

    private String formatCondition(String condition) {
        return switch (condition.toLowerCase()) {
            case "clear", "sunny" -> "Clear";
            case "partlycloudy" -> "Partly Cloudy";
            case "cloudy" -> "Cloudy";
            case "overcast" -> "Overcast";
            case "lightrain" -> "Light Rain";
            case "rain" -> "Rainy";
            case "heavyrain" -> "Heavy Rain";
            case "thunderstorm" -> "Thunderstorm";
            case "fog" -> "Foggy";
            default -> condition;
        };
    }

    private int estimateHumidity(String weather) {
        if (weather.contains("rain")) return 80;
        if (weather.contains("cloud")) return 60;
        return 50;
    }

    private String estimateRainfall(String weather) {
        if (weather.contains("heavyrain")) return "25mm";
        if (weather.contains("rain")) return "10mm";
        if (weather.contains("lightrain")) return "3mm";
        return "0mm";
    }

    private String generateForecast(String weather, boolean isHindi) {
        if (isHindi) {
            if (weather.contains("rain")) return "कुछ दिन बारिश हो सकती है";
            return "मौसम साफ रहेगा";
        } else {
            if (weather.contains("rain")) return "Some rain expected in next 5 days";
            return "Mostly clear weather expected";
        }
    }

    private String generateAdvice(String weather, boolean isHindi) {
        if (isHindi) {
            if (weather.contains("rain")) return "बारिश की संभावना है। खेतों में जल निकासी सुनिश्चित करें।";
            return "सूखा मौसम रहेगा। नियमित सिंचाई जारी रखें।";
        } else {
            if (weather.contains("rain")) return "Rain likely. Ensure proper drainage in fields.";
            return "Dry weather expected. Continue regular irrigation.";
        }
    }

    private WeatherResponse getFallbackWeather(String location, String language) {
        boolean isHindi = "hi".equalsIgnoreCase(language);
        
        WeatherResponse weather = new WeatherResponse();
        weather.setLocation(location + ", India");
        weather.setTemperature("28°C");
        weather.setHumidity("60%");
        weather.setWindSpeed("10 km/h");
        weather.setRainfall("0mm");
        weather.setCondition(isHindi ? "साफ" : "Clear");
        weather.setForecast(isHindi ? "मौसम साफ रहेगा" : "Mostly clear weather expected");
        weather.setAdvice(isHindi ? "नियमित सिंचाई जारी रखें" : "Continue regular irrigation");
        
        return weather;
    }
}
