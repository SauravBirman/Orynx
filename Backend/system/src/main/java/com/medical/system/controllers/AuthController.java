package com.medical.system.controllers;

import com.medical.system.dto.AuthResponse;
import com.medical.system.dto.LoginRequest;
import com.medical.system.dto.RegisterRequest;
import com.medical.system.entity.UserAuth;
import com.medical.system.repository.UserAuthRepository;
import com.medical.system.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserAuthRepository userAuthRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    /* ===============================
       REGISTER
       =============================== */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest dto) {

        // Prevent duplicate users
        if (userAuthRepository.existsByEmail(dto.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body("Email already registered");
        }

        UserAuth user = new UserAuth();
        user.setEmail(dto.getEmail()); // ✅ correct mapping
        user.setPassword(passwordEncoder.encode(dto.getPassword())); // ✅ encode password
        user.setRole(dto.getRole());

        userAuthRepository.save(user);

        return ResponseEntity.ok("User registered successfully");
    }

    /* ===============================
       LOGIN
       =============================== */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest dto) {

        UserAuth user = userAuthRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

    String token = jwtUtil.generateToken(
        user.getEmail(),
        user.getRole().name()
    );

    return ResponseEntity.ok(new AuthResponse(token, user.getRole().name()));
    }
}
