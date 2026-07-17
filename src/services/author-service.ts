// Repository and model imports
import { AuthorRepository } from '../repositories/author-repository.js';
import { BookRepository } from '../repositories/book-repository.js';
import type  { Author } from '../models/author.js';

export class AuthorService {
    constructor (
        private readonly authorRepository: AuthorRepository,
    private readonly bookRepository: BookRepository) {

        }
    public async createAuthor (author: Author): Promise<void> {
        try {
            if (!author.name.trim()) {
                throw new Error('Author name is required.');
}
            if (author.name.trim().length < 3) {
                throw new Error('Author name must contain at least 3 characters.');
}

            if (!author.nationality.trim()) {
                throw new Error('Author nationality is required.');
            }
            const existingAuthor = await this.authorRepository.findAuthorByName(author.name);
            if (existingAuthor) {
                throw new Error(
                    'Author already exists.'
                );
            }

            await this.authorRepository.createAuthor(author);
        } catch (error) {
            if (error instanceof Error) {
                console.error('Error creating author:', error);
                throw error;
            } throw new Error ('Unknown error while creating author.')

        }

    }

    public async listAuthors (): Promise<Author[]> {
        try {
            return await this.authorRepository.listAuthors();
        } catch (error) {
            if (error instanceof Error) {
                console.error('Error listing authors:', error);
                throw error;
            } throw new Error ('Unknown error while listing authors.')
        }
    }

    public async findAuthorById (id: number): Promise<Author | null> {
        try {
            if (id <= 0) {
                throw new Error('Invalid author id.');
}
            return await this.authorRepository.findAuthorById(id);
         
        } catch (error) {
            if (error instanceof Error) {
                console.error('Error finding author by id:', error);
                throw error;
            } throw new Error ('Unknown error while finding author.')
        }
    }

    public async updateAuthor (author: Author): Promise<void> {
        try {
            if (author.id <= 0) {
                throw new Error('Invalid author id.');
}
            if (!author.name.trim()) {
                throw new Error('Author name is required.');
            }

            if (author.name.trim().length < 3) {
                throw new Error('Author name must contain at least 3 characters.');
            }

            if (!author.nationality.trim()) {
                throw new Error('Author nationality is required.');
            }
            const existingAuthorName = await this.authorRepository.findAuthorByName(author.name);
            if (existingAuthorName && existingAuthorName.id !== author.id) {
                throw new Error(
                    'Author already exists.'
                )
            }
            const existingAuthor = await this.authorRepository.findAuthorById(author.id)
            if (!existingAuthor) {
                throw new Error('Author not found.');
            }
            await this.authorRepository.updateAuthor(author);

        }
      catch (error) {
            if (error instanceof Error) {
                console.error('Error updating author:', error);
                throw error;
            } throw new Error ('Unknown error while updating author.')
        }
    }

    public async deleteAuthor (id: number): Promise<void> {
        try {
            if (id <= 0) {
                throw new Error('Invalid author id.');
}
            const author = await this.authorRepository.findAuthorById(id);

            if (!author) {
                throw new Error ('Author not found.');
            }
            const books = await this.bookRepository.findBooksByAuthorId(id);
            if (books.length > 0) {
                throw new Error('Author cannot be deleted because it is linked to books.');
            }
            
            await this.authorRepository.deleteAuthor(id);
            
        }
      catch (error) {
            if (error instanceof Error) {
                console.error('Error deleting author:', error);
                throw error;
            } throw new Error ('Unknown error while deleting author.')
        }
        

    }
}
