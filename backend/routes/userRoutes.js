// visioniyam/backend/routes/userRoutes.js
const express = require("express");
const router = express.Router();

const authController = require("./../controllers/authController");

// User signup and login routes
router.post("/signup", authController.signup);
router.post("/login", authController.login);

// Update the create route to handle multiple images
router.post('/create', authController.upload.array('images', 15), authController.createPerson);

router.post('/forgetPassword', authController.forgetPassword);
router.patch('/resetPassword/:token', authController.resetPassword);

module.exports = router;
