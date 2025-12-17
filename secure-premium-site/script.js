function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("auth", "true");
        window.location.href = "premium.html";
    } else {
        alert("Login yoki parol noto‘g‘ri!");
    }
}

if (window.location.pathname.includes("premium.html")) {
    let auth = localStorage.getItem("auth");
    if (auth !== "true") {
        alert("Ruxsatsiz kirish taqiqlangan!");
        window.location.href = "index.html";
    }
}

function logout() {
    localStorage.removeItem("auth");
    window.location.href = "index.html";
}