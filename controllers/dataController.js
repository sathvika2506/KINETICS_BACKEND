const { calculateRisk } = require("../services/riskService");
const { sendAlert } = require("../services/alertService");
const pool = require("../config/db");

// 🔹 POST /api/data
exports.receiveData = async (req, res) => {
  try {
    const data = req.body;

    const {
      patientId,
      caretakerId,
      heartRate,
      spo2,
      fallDetected,
      latitude,
      longitude
    } = data;

    const status = calculateRisk(data);

    // 🚨 ALERT
    sendAlert({ ...data, status });

    // 🔥 SOCKET (REAL-TIME)
    const io = req.app.get("io");
    io.emit("newData", { ...data, status });

    // store in DB
    await pool.query(
      `INSERT INTO patients 
      (patient_id, caretaker_id, heart_rate, spo2, fall_detected, latitude, longitude, status) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [patientId, caretakerId, heartRate, spo2, fallDetected, latitude, longitude, status]
    );

    console.log("📊 Data stored:", data);
    console.log("⚠️ Status:", status);

    res.json({ status });

  } catch (err) {
    console.error(err);
    res.status(500).send("Error storing data");
  }
};

// 🔹 GET /api/latest
exports.getLatest = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM patients ORDER BY created_at DESC LIMIT 1"
    );

    if (result.rows.length === 0) {
      return res.json({ message: "No data available yet" });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching data");
  }
};

// 🔹 GET /api/patient/:id
exports.getPatientData = async (req, res) => {
  try {
    const patientId = req.params.id;

    const result = await pool.query(
      "SELECT * FROM patients WHERE patient_id = $1 ORDER BY created_at DESC LIMIT 1",
      [patientId]
    );

    if (result.rows.length === 0) {
      return res.json({ message: "No data for this patient" });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching patient data");
  }
};

// 🔹 GET /api/caretaker/:id
exports.getCaretakerPatients = async (req, res) => {
  try {
    const caretakerId = req.params.id;

    const result = await pool.query(
      "SELECT * FROM patients WHERE caretaker_id = $1 ORDER BY created_at DESC",
      [caretakerId]
    );

    if (result.rows.length === 0) {
      return res.json({ message: "No patients for this caretaker yet" });
    }

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching caretaker data");
  }
};