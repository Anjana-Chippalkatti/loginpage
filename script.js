document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let successMsg = document.getElementById("successMsg");

    emailError.textContent = "";
    passwordError.textContent = "";
    successMsg.textContent = "";

    let valid = true;

    if (email === "") {
        emailError.textContent = "Email is required";
        valid = false;
    }

    if (password === "") {
        passwordError.textContent = "Password is required";
        valid = false;
    } else if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        valid = false;
    }

    if (valid) {
        successMsg.textContent = "Login successful!";
    }
});
