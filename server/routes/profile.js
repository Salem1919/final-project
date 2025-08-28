const express = require("express");
const router = express.Router();
const mysql = require("mysql2");
const jwt = require("jsonwebtoken");


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Salem@19",
  database: "ugcc_db",
});

db.connect((err) => {
  if (err) console.error("MySQL connection error (profile):", err);
  else console.log("MySQL connected (profile)...");
});

const JWT_SECRET = "secret_key"; 


function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(403).json({ msg: "No token provided" });

  const token = authHeader.split(" ")[1]; // Bearer token
  if (!token) return res.status(403).json({ msg: "Token missing" });

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ msg: "Failed to authenticate token" });
    req.userId = decoded.id;
    next();
  });
}


router.get("/", verifyToken, (req, res) => {
  db.query(
    "SELECT id, full_name, email, created_at FROM users WHERE id = ?",
    [req.userId],
    (err, results) => {
      if (err) return res.status(500).json({ msg: "Database error" });
      if (results.length === 0) return res.status(404).json({ msg: "User not found" });
      res.json(results[0]);
    }
  );
});


router.put("/", verifyToken, (req, res) => {
  const { full_name, email } = req.body;
  if (!full_name || !email)
    return res.status(400).json({ msg: "Full name and email are required" });

  db.query(
    "UPDATE users SET full_name = ?, email = ? WHERE id = ?",
    [full_name, email, req.userId],
    (err) => {
      if (err) return res.status(500).json({ msg: "Database error" });
      res.json({ msg: "Profile updated successfully" });
    }
  );
});

module.exports = router;
