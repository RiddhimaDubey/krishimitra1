package com.example.krishi.demo.repository;

import com.example.krishi.demo.entity.UserSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface UserSessionRepository extends JpaRepository<UserSession, Long> {
    Optional<UserSession> findByUserIdAndActiveTrue(Long userId);
    
    @Modifying
    @Query("UPDATE UserSession s SET s.active = false WHERE s.user.id = :userId")
    void deactivateAllByUserId(Long userId);
    
    @Modifying
    @Query("DELETE FROM UserSession s WHERE s.lastActivity < :cutoff")
    void deleteInactiveSessions(java.time.LocalDateTime cutoff);
}
