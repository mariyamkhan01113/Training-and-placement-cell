const express = require("express");
const router = express.Router();
const db = require("./db");

// Add new job drive
router.post("/add", (req, res) => {
    const { company, role, eligibility, drive_date } = req.body;

    const sql = `INSERT INTO drives (company, role, eligibility, drive_date)
                 VALUES (?, ?, ?, ?)`;

    db.query(sql, [company, role, eligibility, drive_date], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Drive posted successfully!" });
    });
});

// Get all drives
router.get("/", (req, res) => {
    db.query("SELECT * FROM drives", (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json(result);
    });
});

// Update a drive
router.put("/update/:id", (req, res) => {
    const id = req.params.id;
    const { company, role, eligibility, drive_date } = req.body;

    const sql = `UPDATE drives 
                 SET company=?, role=?, eligibility=?, drive_date=? 
                 WHERE id=?`;

    db.query(sql, [company, role, eligibility, drive_date, id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Drive updated successfully!" });
    });
});

// Delete a drive
router.delete("/delete/:id", (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM drives WHERE id=?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Drive deleted successfully!" });
    });
});

module.exports = router;
