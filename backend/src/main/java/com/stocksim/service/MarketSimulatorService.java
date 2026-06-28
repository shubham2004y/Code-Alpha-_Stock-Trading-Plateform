package com.stocksim.service;

import com.stocksim.entity.Stock;
import com.stocksim.repository.StockRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
@Slf4j
public class MarketSimulatorService {

    private final StockRepository stockRepository;
    private final Random random = new Random();

    @Value("${market.price.fluctuation.percent}")
    private double fluctuationPercent;

    @Transactional
    public void updatePrices() {
        List<Stock> stocks = stockRepository.findAll();
        double maxChange = fluctuationPercent / 100.0;

        for (Stock stock : stocks) {
            double changePercent = (random.nextDouble() * 2 * maxChange) - maxChange;
            double newPrice = stock.getCurrentPrice() * (1 + changePercent);
            // Ensure price never goes below $0.01
            newPrice = Math.max(0.01, Math.round(newPrice * 100.0) / 100.0);

            stock.setPreviousPrice(stock.getCurrentPrice());
            stock.setCurrentPrice(newPrice);
        }

        stockRepository.saveAll(stocks);
        log.debug("Updated prices for {} stocks", stocks.size());
    }
}
