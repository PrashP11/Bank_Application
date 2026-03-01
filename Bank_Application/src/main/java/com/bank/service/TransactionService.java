package com.bank.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.bank.entity.*;
import com.bank.enums.AccountStatus;
import com.bank.enums.TransactionType;
import com.bank.exception.ResourceNotFoundException;
import com.bank.repository.AccountRepository;
import com.bank.repository.TransactionRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TransactionService {

	private final AccountRepository accountRepository;
	private final TransactionRepository transactionRepository;

	public TransactionService(AccountRepository accountRepository, TransactionRepository transactionRepository) {
		this.accountRepository = accountRepository;
		this.transactionRepository = transactionRepository;
	}

	@Transactional
	public void transfer(String fromAcc, String toAcc, BigDecimal amount) {

		if (amount.compareTo(BigDecimal.ZERO) <= 0)
			throw new RuntimeException("Amount must be greater than zero");

		Account sender = accountRepository.findByAccountNumber(fromAcc)
				.orElseThrow(() -> new ResourceNotFoundException("Sender not found"));

		Account receiver = accountRepository.findByAccountNumber(toAcc)
				.orElseThrow(() -> new ResourceNotFoundException("Receiver not found"));

		if (!sender.getStatus().equals(AccountStatus.ACTIVE))
			throw new RuntimeException("Sender account not active");

		if (sender.getBalance().compareTo(amount) < 0)
			throw new RuntimeException("Insufficient funds");

		sender.setBalance(sender.getBalance().subtract(amount));
		receiver.setBalance(receiver.getBalance().add(amount));

		accountRepository.save(sender);
		accountRepository.save(receiver);

		saveTransaction(sender, amount, TransactionType.DEBIT);
		saveTransaction(receiver, amount, TransactionType.CREDIT);
	}

	@Transactional
	public void deposit(String accountNumber, BigDecimal amount) {

		Account account = accountRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new ResourceNotFoundException("Account not found"));

		account.setBalance(account.getBalance().add(amount));
		accountRepository.save(account);

		saveTransaction(account, amount, TransactionType.CREDIT);
	}

	@Transactional
	public Account withdraw(String accountNumber, BigDecimal amount) {

	    Account account = accountRepository
	            .findByAccountNumber(accountNumber)
	            .orElseThrow(() -> new RuntimeException("Account not found"));

	    if (account.getBalance().compareTo(amount) < 0) {
	        throw new RuntimeException("Insufficient balance");
	    }

	    account.setBalance(account.getBalance().subtract(amount));

	    BankTransaction transaction = new BankTransaction();
	    transaction.setAmount(amount);
	    transaction.setType(TransactionType.WITHDRAW);
	    transaction.setTimestamp(LocalDateTime.now());
	    transaction.setAccount(account);

	    transactionRepository.save(transaction);
	    accountRepository.save(account);

	    return account;
	}

	public List<BankTransaction> getTransactions(String accountNumber) {
		Account account = accountRepository.findByAccountNumber(accountNumber)
				.orElseThrow(() -> new ResourceNotFoundException("Account not found"));

		return transactionRepository.findByAccount(account);
	}

	private void saveTransaction(Account account, BigDecimal amount, TransactionType type) {
		BankTransaction transaction = new BankTransaction();
		transaction.setAmount(amount);
		transaction.setType(type);
		transaction.setTimestamp(LocalDateTime.now());
		transaction.setAccount(account);

		transactionRepository.save(transaction);
	}
}