package com.stocksim.service;

import com.stocksim.dto.TradeRequest;
import com.stocksim.dto.TradeResponse;
import com.stocksim.entity.Portfolio;
import com.stocksim.entity.Stock;
import com.stocksim.entity.Transaction;
import com.stocksim.entity.User;
import com.stocksim.repository.PortfolioRepository;
import com.stocksim.repository.StockRepository;
import com.stocksim.repository.TransactionRepository;
import com.stocksim.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TradeService {

    private final UserRepository userRepository;
    private final StockRepository stockRepository;
    private final PortfolioRepository portfolioRepository;
    private final TransactionRepository transactionRepository;

    @Transactional
    public TradeResponse buyStock(String username, TradeRequest request) {
        User user = getUser(username);
        Stock stock = getStock(request.getSymbol());

        double totalCost = stock.getCurrentPrice() * request.getQuantity();

        if (user.getCashBalance() < totalCost) {
            throw new IllegalArgumentException(
                String.format("Insufficient funds. Required: %.2f, Available: %.2f",
                    totalCost, user.getCashBalance())
            );
        }

        // Deduct cash
        user.setCashBalance(Math.round((user.getCashBalance() - totalCost) * 100.0) / 100.0);
        userRepository.save(user);

        // Update or create portfolio holding
        Optional<Portfolio> existingHolding = portfolioRepository.findByUserAndStock(user, stock);
        Portfolio portfolio;
        if (existingHolding.isPresent()) {
            portfolio = existingHolding.get();
            // Weighted average buy price calculation
            double newAvgPrice = ((portfolio.getAverageBuyPrice() * portfolio.getQuantity())
                    + (stock.getCurrentPrice() * request.getQuantity()))
                    / (portfolio.getQuantity() + request.getQuantity());
            portfolio.setAverageBuyPrice(Math.round(newAvgPrice * 100.0) / 100.0);
            portfolio.setQuantity(portfolio.getQuantity() + request.getQuantity());
        } else {
            portfolio = new Portfolio(null, user, stock, request.getQuantity(), stock.getCurrentPrice());
        }
        portfolioRepository.save(portfolio);

        // Record transaction
        Transaction tx = new Transaction();
        tx.setUser(user);
        tx.setStock(stock);
        tx.setType(Transaction.Type.BUY);
        tx.setQuantity(request.getQuantity());
        tx.setPrice(stock.getCurrentPrice());
        Transaction saved = transactionRepository.save(tx);

        return new TradeResponse(
            "Buy order executed successfully",
            stock.getSymbol(),
            request.getQuantity(),
            stock.getCurrentPrice(),
            totalCost,
            user.getCashBalance(),
            saved.getId()
        );
    }

    @Transactional
    public TradeResponse sellStock(String username, TradeRequest request) {
        User user = getUser(username);
        Stock stock = getStock(request.getSymbol());

        Portfolio portfolio = portfolioRepository.findByUserAndStock(user, stock)
                .orElseThrow(() -> new IllegalArgumentException(
                    "You don't own any shares of " + request.getSymbol()
                ));

        if (portfolio.getQuantity() < request.getQuantity()) {
            throw new IllegalArgumentException(
                String.format("Insufficient shares. You own %d shares of %s",
                    portfolio.getQuantity(), request.getSymbol())
            );
        }

        double totalRevenue = stock.getCurrentPrice() * request.getQuantity();

        // Add cash
        user.setCashBalance(Math.round((user.getCashBalance() + totalRevenue) * 100.0) / 100.0);
        userRepository.save(user);

        // Reduce or remove holding
        int remaining = portfolio.getQuantity() - request.getQuantity();
        if (remaining == 0) {
            portfolioRepository.delete(portfolio);
        } else {
            portfolio.setQuantity(remaining);
            portfolioRepository.save(portfolio);
        }

        // Record transaction
        Transaction tx = new Transaction();
        tx.setUser(user);
        tx.setStock(stock);
        tx.setType(Transaction.Type.SELL);
        tx.setQuantity(request.getQuantity());
        tx.setPrice(stock.getCurrentPrice());
        Transaction saved = transactionRepository.save(tx);

        return new TradeResponse(
            "Sell order executed successfully",
            stock.getSymbol(),
            request.getQuantity(),
            stock.getCurrentPrice(),
            totalRevenue,
            user.getCashBalance(),
            saved.getId()
        );
    }

    private User getUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
    }

    private Stock getStock(String symbol) {
        return stockRepository.findBySymbol(symbol.toUpperCase())
                .orElseThrow(() -> new IllegalArgumentException("Stock not found: " + symbol));
    }
}
