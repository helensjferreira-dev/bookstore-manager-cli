import { PublisherService } from "../services/publisher-service.js";
import type { Publisher } from "../models/publisher.js";

export class PublisherController {
    constructor (
        private readonly publisherService: PublisherService) {

        }
        public async createPublisher (publisher: Publisher): Promise<void> {

                await this.publisherService.createPublisher(publisher);
        }

        public async listPublishers (): Promise<Publisher[]> {

                return await this.publisherService.listPublishers();

        }

        public async findPublisherById (id: number): Promise<Publisher | null> {
                return await this.publisherService.findPublisherById(id);

        }

        public async updatePublisher (publisher: Publisher): Promise<void> {

                await this.publisherService.updatePublisher(publisher);

        }

        public async deletePublisher (id: number): Promise<void> {

                await this.publisherService.deletePublisher(id);

        }
}