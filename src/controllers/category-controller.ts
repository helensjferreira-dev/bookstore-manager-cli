import { CategoryService } from "../services/category-service.js"; 
import type { Category } from "../models/category.js"; 

export class CategoryController {
    constructor (
        private readonly categoryService: CategoryService) {

        }
        public async createCategory (category: Category): Promise<void> {
                await this.categoryService.createCategory(category);
        }

        public async listCategories (): Promise<Category[]> {

                return await this.categoryService.listCategories();
        }

        public async findCategoryById (id: number): Promise<Category | null> {

            return await this.categoryService.findCategoryById(id);
    }

        public async updateCategory (category: Category): Promise<void> {

                await this.categoryService.updateCategory(category);

        }
        
        public async deleteCategory (id: number): Promise<void> {
                await this.categoryService.deleteCategory(id);
        }

        public async assignCategoryToBook (bookId: number,
    categoryId: number): Promise<void> {
                await this.categoryService
            .assignCategoryToBook(
                bookId,
                categoryId
            );
    }

    public async removeCategoryFromBook(
    bookId: number,
    categoryId: number
): Promise<void> {

        await this.categoryService
    .removeCategoryFromBook(
        bookId,
        categoryId
    );
}

    public async listCategoriesByBook(
    bookId: number
): Promise<Category[]> {

        return await this.categoryService
            .listCategoriesByBook(bookId);
}   
}