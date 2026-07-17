import { authorController, bookController, publisherController } from "../config/dependencies.js";
import type { Book } from "../models/book.js";
import { rl } from "../utils/readline-util.js";
import { askInput, OperationCancelledError } from "../utils/input-helper.js";

export async function showBookMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
==================================
      MENU  DE  LIVROS
==================================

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
                const publicationYear = Number(await askInput(
                    'Ano de publicação: '
                ));
                const totalQuantity = Number(await askInput(
                    'Quantidade total: '
                ));
                const availableQuantity = Number(await askInput(
                    'Quantidade disponível: '
                ));
                const authors = await authorController.listAuthors();
                console.log('Autores disponíveis');
                console.table(authors);
                const authorId = Number(await askInput(
                    'Informe o ID do Autor: '
                ));
                const publishers = await publisherController.listPublishers();
                console.log('Editoras disponíveis');
                console.table(publishers);
                const publisherId = Number(await askInput(
                    'Informe o ID da Editora: '
                ));

                await bookController.createBook({
                    title, isbn, publicationYear, totalQuantity, availableQuantity, authorId, publisherId
                } as Book);
                console.log('\nLivro cadastrado com sucesso.')
                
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

                const books = await bookController.listBooks();
                console.table(books);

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
                        'Informe o ID do livro: '
                    )
                );

                const book = await bookController.findBookById(id);
                if (!book) {
                    console.log(
                        '\nLivro não encontrado.');
                        break;
                }
                console.log(`
ID: ${book.id}
Título: ${book.title}
ISBN: ${book.isbn}
Ano de publicação: ${book.publicationYear}
Quantidade total: ${book.totalQuantity}
Quantidade disponível: ${book.availableQuantity}
ID do Autor: ${book.authorId}
ID da Editora: ${book.publisherId}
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
                        'Informe o ID do livro: '
                    )
                );

                const book = await bookController.findBookById(id);
                if (!book) {
                    console.log(
                        '\nLivro não encontrado.');
                        break;
                }

                const title = await askInput('Novo título: ');
                const isbn = await askInput(
                    'Novo ISBN: '
                );
                const publicationYear = Number(await askInput(
                    'Novo ano de publicação: '
                ));
                const totalQuantity = Number(await askInput(
                    'Nova quantidade total: '
                ));
                const availableQuantity = Number(await askInput(
                    'Nova quantidade disponível: '
                ));
                const authors = await authorController.listAuthors();
                console.log('Autores disponíveis');
                console.table(authors);

                const authorId = Number(await askInput(
                    'Informe o ID do Autor: '
                ));
                const publishers = await publisherController.listPublishers();
                console.log('Editoras disponíveis');
                console.table(publishers);

                const publisherId = Number(await askInput(
                    'Informe o ID da editora: '
                ));

                await bookController.updateBook({
                    id, title, isbn, publicationYear, totalQuantity, availableQuantity, authorId, publisherId} as Book);
                console.log('\nLivro atualizado com sucesso.')
                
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
                        'Informe o ID do livro: '
                    )
                );

                const book = await bookController.findBookById(id);
                if (!book) {
                    console.log(
                        '\nLivro não encontrado.');
                        break;
                }
                await bookController.deleteBook(id);
                console.log('\nLivro removido com sucesso.')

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