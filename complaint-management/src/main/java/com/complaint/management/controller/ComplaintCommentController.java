package com.complaint.management.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.complaint.management.entity.ComplaintComment;
import com.complaint.management.service.ComplaintCommentService;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintCommentController {

    private final ComplaintCommentService commentService;

    public ComplaintCommentController(
            ComplaintCommentService commentService) {
        this.commentService = commentService;
    }

    @PostMapping("/{id}/comments")
    public ResponseEntity<ComplaintComment> addComment(
            @PathVariable Long id,
            @RequestParam Long userId,
            @RequestParam String comment) {

        return ResponseEntity.ok(
                commentService.addComment(id, userId, comment)
        );
    }

    @GetMapping("/{id}/comments")
    public ResponseEntity<List<ComplaintComment>> getComments(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                commentService.getComments(id)
        );
    }
}