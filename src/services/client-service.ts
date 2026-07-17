import { ClientRepository } from '../repositories/client-repository.js';
import { LoanRepository } from '../repositories/loan-repository.js';
import type { Client } from '../models/client.js'; 


export class ClientService {
    constructor (private readonly clientRepository: ClientRepository,        private readonly loanRepository: LoanRepository
    ) {
    }

    public async createClient (client: Client): Promise<void> {
        try {
                if (!client.name.trim()) {
                    throw new Error('Client name is required.');
                }
                if (!client.cpf.trim()) {
                    throw new Error('Client cpf is required.');                    
                }
                if (client.name.trim().length < 3) {
                    throw new Error('Client name must contain at least 3 characters.');
                }
                const cpfRegex =
    /^\d{11}$/;
                if (!cpfRegex.test(client.cpf.trim())) {
                    throw new Error('Invalid CPF format.');
                }
                const existingCpfClient = await this.clientRepository.findClientByCpf(client.cpf);
                if (existingCpfClient) {
                    throw new Error('Client cpf already exists.');
                }
                if (!client.email.trim()) {
                    throw new Error('Client email is required.');                    
                }

                const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(client.email.trim())) {
                    throw new Error(
                        'Invalid email format.'
                    );
                }
                const existingEmailClient =
    await this.clientRepository
        .findClientByEmail(client.email);

                if (existingEmailClient) {
                    throw new Error(
                        'Client email already exists.'
                    );
                }
                if (!client.phone.trim()) {
    throw new Error(
        'Client phone is required.'
    );
}
                const phoneRegex =
    /^\d{10,11}$/;

                if (!phoneRegex.test(client.phone.trim())) {
                    throw new Error(
                        'Invalid phone format.'
                    );
                }
                if (!client.birthDate) {
                    throw new Error('Client birth date is required.');                    
                }

                await this.clientRepository.createClient(client);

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
            return await this.clientRepository.listClients();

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
                if (id <= 0) {
                    throw new Error('Invalid client id.');
                }
                return await this.clientRepository.findClientById(id);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error finding client by id:', error);
                throw error;
            }
            throw new Error('Unknown error while finding client.');
        }
    }

    public async findClientByEmail (email: string): Promise<Client | null> {
        try {
                if (!email.trim()) {
                    throw new Error('Client email is required.');
                }
                const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email.trim())) {
                    throw new Error(
                        'Invalid email format.'
                    );
                }
                return await this.clientRepository.findClientByEmail(email);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error finding client by email:', error);
                throw error;
            }
            throw new Error('Unknown error while finding client.');
        }
    }
    public async findClientByCpf (cpf: string): Promise<Client | null> {
        try {
                if (!cpf.trim()) {
                    throw new Error('Client cpf is required.');
                }
                const cpfRegex =
    /^\d{11}$/;
                if (!cpfRegex.test(cpf.trim())) {
                    throw new Error('Invalid CPF format.');
                }

                return await this.clientRepository.findClientByCpf(cpf);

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
            if (client.id <= 0) {
                    throw new Error('Invalid client id.');
                }
            const existingIdClient = await this.clientRepository.findClientById(client.id);
                if (!existingIdClient) {
                    throw new Error('Client not found.');
                }
                if (!client.name.trim()) {
                    throw new Error('Client name is required.');
                }
                if (!client.cpf.trim()) {
                    throw new Error('Client cpf is required.');                    
                }
                if (client.name.trim().length < 3) {
                    throw new Error('Client name must contain at least 3 characters.');
                }
                const cpfRegex =
    /^\d{11}$/;
                if (!cpfRegex.test(client.cpf.trim())) {
                    throw new Error('Invalid CPF format.');
                }
                const existingCpfClient =
                await this.clientRepository.findClientByCpf(client.cpf);
                if (
    existingCpfClient &&
    existingCpfClient.id !== client.id
) {
    throw new Error('Client cpf already exists.');
}
                if (!client.email.trim()) {
                    throw new Error('Client email is required.');                    
                }

                const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(client.email.trim())) {
                    throw new Error(
                        'Invalid email format.'
                    );
                }
const existingEmailClient =
    await this.clientRepository
        .findClientByEmail(client.email);

                if (
                    existingEmailClient &&
                    existingEmailClient.id !== client.id
                ) {
                    throw new Error(
                        'Client email already exists.'
                    );
                }
                if (!client.phone.trim()) {
    throw new Error(
        'Client phone is required.'
    );
}
                const phoneRegex =
    /^\d{10,11}$/;

                if (!phoneRegex.test(client.phone.trim())) {
                    throw new Error(
                        'Invalid phone format.'
                    );
                }
                if (!client.birthDate) {
                    throw new Error('Client birth date is required.');                    
                }

                await this.clientRepository.updateClient(client);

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
                if (id <= 0) {
                    throw new Error('Invalid client id.');
                }              

                const existingIdClient = await this.clientRepository.findClientById(id);
                if (!existingIdClient) {
                    throw new Error('Client not found.');
                }
                const activeLoans = await this.loanRepository.findActiveLoansByClientId(id);
                if (activeLoans.length > 0) {
                    throw new Error('Client cannot be deleted because it has active loans.');
                }

                await this.clientRepository.deleteClient(id);

        } catch (error) {
            if (error instanceof Error) {
                console.error('Error deleting client:', error);
                throw error;
            }
            throw new Error('Unknown error while deleting client.');
        }
    }
}