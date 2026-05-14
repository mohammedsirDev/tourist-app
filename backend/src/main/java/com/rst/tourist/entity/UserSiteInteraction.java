package com.rst.tourist.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_site_interactions",
       uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "site_id", "interaction_type"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserSiteInteraction {

    public enum InteractionType {
        VIEW, FAVORITE, VISITED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private CustomUser user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "site_id", nullable = false)
    private TouristSite site;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private InteractionType interactionType;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
