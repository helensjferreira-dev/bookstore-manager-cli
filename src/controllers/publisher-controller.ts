import { PublisherService } from "../services/publisher-service.js";
import type { Publisher } from "../models/publisher.js";

export class PublisherController {
    constructor (
        private readonly publisherService: PublisherService) {

        }
        public async createPublisher (publisher: Publisher): Promise<void> {
            try {
                await this.publisherService.createPublisher(publisher);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error creating publisher:', error);
                    throw error;
                }
                throw new Error('Unknown error while creating publisher.');
            }
        }
        public async listPublishers (): Promise<Publisher[]> {
            try {
                return await this.publisherService.listPublishers();


            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing publishers:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing publishers.');
            }
        }

        public async findPublisherById (id: number): Promise<Publisher | null> {
            try {
                return await this.publisherService.findPublisherById(id);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding publisher by id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding publisher.');
            }
        }
        public async updatePublisher (publisher: Publisher): Promise<void> {
            try {
                await this.publisherService.updatePublisher(publisher);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error updating publisher:', error);
                    throw error;
                }
                throw new Error('Unknown error while updating publisher.');
            }

        }
        public async deletePublisher (id: number): Promise<void> {
            try {
                await this.publisherService.deletePublisher(id);
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error deleting publisher:', error);
                    throw error;
                }
                throw new Error('Unknown error while deleting publisher.');
            }

        }
    
}