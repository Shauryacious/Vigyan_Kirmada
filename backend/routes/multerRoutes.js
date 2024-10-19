// visiniyam/backend/routes/multerRoutes.js
const express = require("express");
const multerController = require("./../controllers/multerController");
const multer = require("multer");

const router = express.Router();

const upload = multer({
    dest: 'uploads/' // Directory where uploaded files will be stored
});

router.post('/create', upload.single('image'), multerController.detectObjects);

module.exports = router;
