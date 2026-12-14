package com.complaint.management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.complaint.management.entity.ComplaintComment;

public interface ComplaintCommentRepository
        extends JpaRepository<ComplaintComment, Long> {

    List<ComplaintComment> findByComplaintIdOrderByCreatedAtAsc(Long complaintId);
}