import { CategoryService } from "../services/category-service.js"; 
import type { Category } from "../models/category.js"; 

export class CategoryController {
    constructor (
        private readonly categoryService: CategoryService) {

        }
        public async createCategory (category: Category): Promise<void> {
            try {
                await this.categoryService.createCategory(category);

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
                return await this.categoryService.listCategories();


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
                return await this.categoryService.findCategoryById(id);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding category by id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding category.');
            }
        }
        public async updateCategory (category: Category): Promise<void> {
            try {
                await this.categoryService.updateCategory(category);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error updating category:', error);
                    throw error;
                }
                throw new Error('Unknown error while updating category.');
            }

        }
        public async deleteCategory (id: number): Promise<void> {
            try {
                await this.categoryService.deleteCategory(id);
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error deleting category:', error);
                    throw error;
                }
                throw new Error('Unknown error while deleting category.');
            }

        }

        public async assignCategoryToBook (bookId: number,
    categoryId: number): Promise<void> {
            try {
                await this.categoryService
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
        await this.categoryService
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

        return await this.categoryService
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