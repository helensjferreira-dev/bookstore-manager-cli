// Connection import
import { pool } from '../database/connection.js';
// Model import
import type { Loan } from '../models/loan.js';


export class ReportRepository {

    public async listLibraryInventory(): Promise<any[]> {
    try {

        const query = `
            SELECT
                title,
                total_quantity AS "totalQuantity",
                available_quantity AS "availableQuantity",
                (total_quantity - available_quantity) AS "borrowedQuantity"
            FROM books
            ORDER BY title;
        `;

        const result = await pool.query(query);

        return result.rows;

    } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing library inventory.', error);
                    throw error;
                }
                throw new Error ('Unknown error while listing library inventory.');
    }
}
    public async listActiveLoans (): Promise<any[]> {
            try {
                const query = `
                SELECT 
                l.id AS "loanId", b.title AS "bookTitle", 
                c.name AS "clientName", 
                l.due_date AS "dueDate", 
                l.status AS "status" 
                FROM loans l
                INNER JOIN books b
                ON b.id = l.book_id
                INNER JOIN clients c
                ON c.id = l.client_id
                WHERE l.status = 'ACTIVE'
                ORDER BY l.due_date;
                `
                const result = await pool.query(query);
                return result.rows;
    
            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing active loans.', error);
                    throw error;
                }
                throw new Error ('Unknown error while listing active loans.');
            }

    }
    public async listAvailableBooks(): Promise<any[]> {
    try {

        const query = `
            SELECT
                title,
                available_quantity AS "availableQuantity",
                total_quantity AS "totalQuantity"
            FROM books
            WHERE available_quantity > 0
            ORDER BY title;
        `;

        const result = await pool.query(query);

        return result.rows;

    } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing available books.', error);
                    throw error;
                }
                throw new Error ('Unknown error while listing available books.');
    }
}
    public async listOverdueLoans (): Promise<any[]> {
            try {
                const query = `
                SELECT 
                l.id AS "loanId", 
                c.name AS "clientName", 
                b.title AS "bookTitle",
                l.due_date AS "dueDate" 
                FROM loans l
                INNER JOIN books b
                ON b.id = l.book_id
                INNER JOIN clients c
                ON c.id = l.client_id
                WHERE l.due_date < CURRENT_DATE
                AND l.status = 'ACTIVE' 
                ORDER BY l.due_date;
                `
                const result = await pool.query(query);
                return result.rows;
    
            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing overdue loans.', error);
                    throw error;
                }
                throw new Error ('Unknown error while listing overdue loans.');
            }
    }

    public async listBooksByAuthor (): Promise<any[]> {
            try {
                const query = `
                SELECT 
                a.name AS "authorName", 
                b.title AS "bookTitle"
                FROM books b
                INNER JOIN authors a
                ON a.id = b.author_id
                ORDER BY a.name, b.title;
                `
                const result = await pool.query(query);
                return result.rows;
    
            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing author books.', error);
                    throw error;
                }
                throw new Error ('Unknown error while listing author books.');
            }
    }
    public async listBooksByCategory (): Promise<any[]> {
        try {
            const query = `
            SELECT 
            c.name AS "categoryName", 
            b.title AS "bookTitle"
            FROM book_categories bc
            INNER JOIN categories c
            ON c.id = bc.category_id
            INNER JOIN books b
            ON b.id = bc.book_id
            ORDER BY c.name, b.title;
            `
            const result = await pool.query(query);
            return result.rows;

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error listing books by category.', error);
                throw error;
            }
            throw new Error ('Unknown error while listing books by category.');
        }

}
    public async listClientsWithActiveLoans(): Promise<any[]> {
    try {

        const query = `
            SELECT
                c.name AS "clientName",
                COUNT(l.id) AS "activeLoans"
            FROM clients c
            INNER JOIN loans l
                ON l.client_id = c.id
            WHERE l.status = 'ACTIVE'
            GROUP BY c.id, c.name
            ORDER BY COUNT(l.id) DESC;
        `;

        const result = await pool.query(query);

        return result.rows;

    } catch (error) {

        if (error instanceof Error) {
            console.error(
                'Error listing clients with active loans.',
                error
            );
            throw error;
        }

        throw new Error(
            'Unknown error while listing clients with active loans.'
        );
    }
}

    public async listCurrentBorrowedBooks(): Promise<any[]> {
    try {

        const query = `
            SELECT
                b.title AS "bookTitle",
                c.name AS "clientName",
                l.due_date AS "dueDate"
            FROM loans l
            INNER JOIN books b
                ON l.book_id = b.id
            INNER JOIN clients c
            ON c.id = l.client_id
            WHERE l.status = 'ACTIVE' 
            ORDER BY b.title;
        `;

        const result = await pool.query(query);

        return result.rows;

    } catch (error) {

        if (error instanceof Error) {
            console.error(
                'Error listing active borrowed books.',
                error
            );
            throw error;
        }

        throw new Error(
            'Unknown error while listing active borrowed books.'
        );
    }
}

    public async listMostBorrowedBooks(): Promise<any[]> {
    try {

        const query = `
            SELECT
                b.title AS "bookTitle",
                COUNT(l.id) AS "totalLoans"
            FROM books b
            INNER JOIN loans l
                ON l.book_id = b.id
            GROUP BY b.id, b.title
            ORDER BY COUNT(l.id) DESC;
        `;

        const result = await pool.query(query);

        return result.rows;

    } catch (error) {

        if (error instanceof Error) {
            console.error(
                'Error listing most borrowed books.',
                error
            );
            throw error;
        }

        throw new Error(
            'Unknown error while listing most borrowed books.'
        );
    }
}
    public async listBooksByPublisher (): Promise<any[]> {
            try {
                const query = `
                SELECT 
                p.name AS "publisherName", 
                b.title AS "bookTitle"
                FROM books b
                INNER JOIN publishers p
                ON p.id = b.publisher_id
                ORDER BY p.name, b.title;
                `
                const result = await pool.query(query);
                return result.rows;
    
            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing books by publisher.', error);
                    throw error;
                }
                throw new Error ('Unknown error while listing books by publisher.');
            }

    }
}