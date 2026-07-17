import { BookRepository } from '../repositories/book-repository.js'; 
import { AuthorRepository } from '../repositories/author-repository.js';
import { PublisherRepository } from '../repositories/publisher-repository.js';
import { LoanRepository } from '../repositories/loan-repository.js';
import type { Book } from '../models/book.js';

export class BookService {
    constructor (private readonly bookRepository: BookRepository,private readonly  authorRepository: AuthorRepository, private readonly  publisherRepository: PublisherRepository, private readonly loanRepository: LoanRepository
    ) {
    }

    public async createBook (book: Book): Promise<void> {
        try {
                if (!book.title.trim()) {
                    throw new Error('Book title is required.');
                }
                if (!book.isbn.trim()) {
                    throw new Error('Book ISBN is required.');                    
                }
                if (book.title.trim().length < 3) {
                    throw new Error('Book title must contain at least 3 characters.');
                }
                const isbnRegex =
    /^(?:\d{10}|\d{13})$/;
                if (!isbnRegex.test(book.isbn.trim())) {
                    throw new Error(
                        'Invalid ISBN format.'
                    );
                }
                const existingBook = await this.bookRepository.findBookByIsbn(book.isbn);
                if (existingBook) {
                    throw new Error('Book isbn already exists.');
                }
                const currentYear = new Date().getFullYear();

                if (
                    book.publicationYear < 1400 ||
                    book.publicationYear > currentYear
                ) {
                    throw new Error(
                        'Publication year must be between 1400 and the current year.'
                    );
                }

                if (book.totalQuantity <= 0) {
                    throw new Error('Book total quantity must be greater than zero.');
                }
                if (book.availableQuantity < 0) {
                    throw new Error('Available quantity cannot be negative.');
                }
                if (book.availableQuantity > book.totalQuantity) {
                    throw new Error('Available quantity cannot exceed total quantity.');
                }

                if (book.authorId <= 0) {
                    throw new Error('Invalid author id.');
                }
                if (book.publisherId <= 0) {
                    throw new Error('Invalid publisher id.');
                }

                const author =
    await this.authorRepository
        .findAuthorById(book.authorId);

                if (!author) {
                    throw new Error('Author not found.');
                }
                const publisher =
    await this.publisherRepository
        .findPublisherById(book.publisherId);

                if (!publisher) {
                    throw new Error('Publisher not found.');
                }

                await this.bookRepository.createBook(book);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error creating book:', error);
                throw error;
            }
            throw new Error('Unknown error while creating book.');
        }
    }

    public async listBooks (): Promise<Book[]> {
        try {
            return await this.bookRepository.listBooks();

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error listing books:', error);
                throw error;
            }
            throw new Error('Unknown error while listing books.');
        }
    }

    public async findBookById (id: number): Promise<Book | null> {
        try {
                if (id <= 0) {
                    throw new Error('Invalid book id.');
                }
                return await this.bookRepository.findBookById(id);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error finding  book by id:', error);
                throw error;
            }
            throw new Error('Unknown error while finding book.');
        }
    }
    public async updateBook (book: Book): Promise<void> {
        try {
                if (book.id <= 0) {
                    throw new Error('Invalid book id.');
                }

                const existingBookId = await this.bookRepository.findBookById(book.id);
                if (!existingBookId) {
                    throw new Error('Book id not found.');

                }

                if (!book.title.trim()) {
                    throw new Error('Book title is required.');
                    
                }
                if (book.title.trim().length <3) {
                    throw new Error('Book title must contain at least 3 characters.');
                }
                if (!book.isbn.trim()) {

                    throw new Error(
                        'Book ISBN is required.'
                    );
                }
                const isbnRegex =
                    /^(?:\d{10}|\d{13})$/;
                if (!isbnRegex.test(book.isbn.trim())) {
                    throw new Error(
                        'Invalid ISBN format.'
                    );
                }
                const existingBook = await this.bookRepository.findBookByIsbn(book.isbn);
                if (existingBook && existingBook.id !== book.id) {
                    throw new Error('Book isbn already exists.');

                }
                if (book.publicationYear < 1400 || book.publicationYear > new Date().getFullYear()) {
                    throw new Error('Publication year must be between 1400 and the current year.');
                }
                if (book.totalQuantity <= 0) {
                    throw new Error('Book total quantity must be greater than zero.');
                }
                if (book.availableQuantity < 0) {
                    throw new Error('Available quantity cannot be negative.');
                }
                if (book.availableQuantity > book.totalQuantity) {
                    throw new Error('Available quantity cannot exceed total quantity.');
                }

                if (book.authorId <= 0) {
                    throw new Error('Invalid author id.');
                }
                if (book.publisherId <= 0) {
                    throw new Error('Invalid publisher id.');
                }
                const author =

                await this.authorRepository
                    .findAuthorById(book.authorId);
                    if (!author) {
                        throw new Error('Author not found.');
            }
                const publisher =
                    await this.publisherRepository
                        .findPublisherById(book.publisherId);

                if (!publisher) {
                    throw new Error('Publisher not found.');
                }

                await this.bookRepository.updateBook(book);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error updating book:', error);
                throw error;
            }
            throw new Error('Unknown error while updating book.');
        }
    }

    public async deleteBook (id: number): Promise<void> {
        try {
                if (id <= 0) {
                    throw new Error('Invalid book id.');
                }              

                const existingBook = await this.bookRepository.findBookById(id);
                if (!existingBook) {
                    throw new Error('Book not found.');

                }
                const activeLoans = await this.loanRepository.findActiveLoansByBookId(id);
                if (activeLoans.length > 0) {
                    throw new Error('Book cannot be deleted because it has active loans.');
                }
                await this.bookRepository.deleteBook(id);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error deleting book:', error);
                throw error;
            }
            throw new Error('Unknown error while deleting book.');
        }
    }
}