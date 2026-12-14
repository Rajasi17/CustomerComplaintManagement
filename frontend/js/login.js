async function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (!email || !password) {
        message.innerHTML =
            '<span class="text-danger">Please enter email and password.</span>';
        return;
    }

    try {

        const response = await fetch(
            "http://localhost:8080/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        if (!response.ok) {
            throw new Error("Invalid email or password");
        }

        const user = await response.json();

        console.log("LOGIN RESPONSE:", user);

        localStorage.setItem("user", JSON.stringify(user));

        const role = String(user.role).trim().toUpperCase();

        if (role === "CUSTOMER") {

            window.location.replace("dashboard.html");

        } else if (role === "AGENT") {

            window.location.replace("agent-dashboard.html");

        } else if (role === "ADMIN") {

            window.location.replace("admin-dashboard.html");

        } else {

            throw new Error("Unknown role: " + user.role);
        }

    } catch (error) {

        message.innerHTML =
            '<span class="text-danger">' +
            error.message +
            '</span>';
    }
}