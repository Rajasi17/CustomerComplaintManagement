package com.complaint.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.complaint.management.entity.Complaint;
import com.complaint.management.entity.ComplaintHistory;
import com.complaint.management.entity.ComplaintStatus;
import com.complaint.management.entity.User;
import com.complaint.management.repository.ComplaintHistoryRepository;
import com.complaint.management.repository.ComplaintRepository;
import com.complaint.management.repository.UserRepository;

@Service
public class ComplaintHistoryService {

    private final ComplaintHistoryRepository historyRepository;
    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ComplaintHistoryService(
            ComplaintHistoryRepository historyRepository,
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {

        this.historyRepository = historyRepository;
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    public ComplaintHistory addHistory(
            Long complaintId,
            Long userId,
            ComplaintStatus oldStatus,
            ComplaintStatus newStatus,
            String remarks) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ComplaintHistory history = new ComplaintHistory();

        history.setComplaint(complaint);
        history.setChangedBy(user);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setRemarks(remarks);

        return historyRepository.save(history);
    }

    public List<ComplaintHistory> getHistory(Long complaintId) {

        return historyRepository
                .findByComplaintIdOrderByChangedAtAsc(complaintId);
    }
}