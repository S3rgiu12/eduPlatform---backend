import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error('❌ Eroare la conectarea cu baza de date:', err);
  } else {
    console.log('✅ Conectat la baza de date MySQL (eduplatform)');
  }
});

export default db;
