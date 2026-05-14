package com.rst.tourist.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Entity
@Table(name = "tourist_sites")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TouristSite {

    public enum SiteType {
        BEACH, MOUNTAIN, HISTORY, NATURE, CITY, GASTRONOMY, SPORTS, WELLNESS
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 200)
    private String name;

    @NotBlank
    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @NotBlank
    @Column(length = 200)
    private String location;

    @NotBlank
    @Column(length = 100)
    private String city;

    @Builder.Default
    private String country = "Maroc";

    @Column(precision = 10, scale = 7)
    private BigDecimal latitude;

    @Column(precision = 10, scale = 7)
    private BigDecimal longitude;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SiteType siteType;

    private String imagePath;

    @Min(1) @Max(5)
    @Builder.Default
    private int interestLevel = 3;

    @Column(length = 300)
    private String openingHours;

    @Column(precision = 8, scale = 2)
    private BigDecimal entryFee;

    @Builder.Default
    private boolean freeEntry = false;

    @Column(columnDefinition = "TEXT")
    private String availableActivities;

    @Column(length = 200)
    private String contactInfo;

    private String website;

    @Builder.Default
    private boolean active = true;

    @Column(updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    public void preUpdate() { this.updatedAt = LocalDateTime.now(); }

    public List<String> getActivitiesList() {
        if (availableActivities == null || availableActivities.isBlank()) return List.of();
        return Arrays.stream(availableActivities.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
    }

    public String getEntryPriceDisplay() {
        if (freeEntry) return "Gratuit";
        if (entryFee != null) return entryFee + " MAD";
        return "Non spécifié";
    }
}
