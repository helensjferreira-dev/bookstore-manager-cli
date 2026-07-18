import { pool } from '../database/connection.js';
import type { Publisher } from '../models/publisher.js'; 

export class PublisherRepository {
    public async createPublisher (publisher: Publisher): Promise<void> {
        try {
            const query = `
            INSERT INTO publishers (
            name,
            city, 
            email,
            phone,
            website
            ) VALUES (
            $1, $2, $3, $4, $5);
            `
            const values = [
                publisher.name,
                publisher.city,
                publisher.email,
                publisher.phone,
                publisher.website
            ]
            await pool.query(query, values);
            
        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao cadastrar a editora:', error);
                throw error;

        }

        throw new Error ('Erro desconhecido ao cadastrar a editora.');

    }
}

    public async listPublishers (): Promise<Publisher[]> {
        try {
            const query = `
            SELECT 
            id,
            name, 
            city,
            email,
            phone,
            website,
            created_at AS "createdAt",
            updated_at AS "updatedAt"
            FROM publishers ORDER BY name;
            `;

            const result = await pool.query(query);
            return result.rows as Publisher[];
            

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao listar as editoras:', error);
                throw error;

        }

        throw new Error ('Erro desconhecido ao listar as editoras.');

    }
}


    public async findPublisherById (id: number): Promise<Publisher | null> {
        try {
            const query = `
            SELECT id, 
            name,
            city,
            email,
            phone,
            website,
            created_at AS "createdAt",
            updated_at AS "updatedAt"             
            FROM publishers WHERE id = $1;
            `;
            const result= await pool.query(query, [id]);
            if (result.rows.length === 0) {
                return null;
            }
            return result.rows[0] as Publisher;

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao localizar a editora pelo ID:', error);
                throw error;

        }
        throw new Error ('Erro desconhecido ao localizar a editora.');

    }
}

    public async findPublisherByName (name: string): Promise<Publisher | null> {
        try {
            const query = `
            SELECT id, 
            name,
            city,
            email,
            phone,
            website,
            created_at AS "createdAt",
            updated_at AS "updatedAt"             
            FROM publishers WHERE LOWER(name) = LOWER($1);
            `;
            const result= await pool.query(query, [name]);
            if (result.rows.length === 0) {
                return null;
            }
            return result.rows[0] as Publisher;

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao localizar a editora pelo nome:', error);
                throw error;

        }
        throw new Error ('Erro desconhecido ao localizar a editora.');

    }
}

    public async updatePublisher (publisher: Publisher): Promise<void> {
        try {
            const query = `
            UPDATE publishers 
            SET 
            name = $1,
            city = $2,
            email = $3,
            phone = $4,
            website = $5,
            updated_at = CURRENT_TIMESTAMP WHERE id = $6;
            `;
            const values = [
                publisher.name,
                publisher.city,
                publisher.email,
                publisher.phone,
                publisher.website,
                publisher.id
            ];
            await pool.query(query,values);
            

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao atualizar a editora:', error);
                throw error;

        }
        throw new Error ('Erro desconhecido ao atualizar a editora.');

    }
}



    public async deletePublisher (id: number): Promise<void> {
        try {
            const query = `
            DELETE FROM publishers WHERE id= $1;
            `;
            await pool.query(query, [id]);
            

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao remover a editora:', error);
                throw error;

        }
        throw new Error ('Erro desconhecido ao remover a editora.');

    }

    }
}