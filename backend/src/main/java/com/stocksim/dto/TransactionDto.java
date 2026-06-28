package com.stocksim.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransactionDto {
    private Long id;
    private String symbol;
    private String companyName;
    private String type;
    private Integer quantity;
    private Double price;
    private Double totalValue;
    private String timestamp;
}
