package com.rst.tourist.controller;

import com.rst.tourist.dto.SiteDto;
import com.rst.tourist.entity.TouristSite;
import com.rst.tourist.repository.ReviewRepository;
import com.rst.tourist.repository.TouristSiteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/sites")
@RequiredArgsConstructor
public class SiteController {

    private final TouristSiteRepository siteRepository;
    private final ReviewRepository reviewRepository;

    // GET /api/sites — list all active sites (public)
    @GetMapping
    public List<SiteDto> getAllSites(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String siteType,
            @RequestParam(required = false) String city) {

        TouristSite.SiteType type = null;
        if (siteType != null && !siteType.isBlank()) {
            try { type = TouristSite.SiteType.valueOf(siteType.toUpperCase()); }
            catch (IllegalArgumentException ignored) {}
        }

        List<TouristSite> sites;
        if (name != null || type != null || city != null) {
            sites = siteRepository.filterSites(name, type, city);
        } else {
            sites = siteRepository.findByActiveTrue();
        }
        return sites.stream().map(this::toDto).collect(Collectors.toList());
    }

    // GET /api/sites/{id} — site detail (public)
    @GetMapping("/{id}")
    public ResponseEntity<SiteDto> getSite(@PathVariable Long id) {
        return siteRepository.findById(id)
                .map(site -> ResponseEntity.ok(toDto(site)))
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/sites — admin only
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SiteDto> createSite(@RequestBody TouristSite site) {
        TouristSite saved = siteRepository.save(site);
        return ResponseEntity.ok(toDto(saved));
    }

    // PUT /api/sites/{id} — admin only
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SiteDto> updateSite(@PathVariable Long id, @RequestBody TouristSite updated) {
        return siteRepository.findById(id).map(site -> {
            site.setName(updated.getName());
            site.setDescription(updated.getDescription());
            site.setLocation(updated.getLocation());
            site.setCity(updated.getCity());
            site.setSiteType(updated.getSiteType());
            site.setOpeningHours(updated.getOpeningHours());
            site.setEntryFee(updated.getEntryFee());
            site.setFreeEntry(updated.isFreeEntry());
            site.setAvailableActivities(updated.getAvailableActivities());
            site.setLatitude(updated.getLatitude());
            site.setLongitude(updated.getLongitude());
            site.setContactInfo(updated.getContactInfo());
            site.setWebsite(updated.getWebsite());
            site.setActive(updated.isActive());
            return ResponseEntity.ok(toDto(siteRepository.save(site)));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/sites/{id} — admin only
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteSite(@PathVariable Long id) {
        siteRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private SiteDto toDto(TouristSite s) {
        Double avg = reviewRepository.getAverageRating(s.getId());
        long count = reviewRepository.countBySiteIdAndApprovedTrue(s.getId());
        return SiteDto.builder()
                .id(s.getId())
                .name(s.getName())
                .description(s.getDescription())
                .location(s.getLocation())
                .city(s.getCity())
                .country(s.getCountry())
                .latitude(s.getLatitude())
                .longitude(s.getLongitude())
                .siteType(s.getSiteType().name())
                .imagePath(s.getImagePath())
                .interestLevel(s.getInterestLevel())
                .openingHours(s.getOpeningHours())
                .entryFee(s.getEntryFee())
                .freeEntry(s.isFreeEntry())
                .entryPriceDisplay(s.getEntryPriceDisplay())
                .availableActivities(s.getAvailableActivities())
                .activitiesList(s.getActivitiesList())
                .contactInfo(s.getContactInfo())
                .website(s.getWebsite())
                .averageRating(avg != null ? Math.round(avg * 10.0) / 10.0 : null)
                .reviewsCount(count)
                .active(s.isActive())
                .createdAt(s.getCreatedAt())
                .build();
    }
}
