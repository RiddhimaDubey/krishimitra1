package com.example.krishi.demo.dto;

import com.example.krishi.demo.entity.UserRole;
import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {
    private String token;
    private String refreshToken;
    private UserDto user;
    private Long sessionId;
    private int sessionTimeoutMinutes;
}
