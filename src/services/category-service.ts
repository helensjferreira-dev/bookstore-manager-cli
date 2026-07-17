import { CategoryRepository } from '../repositories/category-repository.js';
import type { Category } from '../models/category.js';

export class CategoryService {
    constructor (private readonly categoryRepository: CategoryRepository) {

    }

    public async createCategory (category: Category): Promise<void> {
        try {
                if (!category.name.trim()) {
                    throw new Error('Category name is required.');
                    
                }
                if (category.name.trim().length < 3) {
                    throw new Error('Category name must contain at least 3 characters.');
                }
                const existingCategory = await this.categoryRepository.findCategoryByName(category.name);
                if (existingCategory) {
                    throw new Error(
                        'Category already exists.'
                    );
                }
                await this.categoryRepository.createCategory(category);



        } catch (error) {
            if (error instanceof Error) {
                console.error('Error creating category:', error);
                throw error;
            }
            throw new Error('Unknown error while creating category.');
        }
    }

    public async listCategories (): Promise<Category[]> {
        try {
            return await this.categoryRepository.listCategories();

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error listing categories:', error);
                throw error;
            }
            throw new Error('Unknown error while listing categories.');
        }
    }

    public async findCategoryById (id: number): Promise<Category | null> {
        try {
                if (id <= 0) {
                    throw new Error('Invalid category id.');
                }
                return await this.categoryRepository.findCategoryById(id);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error finding  category by id:', error);
                throw error;
            }
            throw new Error('Unknown error while finding category.');
        }
    }
    public async updateCategory(
        category: Category
    ): Promise<void> {

        try {

            if (category.id <= 0) {
                throw new Error('Invalid category id.');
            }

            if (!category.name.trim()) {
                throw new Error(
                    'Category name is required.'
                );
            }

            if (category.name.trim().length < 3) {
                throw new Error(
                    'Category name must contain at least 3 characters.'
                );
            }

            const existingCategoryName =
                await this.categoryRepository
                    .findCategoryByName(category.name);

            if (
                existingCategoryName &&
                existingCategoryName.id !== category.id
            ) {
                throw new Error(
                    'Category already exists.'
                );
            }

            const existingCategory =
                await this.categoryRepository
                    .findCategoryById(category.id);

            if (!existingCategory) {
                throw new Error(
                    'Category not found.'
                );
            }

            await this.categoryRepository
                .updateCategory(category);

        } catch (error) {

            if (error instanceof Error) {
                console.error(
                    'Error updating category:',
                    error
                );
                throw error;
            }

            throw new Error(
                'Unknown error while updating category.'
            );
        }
    }
    public async deleteCategory (id: number): Promise<void> {
        try {
                if (id <= 0) {
                    throw new Error('Invalid category id.');
                }              

                const existingCategory = await this.categoryRepository.findCategoryById(id);
                if (!existingCategory) {
                    throw new Error('Category not found.');

                }
                const isAssigned = await this.categoryRepository.hasBooksAssigned(id);
                if (isAssigned) {
                    throw new Error('Category cannot be deleted because it is assigned to books.');
                }
                await this.categoryRepository.deleteCategory(id);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error deleting category:', error);
                throw error;
            }
            throw new Error('Unknown error while deleting category.');
        }
    }
    public async assignCategoryToBook(
    bookId: number,
    categoryId: number
): Promise<void> {

    try {

        if (bookId <= 0) {
            throw new Error('Invalid book id.');
        }

        if (categoryId <= 0) {
            throw new Error('Invalid category id.');
        }

        const category =
            await this.categoryRepository
                .findCategoryById(categoryId);

        if (!category) {
            throw new Error('Category not found.');
        }

        await this.categoryRepository
            .assignCategoryToBook(
                bookId,
                categoryId
            );

    } catch (error) {

        if (error instanceof Error) {
            console.error(
                'Error assigning category to book:',
                error
            );
            throw error;
        }

        throw new Error(
            'Unknown error while assigning category to book.'
        );
    }
}
    public async removeCategoryFromBook(
    bookId: number,
    categoryId: number
): Promise<void> {
    try {
        if (bookId <= 0) {
    throw new Error('Invalid book id.');
}

        if (categoryId <= 0) {
            throw new Error('Invalid category id.');
        }
        const category =
            await this.categoryRepository
                .findCategoryById(categoryId);

        if (!category) {
            throw new Error('Category not found.');
        }
        const categories =
    await this.categoryRepository
        .listCategoriesByBook(bookId);
        if (categories.length <= 1) {
    throw new Error(
        'A book must have at least one category.'
    );
};


        await this.categoryRepository
    .removeCategoryFromBook(
        bookId,
        categoryId
    );

    } catch (error) {
        if (error instanceof Error) {
            console.error('Error removing category from book:', error);
            throw error;
        }
        throw new Error ('Unknown error while removing category from book.');
    }    

}
    public async listCategoriesByBook(
    bookId: number
): Promise<Category[]> {

    try {

        if (bookId <= 0) {
            throw new Error('Invalid book id.');
        }

        return await this.categoryRepository
            .listCategoriesByBook(bookId);

    } catch (error) {

        if (error instanceof Error) {
            console.error(
                'Error listing categories by book:',
                error
            );
            throw error;
        }

        throw new Error(
            'Unknown error while listing categories by book.'
        );
    }
}   

}