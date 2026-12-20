
package com.streamflix.backend.controller;

import com.streamflix.backend.entity.User;
import com.streamflix.backend.service.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Signup API
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {
        try {
            User savedUser = userService.registerUser(user);
            savedUser.setPassword(null);
            return ResponseEntity.ok(savedUser);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Login API
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {

        var result = userService.loginUser(
                user.getEmail(),
                user.getPassword());

        if (result.isPresent()) {
            User foundUser = result.get();
            foundUser.setPassword(null);
            return ResponseEntity.ok(foundUser);
        }

        return ResponseEntity.badRequest()
                .body("Invalid email or password");
    }

    // Edit Profile API
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody User user) {
        try {
            User updatedUser = userService.updateProfile(
                    user.getEmail(),
                    user.getName(),
                    user.getMobile());

            updatedUser.setPassword(null);
            return ResponseEntity.ok(updatedUser);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Change Password API
    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(@RequestBody User user) {
        try {
            User updatedUser = userService.changePassword(
                    user.getEmail(),
                    user.getPassword(),
                    user.getMobile());

            updatedUser.setPassword(null);
            return ResponseEntity.ok("Password changed successfully!");

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
