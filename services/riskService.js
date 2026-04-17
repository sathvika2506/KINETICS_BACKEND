exports.calculateRisk = (data) => {
    const { heartRate, spo2, fallDetected } = data;

    if (fallDetected || spo2 < 90) return "CRITICAL";
    if (heartRate > 120 || heartRate < 40) return "WARNING";

    return "SAFE";
};