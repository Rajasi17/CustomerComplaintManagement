package com.complaint.management.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.complaint.management.entity.Complaint;
import com.complaint.management.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }


    @GetMapping("/admin")
    public ResponseEntity<Map<String, Object>> getAdminDashboard() {

        return ResponseEntity.ok(
                dashboardService.getAdminDashboard()
        );
    }


    @GetMapping("/agent/{agentId}")
    public ResponseEntity<List<Complaint>> getAgentComplaints(
            @PathVariable Long agentId) {

        return ResponseEntity.ok(
                dashboardService.getAgentComplaints(agentId)
        );
    }


    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<Complaint>> getCustomerComplaints(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                dashboardService.getCustomerComplaints(customerId)
        );
    }
}