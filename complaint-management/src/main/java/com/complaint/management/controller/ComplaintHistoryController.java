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

import com.complaint.management.entity.ComplaintHistory;
import com.complaint.management.service.ComplaintHistoryService;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintHistoryController {

    private final ComplaintHistoryService historyService;

    public ComplaintHistoryController(
            ComplaintHistoryService historyService) {

        this.historyService = historyService;
    }

    @PostMapping("/{id}/history")
    public ResponseEntity<ComplaintHistory> addHistory(
            @PathVariable Long id,
            @RequestParam Long userId,
            @RequestParam String oldStatus,
            @RequestParam String newStatus,
            @RequestParam(required = false) String remarks) {

        return ResponseEntity.ok(
                historyService.addHistory(
                        id,
                        userId,
                        com.complaint.management.entity.ComplaintStatus.valueOf(oldStatus),
                        com.complaint.management.entity.ComplaintStatus.valueOf(newStatus),
                        remarks
                )
        );
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<List<ComplaintHistory>> getHistory(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                historyService.getHistory(id)
        );
    }
}