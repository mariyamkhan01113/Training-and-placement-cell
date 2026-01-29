// backend/routes/login.js
const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM users WHERE email = ? LIMIT 1";
  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ success:false, error: err.message });
    const user = results[0];
    if (!user) return res.json({ success:false, message: "User not found" });

    // NOTE: if you use bcrypt, compare hash here. For now compare plain text (not secure)
    if (user.password !== password) return res.json({ success:false, message: "Invalid credentials" });

    // success — remove password from response
    delete user.password;
    res.json({ success:true, user });
  });
});

module.exports = router;
