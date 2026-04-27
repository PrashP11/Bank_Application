package com.bank.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.bank.dto.AccountRequest;
import com.bank.entity.Account;
import com.bank.service.AccountService;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

	@Autowired
	private AccountService accountService;

	public AccountController(AccountService accountService) {
		this.accountService = accountService;
	}
	
	@PostMapping
	public Account createAccount(@RequestBody AccountRequest request) {
	    return accountService.createAccount(
	        request.getAccountType(), request.getInitialBalance()
	    );
	}

	@GetMapping
	public List<Account> getMyAccounts() {
		return accountService.getMyAccounts();
	}

	@GetMapping("/{accountNumber}")
	public Account getAccount(@PathVariable String accountNumber) {
		return accountService.getAccountByNumber(accountNumber);
	}

	@GetMapping("/{accountNumber}/balance")
	public BigDecimal getBalance(@PathVariable String accountNumber) {
		return accountService.getBalance(accountNumber);
	}

	@PutMapping("/{accountNumber}/close")
	public String closeAccount(@PathVariable String accountNumber) {
		accountService.closeAccount(accountNumber);
		return "Account closed successfully";

	}
}