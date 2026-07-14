import { ClientService } from "../services/client-service.js"; 
import type { Client } from '../models/client.js';

export class ClientController {
    constructor (
        private readonly clientService: ClientService) {

        }
        public async createClient (client: Client): Promise<void> {
            try {
                await this.clientService.createClient(client);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error creating client:', error);
                    throw error;
                }
                throw new Error('Unknown error while creating client.');
            }
        }
        public async listClients (): Promise<Client[]> {
            try {
                return await this.clientService.listClients();


            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error listing clients:', error);
                    throw error;
                }
                throw new Error('Unknown error while listing clients.');
            }
        }

        public async findClientById (id: number): Promise<Client | null> {
            try {
                return await this.clientService.findClientById(id);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding client by id:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding client.');
            }
        }
        public async findClientByCpf (cpf: string): Promise<Client | null> {
            try {
                return await this.clientService.findClientByCpf(cpf);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error finding client by cpf:', error);
                    throw error;
                }
                throw new Error('Unknown error while finding client.');
            }
        }
        public async updateClient (client: Client): Promise<void> {
            try {
                await this.clientService.updateClient(client);

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error updating client:', error);
                    throw error;
                }
                throw new Error('Unknown error while updating client.');
            }

        }
        public async deleteClient (id: number): Promise<void> {
            try {
                await this.clientService.deleteClient(id);
                

            } catch (error) {
                if (error instanceof Error) {
                    console.error('Error deleting client:', error);
                    throw error;
                }
                throw new Error('Unknown error while deleting client.');
            }

        }
}