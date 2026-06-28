package com.stocksim.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TradeResponse {
    private String message;
    private String symbol;
    private Integer quantity;
    private Double pricePerShare;
    private Double totalValue;
    private Double newCashBalance;
    private Long transactionId;
}
