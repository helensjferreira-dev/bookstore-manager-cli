import { BookRepository } from '../repositories/book-repository.js'; 
import { AuthorRepository } from '../repositories/author-repository.js';
import { PublisherRepository } from '../repositories/publisher-repository.js';
import { LoanRepository } from '../repositories/loan-repository.js';
import type { Book } from '../models/book.js';
import type { CategoryRepository } from '../repositories/category-repository.js';

export class BookService {
    constructor (private readonly bookRepository: BookRepository,private readonly  authorRepository: AuthorRepository, private readonly  publisherRepository: PublisherRepository, private readonly loanRepository: LoanRepository, private readonly categoryRepository: CategoryRepository
    ) {
    }

    public async createBook (book: Book): Promise<void> {

                if (!book.title.trim()) {
                    throw new Error('Título do livro é obrigatório.');
                }
                if (!book.isbn.trim()) {
                    throw new Error('ISBN é obrigatório.');                    
                }
                if (book.title.trim().length < 3) {
                    throw new Error('O título do livro deve conter pelo menos 3 caracteres.');
                }
                const isbnRegex =
    /^(?:\d{10}|\d{13})$/;
                if (!isbnRegex.test(book.isbn.trim())) {
                    throw new Error(
                        'Formato de ISBN inválido.'
                    );
                }
                const existingBook = await this.bookRepository.findBookByIsbn(book.isbn);
                if (existingBook) {
                    throw new Error('ISBN já cadastrado.');
                }
                const currentYear = new Date().getFullYear();

                if (
                    book.publicationYear < 1400 ||
                    book.publicationYear > currentYear
                ) {
                    throw new Error(
                        'O ano de publicação deve estar entre 1400 e o ano atual.'
                    );
                }

                if (book.totalQuantity <= 0) {
                    throw new Error('A quantidade total deve ser maior que zero.');
                }
                if (book.availableQuantity < 0) {
                    throw new Error('A quantidade disponível não pode ser negativa.');
                }
                if (book.availableQuantity > book.totalQuantity) {
                    throw new Error('A quantidade disponível não pode ser maior que a quantidade total.');
                }

                if (book.authorId <= 0) {
                    throw new Error('ID do autor inválido.');
                }
                if (book.publisherId <= 0) {
                    throw new Error('ID da editora inválido.');
                }

                const author =
    await this.authorRepository
        .findAuthorById(book.authorId);

                if (!author) {
                    throw new Error('Autor não encontrado.');
                }
                const publisher =
    await this.publisherRepository
        .findPublisherById(book.publisherId);

                if (!publisher) {
                    throw new Error('Editora não encontrada.');
                }

                await this.bookRepository.createBook(book);
    }

    public async listBooks (): Promise<Book[]> {
            return await this.bookRepository.listBooks();
    }

    public async findBookById (id: number): Promise<Book | null> {
                if (id <= 0) {
                    throw new Error('ID do livro inválido.');
                }
                return await this.bookRepository.findBookById(id);
    }

        public async findBookByIsbn (isbn: string): Promise<Book | null> {
                if (!isbn.trim()) {
                    throw new Error('ID do livro inválido.');
                }
                const isbnRegex = /^(?:\d{10}|\d{13})$/;
                if (!isbnRegex.test(isbn.trim())) {
                    throw new Error(
                        'Formato de ISBN inválido.'
                    );
                }
                return await this.bookRepository.findBookByIsbn(isbn);
    }

    public async updateBook (book: Book): Promise<void> {
                if (book.id <= 0) {
                    throw new Error('ID do livro inválido.');
                }

                const existingBookId = await this.bookRepository.findBookById(book.id);
                if (!existingBookId) {
                    throw new Error('Livro não encontrado.');

                }

                if (!book.title.trim()) {
                    throw new Error('Título do livro é obrigatório.');
                    
                }
                if (book.title.trim().length <3) {
                    throw new Error('O título do livro deve conter pelo menos 3 caracteres.');
                }
                if (!book.isbn.trim()) {

                    throw new Error(
                        'ISBN é obrigatório.'
                    );
                }
                const isbnRegex =
                    /^(?:\d{10}|\d{13})$/;
                if (!isbnRegex.test(book.isbn.trim())) {
                    throw new Error(
                        'Formato de ISBN inválido.'
                    );
                }
                const existingBook = await this.bookRepository.findBookByIsbn(book.isbn);
                if (existingBook && existingBook.id !== book.id) {
                    throw new Error('ISBN já cadastrado.');

                }
                if (book.publicationYear < 1400 || book.publicationYear > new Date().getFullYear()) {
                    throw new Error('O ano de publicação deve estar entre 1400 e o ano atual.');
                }
                if (book.totalQuantity <= 0) {
                    throw new Error('A quantidade total deve ser maior que zero.');
                }
                if (book.availableQuantity < 0) {
                    throw new Error('A quantidade disponível não pode ser negativa.');
                }
                if (book.availableQuantity > book.totalQuantity) {
                    throw new Error('A quantidade disponível não pode ser maior que a quantidade total.');
                }

                if (book.authorId <= 0) {
                    throw new Error('ID do autor inválido.');
                }
                if (book.publisherId <= 0) {
                    throw new Error('ID da editora inválido.');
                }
                const author =

                await this.authorRepository
                    .findAuthorById(book.authorId);
                    if (!author) {
                        throw new Error('Autor não encontrado.');
            }
                const publisher =
                    await this.publisherRepository
                        .findPublisherById(book.publisherId);

                if (!publisher) {
                    throw new Error('Editora não encontrada.');
                }

                await this.bookRepository.updateBook(book);
    }

    public async deleteBook(id: number): Promise<void> {

        if (id <= 0) {
            throw new Error(
                'ID do livro inválido.'
            );
        }

        const existingBook =
            await this.bookRepository
                .findBookById(id);

        if (!existingBook) {
            throw new Error(
                'Livro não encontrado.'
            );
        }

        const activeLoans =
            await this.loanRepository
                .findActiveLoansByBookId(id);

        if (activeLoans.length > 0) {
            throw new Error(
                'Não é possível remover o livro porque existem empréstimos ativos vinculados a ele.'
            );
        }

        const categories =
            await this.categoryRepository
                .listCategoriesByBook(id);

        for (const category of categories) {

            await this.categoryRepository
                .removeCategoryFromBook(
                    id,
                    category.id!
                );
        }

        await this.bookRepository.deleteBook(id);
    }
}