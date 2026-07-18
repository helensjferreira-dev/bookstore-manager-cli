// Connection import
import { pool } from '../database/connection.js';
// Model import
import type { Author } from '../models/author.js';

export class AuthorRepository {
    public async createAuthor (author: Author): Promise<void> {
        try {
            const query = `
            INSERT INTO authors (
            name, nationality, biography
            ) 
            VALUES ($1, $2, $3)
            `;
            const values = [
                author.name,
                author.nationality,
                author.biography
            ];
            await pool.query(query, values);
            
        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao cadastrar o autor:', error);
                throw error;
            }
            throw new Error ('Erro desconhecido ao cadastrar o autor.');
        }
  
        }

    public async listAuthors(): Promise<Author[]> {
        try {
            const query = `
            SELECT 
            id,
            name,
            nationality, 
            biography, 
            created_at AS "createdAt",
            updated_at AS "updatedAt"
            FROM authors ORDER BY name;
            `
            const result = await pool.query(query);

            return result.rows as Author[];

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao listar os autores:', error);
                throw error;
            }
            throw new Error ('Erro desconhecido ao listar os autores.');
        }
    }
    public async findAuthorById(id: number): Promise<Author | null> {
        try {
            const query = `
            SELECT 
            id, 
            name,
            nationality,
            biography,
            created_at AS "createdAt",
            updated_at AS "updatedAt" 
            FROM authors WHERE id = $1;
            `;
            const result = await pool.query(query, [id]);
            if (result.rows.length === 0) {
                return null;
            } 
            return result.rows[0] as Author;

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao localizar o autor pelo ID:', error);
            }
            throw new Error ('Erro desconhecido ao localizar o autor.');
        }
    }
    public async findAuthorByName(name: string): Promise<Author | null> {
        try {
            const query = `
            SELECT 
            id, 
            name,
            nationality,
            biography,
            created_at AS "createdAt",
            updated_at AS "updatedAt" 
            FROM authors WHERE LOWER(name) = LOWER($1);
            `;
            const result = await pool.query(query, [name]);
            if (result.rows.length === 0) {
                return null;
            } 
            return result.rows[0] as Author;

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao localizar o autor pelo nome:', error);
            }
            throw new Error ('Erro desconhecido ao localizar o autor.');
        }
    }

    public async updateAuthor(author: Author): Promise<void> {
        try {
            const query = `
            UPDATE authors SET
            name = $1,
            nationality = $2,
            biography = $3,
            updated_at = CURRENT_TIMESTAMP WHERE id = $4;
            `;
            const values = [
                author.name,
                author.nationality,
                author.biography,
                author.id
            ];

            await pool.query(query, values);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao atualizar o autor:', error);
                throw error;
            }
            throw new Error ('Erro desconhecido ao atualizar o autor.');
        }

    }
    public async deleteAuthor(id: number): Promise<void> {
        try {
            const query = `
            DELETE FROM authors
            WHERE id = $1;
            `;
            await pool.query(query, [id]);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao remover o autor:', error);
                throw error;
            }
            throw new Error('Erro desconhecido ao remover o autor.');
        }

    }
}