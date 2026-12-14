package com.complaint.management.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.complaint.management.entity.Role;
import com.complaint.management.entity.User;
import com.complaint.management.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/agents")
    public ResponseEntity<List<User>> getAgents() {

        return ResponseEntity.ok(
                userRepository.findAll()
                        .stream()
                        .filter(user -> user.getRole() == Role.AGENT)
                        .toList()
        );
    }
}