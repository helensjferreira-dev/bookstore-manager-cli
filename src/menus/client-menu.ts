import { clientController } from "../config/dependencies.js";
import type { Client } from "../models/client.js"; 
import { rl } from "../utils/readline-util.js";

export async function showClientMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  CLIENTES
==================================

1 - Cadastrar Cliente
2 - Listar Cliente
3 - Buscar Cliente por ID
4 - Buscar Cliente por CPF
5 - Atualizar Cliente
6 - Remover Cliente

0 - Voltar ao Menu Principal

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {
                
                const name = await rl.question(
                'Informe o nome do cliente: '
                );
                const cpf = await rl.question(
                    'Informe o CPF: '
                );
                const email = await rl.question(
                    'Informe o e-mail: '
                );
                const phone = await rl.question(
                    'Informe o telefone: '
                );
                const birthDate = new Date(await rl.question(
                    'Informe a data de nascimento: '
                ));

                await clientController.createClient({
                    name, cpf, email, phone, birthDate
                } as Client);
                console.log('\nCliente cadastrado com sucesso.')
                
            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '2':
            try {

                const clients = await clientController.listClients();
                console.table(clients);

            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '3':
            try {

                const id = Number(
                    await rl.question(
                        'Informe o ID do cliente: '
                    )
                );

                const client = await clientController.findClientById(id);
                if (!client) {
                    console.log(
                        '\nCliente não encontrado.');
                        break;
                }
                console.log(`
ID: ${client.id}
Nome: ${client.name}
CPF: ${client.cpf}
E-mail: ${client.email}
Telefone: ${client.phone}
Data de Nascimento: ${client.birthDate}
`)
                
            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '4':
            try {

                const cpf =                    await rl.question(
                        'Informe o CPF do cliente: '
                );

                const client = await clientController.findClientByCpf(cpf);
                if (!client) {
                    console.log(
                        '\nCliente não encontrado.');
                        break;
                }
                console.log(`
ID: ${client.id}
Nome: ${client.name}
CPF: ${client.cpf}
E-mail: ${client.email}
Telefone: ${client.phone}
Data de Nascimento: ${client.birthDate}
`)

                
            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
        case '5':
            try {

                const id = Number(
                    await rl.question(
                        'Informe o ID do cliente: '
                    )
                );

                const client = await clientController.findClientById(id);
                if (!client) {
                    console.log(
                        '\nCliente não encontrado.');
                        break;
                }

                const name = await rl.question('Novo nome: ');
                const cpf = await rl.question(
                    'Novo CPF: '
                );
                const email = await rl.question(
                    'Novo e-mail: '
                );
                const phone = await rl.question(
                    'Novo telefone: '
                );
                const birthDate = new Date(await rl.question(
                    'Nova data de Nascimento: '
                ));

                await clientController.updateClient({
                    id, name, cpf, email, phone, birthDate} as Client);
                console.log('\nCliente atualizado com sucesso.')
                
            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '6':
            try {

                const id = Number(
                    await rl.question(
                        'Informe o ID do cliente: '
                    )
                );

                const client = await clientController.findClientById(id);
                if (!client) {
                    console.log(
                        '\nCliente não encontrado.');
                        break;
                }
                await clientController.deleteClient(id);
                console.log('\nCliente removido com sucesso.')

            } catch(error) {
                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '0':
            return;

        default:
            console.log('Opção inválida.');
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )
    }
    }  
}