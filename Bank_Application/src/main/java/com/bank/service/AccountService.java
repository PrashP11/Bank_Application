package com.bank.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.bank.entity.Account;
import com.bank.entity.User;
import com.bank.enums.AccountStatus;
import com.bank.enums.Role;
import com.bank.repository.AccountRepository;
import com.bank.repository.UserRepository;

@Service
public class AccountService {

	@Autowired
	private AccountRepository accountRepository;

	@Autowired
	private UserRepository userRepository;

	private User getLoggedInUser() {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();

		return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
	}

	public Account createAccount(String accountType, BigDecimal initialBalance) {
	    Account account = new Account();

	    account.setAccountNumber("ACC" + System.currentTimeMillis());
	    account.setBalance(initialBalance);
	    account.setStatus(AccountStatus.ACTIVE);
	    account.setAccountType(accountType);

	    //get logged-in user
	    String email = SecurityContextHolder.getContext().getAuthentication().getName();
	    User user = userRepository.findByEmail(email)
	            .orElseThrow(() -> new RuntimeException("User not found"));
	    account.setUser(user);
	    return accountRepository.save(account);
	}

	public List<Account> getMyAccounts() {
		User user = getLoggedInUser();
		return accountRepository.findByUser(user);
	}

	private void validateAccess(Account account, User user) {
		if (user.getRole() == Role.ADMIN)
			return;

		if (!account.getUser().getId().equals(user.getId())) {
			throw new RuntimeException("Unauthorized access");
		}
	}

	public Account getAccountByNumber(String accountNumber) {

		Account account = accountRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new RuntimeException("Account not found"));

		User user = getLoggedInUser();
		validateAccess(account, user);

		return account;
	}

	public BigDecimal getBalance(String accountNumber) {
		return getAccountByNumber(accountNumber).getBalance();
	}

	public void closeAccount(String accountNumber) {

		Account account = accountRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new RuntimeException("Account not found"));

		User user = getLoggedInUser();
		validateAccess(account, user);

		account.setStatus(AccountStatus.CLOSED);
		accountRepository.save(account);
	}
}