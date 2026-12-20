
package com.streamflix.backend.service;

import com.streamflix.backend.entity.User;
import com.streamflix.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Signup API
    public User registerUser(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        // Every new signup must be a normal USER
        user.setRole("USER");

        return userRepository.save(user);
    }

    // Login API
    public Optional<User> loginUser(String email, String password) {
        Optional<User> user = userRepository.findByEmail(email);

        if (user.isPresent() &&
                user.get().getPassword().equals(password)) {
            return user;
        }

        return Optional.empty();
    }

    // Edit Profile API
    public User updateProfile(String email, String name, String mobile) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        if (name == null || name.trim().isEmpty()) {
            throw new RuntimeException("Name cannot be empty!");
        }

        user.setName(name.trim());
        user.setMobile(mobile == null ? null : mobile.trim());

        return userRepository.save(user);
    }

    // Change Password API
    public User changePassword(String email, String currentPassword,
            String newPassword) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        if (!user.getPassword().equals(currentPassword)) {
            throw new RuntimeException("Current password is incorrect!");
        }

        if (newPassword == null || newPassword.length() < 6) {
            throw new RuntimeException(
                    "New password must be at least 6 characters!");
        }

        user.setPassword(newPassword);

        return userRepository.save(user);
    }
}
