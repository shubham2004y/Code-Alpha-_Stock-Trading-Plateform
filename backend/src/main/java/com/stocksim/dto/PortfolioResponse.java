package com.stocksim.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PortfolioResponse {
    private Double cashBalance;
    private Double totalValue;
    private Double initialBalance;
    private Double overallPnL;
    private Double overallPnLPercent;
    private List<HoldingDto> holdings;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class HoldingDto {
        private String symbol;
        private String companyName;
        private Integer quantity;
        private Double averageBuyPrice;
        private Double currentPrice;
        private Double currentValue;
        private Double pnl;
        private Double pnlPercent;
    }
}
