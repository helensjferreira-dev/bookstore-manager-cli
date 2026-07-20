import { CategoryRepository } from '../repositories/category-repository.js';
import { BookRepository } from '../repositories/book-repository.js';
import type { Category } from '../models/category.js';
import { toTitleCase } from '../utils/format-helper.js';

export class CategoryService {
    constructor (private readonly categoryRepository: CategoryRepository, private readonly bookRepository: BookRepository) {

    }

    public async createCategory (category: Category): Promise<void> {

                category.name = toTitleCase(category.name);              

                if (!category.name.trim()) {
                    throw new Error('Nome da categoria é obrigatório.');
                    
                }
                if (category.name.trim().length < 3) {
                    throw new Error('O nome da categoria deve conter pelo menos 3 caracteres.');
                }
                const existingCategory = await this.categoryRepository.findCategoryByName(category.name);
                if (existingCategory) {
                    throw new Error(
                        'Categoria já cadastrada.'
                    );
                }
                await this.categoryRepository.createCategory(category);
    }

    public async listCategories (): Promise<Category[]> {

            return await this.categoryRepository.listCategories();
    }

    public async findCategoryById (id: number): Promise<Category | null> {
                if (id <= 0) {
                    throw new Error('ID da categoria inválido.');
                }
                return await this.categoryRepository.findCategoryById(id);
    }

    public async updateCategory(
        category: Category
    ): Promise<void> {

            category.name = toTitleCase(category.name);

            if (category.id <= 0) {
                throw new Error('ID da categoria inválido.');
            }

            if (!category.name.trim()) {
                throw new Error(
                    'Nome da categoria é obrigatório.'
                );
            }

            if (category.name.trim().length < 3) {
                throw new Error(
                    'O nome da categoria deve conter pelo menos 3 caracteres.'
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
                    'Categoria já cadastrada.'
                );
            }

            const existingCategory =
                await this.categoryRepository
                    .findCategoryById(category.id);

            if (!existingCategory) {
                throw new Error(
                    'Categoria não encontrada.'
                );
            }          

            await this.categoryRepository
                .updateCategory(category);
    }

    public async deleteCategory (id: number): Promise<void> {

                if (id <= 0) {
                    throw new Error('ID da categoria inválido.');
                }              

                const existingCategory = await this.categoryRepository.findCategoryById(id);
                if (!existingCategory) {
                    throw new Error('Categoria não encontrada.');

                }
                const isAssigned = await this.categoryRepository.hasBooksAssigned(id);
                if (isAssigned) {
                    throw new Error('Não é possível remover a categoria porque ela está vinculada a livros.');
                }
                await this.categoryRepository.deleteCategory(id);
    }

    public async assignCategoryToBook(
    bookId: number,
    categoryId: number
): Promise<void> {

        if (bookId <= 0) {
            throw new Error('ID do livro inválido.');
        }
        const book =
            await this.bookRepository
                .findBookById(bookId);

        if (!book) {
            throw new Error(
                'Livro não encontrado.'
            );
        }

        if (categoryId <= 0) {
            throw new Error('ID da categoria inválido.');
        }

        const category =
            await this.categoryRepository
                .findCategoryById(categoryId);

        if (!category) {
            throw new Error('Categoria não encontrada.');
        }
        const categories =
    await this.categoryRepository
        .listCategoriesByBook(bookId);

        const alreadyAssigned =
            categories.some(
                category =>
                    category.id === categoryId
            );

        if (alreadyAssigned) {
            throw new Error(
                'Esta categoria já está associada ao livro.'
            );
        }


        await this.categoryRepository
            .assignCategoryToBook(
                bookId,
                categoryId
            );
}

    public async removeCategoryFromBook(
    bookId: number,
    categoryId: number
): Promise<void> {

        if (bookId <= 0) {
    throw new Error('ID do livro inválido.');
}
        const book =
            await this.bookRepository
                .findBookById(bookId);

        if (!book) {
            throw new Error(
                'Livro não encontrado.'
            );
        }

        if (categoryId <= 0) {
            throw new Error('ID da categoria inválido.');
        }
        const category =
            await this.categoryRepository
                .findCategoryById(categoryId);

        if (!category) {
            throw new Error('Categoria não encontrada.');
        }
        const categories =
            await this.categoryRepository
                .listCategoriesByBook(bookId);

        const categoryAssigned =
            categories.some(
                category =>
                    category.id === categoryId
            );

        if (!categoryAssigned) {
            throw new Error(
                'Esta categoria não está associada ao livro.'
            );
        }

        if (categories.length <= 1) {
            throw new Error(
                'Um livro deve possuir pelo menos uma categoria.'
            );
        }


        await this.categoryRepository
    .removeCategoryFromBook(
        bookId,
        categoryId
    );
}
    public async listCategoriesByBook(
    bookId: number
): Promise<Category[]> {

        if (bookId <= 0) {
            throw new Error('ID do livro inválido.');
        }

        return await this.categoryRepository
            .listCategoriesByBook(bookId);
}   

}