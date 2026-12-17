// const mysql = require('mysql2/promise');
// const express = require('express');
// const pool = mysql.createPool({
//   host: 'localhost',
//   user: 'root',
//   password: 'root',
//   database: 'retail_store',
// });

// const app = express();
// app.use(express.json());


// // 1) Database + Tables
// async function setup() {
//   const conn = await mysql.createConnection({ host: 'localhost', user: 'root', password: 'root' });
//   await conn.query('CREATE DATABASE IF NOT EXISTS retail_store');
//   await conn.end();

//   await pool.query(`CREATE TABLE IF NOT EXISTS Suppliers (
//     SupplierID INT AUTO_INCREMENT PRIMARY KEY,
//     SupplierName VARCHAR(100),
//     ContactNumber VARCHAR(20))`);

//   await pool.query(`CREATE TABLE IF NOT EXISTS Products (
//     ProductID INT AUTO_INCREMENT PRIMARY KEY,
//     ProductName VARCHAR(100),
//     Price DECIMAL(10,2),
//     StockQuantity INT,
//     SupplierID INT,
//     FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID) ON DELETE SET NULL)`);

//   await pool.query(`CREATE TABLE IF NOT EXISTS Sales (
//     SaleID INT AUTO_INCREMENT PRIMARY KEY,
//     ProductID INT,
//     QuantitySold INT,
//     SaleDate DATE,
//     FOREIGN KEY (ProductID) REFERENCES Products(ProductID) ON DELETE CASCADE)`);
// }


// // 2) Products
// app.post('/products', async (req, res) => {
//   const { ProductName, Price, StockQuantity, SupplierID } = req.body;
//   await pool.query('INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
//     [ProductName, Price, StockQuantity, SupplierID]);
//   res.json({ message: 'Product created' });
// });

// app.get('/products', async (req, res) => {
//   const [rows] = await pool.query('SELECT * FROM Products');
//   res.json(rows);
// });

// app.get('/products/:id', async (req, res) => {
//   const [rows] = await pool.query('SELECT * FROM Products WHERE ProductID = ?', [req.params.id]);
//   res.json(rows[0]);
// });

// app.put('/products/:id', async (req, res) => {
//   const { ProductName, Price, StockQuantity, SupplierID } = req.body;
//   await pool.query('UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?',
//     [ProductName, Price, StockQuantity, SupplierID, req.params.id]);
//   res.json({ message: 'Product updated' });
// });

// app.delete('/products/:id', async (req, res) => {
//   await pool.query('DELETE FROM Products WHERE ProductID = ?', [req.params.id]);
//   res.json({ message: 'Product deleted' });
// });


// // 3) Suppliers
// app.post('/suppliers', async (req, res) => {
//   const { SupplierName, ContactNumber } = req.body;
//   await pool.query('INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)', [SupplierName, ContactNumber]);
//   res.json({ message: 'Supplier created' });
// });

// app.get('/suppliers', async (req, res) => {
//   const [rows] = await pool.query('SELECT * FROM Suppliers');
//   res.json(rows);
// });

// app.put('/suppliers/:id', async (req, res) => {
//   const { SupplierName, ContactNumber } = req.body;
//   await pool.query('UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?',
//     [SupplierName, ContactNumber, req.params.id]);
//   res.json({ message: 'Supplier updated' });
// });

// app.delete('/suppliers/:id', async (req, res) => {
//   await pool.query('DELETE FROM Suppliers WHERE SupplierID = ?', [req.params.id]);
//   res.json({ message: 'Supplier deleted' });
// });


// // 4) Sales
// app.post('/sales', async (req, res) => {
//   const { ProductID, QuantitySold, SaleDate } = req.body;
//   await pool.query('INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)', [ProductID, QuantitySold, SaleDate]);
//   res.json({ message: 'Sale recorded' });
// });

// app.get('/sales', async (req, res) => {
//   const [rows] = await pool.query('SELECT * FROM Sales');
//   res.json(rows);
// });

// app.get('/sales/product/:id', async (req, res) => {
//   const [rows] = await pool.query('SELECT * FROM Sales WHERE ProductID = ?', [req.params.id]);
//   res.json(rows);
// });


