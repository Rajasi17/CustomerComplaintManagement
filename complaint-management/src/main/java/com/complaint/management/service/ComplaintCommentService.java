package com.complaint.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.complaint.management.entity.Complaint;
import com.complaint.management.entity.ComplaintComment;
import com.complaint.management.entity.User;
import com.complaint.management.repository.ComplaintCommentRepository;
import com.complaint.management.repository.ComplaintRepository;
import com.complaint.management.repository.UserRepository;

@Service
public class ComplaintCommentService {

    private final ComplaintCommentRepository commentRepository;
    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ComplaintCommentService(
            ComplaintCommentRepository commentRepository,
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {

        this.commentRepository = commentRepository;
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    public ComplaintComment addComment(
            Long complaintId,
            Long userId,
            String commentText) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ComplaintComment comment = new ComplaintComment();

        comment.setComplaint(complaint);
        comment.setUser(user);
        comment.setComment(commentText);

        return commentRepository.save(comment);
    }

    public List<ComplaintComment> getComments(Long complaintId) {

        return commentRepository
                .findByComplaintIdOrderByCreatedAtAsc(complaintId);
    }
}