document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    
    // Check if user is already logged in
    const user = localStorage.getItem("kinetics_user");
    if (user) {
        window.location.href = "dashboard.html";
    }

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const usernameInput = document.getElementById("username");
            const username = usernameInput.value.trim();
            
            if (username) {
                localStorage.setItem("kinetics_user", username);
                window.location.href = "dashboard.html";
            }
        });
    }
});
