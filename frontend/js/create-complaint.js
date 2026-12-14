const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "index.html";
}


async function loadCategories() {

    try {

        const response = await fetch(
            "http://localhost:8080/api/categories"
        );

        if (!response.ok) {
            throw new Error("Unable to load categories");
        }

        const categories = await response.json();

        const select =
            document.getElementById("categoryId");

        categories.forEach(category => {

            const option =
                document.createElement("option");

            option.value = category.id;
            option.textContent = category.name;

            select.appendChild(option);
        });

    } catch (error) {

        console.error(error);

        /*
         * Temporary fallback if category endpoint
         * has not been created yet.
         */
        const select =
            document.getElementById("categoryId");

        select.innerHTML = `
            <option value="">
                Select Category
            </option>

            <option value="1">Technical</option>
            <option value="2">Billing</option>
            <option value="3">Product</option>
            <option value="4">Delivery</option>
            <option value="5">Account</option>
            <option value="6">Service</option>
            <option value="7">Other</option>
        `;
    }
}


async function createComplaint() {

    const title =
        document.getElementById("title").value.trim();

    const description =
        document.getElementById("description").value.trim();

    const categoryId =
        document.getElementById("categoryId").value;

    const priority =
        document.getElementById("priority").value;

    const message =
        document.getElementById("message");


    if (!title || !description || !categoryId) {

        message.innerHTML =
            `<div class="alert alert-danger">
                Please fill all required fields.
            </div>`;

        return;
    }


    try {

        const params = new URLSearchParams();

        params.append("title", title);
        params.append("description", description);
        params.append("categoryId", categoryId);
        params.append("customerId", user.id);
        params.append("priority", priority);


        const response = await fetch(
            "http://localhost:8080/api/complaints",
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

            const errorText =
                await response.text();

            throw new Error(
                errorText || "Failed to create complaint"
            );
        }


        const complaint =
            await response.json();


        message.innerHTML =
            `<div class="alert alert-success">
                Complaint created successfully!
                <br>
                Complaint Number:
                <strong>${complaint.complaintNumber}</strong>
            </div>`;


        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        document.getElementById("categoryId").value = "";
        document.getElementById("priority").value = "MEDIUM";


        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1500);


    } catch (error) {

        console.error(error);

        message.innerHTML =
            `<div class="alert alert-danger">
                ${error.message}
            </div>`;
    }
}


loadCategories();