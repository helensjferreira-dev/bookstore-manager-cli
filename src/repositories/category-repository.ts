import { pool } from '../database/connection.js';
import type { Category } from '../models/category.js';

export class CategoryRepository {
    public async createCategory (category: Category): Promise<void> {
        try {
        const query = `
        INSERT INTO categories (
        name,
        description
        ) VALUES ($1, $2);
        `;
        const values = [
            category.name,
            category.description
        ];
        await pool.query(query, values);           

        } catch (error) {
            if (error instanceof Error) {
                console.error('Erro ao cadastrar a categoria:', error);
                throw error;
            }
            throw new Error ('Erro desconhecido ao cadastrar a categoria.');
        }
    }
    public async listCategories (): Promise<Category[]> {
    try {
        const query = `
        SELECT 
        id,
        name,
        description,
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM categories 
        ORDER BY name;
        `;
        const result = await pool.query(query);
        return result.rows as Category[];


    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao listar as categorias:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao listar as categorias.');
    }
}

    public async findCategoryById (id: number): Promise<Category | null> {
    try {
        const query = `
        SELECT 
        id,
        name,
        description,
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM categories 
        WHERE id = $1;
        `;
        const result = await pool.query(query, [id]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows[0] as Category;

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao localizar a categoria pelo ID:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar a categoria.');
    }
}
    public async findCategoryByName (name: string): Promise<Category | null> {
    try {
        const query = `
        SELECT 
        id,
        name,
        description,
        created_at AS "createdAt",
        updated_at AS "updatedAt" FROM categories 
        WHERE LOWER(name) = LOWER($1);
        `;
        const result = await pool.query(query, [name]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows[0] as Category;

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao localizar a categoria pelo nome:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao localizar a categoria pelo nome.');
    }
}
    public async updateCategory (category: Category): Promise<void> {
    try {
        const query = `
        UPDATE categories 
        SET  
        name= $1,
        description = $2,
        updated_at = CURRENT_TIMESTAMP  
        WHERE id = $3;
        `;
        const values = [
            category.name,
            category.description,
            category.id
        ];
        await pool.query(query, values);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao atualizar a categoria:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao atualizar a categoria.');
    }
}

    public async deleteCategory (id: number): Promise<void> {
    try {
        const query = `
        DELETE FROM categories 
        WHERE id = $1;
        `;
        await pool.query(query, [id]);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao remover a categoria:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao remover a categoria.');
    }
}
public async assignCategoryToBook (
    bookId: number,
    categoryId: number
): Promise<void> {
    try {
        const query = `
    INSERT INTO book_categories (
    book_id,
    category_id
    ) VALUES (
    $1, $2 
    );
    `;
    await pool.query(query, [bookId, categoryId])

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao associar a categoria ao livro:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao associar a categoria ao livro.');
    }
    
}

public async hasBooksAssigned(
    categoryId: number
): Promise<boolean> {
    try {

        const query = `
            SELECT 1
            FROM book_categories
            WHERE category_id = $1
            LIMIT 1;
        `;

        const result =
            await pool.query(query, [categoryId]);

        return result.rows.length > 0;

    } catch (error) {

        if (error instanceof Error) {
            console.error(
                'Erro ao verificar vínculo da categoria:',
                error
            );
            throw error;
        }

        throw new Error(
            'Erro desconhecido ao verificar vínculo da categoria.'
        );
    }
}

public async removeCategoryFromBook (
    bookId: number,
    categoryId: number
): Promise<void> {
    try {
        const query = `
    DELETE FROM book_categories
    WHERE book_id = $1 
    AND category_id = $2;
    `;

        await pool.query(query, [bookId, categoryId]);

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao remover a categoria do livro:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao remover a categoria do livro.');
    }

}
public async listCategoriesByBook (
    bookId: number
): Promise<Category[]> {
    try {
        const query = `
    SELECT 
    c.id, 
    c.name, 
    c.description,
    c.created_at AS "createdAt",
    c.updated_at AS "updatedAt"
    FROM categories c 
    INNER JOIN book_categories bc 
    ON c.id = bc.category_id
    WHERE bc.book_id = $1
    ORDER BY c.name;
    `;
        const result = await pool.query(query, [bookId]);
        return result.rows as Category[];

    } catch (error) {
        if (error instanceof Error) {
            console.error('Erro ao listar as categorias do livro:', error);
            throw error;
        }
        throw new Error ('Erro desconhecido ao listar as categorias do livro.');
    }

}

}