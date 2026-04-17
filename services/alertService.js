exports.sendAlert = (data) => {
  if (data.status === "CRITICAL") {
    console.log("🚨 ALERT TRIGGERED 🚨");
    console.log("Patient:", data.patientId);
    console.log("Caretaker:", data.caretakerId);
    console.log("Location:", data.latitude, data.longitude);
    console.log("Status:", data.status);
  }
};