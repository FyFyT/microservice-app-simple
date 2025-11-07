const express = require('express');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(bodyParser.json());


const {
DB_HOST = 'mysql',
DB_PORT = 3306,
DB_USER = 'root',
DB_PASSWORD = 'rootpass',
DB_NAME = 'products_db'
} = process.env;


let pool;
(async function initDB(){
pool = mysql.createPool({
host: DB_HOST,
port: DB_PORT,
user: DB_USER,
password: DB_PASSWORD,
database: DB_NAME,
waitForConnections: true,
connectionLimit: 10
});
})();


app.get('/products', async (req,res)=>{
const [rows] = await pool.query('SELECT id,name,price FROM products');
res.json(rows);
});


app.post('/products', async (req,res)=>{
const {name,price} = req.body;
if(!name || price==null) return res.status(400).json({error:'name and price required'});
try{
const [result] = await pool.query('INSERT INTO products (name,price) VALUES (?,?)',[name,price]);
res.status(201).json({id: result.insertId, name, price});
}catch(err){
console.error(err);
res.status(500).json({error: 'db error'});
}
});


const port = 4002;
app.listen(port, ()=>console.log('products-service listening on', port));