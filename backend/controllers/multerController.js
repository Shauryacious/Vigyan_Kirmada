const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { exec } = require('child_process');

// Define upload directory
const uploadPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
}

// Set up Multer storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
    }
});

// Multer upload setup for single image upload
exports.upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const fileTypes = /jpeg|jpg|png/;
        const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = fileTypes.test(file.mimetype);

        if (extname && mimetype) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only JPEG and PNG are allowed.'));
        }
    },
});

// YOLO object detection controller
exports.detectObjects = async (req, res) => {
    try {
        // Get the path of the uploaded image
        const imagePath = req.file.path;

        // Run YOLO detection using the Python script
        exec(`python3 controllers/python/detect_yolo.py ${imagePath}`, (error, stdout, stderr) => {
            if (error) {
                console.error(`Error: ${stderr}`);
                return res.status(500).json({ status: 'fail', message: 'YOLO detection failed' });
            }

            let result;
            try {
                // Extract only the line that contains valid JSON
                const jsonOutput = stdout.split('\n').find(line => line.trim().startsWith('{'));
                result = JSON.parse(jsonOutput);
            } catch (parseError) {
                console.error("Error parsing YOLO output:", stdout);
                return res.status(500).json({ status: 'fail', message: 'Invalid output from YOLO detection' });
            }

            // Return detected objects as response
            res.status(200).json({
                status: 'success',
                detected_objects: result.detected_objects,
            });
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 'fail',
            message: 'An error occurred during YOLO detection',
        });
    }
};
