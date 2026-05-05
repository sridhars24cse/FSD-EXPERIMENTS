const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static('public'));

// Configure PostgreSQL connection
// UPDATE THESE CREDENTIALS to match your local PostgreSQL setup!
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'employee_db',
    password: 'sri2102006', 
    port: 5432,
});

// Initialize database table automatically
async function initDB() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS employees (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                position VARCHAR(100) NOT NULL,
                salary NUMERIC(10, 2) NOT NULL
            );
        `);
        console.log('✅ PostgreSQL database and "employees" table are ready.');
    } catch (err) {
        console.error('❌ Database Initialization Error (Make sure PostgreSQL is running and credentials are correct):', err.message);
    }
}
initDB();

// 1. CREATE an Employee (POST)
app.post('/api/employees', async (req, res) => {
    try {
        const { name, position, salary } = req.body;
        const result = await pool.query(
            'INSERT INTO employees (name, position, salary) VALUES ($1, $2, $3) RETURNING *',
            [name, position, salary]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. READ All Employees (GET)
app.get('/api/employees', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM employees ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. UPDATE an Employee (PUT)
app.put('/api/employees/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, position, salary } = req.body;
        const result = await pool.query(
            'UPDATE employees SET name = $1, position = $2, salary = $3 WHERE id = $4 RETURNING *',
            [name, position, salary, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Employee not found' });
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. DELETE an Employee (DELETE)
app.delete('/api/employees/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('DELETE FROM employees WHERE id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Employee not found' });
        res.json({ message: 'Employee deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
