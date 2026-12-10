const express = require("express");
const router = express.Router();

router.post("/register", (req, res) => {
    res.status(201).json({
        success: true,
        message: "Registration API is working"
    });
});

router.post("/login", (req, res) => {
    res.json({
        success: true,
        message: "Login API is working"
    });
});

module.exports = router;