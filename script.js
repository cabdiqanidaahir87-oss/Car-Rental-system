// Kala beddelidda foomamka Login iyo Register
function showForm(type) {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const loginTab = document.getElementById("login-tab");
    const registerTab = document.getElementById("register-tab");
    document.getElementById("auth-message").textContent = "";

    if (type === "login") {
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
        loginTab.classList.add("active");
        registerTab.classList.remove("active");
    } else {
        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");
        loginTab.classList.remove("active");
        registerTab.classList.add("active");
    }
}

// Habaynta Is-diiwaangelinta (Registration)
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm").value;
    const message = document.getElementById("auth-message");

    if (password !== confirm) {
        message.style.color = "red";
        message.textContent = "Khalad: Labada password isma laha!";
        return;
    }

    // Keydinta xogta isticmaalaha (Tijaabo ahaan)
    const user = { name, email, password };
    localStorage.setItem("carRentalUser", JSON.stringify(user));

    message.style.color = "green";
    message.textContent = "Waad is-diiwaangelisay! Hadda waad gali kartaa.";
    document.getElementById("register-form").reset();
}

// Habaynta Gelitaanka (Login)
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const message = document.getElementById("auth-message");

    const savedUser = JSON.parse(localStorage.getItem("carRentalUser"));

    if (savedUser && savedUser.email === email && savedUser.password === password) {
        localStorage.setItem("isLoggedIn", "true");
        updateUIForUser(savedUser.name);
        message.style.color = "green";
        message.textContent = "Si guul ah ayaad u soo gashay!";
    } else {
        message.style.color = "red";
        message.textContent = "Email ama Password khaldan!";
    }
}

// Cusboonaysiinta muuqaalka marka qofku galo
function updateUIForUser(name) {
    document.getElementById("nav-auth-link").classList.add("hidden");
    const userDisplay = document.getElementById("user-display");
    userDisplay.textContent = "Soo dhawoow, " + name;
    userDisplay.classList.remove("hidden");
    document.getElementById("logout-btn").classList.remove("hidden");
}

// Ka bixitaanka (Logout)
function logout() {
    localStorage.removeItem("isLoggedIn");
    location.reload();
}

// Kirada Baabuurta
function rentCar(carName, pricePerDay) {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
        alert("Fadlan marka hore soo gal (Login) si aad baabuur u kireysato!");
        window.location.hash = "#auth-section";
        return;
    }

    const days = prompt("Immisa maalmood ayaad rabtaa inaad kireysato " + carName + "?");
    if (days && !isNaN(days) && days > 0) {
        const total = days * pricePerDay;
        alert("Waad ku mahadsan tahay! Waxaad kireysatay " + carName + " muddo " + days + " maalmood ah. Wadarta guud waa: $" + total);
    } else {
        alert("Fadlan geli tiro maalmood oo sax ah.");
    }
}

// Hubi haddii isticmaaluhu horay ugu jiray marka boggu furmo
window.onload = function () {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const savedUser = JSON.parse(localStorage.getItem("carRentalUser"));
    if (isLoggedIn === "true" && savedUser) {
        updateUIForUser(savedUser.name);
    }
};