const router = require("express").Router();
const { body, validationResult } = require("express-validator");
const Student = require("../models/Student");

const rules = [
  body("name").notEmpty(),
  body("rollNumber").notEmpty(),
  body("email").isEmail()
];

const handle = (fn) => async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: "Invalid input", errors: errors.array() });
    }
    await fn(req, res);
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const send = (res, student) => student
  ? res.json({ success: true, data: student })
  : res.status(404).json({ success: false, message: "Student not found" });

const options = { returnDocument: "after", runValidators: true };

router.get("/", handle(async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.max(parseInt(req.query.limit) || 10, 1);
  const search = String(req.query.search || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const filter = search ? { name: new RegExp(search, "i") } : {};
  const sort = req.query.sort === "marks" ? { "marks.score": -1 } : { enrolledAt: -1 };
  const total = await Student.countDocuments(filter);
  const data = await Student.find(filter).sort(sort).skip((page - 1) * limit).limit(limit);
  res.json({ success: true, data, total, page, limit, totalPages: Math.ceil(total / limit) });
}));

router.get("/:id", handle(async (req, res) => send(res, await Student.findById(req.params.id))));

router.post("/", rules, handle(async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json({ success: true, data: student });
}));

router.put("/:id", rules, handle(async (req, res) =>
  send(res, await Student.findOneAndReplace({ _id: req.params.id }, req.body, options))));

router.patch("/:id", handle(async (req, res) =>
  send(res, await Student.findByIdAndUpdate(req.params.id, req.body, options))));

router.delete("/:id", handle(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return send(res, null);
  res.status(204).end();
}));

module.exports = router;