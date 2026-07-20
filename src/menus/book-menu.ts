import { authorController, bookController, publisherController, categoryController } from "../config/dependencies.js";
import type { Book } from "../models/book.js";
import { rl } from "../utils/readline-util.js";
import { askInput, askYear, askPositiveInteger, askISBN, OperationCancelledError } from "../utils/input-helper.js";


export async function showBookMenu(): Promise<void> {
    let option = '';

    while (option !== '0') {
        console.clear();
        console.log(`
========================================
          MENU DE LIVROS
========================================

💡 Digite "cancelar" a qualquer momento 
para interromper a operação atual.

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
                const isbn = await askISBN(
                    'Código ISBN: '
                );
                const publicationYear = await askYear(
                    'Ano de publicação: '
                );
                const totalQuantity = await askPositiveInteger(
                    'Quantidade total: '
                );
                const authors = await authorController.listAuthors();
                if (authors.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum autor cadastrado.'
                    );
                    break;
                }
                console.log('\n📚 Autores disponíveis:');
                const formattedAuthors = authors.map(
                    author => ({
                        ID: author.id,
                        Nome: author.name
                    })
                );

                console.table(formattedAuthors);
                const authorId = await askPositiveInteger(
                    'Informe o ID do autor: '
                );

                const author =
                    await authorController
                        .findAuthorById(authorId);

                if (!author) {
                    console.log(
                        '\n⚠️ Autor não encontrado.'
                    );
                    break;
                }
                const publishers = await publisherController.listPublishers();
                if (publishers.length === 0) {
                console.log('\n⚠️ Nenhuma editora cadastrada.');
                break;
            }
                console.log('\n🏢 Editoras disponíveis:');
                const formattedPublishers = publishers.map(
                    publisher => ({
                        ID: publisher.id,
                        Nome: publisher.name
                    })
                );

                console.table(formattedPublishers);
                const publisherId = await askPositiveInteger(
                    'Informe o ID da editora: '
                );

                const publisher =
                    await publisherController
                        .findPublisherById(publisherId);

                if (!publisher) {
                    console.log(
                        '\n⚠️ Editora não encontrada.'
                    );
                    break;
                }
                const categories =
                await categoryController.listCategories();

                if (categories.length === 0) {
                    throw new Error(
                        'Nenhuma categoria cadastrada.'
                    );
                }

                console.log('\n🏷️ Categorias disponíveis:');
                const formattedCategories = categories.map(
                    category => ({
                        ID: category.id,
                        Nome: category.name
                    })
                );

                console.table(formattedCategories);

                const totalCategories =
                    await askPositiveInteger(
                        'Quantas categorias deseja associar ao livro? '
                    );

                if (totalCategories > categories.length) {
                    throw new Error(
                        'Não é possível associar mais categorias do que as cadastradas.'
                    );
                }

                const selectedCategories =
                    new Set<number>();

                for (let i = 1; i <= totalCategories; i++) {

                    const categoryId =
                        await askPositiveInteger(
                            `Informe o ID da categoria ${i}: `
                        );
                    const categoryExists =
                        categories.some(
                            category =>
                                category.id === categoryId
                        );

                    if (!categoryExists) {
                        console.log(
                            '\n⚠️ Categoria não encontrada.'
                        );
                        i--;
                        continue;
                    }

                    if (selectedCategories.has(categoryId)) {
                        console.log(
                            '\n⚠️ Categoria já selecionada.'
                        );
                        i--;
                        continue;
                    }

                    selectedCategories.add(categoryId);
                }

                await bookController.createBook({
                    title, isbn, publicationYear, totalQuantity, availableQuantity: totalQuantity, authorId, publisherId
                } as Book);
                

                const createdBook =
                    await bookController.findBookByIsbn(isbn);

                if (!createdBook) {
                    throw new Error(
                        'Erro ao localizar o livro recém-cadastrado.'
                    );
                }
                for (const categoryId of selectedCategories) {

                    await categoryController
                        .assignCategoryToBook(
                            createdBook.id,
                            categoryId
                        );
                }

                console.log('\n✅ Livro e categorias cadastrados com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️  Operação cancelada pelo usuário.');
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
                const formattedBooks = books.map(
                    (book) => ({
                        ID: book.id,
                        Título: book.title,
                        ISBN: book.isbn,
                        Ano: book.publicationYear,
                        'Qtd. Total': book.totalQuantity,
                        'Qtd. Disponível': book.availableQuantity
                    })
                );

                console.table(formattedBooks);

            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️  Operação cancelada pelo usuário.');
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
                    console.log('\nℹ️  Operação cancelada pelo usuário.');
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
                const isbn = await askISBN(
                    'Novo ISBN: '
                );
                const publicationYear = await askYear(
                    'Novo ano de publicação: '
                );
                const totalQuantity = await askPositiveInteger(
                    'Nova quantidade total: '
                );
                const authors = await authorController.listAuthors();
                if (authors.length === 0) {
                    console.log(
                        '\n⚠️ Nenhum autor cadastrado.'
                    );
                    break;
                }
                console.log('\n📚 Autores disponíveis:');
                const formattedAuthors = authors.map(
                    author => ({
                        ID: author.id,
                        Nome: author.name
                    })
                );

                console.table(formattedAuthors);

                const authorId = await askPositiveInteger(
                    'Informe o ID do Autor: '
                );
                const publishers = await publisherController.listPublishers();
                if (publishers.length === 0) {
                console.log('\n⚠️ Nenhuma editora cadastrada.');
                break;
            }
                console.log('\n🏢 Editoras disponíveis:');
                const formattedPublishers = publishers.map(
                    publisher => ({
                        ID: publisher.id,
                        Nome: publisher.name
                    })
                );

                console.table(formattedPublishers);

                const publisherId = await askPositiveInteger(
                    'Informe o ID da editora: '
                );

                await bookController.updateBook({
                    id, title, isbn, publicationYear, totalQuantity, availableQuantity: totalQuantity, authorId, publisherId} as Book);
                console.log('\n✅ Livro atualizado com sucesso.');
                
            } catch(error) {
                if (error instanceof OperationCancelledError) {
                    console.log('\nℹ️  Operação cancelada pelo usuário.');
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
                    console.log('\nℹ️  Operação cancelada pelo usuário.');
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