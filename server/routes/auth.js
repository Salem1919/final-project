const express = require("express");
const router = express.Router();
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Salem@19",
  database: "ugcc_db",
});

db.connect((err) => {
  if (err) console.error("MySQL connection error:", err);
  else console.log("MySQL connected (auth)...");
});

const JWT_SECRET = "secret_key"; 


router.post("/register", async (req, res) => {
  const { full_name, email, password } = req.body;
  if (!full_name || !email || !password)
    return res.status(400).json({ msg: "Please fill in all fields" });

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, results) => {
      if (err) return res.status(500).json({ msg: "Database error" });
      if (results.length > 0) return res.status(400).json({ msg: "Email already registered" });

      const hashedPassword = await bcrypt.hash(password, 10);

      db.query(
        "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)",
        [full_name, email, hashedPassword],
        (err2) => {
          if (err2) return res.status(500).json({ msg: "Database insert error" });
          res.json({ msg: "Registration successful!" });
        }
      );
    }
  );
});


router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: "Please fill in all fields" });

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err) return res.status(500).json({ msg: "Database error" });
    if (results.length === 0) return res.status(400).json({ msg: "User not found" });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid password" });

    // JWT token
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "2h" });

    res.json({
      msg: "Login successful!",
      user: { id: user.id, full_name: user.full_name, email: user.email },
      token,
    });
  });
});

module.exports = router;
