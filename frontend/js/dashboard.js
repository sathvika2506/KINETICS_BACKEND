document.addEventListener("DOMContentLoaded", () => {
    // 1. Authentication Check
    const user = localStorage.getItem("kinetics_user");
    if (!user) {
        window.location.href = "index.html";
        return; // Stop execution
    }

    // Set user name in header
    const userNameDisplay = document.getElementById("userNameDisplay");
    if (userNameDisplay) userNameDisplay.textContent = user;

    // Logout handling
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("kinetics_user");
            window.location.href = "index.html";
        });
    }

    // 2. DOM Elements
    const patientIdEl = document.getElementById("patientId");
    const heartRateEl = document.getElementById("heartRate");
    const spo2El = document.getElementById("spo2");
    const locationLatEl = document.getElementById("locationLat");
    const locationLngEl = document.getElementById("locationLng");
    const statusBadgeEl = document.getElementById("statusBadge");
    const statusCardEl = document.getElementById("statusCard");

    // 3. Update UI Function
    function updateUI(data) {
        if (!data) return;

        if (patientIdEl) patientIdEl.textContent = data.patientId || "Unknown";
        if (heartRateEl) heartRateEl.textContent = data.heartRate || "--";
        if (spo2El) spo2El.textContent = data.spo2 || "--";
        
        if (data.location) {
            if (locationLatEl) locationLatEl.textContent = data.location.lat ? data.location.lat.toFixed(4) : "--";
            if (locationLngEl) locationLngEl.textContent = data.location.lng ? data.location.lng.toFixed(4) : "--";
        }

        const status = data.status || "SAFE";
        if (statusBadgeEl) statusBadgeEl.textContent = status;

        if (status === "CRITICAL") {
            if (statusBadgeEl) statusBadgeEl.className = "status-badge status-critical";
            if (statusCardEl) statusCardEl.className = "metric-card status-card card-critical";
        } else {
            if (statusBadgeEl) statusBadgeEl.className = "status-badge status-safe";
            if (statusCardEl) statusCardEl.className = "metric-card status-card";
        }
    }

    // 4. Initial Data Fetch
    const API_URL = "http://localhost:3000";
    
    fetch(`${API_URL}/api/latest`)
        .then(res => res.json())
        .then(data => {
            if(data && !data.error) {
                updateUI(data);
            }
        })
        .catch(err => console.error("Error fetching initial data:", err));

    // 5. Socket.io Connection
    if (typeof io !== "undefined") {
        const socket = io(API_URL);
        
        socket.on("connect", () => {
            console.log("Connected to Real-Time Data Stream");
        });

        socket.on("newData", (data) => {
            console.log("Received new data:", data);
            updateUI(data);
        });

        socket.on("disconnect", () => {
            console.log("Disconnected from Real-Time Data Stream");
        });
    } else {
        console.error("Socket.io library not loaded! Check if the backend is running and serving socket.io.js");
    }
});
