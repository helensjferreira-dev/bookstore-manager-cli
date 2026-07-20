// Repository and model imports
import { AuthorRepository } from '../repositories/author-repository.js';
import { BookRepository } from '../repositories/book-repository.js';
import type  { Author } from '../models/author.js';
import { toTitleCase } from '../utils/format-helper.js';

export class AuthorService {
    constructor (
        private readonly authorRepository: AuthorRepository,
    private readonly bookRepository: BookRepository) {

        }
    public async createAuthor (author: Author): Promise<void> {

            author.name = toTitleCase(author.name);
            author.nationality = toTitleCase(author.nationality);

            if (!author.name.trim()) {
                throw new Error('Nome do autor é obrigatório.');
}
            if (author.name.trim().length < 3) {
                throw new Error('O nome do autor deve conter pelo menos 3 caracteres.');
}

            if (!author.nationality.trim()) {
                throw new Error('Nacionalidade é obrigatória.');
            }
            const existingAuthor = await this.authorRepository.findAuthorByName(author.name);
            if (existingAuthor) {
                throw new Error(
                    'Autor já cadastrado.'
                );
            }

            await this.authorRepository.createAuthor(author);

    }

    public async listAuthors (): Promise<Author[]> {
            return await this.authorRepository.listAuthors();
 
    }

    public async findAuthorById (id: number): Promise<Author | null> {
            if (id <= 0) {
                throw new Error('ID do autor inválido.');
            }
            return await this.authorRepository.findAuthorById(id);
         
    }

    public async updateAuthor (author: Author): Promise<void> {
        
            author.name = toTitleCase(author.name);
            author.nationality = toTitleCase(author.nationality);

            if (author.id <= 0) {
                throw new Error('ID do autor inválido.');
}
            if (!author.name.trim()) {
                throw new Error('Nome do autor é obrigatório.');
            }

            if (author.name.trim().length < 3) {
                throw new Error('O nome do autor deve conter pelo menos 3 caracteres.');
            }

            if (!author.nationality.trim()) {
                throw new Error('Nacionalidade é obrigatória.');
            }
            const existingAuthorName = await this.authorRepository.findAuthorByName(author.name);
            if (existingAuthorName && existingAuthorName.id !== author.id) {
                throw new Error(
                    'Autor já cadastrado.'
                );
            }
            const existingAuthor = await this.authorRepository.findAuthorById(author.id)
            if (!existingAuthor) {
                throw new Error('Autor não encontrado.');
            }
                        
            await this.authorRepository.updateAuthor(author);

    }

    public async deleteAuthor (id: number): Promise<void> {
            if (id <= 0) {
                throw new Error('ID do autor inválido.');
}
            const author = await this.authorRepository.findAuthorById(id);

            if (!author) {
                throw new Error ('Autor não encontrado.');
            }
            const books = await this.bookRepository.findBooksByAuthorId(id);
            if (books.length > 0) {
                throw new Error('Não é possível remover o autor porque existem livros vinculados a ele.');
            }
            
            await this.authorRepository.deleteAuthor(id);
        
    }
}
