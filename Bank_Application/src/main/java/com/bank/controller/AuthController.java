package com.bank.controller;

import com.bank.dto.RegisterRequest;
import com.bank.dto.AuthResponse;
import com.bank.service.UserService;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        userService.registerUser(request);
        return ResponseEntity.ok(new AuthResponse("User registered successfully"));
    }
}