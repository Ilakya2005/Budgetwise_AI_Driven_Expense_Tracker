package com.budgetwise.budgetwise_backend.service;

import com.budgetwise.budgetwise_backend.entity.OtpVerification;
import com.budgetwise.budgetwise_backend.repository.OtpRepository;
import com.budgetwise.budgetwise_backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Random;

@Service
public class OtpService {

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private UserRepository userRepository;

    // ✅ Send OTP
    public void sendOtp(String email) {

    try {

        String otp = String.valueOf(100000 + new Random().nextInt(900000));

        LocalDateTime expiry = LocalDateTime.now().plusMinutes(5);

        Optional<OtpVerification> existing = otpRepository.findByEmail(email);

        OtpVerification otpEntity;

        if (existing.isPresent()) {
            otpEntity = existing.get();
            otpEntity.setOtp(otp);
            otpEntity.setExpiryTime(expiry);
        } else {
            otpEntity = new OtpVerification(email, otp, expiry);
        }

        otpRepository.save(otpEntity);

        // ✅ Send Email
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("BudgetWise OTP Verification");
        message.setText("Your OTP is: " + otp);

        mailSender.send(message);

        System.out.println("OTP SENT SUCCESSFULLY");

    } catch (Exception e) {

        System.out.println("MAIL ERROR OCCURRED");
        e.printStackTrace();

        throw new RuntimeException("Failed to send OTP email");
    }
}

    // ✅ Verify OTP
    public boolean verifyOtp(String email, String otp) {

        Optional<OtpVerification> record = otpRepository.findByEmail(email);

        if (record.isEmpty()) return false;

        OtpVerification stored = record.get();

        if (!stored.getOtp().equals(otp)) return false;

        if (stored.getExpiryTime().isBefore(LocalDateTime.now())) return false;

        return true;
    }

    // ✅ Check if Email Registered
    public boolean isEmailRegistered(String email) {
        return userRepository.findByEmail(email).isPresent();
    }

    // ✅ Reset Password
    public void resetPassword(String email, String password) {

        userRepository.findByEmail(email).ifPresent(user -> {
            user.setPassword(password);
            userRepository.save(user);
        });
    }
}