// // 5) Modifications
// app.post('/add-category', async (req, res) => {
//   await pool.query('ALTER TABLE Products ADD COLUMN Category VARCHAR(50)');
//   res.json({ message: 'Category added' });
// });

// app.post('/remove-category', async (req, res) => {
//   await pool.query('ALTER TABLE Products DROP COLUMN Category');
//   res.json({ message: 'Category removed' });
// });

// app.post('/change-contact', async (req, res) => {
//   await pool.query('ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)');
//   res.json({ message: 'ContactNumber changed' });
// });

// app.post('/productname-not-null', async (req, res) => {
//   await pool.query('ALTER TABLE Products MODIFY ProductName VARCHAR(100) NOT NULL');
//   res.json({ message: 'ProductName is NOT NULL' });
// });


// // 6) Insert data
// app.post('/seed', async (req, res) => {
//   const [supplier] = await pool.query('INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
//     ['FreshFoods', '01001234567']);
//   const id = supplier.insertId;

//   const [milk] = await pool.query('INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
//     ['Milk', 15.00, 50, id]);
//   await pool.query('INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
//     ['Bread', 10.00, 30, id]);
//   await pool.query('INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
//     ['Eggs', 20.00, 40, id]);

//   await pool.query('INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)',
//     [milk.insertId, 2, '2025-05-20']);

//   res.json({ message: 'Data inserted' });
// });


// // 7) Bread price = 25
// app.put('/bread-price', async (req, res) => {
//   await pool.query('UPDATE Products SET Price = ? WHERE ProductName = ?', [25.00, 'Bread']);
//   res.json({ message: 'Bread price updated' });
// });


// // 8) Delete Eggs
// app.delete('/eggs', async (req, res) => {
//   await pool.query('DELETE FROM Products WHERE ProductName = ?', ['Eggs']);
//   res.json({ message: 'Eggs deleted' });
// });


// // 9) Total sold per product
// app.get('/total-sold', async (req, res) => {
//   const [rows] = await pool.query(`SELECT p.ProductName, SUM(s.QuantitySold) AS TotalSold
//     FROM Products p LEFT JOIN Sales s ON p.ProductID = s.ProductID
//     GROUP BY p.ProductID, p.ProductName`);
//   res.json(rows);
// });


// // 10) Highest stock
// app.get('/highest-stock', async (req, res) => {
//   const [rows] = await pool.query('SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1');
//   res.json(rows);
// });


// // 11) Suppliers starting with F
// app.get('/suppliers-f', async (req, res) => {
//   const [rows] = await pool.query('SELECT * FROM Suppliers WHERE SupplierName LIKE ?', ['F%']);
//   res.json(rows);
// });


// // 12) Never sold products
// app.get('/never-sold', async (req, res) => {
//   const [rows] = await pool.query(`SELECT p.* FROM Products p
//     LEFT JOIN Sales s ON p.ProductID = s.ProductID
//     WHERE s.SaleID IS NULL`);
//   res.json(rows);
// });


// // 13) Sales with product name
// app.get('/sales-report', async (req, res) => {
//   const [rows] = await pool.query(`SELECT p.ProductName, s.QuantitySold, s.SaleDate
//     FROM Sales s JOIN Products p ON s.ProductID = p.ProductID`);
//   res.json(rows);
// });


// // 14) Create user + grant
// app.post('/create-user', async (req, res) => {
//   await pool.query('CREATE USER IF NOT EXISTS ?@? IDENTIFIED BY ?', ['store_manager', 'localhost', '123456']);
//   await pool.query('GRANT SELECT, INSERT, UPDATE ON retail_store.* TO ?@?', ['store_manager', 'localhost']);
//   res.json({ message: 'User created' });
// });


// // 15) Revoke UPDATE
// app.post('/revoke-update', async (req, res) => {
//   await pool.query('REVOKE UPDATE ON retail_store.* FROM ?@?', ['store_manager', 'localhost']);
//   res.json({ message: 'UPDATE revoked' });
// });


// // 16) Grant DELETE on Sales
// app.post('/grant-delete', async (req, res) => {
//   await pool.query('GRANT DELETE ON retail_store.Sales TO ?@?', ['store_manager', 'localhost']);
//   res.json({ message: 'DELETE granted on Sales' });
// });


// setup().then(() => app.listen(3000, () => console.log('Server running on port 3000')));