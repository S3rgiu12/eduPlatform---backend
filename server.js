import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mysql from "mysql2";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("❌ Eroare la conectarea cu baza de date:", err);
  } else {
    console.log("✅ Conectat la baza de date MySQL");
  }
});

// === LOGIN ROUTE ===
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ success: false, message: "Date incomplete" });

  const query = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(query, [email, password], (err, results) => {
    if (err) {
      console.error("❌ Eroare MySQL:", err);
      return res.status(500).json({ success: false, message: "Eroare server" });
    }

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: "Email sau parolă incorectă" });
    }

    const user = results[0];
    res.json({
      success: true,
      name: user.name,
      grade: user.grade,
      message: "Autentificare reușită!",
    });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server pornit pe portul ${PORT}`));

