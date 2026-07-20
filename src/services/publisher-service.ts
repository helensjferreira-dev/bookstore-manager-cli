import { PublisherRepository } from "../repositories/publisher-repository.js";
import { BookRepository } from "../repositories/book-repository.js";
import type { Publisher } from "../models/publisher.js";
import { toTitleCase } from "../utils/format-helper.js";

export class PublisherService {
    constructor (
        private readonly publisherRepository: PublisherRepository, private readonly bookRepository: BookRepository) {

        }

        public async createPublisher(publisher: Publisher): Promise<void> {

            publisher.name =
                toTitleCase(publisher.name);

            publisher.city =
                publisher.city
                    ? toTitleCase(publisher.city)
                    : '';

            publisher.email =
                publisher.email
                    ? publisher.email.trim().toLowerCase()
                    : '';

            publisher.website =
                    publisher.website
                    ? publisher.website.trim().toLowerCase()
                    : '';

            if (!publisher.name.trim()) {
                throw new Error('Nome da editora é obrigatório.');
                
            }
            if (publisher.name.trim().length < 3) {
                throw new Error('O nome da editora deve conter pelo menos 3 caracteres.');
            }
            const existingPublisher = await this.publisherRepository.findPublisherByName(publisher.name);
            if (existingPublisher) {
                throw new Error(
                    'Editora já cadastrada.'
                )
            }
            const emailRegex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (publisher.email?.trim() && !emailRegex.test(publisher.email.trim())) {
                throw new Error(
                    'Formato de e-mail inválido.'
                );
            }
            const websiteRegex =
/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
            if (publisher.website?.trim() && !websiteRegex.test(publisher.website.trim())) {
                throw new Error(
                    'Formato de site inválido.'
                );
            }

            await this.publisherRepository.createPublisher(publisher);
                
        }

        public async listPublishers(): Promise<Publisher[]> {

            return await this.publisherRepository.listPublishers();

        }

        public async findPublisherById(id: number): Promise<Publisher | null> {

            if (id <= 0) {
                throw new Error('ID da editora inválido.');
            }
            return await this.publisherRepository.findPublisherById(id);

        }

        public async updatePublisher (publisher: Publisher): Promise<void> {
            
            publisher.name =
                toTitleCase(publisher.name);

            publisher.city =
                publisher.city
                    ? toTitleCase(publisher.city)
                    : '';

            publisher.email =
                publisher.email
                    ? publisher.email.trim().toLowerCase()
                    : '';

            publisher.website =
                    publisher.website
                    ? publisher.website.trim().toLowerCase()
                    : '';

            if (publisher.id <= 0) {
                throw new Error('ID da editora inválido.');
            }
            if (!publisher.name.trim()) {
                throw new Error('Nome da editora é obrigatório.');
                
            }
            if (publisher.name.trim().length <3) {
                throw new Error('O nome da editora deve conter pelo menos 3 caracteres.');
            }
            
            const existingPublisherName = await this.publisherRepository.findPublisherByName(publisher.name);
            if (existingPublisherName && existingPublisherName.id !== publisher.id) {
                throw new Error(
                    'Editora já cadastrada.'
                )
            }
    
            const existingPublisher = await this.publisherRepository.findPublisherById(publisher.id);
            if (!existingPublisher) {
                throw new Error('Editora não encontrada.');
            }

            const emailRegex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (publisher.email?.trim() && !emailRegex.test(publisher.email.trim())) {
                throw new Error(
                    'Formato de e-mail inválido.'
                );
            }
            const websiteRegex =
/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;

            if (
                publisher.website.trim() &&
                !websiteRegex.test(publisher.website.trim())
            ) {
                throw new Error('Formato de site inválido.'
                );
            }
            await this.publisherRepository.updatePublisher(publisher);                
    }

        public async deletePublisher (id: number): Promise<void> {

            if (id <= 0) {
                throw new Error('ID da editora inválido.');
            }              

            const existingPublisher = await this.publisherRepository.findPublisherById(id);
            if (!existingPublisher) {
                throw new Error('Editora não encontrada.');
            }

            const books = await this.bookRepository.findBooksByPublisherId(id);
            if (books.length > 0) {
                throw new Error('Não é possível remover a editora porque existem livros vinculados a ela.');
            }

            await this.publisherRepository.deletePublisher(id);

    }                        
}