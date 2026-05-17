package com.example.krishi.demo.controller;

import com.example.krishi.demo.dto.ApiResponse;
import com.example.krishi.demo.dto.WeatherResponse;
import com.example.krishi.demo.service.WeatherService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = "*")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<WeatherResponse>> getWeather(
            @RequestParam(required = false, defaultValue = "Delhi") String location,
            @RequestParam(required = false, defaultValue = "en") String language) {
        
        try {
            WeatherResponse weather = weatherService.getWeather(location, language);
            return ResponseEntity.ok(ApiResponse.success(weather));
        } catch (Exception e) {
            return ResponseEntity.ok(ApiResponse.error("Weather service unavailable: " + e.getMessage()));
        }
    }
}
