// visioniyam/backend/controllers/multerController.js

const Person = require("./../models/imageData");
const AppError = require("./../utils/appError");
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { exec } = require('child_process');

const uploadPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
}

// Set up Multer storage with dynamic directory creation
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = uploadPath;
        fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
    }
});

exports.upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        const fileTypes = /jpeg|jpg|png|gif/;
        const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = fileTypes.test(file.mimetype);

        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb(new AppError('Error: Invalid file type', 400), false);
        }
    },
});

exports.detectObjects = async (req, res) => {
    try {
        // Get the path of the uploaded image
        const imagePath = req.file.path;

        // Call the Python YOLO script to detect objects
        exec(`python3 python/detect_yolo.py ${imagePath}`, (error, stdout, stderr) => {
            if (error) {
                console.error(`Error: ${stderr}`);
                return res.status(500).json({ status: 'fail', message: 'YOLO detection failed' });
            }

            const result = JSON.parse(stdout);

            // Return detected objects to the client
            res.status(200).json({
                status: 'success',
                detected_objects: result.detected_objects,
            });
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 'fail',
            message: 'An error occurred while detecting objects',
        });
    }
};
