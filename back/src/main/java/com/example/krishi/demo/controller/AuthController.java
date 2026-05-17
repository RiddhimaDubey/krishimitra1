package com.example.krishi.demo.controller;

import com.example.krishi.demo.dto.*;
import com.example.krishi.demo.security.JwtUtil;
import com.example.krishi.demo.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;
    private final JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@RequestBody LoginRequest request) {
        try {
            AuthResponse response = authService.login(request);
            return ResponseEntity.ok(ApiResponse.success(response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@RequestBody RegisterRequest request) {
        try {
            AuthResponse response = authService.register(request);
            return ResponseEntity.ok(ApiResponse.success(response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<AuthResponse>> refreshToken(@RequestBody Map<String, String> request) {
        try {
            String refreshToken = request.get("refreshToken");
            Long sessionId = request.get("sessionId") != null ? Long.parseLong(request.get("sessionId")) : null;
            AuthResponse response = authService.refreshToken(refreshToken, sessionId);
            return ResponseEntity.ok(ApiResponse.success(response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout(@RequestBody Map<String, String> request, @AuthenticationPrincipal UserDetails userDetails) {
        try {
            if (userDetails != null) {
                Long sessionId = request.get("sessionId") != null ? Long.parseLong(request.get("sessionId")) : null;
                authService.logout(userDetails.getUsername(), sessionId);
            }
            return ResponseEntity.ok(ApiResponse.success("Logged out successfully", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserDto>> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        try {
            if (userDetails == null) {
                return ResponseEntity.status(401).body(ApiResponse.error("Unauthorized"));
            }
            UserDto user = authService.getCurrentUser(userDetails.getUsername());
            return ResponseEntity.ok(ApiResponse.success(user));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/heartbeat")
    public ResponseEntity<ApiResponse<String>> heartbeat(@RequestBody Map<String, String> request) {
        try {
            Long sessionId = request.get("sessionId") != null ? Long.parseLong(request.get("sessionId")) : null;
            if (sessionId != null) {
                authService.updateSessionActivity(sessionId);
            }
            return ResponseEntity.ok(ApiResponse.success("Session updated", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/send-otp")
    public ResponseEntity<ApiResponse<String>> sendOtp(@RequestBody Map<String, String> request) {
        try {
            String phone = request.get("phone");
            boolean isSignup = Boolean.parseBoolean(request.get("isSignup"));
            String otp = authService.sendOtp(phone, isSignup);
            return ResponseEntity.ok(ApiResponse.success("OTP sent successfully", otp));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<ApiResponse<AuthResponse>> verifyOtp(@RequestBody Map<String, String> request) {
        try {
            String phone = request.get("phone");
            String otp = request.get("otp");
            boolean isSignup = Boolean.parseBoolean(request.get("isSignup"));
            String name = request.get("name");
            String village = request.get("village");
            String role = request.get("role");

            AuthResponse response = authService.verifyOtp(phone, otp, isSignup, name, village, role);
            return ResponseEntity.ok(ApiResponse.success(response));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
