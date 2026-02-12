package com.budgetwise.budgetwise_backend.controller;

import com.budgetwise.budgetwise_backend.service.OtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/otp")
@CrossOrigin(origins = "http://localhost:3000")
public class OtpController {

    @Autowired
    private OtpService otpService;

    // ✅ SEND OTP (Supports RequestParam + JSON)
    @PostMapping("/send")
    public String sendOtp(
            @RequestParam(required = false) String email,
            @RequestBody(required = false) Map<String, String> body
    ) {

        if (email == null && body != null) {
            email = body.get("email");
        }

        otpService.sendOtp(email);
        return "OTP sent successfully";
    }

    // ✅ VERIFY OTP (Supports RequestParam + JSON)
    @PostMapping("/verify")
    public String verifyOtp(
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String otp,
            @RequestBody(required = false) Map<String, String> body
    ) {

        if (body != null) {
            if (email == null) email = body.get("email");
            if (otp == null) otp = body.get("otp");
        }

        boolean valid = otpService.verifyOtp(email, otp);

        return valid ? "OTP verified successfully" : "Invalid or expired OTP";
    }
}
