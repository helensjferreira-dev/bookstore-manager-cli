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
                console.error('Erro ao cadastrar o empréstimo:', error);
                throw error;
            }
            throw new Error ('Erro desconhecido ao cadastrar o empréstimo.');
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
            console.error('Erro ao listar os empréstimos:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao listar os empréstimos.');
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
            console.error('Erro ao localizar o empréstimo pelo ID:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar o empréstimo.');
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
            console.error('Erro ao localizar empréstimos pelo ID do cliente:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar os empréstimos do cliente.');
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
            console.error('Erro ao localizar empréstimos ativos do cliente:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar os empréstimos ativos do cliente.');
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
            console.error('Erro ao localizar empréstimos ativos do livro:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar os empréstimos ativos do livro.');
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
            console.error('Erro ao registrar a devolução do empréstimo:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao registrar a devolução do empréstimo.');
    }
}
}