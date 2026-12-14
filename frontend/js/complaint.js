const user = JSON.parse(localStorage.getItem("user"));

const dashboardLink =
    document.getElementById("dashboardLink");

if (user.role === "ADMIN") {
    dashboardLink.href = "admin-dashboard.html";
}
else if (user.role === "AGENT") {
    dashboardLink.href = "agent-dashboard.html";
}
else if (user.role === "CUSTOMER") {
    dashboardLink.href = "dashboard.html";
}

if (!user) {
    window.location.href = "index.html";
}


const params = new URLSearchParams(window.location.search);

const complaintId = params.get("id");


if (!complaintId) {
    alert("Complaint ID not found");
    window.location.href = "dashboard.html";
}


async function loadComplaint() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/complaints/"
            + complaintId
        );

        if (!response.ok) {
            throw new Error("Complaint not found");
        }

        const complaint = await response.json();


        document.getElementById("complaintTitle")
            .innerText = complaint.title;

        document.getElementById("complaintNumber")
            .innerText = complaint.complaintNumber;

        document.getElementById("description")
            .innerText = complaint.description;

        document.getElementById("category")
            .innerText =
            complaint.category?.name || "Not assigned";

        document.getElementById("priority")
            .innerText = complaint.priority;

        document.getElementById("customer")
            .innerText =
            complaint.customer?.name || "Unknown";

        document.getElementById("agent")
            .innerText =
            complaint.assignedAgent?.name ||
            "Not assigned";

        document.getElementById("createdAt")
            .innerText =
            new Date(
                complaint.createdAt
            ).toLocaleString();


        document.getElementById("statusBadge")
            .innerHTML =
            `<span class="badge bg-primary fs-6">
                ${complaint.status}
            </span>`;


        const statusActions =
            document.getElementById("statusActions");

        statusActions.innerHTML = "";

        if (
            user.role === "CUSTOMER" &&
            complaint.status === "RESOLVED"
        ) {

            statusActions.innerHTML = `

                <button
                    class="btn btn-success me-2"
                    onclick="changeStatus('CLOSED')">

                    Close Complaint

                </button>

                <button
                    class="btn btn-warning"
                    onclick="changeStatus('REOPENED')">

                    Reopen Complaint

                </button>

            `;
        }


    } catch (error) {

        console.error(error);

        alert(error.message);
    }
}


async function loadComments() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/complaints/"
            + complaintId
            + "/comments"
        );

        const comments = await response.json();

        const container =
            document.getElementById("commentsList");

        container.innerHTML = "";


        if (comments.length === 0) {

            container.innerHTML =
                `<p class="text-muted">
                    No comments yet.
                </p>`;

            return;
        }


        comments.forEach(comment => {

            container.innerHTML += `
                <div class="border rounded p-3 mb-2">

                    <strong>
                        ${comment.user?.name || "User"}
                    </strong>

                    <small class="text-muted">
                        ${new Date(
                            comment.createdAt
                        ).toLocaleString()}
                    </small>

                    <p class="mb-0 mt-2">
                        ${comment.comment}
                    </p>

                </div>
            `;
        });


    } catch (error) {

        console.error(error);
    }
}


async function addComment() {

    const commentText =
        document.getElementById("commentText")
            .value.trim();

    if (!commentText) {
        return;
    }


    try {

        const params = new URLSearchParams();

        params.append("userId", user.id);
        params.append("comment", commentText);


        const response = await fetch(
            "http://localhost:8080/api/complaints/"
            + complaintId
            + "/comments",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded"
                },

                body: params
            }
        );


        if (!response.ok) {
            throw new Error("Unable to add comment");
        }


        document.getElementById("commentText")
            .value = "";

        document.getElementById("commentMessage")
            .innerHTML =
            `<div class="text-success mt-2">
                Comment added successfully.
            </div>`;


        loadComments();


    } catch (error) {

        document.getElementById("commentMessage")
            .innerHTML =
            `<div class="text-danger mt-2">
                ${error.message}
            </div>`;
    }
}


async function loadHistory() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/complaints/"
            + complaintId
            + "/history"
        );

        const history = await response.json();

        const container =
            document.getElementById("historyList");

        container.innerHTML = "";


        if (history.length === 0) {

            container.innerHTML =
                `<p class="text-muted">
                    No history available.
                </p>`;

            return;
        }


        history.forEach(item => {

            container.innerHTML += `
                <div class="border-start border-primary ps-3 mb-3">

                    <strong>
                        ${item.oldStatus || "START"}
                        →
                        ${item.newStatus}
                    </strong>

                    <p class="mb-1">
                        ${item.remarks || ""}
                    </p>

                    <small class="text-muted">
                        Changed by
                        ${item.changedBy?.name || "User"}
                        on
                        ${new Date(
                            item.changedAt
                        ).toLocaleString()}
                    </small>

                </div>
            `;
        });


    } catch (error) {

        console.error(error);
    }
}

async function changeStatus(status) {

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

        alert("Complaint status updated successfully.");

        await loadComplaint();
        await loadHistory();

    } catch (error) {

        alert(error.message);

    }
}





loadComplaint();
loadComments();
loadHistory();