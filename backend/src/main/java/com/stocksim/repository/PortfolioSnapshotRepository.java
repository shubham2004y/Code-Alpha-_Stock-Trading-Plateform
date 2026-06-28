package com.stocksim.repository;

import com.stocksim.entity.PortfolioSnapshot;
import com.stocksim.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PortfolioSnapshotRepository extends JpaRepository<PortfolioSnapshot, Long> {
    List<PortfolioSnapshot> findByUserOrderByTimestampAsc(User user);

    long countByUser(User user);

    @Modifying
    @Query("DELETE FROM PortfolioSnapshot p WHERE p.id IN " +
           "(SELECT p2.id FROM PortfolioSnapshot p2 WHERE p2.user = :user ORDER BY p2.timestamp ASC LIMIT :count)")
    void deleteOldestSnapshots(User user, int count);
}
