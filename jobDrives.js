const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all job drives
router.get("/", (req, res) => {
  const sql = "SELECT * FROM job_drives ORDER BY date DESC";
  db.query(sql, (err, results) => {
    if (err) return res.json({ success: false, error: err });
    res.json(results);
  });
});

// POST new job drive
router.post("/", (req, res) => {
  const { company, role, eligibility, date } = req.body;

  const sql = "INSERT INTO job_drives (company, role, eligibility, date) VALUES (?, ?, ?, ?)";
  db.query(sql, [company, role, eligibility, date], (err, result) => {
    if (err) return res.json({ success: false, error: err });
    res.json({ success: true, id: result.insertId });
  });
});

// DELETE a drive
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM job_drives WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.json({ success: false, error: err });
    res.json({ success: true });
  });
});

module.exports = router;
