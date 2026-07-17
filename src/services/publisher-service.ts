import { PublisherRepository } from "../repositories/publisher-repository.js";
import { BookRepository } from "../repositories/book-repository.js";
import type { Publisher } from "../models/publisher.js";

export class PublisherService {
    constructor (
        private readonly publisherRepository: PublisherRepository, private readonly bookRepository: BookRepository) {

        }

        public async createPublisher(publisher: Publisher): Promise<void> {
            try {
                if (!publisher.name.trim()) {
                    throw new Error('Publisher name is required.');
                    
                }
                if (publisher.name.trim().length < 3) {
                    throw new Error('Publisher name must contain at least 3 characters.');
                }
                const existingPublisher = await this.publisherRepository.findPublisherByName(publisher.name);
                if (existingPublisher) {
                    throw new Error(
                        'Publisher already exists.'
                    )
                }
                const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (publisher.email?.trim() && !emailRegex.test(publisher.email.trim())) {
                    throw new Error(
                        'Invalid email format.'
                    );
                }
                const websiteRegex =
    /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
                if (publisher.website?.trim() && !websiteRegex.test(publisher.website.trim())) {
                    throw new Error(
                        'Invalid website format.'
                    );
                }

                await this.publisherRepository.createPublisher(publisher);
                

            } catch(error) {
                if (error instanceof Error) {
                    console.error('Error creating publisher:', error);
                    throw error;
                }
                throw new Error('Unknown error while creating publisher.');
            }
        }
        public async listPublishers(): Promise<Publisher[]> {
            try {
                return await this.publisherRepository.listPublishers();


            } catch(error) {
                if (error instanceof Error) {
                    console.error('Error listing publisher:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing publisher.');
            }
        }
        public async findPublisherById(id: number): Promise<Publisher | null> {
            try {
                if (id <= 0) {
                    throw new Error('Invalid publisher id.');
                }
                return await this.publisherRepository.findPublisherById(id);

            } catch(error) {
                if (error instanceof Error) {
                    console.error('Error finding publisher by id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding publisher.');
            }
        }
        public async updatePublisher (publisher: Publisher): Promise<void> {
            try {
                if (publisher.id <= 0) {
                    throw new Error('Invalid publisher id.');
                }
                if (!publisher.name.trim()) {
                    throw new Error('Publisher name is required.');
                    
                }
                if (publisher.name.trim().length <3) {
                    throw new Error('Publisher name must contain at least 3 characters.');
                }
                const existingPublisherName = await this.publisherRepository.findPublisherByName(publisher.name);
                if (existingPublisherName && existingPublisherName.id !== publisher.id) {
                    throw new Error(
                        'Publisher already exists.'
                    )
                }
        
                const existingPublisher = await this.publisherRepository.findPublisherById(publisher.id);
                if (!existingPublisher) {
                    throw new Error('Publisher not found.');

                }
                const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (publisher.email?.trim() && !emailRegex.test(publisher.email.trim())) {
                    throw new Error(
                        'Invalid email format.'
                    );
                }
                const websiteRegex =
    /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;

                if (
                    publisher.website.trim() &&
                    !websiteRegex.test(publisher.website.trim())
                ) {
                    throw new Error('Invalid website format.'
                    );
                }
                await this.publisherRepository.updatePublisher(publisher);                

            } catch(error) {
                if (error instanceof Error) {
                    console.error('Error updating publisher:', error);
                    throw error;
                }
                throw new Error('Unknown error while updating publisher.');
            }
        }           
        public async deletePublisher (id: number): Promise<void> {
            try {
                if (id <= 0) {
                    throw new Error('Invalid publisher id.');
                }              

                const existingPublisher = await this.publisherRepository.findPublisherById(id);
                if (!existingPublisher) {
                    throw new Error('Publisher not found.');

                }

                const books = await this.bookRepository.findBooksByPublisherId(id);
                if (books.length > 0) {
                    throw new Error('Publisher cannot be deleted because it is linked to books.');
                }

                await this.publisherRepository.deletePublisher(id);

            } catch(error) {
                if (error instanceof Error) {
                    console.error('Error deleting publisher:', error);
                    throw error;
                }
                throw new Error('Unknown error while deleting publisher.');
            }
        }                        
}