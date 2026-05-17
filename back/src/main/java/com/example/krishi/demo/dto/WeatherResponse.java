package com.example.krishi.demo.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WeatherResponse {
    @JsonProperty("location")
    private String location;
    
    @JsonProperty("temperature")
    private String temperature;
    
    @JsonProperty("humidity")
    private String humidity;
    
    @JsonProperty("rainfall")
    private String rainfall;
    
    @JsonProperty("windSpeed")
    private String windSpeed;
    
    @JsonProperty("condition")
    private String condition;
    
    @JsonProperty("forecast")
    private String forecast;
    
    @JsonProperty("advice")
    private String advice;
}
