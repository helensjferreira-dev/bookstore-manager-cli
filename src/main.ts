import { pool } from './database/connection.js';

async function main() {
    try {
        
    const result = await pool.query('SELECT NOW()');
    console.log('Connected to PostgreSQL successfully');
    console.log(result.rows[0]);
    } catch (error) {
        console.error('Database connection error:', error)
    }
};

main();