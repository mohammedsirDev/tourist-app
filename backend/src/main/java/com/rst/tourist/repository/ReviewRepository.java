package com.rst.tourist.repository;

import com.rst.tourist.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findBySiteIdAndApprovedTrue(Long siteId);

    List<Review> findByUserId(Long userId);

    Optional<Review> findByUserIdAndSiteId(Long userId, Long siteId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.site.id = :siteId AND r.approved = true")
    Double getAverageRating(@Param("siteId") Long siteId);

    long countBySiteIdAndApprovedTrue(Long siteId);
}
