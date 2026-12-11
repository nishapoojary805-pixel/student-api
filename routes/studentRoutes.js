const express = require('express');
const router = express.Router();

const Student = require('../models/Student');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Apply authentication
router.use(authMiddleware);


// GET LOGGED-IN STUDENT PROFILE
router.get('/my', roleMiddleware('student'), async (req, res) => {
    try {
        // Find student linked to logged-in user
        const student = await Student.findOne({
            user: req.user.id
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student profile is not linked to your account.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student profile fetched successfully',
            data: student
        });

    } catch (error) {
        console.error('Student Profile Error:', error);

        res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
});


// GET ALL STUDENTS (FACULTY / ADMIN)
router.get('/', roleMiddleware('faculty', 'admin'), async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


module.exports = router;