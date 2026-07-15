import { pool } from './database/connection.js';
import { showMainMenu } from './menus/main-menu.js';

async function main() {
    try {
        
    const result = await pool.query('SELECT NOW()');
    console.log('Connected to PostgreSQL successfully');
    console.log(result.rows[0]);
    await showMainMenu();
    
    } catch (error) {
        console.error('Database connection error:', error)
    }
};

main();