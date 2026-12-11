
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        rollNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        department: {
            type: String,
            default: 'CSE'
        },

        semester: {
            type: Number,
            default: 1
        },

        section: {
            type: String,
            default: 'A'
        },

        marks: {
            type: [Number],
            default: []
        },

        attendance: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },

        enrolledAt: {
            type: Date,
            default: Date.now
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Student', studentSchema);
