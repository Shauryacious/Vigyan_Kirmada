const express = require("express");
const router = express.Router();

const multerController = require("./../controllers/multerController");

// Route to handle image upload and YOLO detection
router.post('/create', multerController.upload.single('image'), multerController.detectObjects);

module.exports = router;
