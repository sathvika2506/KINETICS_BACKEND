const express = require("express");
const router = express.Router();

const {
  receiveData,
  getLatest,
  getPatientData,
  getCaretakerPatients
} = require("../controllers/dataController");

router.post("/data", receiveData);
router.get("/latest", getLatest);
router.get("/patient/:id", getPatientData);
router.get("/caretaker/:id", getCaretakerPatients);

module.exports = router;