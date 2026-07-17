import { publisherController } from "../config/dependencies.js";
import type { Publisher } from "../models/publisher.js";
import { rl } from "../utils/readline-util.js";
import { askInput, OperationCancelledError } from "../utils/input-helper.js";

export async function showPublisherMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  EDITORAS
==================================

1 - Cadastrar Editora
2 - Listar Editoras
3 - Buscar Editora por ID
4 - Atualizar Editora
5 - Remover Editora

0 - Voltar ao Menu Principal

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {
                
                const name = await askInput(
                'Nome da editora: '
                );
                const city = await askInput(
                    'Cidade: '
                );
                const email = await askInput(
                    'E-mail: '
                );
                const phone = await askInput(
                    'Telefone: '
                );
                const website = await askInput(
                    'Site: '
                );

                await publisherController.createPublisher({
                    name, city, email, phone, website
                } as Publisher);
                console.log('\nEditora cadastrada com sucesso.')
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;

        case '2':
            try {

                const publishers = await publisherController.listPublishers();
                console.table(publishers);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '3':
            try {

                const id = Number(
                    await askInput(
                        'Informe o ID da editora: '
                    )
                );

                const publisher = await publisherController.findPublisherById(id);
                if (!publisher) {
                    console.log(
                        '\nEditora não encontrada.');
                        break;
                }
                console.log(`
ID: ${publisher.id}
Nome: ${publisher.name}
Cidade: ${publisher.city}
E-mail: ${publisher.email}
Telefone: ${publisher.phone}
Site: ${publisher.website}
`)
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '4':
            try {

                const id = Number(
                    await askInput(
                        'Informe o ID da editora: '
                    )
                );

                const publisher = await publisherController.findPublisherById(id);
                if (!publisher) {
                    console.log(
                        '\nEditora não encontrada.');
                        break;
                }

                const name = await askInput('Novo nome: ');
                const city = await askInput(
                    'Nova cidade: '
                );
                const email = await askInput(
                    'Novo e-mail: '
                );
                const phone = await askInput(
                    'Novo telefone: '
                );
                const website = await askInput(
                    'Novo site: '
                );

                await publisherController.updatePublisher({
                    id, name, city, email, phone, website} as Publisher);
                console.log('\nEditora atualizada com sucesso.')
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                        `\nErro: ${error.message}`);
                }
            }
            break;
            
        case '5':
            try {

                const id = Number(
                    await askInput(
                        'Informe o ID da editora: '
                    )
                );

                const publisher = await publisherController.findPublisherById(id);
                if (!publisher) {
                    console.log(
                        '\nEditora não encontrada.');
                        break;
                }
                await publisherController.deletePublisher(id);
                console.log('\nEditora removida com sucesso.')

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nOperação cancelada.');
                    break;
                } 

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