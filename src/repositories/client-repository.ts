import { pool } from '../database/connection.js';
import type { Client } from '../models/client.js'

export class ClientRepository {
    public async createClient (client: Client): Promise<void> {
        try {
        const query = `
        INSERT INTO clients (
        name,
        cpf,
        email,
        phone,
        birth_date
        ) VALUES ($1, $2, $3, $4, $5);
        `;
        const values = [
            client.name,
            client.cpf,
            client.email,
            client.phone,
            client.birthDate
        ];
        await pool.query(query, values);           

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error creating client:', error);
                throw error;
            }
            throw new Error ('Uknown error while creating client.');
        }
    }
    public async listClients (): Promise<Client[]> {
    try {
        const query = `
        SELECT 
        id,
        name,
        cpf,
        email,
        phone,
        birth_date AS "birthDate",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM clients 
        ORDER BY name;
        `;
        const result = await pool.query(query);
        return result.rows as Client[];


    } catch (error) {
        if (error instanceof Error) {
            console.error('Error listing clients:', error);
            throw error;
        }
        throw new Error ('Uknown error while listing clients.');
    }
}

    public async findClientById (id: number): Promise<Client | null> {
    try {
        const query = `
        SELECT 
        id,
        name,
        cpf,
        email,
        phone,
        birth_date AS "birthDate",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM clients 
        WHERE id = $1;
        `;
        const result = await pool.query(query, [id]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows[0] as Client;

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error finding client by id:', error);
            throw error;
        }
        throw new Error ('Uknown error while finding client.');
    }
}
    public async findClientByCpf (cpf: string): Promise<Client | null> {
    try {
        const query = `
        SELECT 
        id,
        name,
        cpf,
        email,
        phone,
        birth_date AS "birthDate",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM clients 
        WHERE cpf = $1;
        `;
        const result = await pool.query(query, [cpf]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows[0] as Client;

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error finding client by cpf:', error);
            throw error;
        }
        throw new Error ('Uknown error while finding client.');
    }
}
    public async findClientByEmail (email: string): Promise<Client | null> {
    try {
        const query = `
        SELECT 
        id,
        name,
        cpf,
        email,
        phone,
        birth_date AS "birthDate",
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM clients 
        WHERE email = $1;
        `;
        const result = await pool.query(query, [email]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows[0] as Client;

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error finding client by email:', error);
            throw error;
        }
        throw new Error ('Uknown error while finding client.');
    }
}
    public async updateClient (client: Client): Promise<void> {
    try {
        const query = `
        UPDATE clients 
        SET  
        name= $1,
        cpf = $2,
        email = $3,
        phone = $4,
        birth_date = $5,
        updated_at = CURRENT_TIMESTAMP  
        WHERE id = $6;
        `;
        const values = [
            client.name,
            client.cpf,
            client.email,
            client.phone,
            client.birthDate,
            client.id
        ];
        await pool.query(query, values);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error updating client:', error);
            throw error;
        }
        throw new Error ('Uknown error while updating client.');
    }
}
    public async deleteClient (id: number): Promise<void> {
    try {
        const query = `
        DELETE FROM clients 
        WHERE id = $1;
        `;
        await pool.query(query, [id]);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error deleting client:', error);
            throw error;
        }
        throw new Error ('Uknown error while deleting client.');
    }
}
}