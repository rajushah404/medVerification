const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadReport, getReportBySymbol, verifyReport } = require('../controllers/reportController');

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({ storage });

router.post('/upload', upload.single('report'), uploadReport);
router.get('/:symbolNo', getReportBySymbol);
router.get('/verify/:id', verifyReport);

module.exports = router;
