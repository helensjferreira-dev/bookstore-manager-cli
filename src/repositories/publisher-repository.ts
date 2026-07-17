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
                console.error('Error creating publisher:', error);
                throw error;

        }

        throw new Error ('Unknown error while creating publisher.');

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
                console.error('Error listing publishers:', error);
                throw error;

        }

        throw new Error ('Unknown error while listing publishers.');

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
                console.error('Error finding publisher by id:', error);
                throw error;

        }
        throw new Error ('Unknown error while finding publisher.');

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
                console.error('Error finding publisher by name:', error);
                throw error;

        }
        throw new Error ('Unknown error while finding publisher.');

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
                console.error('Error updating publisher:', error);
                throw error;

        }
        throw new Error ('Unknown error while updating publisher.');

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
                console.error('Error deleting publisher:', error);
                throw error;

        }
        throw new Error ('Unknown error while deleting publisher.');

    }

    }
}