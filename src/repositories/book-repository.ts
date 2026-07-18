import { pool } from '../database/connection.js';
import type { Book } from '../models/book.js'; 

export class BookRepository {
    public async createBook (book: Book): Promise<void> {
        try {
        const query = `
        INSERT INTO books (
        title,
        isbn,
        publication_year,
        total_quantity,
        available_quantity,
        author_id,
        publisher_id
        ) VALUES ($1, $2, $3, $4, $5, $6, $7);
        `;
        const values = [
            book.title,
            book.isbn,
            book.publicationYear,
            book.totalQuantity,
            book.availableQuantity,
            book.authorId,
            book.publisherId
        ];
        await pool.query(query, values);           

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao cadastrar o livro:', error);
                throw error;
            }
            throw new Error ('Erro desconhecido ao cadastrar o livro.');
        }
    }
    public async listBooks (): Promise<Book[]> {
    try {
        const query = `
        SELECT 
        id,
        title,
        isbn,
        publication_year AS "publicationYear",
        total_quantity AS "totalQuantity",
        available_quantity AS "availableQuantity",
        author_id AS "authorId",
        publisher_id AS "publisherId",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM books 
        ORDER BY title;
        `;
        const result = await pool.query(query);
        return result.rows as Book[];


    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao listar os livros:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao listar os livros.');
    }
}

    public async findBookById (id: number): Promise<Book | null> {
    try {
        const query = `
        SELECT 
        id,
        title,
        isbn,
        publication_year AS "publicationYear",
        total_quantity AS "totalQuantity",
        available_quantity AS "availableQuantity",
        author_id AS "authorId",
        publisher_id AS "publisherId",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM books 
        WHERE id = $1;
        `;
        const result = await pool.query(query, [id]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows[0] as Book;

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao localizar o livro pelo ID:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar o livro.');
    }
}
    public async findBookByIsbn (isbn: string): Promise<Book | null> {
    try {
        const query = `
        SELECT 
        id,
        title,
        isbn,
        publication_year AS "publicationYear",
        total_quantity AS "totalQuantity",
        available_quantity AS "availableQuantity",
        author_id AS "authorId",
        publisher_id AS "publisherId",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM books 
        WHERE isbn = $1;
        `;
        const result = await pool.query(query, [isbn]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows[0] as Book;

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao localizar o livro pelo ISBN:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar o livro.');
    }
}

    public async findBooksByAuthorId(authorId: number): Promise<Book[]> {
        try {
        const query = `
        SELECT 
        id,
        title,
        isbn,
        publication_year AS "publicationYear",
        total_quantity AS "totalQuantity",
        available_quantity AS "availableQuantity",
        author_id AS "authorId",
        publisher_id AS "publisherId",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM books 
        WHERE author_id = $1;
        `;
        const result = await pool.query(query, [authorId]);
        
        return result.rows as Book[];

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao localizar livros pelo ID do autor:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar os livros do autor.');
    }
        
    }
    public async findBooksByPublisherId(publisherId: number): Promise<Book[]> {
        try {
        const query = `
        SELECT 
        id,
        title,
        isbn,
        publication_year AS "publicationYear",
        total_quantity AS "totalQuantity",
        available_quantity AS "availableQuantity",
        author_id AS "authorId",
        publisher_id AS "publisherId",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM books 
        WHERE publisher_id = $1;
        `;
        const result = await pool.query(query, [publisherId]);
        
        return result.rows as Book[];

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao localizar livros pelo ID da editora:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar os livros da editora.');
    }   
    }

    public async decreaseAvailableQuantity(
        bookId: number
    ): Promise<void> {
        try {

            const query = `
                UPDATE books
                SET
                    available_quantity = available_quantity - 1,
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = $1;
            `;

            await pool.query(query, [bookId]);

        } catch (error) {

            if (error instanceof Error) {
                console.error(
                    'Erro ao reduzir a quantidade disponível do livro:',
                    error
                );
                throw error;
            }

            throw new Error(
                'Erro desconhecido ao reduzir a quantidade disponível do livro.'
            );
        }
    }
    public async increaseAvailableQuantity(
    bookId: number
): Promise<void> {
    try {

        const query = `
            UPDATE books
            SET
                available_quantity = available_quantity + 1,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $1;
        `;

        await pool.query(query, [bookId]);

    } catch (error) {

        if (error instanceof Error) {
            console.error(
                'Erro ao aumentar a quantidade disponível do livro:',
                error
            );
            throw error;
        }

        throw new Error(
            'Erro desconhecido ao aumentar a quantidade disponível do livro.'
        );
    }
}
    public async updateBook (book: Book): Promise<void> {
    try {
        const query = `
        UPDATE books 
        SET  
        title= $1,
        isbn = $2,
        publication_year = $3,
        total_quantity = $4,
        available_quantity = $5,
        author_id = $6,
        publisher_id = $7,
        updated_at = CURRENT_TIMESTAMP  
        WHERE id = $8;
        `;
        const values = [
            book.title,
            book.isbn,
            book.publicationYear,
            book.totalQuantity,
            book.availableQuantity,
            book.authorId,
            book.publisherId,
            book.id
        ];
        await pool.query(query, values);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao atualizar o livro:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao atualizar o livro.');
    }
}
    public async deleteBook (id: number): Promise<void> {
    try {
        const query = `
        DELETE FROM books 
        WHERE id = $1;
        `;
        await pool.query(query, [id]);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao remover o livro:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao remover o livro.');
    }
}
}