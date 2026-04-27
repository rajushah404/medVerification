const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
    symbolNo: { type: String, required: true, unique: true },
    patientName: { type: String, required: true },
    age: Number,
    sex: String,
    maritalStatus: String,
    passportNo: String,
    passportExpiry: String,
    passportIssuePlace: String,
    nationality: String,
    jobAppliedFor: String,
    medicalExaminationDate: String, // Changed to string to preserve format from docx
    status: { type: String, enum: ['FIT', 'UNFIT'], default: 'FIT' },
    
    // Examination details stored as a flexible object for now
    details: {
        general: Object,
        systemic: Object,
        laboratory: Object,
        serology: Object,
        urine: Object,
    },
    
    qrCodeData: String,
    reportFile: String, // Path to original docx
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', ReportSchema);
