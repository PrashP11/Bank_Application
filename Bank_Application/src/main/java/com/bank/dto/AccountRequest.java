package com.bank.dto;

import java.math.BigDecimal;

public class AccountRequest {

    private String accountType;
    private BigDecimal initialBalance;

    public String getAccountType() {
        return accountType;
    }

    public BigDecimal getInitialBalance() {
        return initialBalance;
    }
}