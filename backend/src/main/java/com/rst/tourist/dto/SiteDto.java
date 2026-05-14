package com.rst.tourist.dto;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class SiteDto {
    private Long id;
    private String name;
    private String description;
    private String location;
    private String city;
    private String country;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private String siteType;
    private String imagePath;
    private int interestLevel;
    private String openingHours;
    private BigDecimal entryFee;
    private boolean freeEntry;
    private String entryPriceDisplay;
    private String availableActivities;
    private List<String> activitiesList;
    private String contactInfo;
    private String website;
    private Double averageRating;
    private long reviewsCount;
    private boolean active;
    private LocalDateTime createdAt;
}
