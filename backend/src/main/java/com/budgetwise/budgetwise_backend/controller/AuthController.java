package com.budgetwise.budgetwise_backend.controller;

import com.budgetwise.budgetwise_backend.dto.SignupRequest;
import com.budgetwise.budgetwise_backend.entity.User;
import com.budgetwise.budgetwise_backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/signup")
    public String signup(@RequestBody SignupRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email already registered";
        }

        // ⭐ Convert DTO → Entity
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        userRepository.save(user);

        return "User registered successfully";
    }

    // ✅ Existing login kept as is
    @PostMapping("/login")
    public String login(@RequestParam String email,
                        @RequestParam String password) {

        return userRepository.findByEmail(email)
                .map(user -> {
                    if (user.getPassword().equals(password)) {
                        return "Login successful";
                    } else {
                        return "Invalid email or password";
                    }
                })
                .orElse("Invalid email or password");
    }

    // 🔹 New JSON login for frontend fetch
    @PostMapping("/login-json")
public ResponseEntity<?> loginJson(@RequestBody Map<String, String> payload) {

    String email = payload.get("email");
    String password = payload.get("password");

    return userRepository.findByEmail(email)
            .map(user -> {
                if (user.getPassword().equals(password)) {

                    return ResponseEntity.ok(Map.of(
                            "message", "Login successful",
                            "userId", user.getId(),
                            "userName", user.getName()
                    ));

                } else {
                    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                            .body("Invalid email or password");
                }
            })
            .orElse(ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Invalid email or password"));
}

}
