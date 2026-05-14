package com.rst.tourist.controller;

import com.rst.tourist.entity.CustomUser;
import com.rst.tourist.entity.TouristSite;
import com.rst.tourist.entity.UserSiteInteraction;
import com.rst.tourist.entity.UserSiteInteraction.InteractionType;
import com.rst.tourist.repository.InteractionRepository;
import com.rst.tourist.repository.TouristSiteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/interactions")
@RequiredArgsConstructor
public class InteractionController {

    private final InteractionRepository interactionRepository;
    private final TouristSiteRepository siteRepository;

    // GET /api/interactions/favorites
    @GetMapping("/favorites")
    public List<Long> getFavorites(@AuthenticationPrincipal CustomUser user) {
        return interactionRepository
                .findByUserIdAndInteractionType(user.getId(), InteractionType.FAVORITE)
                .stream()
                .map(i -> i.getSite().getId())
                .collect(Collectors.toList());
    }

    // GET /api/interactions/visited
    @GetMapping("/visited")
    public List<Long> getVisited(@AuthenticationPrincipal CustomUser user) {
        return interactionRepository
                .findByUserIdAndInteractionType(user.getId(), InteractionType.VISITED)
                .stream()
                .map(i -> i.getSite().getId())
                .collect(Collectors.toList());
    }

    // POST /api/interactions/toggle
    @PostMapping("/toggle")
    public ResponseEntity<Map<String, Object>> toggleInteraction(
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal CustomUser user) {

        Long siteId = Long.parseLong(body.get("siteId"));
        InteractionType type = InteractionType.valueOf(body.get("type").toUpperCase());

        TouristSite site = siteRepository.findById(siteId)
                .orElseThrow(() -> new RuntimeException("Site not found"));

        boolean exists = interactionRepository
                .existsByUserIdAndSiteIdAndInteractionType(user.getId(), siteId, type);

        if (exists) {
            interactionRepository
                    .findByUserIdAndSiteIdAndInteractionType(user.getId(), siteId, type)
                    .ifPresent(interactionRepository::delete);
            return ResponseEntity.ok(Map.of("active", false, "type", type.name()));
        } else {
            UserSiteInteraction interaction = UserSiteInteraction.builder()
                    .user(user)
                    .site(site)
                    .interactionType(type)
                    .build();
            interactionRepository.save(interaction);
            return ResponseEntity.ok(Map.of("active", true, "type", type.name()));
        }
    }

    // POST /api/interactions/view — record a site view
    @PostMapping("/view")
    public ResponseEntity<Void> recordView(@RequestBody Map<String, String> body,
                                           @AuthenticationPrincipal CustomUser user) {
        Long siteId = Long.parseLong(body.get("siteId"));
        siteRepository.findById(siteId).ifPresent(site -> {
            if (!interactionRepository.existsByUserIdAndSiteIdAndInteractionType(
                    user.getId(), siteId, InteractionType.VIEW)) {
                interactionRepository.save(UserSiteInteraction.builder()
                        .user(user).site(site).interactionType(InteractionType.VIEW).build());
            }
        });
        return ResponseEntity.ok().build();
    }
}
