package com.bank.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.bank.dto.TransactionRequest;
import com.bank.entity.BankTransaction;
import com.bank.service.TransactionService;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

	@Autowired
    private final TransactionService transactionService;
    
    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    // Deposit
    @PostMapping("/deposit")
    public String deposit(@RequestBody TransactionRequest request) {
        transactionService.deposit(
                request.getAccountNumber(),
                request.getAmount()
        );
        return "Amount deposited successfully";
    }

    // Withdraw
    @PostMapping("/withdraw")
    public ResponseEntity<?> withdraw(@RequestBody TransactionRequest request) {
        return ResponseEntity.ok(
                transactionService.withdraw(request.getAccountNumber(),
                        request.getAmount())
        );
    }

    // Transfer
    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(@RequestBody TransactionRequest request) {
    	
        transactionService.transfer(
                request.getFromAccount(),
                request.getToAccount(),
                request.getAmount());
        return ResponseEntity.ok("Transfer successful");
    }

    // Get Transaction History
    @GetMapping("/{accountNumber}")
    public List<BankTransaction> getTransactions(@PathVariable String accountNumber) {
        return transactionService.getTransactions(accountNumber);
    }
}