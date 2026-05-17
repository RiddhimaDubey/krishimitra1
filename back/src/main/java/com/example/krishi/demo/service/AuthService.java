package com.example.krishi.demo.service;

import com.example.krishi.demo.dto.*;
import com.example.krishi.demo.entity.*;
import com.example.krishi.demo.repository.*;
import com.example.krishi.demo.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final OtpRepository otpRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final SessionService sessionService;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Value("${session.timeout.minutes:15}")
    private int sessionTimeoutMinutes;

    @Transactional
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        refreshTokenRepository.revokeAllByUserId(user.getId());
        
        String token = jwtUtil.generateToken(user.getEmail());
        RefreshToken refreshToken = createRefreshToken(user);
        
        UserSession session = sessionService.createSession(user);

        return new AuthResponse(token, refreshToken.getToken(), toDto(user), session.getId(), sessionTimeoutMinutes);
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setName(request.getName());
        user.setVillage(request.getVillage());
        user.setPhone(request.getPhone());
        user.setRole(request.getRole() != null ? request.getRole() : UserRole.FARMER);

        user = userRepository.save(user);

        refreshTokenRepository.revokeAllByUserId(user.getId());
        
        String token = jwtUtil.generateToken(user.getEmail());
        RefreshToken refreshToken = createRefreshToken(user);
        
        UserSession session = sessionService.createSession(user);

        return new AuthResponse(token, refreshToken.getToken(), toDto(user), session.getId(), sessionTimeoutMinutes);
    }

    private RefreshToken createRefreshToken(User user) {
        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setToken(UUID.randomUUID().toString());
        refreshToken.setUser(user);
        refreshToken.setExpiresAt(LocalDateTime.now().plusDays(7));
        refreshToken.setRevoked(false);
        return refreshTokenRepository.save(refreshToken);
    }

    @Transactional
    public AuthResponse refreshToken(String refreshToken, Long sessionId) {
        RefreshToken token = refreshTokenRepository.findByToken(refreshToken)
                .orElseThrow(() -> new RuntimeException("Invalid refresh token"));

        if (token.isRevoked() || token.isExpired()) {
            throw new RuntimeException("Refresh token expired or revoked");
        }

        User user = token.getUser();
        
        if (!sessionService.isSessionValid(user.getId(), sessionId)) {
            throw new RuntimeException("Session expired. Please login again.");
        }
        
        token.setRevoked(true);
        refreshTokenRepository.save(token);

        String newAccessToken = jwtUtil.generateToken(user.getEmail());
        RefreshToken newRefreshToken = createRefreshToken(user);
        
        sessionService.updateActivity(sessionId);

        return new AuthResponse(newAccessToken, newRefreshToken.getToken(), toDto(user), sessionId, sessionTimeoutMinutes);
    }

    @Transactional
    public void logout(String email, Long sessionId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        refreshTokenRepository.revokeAllByUserId(user.getId());
        if (sessionId != null) {
            sessionService.deactivateSession(sessionId);
        }
    }

    public boolean checkSession(Long userId, Long sessionId) {
        return sessionService.isSessionValid(userId, sessionId);
    }

    public void updateSessionActivity(Long sessionId) {
        sessionService.updateActivity(sessionId);
    }

    @Transactional
    public String sendOtp(String phone, boolean isSignup) {
        if (isSignup && userRepository.existsByPhone(phone)) {
            throw new RuntimeException("Phone number already registered");
        }

        otpRepository.deleteByPhone(phone);

        String otp = String.format("%06d", new Random().nextInt(999999));

        Otp otpRecord = new Otp();
        otpRecord.setPhone(phone);
        otpRecord.setOtp(otp);
        otpRecord.setExpiresAt(LocalDateTime.now().plusMinutes(5));
        otpRecord.setUsed(false);
        otpRepository.save(otpRecord);

        return otp;
    }

    @Transactional
    public AuthResponse verifyOtp(String phone, String otp, boolean isSignup, String name, String village, String roleStr) {
        Otp otpRecord = otpRepository.findByPhoneAndUsedFalse(phone)
                .orElseThrow(() -> new RuntimeException("Invalid OTP"));

        if (otpRecord.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("OTP expired");
        }

        if (!otpRecord.getOtp().equals(otp)) {
            throw new RuntimeException("Invalid OTP");
        }

        otpRecord.setUsed(true);
        otpRepository.save(otpRecord);

        UserRole role = UserRole.FARMER;
        if (roleStr != null && !roleStr.isEmpty()) {
            try {
                role = UserRole.valueOf(roleStr);
            } catch (Exception e) {
                role = UserRole.FARMER;
            }
        }

        User user;
        if (isSignup) {
            user = new User();
            user.setEmail(phone + "@krishimitra.local");
            user.setPassword(passwordEncoder.encode("phone_auth_" + phone));
            user.setName(name != null ? name : "User");
            user.setVillage(village);
            user.setPhone(phone);
            user.setRole(role);
            user = userRepository.save(user);
        } else {
            user = userRepository.findByPhone(phone)
                    .orElseThrow(() -> new RuntimeException("User not found. Please sign up first."));
        }

        refreshTokenRepository.revokeAllByUserId(user.getId());
        
        String token = jwtUtil.generateToken(user.getEmail());
        RefreshToken refreshToken = createRefreshToken(user);
        
        UserSession session = sessionService.createSession(user);

        return new AuthResponse(token, refreshToken.getToken(), toDto(user), session.getId(), sessionTimeoutMinutes);
    }

    public UserDto getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return toDto(user);
    }

    private UserDto toDto(User user) {
        return new UserDto(user.getId(), user.getEmail(), user.getName(), 
                user.getVillage(), user.getPhone(), user.getRole());
    }
}
