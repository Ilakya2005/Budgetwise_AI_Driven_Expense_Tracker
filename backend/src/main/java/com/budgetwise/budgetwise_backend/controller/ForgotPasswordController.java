package com.budgetwise.budgetwise_backend.controller;

import com.budgetwise.budgetwise_backend.service.OtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/forgot")
@CrossOrigin
public class ForgotPasswordController {

    @Autowired
    private OtpService otpService;

    // STEP 1 → Send OTP
    @PostMapping("/send")
    public String sendOtp(@RequestParam String email) {

        if (!otpService.isEmailRegistered(email)) {
            return "Email not registered";
        }

        otpService.sendOtp(email);

        return "OTP sent successfully";
    }

    // STEP 2 → Verify OTP
    @PostMapping("/verify")
    public String verifyOtp(@RequestParam String email,
                            @RequestParam String otp) {

        boolean valid = otpService.verifyOtp(email, otp);

        return valid ? "OTP verified successfully"
                     : "Invalid or expired OTP";
    }

    // STEP 3 → Reset Password
    @PostMapping("/reset")
    public String resetPassword(@RequestParam String email,
                                @RequestParam String password) {

        otpService.resetPassword(email, password);

        return "Password updated successfully";
    }
}
