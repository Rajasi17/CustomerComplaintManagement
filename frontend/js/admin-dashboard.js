const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "index.html";
}

if (user.role !== "ADMIN") {
    alert("Access denied");
    window.location.href = "index.html";
}

document.getElementById("welcomeUser").innerText =
    "Welcome, " + user.name;


// Store available agents
let agents = [];


// ===============================
// LOAD AGENTS
// ===============================

async function loadAgents() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/users/agents"
        );

        if (!response.ok) {
            throw new Error("Unable to load agents");
        }

        agents = await response.json();

        console.log("AGENTS:", agents);

    } catch (error) {

        console.error(error);

    }

}


// ===============================
// LOAD DASHBOARD
// ===============================

async function loadDashboard() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/dashboard/admin"
        );

        if (!response.ok) {
            throw new Error("Unable to load dashboard");
        }

        const data = await response.json();

        document.getElementById("totalComplaints").innerText =
            data.totalComplaints;

        document.getElementById("pendingComplaints").innerText =
            data.pendingComplaints;

        document.getElementById("resolvedComplaints").innerText =
            data.resolvedComplaints;

        document.getElementById("closedComplaints").innerText =
            data.closedComplaints;

    } catch (error) {

        console.error(error);

    }

}


// ===============================
// LOAD COMPLAINTS
// ===============================

async function loadComplaints() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/complaints"
        );

        if (!response.ok) {
            throw new Error("Unable to load complaints");
        }

        const complaints = await response.json();

        const table =
            document.getElementById("complaintsTable");

        table.innerHTML = "";


        complaints.forEach(complaint => {

            table.innerHTML += `
                <tr>

                    <td>
                        ${complaint.complaintNumber}
                    </td>

                    <td>
                        ${complaint.title}
                    </td>

                    <td>
                        ${complaint.customer?.name || "Unknown"}
                    </td>

                    <td>
                        ${complaint.category?.name || "Unknown"}
                    </td>

                    <td>
                        ${complaint.priority}
                    </td>


                    <!-- STATUS -->

                    <td>

                        <select
                            class="form-select form-select-sm"
                            onchange="updateComplaintStatus(
                                ${complaint.id},
                                this.value
                            )">

                            <option value="NEW"
                                ${complaint.status === "NEW" ? "selected" : ""}>
                                NEW
                            </option>

                            <option value="ASSIGNED"
                                ${complaint.status === "ASSIGNED" ? "selected" : ""}>
                                ASSIGNED
                            </option>

                            <option value="IN_PROGRESS"
                                ${complaint.status === "IN_PROGRESS" ? "selected" : ""}>
                                IN_PROGRESS
                            </option>

                            <option value="RESOLVED"
                                ${complaint.status === "RESOLVED" ? "selected" : ""}>
                                RESOLVED
                            </option>

                            <option value="CLOSED"
                                ${complaint.status === "CLOSED" ? "selected" : ""}>
                                CLOSED
                            </option>

                            <option value="REOPENED"
                                ${complaint.status === "REOPENED" ? "selected" : ""}>
                                REOPENED
                            </option>

                        </select>

                    </td>


                    <!-- AGENT -->

                    <td>

                        <select
                            class="form-select form-select-sm"
                            onchange="assignComplaint(
                                ${complaint.id},
                                this.value
                            )">

                            <option value="">
                                Select Agent
                            </option>

                            ${agents.map(agent => `

                                <option
                                    value="${agent.id}"
                                    ${complaint.assignedAgent &&
                                      complaint.assignedAgent.id === agent.id
                                      ? "selected"
                                      : ""}>

                                    ${agent.name}

                                </option>

                            `).join("")}

                        </select>

                    </td>


                    <!-- VIEW -->

                    <td>

                        <a
                            href="complaint.html?id=${complaint.id}"
                            class="btn btn-sm btn-outline-primary">

                            View

                        </a>

                    </td>

                </tr>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}


// ===============================
// ASSIGN COMPLAINT
// ===============================

async function assignComplaint(complaintId, agentId) {

    if (!agentId) {
        return;
    }

    try {

        const response = await fetch(
            "http://localhost:8080/api/complaints/"
            + complaintId
            + "/assign?agentId="
            + agentId,
            {
                method: "PUT"
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            throw new Error(
                errorText || "Unable to assign complaint"
            );

        }

        alert("Complaint assigned successfully.");

        await loadDashboard();
        await loadComplaints();

    } catch (error) {

        alert(error.message);

        await loadComplaints();

    }

}


// ===============================
// UPDATE STATUS
// ===============================

async function updateComplaintStatus(complaintId, status) {

    if (!status) {
        return;
    }

    try {

        const response = await fetch(
            "http://localhost:8080/api/complaints/"
            + complaintId
            + "/status?status="
            + status
            + "&userId="
            + user.id,
            {
                method: "PUT"
            }
        );

        if (!response.ok) {

            const errorText = await response.text();

            throw new Error(
                errorText || "Invalid status transition"
            );

        }

        alert("Status updated successfully.");

        await loadDashboard();
        await loadComplaints();

    } catch (error) {

        alert(error.message);

        await loadComplaints();

    }

}


// ===============================
// LOGOUT
// ===============================

function logout() {

    localStorage.removeItem("user");

    window.location.href = "index.html";

}


// ===============================
// INITIALIZE ADMIN DASHBOARD
// ===============================

async function initializeDashboard() {

    await loadAgents();

    await loadDashboard();

    await loadComplaints();

}


initializeDashboard();