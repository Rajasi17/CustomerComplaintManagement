package com.complaint.management.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.complaint.management.entity.Complaint;
import com.complaint.management.entity.ComplaintPriority;
import com.complaint.management.entity.ComplaintStatus;
import com.complaint.management.service.ComplaintService;
@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    public ResponseEntity<Complaint> createComplaint(
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam Long categoryId,
            @RequestParam Long customerId,
            @RequestParam ComplaintPriority priority) {

        Complaint complaint = complaintService.createComplaint(
                title,
                description,
                categoryId,
                customerId,
                priority
        );

        return ResponseEntity.ok(complaint);
    }

    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(
                complaintService.getAllComplaints()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Complaint> getComplaintById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                complaintService.getComplaintById(id)
        );
    }

    @PutMapping("/{id}/assign")
public ResponseEntity<Complaint> assignComplaint(
        @PathVariable Long id,
        @RequestParam Long agentId) {

    return ResponseEntity.ok(
            complaintService.assignComplaint(id, agentId)
    );
}


   @PutMapping("/{id}/status")
    public ResponseEntity<Complaint> updateStatus(
            @PathVariable Long id,
            @RequestParam ComplaintStatus status,
            @RequestParam Long userId) {

        return ResponseEntity.ok(
                complaintService.updateStatus(id, status, userId)
        );
    }



}