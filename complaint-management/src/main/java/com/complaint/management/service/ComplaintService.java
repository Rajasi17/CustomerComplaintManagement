package com.complaint.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.complaint.management.entity.Category;
import com.complaint.management.entity.Complaint;
import com.complaint.management.entity.ComplaintHistory;
import com.complaint.management.entity.ComplaintPriority;
import com.complaint.management.entity.ComplaintStatus;
import com.complaint.management.entity.User;
import com.complaint.management.repository.CategoryRepository;
import com.complaint.management.repository.ComplaintHistoryRepository;
import com.complaint.management.repository.ComplaintRepository;
import com.complaint.management.repository.UserRepository;


@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ComplaintHistoryRepository historyRepository;

    public ComplaintService(
            ComplaintRepository complaintRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository,
            ComplaintHistoryRepository historyRepository) {

        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.historyRepository = historyRepository;
    }

    public Complaint createComplaint(
            String title,
            String description,
            Long categoryId,
            Long customerId,
            ComplaintPriority priority) {

        User customer = userRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Complaint complaint = new Complaint();

        complaint.setComplaintNumber(generateComplaintNumber());
        complaint.setTitle(title);
        complaint.setDescription(description);
        complaint.setCategory(category);
        complaint.setCustomer(customer);
        complaint.setPriority(priority);

        return complaintRepository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
    }

    private String generateComplaintNumber() {

        long count = complaintRepository.count() + 1;

        return String.format("CMP-%04d", count);
    }


    public Complaint assignComplaint(Long complaintId, Long agentId) {

    Complaint complaint = complaintRepository.findById(complaintId)
            .orElseThrow(() -> new RuntimeException("Complaint not found"));

    User agent = userRepository.findById(agentId)
            .orElseThrow(() -> new RuntimeException("Agent not found"));

    if (agent.getRole() != com.complaint.management.entity.Role.AGENT) {
        throw new RuntimeException("Selected user is not an agent");
    }

    complaint.setAssignedAgent(agent);

    if (complaint.getStatus() == ComplaintStatus.NEW) {
        complaint.setStatus(ComplaintStatus.ASSIGNED);
    }

    return complaintRepository.save(complaint);
}



        public Complaint updateStatus(
            Long complaintId,
            ComplaintStatus newStatus,
            Long userId) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ComplaintStatus oldStatus = complaint.getStatus();

        boolean validTransition = false;

        if (oldStatus == ComplaintStatus.NEW &&
                newStatus == ComplaintStatus.ASSIGNED) {
            validTransition = true;
        }

        if (oldStatus == ComplaintStatus.ASSIGNED &&
                newStatus == ComplaintStatus.IN_PROGRESS) {
            validTransition = true;
        }

        if (oldStatus == ComplaintStatus.IN_PROGRESS &&
                newStatus == ComplaintStatus.RESOLVED) {
            validTransition = true;
        }

        if (oldStatus == ComplaintStatus.RESOLVED &&
                newStatus == ComplaintStatus.CLOSED) {
            validTransition = true;
        }

        if (oldStatus == ComplaintStatus.RESOLVED &&
                newStatus == ComplaintStatus.REOPENED) {
            validTransition = true;
        }

        if (oldStatus == ComplaintStatus.REOPENED &&
                newStatus == ComplaintStatus.IN_PROGRESS) {
            validTransition = true;
        }

        if (!validTransition) {
            throw new RuntimeException(
                    "Invalid status transition from "
                            + oldStatus + " to " + newStatus
            );
        }

        complaint.setStatus(newStatus);

        if (newStatus == ComplaintStatus.RESOLVED) {
            complaint.setResolvedAt(java.time.LocalDateTime.now());
        }

        if (newStatus == ComplaintStatus.CLOSED) {
            complaint.setClosedAt(java.time.LocalDateTime.now());
        }

        Complaint savedComplaint = complaintRepository.save(complaint);

        // Automatically create history
        ComplaintHistory history = new ComplaintHistory();

        history.setComplaint(complaint);
        history.setChangedBy(user);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setRemarks("Status changed from "
                + oldStatus + " to " + newStatus);

        historyRepository.save(history);

        return savedComplaint;
    }
}