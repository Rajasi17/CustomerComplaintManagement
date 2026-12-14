const user = JSON.parse(localStorage.getItem("user"));


// Check login
if (!user) {

    window.location.href = "index.html";

}


// Check role
if (user.role !== "AGENT") {

    alert("Access denied");

    window.location.href = "dashboard.html";

}


// Display user name
document.getElementById("welcomeUser").innerText =
    "Welcome, " + user.name;



async function loadComplaints() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/dashboard/agent/"
            + user.id
        );

        if (!response.ok) {

            throw new Error(
                "Unable to load complaints"
            );

        }

        const complaints = await response.json();


        // Counters

        document.getElementById("totalComplaints").innerText =
            complaints.length;


        const inProgress = complaints.filter(
            complaint =>
                complaint.status === "IN_PROGRESS"
        ).length;


        const resolved = complaints.filter(
            complaint =>
                complaint.status === "RESOLVED"
                || complaint.status === "CLOSED"
        ).length;


        document.getElementById("inProgressComplaints").innerText =
            inProgress;


        document.getElementById("resolvedComplaints").innerText =
            resolved;


        // Table

        const table =
            document.getElementById("complaintsTable");

        table.innerHTML = "";


        if (complaints.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="6"
                        class="text-center text-muted">
                        No complaints assigned to you.
                    </td>
                </tr>
            `;

            return;

        }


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
                        ${complaint.priority}
                    </td>


                    <td>

                        <span class="badge bg-primary">

                            ${complaint.status}

                        </span>

                    </td>


                   

                    <td>

                        <div class="d-flex gap-2">

                            <select
                                class="form-select form-select-sm"
                                onchange="updateStatus(${complaint.id}, this.value)">

                                <option value="">
                                    Change Status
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

                            <a
                                href="complaint.html?id=${complaint.id}"
                                class="btn btn-sm btn-outline-primary">

                                View

                            </a>

                        </div>

                    </td>






                </tr>

            `;

        });


    } catch (error) {

        console.error(error);

        alert(error.message);

    }

}

async function updateStatus(complaintId, status) {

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
                errorText || "Unable to update status"
            );
        }

        alert("Status updated successfully.");

        await loadComplaints();

    } catch (error) {

        alert(error.message);

        await loadComplaints();

    }
}

function logout() {

    localStorage.removeItem("user");

    window.location.href = "index.html";

}


loadComplaints();