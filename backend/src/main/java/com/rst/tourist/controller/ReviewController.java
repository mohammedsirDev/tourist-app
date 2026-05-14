package com.rst.tourist.controller;

import com.rst.tourist.dto.ReviewDto;
import com.rst.tourist.entity.CustomUser;
import com.rst.tourist.entity.Review;
import com.rst.tourist.entity.TouristSite;
import com.rst.tourist.repository.ReviewRepository;
import com.rst.tourist.repository.TouristSiteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewRepository reviewRepository;
    private final TouristSiteRepository siteRepository;

    // GET /api/reviews/site/{siteId}
    @GetMapping("/site/{siteId}")
    public List<ReviewDto> getSiteReviews(@PathVariable Long siteId) {
        return reviewRepository.findBySiteIdAndApprovedTrue(siteId)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // GET /api/reviews/my
    @GetMapping("/my")
    public List<ReviewDto> getMyReviews(@AuthenticationPrincipal CustomUser user) {
        return reviewRepository.findByUserId(user.getId())
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // POST /api/reviews
    @PostMapping
    public ResponseEntity<?> createReview(@RequestBody ReviewDto dto,
                                          @AuthenticationPrincipal CustomUser user) {
        if (reviewRepository.findByUserIdAndSiteId(user.getId(), dto.getSiteId()).isPresent()) {
            return ResponseEntity.badRequest().body("You already reviewed this site");
        }
        TouristSite site = siteRepository.findById(dto.getSiteId())
                .orElseThrow(() -> new RuntimeException("Site not found"));

        Review review = Review.builder()
                .user(user)
                .site(site)
                .rating(dto.getRating())
                .title(dto.getTitle())
                .comment(dto.getComment())
                .visitDate(dto.getVisitDate())
                .build();
        return ResponseEntity.ok(toDto(reviewRepository.save(review)));
    }

    // DELETE /api/reviews/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReview(@PathVariable Long id,
                                             @AuthenticationPrincipal CustomUser user) {
        reviewRepository.findById(id).ifPresent(r -> {
            if (r.getUser().getId().equals(user.getId()) || user.isAdminUser()) {
                reviewRepository.delete(r);
            }
        });
        return ResponseEntity.noContent().build();
    }

    private ReviewDto toDto(Review r) {
        return ReviewDto.builder()
                .id(r.getId())
                .userId(r.getUser().getId())
                .username(r.getUser().getUsername())
                .siteId(r.getSite().getId())
                .siteName(r.getSite().getName())
                .rating(r.getRating())
                .title(r.getTitle())
                .comment(r.getComment())
                .visitDate(r.getVisitDate())
                .approved(r.isApproved())
                .createdAt(r.getCreatedAt())
                .build();
    }
}
