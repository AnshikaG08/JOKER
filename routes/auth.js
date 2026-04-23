const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");
const auth = require("../middleware/auth");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password, course } = req.body;

  let user = await Student.findOne({ email });
  if (user) return res.status(400).json({ msg: "Email exists" });

  const hashed = await bcrypt.hash(password, 10);

  user = new Student({ name, email, password: hashed, course });
  await user.save();

  res.json({ msg: "Registered" });
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await Student.findOne({ email });
  if (!user) return res.status(400).json({ msg: "Invalid" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Invalid" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token });
});

// UPDATE PASSWORD
router.put("/update-password", auth, async (req, res) => {
  const { oldPass, newPass } = req.body;

  const user = await Student.findById(req.user);

  const isMatch = await bcrypt.compare(oldPass, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

  user.password = await bcrypt.hash(newPass, 10);
  await user.save();

  res.json({ msg: "Password updated" });
});

// UPDATE COURSE
router.put("/update-course", auth, async (req, res) => {
  const { course } = req.body;

  await Student.findByIdAndUpdate(req.user, { course });

  res.json({ msg: "Course updated" });
});

module.exports = router;