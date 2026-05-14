package com.rst.tourist.repository;

import com.rst.tourist.entity.TouristSite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TouristSiteRepository extends JpaRepository<TouristSite, Long> {

    List<TouristSite> findByActiveTrue();

    List<TouristSite> findBySiteTypeAndActiveTrue(TouristSite.SiteType siteType);

    List<TouristSite> findByCityContainingIgnoreCaseAndActiveTrue(String city);

    @Query("SELECT s FROM TouristSite s WHERE s.active = true AND " +
           "(:name IS NULL OR LOWER(s.name) LIKE LOWER(CONCAT('%', :name, '%'))) AND " +
           "(:siteType IS NULL OR s.siteType = :siteType) AND " +
           "(:city IS NULL OR LOWER(s.city) LIKE LOWER(CONCAT('%', :city, '%')))")
    List<TouristSite> filterSites(
            @Param("name") String name,
            @Param("siteType") TouristSite.SiteType siteType,
            @Param("city") String city
    );
}
