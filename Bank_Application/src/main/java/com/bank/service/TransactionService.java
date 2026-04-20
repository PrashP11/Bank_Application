package com.bank.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.bank.entity.Account;
import com.bank.entity.BankTransaction;
import com.bank.entity.User;
import com.bank.enums.AccountStatus;
import com.bank.enums.Role;
import com.bank.enums.TransactionType;
import com.bank.exception.AccountFrozenException;
import com.bank.exception.InsufficientBalanceException;
import com.bank.exception.InvalidAmountException;
import com.bank.exception.InvalidTransactionException;
import com.bank.exception.ResourceNotFoundException;
import com.bank.repository.AccountRepository;
import com.bank.repository.TransactionRepository;
import com.bank.repository.UserRepository;

import jakarta.transaction.Transactional;

@Service
public class TransactionService {

	@Autowired
	private AccountRepository accountRepository;
	
	@Autowired
	private TransactionRepository transactionRepository;
	
	@Autowired
	private UserRepository userRepository;

	public TransactionService(AccountRepository accountRepository, TransactionRepository transactionRepository) {
		this.accountRepository = accountRepository;
		this.transactionRepository = transactionRepository;
	}

	@Transactional
	public void transfer(String fromAcc, String toAcc, BigDecimal amount) {
		if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
			throw new InvalidAmountException("Amount must be greater than zero");
		}

		if (fromAcc.equals(toAcc)) {
			throw new InvalidTransactionException("Cannot transfer to same account");
		}

		Account sender = accountRepository.findByAccountNumber(fromAcc)
				.orElseThrow(() -> new ResourceNotFoundException("Sender not found"));
		Account receiver = accountRepository.findByAccountNumber(toAcc)
				.orElseThrow(() -> new ResourceNotFoundException("Receiver not found"));

		if (sender.getStatus() != AccountStatus.ACTIVE) {
			throw new AccountFrozenException("Sender account not active");
		}

		if (receiver.getStatus() != AccountStatus.ACTIVE) {
			throw new AccountFrozenException("Receiver account not active");
		}

		if (sender.getBalance().compareTo(amount) < 0) {
			throw new InsufficientBalanceException("Insufficient funds");
		}
		
		User user = getLoggedInUser();
	    validateOwnership(sender, user);

		// Perform transfer
		sender.setBalance(sender.getBalance().subtract(amount));
		receiver.setBalance(receiver.getBalance().add(amount));

		accountRepository.save(sender);
		accountRepository.save(receiver);

		// Transactions
		saveTransaction(sender, amount, TransactionType.DEBIT);
		saveTransaction(receiver, amount, TransactionType.CREDIT);
	}

	@Transactional
	public void deposit(String accountNumber, BigDecimal amount) {
		if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
			throw new InvalidAmountException("Deposit amount must be greater than zero");
		}

		Account account = accountRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new ResourceNotFoundException("Account not found"));

		if (account.getStatus() != AccountStatus.ACTIVE) {
			throw new AccountFrozenException("Account is not active");
		}
		
		User user = getLoggedInUser();
	    validateOwnership(account, user);

		account.setBalance(account.getBalance().add(amount));
		accountRepository.save(account);

		saveTransaction(account, amount, TransactionType.CREDIT);
	}

	@Transactional
	public Account withdraw(String accountNumber, BigDecimal amount) {
		if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
			throw new InvalidAmountException("Withdraw amount must be greater than zero");
		}

		Account account = accountRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new ResourceNotFoundException("Account not found"));

		if (account.getStatus() != AccountStatus.ACTIVE) {
			throw new AccountFrozenException("Account is not active");
		}

		if (account.getBalance().compareTo(amount) < 0) {
			throw new InsufficientBalanceException("Insufficient balance");
		}
		
	    User user = getLoggedInUser();
	    validateOwnership(account, user);

		account.setBalance(account.getBalance().subtract(amount));
		accountRepository.save(account);
		saveTransaction(account, amount, TransactionType.DEBIT);

		return account;
	}

	public List<BankTransaction> getTransactions(String accountNumber) {
		Account account = accountRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new ResourceNotFoundException("Account not found"));

		User user = getLoggedInUser();
	    validateOwnership(account, user);
	    
		return transactionRepository.findByAccount(account);
	}

	private void saveTransaction(Account account, BigDecimal amount, TransactionType type) {
		BankTransaction transaction = new BankTransaction();

		transaction.setAmount(amount);
		transaction.setType(type);
		transaction.setAccount(account);
		transactionRepository.save(transaction);
	}
	
	private User getLoggedInUser() {
	    String email = SecurityContextHolder
	            .getContext()
	            .getAuthentication()
	            .getName();

	    return userRepository.findByEmail(email)
	            .orElseThrow(() -> new RuntimeException("User not found"));
	}
	
	private void validateOwnership(Account account, User user) {
	    if (user.getRole() == Role.ADMIN) return;

	    if (!account.getUser().getId().equals(user.getId())) {
	        throw new RuntimeException("Unauthorized access");
	    }
	}

}