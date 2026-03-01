package com.bank.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.bank.entity.Account;
import com.bank.enums.AccountStatus;
import com.bank.entity.User;
import com.bank.exception.ResourceNotFoundException;
import com.bank.repository.AccountRepository;
import com.bank.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AccountService {
    private final AccountRepository accountRepository;
    private final UserRepository userRepository;

    public AccountService(AccountRepository accountRepository,
                          UserRepository userRepository) {
        this.accountRepository = accountRepository;
        this.userRepository = userRepository;
    }
    public Account createAccount(Long userId, String accountType) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Account account = new Account();
        String generatedAccountNumber = "ACC" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        account.setAccountNumber(generatedAccountNumber);
        account.setUser(user);
        account.setAccountType(accountType);
        account.setBalance(BigDecimal.ZERO);
        account.setStatus(AccountStatus.ACTIVE);

        return accountRepository.save(account);
    }

	public Account getAccountByNumber(String accountNumber) {
		return accountRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new ResourceNotFoundException("Account not found"));
	}

	public BigDecimal getBalance(String accountNumber) {
		return getAccountByNumber(accountNumber).getBalance();
	}

	public void closeAccount(String accountNumber) {
		Account account = getAccountByNumber(accountNumber);
		account.setStatus(AccountStatus.CLOSED);
		accountRepository.save(account);
	}

	public List<Account> getAllAccounts() {
		return accountRepository.findAll();
	}
}