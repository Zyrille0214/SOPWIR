
const form = document.getElementById("myForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get values
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // Clear previous message
    document.getElementById("usernameError").textContent = "";

    // Remove previous borders
    document.getElementById("username").classList.remove("error-border","success-border");

    let valid = true;

    // Username Validation
    if (username === "") {
        document.getElementById("usernameError").textContent = 
        "Username is required.";

        document.getElementById("username").classList.add("error-border");

        valid = false;
    }
});