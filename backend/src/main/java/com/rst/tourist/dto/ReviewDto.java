package com.rst.tourist.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class ReviewDto {
    private Long id;
    private Long userId;
    private String username;
    private Long siteId;
    private String siteName;
    @Min(1) @Max(5) private int rating;
    @NotBlank private String title;
    @NotBlank private String comment;
    private LocalDate visitDate;
    private boolean approved;
    private LocalDateTime createdAt;
}
