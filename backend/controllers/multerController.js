// visiniyam/backend/controllers/multerController.js
const path = require("path");
const fs = require("fs");
const { exec } = require("child_process");

exports.detectObjects = (req, res) => {
    let imagePath;

    if (req.file) {
        // Case 1: Image uploaded as a file (works with curl)
        imagePath = path.join(__dirname, '..', req.file.path);
    } else if (req.body.image) {
        // Case 2: Image sent as a Base64 string (from ESP32 CAM)
        const base64Data = req.body.image.replace(/^data:image\/jpeg;base64,/, "");

        // Define a path to save the Base64 decoded image
        imagePath = path.join(__dirname, '..', 'uploads', `image_${Date.now()}.jpeg`);

        // Save the decoded image to the server
        fs.writeFileSync(imagePath, base64Data, 'base64');
    } else {
        return res.status(400).json({
            status: 'fail',
            message: 'No image provided'
        });
    }

    // Command to run the Python script with the image as an argument
    const command = `python3 controllers/python/detect_yolo.py ${imagePath}`;

    // Execute the Python script
    exec(command, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error: ${error.message}`);
            return res.status(500).json({
                status: 'fail',
                message: 'Object detection failed'
            });
        }

        if (stderr) {
            console.error(`stderr: ${stderr}`);
            return res.status(500).json({
                status: 'fail',
                message: 'Object detection failed'
            });
        }

        try {
            // Assuming the Python script returns a JSON array of detected objects
            const detectedObjects = JSON.parse(stdout);

            // Send success response
            return res.status(200).json({
                status: 'success',
                detected_objects: detectedObjects
            });
        } catch (parseError) {
            console.error(`Parse Error: ${parseError.message}`);
            return res.status(500).json({
                status: 'fail',
                message: 'Error parsing detected objects'
            });
        }
    });
};
