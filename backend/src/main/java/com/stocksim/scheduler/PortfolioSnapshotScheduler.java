package com.stocksim.scheduler;

import com.stocksim.entity.PortfolioSnapshot;
import com.stocksim.entity.User;
import com.stocksim.repository.PortfolioSnapshotRepository;
import com.stocksim.repository.UserRepository;
import com.stocksim.service.PortfolioService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class PortfolioSnapshotScheduler {

    private final UserRepository userRepository;
    private final PortfolioService portfolioService;
    private final PortfolioSnapshotRepository snapshotRepository;

    private static final int MAX_SNAPSHOTS_PER_USER = 100;

    @Scheduled(fixedRateString = "${portfolio.snapshot.interval.ms:60000}")
    @Transactional
    public void takeSnapshots() {
        List<User> users = userRepository.findAll();
        for (User user : users) {
            try {
                double totalValue = portfolioService.computeTotalValue(user);
                PortfolioSnapshot snapshot = new PortfolioSnapshot(null, user, totalValue, null);
                snapshotRepository.save(snapshot);

                // Maintain rolling window: keep latest 100 snapshots per user
                long count = snapshotRepository.countByUser(user);
                if (count > MAX_SNAPSHOTS_PER_USER) {
                    snapshotRepository.deleteOldestSnapshots(user, (int)(count - MAX_SNAPSHOTS_PER_USER));
                }
            } catch (Exception e) {
                log.error("Failed to take snapshot for user {}: {}", user.getUsername(), e.getMessage());
            }
        }
        log.debug("Portfolio snapshots taken for {} users", users.size());
    }
}
