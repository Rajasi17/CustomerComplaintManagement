const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "index.html";
}


// Display customer name
document.getElementById("welcome").innerText =
    "Welcome, " + user.name;


// Load customer dashboard
async function loadDashboard() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/dashboard/customer/" + user.id
        );

        if (!response.ok) {
            throw new Error("Unable to load customer complaints");
        }

        const complaints = await response.json();

        console.log("CUSTOMER COMPLAINTS:", complaints);


        // Total complaints
        document.getElementById("totalComplaints").innerText =
            complaints.length;


        // Pending complaints
        let pending = 0;

        complaints.forEach(function (complaint) {

            if (
                complaint.status === "NEW" ||
                complaint.status === "ASSIGNED" ||
                complaint.status === "IN_PROGRESS" ||
                complaint.status === "REOPENED"
            ) {
                pending++;
            }

        });

        document.getElementById("pendingComplaints").innerText =
            pending;


        // Resolved / Closed complaints
        let resolvedClosed = 0;

        complaints.forEach(function (complaint) {

            if (
                complaint.status === "RESOLVED" ||
                complaint.status === "CLOSED"
            ) {
                resolvedClosed++;
            }

        });

        document.getElementById("resolvedComplaints").innerText =
            resolvedClosed;


        // Complaint table
        const table =
            document.getElementById("complaintTable");

        table.innerHTML = "";


        if (complaints.length === 0) {

            const row = document.createElement("tr");

            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.className = "text-center text-muted";
            cell.innerText = "No complaints found.";

            row.appendChild(cell);
            table.appendChild(row);

            return;
        }


        // Display complaints
        complaints.forEach(function (complaint) {

            const row = document.createElement("tr");


            // Complaint Number
            const numberCell =
                document.createElement("td");

            numberCell.innerText =
                complaint.complaintNumber;

            row.appendChild(numberCell);


            // Title
            const titleCell =
                document.createElement("td");

            titleCell.innerText =
                complaint.title;

            row.appendChild(titleCell);


            // Priority
            const priorityCell =
                document.createElement("td");

            priorityCell.innerText =
                complaint.priority;

            row.appendChild(priorityCell);


            // Status
            const statusCell =
                document.createElement("td");

            const badge =
                document.createElement("span");

            badge.className =
                "badge bg-primary";

            badge.innerText =
                complaint.status;

            statusCell.appendChild(badge);

            row.appendChild(statusCell);


            // Created
            const createdCell =
                document.createElement("td");

            if (complaint.createdAt) {

                createdCell.innerText =
                    new Date(
                        complaint.createdAt
                    ).toLocaleString();

            } else {

                createdCell.innerText = "N/A";

            }

            row.appendChild(createdCell);


            // Action
            const actionCell =
                document.createElement("td");

            const viewButton =
                document.createElement("a");

            viewButton.href =
                "complaint.html?id=" + complaint.id;

            viewButton.className =
                "btn btn-sm btn-outline-primary";

            viewButton.innerText =
                "View";

            actionCell.appendChild(viewButton);

            row.appendChild(actionCell);


            table.appendChild(row);

        });

    } catch (error) {

        console.error(
            "Customer dashboard error:",
            error
        );

    }

}


// Logout
function logout() {

    localStorage.removeItem("user");

    window.location.href = "index.html";

}


// Start dashboard
loadDashboard();