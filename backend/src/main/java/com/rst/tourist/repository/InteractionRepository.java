package com.rst.tourist.repository;

import com.rst.tourist.entity.UserSiteInteraction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface InteractionRepository extends JpaRepository<UserSiteInteraction, Long> {

    List<UserSiteInteraction> findByUserIdAndInteractionType(Long userId, UserSiteInteraction.InteractionType type);

    Optional<UserSiteInteraction> findByUserIdAndSiteIdAndInteractionType(
            Long userId, Long siteId, UserSiteInteraction.InteractionType type);

    boolean existsByUserIdAndSiteIdAndInteractionType(
            Long userId, Long siteId, UserSiteInteraction.InteractionType type);
}
