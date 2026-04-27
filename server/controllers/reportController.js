const Report = require('../models/Report');
const mammoth = require('mammoth');
const QRCode = require('qrcode');
const path = require('path');

const uploadReport = async (req, res) => {
    try {
        const { symbolNo } = req.body;
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

        const filePath = req.file.path;
        
        // Extract text from DOCX
        const { value: text } = await mammoth.extractRawText({ path: filePath });
        
        // Comprehensive Parsing Logic
        const patientName = extractField(text, /Name[:\s\r\n]+([^\n\r]+)/i);
        const age = extractField(text, /Age[:\s\r\n]+(\d+)/i);
        const sex = extractField(text, /Sex[:\s\r\n]+(\w+)/i);
        const maritalStatus = extractField(text, /Marital Status[:\s\r\n]+([^\n\r]+)/i);
        const passportNo = extractField(text, /Passport No\.?[:\s\r\n]+([^\n\r\s]+)/i);
        const passportExpiry = extractField(text, /Expired On[:\s\r\n]+([^\n\r]+)/i);
        const passportIssuePlace = extractField(text, /Passport issue place[:\s\r\n]+([^\n\r]+)/i);
        const medicalDate = extractField(text, /Medical Examination Date[:\s\r\n]+([^\n\r]+)/i);
        const job = extractField(text, /(?:Job|Working) Applied for[:\s\r\n]+([^\n\r]+)/i);
        const nationality = extractField(text, /Nationality[:\s\r\n]+([^\n\r]+)/i);
        
        // Status check: Look for "UNFIT" in the text, otherwise check for "FIT"
        let status = 'FIT';
        if (text.toUpperCase().includes('UNFIT')) {
            status = 'UNFIT';
        } else if (text.toUpperCase().includes('FIT')) {
            status = 'FIT';
        }

        // Generate QR Code URL
        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
        
        const newReport = new Report({
            symbolNo: symbolNo || extractField(text, /S\.NO:?\s*(\d+)/i),
            patientName: patientName || 'Unknown',
            age: age ? parseInt(age) : null,
            sex: sex || 'Unknown',
            maritalStatus,
            passportNo,
            passportExpiry,
            passportIssuePlace,
            medicalExaminationDate: medicalDate,
            jobAppliedFor: job,
            nationality,
            status,
            reportFile: filePath,
            details: { textContent: text }
        });

        const savedReport = await newReport.save();

        // Generate QR Code containing the verification URL
        const verificationUrl = `${frontendUrl}/verify/${savedReport._id}`;
        const qrCodeImage = await QRCode.toDataURL(verificationUrl);
        
        savedReport.qrCodeData = qrCodeImage;
        await savedReport.save();

        res.status(201).json({
            message: 'Report processed successfully',
            report: savedReport
        });

    } catch (error) {
        console.error('Error processing report:', error);
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

const getReportBySymbol = async (req, res) => {
    try {
        const report = await Report.findOne({ symbolNo: req.params.symbolNo });
        if (!report) return res.status(404).json({ message: 'Report not found' });
        res.json(report);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const verifyReport = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);
        if (!report) return res.status(404).json({ message: 'Report not found' });
        res.json({
            valid: true,
            patientName: report.patientName,
            symbolNo: report.symbolNo,
            status: report.status,
            age: report.age,
            sex: report.sex,
            passportNo: report.passportNo,
            medicalDate: report.medicalExaminationDate || report.createdAt,
            job: report.jobAppliedFor,
            nationality: report.nationality
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Helper to extract fields using regex
function extractField(text, regex) {
    const match = text.match(regex);
    return match ? match[1].trim() : null;
}

module.exports = {
    uploadReport,
    getReportBySymbol,
    verifyReport
};
