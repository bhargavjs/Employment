function login() {
    const role = document.getElementById("role").value;

    if(role === "admin") location.href = "admin.html";
    if(role === "employer") location.href = "employer.html";
    if(role === "candidate") location.href = "candidate.html";
}

function registerUser() {
    alert("Registered successfully!");
    location.href = "login.html";
}

function applyJob() {
    alert("Job applied!");
}

function togglePassword() {
    let p = document.getElementById("password");
    p.type = p.type === "password" ? "text" : "password";
}

function validateLogin() {
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (email === "" || pass === "") {
        document.getElementById("error").innerText = "All fields required";
        return false;
    }
    return true;
}