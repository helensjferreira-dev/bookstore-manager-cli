import { authorController } from "../config/dependencies.js";
import type { Author } from "../models/author.js";
import { rl } from "../utils/readline-util.js";
import { askInput, askPositiveInteger,   OperationCancelledError } from "../utils/input-helper.js";


export async function showAuthorMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
          MENU DE AUTORES
========================================

1 - Cadastrar Autor
2 - Listar Autores
3 - Buscar Autor por ID
4 - Atualizar Autor
5 - Remover Autor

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
                'Nome do autor: '
                );
                const nationality = await askInput(
                    'Nacionalidade: '
                );
                const biography = await askInput(
                    'Biografia: '
                );                

                await authorController.createAuthor({
                    name, nationality, biography
                } as Author);
                console.log('\n✅ Autor cadastrado com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 

                if (error instanceof Error) {
                    console.error(
                `\n❌ ${error.message}`
            );
                }
            }
            break;
            
        case '2':
            try {

                const authors = await authorController.listAuthors();

                if (authors.length === 0) {
                    console.log('\n⚠️ Nenhum autor cadastrado.');
                    break;
                }

                const formattedAuthors = authors.map(author => ({
                    ID: author.id,
                    Nome: author.name,
                    Nacionalidade: author.nationality,
                    Biografia: author.biography
                        ? author.biography.length > 50
                            ? `${author.biography.slice(0, 50)}...`
                            : author.biography
                        : '-'
                }));

                console.table(formattedAuthors);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 
                               
                if (error instanceof Error) {
                    console.error(
                `\n❌ ${error.message}`
            );
                }
            }
            break;
            
        case '3':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID do autor: '
                );

                const author = await authorController.findAuthorById(id);
                if (!author) {
                    console.log('\n⚠️ Autor não encontrado.');
                        break;
                }
                console.log(`
========================================
         DADOS DO AUTOR
========================================

ID: ${author.id}
Nome: ${author.name}
Nacionalidade: ${author.nationality}
Biografia: ${author.biography ?? '-'}

========================================
`)
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 
                               
                if (error instanceof Error) {
                    console.error(
                `\n❌ ${error.message}`
            );
                }
            }
            break;
            
        case '4':
            try {

                const id =    await askPositiveInteger(
                        'Informe o ID do autor: '
                );

                const author = await authorController.findAuthorById(id);
                if (!author) {
                    console.log('\n⚠️ Autor não encontrado.');
                    break;
                }

                const name = await askInput('Novo nome: ');
                const nationality = await askInput(
                    'Nova nacionalidade: '
                );
                const biography = await askInput(
                    'Nova Biografia: '
                );   

                await authorController.updateAuthor({
                    id, name, nationality, biography} as Author);
                console.log('\n✅ Autor atualizado com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 
                               
                if (error instanceof Error) {
                    console.error(
                `\n❌ ${error.message}`
            );
                }
            }
            break;
            
        case '5':
            try {

                const id = await askPositiveInteger(
                        'Informe o ID do autor: '
                );

                const author = await authorController.findAuthorById(id);
                if (!author) {
                    console.log('\n⚠️ Autor não encontrado.');
                        break;
                }
                await authorController.deleteAuthor(id);
                console.log('\n✅ Autor removido com sucesso.');

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️ Operação cancelada pelo usuário.');
                    break;
                } 
                               
                if (error instanceof Error) {
                    console.error(
                `\n❌ ${error.message}`
            );
                }
            }
            break;

        case '0':
            return;

        default:
            console.log('\n⚠️ Opção inválida. Tente novamente.'
);
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )
    }
    }  
}