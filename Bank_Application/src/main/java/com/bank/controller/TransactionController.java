package com.bank.controller;

import com.bank.entity.BankTransaction;
import com.bank.service.TransactionService;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;
    
    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    // Deposit
    @PostMapping("/deposit")
    public String deposit(@RequestParam String accountNumber,
                          @RequestParam BigDecimal amount) {
        transactionService.deposit(accountNumber, amount);
        return "Amount deposited successfully";
    }

    // Withdraw
    @PostMapping("/withdraw")
    public ResponseEntity<?> withdraw(
            @RequestParam String accountNumber,
            @RequestParam BigDecimal amount) {

        return ResponseEntity.ok(
                transactionService.withdraw(accountNumber, amount)
        );
    }

    // Transfer
    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(
            @RequestParam String fromAccount,
            @RequestParam String toAccount,
            @RequestParam BigDecimal amount) {
    	
        transactionService.transfer(fromAccount, toAccount, amount);

        return ResponseEntity.ok("Transfer successful");
    }

    // Get Transaction History
    @GetMapping("/{accountNumber}")
    public List<BankTransaction> getTransactions(@PathVariable String accountNumber) {
        return transactionService.getTransactions(accountNumber);
    }
}