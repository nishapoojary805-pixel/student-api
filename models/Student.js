const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNumber: { type: String, unique: true, required: true },
  email: { type: String, unique: true, required: true, match: /^\S+@\S+\.\S+$/ },
  marks: [{ subject: String, score: Number }],
  enrolledAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("Student", studentSchema);
