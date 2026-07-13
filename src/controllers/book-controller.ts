import { BookService } from "../services/book-service.js"; 
import type { Book } from "../models/book.js"; 
export class BookController {
    constructor (
        private readonly bookService: BookService) {

        }
        public async createBook (book: Book): Promise<void> {
            try {
                await this.bookService.createBook(book);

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
                return await this.bookService.listBooks();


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
                return await this.bookService.findBookById(id);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding book by id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding book.');
            }
        }
        public async updateBook (book: Book): Promise<void> {
            try {
                await this.bookService.updateBook(book);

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
                await this.bookService.deleteBook(id);
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error deleting book:', error);
                    throw error;
                }
                throw new Error('Unknown error while deleting book.');
            }

        }
}