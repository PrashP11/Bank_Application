package com.bank.controller;

import com.bank.entity.Account;
import com.bank.service.AccountService;
import lombok.RequiredArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/accounts")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;
    
    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    // Create Account
    @PostMapping
    public Account createAccount(@RequestParam Long userId,
                                 @RequestParam String accountType) {
        return accountService.createAccount(userId, accountType);
    }
    
    // Get All Account Details
    @GetMapping
    public List<Account> getAllAccount() {
        return accountService.getAllAccounts();
    }

    // Get Account Details
    @GetMapping("/{accountNumber}")
    public Account getAccount(@PathVariable String accountNumber) {
        return accountService.getAccountByNumber(accountNumber);
    }


    // Get Balance
    @GetMapping("/{accountNumber}/balance")
    public BigDecimal getBalance(@PathVariable String accountNumber) {
        return accountService.getBalance(accountNumber);
    }

    // Close Account
    @PutMapping("/{accountNumber}/close")
    public String closeAccount(@PathVariable String accountNumber) {
        accountService.closeAccount(accountNumber);
        return "Account closed successfully";
    }
}