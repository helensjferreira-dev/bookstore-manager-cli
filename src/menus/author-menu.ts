import { authorController } from "../config/dependencies.js";
import type { Author } from "../models/author.js";
import { rl } from "../utils/readline-util.js";
import { askInput, OperationCancelledError } from "../utils/input-helper.js";

export async function showAuthorMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  AUTORES
==================================

1 - Cadastrar Autor
2 - Listar Autores
3 - Buscar Autor por ID
4 - Atualizar Autor
5 - Remover Autor

0 - Voltar ao Menu Principal

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {
                
                const name = await askInput(
                'Nome do autor: '
                );
                const nationality = await askInput(
                    'Nacionalidade: '
                );

                await authorController.createAuthor({
                    name, nationality
                } as Author);
                console.log('\nAutor cadastrado com sucesso.')
                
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

                const authors = await authorController.listAuthors();
                console.table(authors);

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
                        'Informe o ID do autor: '
                    )
                );

                const author = await authorController.findAuthorById(id);
                if (!author) {
                    console.log(
                        '\nAutor não encontrado.');
                        break;
                }
                console.log(`
ID: ${author.id}
Nome: ${author.name}
Nacionalidade: ${author.nationality}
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
                        'Informe o ID do autor: '
                    )
                );

                const author = await authorController.findAuthorById(id);
                if (!author) {
                    console.log(
                        '\nAutor não encontrado.');
                        break;
                }

                const name = await askInput('Novo nome: ');
                const nationality = await askInput(
                    'Nova nacionalidade: '
                );

                await authorController.updateAuthor({
                    id, name, nationality} as Author);
                console.log('\nAutor atualizado com sucesso.')
                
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
                        'Informe o ID do autor: '
                    )
                );

                const author = await authorController.findAuthorById(id);
                if (!author) {
                    console.log(
                        '\nAutor não encontrado.');
                        break;
                }
                await authorController.deleteAuthor(id);
                console.log('\nAutor removido com sucesso.')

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