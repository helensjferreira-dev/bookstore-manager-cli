import { publisherController } from "../config/dependencies.js";
import type { Publisher } from "../models/publisher.js";
import { rl } from "../utils/readline-util.js";
import { askInput, askPositiveInteger, OperationCancelledError } from "../utils/input-helper.js";

export async function showPublisherMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
           MENU DE EDITORAS
========================================

💡 Digite "cancelar" a qualquer momento 
para interromper a operação atual.

1 - Cadastrar Editora
2 - Listar Editoras
3 - Buscar Editora por ID
4 - Atualizar Editora
5 - Remover Editora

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
                'Nome da editora: '
                );
                const city = await askInput(
                    'Cidade: '
                );
                const email = await askInput(
                    'E-mail: '
                );
                const phone = await askInput(
                    'Telefone com DDD (10 ou 11 dígitos): '
                );
                const website = await askInput(
                    'Site: '
                );

                await publisherController.createPublisher({
                    name, city, email, phone, website
                } as Publisher);
                console.log('\n✅ Editora cadastrada com sucesso.');
                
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

                const publishers = await publisherController.listPublishers();
                
                if (publishers.length === 0) {
                    console.log('\n⚠️ Nenhuma editora cadastrada.');
                        break;
                }
                const formattedPublishers = publishers.map(
                    (publisher) => ({
                        ID: publisher.id,
                        Nome: publisher.name,
                        Cidade: publisher.city ?? ''
                    })
                );

                console.table(formattedPublishers);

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
                        'Informe o ID da editora: '
                );

                const publisher = await publisherController.findPublisherById(id);
                if (!publisher) {
                    console.log(
                        '\n⚠️ Editora não encontrada.');
                        break;
                }
                console.log(`
========================================
          DADOS DA EDITORA
========================================

ID: ${publisher.id}
Nome: ${publisher.name}
Cidade: ${publisher.city ?? '-'}
E-mail: ${publisher.email ?? '-'}
Telefone: ${publisher.phone ?? '-'}
Site: ${publisher.website ?? '-'}

========================================
`);
                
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

                const id = await askPositiveInteger(
                        'Informe o ID da editora: '
                );

                const publisher = await publisherController.findPublisherById(id);
                if (!publisher) {
                    console.log(
                        '\n⚠️ Editora não encontrada.');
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
                    'Novo telefone com DDD (10 ou 11 dígitos): '
                );
                const website = await askInput(
                    'Novo site: '
                );

                await publisherController.updatePublisher({
                    id, name, city, email, phone, website} as Publisher);
                console.log('\n✅ Editora atualizada com sucesso.');
                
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
                        'Informe o ID da editora: '
                );

                const publisher = await publisherController.findPublisherById(id);
                if (!publisher) {
                    console.log(
                        '\n⚠️ Editora não encontrada.');
                        break;
                }
                await publisherController.deletePublisher(id);
                console.log('\n✅ Editora removida com sucesso.');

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