const express = require("express");
const router = express.Router();
const multerController = require("./../controllers/pythonController"); // Make sure this path is correct

// Route to run the Python script
router.post('/run-scripts', multerController.runPythonScript); // Ensure runPythonScript is defined in multerController

module.exports = router;
