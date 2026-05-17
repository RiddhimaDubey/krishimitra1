package com.example.krishi.demo.controller;

import com.example.krishi.demo.dto.ApiResponse;
import com.example.krishi.demo.dto.ChatRequest;
import com.example.krishi.demo.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AiController {

    private final AiService aiService;

    @PostMapping("/chat")
    public ResponseEntity<ApiResponse<Map<String, String>>> chat(@RequestBody ChatRequest request) {
        try {
            String response = aiService.getResponse(request.getMessage(), request.getLanguage());
            return ResponseEntity.ok(ApiResponse.success(Map.of(
                "message", request.getMessage(),
                "response", response
            )));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
