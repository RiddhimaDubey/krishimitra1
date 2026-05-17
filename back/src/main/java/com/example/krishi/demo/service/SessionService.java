package com.example.krishi.demo.service;

import com.example.krishi.demo.entity.User;
import com.example.krishi.demo.entity.UserSession;
import com.example.krishi.demo.repository.UserSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class SessionService {

    private final UserSessionRepository sessionRepository;

    @Value("${session.timeout.minutes:15}")
    private int sessionTimeoutMinutes;

    @Transactional
    public UserSession createSession(User user) {
        sessionRepository.deactivateAllByUserId(user.getId());
        
        UserSession session = new UserSession();
        session.setUser(user);
        session.setActive(true);
        
        return sessionRepository.save(session);
    }

    @Transactional
    public void updateActivity(Long sessionId) {
        Optional<UserSession> sessionOpt = sessionRepository.findById(sessionId);
        if (sessionOpt.isPresent()) {
            UserSession session = sessionOpt.get();
            if (session.isActive() && !session.isExpired(sessionTimeoutMinutes)) {
                session.updateActivity();
                sessionRepository.save(session);
            }
        }
    }

    @Transactional
    public boolean isSessionValid(Long userId, Long sessionId) {
        Optional<UserSession> sessionOpt = sessionRepository.findById(sessionId);
        if (sessionOpt.isEmpty()) {
            return false;
        }
        
        UserSession session = sessionOpt.get();
        if (!session.isActive()) {
            return false;
        }
        
        if (session.isExpired(sessionTimeoutMinutes)) {
            deactivateSession(sessionId);
            return false;
        }
        
        return session.getUser().getId().equals(userId);
    }

    @Transactional
    public void deactivateSession(Long sessionId) {
        sessionRepository.findById(sessionId).ifPresent(session -> {
            session.setActive(false);
            sessionRepository.save(session);
        });
    }

    @Transactional
    public void logoutUser(Long userId) {
        sessionRepository.deactivateAllByUserId(userId);
    }

    @Transactional
    public void cleanupExpiredSessions() {
        sessionRepository.deleteInactiveSessions(LocalDateTime.now().minusMinutes(sessionTimeoutMinutes));
    }
}
