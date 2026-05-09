package com.bank.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.bank.dto.RegisterRequest;
import com.bank.entity.User;
import com.bank.repository.UserRepository;
import com.bank.exception.ResourceNotFoundException;
import com.bank.enums.Role;

@Service
//@RequiredArgsConstructor
public class UserService {

	private final UserRepository userRepository;

	@Autowired
	private PasswordEncoder passwordEncoder;

	public UserService(UserRepository userRepository) {
		this.userRepository = userRepository;
	}

	public User create(User user) {
		return userRepository.save(user);
	}

	public User fetchProfile(Authentication auth) {
		return userRepository.findByEmail(auth.getName()).orElseThrow(() -> new RuntimeException("User not found"));
	}

	public List<User> getAll() {
		return userRepository.findAll();
	}

	public User getById(Long id) {
		return userRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("User not found"));
	}

	public User update(Long id, User updated) {
		User user = getById(id);
		user.setName(updated.getName());
		user.setEmail(updated.getEmail());
		user.setPassword(passwordEncoder.encode(updated.getPassword()));
		user.setRole(updated.getRole());
		return userRepository.save(user);
	}

	public void delete(Long id) {
		userRepository.deleteById(id);
	}

	public void registerUser(RegisterRequest request) {

		if (userRepository.findByEmail(request.getEmail()).isPresent()) {
			throw new RuntimeException("Email already registered");
		}

		User user = new User();
		user.setName(request.getName());
		user.setEmail(request.getEmail());
		user.setPassword(passwordEncoder.encode(request.getPassword()));
		user.setRole(Role.CUSTOMER);

		userRepository.save(user);
	}

	public User uploadProfilePhoto(String email, MultipartFile file) throws IOException {
		if (!file.getContentType().startsWith("image/")) {
			throw new RuntimeException("Only image files allowed");
		}
		// Fetch user
		User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
		// Generate unique filename
		String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
		// Save file
		Path path = Paths.get("uploads/" + fileName);
		Files.createDirectories(path.getParent());
		Files.write(path, file.getBytes());
		// Save URL in DB
		user.setProfileImageUrl("http://localhost:8080/uploads/" + fileName);
		return userRepository.save(user);
	}

	public User updateProfile(String email, User updated) {
		User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

		user.setName(updated.getName());
		user.setEmail(updated.getEmail());

		if (updated.getPassword() != null && !updated.getPassword().isEmpty()) {
			user.setPassword(passwordEncoder.encode(updated.getPassword()));
		}
		return userRepository.save(user);
	}
}