// backend/server.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// DB connection
const db = require("./db");

// Routes
const jobDrives = require("./routes/jobDrives");
const registerRoute = require("./routes/register");
const loginRoute = require("./routes/login");

app.use("/api/jobdrives", jobDrives);
app.use("/api/register", registerRoute);
app.use("/api/login", loginRoute);

// basic health check
app.get("/", (req, res) => res.send("Server OK"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
