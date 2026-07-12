import { AuthorService } from "../services/author-service.js";
import type { Author } from "../models/author.js";

export class AuthorController {
    constructor (
        private readonly authorService: AuthorService) {

        }
        public async createAuthor (author:Author): Promise<void> {
            try {
                await this.authorService.createAuthor(author);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error creating author:', error);
                    throw error;
                }
                throw new Error('Unknown error while creating author.');
            }

        }

        public async listAuthors (): Promise<Author[]> {
            try {
                return await this.authorService.listAuthors();

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing authors:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing authors.');
            }
        }

        public async findAuthorById (id: number): Promise<Author | null> {
            try {
                return await this.authorService.findAuthorById(id);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding  author by id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding  author.');
            }
        }

        public async updateAuthor(author: Author): Promise<void> {
            try {
                await this.authorService.updateAuthor(author);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error updating author:', error);
                    throw error;
                }
                throw new Error('Unknown error while updating author.');
            }

        }

        public async deleteAuthor (id: number): Promise<void> {
            try {
                await this.authorService.deleteAuthor(id);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error deleting author:', error);
                    throw error;
                }
                throw new Error('Unknown error while deleting author.');
            }

        }
}