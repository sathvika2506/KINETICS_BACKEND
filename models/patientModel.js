// models/patientModel.js
const patient = {
    heartRate: Number,
    spo2: Number,
    fallDetected: Boolean,
    location: {
        lat: Number,
        lng: Number
    },
    timestamp: Date
};