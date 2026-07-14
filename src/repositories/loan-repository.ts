import { pool } from '../database/connection.js';
import { LoanStatus, type Loan } from '../models/loan.js'; 

export class LoanRepository {
    public async createLoan (loan: Loan): Promise<void> {
        try {
        const query = `
        INSERT INTO loans (
        book_id,
        client_id,
        due_date,
        return_date,
        status
        ) VALUES ($1, $2, $3, $4, $5);
        `;
        const values = [
            loan.bookId,
            loan.clientId,
            loan.dueDate,
            loan.returnDate,
            loan.status
        ];
        await pool.query(query, values);           

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error creating loan:', error);
                throw error;
            }
            throw new Error ('Uknown error while creating loan.');
        }
    }
    public async listLoans (): Promise<Loan[]> {
    try {
        const query = `
        SELECT 
        id,
        book_id AS "bookId",
        client_id AS "clientId",
        due_date AS "dueDate",
        return_date AS "returnDate",
        status, 
        created_at AS "createdAt",
        updated_at AS "updatedAt"
        FROM loans 
        ORDER BY id;
        `;
        const result = await pool.query(query);
        return result.rows as Loan[];


    } catch (error) {
        if (error instanceof Error) {
            console.error('Error listing loans:', error);
            throw error;
        }
        throw new Error ('Uknown error while listing loans.');
    }
}

    public async findLoanById (id: number): Promise<Loan | null> {
    try {
        const query = `
        SELECT 
        id,
        book_id AS "bookId",
        client_id AS "clientId",
        due_date AS "dueDate",
        return_date AS "returnDate",
        status, 
        created_at AS "createdAt",
        updated_at AS "updatedAt"
        FROM loans 
        WHERE id = $1;
        `;
        const result = await pool.query(query, [id]);
        if (result.rows.length === 0) {
                    return null;
                }
        return result.rows[0] as Loan;

        } catch (error) {
        if (error instanceof Error) {
            console.error('Error finding loan by id:', error);
            throw error;
        }
        throw new Error ('Uknown error while finding loan.');
    }
}
    public async findLoanByClientId (clientId: number): Promise<Loan[]> {
    try {
        const query = `
        SELECT 
        id,
        book_id AS "bookId",
        client_id AS "clientId",
        due_date AS "dueDate",
        return_date AS "returnDate",
        status, 
        created_at AS "createdAt",
        updated_at AS "updatedAt"
        FROM loans 
        WHERE client_id = $1;
        `;
        const result = await pool.query(query, [clientId]);
        return result.rows as Loan[];

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error finding loan by client id:', error);
            throw error;
        }
        throw new Error ('Uknown error while finding loan.');
    }
}

    public async findActiveLoansByClientId (clientId: number): Promise<Loan[]> {
    try {
        const query = `
        SELECT 
        id,
        book_id AS "bookId",
        client_id AS "clientId",
        due_date AS "dueDate",
        return_date AS "returnDate",
        status, 
        created_at AS "createdAt",
        updated_at AS "updatedAt"
        FROM loans 
        WHERE client_id = $1 AND status = 'ACTIVE';
        `;
        const result = await pool.query(query, [clientId]);
        return result.rows as Loan[];

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error finding loan by client id:', error);
            throw error;
        }
        throw new Error ('Uknown error while finding loan.');
    }
}

    public async findActiveLoansByBookId (bookId: number): Promise<Loan[]> {
    try {
        const query = `
        SELECT 
        id,
        book_id AS "bookId",
        client_id AS "clientId",
        due_date AS "dueDate",
        return_date AS "returnDate",
        status, 
        created_at AS "createdAt",
        updated_at AS "updatedAt"
        FROM loans 
        WHERE book_id = $1 AND status = 'ACTIVE';
        `;
        const result = await pool.query(query, [bookId]);
        return result.rows as Loan[];

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error finding loan by book id:', error);
            throw error;
        }
        throw new Error ('Uknown error while finding loan.');
    }
}
    public async returnLoan (loanId: number, returnDate: Date): Promise<void> {
    try {
        const query = `
        UPDATE loans 
        SET  
        return_date = $1,
        status = $2,
        updated_at = CURRENT_TIMESTAMP  
        WHERE id = $3;
        `;
        const values = [
            returnDate,
            LoanStatus.RETURNED,
            loanId
        ];
        await pool.query(query, values);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error updating loan:', error);
            throw error;
        }
        throw new Error ('Uknown error while updating loan.');
    }
}
    public async deleteLoan (id: number): Promise<void> {
    try {
        const query = `
        DELETE FROM loans 
        WHERE id = $1;
        `;
        await pool.query(query, [id]);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error deleting loan:', error);
            throw error;
        }
        throw new Error ('Uknown error while deleting loan.');
    }
}
}