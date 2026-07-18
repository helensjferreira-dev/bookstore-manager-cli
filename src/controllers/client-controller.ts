import { ClientService } from "../services/client-service.js"; 
import type { Client } from '../models/client.js';

export class ClientController {
    constructor (
        private readonly clientService: ClientService) {

        }
        public async createClient (client: Client): Promise<void> {

                await this.clientService.createClient(client);

        }

        public async listClients (): Promise<Client[]> {

                return await this.clientService.listClients();
        }

        public async findClientById (id: number): Promise<Client | null> {

                return await this.clientService.findClientById(id);

        }

        public async findClientByCpf (cpf: string): Promise<Client | null> {

                return await this.clientService.findClientByCpf(cpf);

        }

        public async updateClient (client: Client): Promise<void> {

                await this.clientService.updateClient(client);

        }

        public async deleteClient (id: number): Promise<void> {

                await this.clientService.deleteClient(id);
                
        }
}