package com.stocksim.controller;

import com.stocksim.dto.TradeRequest;
import com.stocksim.dto.TradeResponse;
import com.stocksim.service.TradeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/trade")
@RequiredArgsConstructor
public class TradeController {

    private final TradeService tradeService;

    @PostMapping("/buy")
    public ResponseEntity<TradeResponse> buy(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody TradeRequest request) {
        return ResponseEntity.ok(tradeService.buyStock(userDetails.getUsername(), request));
    }

    @PostMapping("/sell")
    public ResponseEntity<TradeResponse> sell(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody TradeRequest request) {
        return ResponseEntity.ok(tradeService.sellStock(userDetails.getUsername(), request));
    }
}
