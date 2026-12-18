// const mysql = require('mysql2/promise');
// const express = require('express');
// const pool = mysql.createPool({
//   host: 'localhost',
//   user: 'root',
//   password: 'root',          
//   database: 'retail_store',
// });

// module.exports = pool;

// const app = express();
// app.use(express.json());


// app.get('/products', async (req, res) => {
//   try {
//     const [rows] = await pool.query('SELECT * FROM Products');
//     res.json(rows);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.listen(3000, () => console.log('Server running on port 3000'));

console.log(typeof [])