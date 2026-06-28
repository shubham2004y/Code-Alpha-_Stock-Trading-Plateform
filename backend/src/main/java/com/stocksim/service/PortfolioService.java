package com.stocksim.service;

import com.stocksim.dto.PortfolioResponse;
import com.stocksim.dto.PortfolioResponse.HoldingDto;
import com.stocksim.dto.SnapshotDto;
import com.stocksim.dto.TransactionDto;
import com.stocksim.entity.Portfolio;
import com.stocksim.entity.PortfolioSnapshot;
import com.stocksim.entity.Transaction;
import com.stocksim.entity.User;
import com.stocksim.repository.PortfolioRepository;
import com.stocksim.repository.PortfolioSnapshotRepository;
import com.stocksim.repository.TransactionRepository;
import com.stocksim.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PortfolioService {

    private final UserRepository userRepository;
    private final PortfolioRepository portfolioRepository;
    private final TransactionRepository transactionRepository;
    private final PortfolioSnapshotRepository snapshotRepository;

    public PortfolioResponse getUserPortfolio(String username) {
        User user = getUser(username);
        List<Portfolio> holdings = portfolioRepository.findByUser(user);

        double holdingsValue = holdings.stream()
                .mapToDouble(h -> h.getStock().getCurrentPrice() * h.getQuantity())
                .sum();
        holdingsValue = Math.round(holdingsValue * 100.0) / 100.0;

        double totalValue = Math.round((user.getCashBalance() + holdingsValue) * 100.0) / 100.0;
        double overallPnL = Math.round((totalValue - user.getInitialBalance()) * 100.0) / 100.0;
        double overallPnLPercent = Math.round(
                (overallPnL / user.getInitialBalance()) * 100.0 * 100.0) / 100.0;

        List<HoldingDto> holdingDtos = holdings.stream().map(h -> {
            double currentValue = Math.round(h.getStock().getCurrentPrice() * h.getQuantity() * 100.0) / 100.0;
            double costBasis = Math.round(h.getAverageBuyPrice() * h.getQuantity() * 100.0) / 100.0;
            double pnl = Math.round((currentValue - costBasis) * 100.0) / 100.0;
            double pnlPercent = costBasis > 0
                    ? Math.round((pnl / costBasis) * 100.0 * 100.0) / 100.0
                    : 0.0;

            return new HoldingDto(
                    h.getStock().getSymbol(),
                    h.getStock().getCompanyName(),
                    h.getQuantity(),
                    h.getAverageBuyPrice(),
                    h.getStock().getCurrentPrice(),
                    currentValue,
                    pnl,
                    pnlPercent
            );
        }).collect(Collectors.toList());

        return new PortfolioResponse(
                user.getCashBalance(),
                totalValue,
                user.getInitialBalance(),
                overallPnL,
                overallPnLPercent,
                holdingDtos
        );
    }

    public List<TransactionDto> getTransactionHistory(String username) {
        User user = getUser(username);
        return transactionRepository.findByUserOrderByTimestampDesc(user)
                .stream()
                .map(this::toTransactionDto)
                .collect(Collectors.toList());
    }

    public List<TransactionDto> getRecentTransactions(String username) {
        User user = getUser(username);
        return transactionRepository.findTop5ByUserOrderByTimestampDesc(user)
                .stream()
                .map(this::toTransactionDto)
                .collect(Collectors.toList());
    }

    public List<SnapshotDto> getPerformanceSnapshots(String username) {
        User user = getUser(username);
        return snapshotRepository.findByUserOrderByTimestampAsc(user)
                .stream()
                .map(s -> new SnapshotDto(s.getTotalValue(), s.getTimestamp().toString()))
                .collect(Collectors.toList());
    }

    public double computeTotalValue(User user) {
        List<Portfolio> holdings = portfolioRepository.findByUser(user);
        double holdingsValue = holdings.stream()
                .mapToDouble(h -> h.getStock().getCurrentPrice() * h.getQuantity())
                .sum();
        return Math.round((user.getCashBalance() + holdingsValue) * 100.0) / 100.0;
    }

    private TransactionDto toTransactionDto(Transaction t) {
        return new TransactionDto(
                t.getId(),
                t.getStock().getSymbol(),
                t.getStock().getCompanyName(),
                t.getType().name(),
                t.getQuantity(),
                t.getPrice(),
                t.getTotalValue(),
                t.getTimestamp().toString()
        );
    }

    private User getUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));
    }
}
