import { clientController } from "../config/dependencies.js";
import type { Client } from "../models/client.js"; 
import { rl } from "../utils/readline-util.js";
import { askInput, askPositiveInteger, askDate, askCpf, OperationCancelledError } from "../utils/input-helper.js";
import { formatDate } from "../utils/format-helper.js";

export async function showClientMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
         MENU DE CLIENTES
========================================

1 - Cadastrar Cliente
2 - Listar Clientes
3 - Buscar Cliente por ID
4 - Buscar Cliente por CPF
5 - Atualizar Cliente
6 - Remover Cliente

0 - Voltar ao Menu Principal

========================================
            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {
                
                const name = await askInput(
                'Informe o nome do cliente: '
                );
                const cpf = await askCpf(
                    'Informe o CPF: '
                );
                const email = await askInput(
                    'Informe o e-mail: '
                );
                const phone = await askInput(
                    'Informe o telefone com DDD (10 OU 11 dígitos): '
                );
                const birthDate = await askDate(
                    'Informe a data de nascimento (dd/mm/aaaa): '
                );

                await clientController.createClient({
                    name, cpf, email, phone, birthDate
                } as Client);
                console.log('\n✅ Cliente cadastrado com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '2':
            try {

                const clients = await clientController.listClients();
                if (clients.length === 0) {
                    console.log('\n⚠️ Nenhum cliente cadastrado.');
                    break;
                }
                const formattedClients = clients.map(
                    (client) => ({
                        ID: client.id,
                        Nome: client.name,
                        CPF: client.cpf,
                        Email: client.email,
                        Telefone: client.phone,
                        Nascimento: formatDate(client.birthDate)
                    })
                );

                console.table(formattedClients);


            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '3':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID do cliente: '
                );

                const client = await clientController.findClientById(id);
                if (!client) {
                    console.log(
                        '\n⚠️ Cliente não encontrado.');
                        break;
                }
                console.log(`
========================================
          DADOS DO CLIENTE
========================================

ID: ${client.id}
Nome: ${client.name}
CPF: ${client.cpf}
E-mail: ${client.email}
Telefone: ${client.phone}
Data de Nascimento: ${formatDate(client.birthDate)}

========================================
`)
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '4':
            try {

                const cpf = await askCpf(
                        'Informe o CPF: '
                );

                const client = await clientController.findClientByCpf(cpf);
                if (!client) {
                    console.log(
                        '\n⚠️ Cliente não encontrado.');
                        break;
                }
                console.log(`
========================================
          DADOS DO CLIENTE
========================================

ID: ${client.id}
Nome: ${client.name}
CPF: ${client.cpf}
E-mail: ${client.email}
Telefone: ${client.phone}
Data de Nascimento: ${formatDate(client.birthDate)}

========================================
`)

                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '5':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID do cliente: '
                );

                const client = await clientController.findClientById(id);
                if (!client) {
                    console.log(
                        '\n⚠️ Cliente não encontrado.');
                        break;
                }

                const name = await askInput('Novo nome: ');
                const cpf = await askCpf(
                    'Novo CPF: '
                );
                const email = await askInput(
                    'Novo e-mail: '
                );
                const phone = await askInput(
                    'Novo telefone com DDD (10 ou 11 dígitos): '
                );
                const birthDate = await askDate(
                    'Nova data de nascimento (dd/mm/aaaa): '
                );

                await clientController.updateClient({
                    id, name, cpf, email, phone, birthDate} as Client);
                console.log('\n✅ Cliente atualizado com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;
            
        case '6':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID do cliente: '
                );

                const client = await clientController.findClientById(id);
                if (!client) {
                    console.log(
                        '\n⚠️ Cliente não encontrado.');
                        break;
                }
                await clientController.deleteClient(id);
                console.log('\n✅ Cliente removido com sucesso.');

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\n❌ ${error.message}`);
                }
            }
            break;

        case '0':
            return;

        default:
            console.log('\n⚠️ Opção inválida. Tente novamente.');
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )
    }
    }  
}