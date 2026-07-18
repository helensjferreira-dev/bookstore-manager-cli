import { AuthorService } from "../services/author-service.js";
import type { Author } from "../models/author.js";

export class AuthorController {
    constructor (
        private readonly authorService: AuthorService) {

        }
        public async createAuthor (author:Author): Promise<void> {
                await this.authorService.createAuthor(author);
        }

        public async listAuthors (): Promise<Author[]> {
                return await this.authorService.listAuthors();
        }

        public async findAuthorById (id: number): Promise<Author | null> {
                return await this.authorService.findAuthorById(id);
        }

        public async updateAuthor(author: Author): Promise<void> {
                await this.authorService.updateAuthor(author);

        }

        public async deleteAuthor (id: number): Promise<void> {
                await this.authorService.deleteAuthor(id);

        }
}