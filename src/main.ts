import { pool } from './database/connection.js';
import { showMainMenu } from './menus/main-menu.js';

async function main() {
    try {

    await showMainMenu();

    } catch (error) {
        console.error('Application error:', error);
    }
};

main();