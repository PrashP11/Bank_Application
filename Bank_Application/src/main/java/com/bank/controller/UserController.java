package com.bank.controller;

import java.io.IOException;
import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.bank.entity.User;
import com.bank.service.UserService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
//@RequiredArgsConstructor
public class UserController {

	@Autowired
	private final UserService userService;

	public UserController(UserService userService) {
		this.userService = userService;
	}

	@GetMapping("/me")
	public User getCurrentUser(Authentication auth) {
		return userService.fetchProfile(auth);
	}

	@PostMapping
	public ResponseEntity<User> create(@Valid @RequestBody User user) {
		return ResponseEntity.ok(userService.create(user));
	}

	@GetMapping
	public List<User> getAll() {
		return userService.getAll();
	}

	@GetMapping("/{id}")
	public User getById(@PathVariable Long id) {
		return userService.getById(id);
	}

	@PutMapping("/update")
	public User updateProfile(@RequestBody User updatedUser, Authentication auth) {
	    return userService.updateProfile(auth.getName(), updatedUser);
	}

	@DeleteMapping("/{id}")
	public void delete(@PathVariable Long id) {
		userService.delete(id);
	}

	@PostMapping("/upload-photo")
	public User uploadPhoto(@RequestParam("file") MultipartFile file, Authentication auth) throws IOException {
		String email = auth.getName();
		return userService.uploadProfilePhoto(email, file);

	}
}
