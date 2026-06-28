package com.stocksim.scheduler;

import com.stocksim.service.MarketSimulatorService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class MarketScheduler {

    private final MarketSimulatorService marketSimulatorService;

    @Scheduled(fixedRateString = "${market.update.interval.ms:10000}")
    public void updateMarketPrices() {
        log.debug("Running scheduled market price update...");
        marketSimulatorService.updatePrices();
    }
}
