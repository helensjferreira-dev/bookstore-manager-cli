import { authorController, bookController, publisherController } from "../config/dependencies.js";
import type { Book } from "../models/book.js";
import { rl } from "../utils/readline-util.js";
import { askInput, askYear, askPositiveInteger,  OperationCancelledError } from "../utils/input-helper.js";

export async function showBookMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
          MENU DE LIVROS
========================================

1 - Cadastrar Livro
2 - Listar Livros
3 - Buscar Livro por ID
4 - Atualizar Livro
5 - Remover Livro

0 - Voltar ao Menu Principal

            `);
    option = await rl.question(
        'Escolha uma opção: '
    );

    switch (option) {
        case '1':
            try {
                
                const title = await askInput(
                'Título do Livro: '
                );
                const isbn = await askInput(
                    'Código ISBN: '
                );
                const publicationYear = await askYear(
                    'Ano de publicação: '
                );
                const totalQuantity = await askPositiveInteger(
                    'Quantidade total: '
                );
                const availableQuantity = await askPositiveInteger(
                    'Quantidade disponível: '
                );
                const authors = await authorController.listAuthors();
                if (authors.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum autor cadastrado.'
                    );
                    break;
                }
                console.log('\n📚 Autores disponíveis:');
                console.table(authors);
                const authorId = await askPositiveInteger(
                    'Informe o ID do Autor: '
                );
                const publishers = await publisherController.listPublishers();
                if (publishers.length === 0) {
                console.log('\n⚠️ Nenhuma editora cadastrada.');
                break;
            }
                console.log('\n🏢 Editoras disponíveis:');
                console.table(publishers);
                const publisherId = await askPositiveInteger(
                    'Informe o ID da Editora: '
                );

                await bookController.createBook({
                    title, isbn, publicationYear, totalQuantity, availableQuantity, authorId, publisherId
                } as Book);
                console.log('\n✅ Livro cadastrado com sucesso.');
                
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

                const books = await bookController.listBooks();
                if (books.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum livro cadastrado.'
                    );
                    break;
                }
                console.table(books);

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

                const id =
                    await askPositiveInteger(
                        'Informe o ID do livro: '
                );

                const book = await bookController.findBookById(id);
                if (!book) {
                    console.log(
                        '\n⚠️ Livro não encontrado.');
                        break;
                }
                console.log(`
========================================
           DADOS DO LIVRO
========================================

ID: ${book.id}
Título: ${book.title}
ISBN: ${book.isbn}
Ano de publicação: ${book.publicationYear}
Quantidade total: ${book.totalQuantity}
Quantidade disponível: ${book.availableQuantity}
ID do Autor: ${book.authorId}
ID da Editora: ${book.publisherId}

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

                const id = 
                    await askPositiveInteger(
                        'Informe o ID do livro: '
                );

                const book = await bookController.findBookById(id);
                if (!book) {
                    console.log(
                        '\n⚠️ Livro não encontrado.');
                        break;
                }

                const title = await askInput('Novo título: ');
                const isbn = await askInput(
                    'Novo ISBN: '
                );
                const publicationYear = await askYear(
                    'Novo ano de publicação: '
                );
                const totalQuantity = await askPositiveInteger(
                    'Nova quantidade total: '
                );
                const availableQuantity = await askPositiveInteger(
                    'Nova quantidade disponível: '
                );
                const authors = await authorController.listAuthors();
                if (authors.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum autor cadastrado.'
                    );
                    break;
                }
                console.log('\n📚 Autores disponíveis:');
                console.table(authors);

                const authorId = await askPositiveInteger(
                    'Informe o ID do Autor: '
                );
                const publishers = await publisherController.listPublishers();
                if (publishers.length === 0) {
                console.log('\n⚠️ Nenhuma editora cadastrada.');
                break;
            }
                console.log('\n🏢 Editoras disponíveis:');
                console.table(publishers);

                const publisherId = await askPositiveInteger(
                    'Informe o ID da editora: '
                );

                await bookController.updateBook({
                    id, title, isbn, publicationYear, totalQuantity, availableQuantity, authorId, publisherId} as Book);
                console.log('\n✅ Livro atualizado com sucesso.');
                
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

                const id = 
                    await askPositiveInteger(
                        'Informe o ID do livro: '
                );

                const book = await bookController.findBookById(id);
                if (!book) {
                    console.log(
                        '\n⚠️ Livro não encontrado.');
                        break;
                }
                await bookController.deleteBook(id);
                console.log('\n✅ Livro removido com sucesso.');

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
            console.log(
                '\n⚠️ Opção inválida. Tente novamente.'
);
            
    }
    if (option !== '0') {
        await rl.question(
            '\nPressione ENTER para continuar...'
        )
    }
    }  
}