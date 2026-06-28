package com.stocksim.config;

import com.stocksim.entity.Stock;
import com.stocksim.repository.StockRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final StockRepository stockRepository;

    @Override
    public void run(String... args) {
        if (stockRepository.count() == 0) {
            log.info("Seeding initial stock data...");
            List<Stock> stocks = List.of(
                new Stock(null, "AAPL",    "Apple Inc.",              175.50, 174.00, LocalDateTime.now()),
                new Stock(null, "GOOGL",   "Alphabet Inc.",           140.20, 139.80, LocalDateTime.now()),
                new Stock(null, "MSFT",    "Microsoft Corporation",   380.00, 378.50, LocalDateTime.now()),
                new Stock(null, "AMZN",    "Amazon.com Inc.",         185.30, 184.60, LocalDateTime.now()),
                new Stock(null, "TSLA",    "Tesla Inc.",              245.75, 243.00, LocalDateTime.now()),
                new Stock(null, "META",    "Meta Platforms Inc.",     505.10, 502.40, LocalDateTime.now()),
                new Stock(null, "NFLX",    "Netflix Inc.",            630.50, 628.20, LocalDateTime.now()),
                new Stock(null, "NVDA",    "NVIDIA Corporation",      875.00, 870.00, LocalDateTime.now()),
                new Stock(null, "AMD",     "Advanced Micro Devices",  165.80, 164.20, LocalDateTime.now()),
                new Stock(null, "RELIANCE","Reliance Industries Ltd.", 2900.0, 2880.0, LocalDateTime.now())
            );
            stockRepository.saveAll(stocks);
            log.info("Seeded {} stocks successfully.", stocks.size());
        } else {
            log.info("Stocks already seeded. Skipping.");
        }
    }
}
