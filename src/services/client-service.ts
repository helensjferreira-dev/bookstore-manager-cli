import { ClientRepository } from '../repositories/client-repository.js';
import { LoanRepository } from '../repositories/loan-repository.js';
import type { Client } from '../models/client.js';
import { toTitleCase } from '../utils/format-helper.js';


export class ClientService {
    constructor (private readonly clientRepository: ClientRepository,        private readonly loanRepository: LoanRepository
    ) {
    }

    public async createClient (client: Client): Promise<void> {

                client.name = toTitleCase(client.name);
                client.email = client.email.trim().toLowerCase();

                if (!client.name.trim()) {
                    throw new Error('Nome do cliente é obrigatório.');
                }
                if (!client.cpf.trim()) {
                    throw new Error('CPF é obrigatório.');                    
                }
                if (client.name.trim().length < 3) {
                    throw new Error('O nome do cliente deve conter pelo menos 3 caracteres.');
                }
                const cpfRegex =
    /^\d{11}$/;
                if (!cpfRegex.test(client.cpf.trim())) {
                    throw new Error('Formato de CPF inválido.');
                }
                const existingCpfClient = await this.clientRepository.findClientByCpf(client.cpf);
                if (existingCpfClient) {
                    throw new Error('CPF já cadastrado.');
                }
                if (!client.email.trim()) {
                    throw new Error('E-mail é obrigatório.');                    
                }

                const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(client.email.trim())) {
                    throw new Error(
                        'Formato de e-mail inválido.'
                    );
                }
                const existingEmailClient =
    await this.clientRepository
        .findClientByEmail(client.email);

                if (existingEmailClient) {
                    throw new Error(
                        'E-mail já cadastrado.'
                    );
                }
                if (!client.phone.trim()) {
    throw new Error(
        'Telefone é obrigatório.'
    );
}
                const phoneRegex =
    /^\d{10,11}$/;

                if (!phoneRegex.test(client.phone.trim())) {
                    throw new Error(
                        'Formato de telefone inválido.'
                    );
                }
                if (!client.birthDate) {
                    throw new Error('Data de nascimento é obrigatória.');                    
                }
                const currentDate = new Date();

                if (client.birthDate > currentDate) {
                    throw new Error(
                        'A data de nascimento não pode ser maior que a data atual.'
                    );
                }
                const minimumDate = new Date('1900-01-01');

                if (client.birthDate < minimumDate) {
                    throw new Error(
                        'A data de nascimento deve ser posterior a 01/01/1900.'
                    );
                }                

                await this.clientRepository.createClient(client);
    }

    public async listClients (): Promise<Client[]> {
            return await this.clientRepository.listClients();
    }

    public async findClientById (id: number): Promise<Client | null> {

                if (id <= 0) {
                    throw new Error('ID do cliente inválido.');
                }
                return await this.clientRepository.findClientById(id);
    }

    public async findClientByEmail (email: string): Promise<Client | null> {

                if (!email.trim()) {
                    throw new Error('E-mail é obrigatório.');
                }
                const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email.trim())) {
                    throw new Error(
                        'Formato de e-mail inválido.'
                    );
                }
                return await this.clientRepository.findClientByEmail(email);
    }

    public async findClientByCpf (cpf: string): Promise<Client | null> {

                if (!cpf.trim()) {
                    throw new Error('CPF é obrigatório.');
                }
                const cpfRegex =
    /^\d{11}$/;
                if (!cpfRegex.test(cpf.trim())) {
                    throw new Error('Formato de CPF inválido.');
                }

                return await this.clientRepository.findClientByCpf(cpf);
    }

    public async updateClient (client: Client): Promise<void> {
        
            client.name = toTitleCase(client.name);
            if (client.id <= 0) {
                    throw new Error('ID do cliente inválido.');
                }
            const existingIdClient = await this.clientRepository.findClientById(client.id);
                if (!existingIdClient) {
                    throw new Error('Cliente não encontrado.');
                }
                if (!client.name.trim()) {
                    throw new Error('Nome do cliente é obrigatório.');
                }
                if (!client.cpf.trim()) {
                    throw new Error('CPF é obrigatório.');                    
                }
                if (client.name.trim().length < 3) {
                    throw new Error('O nome do cliente deve conter pelo menos 3 caracteres.');
                }
                const cpfRegex =
    /^\d{11}$/;
                if (!cpfRegex.test(client.cpf.trim())) {
                    throw new Error('Formato de CPF inválido.');
                }
                const existingCpfClient =
                await this.clientRepository.findClientByCpf(client.cpf);
                if (
    existingCpfClient &&
    existingCpfClient.id !== client.id
) {
    throw new Error('CPF já cadastrado.');
}
                if (!client.email.trim()) {
                    throw new Error('E-mail é obrigatório.');                    
                }

                const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(client.email.trim())) {
                    throw new Error(
                        'Formato de e-mail inválido.'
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
                        'E-mail já cadastrado.'
                    );
                }
                if (!client.phone.trim()) {
    throw new Error(
        'Telefone é obrigatório.'
    );
}
                const phoneRegex =
    /^\d{10,11}$/;

                if (!phoneRegex.test(client.phone.trim())) {
                    throw new Error(
                        'Formato de telefone inválido.'
                    );
                }
                if (!client.birthDate) {
                    throw new Error('Data de nascimento é obrigatória.');                    
                }
                const currentDate = new Date();

                if (client.birthDate > currentDate) {
                    throw new Error(
                        'A data de nascimento não pode ser maior que a data atual.'
                    );
                }
                const minimumDate = new Date('1900-01-01');

                if (client.birthDate < minimumDate) {
                    throw new Error(
                        'Data de nascimento inválida.'
                    );
                }

                await this.clientRepository.updateClient(client);
    }


    public async deleteClient (id: number): Promise<void> {

                if (id <= 0) {
                    throw new Error('ID do cliente inválido.');
                }              

                const existingIdClient = await this.clientRepository.findClientById(id);
                if (!existingIdClient) {
                    throw new Error('Cliente não encontrado.');
                }
                const activeLoans = await this.loanRepository.findActiveLoansByClientId(id);
                if (activeLoans.length > 0) {
                    throw new Error('Não é possível remover o cliente porque existem empréstimos ativos vinculados a ele.');
                }

                await this.clientRepository.deleteClient(id);

    }
}