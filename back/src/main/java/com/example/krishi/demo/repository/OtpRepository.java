package com.example.krishi.demo.repository;

import com.example.krishi.demo.entity.Otp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import java.util.Optional;

public interface OtpRepository extends JpaRepository<Otp, Long> {
    Optional<Otp> findByPhoneAndUsedFalse(String phone);
    Optional<Otp> findByPhoneOrderByExpiresAtDesc(String phone);
    
    @Modifying
    void deleteByPhone(String phone);
}
