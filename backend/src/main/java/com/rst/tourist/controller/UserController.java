package com.rst.tourist.controller;

import com.rst.tourist.dto.UserDto;
import com.rst.tourist.entity.CustomUser;
import com.rst.tourist.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // GET /api/users/me
    @GetMapping("/me")
    public ResponseEntity<UserDto> getProfile(@AuthenticationPrincipal CustomUser user) {
        return ResponseEntity.ok(toDto(user));
    }

    // PUT /api/users/me
    @PutMapping("/me")
    public ResponseEntity<UserDto> updateProfile(
            @RequestBody Map<String, Object> body,
            @AuthenticationPrincipal CustomUser user) {

        if (body.containsKey("bio")) user.setBio((String) body.get("bio"));
        if (body.containsKey("firstName")) user.setFirstName((String) body.get("firstName"));
        if (body.containsKey("lastName")) user.setLastName((String) body.get("lastName"));
        if (body.containsKey("interests")) {
            @SuppressWarnings("unchecked")
            java.util.List<String> interests = (java.util.List<String>) body.get("interests");
            user.setInterests(String.join(",", interests));
        }
        if (body.containsKey("preferredLocations")) {
            @SuppressWarnings("unchecked")
            java.util.List<String> locs = (java.util.List<String>) body.get("preferredLocations");
            user.setPreferredLocations(String.join(",", locs));
        }

        return ResponseEntity.ok(toDto(userRepository.save(user)));
    }

    // PUT /api/users/me/password
    @PutMapping("/me/password")
    public ResponseEntity<?> changePassword(
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal CustomUser user) {

        if (!passwordEncoder.matches(body.get("currentPassword"), user.getPassword())) {
            return ResponseEntity.badRequest().body("Current password is incorrect");
        }
        user.setPassword(passwordEncoder.encode(body.get("newPassword")));
        userRepository.save(user);
        return ResponseEntity.ok("Password updated");
    }

    private UserDto toDto(CustomUser u) {
        return new UserDto(u.getId(), u.getUsername(), u.getEmail(),
                u.getFirstName(), u.getLastName(), u.getRole().name(),
                u.getBio(), u.getAvatarPath(), u.getInterestList());
    }
}
