package com.stocksim.service;

import com.stocksim.dto.StockDto;
import com.stocksim.entity.Stock;
import com.stocksim.repository.StockRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MarketService {

    private final StockRepository stockRepository;

    public List<StockDto> getAllStocks() {
        return stockRepository.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public StockDto getStockBySymbol(String symbol) {
        Stock stock = stockRepository.findBySymbol(symbol.toUpperCase())
                .orElseThrow(() -> new IllegalArgumentException("Stock not found: " + symbol));
        return toDto(stock);
    }

    public StockDto toDto(Stock stock) {
        double percentChange = 0.0;
        if (stock.getPreviousPrice() != null && stock.getPreviousPrice() > 0) {
            percentChange = ((stock.getCurrentPrice() - stock.getPreviousPrice())
                    / stock.getPreviousPrice()) * 100.0;
            percentChange = Math.round(percentChange * 100.0) / 100.0;
        }

        return new StockDto(
                stock.getId(),
                stock.getSymbol(),
                stock.getCompanyName(),
                stock.getCurrentPrice(),
                stock.getPreviousPrice(),
                percentChange,
                stock.getLastUpdated().toString()
        );
    }
}
