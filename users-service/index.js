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
DB_NAME = 'users_db'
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


app.get('/users', async (req,res)=>{
const [rows] = await pool.query('SELECT id,name,email FROM users');
res.json(rows);
});


app.post('/users', async (req,res)=>{
const {name,email} = req.body;
if(!name || !email) return res.status(400).json({error:'name and email required'});
try{
const [result] = await pool.query('INSERT INTO users (name,email) VALUES (?,?)',[name,email]);
res.status(201).json({id: result.insertId, name, email});
}catch(err){
console.error(err);
res.status(500).json({error: 'db error'});
}
});


const port = 4001;
app.listen(port, ()=>console.log('users-service listening on', port));