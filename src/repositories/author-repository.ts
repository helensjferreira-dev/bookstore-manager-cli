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
                console.error('Error creating author:', error);
                throw error;
            }
            throw new Error ('Unknown error while creating author.')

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
                console.error('Error listing authors', error);
                throw error;
            }
            throw new Error ('Unknown error while listing authors.');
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
                console.error('Error finding author by id:', error);
            }
            throw new Error ('Unknown error while finding author.');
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
                console.error('Error finding author by name:', error);
            }
            throw new Error ('Unknown error while finding author.');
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
                console.error('Error updating author:', error);
                throw error;
            }
            throw new Error ('Unknown error while uppdating author.');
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
                console.error('Error deleting author:', error);
                throw error;
            }
            throw new Error('Unknown error while deleting author.');
        }

    }
}