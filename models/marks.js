
const mongoose = require('mongoose');

const marksSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Student',
            required: true
        },

        subject: {
            type: String,
            required: true,
            trim: true
        },

        examType: {
            type: String,
            enum: ['Internal 1', 'Internal 2', 'Assignment', 'Semester'],
            required: true
        },

        totalMarks: {
            type: Number,
            required: true,
            min: 1
        },

        obtainedMarks: {
            type: Number,
            required: true,
            min: 0
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true
    }
);

marksSchema.pre('validate', function () {
    if (this.obtainedMarks > this.totalMarks) {
        this.invalidate(
            'obtainedMarks',
            'Obtained marks cannot exceed total marks.'
        );
    }
});

module.exports = mongoose.model('Marks', marksSchema);
