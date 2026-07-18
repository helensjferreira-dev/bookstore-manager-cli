import { BookService } from "../services/book-service.js"; 
import type { Book } from "../models/book.js"; 
export class BookController {
    constructor (
        private readonly bookService: BookService) {

        }
        public async createBook (book: Book): Promise<void> {
                await this.bookService.createBook(book);
        }

        public async listBooks (): Promise<Book[]> {
                return await this.bookService.listBooks();
        }

        public async findBookById (id: number): Promise<Book | null> {
                return await this.bookService.findBookById(id);
        }

        public async findBookByIsbn (isbn: string): Promise<Book | null> {
                return await this.bookService.findBookByIsbn(isbn);
        }

        public async updateBook (book: Book): Promise<void> {
                await this.bookService.updateBook(book);
        }

        public async deleteBook (id: number): Promise<void> {
                await this.bookService.deleteBook(id);                
        }
}