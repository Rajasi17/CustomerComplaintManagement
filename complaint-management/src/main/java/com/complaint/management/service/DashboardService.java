package com.complaint.management.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.complaint.management.entity.Complaint;
import com.complaint.management.entity.ComplaintStatus;
import com.complaint.management.repository.ComplaintRepository;

@Service
public class DashboardService {

    private final ComplaintRepository complaintRepository;

    public DashboardService(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    public Map<String, Object> getAdminDashboard() {

        Map<String, Object> dashboard = new HashMap<>();

        dashboard.put("totalComplaints",
                complaintRepository.count());

        dashboard.put("newComplaints",
                complaintRepository.countByStatus(ComplaintStatus.NEW));

        dashboard.put("assignedComplaints",
                complaintRepository.countByStatus(ComplaintStatus.ASSIGNED));

        dashboard.put("inProgressComplaints",
                complaintRepository.countByStatus(ComplaintStatus.IN_PROGRESS));

        dashboard.put("resolvedComplaints",
                complaintRepository.countByStatus(ComplaintStatus.RESOLVED));

        dashboard.put("closedComplaints",
                complaintRepository.countByStatus(ComplaintStatus.CLOSED));

        dashboard.put("reopenedComplaints",
                complaintRepository.countByStatus(ComplaintStatus.REOPENED));

        long pending =
                complaintRepository.countByStatus(ComplaintStatus.NEW)
                + complaintRepository.countByStatus(ComplaintStatus.ASSIGNED)
                + complaintRepository.countByStatus(ComplaintStatus.IN_PROGRESS)
                + complaintRepository.countByStatus(ComplaintStatus.REOPENED);

        dashboard.put("pendingComplaints", pending);

        return dashboard;
    }


    public List<Complaint> getAgentComplaints(Long agentId) {

        return complaintRepository.findByAssignedAgentId(agentId);
    }


    public List<Complaint> getCustomerComplaints(Long customerId) {

        return complaintRepository.findByCustomerId(customerId);
    }
}