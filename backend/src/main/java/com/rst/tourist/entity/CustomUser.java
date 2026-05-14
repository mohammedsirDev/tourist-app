package com.rst.tourist.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomUser implements UserDetails {

    public enum Role {
        TRAVELER, ADMIN
    }

    public enum Interest {
        BEACH, MOUNTAIN, HISTORY, NATURE, CITY, GASTRONOMY, SPORTS, WELLNESS
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    private String firstName;
    private String lastName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private Role role = Role.TRAVELER;

    @Column(columnDefinition = "TEXT")
    private String bio;

    private String avatarPath;

    // Stored as comma-separated values (e.g. "BEACH,MOUNTAIN")
    @Column(columnDefinition = "TEXT")
    private String interests;

    @Column(columnDefinition = "TEXT")
    private String preferredLocations;

    @Builder.Default
    private boolean active = true;

    @Column(updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    // Spring Security methods
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override public boolean isAccountNonExpired()    { return true; }
    @Override public boolean isAccountNonLocked()     { return true; }
    @Override public boolean isCredentialsNonExpired(){ return true; }
    @Override public boolean isEnabled()              { return active; }

    public boolean isAdminUser() {
        return role == Role.ADMIN;
    }

    public List<String> getInterestList() {
        if (interests == null || interests.isBlank()) return List.of();
        return List.of(interests.split(","));
    }

    public List<String> getPreferredLocationList() {
        if (preferredLocations == null || preferredLocations.isBlank()) return List.of();
        return List.of(preferredLocations.split(","));
    }
}
