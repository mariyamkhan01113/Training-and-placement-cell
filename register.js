// backend/routes/register.js
const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { name, email, password, branch } = req.body;
  if (!name || !email || !password) return res.status(400).json({ success: false, message: "Missing fields" });

  const sql = "INSERT INTO users (name, email, password, branch) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, password, branch], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") return res.status(400).json({ success:false, message:"Email already registered" });
      return res.status(500).json({ success:false, error: err.message });
    }
    res.json({ success: true, id: result.insertId });
  });
});

module.exports = router;
