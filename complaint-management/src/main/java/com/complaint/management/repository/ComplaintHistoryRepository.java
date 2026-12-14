package com.complaint.management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.complaint.management.entity.ComplaintHistory;

public interface ComplaintHistoryRepository
        extends JpaRepository<ComplaintHistory, Long> {

    List<ComplaintHistory> findByComplaintIdOrderByChangedAtAsc(
            Long complaintId
    );
}