const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ← غيري الـ password لكلمة السر بتاعتك
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '12345678',
  database: 'shop_db' ,
  charset: 'utf8mb4'  ,
});

db.connect((err) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err.message);
  } else {
    console.log('✅ Connected to MySQL!');
  }
});

// جيبي كل المنتجات
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// تحققي من الكوبون
app.post('/check-coupon', (req, res) => {
  const { code } = req.body;
  db.query(
    'SELECT * FROM coupons WHERE code = ?',
    [code.toUpperCase()],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.length > 0) {
        res.json({ valid: true, discount: results[0].discount });
      } else {
        res.json({ valid: false });
      }
    }
  );
});

app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));
