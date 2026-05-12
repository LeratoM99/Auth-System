function register() {
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;

    if (!username || !password) {
        alert("All fields required");
        return;
    }

    const user = {
        username,
        password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("User registered successfully ✔");
}

function login() {
    const username = document.getElementById("loginUser").value;
    const password = document.getElementById("loginPass").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));
    const message = document.getElementById("message");

    if (!storedUser) {
        message.style.color = "red";
        message.innerText = "No user found. Please register first.";
        return;
    }

    if (username === storedUser.username && password === storedUser.password) {
        message.style.color = "green";
        message.innerText = "Login successful ✔";
    } else {
        message.style.color = "red";
        message.innerText = "Invalid credentials ❌";
    }
}