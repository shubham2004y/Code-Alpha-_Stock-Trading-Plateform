package com.stocksim.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StockDto {
    private Long id;
    private String symbol;
    private String companyName;
    private Double currentPrice;
    private Double previousPrice;
    private Double percentChange;
    private String lastUpdated;
}
