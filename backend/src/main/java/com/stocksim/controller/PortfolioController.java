package com.stocksim.controller;

import com.stocksim.dto.PortfolioResponse;
import com.stocksim.dto.SnapshotDto;
import com.stocksim.dto.TransactionDto;
import com.stocksim.service.PortfolioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class PortfolioController {

    private final PortfolioService portfolioService;

    @GetMapping("/api/portfolio")
    public ResponseEntity<PortfolioResponse> getPortfolio(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(portfolioService.getUserPortfolio(userDetails.getUsername()));
    }

    @GetMapping("/api/portfolio/performance")
    public ResponseEntity<List<SnapshotDto>> getPerformance(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(portfolioService.getPerformanceSnapshots(userDetails.getUsername()));
    }

    @GetMapping("/api/transactions")
    public ResponseEntity<List<TransactionDto>> getTransactions(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(portfolioService.getTransactionHistory(userDetails.getUsername()));
    }

    @GetMapping("/api/dashboard")
    public ResponseEntity<?> getDashboard(
            @AuthenticationPrincipal UserDetails userDetails) {
        var portfolio = portfolioService.getUserPortfolio(userDetails.getUsername());
        var recentTx = portfolioService.getRecentTransactions(userDetails.getUsername());
        var snapshots = portfolioService.getPerformanceSnapshots(userDetails.getUsername());
        return ResponseEntity.ok(new java.util.HashMap<String, Object>() {{
            put("portfolio", portfolio);
            put("recentTransactions", recentTx);
            put("snapshots", snapshots);
        }});
    }
}
