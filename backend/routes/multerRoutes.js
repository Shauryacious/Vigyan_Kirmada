// visioniyam/backend/routes/multerRoutes.js
const express = require("express");
const router = express.Router();

const multerController = require("./../controllers/multerController");

// Update the create route to handle multiple images
router.post('/create', multerController.upload.array('images', 15), multerController.createPerson);

module.exports = router;
